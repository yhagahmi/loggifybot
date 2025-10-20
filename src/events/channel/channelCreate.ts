import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class channelCreate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.ChannelCreate,
            description: 'a',
            once: false
        })
    }
    async exec(channel: DJS.GuildChannel) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: channel.guildId });
        try {
            const type = channel.type === DJS.ChannelType.GuildCategory ? `${i18n.twl(lang?.lang ?? "en", "channel.category")}` : `${i18n.twl(lang?.lang ?? "en", "channel.channel")}`;
            const msg = `${i18n.twl(lang?.lang ?? "en", "channel.created.msg", {
                channel_type: type,
                channel: channel.name
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "channel.created")}**`)
                .setDescription(msg)
                .setThumbnail(`${channel.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await channel.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}