import { NextResponse } from 'next/server'
import { verifyProfileCaller } from '@/lib/server/serviceToken'

const headers = { 'Cache-Control': 'no-store' }

// SVRA Profile asks which roles a person holds here; sessions are stateless, so no roles are stored per profile yet
export async function GET(request: Request) {
  if (!(await verifyProfileCaller(request.headers.get('authorization')))) {
    return NextResponse.json({ message: 'Service token rejected.' }, { status: 401, headers })
  }
  const profileId = new URL(request.url).searchParams.get('profileId') ?? ''
  if (!/^[0-9a-f-]{36}$/i.test(profileId)) return NextResponse.json({ message: 'profileId is required.' }, { status: 422, headers })
  return NextResponse.json({ roles: [], requested: [] }, { headers })
}
