import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class channelUpdate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.ChannelUpdate,
            description: 'asdasda',
            once: false
        })
    }
    async exec(oldChannel: DJS.GuildChannel, newChannel: DJS.GuildChannel) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newChannel.guildId });
        try {
            const type = newChannel.type === DJS.ChannelType.GuildCategory ? `${i18n.twl(lang?.lang ?? "en", "channel.category")}`: `${i18n.twl(lang?.lang ?? "en", "channel.channel")}`;
            const msg = `${i18n.twl(lang?.lang ?? "en", "channel.updated.msg", {
                channel_type: type,
                channel: oldChannel.name,
                new_channel: newChannel.name
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "channel.updated")}**`)
                .setDescription(msg)
                .setThumbnail(`${newChannel.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newChannel.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}