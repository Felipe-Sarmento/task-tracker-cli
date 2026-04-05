import { Task } from "../entity/task";
import { TaskCreationFields } from "../entity/type";



export class TaskFactory {
  static create(data: TaskCreationFields): Task {
    return new Task(data)
  }
}