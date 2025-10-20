import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class stickerCreate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.GuildStickerCreate,
            description: 'aaasasdasdasasd',
            once: false
        })
    }
    async exec(sticker: DJS.Sticker) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: sticker.guild?.id });
        try {
            const embed = new DJS.EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "sticker.created")}**`)
                .setDescription(`${i18n.twl(lang?.lang ?? "en", "sticker.created.msg", {
                    sticker: sticker.name
                })}`)
                .setImage(sticker.url)
                .setThumbnail(`${sticker.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await sticker.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}