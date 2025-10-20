import Bot from "../../core/classes/Bot";
import Interaction, { useI18n } from "../../core/classes/Interaction";
import Category from "../../core/enums/Category";
import * as DJS from 'discord.js';
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class Logs extends Interaction {
    constructor(bot: Bot) {
        super(bot, {
            name: 'logs',
            description: 'Set the logging in specified channel',
            category: Category.admin,
            default_member_permissions: DJS.PermissionsBitField.Flags.UseApplicationCommands,
            dm_permission: true,
            cooldown: 3,
            options: [
                {
                    name: 'enable',
                    description: 'Enable the logging',
                    type: DJS.ApplicationCommandOptionType.Subcommand,
                    options: [
                        {
                            name: 'log-channel',
                            description: 'Channel for the logging',
                            type: DJS.ApplicationCommandOptionType.Channel,
                            required: true,
                            channel_types: [DJS.ChannelType.GuildText]
                        }
                    ]
                },
                {
                    name: 'disable',
                    description: 'Disable the logging',
                    type: DJS.ApplicationCommandOptionType.Subcommand,
                    options: [
                        {
                            name: 'choice',
                            description: 'Yes or no?',
                            type: DJS.ApplicationCommandOptionType.Boolean,
                            required: true
                        }
                    ]
                }
            ],
            dev: false
        })
    };
    async exec(interaction: DJS.ChatInputCommandInteraction<DJS.CacheType>) {
        const subcommand = interaction.options.getSubcommand();

        switch (subcommand) {
            case 'enable': {
                const chan = interaction.options.getChannel('log-channel') as DJS.TextChannel;


                const i18n = useI18n();
                const lang = await this.bot.util.getGuildLang(interaction.guild?.id);

                try {
                    let guild = await GuildConfig.findOne({ guildId: interaction.guild?.id });

                    if (!guild)
                        guild = await GuildConfig.create({ guildId: interaction.guild?.id, lang: 'en' });

                    if (chan.id === guild.logs.channelId) return `no`

                    guild.logs.channelId = chan.id;
                    guild.logs.enabled = true;

                    await guild?.save();

                    return interaction.reply({
                        embeds: [
                            new DJS.EmbedBuilder()
                                .setColor('#208efa')
                                .setTimestamp() // Добавляет временную метку
                                .setFooter({
                                    text: `${this.bot?.user?.username}`,
                                    iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}` // Аватар бота, если client передан
                                })
                                .setAuthor({
                                    name: interaction.user?.username,
                                    iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                                })
                                .setTitle(`${Emojis.check} ${i18n.twl(lang ?? "en", "logs.enable.success")}`)
                                .setDescription(`${i18n.twl(lang ?? "en", "logs.enable.tochannel", { channel: `${chan}` })}`)
                        ], flags: DJS.MessageFlags.Ephemeral
                    })
                } catch (error) {
                    console.error(error);
                    return interaction.editReply({
                        embeds: [
                            new DJS.EmbedBuilder()
                                .setColor('Red')
                                .setTimestamp() // Добавляет временную метку
                                .setFooter({
                                    text: `${this.bot?.user?.username}`,
                                    iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}` // Аватар бота, если client передан
                                })
                                .setAuthor({
                                    name: interaction.user?.username,
                                    iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                                })
                                .setTitle(`${Emojis.uncheck} ${i18n.twl(lang ?? "en", "logs.enable.error")}`)
                                .setDescription(`${i18n.twl(lang ?? "en", "logs.enable.error.desc")}`)
                        ]
                    })
                }
            };

            case 'disable': {

                const i18n = useI18n();
                const lang = await this.bot.util.getGuildLang(interaction.guild?.id);

                try {
                    let guild = await GuildConfig.findOne({ guildId: interaction.guild?.id });

                    if (!guild)
                        guild = await GuildConfig.create({ guildId: interaction.guild?.id, lang: 'en' });

                    guild.logs.enabled = false;

                    await guild?.save();

                    return interaction.reply({
                        embeds: [
                            new DJS.EmbedBuilder()
                                .setColor('#208efa')
                                .setTimestamp() // Добавляет временную метку
                                .setFooter({
                                    text: `${this.bot?.user?.username}`,
                                    iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}` // Аватар бота, если client передан
                                })
                                .setAuthor({
                                    name: interaction.user?.username,
                                    iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                                })
                                .setTitle(`${Emojis.check} ${i18n.twl(lang ?? "en", "logs.disable.success")}`)
                                .setDescription(`${i18n.twl(lang ?? "en", "logs.disable.disabled")}`)
                        ], flags: DJS.MessageFlags.Ephemeral
                    })
                } catch (error) {
                    console.error(error);
                    return interaction.editReply({
                        embeds: [
                            new DJS.EmbedBuilder()
                                .setColor('Red')
                                .setTimestamp() // Добавляет временную метку
                                .setFooter({
                                    text: `${this.bot?.user?.username}`,
                                    iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}` // Аватар бота, если client передан
                                })
                                .setAuthor({
                                    name: interaction.user?.username,
                                    iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                                })
                                .setTitle(`${Emojis.uncheck} ${i18n.twl(lang ?? "en", "logs.enable.error")}`)
                                .setDescription(`${i18n.twl(lang ?? "en", "logs.enable.error.desc")}`)
                        ]
                    })
                }
            };
        }
    }
}