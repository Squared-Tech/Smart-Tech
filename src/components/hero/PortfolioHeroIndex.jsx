import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects.js'

export default function PortfolioHeroIndex() {
  return (
    <div className="glass-panel relative p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
            Selected work
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Websites and systems, with real screenshots.
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white/50">
          {String(projects.length).padStart(2, '0')} projects
        </span>
      </div>

      <ul className="mt-4 space-y-2.5">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              to={`/portfolio/${project.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              <span className="relative block h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10">
                <img
                  src={project.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-white">
                  {project.shortTitle}
                </span>
                <span className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.1em] text-white/40">
                  {project.category}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-brand-200 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[0.66rem] leading-relaxed text-white/40">
        Each entry includes a genuine cover preview and a written project scope.
      </p>
    </div>
  )
}