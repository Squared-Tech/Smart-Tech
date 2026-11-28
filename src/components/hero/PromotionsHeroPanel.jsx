import { Check, FileText, Settings2, Wallet } from 'lucide-react'
import { promotions } from '../../data/promotions.js'

const points = [
  {
    title: 'Scope agreed in writing',
    text: 'You know exactly what each package includes before work begins.',
    icon: FileText,
  },
  {
    title: 'One clear quotation',
    text: 'The price reflects the work required, with no hidden additions.',
    icon: Wallet,
  },
  {
    title: 'Packages that flex',
    text: 'Any offer can be adjusted around your actual requirements.',
    icon: Settings2,
  },
]

export default function PromotionsHeroPanel() {
  return (
    <div className="glass-panel relative p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
          Before you choose
        </p>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/50">
          {String(promotions.length).padStart(2, '0')} packages
        </span>
      </div>

      <ul className="mt-4 space-y-2.5">
        {points.map((point) => {
          const Icon = point.icon
          return (
            <li
              key={point.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-200">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-xs font-bold text-white">{point.title}</p>
                <Check className="ml-auto h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
              </div>
              <p className="mt-2 pl-10 text-[0.7rem] leading-relaxed text-white/50">{point.text}</p>
            </li>
          )
        })}
      </ul>

      <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.68rem] leading-relaxed text-white/45">
        If your request covers more than one package, we combine it into a single plan and
        quotation.
      </p>
    </div>
  )
}