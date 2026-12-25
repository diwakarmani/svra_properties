import { expect, type APIRequestContext, type Page } from '@playwright/test'

export const profileApi = process.env.E2E_PROFILE_API ?? 'http://localhost:8081'
export const stamp = () => `${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`

export async function latestCode(request: APIRequestContext, email: string): Promise<string> {
  let code = ''
  await expect(async () => {
    const reply = await request.get('/api/dev/outbox', { params: { to: email } })
    expect(reply.status()).toBe(200)
    const { subject } = (await reply.json()) as { subject: string }
    const match = /^(\d{3}) (\d{3}) is your SVRA Properties sign-in code$/.exec(subject)
    expect(match).not.toBeNull()
    code = `${match?.[1]}${match?.[2]}`
  }).toPass({ timeout: 10_000 })
  return code
}

export async function signIn(page: Page, email: string) {
  await page.goto('/signin')
  await page.getByLabel('Email Address').fill(email)
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Enter Your Code' })).toBeVisible()
  const code = await latestCode(page.request, email)
  await page.getByLabel('Digit 1 of 6').fill(code)
  await expect(page).toHaveURL(/\/dashboard$/)
  await expect(page.getByRole('heading', { name: 'Overview', level: 1 })).toBeVisible()
}

export async function profileLink(request: APIRequestContext, email: string, kind: 'confirm-email'): Promise<string> {
  let found = ''
  await expect(async () => {
    const reply = await request.get(`${profileApi}/dev/v1/outbox/latest`, { params: { to: email } })
    expect(reply.status()).toBe(200)
    const { text } = (await reply.json()) as { text: string }
    const match = new RegExp(`https?://[^\\s]+/${kind}\\?token=[A-Za-z0-9_-]+`).exec(text)
    expect(match).not.toBeNull()
    found = match?.[0] ?? ''
  }).toPass({ timeout: 10_000 })
  return found
}

export async function returnToTab(page: Page) {
  await page.bringToFront()
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange', { bubbles: true })))
}
