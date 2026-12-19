'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, BarChart3, FileText, Mail, Wrench } from 'lucide-react'
import OtpInput from '@/components/OtpInput'
import { EMD_AUTH, emdDestination, requestEmdCode, verifyEmdCode } from '@/lib/emdAuth'

const inputClass =
  'w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none'

const benefits = [
  { icon: FileText, title: 'Agreements and documents', text: 'Rental agreements and property files in one place' },
  { icon: BarChart3, title: 'Expenses and reports', text: 'Track spending and see how each property performs' },
  { icon: Wrench, title: 'Maintenance requests', text: 'Raise a request and follow it until it is done' },
]

const RESEND_SECONDS = 30

async function callAuth(action: 'request-otp' | 'verify-otp', body: object): Promise<string | null> {
  try {
    const res = await fetch(`/api/auth/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (res.ok) return null
    const problem = await res.json().catch(() => null)
    return problem?.message ?? 'Something went wrong. Please try again.'
  } catch {
    return 'Could not reach the server. Please try again.'
  }
}

export default function SignInPage() {
  // Codes are emailed and checked by this site's /api/auth routes; AUTH_MODE=emd asks the EMD portal instead
  const router = useRouter()
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [wait, setWait] = useState(0)
  const [shake, setShake] = useState(0)

  // Countdown before another code can be requested
  useEffect(() => {
    if (wait <= 0) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  const requestCode = async () => {
    setError(null)
    setBusy(true)
    const failure = EMD_AUTH ? await requestEmdCode(email) : await callAuth('request-otp', { email })
    setBusy(false)
    if (failure) {
      setError(failure)
      return
    }
    setStep('code')
    setCode('')
    setWait(RESEND_SECONDS)
  }

  const verifyCode = async (entered = code) => {
    if (entered.length !== 6 || busy) return
    setBusy(true)
    setError(null)
    const failure = EMD_AUTH ? await verifyEmdCode(email, entered) : await callAuth('verify-otp', { email, code: entered })
    if (failure) {
      setBusy(false)
      setError(failure)
      setCode('')
      setShake((n) => n + 1)
      return
    }
    // A full load so the proxy sees the new session cookie
    window.location.assign(EMD_AUTH ? emdDestination() : '/dashboard')
  }

  const back = () => {
    setStep('email')
    setCode('')
    setError(null)
  }

  return (
    <div className="relative isolate overflow-hidden min-h-[calc(100vh-60px)] bg-white flex items-center justify-center px-4 py-16">
      <img src="/images/background-home.jpg" alt="" className="absolute inset-0 -z-10 w-full h-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-white/75" />

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          Your properties,
          <span className="block text-teal-700">all in one place</span>
        </h2>
        <ul className="space-y-6">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4">
              <span className="p-3 bg-white rounded-xl shadow-sm">
                <Icon className="w-6 h-6 text-teal-700" />
              </span>
              <span>
                <span className="block font-semibold text-gray-900">{title}</span>
                <span className="text-gray-700">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-10">
        {step === 'email' ? (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome Back</h1>
            <p className="text-gray-600 mb-8 text-center">New or returning, sign in with your email and a one-time code. No password needed.</p>

            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault()
                requestCode()
              }}
            >
              <label className="block text-sm font-medium text-gray-700">
                Email Address
                <span className="relative block mt-2">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
                </span>
              </label>
              {error && (
                <p role="alert" className="text-center text-sm text-red-600">
                  {error}
                </p>
              )}
              <button type="submit" disabled={busy} className="w-full bg-teal-700 text-white py-3 rounded-xl font-semibold hover:bg-teal-600 cursor-pointer disabled:opacity-50">
                Continue
              </button>
            </form>
          </>
        ) : (
          <>
            <button type="button" onClick={back} className="flex items-center gap-2 text-sm font-medium text-teal-700 hover:underline cursor-pointer mb-6">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Enter Your Code</h1>
            <p className="text-gray-600 mb-8 text-center break-words">
              We sent a 6-digit code to <strong>{email}</strong>. It expires in 10 minutes.{' '}
              <button type="button" onClick={back} className="text-teal-700 hover:underline cursor-pointer">Change email</button>
            </p>

            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault()
                verifyCode()
              }}
            >
              <OtpInput
                key={shake}
                value={code}
                onChange={(v) => {
                  setCode(v)
                  setError(null)
                }}
                onComplete={verifyCode}
                disabled={busy}
                invalid={!!error}
              />
              <p role="status" className="text-center text-sm text-gray-600">
                {wait > 0 ? (
                  <>Check your inbox (and spam folder). Resend in <span className="tabular-nums font-medium">{wait}s</span></>
                ) : (
                  <>
                    Didn&apos;t get a code?{' '}
                    <button type="button" onClick={requestCode} disabled={busy} className="font-semibold text-teal-700 hover:underline cursor-pointer disabled:opacity-50">
                      Resend code
                    </button>
                  </>
                )}
              </p>
              {error && (
                <p role="alert" className="text-center text-sm text-red-600">
                  {error}
                </p>
              )}
              <button type="submit" disabled={code.length !== 6 || busy} className="w-full bg-teal-700 text-white py-3 rounded-xl font-semibold hover:bg-teal-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                {busy ? 'Verifying…' : 'Verify Code'}
              </button>
            </form>
          </>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">
          Trouble signing in?{' '}
          <Link href="/contact" className="text-teal-700 font-semibold hover:underline">Contact us</Link>
        </p>
      </div>
      </div>
    </div>
  )
}
