import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class guildMemberUpdate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildMemberUpdate,
            description: 'asdasdaw asas',
            once: false
        })
    }
    async exec(oldMember: GuildMember, newMember: GuildMember) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newMember.guild.id });

        let msg = "";

        try {
            
            const embed = new EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "guildmember.updated")}**`)
                .setDescription(`🧐`)
                .addFields(
                    {
                        name: `${oldMember.user.username} => ${newMember.user.username}`,
                        value: `
                        ${newMember}
                        \`${newMember.id}\`
                        ${oldMember.displayName} => ${newMember.displayName}
                        ${newMember.displayHexColor.toString()}
                        ${newMember.displayColor.toString()}
                        `,
                        inline: true
                    }
                )
                .setThumbnail(`${newMember.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
                .setImage(newMember.displayAvatarURL({size: 1024, extension: 'jpg'}))
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newMember.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}