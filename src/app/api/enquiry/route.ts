import { NextResponse } from 'next/server'

/**
 * Forwards contact-form enquiries to SVRA TMS, which creates the support ticket.
 * Done server-side because the TMS only accepts browser requests from listed origins.
 */
const API_URL =
  process.env.ENQUIRY_API_URL || 'https://svra-tms-native-latest.onrender.com/api/public/enquiry'

export const maxDuration = 60

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ success: false, message: 'Invalid request.' }, { status: 400 })
  }

  const { name, email, phone, subject, description } = body
  // Pass the visitor's IP on so the TMS rate limit applies per visitor
  const ip = request.headers.get('x-forwarded-for')

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(ip ? { 'X-Forwarded-For': ip } : {}) },
      body: JSON.stringify({ name, email, phone, subject, description, entityCode: 'PROPERTIES' }),
      signal: AbortSignal.timeout(55_000),
    })
    const data = await res.json().catch(() => ({ success: false }))
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ success: false, message: 'The server did not respond.' }, { status: 504 })
  }
}

/** Wakes the TMS server (it sleeps when idle) while the visitor fills in the form. */
export async function GET() {
  await fetch(API_URL.replace(/\/enquiry\/?$/, '/health'), {
    cache: 'no-store',
    signal: AbortSignal.timeout(55_000),
  }).catch(() => {})
  return new NextResponse(null, { status: 204 })
}
