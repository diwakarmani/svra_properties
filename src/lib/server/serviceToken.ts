import { SignJWT, importJWK, createRemoteJWKSet, jwtVerify, type JWK, type JWTVerifyGetKey } from 'jose'

export const PRODUCT_ID = 'svra-properties'
export const PROFILE_AUDIENCE = 'svra-profile'
const PROFILE_ISSUER = 'svra-profile'
const LIFETIME_SECONDS = 60

type SigningKey = { jwk: JWK & { kid: string; d: string }; key: CryptoKey | Uint8Array }

let signing: Promise<SigningKey> | null = null

function configuredJwk(): JWK & { kid: string; d: string } {
  const raw = process.env.PROFILE_SIGNING_JWK
  if (!raw) throw new Error('PROFILE_SIGNING_JWK must be set to a private P-256 JWK')
  const jwk = JSON.parse(raw) as JWK
  if (jwk.kty !== 'EC' || jwk.crv !== 'P-256' || typeof jwk.d !== 'string' || typeof jwk.kid !== 'string') {
    throw new Error('PROFILE_SIGNING_JWK must be a private P-256 JWK with a kid')
  }
  return jwk as JWK & { kid: string; d: string }
}

function signingKey(): Promise<SigningKey> {
  signing ??= (async () => {
    const jwk = configuredJwk()
    return { jwk, key: await importJWK(jwk, 'ES256') }
  })()
  return signing
}

export async function serviceToken(audience = PROFILE_AUDIENCE): Promise<string> {
  const { jwk, key } = await signingKey()
  return new SignJWT({})
    .setProtectedHeader({ alg: 'ES256', kid: jwk.kid })
    .setIssuer(PRODUCT_ID)
    .setSubject(PRODUCT_ID)
    .setAudience(audience)
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime(`${LIFETIME_SECONDS}s`)
    .sign(key)
}

export async function publicJwks(): Promise<{ keys: JWK[] }> {
  const { jwk } = await signingKey()
  const { kty, crv, x, y, kid } = jwk
  return { keys: [{ kty, crv, x, y, kid, use: 'sig', alg: 'ES256' }] }
}

let profileKeys: JWTVerifyGetKey | null = null

export function profileApiUrl(): string {
  const url = process.env.PROFILE_API_URL
  if (!url) throw new Error('PROFILE_API_URL must be set')
  return url.replace(/\/+$/, '')
}

export async function verifyProfileCaller(authorization: string | null): Promise<boolean> {
  const token = /^Bearer ([A-Za-z0-9._-]+)$/.exec(authorization ?? '')?.[1]
  if (!token) return false
  profileKeys ??= createRemoteJWKSet(new URL(`${profileApiUrl()}/.well-known/jwks.json`), { timeoutDuration: 2000 })
  try {
    const { payload } = await jwtVerify(token, profileKeys, {
      issuer: PROFILE_ISSUER,
      audience: PRODUCT_ID,
      algorithms: ['ES256'],
      maxTokenAge: `${LIFETIME_SECONDS + 5}s`,
      clockTolerance: 5,
    })
    return typeof payload.iat === 'number' && typeof payload.exp === 'number' && payload.exp - payload.iat <= LIFETIME_SECONDS
  } catch {
    return false
  }
}
