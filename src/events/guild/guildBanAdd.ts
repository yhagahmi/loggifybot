import { EmbedBuilder, Events, Guild, GuildBan, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildBanAdd extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildBanAdd,
            description: 'Guildban event',
            once: false
        })
    }
    async exec(guildBan: GuildBan) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: guildBan.guild.id });

        const audit = await guildBan.guild.fetchAuditLogs().then((audit) => audit.entries.first());
        if (!audit) return;
        const target = audit.executor;


        const bannedMember = target?.id ? target.tag : `${i18n.twl(lang?.lang ?? "en", "guildbanadd.notfound")}`;

        try {
            const embed = new EmbedBuilder()
                .setColor('Red')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildbanadd.memberbanned")}**`)
                .setThumbnail(`${guildBan.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
                .addFields(
                    {
                        name: `${i18n.twl(lang?.lang ?? "en", "guildbanadd.bannedmember")}`,
                        value: `${bannedMember}`,
                        inline: true
                    },
                )
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await guildBan.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}