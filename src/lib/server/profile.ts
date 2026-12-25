import { profileApiUrl, serviceToken } from './serviceToken.ts'

export type ProfileIdentity = {
  profileId: string
  status: 'INCOMPLETE' | 'ACTIVE'
  firstName: string | null
  lastName: string | null
  profileNumber: string | null
  sectionsDone: number
  sectionsTotal: number
}

export type ProfileLookup = { kind: 'found'; identity: ProfileIdentity } | { kind: 'missing' } | { kind: 'unavailable' }

export type ProfileSummary = {
  state: 'ready' | 'not-created' | 'unavailable'
  number: string | null
  name: string | null
  sectionsDone: number
  sectionsTotal: number
  createUrl: string
  manageUrl: string
}

const TIMEOUT_MS = 3000

const text = (value: unknown) => (typeof value === 'string' && value.length > 0 ? value : null)
const count = (value: unknown) => (typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : 0)

export function parseIdentity(body: unknown): ProfileIdentity | null {
  if (typeof body !== 'object' || body === null) return null
  const record = body as Record<string, unknown>
  const profileId = text(record.profileId)
  const status = record.status
  if (!profileId || !/^[0-9a-f-]{36}$/i.test(profileId) || (status !== 'INCOMPLETE' && status !== 'ACTIVE')) return null
  return {
    profileId,
    status,
    firstName: text(record.firstName),
    lastName: text(record.lastName),
    profileNumber: text(record.profileNumber),
    sectionsDone: count(record.sectionsDone),
    sectionsTotal: count(record.sectionsTotal),
  }
}

async function call(path: string, init: RequestInit = {}): Promise<ProfileLookup> {
  try {
    const res = await fetch(`${profileApiUrl()}${path}`, {
      ...init,
      headers: { Accept: 'application/json', Authorization: `Bearer ${await serviceToken()}`, ...(init.headers ?? {}) },
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (res.status === 404) return { kind: 'missing' }
    if (!res.ok) return { kind: 'unavailable' }
    const identity = parseIdentity(await res.json().catch(() => null))
    return identity ? { kind: 'found', identity } : { kind: 'unavailable' }
  } catch {
    return { kind: 'unavailable' }
  }
}

export const ensureIdentity = (email: string) =>
  call('/internal/v1/identities', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })

export const findIdentity = (profileId: string) => call(`/internal/v1/identities/${encodeURIComponent(profileId)}`)

export function profileWebUrl(): string {
  return (process.env.PROFILE_WEB_URL ?? 'http://localhost:5174').replace(/\/+$/, '')
}

export function summarise(lookup: ProfileLookup, email: string, webUrl = profileWebUrl()): ProfileSummary {
  const web = webUrl.replace(/\/+$/, '')
  const createUrl = `${web}/sign-up?returnTo=svra-properties&email=${encodeURIComponent(email)}`
  const manageUrl = `${web}/`
  if (lookup.kind !== 'found') {
    return { state: lookup.kind === 'missing' ? 'not-created' : 'unavailable', number: null, name: null, sectionsDone: 0, sectionsTotal: 0, createUrl, manageUrl }
  }
  const { identity } = lookup
  const name = [identity.firstName, identity.lastName].filter(Boolean).join(' ') || null
  return {
    state: identity.profileNumber ? 'ready' : 'not-created',
    number: identity.profileNumber,
    name,
    sectionsDone: identity.sectionsDone,
    sectionsTotal: identity.sectionsTotal,
    createUrl,
    manageUrl,
  }
}
