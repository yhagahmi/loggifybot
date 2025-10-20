import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildMemberRemove extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildMemberRemove,
            description: 'Guildmemberremov event',
            once: false
        })
    }
    async exec(member: GuildMember) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: member.guild.id });

        try {
            const embed = new EmbedBuilder()
                .setColor('Red')
                .setTimestamp() // Добавляет временную метку
                .setAuthor({ name: `${i18n.twl(lang?.lang ?? "en", "logs.title")}` })
                .setTitle(`${i18n.twl(lang?.lang ?? "en", "guildmemberremove.title")}`)
                .setDescription(`<@${member.id}> | **${member.user.tag}** | \`${member.user.id}\``)
                .setThumbnail(`${member.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await member.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}