import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkEmail, syntaxProblem, type MailDomainResolver } from '../src/lib/server/email.ts'

const receives: MailDomainResolver = async () => 'mail'
const refuses: MailDomainResolver = async () => 'no-mail'
const offline: MailDomainResolver = async () => 'unknown'

test('company, Outlook and Gmail addresses are accepted and lowercased', async () => {
  for (const address of ['hello@assistclue.com', 'Asha.Kulkarni@Outlook.com', 'first.last+homes@gmail.com', 'ops@mail.example.co.in']) {
    assert.deepEqual(await checkEmail(`  ${address} `, receives), { ok: true, email: address.toLowerCase() })
  }
})

test('malformed addresses are refused before any lookup', () => {
  for (const address of ['', 'plain', '@assistclue.com', 'a@b', 'a..b@assistclue.com', '.a@assistclue.com', 'a.@assistclue.com', 'a@-assistclue.com', 'a@assistclue.c', 'a@@assistclue.com', 'a b@assistclue.com', `${'x'.repeat(65)}@assistclue.com`, `a@${'x'.repeat(250)}.com`]) {
    assert.notEqual(syntaxProblem(address), null, address)
  }
})

test('throwaway inboxes and their subdomains are refused', async () => {
  for (const address of ['a@mailinator.com', 'a@inbox.yopmail.com']) {
    const result = await checkEmail(address, receives)
    assert.equal(result.ok, false)
  }
})

test('a domain without a mail server is refused, but a DNS outage does not lock people out', async () => {
  const missing = await checkEmail('a@no-such-domain-svra.com', refuses)
  assert.equal(missing.ok, false)
  assert.match(missing.ok ? '' : missing.message, /mail server for no-such-domain-svra\.com/)
  assert.equal((await checkEmail('a@assistclue.com', offline)).ok, true)
})
