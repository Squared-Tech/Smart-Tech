import { ArrowRight, Check } from 'lucide-react'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { whatsappLabel, whatsappLink } from '../../data/site.js'

export default function CategoryCard({ category }) {
  const Icon = category.icon

  return (
    <article
      id={category.id}
      className="glass-card flex h-full flex-col p-7 sm:p-9"
    >
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">{category.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{category.blurb}</p>
        </div>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {category.items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-white/70">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {category.note && (
        <p className="mt-6 rounded-2xl border border-amber-300/25 bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-100/90">
          {category.note}
        </p>
      )}

      <p className="mt-6 text-[0.7rem] leading-relaxed text-white/45">
        WhatsApp enquiries are answered by our team.
      </p>

      <div className="mt-auto flex flex-wrap gap-3 pt-4">
        <Button
          to={`/contact?service=${encodeURIComponent(category.title)}#contact-form`}
          className="px-5 py-2.5"
        >
          Request this service
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          href={whatsappLink(`I would like to ask about ${category.title.toLowerCase()}.`)}
          variant="secondary"
          className="px-5 py-2.5"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          {whatsappLabel}
        </Button>
      </div>
    </article>
  )
}
