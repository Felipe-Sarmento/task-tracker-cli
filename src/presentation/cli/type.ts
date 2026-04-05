import { ICommandProcessor } from "./processor/command.processor.type";

export type CommandAction = 'add' | 'update' | 'delete' | 'mark-in-progress' | 'mark-done' | 'list';

export type CommandParamType = 'text' | 'number'

export interface Command {
  handler: ICommandProcessor;
  action: CommandAction
  params: CommandParamType[]
}