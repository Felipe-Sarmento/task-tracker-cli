import { TaskJsonRepository } from "../../infra/task.json.repository";
import { AddCommandProcessor } from "./processor/add.command.processor";
import { UpdateCommandProcessor } from "./processor/update.command.processor";
import { DeleteCommandProcessor } from "./processor/delete.command.processor";
import { MarkInProgressCommandProcessor } from "./processor/mark-in-progress.command.processor";
import { MarkDoneCommandProcessor } from "./processor/mark-done.command.processor";
import { ListCommandProcessor } from "./processor/list.command.processor";
import { Command, CommandAction } from "./type";



export class CommandRegistry {

  public commands: Map<CommandAction, Command> = new Map<CommandAction, Command>();

  private readonly repository: TaskJsonRepository;

  constructor() {
    this.repository = new TaskJsonRepository();

    this.commands.set("add", { handler: new AddCommandProcessor(this.repository), action: "add", params: ["text"] });
    this.commands.set("update", { handler: new UpdateCommandProcessor(this.repository), action: "update", params: ["number", "text"] });
    this.commands.set("delete", { handler: new DeleteCommandProcessor(this.repository), action: "delete", params: ["number"] });
    this.commands.set("mark-in-progress", { handler: new MarkInProgressCommandProcessor(this.repository), action: "mark-in-progress", params: ["number"] });
    this.commands.set("mark-done", { handler: new MarkDoneCommandProcessor(this.repository), action: "mark-done", params: ["number"] });
    this.commands.set("list", { handler: new ListCommandProcessor(this.repository), action: "list", params: ["text"] });
  }

  getByCommand(command: CommandAction) {
    return this.commands.get(command);
  }
}