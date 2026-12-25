import { expect, test } from '@playwright/test'
import { profileLink, returnToTab, signIn, stamp } from './support'

test('a new person signs in with a code, creates an SVRA profile in a new tab and sees it here', async ({ page, request }) => {
  const id = stamp()
  const email = `prop.${id}@gmail.com`
  const password = 'Prop-Lotus-Court-2026'
  await signIn(page, email)

  const ring = page.getByRole('button', { name: 'Account and SVRA profile: no SVRA profile yet' })
  await expect(ring).toBeVisible()
  const card = page.getByRole('region', { name: 'Set up your SVRA profile' })
  await expect(card.getByText('Profile number: Not created yet.', { exact: false })).toBeVisible()

  await ring.click()
  const menu = page.getByRole('dialog', { name: 'Account' })
  await expect(menu.getByText(email)).toBeVisible()
  const popup = page.waitForEvent('popup')
  await menu.getByRole('link', { name: 'Create SVRA profile (opens in a new tab)' }).click()
  const profileTab = await popup
  await expect(profileTab.getByRole('heading', { name: 'Create your account' })).toBeVisible()
  await expect(profileTab.getByLabel(/^Email/)).toHaveValue(email)

  await profileTab.getByLabel(/^Username/).fill(`prop.${id}`)
  await profileTab.getByLabel(/^Password/).fill(password)
  await profileTab.getByLabel(/^Confirm password/).fill(password)
  await profileTab.getByLabel(/^First name/).fill('Riya')
  await profileTab.getByLabel(/^Last name/).fill('Sharma')
  await profileTab.getByLabel(/^Mobile number/).fill('98123 31111')
  await profileTab.getByLabel(/State or region/).click()
  await profileTab.getByRole('option', { name: 'Maharashtra', exact: true }).click()
  await profileTab.getByRole('button', { name: 'Create account' }).click()

  const allSet = profileTab.getByRole('heading', { name: 'Your SVRA profile is ready' })
  const checkEmail = profileTab.getByRole('heading', { name: 'Check your email' })
  await expect(allSet.or(checkEmail)).toBeVisible()
  if (await checkEmail.isVisible()) {
    await profileTab.goto(await profileLink(request, email, 'confirm-email'))
    await profileTab.getByRole('button', { name: 'Confirm my email' }).click()
    await profileTab.getByLabel(/^Username or email/).fill(`prop.${id}`)
    await profileTab.getByLabel(/^Password/).fill(password)
    await profileTab.getByRole('button', { name: 'Sign in' }).click()
  }
  await expect(allSet).toBeVisible()
  await expect(profileTab.getByRole('link', { name: /Open SVRA Properties/ })).toHaveAttribute('href', /localhost:3000\/dashboard/)
  await profileTab.close()
  await expect(menu).toBeHidden()

  await returnToTab(page)
  const ready = page.getByRole('button', { name: /^Account and SVRA profile: \d of 6 profile sections complete$/ })
  await expect(ready).toBeVisible()
  await expect(page.getByText('Welcome back, Riya.')).toBeVisible()
  const number = page.getByRole('region', { name: /of your SVRA profile is complete/ }).getByText(/^INDP/)
  await expect(number).toBeVisible()
  await ready.click()
  await expect(page.getByRole('dialog', { name: 'Account' }).getByText('Riya Sharma')).toBeVisible()
  await expect(page.getByRole('dialog', { name: 'Account' }).getByRole('link', { name: 'Complete SVRA profile (opens in a new tab)' })).toBeVisible()
})

test('the sign-in page refuses throwaway inboxes and domains that cannot receive mail', async ({ page }) => {
  await page.goto('/signin')
  for (const [address, message] of [
    ['someone@mailinator.com', 'Please use a permanent email address, not a temporary one.'],
    ['someone@example.com', 'We could not find a mail server for example.com. Please check the address.'],
  ]) {
    await page.getByLabel('Email Address').fill(address)
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(page.getByText(message, { exact: true })).toBeVisible()
  }
})
