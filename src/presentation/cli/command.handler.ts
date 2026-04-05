import { TaskJsonRepository } from "../../infra/task.json.repository";
import { CommandRegistry } from "./command.registry";
import { InvalidCommandException } from "./exception/invalid-command.exception";
import { CommandAction } from "./type";


export class CommandHandler {
  private readonly registry: CommandRegistry
  constructor(
  ) {
    this.registry = new CommandRegistry();
  }



  handle(command: CommandAction, args?: string[]) {

    const retrieved = this.registry.getByCommand(command);

    if (!retrieved) throw new InvalidCommandException(command);

    retrieved.handler.process(command, args);
  }
}