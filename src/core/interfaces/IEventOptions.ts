import { Events } from "discord.js";

export default interface IEventOptions {
    readonly name: Events;
    readonly description: string;
    readonly once: boolean;
}