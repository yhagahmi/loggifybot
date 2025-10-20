import { ChatInputCommandInteraction, AutocompleteInteraction, CacheType } from "discord.js";
import Category from "../enums/Category";
import IInteraction from "../interfaces/IInteraction";
import bot from "./Bot";
import IInteractionOptions from "../interfaces/IIInteractionOptions";
import { I18n } from "../utils/i18n";
import { createReactiveContext } from "../utils/context";
import translations, { lang } from "../../translations";
import { APIs } from "../enums/APIs";

export const context = createReactiveContext<I18n<typeof translations>>()
export const useI18n = context.useContext

export default class Interaction implements IInteraction {
    public readonly bot: bot;
    public readonly name: string;
    public readonly description: string;
    public readonly category: Category;
    public readonly options: object;
    public readonly default_member_permissions: bigint;
    public readonly dm_permission: boolean;
    public readonly cooldown: number;
    public readonly dev: boolean;
    APIs: typeof APIs = APIs;

    constructor(bot: bot, options: IInteractionOptions) {
        this.bot = bot;
        this.name = options.name;
        this.description = options.description;
        this.category = options.category;
        this.options = options.options;
        this.default_member_permissions = options.default_member_permissions;
        this.dm_permission = options.dm_permission;
        this.cooldown = options.cooldown;
        this.dev = options.dev;
    }

    run(interaction: ChatInputCommandInteraction<CacheType>) {

        const execute = context.provider(() => {
            this.exec(interaction)
        }, lang)

        execute()
    }

    exec(interaction: ChatInputCommandInteraction<CacheType>): void {
    }
    autocomplete(interaction: AutocompleteInteraction<CacheType>): void {
    }
    
}