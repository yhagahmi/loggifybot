import { ChatInputCommandInteraction } from "discord.js";
import bot from "../classes/Bot";
import { useI18n } from "../classes/Interaction";

export default interface ISubCommand {
    readonly bot: bot;
    readonly name: string;

    exec(interaction: ChatInputCommandInteraction): void;
}