export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'teacher' | 'student'
  department?: string
  enrolledCourses?: number[]
  createdAt: Date
}

export interface UserProfile {
  userId: number
  bio?: string
  avatar?: string
  phone?: string
  address?: string
}