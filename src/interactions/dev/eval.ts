import { ApplicationCommandOptionType, CacheType, ChatInputCommandInteraction, EmbedBuilder, MessageFlags, PermissionsBitField, TextBasedChannel } from "discord.js";
import Interaction, { context } from "../../core/classes/Interaction";
import bot from "../../core/classes/Bot";
import Category from "../../core/enums/Category";
import Embed from "../../core/classes/Embed";
import GuildConfig from "../../core/schemas/GuildConfig";
import { inspect } from "util";

const bannedKeywords = new Set([
  "process",
  "require",
  "fs",
  "child_process",
  "while",
  "for",
  "setInterval",
  "setTimeout",
  "import",
]);

export default class EvalCMD extends Interaction {
  constructor(bot: bot) {
    super(bot, {
      name: 'eval',
      description: 'Eval',
      category: Category.dev,
      default_member_permissions: PermissionsBitField.Flags.Administrator,
      dm_permission: true,
      cooldown: 3,
      options: [
        {
          name: 'input',
          description: 'Input to eval',
          required: true,
          type: ApplicationCommandOptionType.String
        }
      ],
      dev: true
    });
  };

  async exec(interaction: ChatInputCommandInteraction<CacheType>) {
    function safeEval(code: any) {
      if (interaction.user.id !== "1122163272821518336") {
        for (const keyword of bannedKeywords) {
          if (code.indexOf(keyword) !== -1) {
            throw new Error("This code contains disallowed keywords.");
          }
        }
      }
      return eval(code);
    }
    const code = interaction.options.getString("input") || "";
    const token = this.bot.config.token.split("").join("[^]{0,2}");
    const rev = this.bot.config.token.split("").reverse().join("[^]{0,2}");
    const filter = new RegExp(`${token}|${rev}`, "g");

    const embed = new EmbedBuilder();
    embed.setColor("#208efa");
    await interaction.deferReply();

    try {
      let hrDiff;
      const hrStart = process.hrtime();
      hrDiff = process.hrtime(hrStart);
      let output = eval(code);
      if (output instanceof Promise || (Boolean(output) && typeof output.then === "function" && typeof output.catch === "function")) output = await output;
      output = inspect(output, { depth: 0, maxArrayLength: null });
      output = output.replace(filter, "[TOKEN]");
      output = this.clean(output)
      if (output.length < 1950) {
        const emb = new EmbedBuilder()
        .setColor('#208efa')
        .setDescription(`\`\`\`ts\n# Output type: ${await EvalCMD.typeOf(eval(code), true)}\n# Execution time: ${hrDiff[0] > 0 ? `${hrDiff[0]}s ` : ''}${hrDiff[1] / 1000000}ms\n# Output:\`\`\`\n\`\`\`yaml\n\n${output}\n\`\`\``)
        return interaction.editReply({ embeds: [emb] });
      } else {
        throw new Error("DiscordAPIError: Invalid Form Body\ncontent: Must be 2000 or fewer in length.")
      }
    } catch (error: any) {
      return interaction.editReply({ content: `${error}` });
    }
  }
  private clean(text: string): string {
    return text
      .replace(/`/g, "`" + String.fromCharCode(8203))
      .replace(/@/g, "@" + String.fromCharCode(8203));
  };
  static async typeOf(val: any, generic: boolean = false): Promise<any> {
    let type = (e: any) => Object.prototype.toString.call(e).slice(8, -1);

    if (generic && Array.isArray(val)) {
      if (val.length > 0) {
        let types = new Set(val.map(e => e?.constructor?.name ?? type(e)))

        return `Array<${Array.from(types).join(" | ")}>`
      }

      return "Array"
    }

    if (generic && val instanceof Promise) {
      return `Promise<${await this.typeOf(await val, generic)}>`
    }

    if (val?.constructor !== undefined) {
      return val.constructor.name;
    }

    return type(val);
  }
}