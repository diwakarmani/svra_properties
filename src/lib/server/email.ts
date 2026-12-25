import { resolveMx, resolve4, resolve6 } from 'node:dns/promises'
import { DISPOSABLE_DOMAINS } from './disposable.ts'

export type EmailCheck = { ok: true; email: string } | { ok: false; message: string }

export type MailDomainResolver = (domain: string) => Promise<'mail' | 'no-mail' | 'unknown'>

const LOCAL = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/
const LABEL = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/
const TLD = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/

const INVALID = 'Please enter a valid email address.'

export function normalise(input: unknown): string {
  return typeof input === 'string' ? input.trim().toLowerCase() : ''
}

export function syntaxProblem(email: string): string | null {
  if (email.length === 0) return 'Please enter your email address.'
  if (email.length > 254) return INVALID
  const at = email.lastIndexOf('@')
  if (at < 1 || at !== email.indexOf('@')) return INVALID
  const local = email.slice(0, at)
  const domain = email.slice(at + 1)
  if (local.length > 64 || !LOCAL.test(local)) return INVALID
  if (domain.length > 253) return INVALID
  const labels = domain.split('.')
  if (labels.length < 2 || !labels.every((label) => LABEL.test(label))) return INVALID
  if (!TLD.test(labels[labels.length - 1])) return INVALID
  return null
}

function isDisposable(domain: string): boolean {
  const labels = domain.split('.')
  for (let i = 0; i < labels.length - 1; i++) {
    if (DISPOSABLE_DOMAINS.has(labels.slice(i).join('.'))) return true
  }
  return false
}

const withTimeout = <T>(work: Promise<T>, ms: number) =>
  Promise.race([work, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('dns timeout')), ms))])

const noRecords = (error: unknown) =>
  typeof error === 'object' && error !== null && 'code' in error && ['ENODATA', 'ENOTFOUND'].includes(String(error.code))

export const dnsResolver: MailDomainResolver = async (domain) => {
  try {
    const mx = await withTimeout(resolveMx(domain), 3000)
    if (mx.length === 1 && mx[0].exchange === '') return 'no-mail'
    if (mx.length > 0) return 'mail'
  } catch (error) {
    if (!noRecords(error)) return 'unknown'
  }
  try {
    const hosts = await withTimeout(resolve4(domain).catch(() => resolve6(domain)), 3000)
    return hosts.length > 0 ? 'mail' : 'no-mail'
  } catch (error) {
    return noRecords(error) ? 'no-mail' : 'unknown'
  }
}

export async function checkEmail(input: unknown, resolver: MailDomainResolver = dnsResolver): Promise<EmailCheck> {
  const email = normalise(input)
  const problem = syntaxProblem(email)
  if (problem) return { ok: false, message: problem }
  const domain = email.slice(email.indexOf('@') + 1)
  if (isDisposable(domain)) return { ok: false, message: 'Please use a permanent email address, not a temporary one.' }
  const verdict = await resolver(domain)
  if (verdict === 'no-mail') return { ok: false, message: `We could not find a mail server for ${domain}. Please check the address.` }
  return { ok: true, email }
}
