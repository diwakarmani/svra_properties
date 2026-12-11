import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'

const links = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Sign In', href: '/signin' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-14 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          <div>
            <h2 className="text-2xl font-bold mb-3">SVRA Properties</h2>
            <p className="text-gray-400 max-w-md mb-5">
              Simplifying property expense management for property owners, managers, tenants, and investors.
            </p>
            <div className="space-y-3 text-gray-400">
              <a href="mailto:info@svraproperties.com" className="flex items-center gap-3 hover:text-white">
                <Mail className="w-5 h-5" /> info@svraproperties.com
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="w-5 h-5" /> Charlotte, NC
              </p>
            </div>
          </div>
          <ul className="flex flex-wrap md:items-start gap-x-8 gap-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-gray-400 hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} SVRA Properties. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
