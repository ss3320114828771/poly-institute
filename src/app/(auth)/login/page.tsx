'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate login
    setTimeout(() => {
      document.cookie = 'auth-token=demo-token; path=/'
      router.push('/dashboard')
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-green-500/10 to-blue-500/10 animate-gradient bg-300"></div>
      
      {/* 3D Floating Elements */}
      <div className="absolute top-20 left-20 w-40 h-40 bg-red-500/20 rounded-full blur-3xl float-animation"></div>
      <div className="absolute bottom-20 right-20 w-60 h-60 bg-blue-500/20 rounded-full blur-3xl float-animation animation-delay-2000"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-effect rounded-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-rgb mb-2">﷽</h1>
            <h2 className="text-3xl font-bold text-white">Login</h2>
            <p className="text-gray-400 font-urdu mt-2">اپنے اکاؤنٹ میں سائن ان کریں</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-rgb focus:outline-none transition-colors text-white"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-rgb focus:outline-none transition-colors text-white"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-rgb text-black font-bold rounded-lg hover:scale-105 transition-transform disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            Don't have an account?{' '}
            <Link href="/register" className="text-rgb hover:underline">
              Register
            </Link>
          </p>

          <p className="mt-4 text-center font-urdu text-sm text-gray-500">
            إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
          </p>
        </div>
      </div>
    </div>
  )
}