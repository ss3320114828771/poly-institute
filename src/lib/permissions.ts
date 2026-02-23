export type Role = 'admin' | 'teacher' | 'student'

const permissions = {
  admin: ['create', 'read', 'update', 'delete', 'manage_users'],
  teacher: ['create', 'read', 'update', 'grade'],
  student: ['read', 'submit']
}

export const hasPermission = (role: Role, action: string): boolean => {
  return permissions[role]?.includes(action) || false
}

export const canAccess = (userRole: Role, resource: string): boolean => {
  // Simple access control
  if (userRole === 'admin') return true
  if (userRole === 'teacher' && resource !== 'admin') return true
  if (userRole === 'student' && ['project', 'task'].includes(resource)) return true
  return false
}