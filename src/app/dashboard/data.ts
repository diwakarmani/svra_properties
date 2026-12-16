// Sample data for the demo dashboard. All people, addresses and figures are fictional.
export const profile = { name: 'Michael Carter', initials: 'MC', role: 'Property Manager', company: 'Lone Star Residential · Austin, TX' }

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
