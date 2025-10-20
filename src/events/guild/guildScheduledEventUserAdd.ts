import { EmbedBuilder, Events, Guild, GuildBan, GuildScheduledEvent, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildScheduledEventUserAdd extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildScheduledEventUserAdd,
            description: 'asdsad event',
            once: false
        })
    }
    async exec(guildScheduledEvent: GuildScheduledEvent, user: User) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: guildScheduledEvent.guild?.id });

        try {

            const msg = `${i18n.twl(lang?.lang ?? "en", "guildScheduledEvent.useradd.msg", {
                member: `${user}`,
                membertag: `${user.username}`,
                memberid: `${user.id}`,
                eventname: `${guildScheduledEvent.name}`
            })}`

            const embed = new EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildScheduledEvent.useradd")}**`)
                .setThumbnail(`${guildScheduledEvent.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
                .setDescription(msg)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await guildScheduledEvent.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}