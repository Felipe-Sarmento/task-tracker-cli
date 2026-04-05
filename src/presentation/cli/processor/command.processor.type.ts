import { Task } from "../../../domain/entity/task";
import { TaskJsonRepository } from "../../../infra/task.json.repository";
import { CommandAction } from "../type"


export interface ICommandProcessor {
  type: CommandAction;

  process(command: string, args?: string[]): Task  | Task[];
}