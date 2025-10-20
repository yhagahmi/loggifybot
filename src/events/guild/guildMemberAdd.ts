import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildMemberAdd extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildMemberAdd,
            description: 'Guildmemberadd event',
            once: false
        })
    }
    async exec(member: GuildMember) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: member.guild.id });
        const target = member.guild.members.fetch(member.id);

        try {
            const embed = new EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildmemberadd.title")}**`)
                .setDescription(`<@${(await target).id}> | **${(await target).user.tag}** | \`${(await target).user.id}\``)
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