import { ArrowRight, Mail, MapPin } from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import { useRepresentative } from '../context/RepresentativeContext.jsx'
import { repLocationLabel, site, whatsappLabel, whatsappLink } from '../data/site.js'

export default function NotFound() {
  const { rep } = useRepresentative()

  return (
    <>
      <PageMeta
        title="Page not found"
        description="The page you were looking for could not be found. Return to SmartTech Digital Centre."
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="container-x relative z-10 py-32 text-center">
          <Reveal className="mx-auto max-w-xl">
            <p className="font-display text-7xl font-extrabold text-brand-300/25">404</p>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
              This page wandered off.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              The page you are looking for may have moved or no longer exists. Head back home, or
              send us a message and we will help you find what you need.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/">
                Back to home
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={whatsappLink()} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                {whatsappLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-3">
          <div className="glass-card p-6">
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            <h2 className="mt-4 text-sm font-bold text-white">Chat on WhatsApp</h2>
            <p className="mt-1 text-sm text-white/60">
              {rep.name}, {repLocationLabel(rep)}
            </p>
            <a href={whatsappLink()} className="mt-1 block text-sm text-white/60 hover:text-brand-200">
              {whatsappLabel}
            </a>
          </div>
          <div className="glass-card p-6">
            <Mail className="h-5 w-5 text-brand-200" aria-hidden="true" />
            <h2 className="mt-4 text-sm font-bold text-white">Email us</h2>
            <a href={site.emailHref} className="mt-1 block break-all text-sm text-white/60 hover:text-brand-200">
              {site.email}
            </a>
          </div>
          <div className="glass-card p-6">
            <MapPin className="h-5 w-5 text-brand-200" aria-hidden="true" />
            <h2 className="mt-4 text-sm font-bold text-white">Find us</h2>
            <p className="mt-1 text-sm text-white/60">Offices: Chibombo and Lusaka</p>
            <p className="mt-1 text-xs text-white/45">{site.location}</p>
          </div>
        </div>
      </section>
    </>
  )
}
