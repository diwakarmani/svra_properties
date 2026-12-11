'use client'

import { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

const COUNTRY_CODES = [
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+65', label: 'SG (+65)' },
  { code: '+46', label: 'SE (+46)' },
  { code: '+49', label: 'DE (+49)' },
  { code: '+33', label: 'FR (+33)' },
  { code: '+81', label: 'JP (+81)' },
  { code: '+86', label: 'CN (+86)' },
  { code: '+55', label: 'BR (+55)' },
  { code: '+27', label: 'ZA (+27)' },
  { code: '+234', label: 'NG (+234)' },
  { code: '+60', label: 'MY (+60)' },
]

const SERVICES = [
  'Property Management',
  'Rental Agreements',
  'Expense Management',
  'Maintenance Requests',
  'Account Access',
  'Other',
]

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  countryCode: '+1',
  phone: '',
  service: '',
  subject: '',
  description: '',
  _hp: '',
}

const RATE_LIMIT_MAX = 3
const RATE_LIMIT_MS = 60 * 60 * 1000
const LS_KEY = 'svra_properties_enquiry_ts'
const MAX_ATTEMPTS = 3

function recentSubmissions(): number[] {
  try {
    const all: number[] = JSON.parse(localStorage.getItem(LS_KEY) || '[]')
    return all.filter(ts => Date.now() - ts < RATE_LIMIT_MS)
  } catch {
    return []
  }
}

class EnquiryError extends Error {}

/** The server can take up to a minute to wake, so gateway timeouts are retried. */
async function submitEnquiry(payload: object, onRetry: (attempt: number) => void) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => null)

    const body = await res?.json().catch(() => null)
    if (res?.ok) return body

    const transient = !res || [502, 503, 504].includes(res.status)
    if (transient && attempt < MAX_ATTEMPTS) {
      onRetry(attempt + 1)
      await new Promise(r => setTimeout(r, attempt * 3000))
      continue
    }
    if (res?.status === 400 || res?.status === 422) {
      const fields = body?.data ? Object.values(body.data).join(' ') : ''
      throw new EnquiryError(fields || body?.message || 'Please check the form and try again.')
    }
    if (res?.status === 429) {
      throw new EnquiryError('You have sent several enquiries in a short time. Please wait a few minutes and try again.')
    }
    throw new EnquiryError('We could not send your enquiry. Please try again shortly or email info@svraproperties.com.')
  }
}

const inputClass =
  'w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700'

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [ticket, setTicket] = useState({ number: '', email: '' })
  const [error, setError] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    fetch('/api/enquiry').catch(() => {})
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form._hp) return

    if (recentSubmissions().length >= RATE_LIMIT_MAX) {
      setStatus('error')
      setError('Too many enquiries submitted. Please wait an hour before trying again.')
      return
    }

    setStatus('loading')
    setNote('')

    const subject = form.subject.trim()
    try {
      const res = await submitEnquiry(
        {
          name: `${form.firstName.trim()} ${form.lastName.trim()}`,
          email: form.email.trim(),
          phone: `${form.countryCode}${form.phone.trim()}`,
          subject: (form.service ? `[${form.service}] ${subject}` : subject).slice(0, 200),
          description: form.description.trim(),
        },
        n => setNote(`Server is waking up. Retrying (attempt ${n} of ${MAX_ATTEMPTS})…`),
      )
      localStorage.setItem(LS_KEY, JSON.stringify([...recentSubmissions(), Date.now()]))
      setTicket({ number: res?.data?.ticketNumber ?? '', email: form.email.trim() })
      setForm(EMPTY_FORM)
      setStatus('success')
    } catch (err) {
      setError(err instanceof EnquiryError ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl text-left">
        <div className="flex items-start gap-4 mb-6">
          <CheckCircle className="text-green-600 shrink-0" size={32} />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Enquiry Submitted!</h2>
            <p className="text-gray-600">
              Thank you for reaching out. A support ticket has been created to track your enquiry.
            </p>
          </div>
        </div>
        {ticket.number && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 mb-5">
            <p className="text-sm text-gray-500 mb-1">Your ticket reference</p>
            <p className="text-lg font-mono font-semibold text-gray-900">{ticket.number}</p>
          </div>
        )}
        <p className="text-gray-600 mb-6">
          We will respond to <strong>{ticket.email}</strong> within one business day.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-600 cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 rounded-3xl shadow-2xl text-left space-y-5">
      {/* Honeypot: hidden from people, filled in by bots */}
      <input type="text" name="_hp" value={form._hp} onChange={handleChange} autoComplete="off" tabIndex={-1} aria-hidden="true" className="absolute -left-[9999px] w-px h-px" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block text-sm font-medium text-gray-700">
          First Name *
          <input name="firstName" required maxLength={49} value={form.firstName} onChange={handleChange} placeholder="Alex" className={`${inputClass} mt-2`} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Last Name *
          <input name="lastName" required maxLength={49} value={form.lastName} onChange={handleChange} placeholder="Williams" className={`${inputClass} mt-2`} />
        </label>
      </div>

      <label className="block text-sm font-medium text-gray-700">
        Email Address *
        <input type="email" name="email" required maxLength={150} value={form.email} onChange={handleChange} placeholder="alex.williams@company.com" className={`${inputClass} mt-2`} />
      </label>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Phone Number *</p>
        <div className="flex gap-2">
          <select name="countryCode" aria-label="Country code" value={form.countryCode} onChange={handleChange} className="px-3 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700">
            {COUNTRY_CODES.map(c => (
              <option key={c.code} value={c.code}>{c.label}</option>
            ))}
          </select>
          <input type="tel" name="phone" aria-label="Phone number" required value={form.phone} onChange={handleChange} placeholder="(704) 555-0132" className={`${inputClass} flex-1 min-w-0`} />
        </div>
      </div>

      <label className="block text-sm font-medium text-gray-700">
        Service <span className="text-gray-400 font-normal">(optional)</span>
        <select name="service" value={form.service} onChange={handleChange} className={`${inputClass} mt-2`}>
          <option value="">Select a service</option>
          {SERVICES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-gray-700">
        Subject *
        <input name="subject" required maxLength={160} value={form.subject} onChange={handleChange} placeholder="e.g. Managing my rental properties" className={`${inputClass} mt-2`} />
      </label>

      <label className="block text-sm font-medium text-gray-700">
        Message *
        <textarea name="description" required rows={5} maxLength={4000} value={form.description} onChange={handleChange} placeholder="Tell us about your properties or questions…" className={`${inputClass} mt-2 resize-none`} />
      </label>

      {status === 'loading' && (
        <p className="text-sm text-gray-600">
          {note || 'Sending your enquiry… the first request can take up to a minute while our server wakes up.'}
        </p>
      )}

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="w-full inline-flex items-center justify-center gap-2 bg-teal-700 text-white py-3 rounded-xl font-semibold hover:bg-teal-600 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
        {status === 'loading' ? (<><Loader2 size={18} className="animate-spin" /> Submitting…</>) : 'Send Enquiry'}
      </button>
    </form>
  )
}
