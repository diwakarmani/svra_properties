import { NextResponse, type NextRequest } from 'next/server'
import { DASHBOARD_ROLES, SESSION_COOKIE, readSession } from '@/lib/server/session'

// Authentication (valid signed session) and authorization (role) for the dashboard, before anything renders
export async function proxy(request: NextRequest) {
  const session = await readSession(request.cookies.get(SESSION_COOKIE)?.value)
  if (!session) {
    const url = new URL('/signin', request.url)
    return NextResponse.redirect(url)
  }
  if (!DASHBOARD_ROLES.includes(session.role)) return NextResponse.redirect(new URL('/forbidden', request.url))
  const res = NextResponse.next()
  res.headers.set('Cache-Control', 'no-store')
  return res
}

export const config = { matcher: ['/dashboard/:path*'] }
