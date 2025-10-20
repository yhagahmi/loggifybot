import { AutocompleteInteraction, ChatInputCommandInteraction } from "discord.js";
import bot from "../classes/Bot";
import Category from "../enums/Category";
import { useI18n } from "../classes/Interaction";

export default interface IInteraction {
    readonly bot: bot;
    readonly name: string;
    readonly description: string;
    readonly category: Category;
    readonly options: object;
    readonly default_member_permissions: bigint;
    readonly dm_permission: boolean;
    readonly cooldown: number;
    readonly dev: boolean;
    
    exec(interaction: ChatInputCommandInteraction): void;
    autocomplete(interaction: AutocompleteInteraction): void;
}