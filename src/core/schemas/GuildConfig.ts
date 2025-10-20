import { model, Schema } from "mongoose";

interface iGuildConfig {
    guildId: string;
    lang: 'ru' | 'en';
    logs: {
        enabled: boolean;
        channelId: string;
    }
}

export default model<iGuildConfig>("GuildConfig", new Schema<iGuildConfig>({
    guildId: String,
    lang: { type: String, default: "en", enum: ["ru", "en"] },
    logs: { enabled: Boolean, channelId: String }
}, {
    timestamps: true,
}))