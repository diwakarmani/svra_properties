'use client'
import { useState } from 'react'
import { Building2, MapPin } from 'lucide-react'
import { listings } from '../data'
import { card, field } from '../ui'

export default function ListingsPage() {
  const cities = [...new Set(listings.map((l) => l.city))].sort()
  const [city, setCity] = useState('All')
  const shown = listings.filter((l) => city === 'All' || l.city === city)
  const units = listings.reduce((sum, l) => sum + l.units, 0)
  const occupied = listings.reduce((sum, l) => sum + l.occupied, 0)

  return (
    <main className="mx-auto max-w-6xl space-y-4 p-4 md:p-6">
      <section aria-label="Portfolio" className={`${card} grid grid-cols-3 gap-4`}>
        <div>
          <p className="text-xs text-gray-400">Properties</p>
          <p className="mt-1 text-2xl font-bold text-white">{listings.length}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Units</p>
          <p className="mt-1 text-2xl font-bold text-white">{units}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Occupancy</p>
          <p className="mt-1 text-2xl font-bold text-white">{((occupied / units) * 100).toFixed(1)}%</p>
        </div>
      </section>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-white">Your properties ({shown.length})</h2>
        <label>
          <span className="sr-only">Filter by city</span>
          <select className={field} value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="All">All cities</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((l) => {
          const rate = Math.round((l.occupied / l.units) * 100)
          return (
            <li key={l.name} className={card}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#4caf7d]">
                  <Building2 className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-white">{l.name}</h3>
                  <p className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin className="h-3 w-3" /> {l.city}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-xs text-gray-400">
                <span>
                  {l.occupied} of {l.units} units let
                </span>
                <span className="text-white">{rate}%</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-[#3a3b3f]">
                <div className="h-1.5 rounded-full bg-[#4caf7d]" style={{ width: `${rate}%` }} />
              </div>
              <p className="mt-3 text-xs text-gray-400">Rent {l.rent}</p>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
