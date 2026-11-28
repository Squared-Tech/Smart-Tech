import { ArrowRight, MapPin } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { team } from '../../data/team.js'
import { whatsappLabel, whatsappLink } from '../../data/site.js'

function StrengthTag({ icon: Icon, label }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium leading-none text-white/70">
      <Icon className="h-3 w-3 shrink-0 text-brand-300" aria-hidden="true" />
      {label}
    </li>
  )
}

function TeamCard({ member, index }) {
  const person = member.rep

  return (
    <Reveal as="article" delay={(index % 4) * 0.07} className="h-full">
      <div className="glass-card group flex h-full flex-col overflow-hidden hover:-translate-y-1.5">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={member.photo}
            alt={member.photoAlt}
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0318] via-[#0B0318]/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B0318]/70 to-transparent"
          />

          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0318]/70 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/80 backdrop-blur-md">
            <MapPin className="h-3 w-3 text-brand-300" aria-hidden="true" />
            {person.town}
          </span>
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 font-display text-[0.65rem] font-bold tracking-[0.22em] text-white/45"
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="font-display text-lg font-extrabold leading-tight text-white">
              {member.name}
            </h3>
            <p className="mt-1.5 text-[0.68rem] font-bold uppercase leading-snug tracking-[0.12em] text-brand-200">
              {member.role}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-sm leading-relaxed text-white/60">{member.summary}</p>

          <ul
            aria-label={`${member.name} areas of expertise`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {member.strengths.map(({ label, icon }) => (
              <StrengthTag key={label} icon={icon} label={label} />
            ))}
          </ul>

          <div className="mt-auto border-t border-white/10 pt-4">
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/40">
                {person.town} based
              </span>
              <a
                href={whatsappLink('I would like to speak with you about a project.')}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${whatsappLabel} about ${member.name}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-1.5 text-xs font-semibold text-[#B8F5CE] transition hover:border-[#25D366]/70 hover:bg-[#25D366]/20 hover:text-white"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Chat with us
              </a>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function TeamSection({
  id,
  eyebrow = 'Our team',
  title = 'The people behind the work.',
  description,
  className = '',
}) {
  return (
    <section id={id} className={`section band ${className}`}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-white/60">
              Every enquiry reaches our team on WhatsApp. Pick your location to see your
              representative, then choose the conversation that fits your project.
            </p>
            <Button to="/contact" variant="secondary" className="shrink-0">
              Choose your representative
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
