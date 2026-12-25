'use client'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Bell, Building2, CircleDollarSign, FileText, Home, LayoutGrid, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Users, X,
} from 'lucide-react'
import type { ProfileSummary } from '@/lib/server/profile'
import { alerts } from './data'
import { ProfileRing, ProfileStatus, initialsOf } from './ui'

export type DashboardSession = { email: string; role: string; profile: ProfileSummary }

const Ctx = createContext<{ session: DashboardSession; refresh: () => void } | null>(null)

export function useDashboard() {
  const value = useContext(Ctx)
  if (!value) throw new Error('useDashboard must be used inside the dashboard shell')
  return value
}

const emdEntry = process.env.NEXT_PUBLIC_EMD_PORTAL ? [{ label: 'EMD Requests', icon: FileText, href: '/emd', external: true }] : []

export const pages = [
  { label: 'Overview', icon: LayoutGrid, href: '/dashboard' },
  { label: 'Listings', icon: Building2, href: '/dashboard/listings' },
  { label: 'Tenants', icon: Users, href: '/dashboard/tenants' },
  { label: 'Payments', icon: CircleDollarSign, href: '/dashboard/payments' },
]

const roleLabel = (role: string) => role.charAt(0).toUpperCase() + role.slice(1)
const COLLAPSED_KEY = 'svra-properties-menu-collapsed'

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) close()
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])
  return ref
}

function Alerts() {
  const [open, setOpen] = useState(false)
  const [read, setRead] = useState<string[]>([])
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss(open, close)
  const unread = alerts.filter((a) => !read.includes(a.id)).length
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={unread ? `Alerts, ${unread} unread` : 'Alerts'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="relative rounded-full p-2 text-gray-300 hover:bg-white/10 cursor-pointer"
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && <span className="absolute right-0.5 top-0.5 rounded-full bg-[#e8604c] px-1.5 text-[10px] font-bold text-white">{unread}</span>}
      </button>
      {open && (
        <div role="dialog" aria-label="Alerts" className="absolute right-0 top-full z-30 mt-2 w-80 rounded-lg border border-white/10 bg-[#2d2e31] p-2 shadow-2xl">
          <div className="flex items-center justify-between px-2 py-1">
            <p className="text-sm font-semibold text-white">Alerts</p>
            <button type="button" disabled={!unread} onClick={() => setRead(alerts.map((a) => a.id))} className="text-xs text-[#4caf7d] disabled:text-gray-500 cursor-pointer disabled:cursor-default">
              Mark all as read
            </button>
          </div>
          <ul className="mt-1 space-y-1">
            {alerts.map((a) => {
              const isRead = read.includes(a.id)
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => setRead(isRead ? read : [...read, a.id])}
                    className="flex w-full gap-3 rounded-md px-2 py-2 text-left hover:bg-white/5 cursor-pointer"
                  >
                    <span aria-hidden className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${isRead ? 'bg-transparent' : 'bg-[#e8604c]'}`} />
                    <span>
                      <span className={`block text-sm ${isRead ? 'text-gray-400' : 'font-semibold text-white'}`}>{a.title}</span>
                      <span className="block text-xs text-gray-400">{a.body}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

function AccountMenu({ session, refresh, onLogout }: { session: DashboardSession; refresh: () => void; onLogout: () => void }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss(open, close)
  const { profile, email } = session
  const name = profile.name ?? email
  const initials = initialsOf(profile.name, email)
  const summary =
    profile.state === 'ready'
      ? `${profile.sectionsDone} of ${profile.sectionsTotal} profile sections complete`
      : profile.state === 'not-created'
        ? 'no SVRA profile yet'
        : 'SVRA Profile not answering'
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`Account and SVRA profile: ${summary}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full p-0.5 hover:bg-white/10 cursor-pointer"
      >
        <ProfileRing profile={profile} initials={initials} size={40} />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Account"
          onClick={(event) => (event.target as HTMLElement).closest('a') && setOpen(false)}
          className="absolute right-0 top-full z-30 mt-2 w-80 rounded-lg border border-white/10 bg-[#2d2e31] p-4 shadow-2xl"
        >
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <ProfileRing profile={profile} initials={initials} size={48} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{name}</p>
              {profile.name && <p className="truncate text-xs text-gray-400">{email}</p>}
              <p className="text-xs text-gray-500">{roleLabel(session.role)} · SVRA Properties</p>
            </div>
          </div>
          <div className="border-b border-white/10 py-3">
            <ProfileStatus profile={profile} onRetry={refresh} compact />
          </div>
          <button type="button" onClick={onLogout} className="mt-2 flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-[#e8604c] hover:bg-white/5 cursor-pointer">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      )}
    </div>
  )
}

function Nav({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Dashboard" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pt-3">
      {[...pages, ...emdEntry].map((item) => {
        const active = !('external' in item) && (item.href === '/dashboard' ? pathname === item.href : pathname.startsWith(item.href))
        const className = `flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm ${collapsed ? 'justify-center' : ''} ${
          active ? 'bg-[#4caf7d] font-semibold text-white' : 'text-gray-300 hover:bg-white/5'
        }`
        const content = (
          <>
            <item.icon className="h-4 w-4 shrink-0" />
            {collapsed ? <span className="sr-only">{item.label}</span> : item.label}
          </>
        )
        return 'external' in item ? (
          <a key={item.href} href={item.href} title={item.label} className={className}>
            {content}
          </a>
        ) : (
          <Link key={item.href} href={item.href} title={item.label} aria-current={active ? 'page' : undefined} onClick={onNavigate} className={className}>
            {content}
          </Link>
        )
      })}
    </nav>
  )
}

function Sidebar({ collapsed, onLogout, onNavigate }: { collapsed: boolean; onLogout: () => void; onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#242528]">
      <div className={`flex items-center gap-3 p-4 ${collapsed ? 'justify-center' : ''}`}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4caf7d] text-white">
          <Home className="h-5 w-5" />
        </span>
        {!collapsed && (
          <span>
            <span className="block text-sm font-bold text-white">SVRA Properties</span>
            <span className="block text-xs text-gray-500">by SVRA Tech</span>
          </span>
        )}
      </div>
      <Nav collapsed={collapsed} onNavigate={onNavigate} />
      <div className="m-3 border-t border-white/5 pt-3">
        <button type="button" onClick={onLogout} title="Log out" className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-[#e8604c] hover:bg-white/5 cursor-pointer ${collapsed ? 'justify-center' : ''}`}>
          <LogOut className="h-4 w-4" />
          {collapsed ? <span className="sr-only">Log out</span> : 'Log out'}
        </button>
      </div>
    </div>
  )
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [session, setSession] = useState<DashboardSession | null | undefined>(undefined)
  const [collapsed, setCollapsed] = useState(() => typeof window !== 'undefined' && window.localStorage.getItem(COLLAPSED_KEY) === 'yes')
  const [drawer, setDrawer] = useState(false)

  const refresh = useCallback(() => {
    fetch('/api/profile', { cache: 'no-store' })
      .then((r) => (r.status === 401 ? null : r.ok ? r.json() : undefined))
      .then((s: DashboardSession | null | undefined) => {
        if (s !== undefined) setSession(s)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    refresh()
    const onVisible = () => document.visibilityState === 'visible' && refresh()
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [refresh])

  useEffect(() => {
    if (session === null) router.replace('/signin')
  }, [session, router])

  const toggle = () => {
    const next = !collapsed
    setCollapsed(next)
    window.localStorage.setItem(COLLAPSED_KEY, next ? 'yes' : 'no')
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    window.location.assign('/signin')
  }

  if (!session) return <div className="fixed inset-0 bg-[#1b1c1e]" />

  const title = pages.find((p) => (p.href === '/dashboard' ? pathname === p.href : pathname.startsWith(p.href)))?.label ?? 'Dashboard'

  return (
    <Ctx.Provider value={{ session, refresh }}>
      <div className="fixed inset-0 flex bg-[#1b1c1e] text-gray-300">
        <aside className={`relative hidden shrink-0 transition-[width] duration-200 lg:block ${collapsed ? 'w-[4.5rem]' : 'w-60'}`}>
          <Sidebar collapsed={collapsed} onLogout={logout} />
          <button
            type="button"
            onClick={toggle}
            aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
            aria-expanded={!collapsed}
            className="absolute -right-3 top-20 z-10 rounded-md border border-white/10 bg-[#2d2e31] p-1 text-gray-300 hover:text-white cursor-pointer"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </aside>

        {drawer && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <aside className="w-64">
              <Sidebar collapsed={false} onLogout={logout} onNavigate={() => setDrawer(false)} />
            </aside>
            <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="flex flex-1 items-start justify-start bg-black/60 p-3 text-white cursor-pointer">
              <X className="h-6 w-6" />
            </button>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center gap-3 border-b border-white/5 bg-[#1b1c1e] px-4 py-3 md:px-6">
            <button type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)} className="text-white lg:hidden cursor-pointer">
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-white">{title}</h1>
            <div className="ml-auto flex items-center gap-2">
              <Alerts />
              <AccountMenu session={session} refresh={refresh} onLogout={logout} />
            </div>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </div>
      </div>
    </Ctx.Provider>
  )
}
