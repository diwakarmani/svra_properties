import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Who is SVRA Properties for?', a: 'Property owners, property managers, tenants and investors. Each role gets access suited to what they need to do.' },
  { q: 'What can I manage on the platform?', a: 'Rental agreements, expenses, maintenance and service requests, property documents and performance reports.' },
  { q: 'How do I sign in?', a: 'Enter your email on the Sign In page, then the one-time code. New and returning users sign in the same way, with no password.' },
  { q: 'How quickly will I hear back?', a: 'We respond within one business day. You also get a ticket number so you can refer to your request.' },
  { q: 'Where are you located?', a: 'We are based in Charlotte, NC.' },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-gray-900">
                {q}
                <ChevronDown className="w-5 h-5 shrink-0 text-teal-700 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
