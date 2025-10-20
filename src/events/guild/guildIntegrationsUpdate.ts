import * as DJS from "discord.js";
import Bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import { useI18n } from "../../core/classes/Interaction";
import Embed from "../../core/classes/Embed";
import Emojis from "../../core/enums/Emojis";
import GuildConfig from "../../core/schemas/GuildConfig";
import moment from 'moment';

export default class guildIntegrationsUpdate extends Event {
    constructor(bot: Bot) {
        super(bot, {
            name: DJS.Events.GuildIntegrationsUpdate,
            description: 'a',
            once: false
        })
    }
    async exec(guild: DJS.Guild) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: guild.id });
        const integration = guild.fetchIntegrations()

        try {
            const msg = `${i18n.twl(lang?.lang ?? "en", "integration.updated.msg", {
                size: (await integration).size
            })}`

            const embed = new DJS.EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "integration.updated")}**`)
                .setDescription(msg)
                .setThumbnail(`${guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await guild?.channels.fetch(lang?.logs.channelId) as DJS.TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}