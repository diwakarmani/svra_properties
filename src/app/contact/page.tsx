import type { Metadata } from 'next'
import { Clock, Mail, MapPin } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import FAQ from '@/components/FAQ'

export const metadata: Metadata = {
  title: 'Contact Us – SVRA Properties',
  description: 'Get in touch with SVRA Properties. We respond within one business day.',
}

const details = [
  { icon: Mail, label: 'Email', value: 'info@svraproperties.com' },
  { icon: MapPin, label: 'Location', value: 'Charlotte, NC' },
  { icon: Clock, label: 'Response time', value: 'Within one business day' },
]

const steps = [
  'You send the form and get a ticket number',
  'Our team reviews your enquiry',
  'We reply by email within one business day',
]

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-white px-6 py-14">
        <img src="/images/background-home.jpg" alt="" className="absolute inset-0 -z-10 w-full h-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-white/85" />

        <div className="max-w-6xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-12 items-start">
          <div className="lg:pt-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get in Touch with
              <span className="block text-teal-700">SVRA Properties</span>
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Tell us about your properties and we&apos;ll get back to you.
            </p>
            <ul className="space-y-5">
              {details.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="p-3 bg-white rounded-xl shadow-sm">
                    <Icon className="w-5 h-5 text-teal-700" />
                  </span>
                  <span>
                    <span className="block text-sm text-gray-500">{label}</span>
                    <span className="font-semibold text-gray-900">{value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl bg-teal-950 p-6 text-white">
              <h2 className="text-xl font-bold mb-5">What happens next</h2>
              <ol className="space-y-4">
                {steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white font-bold text-teal-800">
                      {i + 1}
                    </span>
                    <span className="text-teal-50">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <FAQ />
      <Footer />
    </>
  )
}
