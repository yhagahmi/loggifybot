import { CacheType, ChatInputCommandInteraction, Collection, EmbedBuilder, Events, MessageFlags, time } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import Interaction, { context, useI18n } from "../../core/classes/Interaction";
import { I18n } from "../../core/utils/i18n";
import { createReactiveContext } from "../../core/utils/context";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class CommandHandler extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.InteractionCreate,
            description: "Command handler event",
            once: false
        })
    }

    async exec(interaction: ChatInputCommandInteraction<CacheType>) {
        try {
            if (!await GuildConfig.exists({ guildId: interaction.guild?.id }))
                await GuildConfig.create({ guildId: interaction.guild?.id, lang: 'en' })
        } catch (err) {
            console.error(err)
        }
        const i18n = context.useContext();
        const nowLang = await this.bot.util.getGuildLang(interaction.guild?.id);

        if (!interaction.isChatInputCommand()) return;

        const command: Interaction = this.bot.commands.get(interaction.commandName)!;

        //@ts-ignore
        if (!command) return interaction.reply({ content: `${i18n.twl(nowLang ?? "en", `cmdhand.cmd`)}`, ephemeral: true }) && this.client.commands.delete(interaction.commandName);

        if (command.dev) {
            if (interaction.user.id !== "1122163272821518336") return;
        }

        const { cooldowns } = this.bot;
        if (!cooldowns.has(command.name)) cooldowns.set(command.name, new Collection());

        const now = Date.now();
        const timestamps = cooldowns.get(command.name)!;
        const cooldownAmount = (command.cooldown || 3) * 1000;

        const timed = ((timestamps.get(interaction.user.id) || 0) + cooldownAmount) - now;
        if (timestamps.has(interaction.user.id) && (now < (timestamps.get(interaction.user.id) || 0) + cooldownAmount))
            return interaction.reply({
                embeds: [new EmbedBuilder()
                    .setColor("Red")
                    .setDescription(`${i18n.twl(nowLang ?? "en", `cmdhand.timeout`, { time: `${timed / 1000 << 0}` })}`)
                ], flags: MessageFlags.Ephemeral
            });

        timestamps.set(interaction.user.id, now);
        setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);

        try {
            const subCommandGroup = interaction.options.getSubcommandGroup(false);
            const subCommand = `${interaction.commandName}${subCommandGroup ? `.${subCommandGroup}` : ""}.${interaction.options.getSubcommand(false) || ""}`

            this.bot.subCommands.get(subCommand)?.exec(interaction) || command.run(interaction)
        } catch (ex) {
            console.log(ex);
        }
    }

}