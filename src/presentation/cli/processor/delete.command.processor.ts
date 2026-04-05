import { Task } from "../../../domain/entity/task";
import { TaskJsonRepository } from "../../../infra/task.json.repository";
import { InvalidCommandException } from "../exception/invalid-command.exception";
import { CommandAction } from "../type";
import { ICommandProcessor } from "./command.processor.type";

export class DeleteCommandProcessor implements ICommandProcessor {
  type: CommandAction = 'delete';

  constructor(private repository: TaskJsonRepository) {}

  process(command: string, args: string[]): Task {
    let valid = true;

    if (command !== this.type) {
      valid = false;
    }

    if (args.length !== 1) {
      valid = false;
    }

    if (!valid) throw new InvalidCommandException(command);

    const id = args[0];

    this.repository.delete(id);
    console.log(`Task deleted successfully (ID: ${id})`);

    return undefined as any;
  }
}
