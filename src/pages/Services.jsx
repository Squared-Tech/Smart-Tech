import { ArrowRight, Check, Clock, FileText, Globe2, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import CategoryCard from '../components/cards/CategoryCard.jsx'
import CoverageSection from '../components/sections/CoverageSection.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import RepresentativeSection from '../components/sections/RepresentativeSection.jsx'
import ServicesHeroIndex from '../components/hero/ServicesHeroIndex.jsx'
import { serviceCategories } from '../data/services.js'
import { govDisclaimer } from '../data/site.js'

const deliveryPoints = [
  {
    title: 'Start with a clear quotation',
    text: 'Tell us the service, the scope, and where you are based. You receive a quotation before work begins.',
    icon: FileText,
  },
  {
    title: 'Remote or by arrangement',
    text: 'Many services are handled through WhatsApp and email. Physical services are arranged through your representative.',
    icon: Globe2,
  },
  {
    title: 'Confidential by default',
    text: 'Documents and data are treated with care, and access is limited to the work you have asked for.',
    icon: ShieldCheck,
  },
]

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Explore SmartTech Digital Centre services: web and software development, data and AI, Microsoft Office documents, business and online support, writing, design, CVs, and printing."
      />

      <PageHero
        eyebrow="Our services"
        title="Every digital service your business needs, in one place."
        description="Eight service categories covering technology, data, documents, design, and business support. Choose a category to see what is included, or send us a message and we will guide you."
        aside={<ServicesHeroIndex />}
      >
        <div className="flex flex-wrap gap-2 lg:hidden">
          {serviceCategories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                to={`/services#${category.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white/70 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {category.title.replace('Microsoft Office and document services', 'Office and documents')}
              </Link>
            )
          })}
        </div>
        <div className="hidden flex-wrap items-center gap-3 lg:flex">
          <Button to="/contact#contact-form">
            Request a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="#service-catalogue" variant="secondary">
            Browse the catalogue
          </Button>
        </div>
      </PageHero>

      <section className="band">
        <div className="container-x grid gap-6 py-10 sm:grid-cols-3">
          {deliveryPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <Reveal key={point.title} delay={index * 0.06} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-white">{point.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{point.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <RepresentativeSection
        eyebrow="Your service contact"
        title="See the representative for your location."
        description="SmartTech Digital Centre has representatives serving Chibombo, Kabwe, Lusaka, and Ndola. Your representative appears on every page, and every WhatsApp link opens a chat with SmartTech."
      />

      <section id="service-catalogue" className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Service catalogue"
            title="Choose the service that fits your goal."
            description="Each category below lists the specific services available. If your requirement is not listed, ask us and we will tell you honestly whether we can help."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {serviceCategories.map((category, index) => (
              <Reveal key={category.id} delay={(index % 2) * 0.07}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 overflow-hidden rounded-[2rem] border border-amber-300/25 bg-amber-400/10 p-6 backdrop-blur-sm sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-amber-300/20 bg-amber-400/15 text-amber-200">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-amber-100">
                  Important notice about online applications
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-amber-100/80">
                  {govDisclaimer} This applies to PACRA, TPIN, ZEMA, ECZ, and any other official or
                  third-party platform.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Good to know"
              title="Clear expectations from the start."
              description="A few details that make working together straightforward, wherever you are in Zambia."
            />
            <ul className="mt-6 space-y-3">
              {[
                'Quotations are prepared per project, based on the work required.',
                'Project timelines are agreed in writing before work begins.',
                'Printing and other physical services are arranged through your representative.',
                'Delivery or collection is confirmed individually.',
                'Documents and data are handled with confidentiality.',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-white/65">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-panel relative overflow-hidden p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug text-white">
                Not sure where your request fits?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Send a short description of what you need. If it spans more than one category, we
                will combine it into one quotation and one plan.
              </p>
              <div className="glass-deep mt-6 px-5 py-4 text-sm text-white/65">
                <p className="font-semibold text-white">Representatives</p>
                <p className="mt-1">Chibombo, Kabwe, Lusaka, and Ndola</p>
                <p className="mt-1 text-xs text-white/45">
                  Printing and physical services are arranged individually.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/contact#contact-form">
                  Request a quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/promotions" variant="secondary">
                  View promotions
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div id="coverage">
        <CoverageSection detailed />
      </div>

      <CtaSection
        title="Tell us what you need."
        description="One message is enough to start. We will help you choose the right service and confirm the next steps."
      />
    </>
  )
}
