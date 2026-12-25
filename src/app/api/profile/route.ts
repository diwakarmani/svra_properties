import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ensureIdentity, findIdentity, summarise } from '@/lib/server/profile'
import { SESSION_COOKIE, SESSION_SECONDS, cookieOptions, readSession, signSession } from '@/lib/server/session'

const headers = { 'Cache-Control': 'no-store' }

export async function GET() {
  const store = await cookies()
  const session = await readSession(store.get(SESSION_COOKIE)?.value)
  if (!session) return NextResponse.json({ message: 'Not signed in.' }, { status: 401, headers })

  let lookup = session.profileId ? await findIdentity(session.profileId) : await ensureIdentity(session.email)
  if (lookup.kind === 'missing') lookup = await ensureIdentity(session.email)

  const res = NextResponse.json({ email: session.email, role: session.role, profile: summarise(lookup, session.email) }, { headers })
  const found = lookup.kind === 'found' ? lookup.identity.profileId : null
  if (found && found !== session.profileId) {
    res.cookies.set(SESSION_COOKIE, await signSession(session.email, session.role, found), cookieOptions(SESSION_SECONDS))
  }
  return res
}
