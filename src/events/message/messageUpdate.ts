import { EmbedBuilder, Events, Guild, GuildBan, GuildMember, Role, RoleManager, TextChannel, User } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import { useI18n } from "../../core/classes/Interaction";
import { Message } from "discord.js";

export default class messageUpdate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.MessageUpdate,
            description: 'msgupd event',
            once: false
        })
    }
    async exec(oldMsg: Message, newMsg: Message) {
        const i18n = useI18n();
        const lang = await GuildConfig.findOne({ guildId: newMsg.guild?.id });

        let msg = "";

        try {
            if (!newMsg.guild) return;
            if (!newMsg.guild.available) return;

            if (!oldMsg.content || !newMsg.content) {
                return;
            }
            if (newMsg.author.id === this.bot.user?.id) return;
            if (oldMsg.content === newMsg.content) return;

            const pOldMsg = oldMsg.content.length > 1024 ? `${oldMsg.content.slice(0, 1010)}...` : oldMsg;
            const PNewMsg = newMsg.content.length > 1024 ? `${newMsg.content.slice(0, 1010)}...` : newMsg;

            const messageLink = `https://discord.com/channels/${newMsg.guild.id}/${newMsg.channel.id}/${newMsg.id}`;

            const embed = new EmbedBuilder()
                .setColor('Yellow')
                .setTimestamp() // Добавляет временную метку
                .setTitle(`<a:Warn:1428439349724319754> ${i18n.twl(lang?.lang ?? "en", "logs.title")}\n**${i18n.twl(lang?.lang ?? "en", "message.updated")}**`)
                .setDescription(`${i18n.twl(lang?.lang ?? "en", "message.updated.msg", {
                    author: `${newMsg.author}`,
                    msglink: `${messageLink}`
                })}`)
                .addFields(
                    {
                        name: `${i18n.twl(lang?.lang ?? "en", "message.updated.old")}`,
                        value: `${pOldMsg}`,
                        inline: true
                    },
                    {
                        name: `${i18n.twl(lang?.lang ?? "en", "message.updated.new")}`,
                        value: `${PNewMsg}`,
                        inline: true
                    }
                )
                .setThumbnail(`${newMsg.guild.iconURL({ size: 1024, extension: 'jpg' })}`)
            if (lang?.lang && lang?.logs?.enabled && lang?.logs?.channelId)
                (await newMsg.guild?.channels.fetch(lang?.logs.channelId) as TextChannel)?.send({
                    embeds: [embed]
                })
        } catch (error) {
            console.log(error)
        }
    }
}