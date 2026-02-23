'use client'

import { useState, useEffect } from 'react'

export function useRealtime() {
  const [messages, setMessages] = useState<any[]>([])
  const [connected, setConnected] = useState(true)

  // Simple function to add a message
  const addMessage = (msg: any) => {
    const newMessages = [...messages, msg]
    setMessages(newMessages)
  }

  // Simulate receiving messages
  useEffect(() => {
    const interval = setInterval(() => {
      const autoMessage = {
        id: Date.now(),
        text: 'New message',
        time: new Date().toLocaleTimeString()
      }
      setMessages([...messages, autoMessage])
    }, 5000)

    return () => clearInterval(interval)
  }, [messages])

  // Send message function
  const sendMessage = (text: string) => {
    const newMessage = {
      id: Date.now(),
      text: text,
      time: new Date().toLocaleTimeString(),
      sent: true
    }
    setMessages([...messages, newMessage])
  }

  return { 
    messages, 
    connected, 
    sendMessage 
  }
}