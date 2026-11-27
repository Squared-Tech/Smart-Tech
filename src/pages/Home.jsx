import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Clock,
  Code2,
  FileText,
  Globe2,
  HeartHandshake,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import Bubbles from '../components/ui/Bubbles.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import ServiceCard from '../components/cards/ServiceCard.jsx'
import ProjectCard from '../components/cards/ProjectCard.jsx'
import CoverageSection from '../components/sections/CoverageSection.jsx'
import RepresentativeSection from '../components/sections/RepresentativeSection.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import { useRepresentative } from '../context/RepresentativeContext.jsx'
import { featuredServices } from '../data/services.js'
import { projects } from '../data/projects.js'
import { promotions } from '../data/promotions.js'
import { links, whatsappLink } from '../data/site.js'

const heroServices = [
  { label: 'Websites and software', icon: Code2 },
  { label: 'Data and AI services', icon: BrainCircuit },
  { label: 'Professional documents', icon: FileText },
  { label: 'Business support', icon: Briefcase },
]

const introFeatures = [
  {
    title: 'Four locations',
    text: 'Offices in Chibombo and Lusaka, with representatives in Kabwe and Ndola ready to help.',
    icon: MapPin,
  },
  {
    title: 'Nationwide by design',
    text: 'Remote services for clients in Kabwe, Lusaka, Ndola, and every other part of Zambia.',
    icon: Globe2,
  },
  {
    title: 'One partner, many services',
    text: 'Websites, software, data, documents, registrations, and design under one trusted roof.',
    icon: Layers,
  },
  {
    title: 'Clear, honest service',
    text: 'Plain-language guidance, straightforward quotations, and work you can rely on.',
    icon: ShieldCheck,
  },
]

const values = [
  {
    title: 'Quality first',
    text: 'Clear standards, careful work, and digital products and documents you can rely on.',
    icon: ShieldCheck,
  },
  {
    title: 'Reliable delivery',
    text: 'Agreed scopes, honest timelines, and communication you can follow at every stage.',
    icon: Clock,
  },
  {
    title: 'Affordable service',
    text: 'Quotations based on the actual work required, with no hidden charges.',
    icon: Wallet,
  },
  {
    title: 'Customer satisfaction',
    text: 'We listen first, explain options clearly, and stay available after delivery.',
    icon: HeartHandshake,
  },
]

export default function Home() {
  const { rep } = useRepresentative()
  const featuredProjects = projects.filter((project) => project.featured)
  const featuredPromos = promotions.filter((promo) => promo.featured || promo.id === 'cv-package').slice(0, 2)

  return (
    <>
      <PageMeta
        title="Smart Digital Solutions and Digital Services in Zambia"
        description="SmartTech Digital Centre provides websites, software, data services, professional documents, business support, and graphic design. Offices in Chibombo and Lusaka, serving Kabwe, Ndola, and all of Zambia."
      />

      <section className="relative overflow-hidden">
        <div className="container-x relative z-10 grid gap-14 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-40">
          <Reveal>
            <span className="eyebrow">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Offices in Chibombo and Lusaka, serving all of Zambia
            </span>

            <h1 className="mt-6 font-display text-[2.7rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.05rem]">
              Smart Digital Solutions.
              <br />
              <span className="text-gradient">Real Business Growth.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              From websites and software development to digital services, business support, and
              professional document solutions, SmartTech Digital Centre helps individuals,
              businesses, and organizations work smarter and grow digitally.
            </p>

            <p className="mt-4 flex items-start gap-2 text-sm font-semibold text-brand-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Offices in Chibombo and Lusaka. Serving Chibombo, Kabwe, Lusaka, Ndola, and all
              of Zambia.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/services">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary">
                Get a Free Quote
              </Button>
            </div>

            <p className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/45">
              <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              Proudly serving clients across Zambia.
            </p>
          </Reveal>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-12 hidden h-48 w-48 rounded-full bg-brand/20 blur-3xl sm:block"
            />

            <Reveal delay={0.12}>
              <div className="glass-panel relative p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-200">
                      What we do
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      One partner. Full coverage.
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/20 bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-[#7C3AED]/35">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {heroServices.map((service) => {
                    const Icon = service.icon
                    return (
                      <div
                        key={service.label}
                        className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 backdrop-blur-md"
                      >
                        <Icon className="h-5 w-5 text-brand-200" aria-hidden="true" />
                        <p className="mt-2 text-xs font-semibold leading-snug text-white/70">
                          {service.label}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-md">
                  <span className="inline-flex items-start gap-2 text-xs text-white/70">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold text-white/80">{rep.name}</span>
                      <span className="block text-white/50">
                        {rep.town} local contact
                      </span>
                    </span>
                  </span>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366]/15 px-3 py-1.5 text-xs font-bold text-[#86EFAC] transition hover:bg-[#25D366]/25"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Chat now
                  </a>
                </div>

                <div className="mt-4 flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/40">
                  <span>Remote and in-person service</span>
                  <span className="inline-flex items-center gap-1 text-brand-200">
                    Nationwide
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
              A digital partner for the way Zambian businesses work.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              SmartTech Digital Centre is an ICT and digital services business with offices in
              Chibombo and Lusaka. Our Chibombo office is at Chibombo Turn Off in Central Province,
              and our Lusaka office serves clients from the capital. We help individuals,
              businesses, institutions, and organizations with websites, software, data services,
              professional documents, business support, and everyday digital work.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              Our approach is simple: technology should make your work simpler, faster, and more
              professional. Whether you need a new website, a complete set of business documents,
              or help navigating an online application, you deal with one dependable partner,
              wherever you are in Zambia.
            </p>
            <Button to="/about" variant="secondary" className="mt-7">
              More about SmartTech
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {introFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Reveal key={feature.title} delay={index * 0.06}>
                  <div className="glass-card h-full p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-brand-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{feature.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Featured services"
              title="Services that move your business forward."
              description="From the first website to the documents behind the business, SmartTech covers the digital tools you need to operate professionally."
            />
            <Reveal>
              <Button to="/services" variant="secondary" className="shrink-0">
                All services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((category, index) => (
              <Reveal key={category.id} delay={(index % 3) * 0.06}>
                <ServiceCard category={category} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects built with purpose."
              description="A look at websites, systems, documents, and design work from the SmartTech portfolio."
            />
            <Reveal>
              <Button to="/portfolio" variant="secondary" className="shrink-0">
                Full portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.07}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/80 via-[#2A0F55]/85 to-[#120522]/90 px-6 py-12 text-white shadow-soft backdrop-blur-sm sm:px-12 lg:px-16">
              <Bubbles variant="dark" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(60% 80% at 78% 0%, rgba(196,181,253,0.14) 0%, transparent 65%)',
                }}
              />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                <div>
                  <span className="eyebrow-dark">Current offers</span>
                  <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] sm:text-4xl">
                    Packages built for real budgets.
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-white/65">
                    Website, document, branding, CV, and data packages are available throughout the
                    year. Prices are confirmed on enquiry, so every quotation matches the scope of
                    your work.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button to="/promotions">
                      See all promotions
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button href={whatsappLink('Please tell me about your current packages and offers.')} variant="secondary">
                      Ask about an offer
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-white/50">
                    Package enquiries are answered on WhatsApp by our team.
                  </p>
                </div>

                <ul className="space-y-3">
                  {featuredPromos.map((promo) => (
                    <li
                      key={promo.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-semibold leading-snug">{promo.title}</p>
                        <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] font-bold text-brand-200">
                          {promo.price}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                        {promo.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/35">
                          {promo.validity}
                        </span>
                        <Link
                          to="/promotions"
                          className="inline-flex items-center gap-1 text-xs font-bold text-white transition hover:text-brand-200"
                        >
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CoverageSection />

      <RepresentativeSection />

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why SmartTech"
            align="center"
            title="Professional work, delivered with care."
            description="Built around the values that matter to clients: quality, reliability, affordability, and service that does not disappear after delivery."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="glass-card h-full p-6 hover:-translate-y-1">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-white">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{value.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1} className="glass-panel mt-10 flex flex-col items-center justify-center gap-4 px-6 py-6 text-center sm:flex-row sm:text-left">
            <p className="text-sm font-medium text-white/70">
              Prefer to speak first? Message us on WhatsApp, or email us with what you need.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#04210F] transition hover:bg-[#1fbe5b]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat with us on WhatsApp
              </a>
              <a
                href={links.email}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold text-white/70 transition hover:border-white/30 hover:text-white"
              >
                Email us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
