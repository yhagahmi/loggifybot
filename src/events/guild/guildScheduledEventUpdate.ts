import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, GuildScheduledEvent, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildScheduledEventUpdate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildScheduledEventUpdate,
            description: 'sadasd asasasdssasaw',
            once: false
        })
    }
    async exec(oldGuildScheduledEvent: GuildScheduledEvent, newGuildScheduledEvent: GuildScheduledEvent) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newGuildScheduledEvent.guildId });

        try {

            const msg = `${i18n.twl(lang?.lang ?? "en", "guildscheduledevent.deleted.msg", {
                name: `${newGuildScheduledEvent.name}`,
            })}`

            const embed = new EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildscheduledevent.deleted")}**`)
                .addFields(
                    {
                        name: msg,
                        value: `
                        ${oldGuildScheduledEvent.name} => ${newGuildScheduledEvent.name}
                        ${oldGuildScheduledEvent.description} => ${newGuildScheduledEvent.description}
                        `,
                        inline: true
                    }
                )
                .setThumbnail(`${newGuildScheduledEvent.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newGuildScheduledEvent.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}