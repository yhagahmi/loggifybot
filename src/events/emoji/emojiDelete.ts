import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class emojiDelete extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.GuildEmojiDelete,
            description: 'sadasdasdaw',
            once: false
        })
    }
    async exec(emoji: DJS.GuildEmoji) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: emoji.guild.id });
        try {
            const embed = new DJS.EmbedBuilder()
                .setColor('Red')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:False:1428439271353614426> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "emoji.deleted")}**`)
                .setDescription(`${i18n.twl(lang?.lang ?? "en", "emoji.deleted.msg", {
                    emoji: emoji.toString()
                })}`)
                .setImage(emoji.imageURL({ size: 1024 }))
                .setThumbnail(`${emoji.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await emoji.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}