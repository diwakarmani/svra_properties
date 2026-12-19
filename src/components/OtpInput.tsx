'use client'
import { useRef } from 'react'

const LENGTH = 6

/** Six large boxes: auto-advance, backspace, arrow keys, paste, and one-time-code autofill. */
export default function OtpInput({ value, onChange, onComplete, disabled, invalid }: {
  value: string
  onChange: (v: string) => void
  onComplete?: (v: string) => void
  disabled?: boolean
  invalid?: boolean
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length: LENGTH }, (_, i) => value[i] ?? '')

  const commit = (next: string, focus: number) => {
    onChange(next)
    refs.current[Math.min(focus, LENGTH - 1)]?.focus()
    if (next.length === LENGTH) onComplete?.(next)
  }

  return (
    <div role="group" aria-label="6-digit sign-in code" className={`flex justify-center gap-2 sm:gap-3 ${invalid ? 'otp-shake' : ''}`}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={LENGTH}
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1} of ${LENGTH}`}
          autoFocus={i === 0}
          disabled={disabled}
          value={d}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const typed = e.target.value.replace(/\D/g, '')
            if (!typed) return commit(value.slice(0, i) + value.slice(i + 1), i)
            // Several digits at once means paste or autofill: spread them from this box
            const next = (value.slice(0, i) + typed).slice(0, LENGTH) + (typed.length === 1 ? value.slice(i + 1) : '')
            commit(next.slice(0, LENGTH), i + typed.length)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !d && i > 0) {
              e.preventDefault()
              commit(value.slice(0, i - 1) + value.slice(i), i - 1)
            } else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
            else if (e.key === 'ArrowRight' && i < LENGTH - 1) refs.current[i + 1]?.focus()
          }}
          className={`h-14 w-11 sm:h-16 sm:w-13 rounded-xl border-2 bg-white text-center text-3xl font-bold tabular-nums text-gray-900 outline-none transition focus:border-teal-700 focus:ring-4 focus:ring-teal-700/15 disabled:opacity-50 ${invalid ? 'border-red-400' : d ? 'border-teal-600' : 'border-gray-300'}`}
        />
      ))}
    </div>
  )
}
