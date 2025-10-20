import Bot from "../../core/classes/Bot";
import Interaction, { useI18n } from "../../core/classes/Interaction";
import Category from "../../core/enums/Category";

import * as DJS from 'discord.js';

import fs from 'fs';

interface Command {
    name: string;
    description: string;
    execute: (interaction: DJS.ChatInputCommandInteraction) => Promise<void>;
}

export default class HelpCMD extends Interaction {
    constructor(bot: Bot) {
        super(bot, {
            name: 'help',
            description: 'List of all bot commands',
            category: Category.info,
            default_member_permissions: DJS.PermissionsBitField.Flags.UseApplicationCommands,
            dm_permission: true,
            cooldown: 3,
            options: [
                {
                    name: 'query',
                    description: 'Show information about selected command',
                    required: false,
                    type: DJS.ApplicationCommandOptionType.String
                }
            ],
            dev: false
        });
    };
    async exec(interaction: DJS.ChatInputCommandInteraction<DJS.CacheType>) {
        const i18n = useI18n();
        const nowLang = await this.bot.util.getGuildLang(interaction.guild?.id);
        const query = interaction.options.getString('query');
        if (query) {
            const command = this.bot.commands.get(query)
            if (command) {
                const embed = new DJS.EmbedBuilder()
                    .setTitle(`${i18n.twl(nowLang ?? "en", `help.query.cmd`, { cmd: command.name })}`)
                    .setDescription(`${i18n.twl(nowLang ?? "en", `cmd.${command.name}.desc` as any) || i18n.twl(nowLang ?? "en", `help.query.cmd.no`)}`)
                    .setColor('#208efa')
                    .setTimestamp()
                    .setFooter({
                        text: `${this.bot?.user?.username}`,
                        iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}`
                    })
                    .setAuthor({
                        name: interaction.user?.username,
                        iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                    })
                await interaction.reply({ embeds: [embed] });
                return;
            } else {
                const embed = new DJS.EmbedBuilder()
                    .setTitle(`${i18n.twl(nowLang ?? "en", "help.query.cmd.err")}`)
                    .setDescription(`${i18n.twl(nowLang ?? "en", "help.query.cmd.nocmd")}`)
                    .setColor('#208efa')
                    .setTimestamp()
                    .setFooter({
                        text: `${this.bot?.user?.username}`,
                        iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}`
                    })
                    .setAuthor({
                        name: interaction.user?.username,
                        iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                    })
                await interaction.reply({ embeds: [embed] });
                return;
            }
        }

        const commandFolders = fs.readdirSync('./src/interactions').filter(folder => !folder.startsWith('.') && folder !== 'dev');
        const commandCategory: any = {};

        // Чтобы обработать асинхронные импорты, сделайте внешнюю функцию async
        // Предполагаем, что этот код внутри async функции, например, async function loadCommands()
        for (const folder of commandFolders) {
            const commandFiles = fs.readdirSync(`./src/interactions/${folder}`).filter(file => file.endsWith('.ts'));
            const commandsPromises = []; // Соберём промисы для параллельного выполнения

            for (const file of commandFiles) {
                const loadCommand = async () => {
                    try {
                        const commandModule = await import(`../${folder}/${file}`); // Или используйте правильный относительный путь
                        const CommandClass = commandModule.default; // Получаем класс

                        // Проверяем, что это функция (класс)
                        if (typeof CommandClass !== 'function') {
                            console.error(`Модуль ${file} не экспортирует класс как default`);
                            return null;
                        }

                        const instance = new CommandClass(); // Создаём экземпляр класса, чтобы получить свойства из конструктора

                        // Предполагаем, что name, description — свойства экземпляра, execute — метод
                        // Если execute — метод, передайте экземпляр или используйте bind: instance.execute.bind(instance)
                        return {
                            name: instance.name, // Теперь это значение из конструктора, а не имя класса
                            description: instance.description,
                            execute: instance.execute // Или instance.execute.bind(instance), если нужно сохранить контекст
                        };
                    } catch (error) {
                        console.error(`Ошибка при загрузке ${file}:`, error);
                        return null;
                    }
                };
                commandsPromises.push(loadCommand());
            }

            // Ждём все промисы параллельно
            const commands = (await Promise.all(commandsPromises)).filter(cmd => cmd !== null);
            commandCategory[folder] = commands;
        }


        const cmd = Array.from(this.bot.commands).map(([name, command]) => {
            if (command.dev === true) return null;
            return { command: name, translate: i18n.twl(nowLang ?? "en", `cmd.${name}.desc` as any) };
        }).filter(Boolean) as unknown as { command: string, translate: string }[];

        const selectMenu = new DJS.StringSelectMenuBuilder()
            .setCustomId('category-select')
            .setPlaceholder(`${i18n.twl(nowLang ?? "en", "help.placeholder")}`)
            .addOptions({
                label: `${i18n.twl(nowLang ?? "en", "help.admin")}`,
                value: 'admin',
            });

        const embed = new DJS.EmbedBuilder()
            .setTitle(`${i18n.twl(nowLang ?? "en", "help.menu")}`)
            .setColor('#208efa')
            .setTimestamp()
            .setFooter({
                text: `${this.bot?.user?.username}`,
                iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}`
            })
            .setAuthor({
                name: interaction.user?.username,
                iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
            })
            .setDescription(`${i18n.twl(nowLang ?? "en", "help.description")}`)

        const row: any = new DJS.ActionRowBuilder()
            .addComponents(selectMenu);

        await interaction.reply({ embeds: [embed], components: [row] });

        const filter: any = (i: { isStringSelectMenu: () => DJS.StringSelectMenuInteraction; customId: string; }) => i.isStringSelectMenu() && i.customId === 'category-select';
        const collector = interaction.channel?.createMessageComponentCollector({ filter: filter });

        collector?.on('collect', async (i: DJS.StringSelectMenuInteraction) => {
            const selectedCategory: any = i.values[0];
            const categoryCommands = commandCategory[selectedCategory];

            const categoryEmbed = new DJS.EmbedBuilder()
                .setTitle(i18n.twl(nowLang ?? "en", "help.menu"))
                .setColor('#208efa')
                .setTimestamp()
                .setFooter({
                    text: `${this.bot?.user?.username}`,
                    iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}`
                })
                .setAuthor({
                    name: interaction.user?.username,
                    iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                })
                .setDescription(`${i18n.twl(nowLang ?? "en", "help.description2")}`)
                .addFields(categoryCommands.map((command: { name: any; description: any; }) => ({
                    name: `/` + command.name,
                    value: cmd.find(a => a.command == command.name)?.translate
                })))

            await i.reply({ embeds: [categoryEmbed], flags: DJS.MessageFlags.Ephemeral, components: [] });
        })
    }
};