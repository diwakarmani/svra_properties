'use client'
import Link from 'next/link'
import { Smile } from 'lucide-react'
import { payments, properties, rentByDay, stats } from './data'
import { useDashboard } from './shell'
import { ProfileRing, ProfileStatus, card, completion, initialsOf } from './ui'

function ProfileCard() {
  const { session, refresh } = useDashboard()
  const { profile, email } = session
  const heading =
    profile.state === 'ready' ? `${completion(profile)}% of your SVRA profile is complete` : profile.state === 'not-created' ? 'Set up your SVRA profile' : 'SVRA profile'
  return (
    <section className={card} aria-labelledby="profile-card">
      <div className="flex items-center gap-4">
        <ProfileRing profile={profile} initials={initialsOf(profile.name, email)} size={64} />
        <div className="min-w-0">
          <h2 id="profile-card" className="text-sm font-semibold text-white">
            {heading}
          </h2>
          <p className="truncate text-xs text-gray-400">{profile.name ?? email}</p>
        </div>
      </div>
      <div className="mt-4">
        <ProfileStatus profile={profile} onRetry={refresh} />
      </div>
    </section>
  )
}

export default function OverviewPage() {
  const { session } = useDashboard()
  const firstName = session.profile.name?.split(' ')[0]
  return (
    <main className="mx-auto grid max-w-6xl gap-4 p-4 md:p-6 xl:grid-cols-3">
      <p className="text-sm text-gray-400 xl:col-span-3">{firstName ? `Welcome back, ${firstName}.` : `Signed in as ${session.email}.`} Here is how your properties are doing. All figures are sample data.</p>

      <section aria-label="Key figures" className={`${card} grid grid-cols-2 gap-y-4 md:grid-cols-4 md:divide-x md:divide-white/10 xl:col-span-3`}>
        {stats.map((s) => (
          <div key={s.label} className="md:px-4 md:first:pl-0">
            <p className="text-xs text-gray-400">{s.label}</p>
            <p className="mt-1 text-2xl font-bold text-white">{s.value}</p>
            <p className={`mt-1 text-xs ${s.good ? 'text-[#4caf7d]' : 'text-[#e8604c]'}`}>
              {s.good ? '▲' : '▼'} {s.change}
            </p>
          </div>
        ))}
      </section>

      <div className="min-w-0 space-y-4 xl:col-span-2">
        <section className={card}>
          <h2 className="text-xs text-gray-400">Rent collected</h2>
          <p className="mt-1 text-2xl font-bold text-white">$301,097</p>
          <p className="mt-1 text-xs text-gray-400">
            <span className="text-[#4caf7d]">▲ +58.31%</span> for the last 7 days
          </p>
          <div className="mt-5 flex gap-3">
            <div className="flex h-44 flex-col justify-between text-[10px] text-gray-500">
              {['$350k', '$300k', '$250k', '$200k', '$150k'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="flex flex-1">
              {rentByDay.map((d) => (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-2" title={`${d.day}: $${d.amount},000`}>
                  <span className="flex h-44 items-end py-1.5">
                    <span className="w-3 rounded-t bg-[#4caf7d] sm:w-4" style={{ height: `${((d.amount - 150) / 200) * 100}%` }} />
                  </span>
                  <span className="whitespace-nowrap text-[10px] text-gray-500">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="text-xs text-gray-400">Popular properties</h2>
            <Link href="/dashboard/listings" className="text-xs text-[#4caf7d] hover:underline">
              See all
            </Link>
          </div>
          <ol className="mt-3 divide-y divide-white/5">
            {properties.map((p, i) => (
              <li key={p.name} className="flex items-center gap-3 py-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white/10 text-xs text-white">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-white">{p.name}</span>
                  <span className="block text-xs text-gray-500">Manager: {p.manager}</span>
                </span>
                <span className="text-xs text-gray-500">{p.rent}</span>
                <span className="text-xs text-[#4caf7d]">{p.status}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="space-y-4">
        <ProfileCard />

        <section className={`${card} text-center`}>
          <h2 className="text-left text-xs text-gray-400">Tenant satisfaction</h2>
          <div className="relative mx-auto mt-4 w-48">
            <svg viewBox="0 0 120 66" role="img" aria-label="Tenant satisfaction 76.7 percent">
              <path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="#3a3b3f" strokeWidth="9" />
              <path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="#4caf7d" strokeWidth="9" pathLength="100" strokeDasharray="76.7 100" />
            </svg>
            <Smile className="absolute left-1/2 top-9 h-6 w-6 -translate-x-1/2 text-[#4caf7d]" />
            <p className="-mt-4 text-2xl font-bold text-white">76.7%</p>
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-gray-500">
            <span>0%</span>
            <span>Based on likes / dislikes</span>
            <span>100%</span>
          </div>
        </section>

        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="text-xs text-gray-400">Last payments</h2>
            <Link href="/dashboard/payments" className="text-xs text-[#4caf7d] hover:underline">
              All payments
            </Link>
          </div>
          <ul className="mt-3 space-y-3">
            {payments.map((p) => (
              <li key={p.tenant} className="flex items-center justify-between gap-3">
                <span>
                  <span className="block text-sm text-white">{p.tenant}</span>
                  <span className="block text-xs text-gray-500">{p.unit}</span>
                </span>
                <span className="text-sm text-[#4caf7d]">{p.amount}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
