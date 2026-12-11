import { Building2, ClipboardList, Home, TrendingUp, Check } from 'lucide-react'

const roles = [
  { icon: Home, title: 'Owners', points: ['See how each property performs', 'Track expenses in one place', 'Keep documents safe and handy'] },
  { icon: ClipboardList, title: 'Managers', points: ['Manage rental agreements', 'Follow maintenance requests', 'Record and categorize expenses'] },
  { icon: Building2, title: 'Tenants', points: ['View your rental agreement', 'Submit service requests', 'Check repair status'] },
  { icon: TrendingUp, title: 'Investors', points: ['Review performance reports', 'See cash flow projections', 'Compare your portfolio'] },
]

export default function Roles() {
  return (
    <section id="roles" className="py-16 md:py-24 bg-teal-950">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-4">
          One Platform, Four Views
        </h2>
        <p className="text-lg text-teal-100 text-center max-w-2xl mx-auto mb-12">
          Everyone sees what matters to them
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map(({ icon: Icon, title, points }) => (
            <div key={title} className="rounded-2xl bg-white p-6">
              <span className="inline-block rounded-xl bg-teal-50 p-3 mb-4">
                <Icon className="w-6 h-6 text-teal-700" />
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
              <ul className="space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex gap-2 text-gray-600">
                    <Check className="w-5 h-5 shrink-0 text-teal-700" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
