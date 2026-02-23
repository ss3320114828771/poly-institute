'use client'

export default function Navbar() {
  return (
    <nav className="bg-gray-900 p-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <span className="text-2xl">﷽</span>
        <span className="text-gray-400">Poly Technical College</span>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-800 rounded">🔔</button>
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <span>U</span>
        </div>
      </div>
    </nav>
  )
}