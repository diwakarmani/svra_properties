'use client'
import { useMemo, useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import { tenants as seed, type Tenant, type TenantStatus } from '../data'
import { Pager, card, field, ghostButton, paginate, primaryButton } from '../ui'

const PAGE_SIZE = 6
const STATUSES: TenantStatus[] = ['Active', 'Notice given', 'Moving in']
const LEASES: Tenant['lease'][] = ['Annual', 'Monthly', 'Corporate']
const RING_COLOURS = ['#4caf7d', '#6c8cff', '#f5b74f']
type SortKey = 'name' | 'number' | 'city'

const statusTone: Record<TenantStatus, string> = {
  Active: 'bg-[#4caf7d]/15 text-[#7fd3a6]',
  'Notice given': 'bg-[#e8604c]/15 text-[#f29a8c]',
  'Moving in': 'bg-[#6c8cff]/15 text-[#a9bbff]',
}

function LeaseMix({ rows }: { rows: Tenant[] }) {
  const counts = LEASES.map((lease) => rows.filter((t) => t.lease === lease).length)
  return (
    <section className={`${card} flex items-center justify-between gap-4`} aria-labelledby="lease-mix">
      <div>
        <h2 id="lease-mix" className="text-sm font-semibold text-white">
          Lease mix
        </h2>
        <ul className="mt-3 space-y-2">
          {LEASES.map((lease, i) => (
            <li key={lease} className="flex items-center gap-2 text-xs">
              <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: RING_COLOURS[i] }} />
              <span className="text-gray-200">{lease}</span>
              <span className="text-gray-500">{counts[i]} tenants</span>
            </li>
          ))}
        </ul>
      </div>
      <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0 -rotate-90" role="img" aria-label={LEASES.map((l, i) => `${l} ${counts[i]}`).join(', ')}>
        {counts.map((n, i) => {
          const r = 52 - i * 13
          return (
            <g key={LEASES[i]}>
              <circle cx="60" cy="60" r={r} fill="none" stroke="#3a3b3f" strokeWidth="9" />
              <circle cx="60" cy="60" r={r} fill="none" stroke={RING_COLOURS[i]} strokeWidth="9" strokeLinecap="round" pathLength={100} strokeDasharray={`${rows.length ? (n / rows.length) * 100 : 0} 100`} />
            </g>
          )
        })}
      </svg>
    </section>
  )
}

function ByCity({ rows }: { rows: Tenant[] }) {
  const cities = [...new Set(rows.map((t) => t.city))].sort()
  return (
    <section className={card} aria-labelledby="by-city">
      <h2 id="by-city" className="text-sm font-semibold text-white">
        Tenants by city
      </h2>
      <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
        {cities.map((city) => (
          <li key={city} className="text-xs">
            <span className="block text-gray-200">{city}</span>
            <span className="text-gray-500">{rows.filter((t) => t.city === city).length} tenants</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AddTenant({ onAdd, onClose, nextNumber }: { onAdd: (t: Tenant) => void; onClose: () => void; nextNumber: number }) {
  const [form, setForm] = useState({ name: '', email: '', city: '', unit: '', lease: 'Annual' as Tenant['lease'] })
  const [error, setError] = useState<string | null>(null)
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [key]: e.target.value })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.unit.trim() || !form.city.trim()) return setError('Enter the name, city and unit.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return setError('Enter a valid email address.')
    onAdd({ number: nextNumber, name: form.name.trim(), email: form.email.trim().toLowerCase(), city: form.city.trim(), unit: form.unit.trim(), lease: form.lease, status: 'Moving in' })
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form role="dialog" aria-modal="true" aria-labelledby="add-tenant" onSubmit={submit} className="w-full max-w-md space-y-3 rounded-lg border border-white/10 bg-[#2d2e31] p-5">
        <div className="flex items-center justify-between">
          <h2 id="add-tenant" className="text-base font-semibold text-white">
            Add tenant
          </h2>
          <button type="button" aria-label="Close" onClick={onClose} className="text-gray-400 hover:text-white cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>
        {(['name', 'email', 'city', 'unit'] as const).map((key) => (
          <label key={key} className="block text-xs text-gray-400">
            {{ name: 'Full name', email: 'Email', city: 'City', unit: 'Unit' }[key]}
            <input className={`${field} mt-1`} value={form[key]} onChange={set(key)} type={key === 'email' ? 'email' : 'text'} />
          </label>
        ))}
        <label className="block text-xs text-gray-400">
          Lease
          <select className={`${field} mt-1`} value={form.lease} onChange={set('lease')}>
            {LEASES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        {error && (
          <p role="alert" className="text-xs text-[#f29a8c]">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className={ghostButton}>
            Cancel
          </button>
          <button type="submit" className={primaryButton}>
            Add tenant
          </button>
        </div>
      </form>
    </div>
  )
}

export default function TenantsPage() {
  const [rows, setRows] = useState<Tenant[]>(seed)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'All' | TenantStatus>('All')
  const [sort, setSort] = useState<SortKey>('name')
  const [page, setPage] = useState(1)
  const [adding, setAdding] = useState(false)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows
      .filter((t) => status === 'All' || t.status === status)
      .filter((t) => !q || [t.name, t.email, t.unit, t.city].some((v) => v.toLowerCase().includes(q)))
      .sort((a, b) => (sort === 'number' ? a.number - b.number : a[sort].localeCompare(b[sort])))
  }, [rows, query, status, sort])
  const view = paginate(visible, page, PAGE_SIZE)

  return (
    <main className="mx-auto max-w-6xl space-y-4 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-white">Tenant recap</h2>
        <button type="button" onClick={() => setAdding(true)} className={primaryButton}>
          <Plus className="h-4 w-4" /> Add tenant
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <LeaseMix rows={rows} />
        <ByCity rows={rows} />
      </div>

      <section className={card} aria-labelledby="tenant-list">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="tenant-list" className="mr-auto text-sm font-semibold text-white">
            Tenants ({visible.length})
          </h2>
          <label className="relative">
            <span className="sr-only">Search tenants</span>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            <input className={`${field} w-56 pl-9`} placeholder="Search name, unit, city" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} />
          </label>
          <label className="text-xs text-gray-400">
            <span className="sr-only">Filter by status</span>
            <select className={field} value={status} onChange={(e) => { setStatus(e.target.value as typeof status); setPage(1) }}>
              <option value="All">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="text-xs text-gray-400">
            <span className="sr-only">Sort by</span>
            <select className={field} value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="name">Sort: Name</option>
              <option value="number">Sort: Number</option>
              <option value="city">Sort: City</option>
            </select>
          </label>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs text-gray-500">
              <tr className="border-b border-white/10">
                {['Number', 'Tenant', 'Email', 'City', 'Unit', 'Status'].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {view.rows.map((t) => (
                <tr key={t.number} className="border-b border-white/5 last:border-0">
                  <td className="whitespace-nowrap px-3 py-3 text-gray-400">{t.number}</td>
                  <td className="whitespace-nowrap px-3 py-3 font-semibold text-white">{t.name}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-gray-300">{t.email}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-gray-300">{t.city}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-gray-300">{t.unit}</td>
                  <td className="whitespace-nowrap px-3 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${statusTone[t.status]}`}>{t.status}</span>
                  </td>
                </tr>
              ))}
              {view.rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-gray-400">
                    No tenants match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pager page={view.page} pages={view.pages} total={view.total} from={view.from} to={view.to} onPage={setPage} />
      </section>

      {adding && (
        <AddTenant
          nextNumber={Math.max(...rows.map((r) => r.number)) + 1}
          onClose={() => setAdding(false)}
          onAdd={(t) => {
            setRows([t, ...rows])
            setAdding(false)
            setQuery('')
            setStatus('All')
            setSort('number')
            setPage(Math.ceil((rows.length + 1) / PAGE_SIZE))
          }}
        />
      )}
    </main>
  )
}
