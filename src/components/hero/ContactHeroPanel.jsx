import { Link } from 'react-router-dom'
import { ArrowRight, BrainCircuit, Code2, FileSpreadsheet, Globe2, Palette, ShieldCheck } from 'lucide-react'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { team } from '../../data/team.js'

const popularServices = [
  { id: 'web', label: 'Websites', icon: Code2 },
  { id: 'office', label: 'Documents', icon: FileSpreadsheet },
  { id: 'design', label: 'Design', icon: Palette },
  { id: 'data-ai', label: 'Data and AI', icon: BrainCircuit },
]

export default function ContactHeroPanel() {
  const facts = [
    {
      title: 'WhatsApp is fastest',
      text: 'Messages reach the team directly, wherever you are.',
      icon: WhatsAppIcon,
      accent: 'text-[#86EFAC]',
    },
    {
      title: 'Remote across Zambia',
      text: 'Many services are handled online from start to finish.',
      icon: Globe2,
      accent: 'text-brand-200',
    },
    {
      title: 'Clear next steps',
      text: 'You receive a scope and quotation before work begins.',
      icon: ShieldCheck,
      accent: 'text-brand-200',
    },
  ]

  return (
    <div className="glass-panel relative p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex shrink-0 -space-x-2.5">
          {team.map((member) => (
            <img
              key={member.id}
              src={member.photo}
              alt={member.name}
              width="80"
              height="80"
              loading="eager"
              decoding="async"
              className="h-9 w-9 rounded-full border-2 border-[#1A0938] object-cover object-top"
            />
          ))}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-white">One team, four representatives</p>
          <p className="mt-0.5 text-[0.6rem] font-semibold uppercase leading-snug tracking-[0.12em] text-white/45">
            Serving Chibombo, Kabwe, Lusaka, and Ndola
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {facts.map((fact) => {
          const Icon = fact.icon
          return (
            <li
              key={fact.title}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] ${fact.accent}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white">{fact.title}</p>
                <p className="mt-0.5 text-[0.68rem] leading-snug text-white/50">{fact.text}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white/40">
            Services we cover
          </p>
          <Link
            to="/services"
            className="text-[0.62rem] font-bold text-brand-200 transition hover:text-white"
          >
            All services
          </Link>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {popularServices.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group flex flex-col items-start gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2 transition hover:border-white/25 hover:bg-white/[0.07]"
              >
                <Icon className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <span className="text-[0.58rem] font-semibold leading-tight text-white/60 transition group-hover:text-white">
                  {service.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>

      <a
        href="#contact-form"
        className="mt-3 inline-flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-bold text-white/70 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
      >
        Use the enquiry form below
        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-200" aria-hidden="true" />
      </a>
    </div>
  )
}