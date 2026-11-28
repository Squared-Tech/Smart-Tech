import { MapPin, Users } from 'lucide-react'
import { team } from '../../data/team.js'

const shortRoles = {
  'given-kalulu': 'Creative media',
  'brian-mwape': 'Design and IT support',
  'isaac-chundwe': 'Software engineering',
  'danny-mwansa': 'Technical support',
}

export default function TeamHeroCollage() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.8rem] bg-brand/10 blur-2xl"
      />

      <div className="glass-panel relative p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
              The team behind the work
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Four specialists, working in house.
            </p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200">
            <Users className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {team.map((member) => (
            <figure
              key={member.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#150730]"
            >
              <div className="aspect-[4/5]">
                <img
                  src={member.photo}
                  alt={member.photoAlt}
                  width="800"
                  height="1000"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0318] via-[#0B0318]/25 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-2.5">
                <p className="text-[0.72rem] font-bold leading-tight text-white">{member.name}</p>
                <p className="mt-0.5 text-[0.58rem] font-semibold uppercase leading-tight tracking-[0.06em] text-brand-200">
                  {shortRoles[member.id] || member.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[0.68rem] font-semibold text-white/55">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
          Representatives serving Chibombo, Kabwe, Lusaka, and Ndola
        </p>
      </div>
    </div>
  )
}