'use client'

import { useState, useEffect } from 'react'
import { checkAuth, login as authLogin, logout as authLogout } from '@/lib/auth'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const user = checkAuth()
    setUser(user as any)
    setLoading(false)
  }, [])

  const login = (email: string, password: string) => {
    const success = authLogin(email, password)
    if (success) {
      setUser(checkAuth() as any)
    }
    return success
  }

  const logout = () => {
    authLogout()
    setUser(null)
  }

  return { user, loading, login, logout }
}