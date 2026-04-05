import { Task } from "../../../domain/entity/task";
import { TaskFactory } from "../../../domain/factory/task.factory";
import { TaskJsonRepository } from "../../../infra/task.json.repository";
import { InvalidCommandException } from "../exception/invalid-command.exception";
import { CommandAction } from "../type";
import { ICommandProcessor } from "./command.processor.type";



export class AddCommandProcessor implements ICommandProcessor {
  type: CommandAction = 'add';

  constructor (private repository: TaskJsonRepository) {
  }

  process(command: string, args: string[]): Task {
    let valid = true;

    if (command !== this.type) {
      valid = false;
    }

    if (args.length !== 1) {
      valid = false;
    }

    if (!valid) throw new InvalidCommandException(command);

    const description = args[0];

    // Validar ID

    const task = TaskFactory.create({
      id: 1,
      description: description,
      status: 'todo',
      createdAt: new Date(),
      updatedAt: new Date()
    })

    const created = this.repository.create(task);
    console.log(`Task added successfully (ID: ${created.id})`);
    return created;
  }
}