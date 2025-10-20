import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, Invite, InviteGuild, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";

export default class inviteCreate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.InviteCreate,
            description: 'sadasdawd event',
            once: false
        })
    }
    async exec(invite: Invite) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: invite.guild?.id });

        if (!invite.guild || invite.guild instanceof InviteGuild) return;

        try {
            const msg = `${i18n.twl(lang?.lang ?? "en", "inviteCreate.msg", {
                member: `${invite.inviter}`,
                url: `${invite.url}`
            })}`


            const embed = new EmbedBuilder()
                .setColor('Green')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:True:1428439356640854216> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "inviteCreate")}**`)
                .setDescription(msg)
                .setThumbnail(`${invite.guild?.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await invite.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}