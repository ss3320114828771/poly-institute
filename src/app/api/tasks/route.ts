import { NextResponse } from 'next/server'

const tasks = [
  { id: 1, title: 'Complete assignment', status: 'pending' },
  { id: 2, title: 'Submit project', status: 'completed' },
]

export async function GET() {
  return NextResponse.json({ tasks })
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ 
    success: true, 
    task: { id: 3, ...body }
  })
}