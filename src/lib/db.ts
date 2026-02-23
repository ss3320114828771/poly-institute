// Simple in-memory database
const db = {
  users: [
    { id: 1, name: 'Admin', email: 'admin@poly.edu', role: 'admin' }
  ],
  projects: [
    { id: 1, name: 'Web Development', status: 'active' },
    { id: 2, name: 'Mobile App', status: 'active' }
  ],
  tasks: [
    { id: 1, title: 'Complete project', status: 'pending' }
  ]
}

export const getDB = () => db

export const query = (collection: keyof typeof db) => {
  return db[collection]
}