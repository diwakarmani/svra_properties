import { NextResponse } from 'next/server'
import { devOutboxEnabled, latest } from '@/lib/server/devOutbox'

export async function GET(request: Request) {
  if (!devOutboxEnabled()) return new NextResponse(null, { status: 404 })
  const to = (new URL(request.url).searchParams.get('to') ?? '').trim().toLowerCase()
  const email = latest(to)
  if (!email) return NextResponse.json({ message: 'No email for that address.' }, { status: 404 })
  const format = new URL(request.url).searchParams.get('format')
  if (format === 'html') return new NextResponse(email.html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } })
  return NextResponse.json(email, { headers: { 'Cache-Control': 'no-store' } })
}
