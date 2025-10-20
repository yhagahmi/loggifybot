import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class threadCreate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.ThreadCreate,
            description: 'dfasdasd',
            once: false
        })
    }
    async exec(thread: DJS.AnyThreadChannel) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: thread.guild?.id });
        try {
            const msg = `${i18n.twl(lang?.lang ?? "en", "thread.created.msg", {
                thname: `${thread.name}`,
                thchan: `${thread}`,
                thown: `<@${thread.ownerId}>`
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "thread.created")}**`)
                .setDescription(msg)
                .setThumbnail(`${thread.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await thread.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}