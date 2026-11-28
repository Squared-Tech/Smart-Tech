import { ArrowRight, MapPin } from 'lucide-react'
import Bubbles from '../ui/Bubbles.jsx'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { whatsappLabel, whatsappLink } from '../../data/site.js'

export default function CtaSection({
  title = 'Ready to work smarter?',
  description = 'Tell us what you need and we will guide you through the options, the scope, and the next steps.',
}) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/80 via-[#2A0F55]/85 to-[#120522]/90 px-6 py-14 text-center text-white shadow-soft backdrop-blur-sm sm:px-12 sm:py-16">
          <Bubbles variant="dark" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 80% at 50% 0%, rgba(196,181,253,0.16) 0%, transparent 65%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">{description}</p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Representatives serving Chibombo, Kabwe, Lusaka, and Ndola
            </p>
            <p className="mt-2 text-sm text-white/60">
              Enquiries are answered on WhatsApp by our team.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/contact">
                Get a Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={whatsappLink()} variant="secondary">
                <WhatsAppIcon className="h-4 w-4" />
                {whatsappLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
