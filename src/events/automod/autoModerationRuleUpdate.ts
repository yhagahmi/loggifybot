import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class autoModerationRuleUpdate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.AutoModerationRuleUpdate,
            description: 'aaddsa',
            once: false
        })
    }
    async exec(oldAutoModerationRule: DJS.AutoModerationRule | null, newAutoModerationRule: DJS.AutoModerationRule) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newAutoModerationRule.guild.id });
        try {

            const rule = newAutoModerationRule.name

            const msg = `${i18n.twl(lang?.lang ?? "en", "automod.updated.msg", {
                oldRule: `${oldAutoModerationRule?.name || `${i18n.twl(lang?.lang ?? "en", "automod.none")}`}`,
                newRule: `${newAutoModerationRule.name}`
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "automod.updated")}**`)
                .setDescription(msg)
                .setThumbnail(`${newAutoModerationRule.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newAutoModerationRule.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}