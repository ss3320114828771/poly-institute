'use client'

export default function SettingsPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">
        <span className="text-red-500">Settings</span>
        <span className="mr-2 text-gray-400 text-xl">ترتیبات</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Profile</h2>
          <p className="text-gray-400">Update your info</p>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Security</h2>
          <p className="text-gray-400">Change password</p>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Notifications</h2>
          <p className="text-gray-400">Manage alerts</p>
        </div>
      </div>
    </div>
  )
}