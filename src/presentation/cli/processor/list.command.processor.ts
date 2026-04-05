import { Task } from "../../../domain/entity/task";
import { TaskJsonRepository } from "../../../infra/task.json.repository";
import { InvalidCommandException } from "../exception/invalid-command.exception";
import { CommandAction } from "../type";
import { ICommandProcessor } from "./command.processor.type";

export class ListCommandProcessor implements ICommandProcessor {
  type: CommandAction = 'list';

  constructor(private repository: TaskJsonRepository) {}

  process(command: string, args?: string[]): Task[] {
    let valid = true;

    if (command !== this.type) {
      valid = false;
    }

    if (args && args.length > 1) {
      valid = false;
    }

    if (!valid) throw new InvalidCommandException(command);

    const status = args && args.length === 1 ? args[0] : undefined;
    const tasks = this.repository.list(status);

    if (tasks.length === 0) {
      console.log('No tasks found.');
    } else {
      tasks.forEach((task) => {
        const createdAt = task.createdAt.toLocaleString();
        console.log(`[${task.id}] ${task.description} (${task.status}) - Created: ${createdAt}`);
      });
    }

    return tasks;
  }
}
