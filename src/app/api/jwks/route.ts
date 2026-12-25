import { NextResponse } from 'next/server'
import { publicJwks } from '@/lib/server/serviceToken'

export async function GET() {
  return NextResponse.json(await publicJwks(), { headers: { 'Cache-Control': 'public, max-age=300' } })
}
