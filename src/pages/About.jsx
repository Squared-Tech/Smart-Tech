import { ArrowRight, Check, Compass, Eye, Globe2, MapPin, Target } from 'lucide-react'
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Clock,
} from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Bubbles from '../components/ui/Bubbles.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import RepresentativeSection from '../components/sections/RepresentativeSection.jsx'
import { site } from '../data/site.js'

const glance = [
  { label: 'Business', value: 'ICT, digital services, and business support' },
  { label: 'Offices', value: 'Chibombo Turn Off and Lusaka' },
  { label: 'Representatives', value: 'Chibombo, Lusaka, Kabwe, and Ndola' },
  { label: 'Coverage', value: 'Chibombo, Kabwe, Lusaka, Ndola, and all of Zambia' },
  { label: 'Who we work with', value: 'Individuals, businesses, institutions, and organizations' },
  { label: 'Remote services', value: 'Available through WhatsApp and email' },
]

const values = [
  {
    title: 'Quality',
    text: 'We check our work carefully and aim for results that stand up to real use.',
    icon: Sparkles,
  },
  {
    title: 'Reliability',
    text: 'We agree on scope and timelines, then communicate clearly through the work.',
    icon: Clock,
  },
  {
    title: 'Affordability',
    text: 'Quotations reflect the work required, so you know what you are paying for.',
    icon: Wallet,
  },
  {
    title: 'Customer satisfaction',
    text: 'We listen, explain options in plain language, and stay available after delivery.',
    icon: HeartHandshake,
  },
  {
    title: 'Professionalism',
    text: 'Your documents and data are handled with care, discretion, and respect.',
    icon: ShieldCheck,
  },
  {
    title: 'Nationwide access',
    text: 'Clients outside Chibombo can receive many SmartTech services remotely.',
    icon: Users,
  },
]

const approach = [
  {
    step: '01',
    title: 'Understand',
    text: 'We start with your goal, your audience, and the documents or systems you already have.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Plan',
    text: 'You receive a clear scope, timeline, and quotation before any work begins.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Deliver',
    text: 'We build, write, design, or process the work and share progress for your review.',
    icon: Sparkles,
  },
  {
    step: '04',
    title: 'Support',
    text: 'After delivery we stay reachable for questions, edits, and the next stage of your work.',
    icon: HeartHandshake,
  },
]

const promises = [
  'Confidential handling of your documents and data',
  'A clear scope and quotation before work starts',
  'Honest communication about what is possible',
  'Support after delivery for questions and next steps',
]

export default function About() {
  return (
    <>
      <PageMeta
        title="About SmartTech Digital Centre"
        description="SmartTech Digital Centre is an ICT and digital services business with offices in Chibombo and Lusaka, Zambia, providing technology solutions, professional documents, and business support nationwide."
      />

      <PageHero
        eyebrow="About SmartTech"
        title="A local digital partner with nationwide reach."
        description="SmartTech Digital Centre brings technology, document services, and business support together for individuals, businesses, institutions, and organizations across Zambia."
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/services">
            Explore our services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">Our business</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
              Technology and document services, handled properly.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              SmartTech Digital Centre is an ICT and digital services business providing technology
              solutions, professional document services, and business support. We have offices
              in Chibombo, at Chibombo Turn Off in Central Province, and in Lusaka. From there we
              work with individuals, businesses, institutions, and organizations in different parts
              of Zambia.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              Our service range covers web and software development, data and AI services,
              Microsoft Office and document work, online application assistance, research and
              professional writing, graphic design, CVs, and printing. Many services can be
              completed remotely, which allows clients outside Chibombo to work with us without
              travelling.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              Every project starts with a conversation about what you need, followed by a clear
              plan and a quotation. That way expectations are set before work begins, and the final
              result is something you can use with confidence.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              We present our work honestly, and we are happy to share further screenshots or
              project details on request.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass-panel relative overflow-hidden p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/25 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-200">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  At a glance
                </span>

                <dl className="mt-6 space-y-4">
                  {glance.map((item) => (
                    <div key={item.label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <dt className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/40">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium leading-relaxed text-white/75">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="glass-deep mt-6 px-4 py-3 text-xs leading-relaxed text-white/55">
                  Offices: Chibombo and Lusaka. The Chibombo office, at {site.location},
                  handles printing and other physical services.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section band">
        <div className="container-x">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/80 via-[#2A0F55]/85 to-[#120522]/90 p-8 text-white shadow-soft backdrop-blur-sm sm:p-10">
                <Bubbles variant="dark" />
                <div className="relative z-10">
                  <span className="eyebrow-dark">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    Our mission
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug sm:text-3xl">
                    Make professional digital services practical, accessible, and dependable.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">
                    We exist to give individuals and organizations across Zambia a reliable place
                    to turn for digital work, documents, and business support, without unnecessary
                    complexity.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-panel flex h-full flex-col p-8 sm:p-10">
                <span className="eyebrow">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Our vision
                </span>
                <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  A trusted digital services partner for Zambia.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  We want SmartTech to be known for quality work, honest service, and genuine care
                  for the people and organizations we work with, in Chibombo and nationwide.
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {['Chibombo', 'Kabwe', 'Lusaka', 'Ndola', 'Zambia'].map((town) => (
                    <span
                      key={town}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/60"
                    >
                      {town}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Core values"
            align="center"
            title="What guides our work."
            description="These values shape how we quote, build, deliver, and communicate on every project."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={(index % 3) * 0.06}>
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
        </div>
      </section>

      <section className="section band">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="A clear process from first message to final delivery."
              description="You always know what is happening, what is needed from you, and what comes next."
            />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {approach.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.step} delay={index * 0.07}>
                  <div className="glass-card relative h-full overflow-hidden p-6">
                    <span className="font-display text-4xl font-extrabold text-brand-300/30">
                      {item.step}
                    </span>
                    <div className="mt-3 flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-brand-200" aria-hidden="true" />
                      <h3 className="text-base font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#4C1D95]/85 via-[#2A0F55]/85 to-[#120522]/90 p-8 text-white shadow-soft backdrop-blur-sm sm:p-10">
              <Bubbles variant="dark" />
              <div className="relative z-10">
                <span className="eyebrow-dark">Our commitment</span>
                <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug sm:text-3xl">
                  What you can expect when you work with SmartTech.
                </h2>
                <ul className="mt-6 space-y-3">
                  {promises.map((promise) => (
                    <li key={promise} className="flex gap-3 text-sm text-white/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                      <span>{promise}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Nationwide service coverage"
              title="Based in Chibombo and Lusaka, working across Zambia."
              description="Our Chibombo and Lusaka offices anchor the business while representatives in Kabwe and Ndola support clients locally. Remote work is a normal part of how we serve clients."
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Digital services such as website development, software work, data processing,
              document preparation, and design can be completed online. Physical services such as
              printing, photocopying, and scanning are available at our Chibombo office, with
              any delivery or collection arrangements confirmed individually.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Chibombo', 'Kabwe', 'Lusaka', 'Ndola', 'All of Zambia'].map((town) => (
                <span
                  key={town}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-brand-200"
                >
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {town}
                </span>
              ))}
            </div>
            <Button to="/services#coverage" variant="secondary" className="mt-7">
              See coverage details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      <RepresentativeSection
        eyebrow="Meet your representative"
        title="A named local contact for every location."
        description="Each SmartTech location has a representative who knows the area. Select your location to see your local contact. Every WhatsApp button opens a chat with SmartTech."
      />

      <CtaSection
        title="Let us help with your next project."
        description="Whether it is a website, a document package, data work, or business support, start with a conversation."
      />
    </>
  )
}
