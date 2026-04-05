

export type TaskStatus = 'todo' | 'in-progress' | 'done'


export interface TaskCreationFields {
  id: number, 
  description: string, 
  status: TaskStatus, 
  createdAt: Date, 
  updatedAt: Date
}