// Sample data for the demo dashboard. All people, addresses and figures are fictional.

export const stats = [
  { label: 'New Tenants', value: '5,097', change: '+33.45%', good: true },
  { label: 'Applications', value: '47,403', change: '-12.45%', good: false },
  { label: 'Occupancy Rate', value: '94.6%', change: '+2.52%', good: true },
  { label: 'Avg. Repair Time', value: '2.4 days', change: '+4.48%', good: true },
]

// Rent collected per day, in thousands of dollars
export const rentByDay = [
  { day: 'Dec 10', amount: 182 },
  { day: 'Dec 11', amount: 228 },
  { day: 'Dec 12', amount: 232 },
  { day: 'Dec 13', amount: 244 },
  { day: 'Dec 14', amount: 272 },
  { day: 'Dec 15', amount: 288 },
  { day: 'Dec 16', amount: 312 },
]

export const properties = [
  { name: 'Maplewood Apartments · Austin, TX', manager: 'Emily Johnson', rent: '$199,400', status: 'Live' },
  { name: 'Riverside Lofts · Denver, CO', manager: 'James Walker', rent: '$154,200', status: 'Live' },
  { name: 'Harbor View Condos · Tampa, FL', manager: 'Olivia Martinez', rent: '$142,750', status: 'Live' },
  { name: 'Cedar Lane Homes · Columbus, OH', manager: 'William Harris', rent: '$118,900', status: 'Live' },
  { name: 'Birch Street Townhomes · Raleigh, NC', manager: 'Sophia Anderson', rent: '$96,300', status: 'Live' },
  { name: 'Willow Park Residences · Phoenix, AZ', manager: 'Benjamin Clark', rent: '$88,640', status: 'Live' },
]

export const payments = [
  { tenant: 'Ava Thompson', unit: 'Harbor View #15', amount: '$1,975' },
  { tenant: 'Ethan Robinson', unit: 'Birch Street #92', amount: '$2,400' },
  { tenant: 'Mia Lewis', unit: 'Maplewood #310', amount: '$1,690' },
  { tenant: 'Daniel Brooks', unit: 'Riverside Lofts #3C', amount: '$2,150' },
]

export type TenantStatus = 'Active' | 'Notice given' | 'Moving in'
export type Tenant = { number: number; name: string; email: string; city: string; unit: string; status: TenantStatus; lease: 'Annual' | 'Monthly' | 'Corporate' }

export const tenants: Tenant[] = [
  { number: 510, name: 'Ava Thompson', email: 'ava.thompson@example.com', city: 'Tampa, FL', unit: 'Harbor View #15', status: 'Active', lease: 'Annual' },
  { number: 620, name: 'Ethan Robinson', email: 'ethan.robinson@example.com', city: 'Raleigh, NC', unit: 'Birch Street #92', status: 'Active', lease: 'Monthly' },
  { number: 1203, name: 'Mia Lewis', email: 'mia.lewis@example.com', city: 'Austin, TX', unit: 'Maplewood #310', status: 'Notice given', lease: 'Annual' },
  { number: 45, name: 'Daniel Brooks', email: 'daniel.brooks@example.com', city: 'Denver, CO', unit: 'Riverside Lofts #3C', status: 'Active', lease: 'Corporate' },
  { number: 148, name: 'Grace Kim', email: 'grace.kim@example.com', city: 'Columbus, OH', unit: 'Cedar Lane #7', status: 'Moving in', lease: 'Annual' },
  { number: 1210, name: 'Noah Patel', email: 'noah.patel@example.com', city: 'Phoenix, AZ', unit: 'Willow Park #204', status: 'Active', lease: 'Monthly' },
  { number: 733, name: 'Chloe Nguyen', email: 'chloe.nguyen@example.com', city: 'Austin, TX', unit: 'Maplewood #118', status: 'Active', lease: 'Annual' },
  { number: 902, name: 'Lucas Rivera', email: 'lucas.rivera@example.com', city: 'Tampa, FL', unit: 'Harbor View #42', status: 'Notice given', lease: 'Corporate' },
  { number: 388, name: 'Zoe Bennett', email: 'zoe.bennett@example.com', city: 'Denver, CO', unit: 'Riverside Lofts #5A', status: 'Active', lease: 'Annual' },
  { number: 455, name: 'Henry Walsh', email: 'henry.walsh@example.com', city: 'Raleigh, NC', unit: 'Birch Street #11', status: 'Moving in', lease: 'Monthly' },
  { number: 1004, name: 'Isla Foster', email: 'isla.foster@example.com', city: 'Columbus, OH', unit: 'Cedar Lane #19', status: 'Active', lease: 'Annual' },
  { number: 677, name: 'Owen Hughes', email: 'owen.hughes@example.com', city: 'Phoenix, AZ', unit: 'Willow Park #12', status: 'Active', lease: 'Corporate' },
  { number: 299, name: 'Lily Price', email: 'lily.price@example.com', city: 'Austin, TX', unit: 'Maplewood #402', status: 'Active', lease: 'Monthly' },
  { number: 815, name: 'Jack Morgan', email: 'jack.morgan@example.com', city: 'Tampa, FL', unit: 'Harbor View #8', status: 'Active', lease: 'Annual' },
]

export type InvoiceStatus = 'Paid' | 'Unpaid' | 'Pending'
export type Invoice = { id: string; tenant: string; date: string; amount: number; due: string; status: InvoiceStatus }

export const invoices: Invoice[] = [
  { id: 'INV-24051', tenant: 'Ava Thompson', date: '2026-12-01', amount: 1975, due: '2026-12-05', status: 'Paid' },
  { id: 'INV-24052', tenant: 'Ethan Robinson', date: '2026-12-01', amount: 2400, due: '2026-12-05', status: 'Unpaid' },
  { id: 'INV-24053', tenant: 'Mia Lewis', date: '2026-12-01', amount: 1690, due: '2026-12-05', status: 'Paid' },
  { id: 'INV-24054', tenant: 'Daniel Brooks', date: '2026-12-02', amount: 2150, due: '2026-12-06', status: 'Pending' },
  { id: 'INV-24055', tenant: 'Grace Kim', date: '2026-12-02', amount: 1820, due: '2026-12-06', status: 'Unpaid' },
  { id: 'INV-24056', tenant: 'Noah Patel', date: '2026-12-03', amount: 1540, due: '2026-12-07', status: 'Paid' },
  { id: 'INV-24057', tenant: 'Chloe Nguyen', date: '2026-12-03', amount: 1760, due: '2026-12-07', status: 'Paid' },
  { id: 'INV-24058', tenant: 'Lucas Rivera', date: '2026-12-04', amount: 2290, due: '2026-12-08', status: 'Pending' },
  { id: 'INV-24059', tenant: 'Zoe Bennett', date: '2026-12-04', amount: 1980, due: '2026-12-08', status: 'Paid' },
  { id: 'INV-24060', tenant: 'Henry Walsh', date: '2026-12-05', amount: 1430, due: '2026-12-09', status: 'Unpaid' },
  { id: 'INV-24061', tenant: 'Isla Foster', date: '2026-12-05', amount: 1655, due: '2026-12-09', status: 'Paid' },
  { id: 'INV-24062', tenant: 'Owen Hughes', date: '2026-12-06', amount: 2510, due: '2026-12-10', status: 'Paid' },
]

export const listings = [
  { name: 'Maplewood Apartments', city: 'Austin, TX', units: 120, occupied: 114, rent: '$1,690 – $2,450' },
  { name: 'Riverside Lofts', city: 'Denver, CO', units: 64, occupied: 61, rent: '$2,150 – $3,100' },
  { name: 'Harbor View Condos', city: 'Tampa, FL', units: 88, occupied: 79, rent: '$1,975 – $2,890' },
  { name: 'Cedar Lane Homes', city: 'Columbus, OH', units: 42, occupied: 40, rent: '$1,420 – $1,980' },
  { name: 'Birch Street Townhomes', city: 'Raleigh, NC', units: 36, occupied: 33, rent: '$2,400 – $2,950' },
  { name: 'Willow Park Residences', city: 'Phoenix, AZ', units: 75, occupied: 68, rent: '$1,540 – $2,210' },
]

export const alerts = [
  { id: 'a1', title: 'Rent overdue', body: 'Ethan Robinson, Birch Street #92, is 3 days late.' },
  { id: 'a2', title: 'Maintenance request', body: 'Leaking tap reported at Maplewood #310.' },
  { id: 'a3', title: 'Lease ending', body: 'Lucas Rivera, Harbor View #42, moves out on Jan 31.' },
]
