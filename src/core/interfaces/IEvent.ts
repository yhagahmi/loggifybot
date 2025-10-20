import { Events } from "discord.js";
import bot from "../classes/Bot";

export default interface Event {
    readonly bot: bot;
    readonly name: Events;
    readonly description: string;
    readonly once: boolean;
}