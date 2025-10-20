import Category from "../enums/Category";

export default interface IInteractionOptions {
    readonly name: string;
    readonly description: string;
    readonly category: Category;
    readonly options: object;
    readonly default_member_permissions: bigint;
    readonly dm_permission: boolean;
    readonly cooldown: number;
    readonly dev: boolean;
}