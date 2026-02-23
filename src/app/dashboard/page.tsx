'use client'

import { useEffect, useState } from 'react'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    projects: 12,
    tasks: 45,
    members: 8,
    completed: 23
  })

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        <span className="text-rgb">Dashboard</span>
        <span className="font-urdu text-2xl ml-4 text-gray-400">ڈیش بورڈ</span>
      </h1>

      {/* Stats Cards with 3D Effect */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Projects', value: stats.projects, icon: '📁', color: 'from-blue-500 to-cyan-500' },
          { label: 'Active Tasks', value: stats.tasks, icon: '✅', color: 'from-green-500 to-emerald-500' },
          { label: 'Team Members', value: stats.members, icon: '👥', color: 'from-purple-500 to-pink-500' },
          { label: 'Completed', value: stats.completed, icon: '🎯', color: 'from-orange-500 to-red-500' },
        ].map((stat, i) => (
          <div
            key={i}
            className="card-3d p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-rgb"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{stat.icon}</span>
              <span className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </span>
            </div>
            <p className="text-gray-400">{stat.label}</p>
            <p className="font-urdu text-sm text-gray-500 mt-2">
              {stat.label === 'Total Projects' ? 'کل منصوبے' :
               stat.label === 'Active Tasks' ? 'فعال کام' :
               stat.label === 'Team Members' ? 'ٹیم ممبران' : 'مکمل شدہ'}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-rgb">Recent Projects</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                <div>
                  <p className="font-semibold">Project {i}</p>
                  <p className="text-sm text-gray-400">Updated 2 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-rgb">Upcoming Tasks</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                <div>
                  <p className="font-semibold">Task {i}</p>
                  <p className="text-sm text-gray-400">Due in {i} days</p>
                </div>
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Animation Element */}
      <div className="mt-8 relative h-32 overflow-hidden rounded-xl glass-effect">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-2xl text-rgb animate-pulse">
            إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 animate-gradient bg-300"></div>
      </div>
    </div>
  )
}