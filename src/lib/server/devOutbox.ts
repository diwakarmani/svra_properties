import type { OtpEmail } from './mail.ts'

// Local and test runs only: keeps the last email per address instead of sending it
type Outbox = Map<string, OtpEmail & { to: string; at: string }>
const holder = globalThis as typeof globalThis & { svraDevOutbox?: Outbox }

export const devOutboxEnabled = () => process.env.NODE_ENV !== 'production' && process.env.MAIL_MODE === 'outbox'

export function keep(to: string, email: OtpEmail) {
  holder.svraDevOutbox ??= new Map()
  holder.svraDevOutbox.set(to, { ...email, to, at: new Date().toISOString() })
}

export const latest = (to: string) => holder.svraDevOutbox?.get(to) ?? null
