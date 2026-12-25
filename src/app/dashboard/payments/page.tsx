'use client'
import { useMemo, useState } from 'react'
import { CheckCircle2, CircleAlert, Clock } from 'lucide-react'
import { invoices as seed, tenants, type Invoice, type InvoiceStatus } from '../data'
import { Pager, card, field, money, paginate, primaryButton } from '../ui'

const PAGE_SIZE = 5
const tone: Record<InvoiceStatus, { className: string; icon: typeof CheckCircle2; bar: string }> = {
  Paid: { className: 'bg-[#4caf7d]/15 text-[#7fd3a6]', icon: CheckCircle2, bar: '#4caf7d' },
  Pending: { className: 'bg-[#f5b74f]/15 text-[#f5cf8a]', icon: Clock, bar: '#f5b74f' },
  Unpaid: { className: 'bg-[#e8604c]/15 text-[#f29a8c]', icon: CircleAlert, bar: '#e8604c' },
}

const day = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

function Kpi({ label, value, colour, bars }: { label: string; value: number; colour: string; bars: number[] }) {
  const peak = Math.max(1, ...bars)
  return (
    <div className={`${card} flex items-end justify-between gap-3`}>
      <div>
        <p className="text-2xl font-bold" style={{ color: colour }}>
          {value}
        </p>
        <p className="text-xs text-gray-400">{label}</p>
      </div>
      <span aria-hidden className="flex h-10 items-end gap-1">
        {bars.map((b, i) => (
          <span key={i} className="w-2 rounded-t" style={{ height: `${Math.max(12, (b / peak) * 100)}%`, background: colour }} />
        ))}
      </span>
    </div>
  )
}

function RecordPayment({ onRecord }: { onRecord: (invoice: Invoice) => void }) {
  const [tenant, setTenant] = useState('')
  const [amount, setAmount] = useState('')
  const [reference, setReference] = useState('')
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = Number(amount)
    if (!tenant) return setMessage({ ok: false, text: 'Choose a tenant.' })
    if (!Number.isFinite(value) || value <= 0 || value > 100000) return setMessage({ ok: false, text: 'Enter an amount between $1 and $100,000.' })
    const today = new Date().toISOString().slice(0, 10)
    onRecord({ id: reference.trim() || `INV-${Date.now().toString().slice(-5)}`, tenant, date: today, amount: Math.round(value), due: today, status: 'Paid' })
    setMessage({ ok: true, text: `Recorded ${money(Math.round(value))} from ${tenant}.` })
    setTenant('')
    setAmount('')
    setReference('')
  }
  return (
    <section className={card} aria-labelledby="record-payment">
      <h2 id="record-payment" className="text-sm font-semibold text-white">
        Record a payment
      </h2>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <label className="block text-xs text-gray-400">
          Tenant
          <select className={`${field} mt-1`} value={tenant} onChange={(e) => setTenant(e.target.value)}>
            <option value="">Select from list</option>
            {tenants.map((t) => (
              <option key={t.number} value={t.name}>
                {t.name} · {t.unit}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-gray-400">
          Amount (USD)
          <input className={`${field} mt-1`} inputMode="decimal" placeholder="1950" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label className="block text-xs text-gray-400">
          Reference (optional)
          <input className={`${field} mt-1`} placeholder="INV-24063" value={reference} onChange={(e) => setReference(e.target.value)} />
        </label>
        {message && (
          <p role={message.ok ? 'status' : 'alert'} className={`text-xs ${message.ok ? 'text-[#7fd3a6]' : 'text-[#f29a8c]'}`}>
            {message.text}
          </p>
        )}
        <button type="submit" className={`${primaryButton} w-full`}>
          Confirm payment
        </button>
      </form>
    </section>
  )
}

export default function PaymentsPage() {
  const [rows, setRows] = useState<Invoice[]>(seed)
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<'All' | InvoiceStatus>('All')

  const count = (s: InvoiceStatus) => rows.filter((r) => r.status === s).length
  const recent = (s: InvoiceStatus) => rows.slice(-5).map((r) => (r.status === s ? r.amount : r.amount / 4))
  const visible = useMemo(() => [...rows].reverse().filter((r) => status === 'All' || r.status === status), [rows, status])
  const view = paginate(visible, page, PAGE_SIZE)
  const markPaid = (id: string) => setRows(rows.map((r) => (r.id === id ? { ...r, status: 'Paid' } : r)))

  return (
    <main className="mx-auto grid max-w-6xl gap-4 p-4 md:p-6 xl:grid-cols-3">
      <div className="min-w-0 space-y-4 xl:col-span-2">
        <section aria-label="Invoice totals" className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Kpi label="Sent" value={rows.length} colour="#8f9bff" bars={rows.slice(-5).map((r) => r.amount)} />
          <Kpi label="Pending" value={count('Pending')} colour="#f5b74f" bars={recent('Pending')} />
          <Kpi label="Unpaid" value={count('Unpaid')} colour="#e8604c" bars={recent('Unpaid')} />
          <Kpi label="Paid" value={count('Paid')} colour="#4caf7d" bars={recent('Paid')} />
        </section>

        <section className={card} aria-labelledby="latest-invoices">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="latest-invoices" className="text-sm font-semibold text-white">
              Latest invoices
            </h2>
            <label>
              <span className="sr-only">Filter by status</span>
              <select className={field} value={status} onChange={(e) => { setStatus(e.target.value as typeof status); setPage(1) }}>
                <option value="All">All statuses</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Unpaid</option>
              </select>
            </label>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs text-gray-500">
                <tr className="border-b border-white/10">
                  {['Invoice', 'Tenant', 'Date', 'Amount', 'Due date', 'Status', 'Action'].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {view.rows.map((r) => {
                  const t = tone[r.status]
                  return (
                    <tr key={r.id} className="border-b border-white/5 last:border-0">
                      <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-gray-300">{r.id}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-white">{r.tenant}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-gray-300">{day(r.date)}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-white">{money(r.amount)}</td>
                      <td className="whitespace-nowrap px-3 py-3 text-gray-300">{day(r.due)}</td>
                      <td className="whitespace-nowrap px-3 py-3">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${t.className}`}>
                          <t.icon className="h-3 w-3" /> {r.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3">
                        {r.status === 'Paid' ? (
                          <span className="text-xs text-gray-500">Settled</span>
                        ) : (
                          <button type="button" onClick={() => markPaid(r.id)} aria-label={`Mark ${r.id} as paid`} className="text-xs text-[#4caf7d] hover:underline cursor-pointer">
                            Mark as paid
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
                {view.rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-3 py-8 text-center text-gray-400">
                      No invoices with that status.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <Pager page={view.page} pages={view.pages} total={view.total} from={view.from} to={view.to} onPage={setPage} />
        </section>
      </div>

      <div className="space-y-4">
        <section className="rounded-lg bg-gradient-to-br from-[#2f6b4f] to-[#4caf7d] p-5 text-white">
          <p className="text-xs opacity-80">Collected this month</p>
          <p className="mt-2 text-3xl font-bold">{money(rows.filter((r) => r.status === 'Paid').reduce((sum, r) => sum + r.amount, 0))}</p>
          <p className="mt-4 text-xs opacity-80">Outstanding {money(rows.filter((r) => r.status !== 'Paid').reduce((sum, r) => sum + r.amount, 0))}</p>
        </section>
        <RecordPayment
          onRecord={(invoice) => {
            setRows([...rows, invoice])
            setStatus('All')
            setPage(1)
          }}
        />
      </div>
    </main>
  )
}
