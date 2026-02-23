export interface Task {
  id: number
  title: string
  description?: string
  status: 'pending' | 'progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
  assignedTo?: number
  projectId?: number
}

export interface TaskComment {
  id: number
  taskId: number
  userId: number
  content: string
  createdAt: Date
}