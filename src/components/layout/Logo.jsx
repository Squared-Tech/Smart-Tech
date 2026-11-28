import { Link } from 'react-router-dom'

export default function Logo({ onClick, compactOnMobile = false }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none"
      aria-label="SmartTech Digital Centre, go to home page"
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#A78BFA] via-[#8B5CF6] to-[#4C1D95] shadow-lg shadow-[#7C3AED]/35 transition group-hover:scale-105">
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(120% 120% at 28% 18%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.08) 34%, transparent 62%)',
          }}
        />
        <svg viewBox="0 0 64 64" aria-hidden="true" className="relative h-11 w-11">
          <circle cx="24" cy="38" r="11" fill="#FFFFFF" fillOpacity="0.95" />
          <circle cx="42" cy="25" r="7" fill="#FFFFFF" fillOpacity="0.75" />
          <circle cx="45" cy="43" r="3.5" fill="#FFFFFF" fillOpacity="0.55" />
        </svg>
      </span>
      <span
        className={`whitespace-nowrap leading-tight ${
          compactOnMobile ? 'hidden min-[420px]:block' : ''
        }`}
      >
        <span className="block font-display text-lg font-extrabold tracking-tight text-white">
          SmartTech
        </span>
        <span className="block whitespace-nowrap text-[0.62rem] font-bold uppercase tracking-[0.28em] text-brand-200">
          Digital Centre
        </span>
      </span>
    </Link>
  )
}
