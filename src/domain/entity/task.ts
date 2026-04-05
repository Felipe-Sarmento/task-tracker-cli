import { TaskCreationFields, TaskStatus } from "./type";



export class Task {
  public id: number;

  public description: string;

  public status: TaskStatus

  public createdAt: Date;

  public updatedAt?: Date;


  constructor(params: TaskCreationFields) {
    this.id = params.id;
    this.description = params.description,
    this.status = params.status;
    this.createdAt = params.createdAt
    this.updatedAt = params.updatedAt
  }


  changeDescription(description: string) {
    this.description = description;
    this.updatedAt = new Date();
  }

  changeStatus(status: TaskStatus) {
    this.status = status;
    this.updatedAt = new Date();
  }

  fields(): any  {
    return {
      id: this.id,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt ?? null,
      status: this.status
    }
  }
}