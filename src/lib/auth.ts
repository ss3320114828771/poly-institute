export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'teacher' | 'student'
}

export const checkAuth = (): User | null => {
  // Simple auth check
  const token = document.cookie.includes('auth-token')
  return token ? { id: '1', name: 'User', email: 'user@example.com', role: 'student' } : null
}

export const login = (email: string, password: string): boolean => {
  // Simple login
  document.cookie = 'auth-token=demo; path=/'
  return true
}

export const logout = (): void => {
  document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
}