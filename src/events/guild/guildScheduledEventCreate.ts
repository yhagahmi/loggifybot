import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, GuildScheduledEvent, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildScheduledEventCreate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildScheduledEventCreate,
            description: 'sadasd asdasaw',
            once: false
        })
    }
    async exec(guildScheduledEvent: GuildScheduledEvent) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: guildScheduledEvent.guildId });

        try {

            const msg = `${i18n.twl(lang?.lang ?? "en", "guildscheduledevent.created.msg", {
                name: `${guildScheduledEvent.name}`,
                description: `${guildScheduledEvent.description}`,
                time: `${guildScheduledEvent.scheduledStartTimestamp?.toString()}`,
                channel: `${guildScheduledEvent.channel}`,
                creator: `${guildScheduledEvent.creator}`,
                creatorId: `${guildScheduledEvent.creatorId}`
            })}`

            const embed = new EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildscheduledevent.created")}**`)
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