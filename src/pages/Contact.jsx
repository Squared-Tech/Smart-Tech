import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, FileText, Globe2, Mail, MapPin, Search, ShieldCheck } from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Bubbles from '../components/ui/Bubbles.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import ContactHeroPanel from '../components/hero/ContactHeroPanel.jsx'
import ProjectSpotlight from '../components/contact/ProjectSpotlight.jsx'
import QuoteForm from '../components/quote/QuoteForm.jsx'
import { servicesFromQuery } from '../data/quoteServices.js'
import { site, whatsappLabel, whatsappLink } from '../data/site.js'

export default function Contact() {
  const [searchParams] = useSearchParams()

  return (
    <>
      <PageMeta
        title="Request a Quote"
        description="Request a free quotation from SmartTech Digital Centre for websites, software, data services, documents, printing, and business support. Representatives serve Chibombo, Kabwe, Lusaka, and Ndola, and clients across Zambia."
      />

      <PageHero
        eyebrow="Contact and quotes"
        title="Request a quotation."
        description="Tell us what you need and we will prepare a clear quotation, usually within one business day. We work with clients in Chibombo, Kabwe, Lusaka, Ndola, and across Zambia, with many services available remotely."
        aside={<ContactHeroPanel />}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#contact-form">
            <FileText className="h-4 w-4" aria-hidden="true" />
            Request a quote
          </Button>
          <Button href={whatsappLink()} variant="whatsapp">
            <WhatsAppIcon className="h-4 w-4" />
            {whatsappLabel}
          </Button>
        </div>
        <p className="mt-4 text-sm text-white/60">Talk to a Representative</p>
      </PageHero>

      <section id="contact-form" className="section scroll-mt-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <Reveal>
            <QuoteForm initialServices={servicesFromQuery(searchParams.get('service'))} />
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/85 via-[#2A0F55]/85 to-[#120522]/90 p-7 text-white shadow-[0_30px_80px_-30px_rgba(76,29,149,0.9)] backdrop-blur-sm">
              <Bubbles variant="dark" />
              <div className="relative z-10">
                <h2 className="font-display text-xl font-extrabold">Talk to us directly</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  WhatsApp reaches our team fastest, wherever you are in Zambia.
                </p>

                <p className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                  Talk to a Representative
                </p>

                <div className="mt-2 flex flex-col gap-2.5">
                  <Button href={whatsappLink()} variant="whatsapp" className="justify-start">
                    <WhatsAppIcon className="h-4 w-4" />
                    {whatsappLabel}
                  </Button>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <a href={site.emailHref} className="flex items-start gap-3 text-white/70 transition hover:text-white">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                    <span className="break-all">{site.email}</span>
                  </a>
                  <div className="flex items-start gap-3 text-white/70">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                    <span>
                      Representatives serving four locations
                      <span className="mt-1 block text-white/50">
                        Chibombo, Kabwe, Lusaka, and Ndola
                      </span>
                    </span>
                  </div>
                </div>

                <Link
                  to="/find-quote"
                  className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white/75 transition hover:border-white/30 hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-brand-200" aria-hidden="true" />
                    Already have a reference code?
                  </span>
                  <span className="flex items-center gap-1 whitespace-nowrap text-xs font-bold text-brand-200">
                    Find my quote
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>

                <p className="mt-5 rounded-2xl bg-white/5 px-4 py-3 text-xs leading-relaxed text-white/50">
                  Printing, photocopying, and other physical services are arranged through your
                  representative. Message ahead to confirm availability and collection.
                </p>
              </div>
            </div>

            <div className="hidden lg:block">
              <ProjectSpotlight />
            </div>

            <div className="glass-panel p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-brand-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-white">
                Anywhere in Zambia? No problem.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                We serve clients throughout Zambia, with many services available remotely.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Chibombo', 'Kabwe', 'Lusaka', 'Ndola', 'All of Zambia'].map((town) => (
                  <span
                    key={town}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/70 backdrop-blur-md"
                  >
                    <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                    {town}
                  </span>
                ))}
              </div>
              <a
                href="#quote-name"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-200 hover:underline"
              >
                Start an enquiry above
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="glass-panel p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-200" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-white">About online applications</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                    SmartTech assists with preparing and submitting applications. We are not a
                    government agency and cannot issue official documents or guarantee approvals.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}