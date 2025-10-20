import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, GuildScheduledEvent, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildScheduledEventDelete extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildScheduledEventDelete,
            description: 'sadasd asasasdasaw',
            once: false
        })
    }
    async exec(guildScheduledEvent: GuildScheduledEvent) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: guildScheduledEvent.guildId });

        try {

            const msg = `${i18n.twl(lang?.lang ?? "en", "guildscheduledevent.deleted.msg", {
                name: `${guildScheduledEvent.name}`,
            })}`

            const embed = new EmbedBuilder()
                .setColor('Red')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:False:1428439271353614426> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildscheduledevent.deleted")}**`)
                .setDescription(msg)
                .setThumbnail(`${guildScheduledEvent.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await guildScheduledEvent.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}