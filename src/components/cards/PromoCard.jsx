import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { whatsappLabel, whatsappLink } from '../../data/site.js'

export default function PromoCard({ promo }) {
  return (
    <article className="glass-card flex h-full flex-col p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand-200">
          {promo.tag}
        </span>
        {promo.featured && (
          <span className="rounded-full border border-white/20 bg-gradient-to-r from-brand-500 to-brand-700 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">
            Featured
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-bold leading-snug text-white">{promo.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/60">{promo.description}</p>

      <ul className="mt-5 space-y-2">
        {promo.includes.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-white/70">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <dl className="glass-deep mt-6 grid grid-cols-2 gap-3 p-4">
        <div>
          <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/45">
            Price
          </dt>
          <dd className="mt-1 text-sm font-semibold text-white">{promo.price}</dd>
        </div>
        <div>
          <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/45">
            Validity
          </dt>
          <dd className="mt-1 text-sm font-semibold text-white">{promo.validity}</dd>
        </div>
      </dl>

      {promo.note && <p className="mt-3 text-xs text-white/45">{promo.note}</p>}

      <p className="mt-6 text-[0.7rem] leading-relaxed text-white/45">
        Enquiries are answered on WhatsApp by our team.
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-4">
        <Button href={whatsappLink(promo.message)} variant="whatsapp" className="w-full">
          <WhatsAppIcon className="h-4 w-4" />
          {whatsappLabel}
        </Button>
        <Link
          to="/contact"
          className="text-center text-xs font-semibold text-white/50 transition hover:text-brand-200"
        >
          Or request by form
        </Link>
      </div>
    </article>
  )
}
