'use client'

export default function ProjectBoard() {
  const columns = ['To Do', 'In Progress', 'Done']
  
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Project Board</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((col) => (
          <div key={col} className="bg-gray-800 p-4 rounded-lg min-h-64">
            <h3 className="font-bold mb-4 text-center">{col}</h3>
            <div className="space-y-2">
              <div className="bg-gray-700 p-3 rounded">Task 1</div>
              <div className="bg-gray-700 p-3 rounded">Task 2</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}