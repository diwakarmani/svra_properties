'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bell, Building2, ChartLine, CircleDollarSign, FileText, Home, Inbox, LayoutGrid, LogOut,
  Menu, MoreHorizontal, PanelLeftClose, PanelLeftOpen, Plug, Plus, Smile, Users, Wrench, X,
} from 'lucide-react'
import { payments, profile, properties, rentByDay, stats } from './data'

// The EMD portal is a separate Next.js zone, so it is reached with a full page load
const emdEntry = process.env.NEXT_PUBLIC_EMD_PORTAL ? [{ label: 'EMD Requests', icon: FileText, href: '/emd' }] : []

const menu = [
  { heading: null, items: [{ label: 'Inbox', icon: Inbox }, { label: 'Alerts', icon: Bell, badge: 3 }, { label: 'Overview', icon: LayoutGrid, active: true }] },
  { heading: 'Properties', items: [{ label: 'Listings', icon: Building2 }, { label: 'Maintenance', icon: Wrench }, { label: 'Agreements', icon: FileText }, ...emdEntry, { label: 'Contacts', icon: Users }] },
  { heading: 'Analytics', items: [{ label: 'Tenants', icon: Users, badge: 34 }, { label: 'Payments', icon: CircleDollarSign }, { label: 'Integrations', icon: Plug }, { label: 'Reports', icon: ChartLine }] },
]

const card = 'rounded-lg bg-[#242528] p-5'
const more = <span aria-hidden className="rounded bg-white/10 px-1"><MoreHorizontal className="h-4 w-4" /></span>

function ProfileMenu({ email, onLogout, collapsed }: { email: string; onLogout: () => void; collapsed: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative min-w-0 flex-1" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && <button type="button" aria-label="Close profile menu" tabIndex={-1} className="fixed inset-0 z-10 cursor-default" onClick={() => setOpen(false)} />}
      <button
        type="button"
        aria-label={`Profile: ${profile.name}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 rounded-lg p-1 text-left hover:bg-white/5 cursor-pointer"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4caf7d] text-xs font-bold text-white">{profile.initials}</span>
        {!collapsed && (
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-white">{profile.name}</span>
            <span className="block truncate text-xs text-gray-400">{profile.company}</span>
          </span>
        )}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 w-60 rounded-lg border border-white/10 bg-[#2d2e31] p-2 shadow-2xl">
          <div className="border-b border-white/10 px-3 pb-3 pt-1">
            <p className="text-sm font-semibold text-white">{profile.name}</p>
            <p className="truncate text-xs text-gray-400">{email}</p>
            <p className="mt-1 text-xs text-gray-400">{profile.role}</p>
          </div>
          <button type="button" onClick={onLogout} className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#e8604c] hover:bg-white/5 cursor-pointer">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      )}
    </div>
  )
}

function Sidebar({ email, onLogout, collapsed }: { email: string; onLogout: () => void; collapsed: boolean }) {
  return (
    <div className="flex h-full flex-col bg-[#242528]">
      <div className="flex items-center gap-2 p-3">
        <ProfileMenu email={email} onLogout={onLogout} collapsed={collapsed} />
        {!collapsed && (
          <button type="button" disabled aria-label="Add (not available in the demo)" className="flex h-8 w-8 shrink-0 cursor-not-allowed items-center justify-center rounded-md bg-[#4caf7d] text-white">
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>
      <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3">
        {menu.map((group, i) => (
          <div key={group.heading ?? i} className="space-y-1 border-t border-white/5 pt-3">
            {group.heading && !collapsed && <p className="px-3 pb-1 text-xs text-gray-500">{group.heading}</p>}
            {group.items.map((item) => {
              const active = 'active' in item
              if ('href' in item) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-200 hover:bg-white/5 ${collapsed ? 'justify-center' : ''}`}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!collapsed && item.label}
                  </a>
                )
              }
              return (
                // Demo: every section except the overview is switched off
                <button
                  key={item.label}
                  type="button"
                  disabled={!active}
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                  title={active ? item.label : `${item.label}: not available in the demo`}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm ${collapsed ? 'justify-center' : ''} ${active ? 'bg-[#4caf7d] font-semibold text-white' : 'cursor-not-allowed text-gray-400'}`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && item.label}
                  {!collapsed && 'badge' in item && <span className="ml-auto rounded bg-[#e8604c] px-1.5 text-xs text-white">{item.badge}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </nav>
      <div className={`m-3 flex items-center gap-3 border-t border-white/5 pt-3 ${collapsed ? 'flex-col' : ''}`}>
        {!collapsed && (
          <>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4caf7d] text-white"><Home className="h-4 w-4" /></span>
            <span className="flex-1">
              <span className="block text-sm font-semibold text-white">SVRA Properties</span>
              <span className="block text-xs text-gray-500">Demo version</span>
            </span>
          </>
        )}
        <button type="button" onClick={onLogout} aria-label="Log out" title="Log out" className="rounded-md bg-white/10 p-2 text-[#e8604c] hover:bg-white/20 cursor-pointer">
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const router = useRouter()
  // undefined while checking, null when signed out; the proxy already blocks unauthenticated page loads
  const [email, setEmail] = useState<string | null | undefined>(undefined)
  const [collapsed, setCollapsed] = useState(false)
  const [drawer, setDrawer] = useState(false)

  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => setEmail(s?.email ?? null))
      .catch(() => setEmail(null))
  }, [])

  useEffect(() => {
    if (email === null) router.replace('/signin')
  }, [email, router])

  if (!email) return <div className="fixed inset-0 bg-[#1b1c1e]" />

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    window.location.assign('/signin')
  }

  return (
    <div className="fixed inset-0 flex bg-[#1b1c1e] text-gray-300">
      <aside className={`relative hidden shrink-0 lg:block ${collapsed ? 'w-[4.5rem]' : 'w-60'}`}>
        <Sidebar email={email} onLogout={logout} collapsed={collapsed} />
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          aria-expanded={!collapsed}
          className="absolute -right-3 top-16 z-10 rounded-md border border-white/10 bg-[#2d2e31] p-1 text-gray-300 hover:text-white cursor-pointer"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-30 flex lg:hidden">
          <aside className="w-64"><Sidebar email={email} onLogout={logout} collapsed={false} /></aside>
          <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="flex flex-1 items-start justify-start bg-black/60 p-3 text-white">
            <X className="h-6 w-6" />
          </button>
        </div>
      )}

      <div className="min-w-0 flex-1 overflow-y-auto">
        <header className="flex items-center gap-3 bg-[#242528] px-4 py-3 lg:hidden">
          <button type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)} className="text-white cursor-pointer">
            <Menu className="h-6 w-6" />
          </button>
          <p className="font-bold text-white">SVRA Properties</p>
        </header>

        <main className="mx-auto grid max-w-6xl gap-4 p-4 md:p-6 xl:grid-cols-3">
          <h1 className="sr-only">Overview</h1>

          <section className={`${card} grid grid-cols-2 gap-y-4 md:grid-cols-4 md:divide-x md:divide-white/10 xl:col-span-3`}>
            {stats.map((s) => (
              <div key={s.label} className="md:px-4 md:first:pl-0">
                <p className="text-xs text-gray-400">{s.label}</p>
                <p className="mt-1 text-2xl font-bold text-white">{s.value}</p>
                <p className={`mt-1 text-xs ${s.good ? 'text-[#4caf7d]' : 'text-[#e8604c]'}`}>{s.good ? '▲' : '▼'} {s.change}</p>
              </div>
            ))}
          </section>

          <div className="min-w-0 space-y-4 xl:col-span-2">
            <section className={card}>
              <h2 className="text-xs text-gray-400">Rent Collected</h2>
              <p className="mt-1 text-2xl font-bold text-white">$301,097</p>
              <p className="mt-1 text-xs text-gray-400"><span className="text-[#4caf7d]">▲ +58.31%</span> for 7 last days</p>
              <div className="mt-5 flex gap-3">
                <div className="flex h-44 flex-col justify-between text-[10px] text-gray-500">
                  {['$350k', '$300k', '$250k', '$200k', '$150k'].map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="flex flex-1">
                  {rentByDay.map((d) => (
                    <div key={d.day} className="flex flex-1 flex-col items-center gap-2" title={`${d.day}: $${d.amount},000`}>
                      {/* Bars start at the $150k axis line */}
                      <span className="flex h-44 items-end py-1.5">
                        <span className="w-3 rounded-t bg-[#4caf7d] sm:w-4" style={{ height: `${((d.amount - 150) / 200) * 100}%` }} />
                      </span>
                      <span className="whitespace-nowrap text-[10px] text-gray-500">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className={card}>
              <div className="flex items-center justify-between">
                <h2 className="text-xs text-gray-400">Popular properties</h2>
                <span className="text-xs text-[#4caf7d]">See all</span>
              </div>
              <ol className="mt-3 divide-y divide-white/5">
                {properties.map((p, i) => (
                  <li key={p.name} className="flex items-center gap-3 py-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white/10 text-xs text-white">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-white">{p.name}</span>
                      <span className="block text-xs text-gray-500">Manager: {p.manager}</span>
                    </span>
                    <span className="text-xs text-gray-500">{p.rent}</span>
                    <span className="text-xs text-[#4caf7d]">{p.status}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <div className="space-y-4">
            <section className={`${card} text-center`}>
              <div className="flex items-center justify-between">
                <h2 className="text-xs text-gray-400">Tenant satisfaction</h2>
                {more}
              </div>
              <div className="relative mx-auto mt-4 w-48">
                <svg viewBox="0 0 120 66" role="img" aria-label="Tenant satisfaction 76.7 percent">
                  <path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="#3a3b3f" strokeWidth="9" />
                  <path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="#4caf7d" strokeWidth="9" pathLength="100" strokeDasharray="76.7 100" />
                </svg>
                <Smile className="absolute left-1/2 top-9 h-6 w-6 -translate-x-1/2 text-[#4caf7d]" />
                <p className="-mt-4 text-2xl font-bold text-white">76.7%</p>
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-gray-500">
                <span>0%</span><span>Based on likes / dislikes</span><span>100%</span>
              </div>
            </section>

            <section className="rounded-lg bg-[#4caf7d] p-5 text-white">
              <div className="flex items-center justify-between">
                <p className="text-xs opacity-80">Webinars</p>
                {more}
              </div>
              <h2 className="mt-2 text-xl font-bold leading-snug">Learn how you can collect rent 20% faster each month!</h2>
              <p className="mt-2 text-sm opacity-80">Join our webinar and learn how to improve your monthly collections.</p>
              <p className="mt-8 text-sm font-semibold">Learn more</p>
            </section>

            <section className={card}>
              <div className="flex items-center justify-between">
                <h2 className="text-xs text-gray-400">Last payments</h2>
                {more}
              </div>
              <ul className="mt-3 space-y-3">
                {payments.map((p) => (
                  <li key={p.tenant} className="flex items-center justify-between gap-3">
                    <span>
                      <span className="block text-sm text-white">{p.tenant}</span>
                      <span className="block text-xs text-gray-500">{p.unit}</span>
                    </span>
                    <span className="text-sm text-[#4caf7d]">{p.amount}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
