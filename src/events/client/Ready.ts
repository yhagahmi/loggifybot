import { ActivityType, Collection, Events, GuildChannel, REST, Routes, TextChannel } from "discord.js";
import bot from "../../core/classes/Bot";
import Event from "../../core/classes/Event";
import Interaction from "../../core/classes/Interaction";

export default class Ready extends Event {
    constructor(bot: bot) {
        super(bot, {
            name: Events.ClientReady,
            description: 'Ready event',
            once: true
        })
    }

    async exec() {
        console.log(`✅ ${this.bot.user?.tag} is ready!`);

        const statuses = [
            {
                name: 'custom',
                type: ActivityType.Custom,
                state: '/help | Serving {guildCount} guilds'
            },
            {
                name: 'custom',
                type: ActivityType.Custom,
                state: 'Change the bot language | /language'
            },
            {
                name: 'custom',
                type: ActivityType.Custom,
                state: 'Best logger for your server! | {guildCount} servers'
            }
        ];

        let currentIndex = 0;

        setInterval(() => {
            const bot = this.bot; // Ensure 'bot' is accessible (from your context)
            if (!bot || !bot.user) return; // Safety check for bot and bot.user

            const guildCount = bot.guilds.cache.size;
            const status = statuses[currentIndex];

            if (status) { // Check if status is defined
                bot.user.setPresence({
                    activities: [{
                        name: status.name,
                        type: status.type,
                        state: status.state.replace('{guildCount}', `${guildCount}`)
                    }],
                });
            }

            currentIndex = (currentIndex + 1) % statuses.length;
        }, 30000);

        const clientId = this.bot.config.discordClientId;

        const commands: object[] = this.GetJson(this.bot.commands);

        const rest = new REST().setToken(this.bot.config.token);

        const globalCommands: any = await rest.put(Routes.applicationCommands(clientId), {
            body: this.GetJson(this.bot.commands.filter(command => command))
        });
        console.log(`✅ Successfully loaded ${globalCommands.length} global application (/) commands.`)

    }

    private GetJson(commands: Collection<string, Interaction>): object[] {
        const data: object[] = [];

        commands.forEach(command => {
            data.push({
                name: command.name,
                description: command.description,
                options: command.options,
                default_member_permissions: command.default_member_permissions.toString(),
                dm_permission: command.dm_permission
            })
        });

        return data;
    }
}