'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()
  
  const menu = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Projects', href: '/dashboard/projects', icon: '📁' },
    { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
  ]
  
  return (
    <div className="w-64 bg-gray-900 h-screen fixed left-0 top-0 p-4">
      <div className="text-center mb-8">
        <div className="text-3xl mb-2">﷽</div>
        <h2 className="font-bold">Poly Technical</h2>
      </div>
      
      <nav>
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block p-3 mb-2 rounded ${
              pathname === item.href ? 'bg-blue-600' : 'hover:bg-gray-800'
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  )
}