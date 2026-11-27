import { Check, MapPin, Users } from 'lucide-react'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import Reveal from '../ui/Reveal.jsx'
import { useRepresentative } from '../../context/RepresentativeContext.jsx'
import { representatives, repLocationLabel, whatsappLabel, whatsappLink } from '../../data/site.js'

export function RepresentativeSelector({ className = '' }) {
  const { selectedId, selectRep } = useRepresentative()

  return (
    <div className={className}>
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-200">
        Choose your location
      </p>
      <div
        role="group"
        aria-label="Choose your SmartTech representative by location"
        className="mt-3 grid grid-cols-2 gap-2.5"
      >
        {representatives.map((rep) => {
          const active = rep.id === selectedId
          return (
            <button
              key={rep.id}
              type="button"
              onClick={() => selectRep(rep.id)}
              aria-pressed={active}
              aria-label={`${repLocationLabel(rep)}: ${rep.name}`}
              className={`group relative rounded-2xl border p-3.5 text-left transition sm:p-4 ${
                active
                  ? 'border-brand-300/60 bg-brand-400/15 shadow-[0_0_34px_-14px_rgba(139,92,246,0.9)]'
                  : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]'
              }`}
            >
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                  <MapPin
                    className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-brand-200' : 'text-brand-300'}`}
                    aria-hidden="true"
                  />
                  {rep.town}
                </span>
              </span>
              <span className="mt-2 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{rep.name}</span>
                <Check
                  className={`h-4 w-4 shrink-0 text-brand-200 transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </span>
              <span className="mt-0.5 block text-xs font-medium text-white/45">
                Local contact
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-white/50">
        Your choice sets the local contact shown across the site. Every WhatsApp button opens a
        chat with SmartTech.
      </p>
    </div>
  )
}

export function SelectedContact({ className = '' }) {
  const { rep } = useRepresentative()

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/85 via-[#2A0F55]/85 to-[#120522]/90 p-6 text-white shadow-[0_30px_80px_-30px_rgba(76,29,149,0.9)] backdrop-blur-sm ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 60% at 85% 0%, rgba(232,121,249,0.18) 0%, transparent 65%)',
        }}
      />
      <div className="relative">
        <span className="eyebrow-dark text-[0.62rem]">Your representative</span>
        <p className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-brand-200">
          {repLocationLabel(rep)}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-white">
          {rep.name}
        </h3>

        <div className="mt-5 flex flex-col gap-2">
          <Button
            href={whatsappLink()}
            variant="whatsapp"
            className="w-full"
            aria-label={whatsappLabel}
          >
            <WhatsAppIcon className="h-4 w-4" />
            {whatsappLabel}
          </Button>
        </div>

        <p className="mt-3 text-[0.7rem] leading-relaxed text-white/50">
          Opens WhatsApp with a message addressed to SmartTech Digital Centre.
        </p>
      </div>
    </div>
  )
}

export default function RepresentativeSection({
  eyebrow = 'Your local contact',
  title = 'Talk to your nearest representative.',
  description = 'SmartTech Digital Centre has offices in Chibombo and Lusaka, with representatives in Kabwe and Ndola. Choose your location to see your local contact. Every WhatsApp button opens a chat with SmartTech.',
}) {
  return (
    <section className="section band">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
              {description}
            </p>
            <RepresentativeSelector className="mt-7" />
          </Reveal>

          <Reveal delay={0.1}>
            <SelectedContact />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
