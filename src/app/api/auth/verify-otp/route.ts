import { NextResponse } from 'next/server'
import { bumpChallenge, clearLimit, codeMatches, limited, readChallenge } from '@/lib/server/otp'
import { ensureIdentity } from '@/lib/server/profile'
import { CHALLENGE_COOKIE, SESSION_COOKIE, SESSION_SECONDS, cookieOptions, roleFor, signSession } from '@/lib/server/session'

const MAX_ATTEMPTS = 5
const headers = { 'Cache-Control': 'no-store' }
const fail = (message: string, status = 400) => NextResponse.json({ message }, { status, headers })

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const code = typeof body?.code === 'string' ? body.code.trim() : ''
  if (!/^\d{6}$/.test(code)) return fail('Enter the 6-digit code.')

  const cookie = request.headers.get('cookie')?.match(new RegExp(`${CHALLENGE_COOKIE}=([^;]+)`))?.[1]
  const challenge = await readChallenge(cookie)
  if (!challenge || challenge.email !== email) return fail('That code has expired. Please request a new one.', 401)
  if (challenge.attempts >= MAX_ATTEMPTS || limited(`otp:verify:${email}`, 10, 15 * 60_000)) {
    const res = fail('Too many incorrect attempts. Please request a new code.', 429)
    res.cookies.delete(CHALLENGE_COOKIE)
    return res
  }

  if (!codeMatches(challenge, code)) {
    const left = MAX_ATTEMPTS - challenge.attempts - 1
    const res = fail(left > 0 ? `That code is not correct. ${left} ${left === 1 ? 'try' : 'tries'} left.` : 'Too many incorrect attempts. Please request a new code.', left > 0 ? 401 : 429)
    res.cookies.set(CHALLENGE_COOKIE, await bumpChallenge(challenge), cookieOptions(Math.max(1, challenge.exp - Math.floor(Date.now() / 1000))))
    return res
  }

  clearLimit(`otp:verify:${email}`)
  const role = roleFor(email)
  // Profile being down never blocks sign-in; the dashboard links the profile later
  const identity = await ensureIdentity(email)
  const profileId = identity.kind === 'found' ? identity.identity.profileId : null
  const res = NextResponse.json({ ok: true, role }, { headers })
  res.cookies.delete(CHALLENGE_COOKIE) // single use
  res.cookies.set(SESSION_COOKIE, await signSession(email, role, profileId), cookieOptions(SESSION_SECONDS))
  return res
}
