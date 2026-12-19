import { createHmac, randomInt, timingSafeEqual } from 'node:crypto'
import { SignJWT, jwtVerify } from 'jose'
import { OTP_SECONDS } from './session'

const secret = () => {
  const s = process.env.AUTH_SECRET
  if (!s || s.length < 32) throw new Error('AUTH_SECRET must be set (32+ characters)')
  return s
}

export const newCode = () => String(randomInt(0, 1_000_000)).padStart(6, '0')

// The code is never stored or put in the cookie; only a keyed hash bound to email and challenge id
const digest = (email: string, code: string, id: string) =>
  createHmac('sha256', secret()).update(`${email}\n${code}\n${id}`).digest('hex')

export async function signChallenge(email: string, code: string) {
  const id = crypto.randomUUID()
  return new SignJWT({ h: digest(email, code, id), n: 0 })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setJti(id)
    .setAudience('svraproperties-otp')
    .setIssuedAt()
    .setExpirationTime(`${OTP_SECONDS}s`)
    .sign(new TextEncoder().encode(secret()))
}

export async function readChallenge(token: string | undefined) {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret()), { audience: 'svraproperties-otp', algorithms: ['HS256'] })
    return { email: String(payload.sub), id: String(payload.jti), hash: String(payload.h), attempts: Number(payload.n ?? 0), exp: Number(payload.exp) }
  } catch {
    return null
  }
}

// Counts a wrong guess: same id, hash and expiry, one more attempt
export async function bumpChallenge(c: { email: string; id: string; hash: string; attempts: number; exp: number }) {
  return new SignJWT({ h: c.hash, n: c.attempts + 1 })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(c.email)
    .setJti(c.id)
    .setAudience('svraproperties-otp')
    .setIssuedAt()
    .setExpirationTime(c.exp)
    .sign(new TextEncoder().encode(secret()))
}

export function codeMatches(challenge: { email: string; id: string; hash: string }, code: string) {
  const a = Buffer.from(digest(challenge.email, code, challenge.id))
  const b = Buffer.from(challenge.hash)
  return a.length === b.length && timingSafeEqual(a, b)
}

// Best-effort limits kept in the memory of a serverless instance; the signed attempt counter is the second layer
const hits = new Map<string, number[]>()
export function limited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
  return false
}
export const clearLimit = (key: string) => hits.delete(key)
