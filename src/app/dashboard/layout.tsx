import type { Metadata } from 'next'
import Shell from './shell'

export const metadata: Metadata = {
  title: 'Dashboard – SVRA Properties',
  robots: { index: false },
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>
}
