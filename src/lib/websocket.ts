// Simple WebSocket mock
type MessageHandler = (data: any) => void

class SimpleWebSocket {
  private handlers: MessageHandler[] = []
  
  connect() {
    console.log('WebSocket connected')
    return this
  }
  
  onMessage(handler: MessageHandler) {
    this.handlers.push(handler)
  }
  
  send(data: any) {
    console.log('Sending:', data)
    // Simulate response
    setTimeout(() => {
      this.handlers.forEach(h => h({ received: true, data }))
    }, 100)
  }
  
  disconnect() {
    console.log('WebSocket disconnected')
  }
}

export const ws = new SimpleWebSocket()