import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="px-6 py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto rounded-3xl bg-teal-700 px-6 py-14 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Simplify Your Property Management?
        </h2>
        <p className="text-lg text-teal-50 mb-8 max-w-2xl mx-auto">
          Tell us about your properties and we will show you how SVRA Properties can help.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-teal-800 hover:bg-teal-50 transition-colors"
        >
          Request a Demo
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  )
}
