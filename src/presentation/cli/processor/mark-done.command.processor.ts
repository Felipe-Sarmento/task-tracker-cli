import { Task } from "../../../domain/entity/task";
import { TaskJsonRepository } from "../../../infra/task.json.repository";
import { InvalidCommandException } from "../exception/invalid-command.exception";
import { CommandAction } from "../type";
import { ICommandProcessor } from "./command.processor.type";

export class MarkDoneCommandProcessor implements ICommandProcessor {
  type: CommandAction = 'mark-done';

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

    const task = this.repository.findById(id);
    task.changeStatus('done');
    const updated = this.repository.update(task);

    console.log(`Task marked as done (ID: ${updated.id})`);
    return updated;
  }
}
