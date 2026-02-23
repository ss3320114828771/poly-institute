'use client'

import TaskCard from './task-card'

interface TaskColumnProps {
  title: string
  tasks: any[]
  color: string
}

export default function TaskColumn({ title, tasks, color }: TaskColumnProps) {
  return (
    <div className="bg-gray-900 p-4 rounded-lg">
      <h3 className={`font-bold mb-4 ${color}`}>{title}</h3>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}