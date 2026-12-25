import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generateKeyPairSync } from 'node:crypto'
import { createLocalJWKSet, jwtVerify } from 'jose'
import { parseIdentity, summarise } from '../src/lib/server/profile.ts'
import { otpEmail } from '../src/lib/server/mail.ts'

const id = '0f8fad5b-d9cb-469f-a165-70867728950e'
const jwk = generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ format: 'jwk' })
process.env.PROFILE_SIGNING_JWK = JSON.stringify({ ...jwk, kid: 'svra-properties-test' })
const { publicJwks, serviceToken } = await import('../src/lib/server/serviceToken.ts')

test('an identity from Profile is read strictly', () => {
  assert.deepEqual(parseIdentity({ profileId: id, status: 'ACTIVE', firstName: 'Riya', lastName: 'Sharma', profileNumber: 'INDPAMH-107', sectionsDone: 2, sectionsTotal: 6 }), {
    profileId: id, status: 'ACTIVE', firstName: 'Riya', lastName: 'Sharma', profileNumber: 'INDPAMH-107', sectionsDone: 2, sectionsTotal: 6,
  })
  assert.equal(parseIdentity({ profileId: 'not-an-id', status: 'ACTIVE' }), null)
  assert.equal(parseIdentity({ profileId: id, status: 'DELETED' }), null)
  assert.equal(parseIdentity(null), null)
  assert.equal(parseIdentity({ profileId: id, status: 'INCOMPLETE', sectionsDone: -1 })?.sectionsDone, 0)
})

test('the summary says created, not created or unavailable, and links to Profile for the same email', () => {
  const found = (profileNumber: string | null) => ({ kind: 'found' as const, identity: { profileId: id, status: 'ACTIVE' as const, firstName: 'Riya', lastName: null, profileNumber, sectionsDone: 1, sectionsTotal: 6 } })
  const ready = summarise(found('INDPAMH-107'), 'riya+homes@gmail.com', 'http://profile.test/')
  assert.equal(ready.state, 'ready')
  assert.equal(ready.name, 'Riya')
  assert.equal(ready.createUrl, 'http://profile.test/sign-up?returnTo=svra-properties&email=riya%2Bhomes%40gmail.com')
  assert.equal(summarise(found(null), 'a@b.co', 'http://p').state, 'not-created')
  assert.equal(summarise({ kind: 'missing' }, 'a@b.co', 'http://p').state, 'not-created')
  assert.equal(summarise({ kind: 'unavailable' }, 'a@b.co', 'http://p').state, 'unavailable')
})

test('service tokens are short-lived ES256 tokens for SVRA Profile, and the key set holds no private key', async () => {
  const jwks = await publicJwks()
  assert.equal(jwks.keys.length, 1)
  assert.equal('d' in jwks.keys[0], false)
  const { payload, protectedHeader } = await jwtVerify(await serviceToken(), createLocalJWKSet(jwks), { issuer: 'svra-properties', audience: 'svra-profile' })
  assert.equal(protectedHeader.alg, 'ES256')
  assert.equal(protectedHeader.kid, 'svra-properties-test')
  assert.equal(Number(payload.exp) - Number(payload.iat), 60)
})

test('the code email shows the code, expiry and address, and escapes the address', () => {
  const email = otpEmail('a<b>@example.com', '827384', 10, 2026)
  assert.equal(email.subject, '827 384 is your SVRA Properties sign-in code')
  assert.match(email.html, /827 384/)
  assert.match(email.html, /a&#60;b&#62;@example\.com/)
  assert.doesNotMatch(email.html, /a<b>/)
  assert.match(email.text, /expires in 10 minutes/)
  assert.match(email.html, /&copy; 2026 SVRA Tech Private Ltd/)
})
