import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'

export default function ServiceCard({ category, index = 0 }) {
  const Icon = category.icon

  return (
    <Link
      to={`/services#${category.id}`}
      className="glass-card group flex h-full flex-col p-7 hover:-translate-y-1.5"
      aria-label={`${category.title}, view service details`}
    >
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 group-hover:border-white/20 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-brand-700 group-hover:text-white">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-white/25 transition group-hover:text-brand-200" aria-hidden="true" />
      </div>

      <h3 className="mt-6 text-lg font-bold leading-snug text-white">{category.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{category.blurb}</p>

      <ul className="mt-5 space-y-2.5">
        {category.items.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-white/70">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-brand-200">
        View service
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  )
}
