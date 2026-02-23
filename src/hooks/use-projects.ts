'use client'

import { useState, useEffect } from 'react'

// Define Project type
interface Project {
  id: number
  name: string
  status: string
  progress?: number
  members?: number
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch projects
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data.projects || [])
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching projects:', error)
        setLoading(false)
      })
  }, [])

  const createProject = async (data: any) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      const result = await res.json()
      
      if (result.project) {
        setProjects((prevProjects: Project[]) => [...prevProjects, result.project])
      }
      
      return result
    } catch (error) {
      console.error('Error creating project:', error)
      return { success: false, error }
    }
  }

  return { projects, loading, createProject }
}