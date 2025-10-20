import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildRoleDelete extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildRoleDelete,
            description: 'guildroledelete event',
            once: false
        })
    }
    async exec(role: Role) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: role.guild.id });

        try {
            if (!role.guild) return;
            if (!role.guild.available) return;

            const embed = new EmbedBuilder()
                .setColor('Red')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:False:1428439271353614426> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildroledelete.title")}**`) 
                .setDescription(`**${role.name}** | \`${role.id}\` | ${role.hexColor.toString()}`)
                .setThumbnail(`${role.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await role.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}