import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import Logo from './Logo.jsx'
import Bubbles from '../ui/Bubbles.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { serviceCategories } from '../../data/services.js'
import { representatives, repAreaLabel, site, whatsappLabel, whatsappLink } from '../../data/site.js'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About SmartTech', to: '/about' },
  { label: 'Meet the team', to: '/team' },
  { label: 'All services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Promotions', to: '/promotions' },
  { label: 'Find my quote', to: '/find-quote' },
  { label: 'Contact and quotes', to: '/contact' },
]

const footerServices = serviceCategories.filter((category) =>
  ['web', 'data-ai', 'office', 'business-online', 'design', 'cv'].includes(category.id),
)

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B0318]/85 text-white backdrop-blur-sm">
      <Bubbles variant="dark" />
      <div className="container-x relative z-10 pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Websites, software, data services, professional documents, business support, and
              design. One dependable digital partner for individuals, businesses, institutions,
              and organisations.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={whatsappLabel}
                className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white/75 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={site.emailHref}
                aria-label="Email SmartTech Digital Centre"
                className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white/75 transition hover:border-brand-300/60 hover:bg-brand-300/15 hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-200">
              Quick links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-200">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {footerServices.map((category) => (
                <li key={category.id}>
                  <Link to={`/services#${category.id}`} className="footer-link">
                    {category.title.replace('Microsoft Office and document services', 'Office and documents')}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-brand-200"
                >
                  View all services
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-200">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" />
                <span>
                  <span className="block font-semibold text-white/80">
                    Representatives serving four locations
                  </span>
                  <span className="mt-0.5 block text-xs text-white/50">
                    Chibombo, Kabwe, Lusaka, and Ndola
                  </span>
                </span>
              </li>
              {representatives.map((person) => (
                <li key={person.id} className="flex gap-3">
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                  <span>
                    <a
                      href={whatsappLink('I would like to speak with you about a project.')}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-semibold text-white/80 transition hover:text-white"
                    >
                      {person.name}
                    </a>
                    <span className="mt-0.5 block text-xs text-white/50">
                      {repAreaLabel(person)}
                    </span>
                  </span>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" />
                <a href={site.emailHref} className="break-all transition hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-white/45">
              Serving Chibombo, Kabwe, Lusaka, Ndola, and every part of Zambia. Many services are
              available remotely.
            </p>
          </div>
        </div>

        <p className="mt-12 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-xs leading-relaxed text-white/60">
          SmartTech Digital Centre: Professional Digital Services in Chibombo, Kabwe, Lusaka,
          Ndola, and Across Zambia. Application assistance for government and third-party
          platforms is provided as a support service only. SmartTech is not a government agency.
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} SmartTech Digital Centre. All rights reserved.</p>
          <p>Representatives serving Chibombo, Kabwe, Lusaka, and Ndola.</p>
        </div>
      </div>
    </footer>
  )
}
