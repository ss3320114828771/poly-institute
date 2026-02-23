import { NextResponse } from 'next/server'

const projects = [
  { id: 1, name: 'Web Development', status: 'Active' },
  { id: 2, name: 'Mobile App', status: 'Progress' },
  { id: 3, name: 'Database', status: 'Planning' },
]

export async function GET() {
  return NextResponse.json({ projects })
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ 
    success: true, 
    project: { id: 4, ...body }
  })
}