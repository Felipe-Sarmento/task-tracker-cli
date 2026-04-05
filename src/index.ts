import { CommandHandler } from "./presentation/cli/command.handler";
import { CommandAction } from "./presentation/cli/type";

const args = process.argv.slice(2);

const command = args[0] as CommandAction;

const handler = new CommandHandler().handle(command, args.splice(1));