'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function ProjectDetailPage() {
  const params = useParams()
  const id = params.projectId

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">
        Project {id}
        <span className="mr-2 text-gray-400 text-xl">منصوبہ</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href={`/dashboard/projects/${id}/board`}>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h2 className="text-2xl mb-2">📋</h2>
            <p>Board</p>
          </div>
        </Link>
        
        <Link href={`/dashboard/projects/${id}/settings`}>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h2 className="text-2xl mb-2">⚙️</h2>
            <p>Settings</p>
          </div>
        </Link>
        
        <div className="bg-gray-800 p-6 rounded-lg text-center">
          <h2 className="text-2xl mb-2">📊</h2>
          <p>Analytics</p>
        </div>
      </div>
    </div>
  )
}