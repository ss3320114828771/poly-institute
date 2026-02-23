'use client'

interface TaskCardProps {
  task: {
    id: number
    title: string
    status: string
    priority: string
  }
}

export default function TaskCard({ task }: TaskCardProps) {
  const colors = {
    high: 'text-red-400',
    medium: 'text-yellow-400',
    low: 'text-green-400'
  }
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
      <h3 className="font-bold mb-2">{task.title}</h3>
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">{task.status}</span>
        <span className={colors[task.priority as keyof typeof colors]}>
          {task.priority}
        </span>
      </div>
    </div>
  )
}