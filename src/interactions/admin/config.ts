import { ApplicationCommandOptionType, ChatInputCommandInteraction, EmbedBuilder, PermissionsBitField } from "discord.js";
import Bot from "../../core/classes/Bot";
import Interaction, { context } from "../../core/classes/Interaction";
import Category from "../../core/enums/Category";
import GuildConfig from "../../core/schemas/GuildConfig";
import Embed from "../../core/classes/Embed";

export default class Config extends Interaction {
    constructor(bot: Bot) {
        super(bot, {
            name: 'config',
            description: 'View the current bot settings on server.',
            category: Category.admin,
            default_member_permissions: PermissionsBitField.Flags.Administrator,
            dm_permission: true,
            cooldown: 3,
            options: [],
            dev: false
        })
    }
    async exec(
        interaction: ChatInputCommandInteraction
    ) {
        const i18n = context.useContext();
        let nowLang = await this.bot.util.getGuildLang(interaction.guild?.id);

        await new Promise(resolve => setTimeout(resolve, 1000));

        const guild = await GuildConfig.findOne({ guildId: interaction.guildId });
        let is: any;
        if (guild?.logs.enabled !== true) is = `${i18n.twl(nowLang ?? "en", "config.isfalse")}`
        if (guild?.logs.enabled === true) is = `${i18n.twl(nowLang ?? "en", "config.istrue")}`

        await interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setAuthor({
                        name: interaction.user?.username,
                        iconURL: interaction.user?.displayAvatarURL({ size: 32 }),
                    })
                    .setTitle(i18n.twl(nowLang ?? "en", `config.title`))
                    .setDescription(`${i18n.twl(nowLang ?? "en", 'config.langa', {
                        LAN: `${i18n.twl(nowLang ?? "en", `config.lang`)}`,
                        is: `${is}`
                    })}`)
                    .setColor('#208efa') // Предустановленный цвет
                    .setTimestamp() // Добавляет временную метку
                    .setFooter({
                        text: `${this.bot?.user?.username}`,
                        iconURL: `${this.bot?.user?.displayAvatarURL({ size: 32 })}` // Аватар бота, если client передан
                    })
                    .setThumbnail(`${interaction.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            ]
        })
    }
}
