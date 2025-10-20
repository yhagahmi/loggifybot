import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";
import moment from 'moment';

export default class channelPinsUpdate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.ChannelPinsUpdate,
            description: 'a',
            once: false
        })
    }
    async exec(channel: DJS.GuildChannel, time: Date) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: channel.guildId });

        let lng: any = "";

        if (lang?.lang === 'ru') lng = `ru`
        if (lang?.lang === 'en') lng = `en`

        moment.locale(lng);

        try {
            const msg = `${i18n.twl(lang?.lang ?? "en", "channelpins.updated.msg", {
                channel: `${channel.name}`,
                chan: `${channel}`,
                date: `${moment(time).format('DD.MM.YYYY HH:mm:ss')}`
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "channelpins.updated")}**`)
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