import * as DJS from 'discord.js';

import Bot from "../classes/Bot";
import GuildConfig from '../schemas/GuildConfig';

export class Util {
    bot: Bot;

    constructor(bot: Bot) {
        this.bot = bot;
    }

    getMe(data: { guild: DJS.Guild } | DJS.Guild | null | undefined) {
        if (!data) return null;

        if ("guild" in data) {
            return data.guild?.members.me ?? null;
        }

        if ("members" in data) {
            return data.members.me ?? null;
        }

        return null;
    }

    async getGuildLang(
        guildId: string | undefined | null,
    ) {
        const guild = await GuildConfig.findOne({ guildId: guildId });

        return guild?.lang;
    }
}