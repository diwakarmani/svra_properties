import { expect, test, type Page } from '@playwright/test'
import { signIn, stamp } from './support'

const nav = (page: Page) => page.getByRole('navigation', { name: 'Dashboard' })

test.beforeEach(async ({ page }) => {
  await signIn(page, `dash.${stamp()}@gmail.com`)
})

test('the menu collapses, remembers it, and every page opens from it', async ({ page }) => {
  await page.getByRole('button', { name: 'Collapse menu' }).click()
  await expect(page.getByRole('button', { name: 'Expand menu' })).toHaveAttribute('aria-expanded', 'false')
  await expect(nav(page).getByText('Listings', { exact: true })).toHaveClass(/sr-only/)
  await page.reload()
  await expect(page.getByRole('button', { name: 'Expand menu' })).toBeVisible()
  await page.getByRole('button', { name: 'Expand menu' }).click()
  await expect(page.getByRole('button', { name: 'Collapse menu' })).toBeVisible()

  for (const name of ['Listings', 'Tenants', 'Payments', 'Overview']) {
    await nav(page).getByRole('link', { name }).click()
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible()
    await expect(nav(page).getByRole('link', { name })).toHaveAttribute('aria-current', 'page')
    await expect(page.getByRole('link', { name: 'Contact Us' })).toHaveCount(0)
  }
})

test('tenants can be searched, filtered, sorted, paged and added', async ({ page }) => {
  await nav(page).getByRole('link', { name: 'Tenants' }).click()
  const table = page.getByRole('table')
  await expect(page.getByText('Showing 1–6 of 14')).toBeVisible()
  await page.getByRole('button', { name: 'Page 3' }).click()
  await expect(page.getByText('Showing 13–14 of 14')).toBeVisible()

  await page.getByLabel('Search tenants').fill('maplewood')
  await expect(table.getByRole('row')).toHaveCount(4)
  await page.getByLabel('Search tenants').fill('')
  await page.getByLabel('Filter by status').selectOption('Notice given')
  await expect(page.getByRole('heading', { name: 'Tenants (2)' })).toBeVisible()
  await page.getByLabel('Filter by status').selectOption('All')
  await page.getByLabel('Sort by').selectOption('number')
  await expect(table.getByRole('row').nth(1)).toContainText('45')

  await page.getByRole('button', { name: 'Add tenant' }).click()
  const dialog = page.getByRole('dialog', { name: 'Add tenant' })
  await dialog.getByRole('button', { name: 'Add tenant' }).click()
  await expect(dialog.getByRole('alert')).toHaveText('Enter the name, city and unit.')
  await dialog.getByLabel('Full name').fill('Arjun Mehta')
  await dialog.getByLabel('Email').fill('arjun.mehta@example.com')
  await dialog.getByLabel('City').fill('Austin, TX')
  await dialog.getByLabel('Unit').fill('Maplewood #512')
  await dialog.getByRole('button', { name: 'Add tenant' }).click()
  await expect(dialog).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Tenants (15)' })).toBeVisible()
  await expect(table.getByRole('row', { name: /Arjun Mehta/ })).toContainText('Moving in')
})

test('payments can be filtered, marked as paid and recorded', async ({ page }) => {
  await nav(page).getByRole('link', { name: 'Payments' }).click()
  const totals = page.getByRole('region', { name: 'Invoice totals' })
  await expect(totals).toContainText('12Sent')
  await page.getByLabel('Filter by status').selectOption('Unpaid')
  await expect(page.getByText('Showing 1–3 of 3')).toBeVisible()
  await page.getByRole('button', { name: 'Mark INV-24060 as paid' }).click()
  await expect(page.getByText('Showing 1–2 of 2')).toBeVisible()
  await page.getByLabel('Filter by status').selectOption('All')

  const form = page.getByRole('region', { name: 'Record a payment' })
  await form.getByRole('button', { name: 'Confirm payment' }).click()
  await expect(form.getByRole('alert')).toHaveText('Choose a tenant.')
  await form.getByLabel('Tenant').selectOption('Mia Lewis')
  await form.getByLabel('Amount (USD)').fill('1690')
  await form.getByLabel('Reference (optional)').fill('INV-24099')
  await form.getByRole('button', { name: 'Confirm payment' }).click()
  await expect(form.getByRole('status')).toHaveText('Recorded $1,690 from Mia Lewis.')
  await expect(page.getByRole('row', { name: /INV-24099/ })).toContainText('Paid')
  await expect(totals).toContainText('13Sent')
})

test('listings filter by city, alerts can be read, and logging out ends the session', async ({ page }) => {
  await nav(page).getByRole('link', { name: 'Listings' }).click()
  await page.getByLabel('Filter by city').selectOption('Denver, CO')
  await expect(page.getByRole('heading', { name: 'Your properties (1)' })).toBeVisible()

  await page.getByRole('button', { name: 'Alerts, 3 unread' }).click()
  const alerts = page.getByRole('dialog', { name: 'Alerts' })
  await alerts.getByRole('button', { name: /Rent overdue/ }).click()
  await expect(page.getByRole('button', { name: 'Alerts, 2 unread' })).toBeVisible()
  await alerts.getByRole('button', { name: 'Mark all as read' }).click()
  await expect(page.getByRole('button', { name: 'Alerts', exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(alerts).toBeHidden()

  await page.getByRole('button', { name: /^Account and SVRA profile/ }).click()
  await page.getByRole('dialog', { name: 'Account' }).getByRole('button', { name: 'Log out' }).click()
  await expect(page).toHaveURL(/\/signin$/)
  await page.goto('/dashboard/tenants')
  await expect(page).toHaveURL(/\/signin$/)
})
