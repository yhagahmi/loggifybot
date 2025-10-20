import { Collection } from "discord.js";
import IConfig from "./IConfig";
import Interaction from "../classes/Interaction";
import SubCommand from "../classes/SubCommand";
import { Util } from "../utils/Util";
import Emojis from "../enums/Emojis";

export default interface IBot {
    readonly config: IConfig;
    readonly commands: Collection<string, Interaction>;
    readonly subCommands: Collection<string, SubCommand>;
    readonly cooldowns: Collection<string, Collection<string, number>>;
    readonly util: Util;

    Init(): void;
    LoadHandlers(): void;
}