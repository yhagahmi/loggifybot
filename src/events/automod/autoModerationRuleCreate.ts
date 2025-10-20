import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";

export default class autoModerationRuleCreate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.AutoModerationRuleCreate,
            description: 'aaddsa',
            once: false
        })
    }
    async exec(autoModerationRule: DJS.AutoModerationRule) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: autoModerationRule.guild.id });
        try {

            const rule = autoModerationRule.name

            const msg = `${i18n.twl(lang?.lang ?? "en", "automod.created.msg", {
                rule: rule
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "automod.created")}**`)
                .setDescription(msg)
                .setThumbnail(`${autoModerationRule.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await autoModerationRule.guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}