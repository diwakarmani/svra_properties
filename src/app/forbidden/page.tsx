import Link from 'next/link'

export const metadata = { title: 'Access restricted – SVRA Properties', robots: { index: false } }

export default function Forbidden() {
  return (
    <div className="min-h-[calc(100vh-60px)] flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Access restricted</h1>
        <p className="text-gray-600 mb-6">Your account is signed in, but its role does not include the property dashboard. Contact us if you think this is a mistake.</p>
        <Link href="/contact" className="inline-block bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-600">Contact us</Link>
      </div>
    </div>
  )
}
