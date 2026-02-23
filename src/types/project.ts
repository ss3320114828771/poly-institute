export interface Project {
  id: number
  name: string
  description?: string
  status: 'active' | 'completed' | 'archived'
  startDate?: Date
  endDate?: Date
  members?: number[]
}

export interface ProjectTask {
  id: number
  projectId: number
  title: string
  description?: string
  status: 'todo' | 'progress' | 'done'
  assignedTo?: number
  dueDate?: Date
}