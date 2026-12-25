import { SignJWT, jwtVerify } from 'jose'

// Shared by the proxy (edge) and the route handlers, so it only uses Web APIs
export const SESSION_COOKIE = 'svra_session'
export const CHALLENGE_COOKIE = 'svra_otp'
export const SESSION_SECONDS = 8 * 60 * 60
export const OTP_SECONDS = 10 * 60

export type Role = 'admin' | 'owner' | 'manager' | 'tenant' | 'investor'
const ROLES: Role[] = ['admin', 'owner', 'manager', 'tenant', 'investor']
// Roles that may open the dashboard
export const DASHBOARD_ROLES: Role[] = ['admin', 'owner', 'manager']

export type Session = { email: string; role: Role; profileId: string | null }

function key() {
  const secret = process.env.AUTH_SECRET
  if (!secret || secret.length < 32) throw new Error('AUTH_SECRET must be set (32+ characters)')
  return new TextEncoder().encode(secret)
}

/** AUTH_ROLES="a@x.com:admin,b@x.com:tenant"; anyone not listed signs in as AUTH_DEFAULT_ROLE (manager). */
export function roleFor(email: string): Role {
  const fallback = process.env.AUTH_DEFAULT_ROLE as Role | undefined
  const map = new Map(
    (process.env.AUTH_ROLES ?? '')
      .split(',')
      .map((pair) => pair.trim().split(':'))
      .filter((p) => p.length === 2)
      .map(([e, r]) => [e.trim().toLowerCase(), r.trim() as Role]),
  )
  const role = map.get(email.toLowerCase()) ?? fallback ?? 'manager'
  return ROLES.includes(role) ? role : 'tenant'
}

export async function signSession(email: string, role: Role, profileId: string | null = null): Promise<string> {
  return new SignJWT(profileId ? { role, pid: profileId } : { role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setIssuer('svraproperties')
    .setAudience('svraproperties-web')
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(key())
}

export async function readSession(token: string | undefined): Promise<Session | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, key(), { issuer: 'svraproperties', audience: 'svraproperties-web', algorithms: ['HS256'] })
    const role = payload.role as Role
    if (!payload.sub || !ROLES.includes(role)) return null
    return { email: payload.sub, role, profileId: typeof payload.pid === 'string' ? payload.pid : null }
  } catch {
    return null
  }
}

export const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge,
})
