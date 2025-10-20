import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class threadUpdate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.ThreadUpdate,
            description: 'dfasdasaadaasd',
            once: false
        })
    }
    async exec(oldThread: DJS.AnyThreadChannel, newThread: DJS.AnyThreadChannel) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newThread.guild?.id });
        try {

            const embed = new DJS.EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "thread.updated")}**`)
                .setDescription(`
                    ${oldThread.name} => ${newThread.name}
                    📖 ${newThread.totalMessageSent}
                    ${newThread.lastMessage?.toString()}
                    `)
                .setThumbnail(`${newThread.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newThread.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}