


export class InvalidCommandException extends Error {
  constructor(command: string) {
    super(`The command ${command} is not valid`)
  }
}