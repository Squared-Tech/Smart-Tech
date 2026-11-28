import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { serviceCategories, serviceShortTitle } from '../../data/services.js'

export default function ServicesHeroIndex() {
  return (
    <div className="glass-panel relative p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
          Service index
        </p>
        <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/50">
          {String(serviceCategories.length).padStart(2, '0')} categories
        </span>
      </div>

      <ul className="mt-3 grid gap-1 sm:grid-cols-2">
        {serviceCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <li key={category.id}>
              <Link
                to={`/services#${category.id}`}
                className="group flex items-center gap-2 rounded-xl border border-transparent px-2 py-2 transition hover:border-white/10 hover:bg-white/[0.05]"
              >
                <span className="w-4 shrink-0 text-[0.58rem] font-bold tabular-nums text-white/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <span className="truncate text-[0.72rem] font-semibold text-white/70 transition group-hover:text-white">
                  {serviceShortTitle(category)}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
        <p className="text-[0.68rem] text-white/45">Not sure which category fits?</p>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center gap-1 text-[0.68rem] font-bold text-brand-200 transition hover:text-white"
        >
          Ask us
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}