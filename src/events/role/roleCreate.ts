import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildRoleCreate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildRoleCreate,
            description: 'guildrolecreate event',
            once: false
        })
    }
    async exec(role: Role) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: role.guild.id });

        try {
            const embed = new EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildrolecreate.title")}**`)
                .setDescription(`<@&${role.id}> | **${role.name}** | \`${role.id}\` | ${role.hexColor.toString()}`)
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