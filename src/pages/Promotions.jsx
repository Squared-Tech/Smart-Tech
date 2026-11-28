import { ArrowRight, BadgeCheck, Check, MessageSquare, Sparkles, Wallet } from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Bubbles from '../components/ui/Bubbles.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import PromoCard from '../components/cards/PromoCard.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import RepresentativeSection from '../components/sections/RepresentativeSection.jsx'
import PromotionsHeroPanel from '../components/hero/PromotionsHeroPanel.jsx'
import { promotions } from '../data/promotions.js'
import { whatsappLink } from '../data/site.js'

const steps = [
  {
    title: 'Send a message',
    text: 'Use WhatsApp or the contact form and tell us which package you are interested in.',
    icon: MessageSquare,
  },
  {
    title: 'Confirm the scope',
    text: 'We check the details, confirm what is included, and provide a clear quotation.',
    icon: BadgeCheck,
  },
  {
    title: 'Get started',
    text: 'Once you are happy with the plan, work begins and you are kept updated.',
    icon: Sparkles,
  },
]

export default function Promotions() {
  const featured = promotions.find((promo) => promo.featured) || promotions[0]
  const otherPromos = promotions.filter((promo) => promo.id !== featured.id)

  return (
    <>
      <PageMeta
        title="Promotions and Packages"
        description="Current SmartTech Digital Centre offers and packages for websites, business documents, CVs, branding, Excel work, and online registration assistance."
      />

      <PageHero
        eyebrow="Promotions"
        title="Offers and packages, clearly presented."
        description="Website, document, design, CV, and data packages for clients in Chibombo, Kabwe, Lusaka, Ndola, and across Zambia. Prices are confirmed on enquiry, so every quotation matches the scope of your work."
        aside={<PromotionsHeroPanel />}
      />

      <RepresentativeSection
        eyebrow="Your offers contact"
        title="Claim an offer with SmartTech."
        description="SmartTech Digital Centre has representatives serving Chibombo, Kabwe, Lusaka, and Ndola. Pick your location to see your representative. Every offer button opens a WhatsApp chat with SmartTech."
      />

      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/85 via-[#2A0F55]/85 to-[#120522]/90 px-6 py-10 text-white shadow-[0_30px_80px_-30px_rgba(76,29,149,0.9)] backdrop-blur-sm sm:px-10 sm:py-12 lg:px-14">
              <Bubbles variant="dark" dense />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <span className="eyebrow-dark">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Featured offer
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
                    {featured.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/80">
                      {featured.price}
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/80">
                      {featured.validity}
                    </span>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button href={whatsappLink(featured.message)} variant="whatsapp">
                      <WhatsAppIcon className="h-4 w-4" />
                      Chat with us on WhatsApp
                    </Button>
                    <Button to="/contact" variant="secondary">
                      Request by form
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-white/50">
                    This enquiry opens in WhatsApp, ready to send to SmartTech.
                  </p>
                </div>

                <div className="rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm sm:p-7">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                    What is included
                  </p>
                  <ul className="mt-4 space-y-3">
                    {featured.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-white/75">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/45">
                    Package contents can be adjusted to your needs. Final pricing is confirmed after
                    the scope is agreed.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="All offers"
            title="More packages available."
            description="Each offer is a starting point. Tell us what you need and we will shape the package around it."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherPromos.map((promo, index) => (
              <Reveal key={promo.id} delay={(index % 3) * 0.06}>
                <PromoCard promo={promo} />
              </Reveal>
            ))}
          </div>

          <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-white/45">
            <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-brand-300/80" aria-hidden="true" />
            Prices, discounts, and validity periods are updated by SmartTech Digital Centre.
            Confirm current rates on WhatsApp before making a decision.
          </p>
        </div>
      </section>

      <section className="section band">
        <div className="container-x">
          <SectionHeading
            eyebrow="How it works"
            align="center"
            title="Claiming an offer is simple."
            description="No complicated steps. Send a message, confirm the scope, and start the work."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <Reveal key={step.title} delay={index * 0.07}>
                  <div className="glass-card h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-brand-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-3xl font-extrabold text-brand-300/30">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CtaSection
        title="Ask about any package."
        description="Send us the name of the offer and your location, and we will reply with the details and a quotation."
      />
    </>
  )
}
