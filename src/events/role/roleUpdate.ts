import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildRoleUpdate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildRoleUpdate,
            description: 'guildrolecreate event',
            once: false
        })
    }
    async exec(oldRole: Role, newRole: Role) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newRole.guild.id });

        let msg = "";

        try {
            if (oldRole.name !== newRole.name) {
                msg = `${i18n.twl(lang?.lang ?? "en", "guildroleupdate.name", {
                    oldRole: oldRole.name,
                    newRole: newRole.name,
                    newRoleTag: `<@&${newRole.id}>`
                })}`;
            } else if (oldRole.hexColor !== newRole.hexColor) {
                msg = `${i18n.twl(lang?.lang ?? "en", "guildroleupdate.color", {
                    oldRole: oldRole.hexColor.toString(),
                    newRole: newRole.hexColor.toString(),
                    newRoleTag: `<@&${newRole.id}>`,
                    newRoleName: newRole.name
                })}`;
            } else {
                return;
            }
            if (!newRole.guild) return;
            if (!newRole.guild.available) return;
            const embed = new EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildroleupdate.title")}**`)
                .setDescription(msg)
                .setThumbnail(`${newRole.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newRole.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}