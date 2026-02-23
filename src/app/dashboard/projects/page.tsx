'use client'

import Link from 'next/link'

export default function ProjectsPage() {
  const projects = [
    { id: 1, name: 'Web Development', status: 'Active', progress: 75 },
    { id: 2, name: 'Mobile App', status: 'Progress', progress: 45 },
    { id: 3, name: 'Database', status: 'Planning', progress: 20 },
    { id: 4, name: 'AI Project', status: 'Review', progress: 90 },
  ]

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">
        <span className="text-red-500">Projects</span>
        <span className="mr-2 text-gray-400 text-xl">منصوبے</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <Link key={p.id} href={`/dashboard/projects/${p.id}`}>
            <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700">
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-green-400">{p.status}</p>
              <div className="w-full bg-gray-600 h-2 mt-2">
                <div className="bg-blue-500 h-2" style={{width: p.progress + '%'}}></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}