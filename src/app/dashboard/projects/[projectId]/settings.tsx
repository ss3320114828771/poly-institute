'use client'

export default function ProjectSettings() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Project Settings</h2>
      
      <div className="bg-gray-800 p-6 rounded-lg space-y-4">
        <div>
          <label className="block mb-2">Project Name</label>
          <input type="text" className="w-full p-2 bg-gray-700 rounded" placeholder="Enter name" />
        </div>
        
        <div>
          <label className="block mb-2">Description</label>
          <textarea className="w-full p-2 bg-gray-700 rounded" rows={4} placeholder="Enter description"></textarea>
        </div>
        
        <button className="bg-blue-600 text-white px-6 py-2 rounded">Save Changes</button>
      </div>
    </div>
  )
}