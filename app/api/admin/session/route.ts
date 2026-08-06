import { NextResponse } from 'next/server'
import { adminCookie, createSession, isAdmin, validCredentials } from '@/lib/admin-auth'
import { isAdminConfigured, isAdminLoginConfigured } from '@/lib/admin-sanity'

export async function GET() {
  return NextResponse.json({ authenticated: await isAdmin(), configured: isAdminLoginConfigured(), writeConfigured: isAdminConfigured() })
}

export async function POST(request: Request) {
  const { username, password } = await request.json()
  if (!validCredentials(String(username), String(password))) return NextResponse.json({ error: 'Incorrect username or password.' }, { status: 401 })
  const response = NextResponse.json({ authenticated: true })
  response.cookies.set(adminCookie, createSession(), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 8 * 60 * 60 })
  return response
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false })
  response.cookies.delete(adminCookie)
  return response
}
