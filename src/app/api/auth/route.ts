import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()
  
  return NextResponse.json({ 
    success: true, 
    message: 'Login successful',
    user: { name: body.email, role: 'student' }
  })
}

export async function GET() {
  return NextResponse.json({ 
    status: 'Auth API is working',
    message: 'بسم اللہ الرحمن الرحیم'
  })
}