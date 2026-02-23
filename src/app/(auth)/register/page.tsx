'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate registration
    setTimeout(() => {
      document.cookie = 'auth-token=demo-token; path=/'
      router.push('/dashboard')
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 animate-gradient bg-300"></div>
      
      {/* 3D Elements */}
      <div className="absolute top-10 right-10 w-32 h-32 border-4 border-blue-500/30 rounded-lg rotate-45 animate-spin-slow"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-green-500/30 rounded-full animate-pulse-slow"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-effect rounded-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-rgb mb-2">﷽</h1>
            <h2 className="text-3xl font-bold text-white">Register</h2>
            <p className="text-gray-400 font-urdu mt-2">نیا اکاؤنٹ بنائیں</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-rgb focus:outline-none transition-colors text-white"
                placeholder="Enter your full name"
              />
            </div>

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
                placeholder="Create a password"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Confirm Password</label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-rgb focus:outline-none transition-colors text-white"
                placeholder="Confirm your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-rgb text-black font-bold rounded-lg hover:scale-105 transition-transform disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-rgb hover:underline">
              Login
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