


export interface IRepository<T> {
  create(data: T): T;
  update(data: T): T;
  findById(id: string): T;
  list(status?: string): T[];
  delete(id: string): void;
}