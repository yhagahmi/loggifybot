import { CacheType, ChatInputCommandInteraction } from "discord.js";
import ISubCommand from "../interfaces/ISubCommand";
import bot from "./Bot";
import ISubCommandOption from "../interfaces/ISubCommandOptions";
import { useI18n } from "./Interaction";

export default class SubCommand implements ISubCommand {
    public readonly bot: bot;
    public readonly name: string;

    constructor(bot: bot, options: ISubCommandOption) {
        this.bot = bot;
        this.name = options.name;
    }

    exec(interaction: ChatInputCommandInteraction<CacheType>): void {
    }
    
}