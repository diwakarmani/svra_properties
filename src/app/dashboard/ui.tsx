'use client'
import { ChevronLeft, ChevronRight, ExternalLink, RefreshCw } from 'lucide-react'
import type { ProfileSummary } from '@/lib/server/profile'

export const card = 'rounded-lg bg-[#242528] p-5'
export const field =
  'w-full rounded-md border border-white/10 bg-[#1b1c1e] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#4caf7d] focus:outline-none'
export const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-md bg-[#4caf7d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#43a070] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60'
export const ghostButton =
  'inline-flex items-center justify-center gap-2 rounded-md border border-white/15 px-3 py-2 text-sm text-gray-200 hover:bg-white/5 cursor-pointer'

export const money = (amount: number) => `$${amount.toLocaleString('en-US')}`

export function initialsOf(name: string | null, email: string): string {
  const source = name ?? email.split('@')[0].replace(/[._-]+/g, ' ')
  const parts = source.trim().split(/\s+/).filter(Boolean)
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '?'
}

export const completion = (profile: ProfileSummary) =>
  profile.state === 'ready' && profile.sectionsTotal > 0 ? Math.round((profile.sectionsDone / profile.sectionsTotal) * 100) : 0

export function ProfileRing({ profile, initials, size = 40 }: { profile: ProfileSummary; initials: string; size?: number }) {
  const stroke = Math.max(3, Math.round(size / 12))
  const radius = (size - stroke) / 2
  const percent = completion(profile)
  const ready = profile.state === 'ready'
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#3a3b3f" strokeWidth={stroke} strokeDasharray={ready ? undefined : '3 3'} />
        {ready && (
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#4caf7d" strokeWidth={stroke} strokeLinecap="round" pathLength={100} strokeDasharray={`${percent} 100`} />
        )}
      </svg>
      <span
        className="absolute flex items-center justify-center rounded-full bg-[#2f6b4f] font-bold text-white"
        style={{ width: size - stroke * 2 - 4, height: size - stroke * 2 - 4, fontSize: Math.max(10, size / 3.4) }}
      >
        {initials}
      </span>
      {!ready && <span aria-hidden className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-[#242528] bg-[#f5b74f]" />}
    </span>
  )
}

const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const

export function ProfileStatus({ profile, onRetry, compact = false }: { profile: ProfileSummary; onRetry: () => void; compact?: boolean }) {
  if (profile.state === 'unavailable') {
    return (
      <div className="space-y-2">
        <p className="text-sm text-white">SVRA Profile is not answering right now.</p>
        <p className="text-xs text-gray-400">You can keep working. Your profile details will show here once it is back.</p>
        <button type="button" onClick={onRetry} className={ghostButton}>
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      </div>
    )
  }
  if (profile.state === 'not-created') {
    return (
      <div className="space-y-2">
        {compact && <p className="text-sm font-semibold text-white">No SVRA profile yet</p>}
        <p className="text-xs leading-relaxed text-gray-400">Profile number: Not created yet. One SVRA profile works across every SVRA product.</p>
        <a href={profile.createUrl} {...newTab} aria-label="Create SVRA profile (opens in a new tab)" className={`${primaryButton} ${compact ? 'w-full' : ''}`}>
          Create SVRA profile <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    )
  }
  const percent = completion(profile)
  const complete = profile.sectionsDone >= profile.sectionsTotal
  const label = complete ? 'Manage SVRA profile' : 'Complete SVRA profile'
  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-400">Profile number</p>
      <p className="font-mono text-sm font-semibold tracking-wide text-white">{profile.number}</p>
      <div>
        <div className="flex justify-between text-xs text-gray-400">
          <span>Profile {percent}% complete</span>
          <span>
            {profile.sectionsDone} of {profile.sectionsTotal} sections
          </span>
        </div>
        <div className="mt-1 h-1.5 rounded-full bg-[#3a3b3f]" role="progressbar" aria-label="Profile completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-1.5 rounded-full bg-[#4caf7d]" style={{ width: `${percent}%` }} />
        </div>
      </div>
      <a href={profile.manageUrl} {...newTab} aria-label={`${label} (opens in a new tab)`} className={`${complete ? ghostButton : primaryButton} ${compact ? 'w-full' : ''}`}>
        {label} <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  )
}

export function Pager({ page, pages, total, from, to, onPage }: { page: number; pages: number; total: number; from: number; to: number; onPage: (page: number) => void }) {
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-gray-400">
      <span>{total === 0 ? 'No results' : `Showing ${from}–${to} of ${total}`}</span>
      <span className="flex items-center gap-1">
        <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className="rounded-full p-1.5 hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed">
          <ChevronLeft className="h-4 w-4" />
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? 'page' : undefined}
            onClick={() => onPage(n)}
            className={`h-7 w-7 rounded-full cursor-pointer ${n === page ? 'border border-[#4caf7d] text-white' : 'hover:bg-white/10'}`}
          >
            {n}
          </button>
        ))}
        <button type="button" aria-label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} className="rounded-full p-1.5 hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed">
          <ChevronRight className="h-4 w-4" />
        </button>
      </span>
    </nav>
  )
}

export function paginate<T>(rows: T[], page: number, size: number) {
  const pages = Math.max(1, Math.ceil(rows.length / size))
  const current = Math.min(Math.max(1, page), pages)
  const start = (current - 1) * size
  return { rows: rows.slice(start, start + size), page: current, pages, total: rows.length, from: rows.length ? start + 1 : 0, to: Math.min(start + size, rows.length) }
}
