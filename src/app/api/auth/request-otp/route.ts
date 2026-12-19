import { NextResponse } from 'next/server'
import { limited, newCode, signChallenge } from '@/lib/server/otp'
import { sendOtpEmail } from '@/lib/server/mail'
import { CHALLENGE_COOKIE, OTP_SECONDS, cookieOptions } from '@/lib/server/session'

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/
const fail = (message: string, status: number) => NextResponse.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!EMAIL.test(email) || email.length > 254) return fail('Please enter a valid email address.', 400)

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(`otp:cooldown:${email}`, 1, 30_000)) return fail('Please wait 30 seconds before asking for another code.', 429)
  if (limited(`otp:email:${email}`, 5, 60 * 60_000) || limited(`otp:ip:${ip}`, 20, 60 * 60_000)) {
    return fail('Too many code requests. Please try again in an hour.', 429)
  }

  const code = newCode()
  const sent = await sendOtpEmail(email, code, OTP_SECONDS / 60)
  if (!sent) return fail('We could not send the code right now. Please try again shortly.', 502)

  const res = NextResponse.json({ ok: true, expiresIn: OTP_SECONDS }, { headers: { 'Cache-Control': 'no-store' } })
  res.cookies.set(CHALLENGE_COOKIE, await signChallenge(email, code), cookieOptions(OTP_SECONDS))
  return res
}
