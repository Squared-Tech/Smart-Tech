import { ArrowRight, Globe2, MapPin } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import ZambiaMap from '../visuals/ZambiaMap.jsx'
import { whatsappLabel, whatsappLink } from '../../data/site.js'

const towns = [
  { name: 'Chibombo' },
  { name: 'Kabwe' },
  { name: 'Lusaka' },
  { name: 'Ndola' },
  { name: 'All of Zambia' },
]

export default function CoverageSection({ detailed = false }) {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.005)), radial-gradient(55% 55% at 82% 18%, rgba(139,92,246,0.22) 0%, transparent 70%), radial-gradient(45% 45% at 8% 82%, rgba(192,38,211,0.12) 0%, transparent 72%)',
        }}
      />

      <div className="container-x relative z-10 grid items-center gap-14 py-20 lg:grid-cols-[1fr_1.05fr] lg:py-28">
        <Reveal>
          <span className="eyebrow-dark">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            Nationwide coverage
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.85rem]">
            Professional Digital Services Across Zambia
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Wherever you are in Zambia, SmartTech Digital Centre is ready to help. We provide
            reliable digital services, software solutions, business support, and professional
            document services to individuals, businesses, institutions, and organizations
            nationwide.
          </p>

          <p className="mt-5 max-w-xl border-l-2 border-brand-300/60 pl-5 text-sm font-medium leading-relaxed text-brand-100/90">
            From Chibombo to Kabwe, Lusaka, Ndola, and every part of Zambia, SmartTech brings
            professional digital solutions closer to you.
          </p>

          {detailed && (
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/60">
              <p>
                Many SmartTech services can be delivered remotely. Share your documents,
                requirements, and feedback through WhatsApp, email, or another online channel, and
                work can be completed without travelling.
              </p>
              <p>
                Printing, photocopying, scanning, and other physical services are arranged through
                your representative. Where delivery or collection is needed, arrangements are
                confirmed individually before work begins.
              </p>
              <p>
                Four SmartTech representatives serve Chibombo, Kabwe, Lusaka, and Ndola. Most
                services can be completed remotely. Tell us your location and we will point you to
                the right representative.
              </p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-2">
            {towns.map((town) => (
              <span
                key={town.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white/75 backdrop-blur-md"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {town.name}
              </span>
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-white/50">
            Representatives serving Chibombo, Kabwe, Lusaka, and Ndola. WhatsApp enquiries are
            answered by our team.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">
              Get Digital Services Anywhere in Zambia
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={whatsappLink()} variant="secondary">
              <WhatsAppIcon className="h-4 w-4" />
              {whatsappLabel}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <div className="overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/[0.05] p-3 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-4">
              <ZambiaMap tone="dark" className="h-auto w-full" />
            </div>

            <div className="glass-panel relative z-10 mx-auto -mt-6 w-[94%] px-5 py-4 text-white">
              <p className="font-display text-sm font-extrabold text-white sm:text-base">
                One Digital Services Partner. Nationwide Coverage.
              </p>
              <p className="mt-1 text-xs text-white/55">
                Representatives serving Chibombo, Kabwe, Lusaka, and Ndola. Remote support available
                across Zambia.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-[0.7rem] font-semibold text-white/55">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-300 bg-white" />
                Representative location
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-6 rounded-full bg-brand-300/70" />
                Service reach
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white/70" />
                Remote-friendly
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
