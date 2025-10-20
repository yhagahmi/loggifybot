import { Events, Guild } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import GuildConfig from "../../core/schemas/GuildConfig";
import Embed from "../../core/classes/Embed";

export default class GuildCreate extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.GuildCreate,
            description: 'GuildCreate event',
            once: false
        })
    }
    async exec(guild: Guild) {
        try {
            if (!await GuildConfig.exists({ guildId: guild.id }))
                await GuildConfig.create({ guildId: guild.id, lang: 'en' })
        } catch (err) {
            console.error(err)
        }

        const owner = await guild.fetchOwner();
        guild.systemChannel?.send({ embeds: [
            new Embed(this.bot)
            .setAuthor(owner.user)
            .setDescription(`Thank you for inviting me on your server!`)
            .build()
        ] })
        .catch();
    }
}