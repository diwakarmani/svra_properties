import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { SESSION_COOKIE, readSession } from '@/lib/server/session'

export async function GET() {
  const session = await readSession((await cookies()).get(SESSION_COOKIE)?.value)
  if (!session) return NextResponse.json({ message: 'Not signed in.' }, { status: 401, headers: { 'Cache-Control': 'no-store' } })
  return NextResponse.json(session, { headers: { 'Cache-Control': 'no-store' } })
}
