// Real sign-in through the EMD zone (same origin). The default is the OTP sign-in served by this site's own /api/auth routes.
export const EMD_AUTH = process.env.NEXT_PUBLIC_AUTH_MODE === 'emd'

async function post(action: 'request-code' | 'verify-code', body: object): Promise<string | null> {
  try {
    const res = await fetch(`/emd/api/auth/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) return null
    const problem = await res.json().catch(() => null)
    return problem?.errors?.[0]?.message ?? problem?.detail ?? 'Something went wrong. Please try again.'
  } catch {
    return 'Could not reach the server. Please try again.'
  }
}

export const requestEmdCode = (email: string) => post('request-code', { email })
export const verifyEmdCode = (email: string, code: string) => post('verify-code', { email, code })

// Only return to pages of the portal, never to an address taken on trust from the URL
export function emdDestination(): string {
  const next = new URLSearchParams(window.location.search).get('next')
  return next && /^\/emd(\/[\w\-/]*)?(\?[\w\-=&%.]*)?$/.test(next) ? next : '/emd'
}
