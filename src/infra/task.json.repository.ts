import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Task } from "../domain/entity/task";
import { IRepository } from "../domain/repository";
import { TaskFactory } from "../domain/factory/task.factory";

const __dirname = dirname(fileURLToPath(import.meta.url));

export class TaskJsonRepository implements IRepository<Task> {

  private data: Task[] = []

  constructor() {
    const content = readFileSync(join(__dirname, "../data/tasks.json"), "utf-8")
    const data = JSON.parse(content) as any[];

    this.data = data.map((fields) => TaskFactory.create({
      ...fields,
      createdAt: new Date(fields.createdAt),
      updatedAt: fields.updatedAt ? new Date(fields.updatedAt) : new Date(),
    }));
  }

  private persist(): void {
    const json = JSON.stringify(this.data.map(t => t.fields()), null, 2);
    writeFileSync(join(__dirname, "../data/tasks.json"), json, "utf-8");
  }

  create(data: Task): Task {
    const nextId = this.data.length === 0 ? 1 : Math.max(...this.data.map(t => t.id)) + 1;
    data.id = nextId;
    this.data.push(data);
    this.persist();
    return data;
  }

  update(data: Task): Task {
    const idx = this.data.findIndex(t => t.id === data.id);
    if (idx === -1) {
      throw new Error(`Task not found: id ${data.id}`);
    }
    this.data[idx] = data;
    this.persist();
    return data;
  }

  findById(id: string): Task {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      throw new Error(`Invalid ID: ${id}`);
    }
    const task = this.data.find(t => t.id === numericId);
    if (!task) {
      throw new Error(`Task not found: id ${id}`);
    }
    return task;
  }

  list(status?: string): Task[] {
    if (!status) {
      return [...this.data];
    }
    return this.data.filter(t => t.status === status);
  }
  
  delete(id: string): void {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      throw new Error(`Invalid ID: ${id}`);
    }
    const idx = this.data.findIndex(t => t.id === numericId);
    if (idx === -1) {
      throw new Error(`Task not found: id ${id}`);
    }
    this.data.splice(idx, 1);
    this.persist();
  }
}