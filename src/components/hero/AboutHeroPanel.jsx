import { Briefcase, Code2, FileText, MapPin } from 'lucide-react'
import { serviceCategories } from '../../data/services.js'
import { representatives } from '../../data/site.js'
import { team } from '../../data/team.js'

const pillars = [
  {
    title: 'ICT solutions',
    text: 'Websites, software, and data systems',
    icon: Code2,
  },
  {
    title: 'Document services',
    text: 'Office files, writing, and design',
    icon: FileText,
  },
  {
    title: 'Business support',
    text: 'Registrations, email, and printing',
    icon: Briefcase,
  },
]

export default function AboutHeroPanel() {
  const stats = [
    { value: String(serviceCategories.length).padStart(2, '0'), label: 'Service categories' },
    { value: String(team.length).padStart(2, '0'), label: 'In-house specialists' },
    { value: String(representatives.length).padStart(2, '0'), label: 'Representatives' },
  ]

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.8rem] bg-brand/10 blur-2xl"
      />

      <div className="glass-panel relative overflow-hidden p-5 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/25 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-brand-500 to-brand-700 font-display text-xl font-extrabold text-white shadow-lg shadow-[#7C3AED]/30">
              S
            </span>
            <div>
              <p className="text-sm font-bold text-white">SmartTech Digital Centre</p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white/45">
                <MapPin className="h-3 w-3 text-brand-300" aria-hidden="true" />
                Four representative locations
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2.5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <li
                  key={pillar.title}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-200">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">{pillar.title}</p>
                    <p className="mt-0.5 truncate text-[0.68rem] text-white/55">{pillar.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold leading-none text-brand-100">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[0.58rem] font-bold uppercase leading-tight tracking-[0.08em] text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[0.66rem] leading-relaxed text-white/40">
            Individuals, businesses, institutions, and organizations, served in person or remotely.
          </p>
        </div>
      </div>
    </div>
  )
}