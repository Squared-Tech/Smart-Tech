import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects.js'

export default function ProjectSpotlight() {
  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold text-white">Recent work</h2>
        <Link
          to="/portfolio"
          className="inline-flex shrink-0 items-center gap-1 text-[0.68rem] font-bold text-brand-200 transition hover:text-white"
        >
          Portfolio
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/portfolio/${project.slug}`}
            title={project.shortTitle}
            aria-label={`View ${project.title}`}
            className="group relative block overflow-hidden rounded-xl border border-white/10 bg-[#150730]"
          >
            <span className="block aspect-[4/3]">
              <img
                src={project.cover}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0318] via-[#0B0318]/70 to-transparent px-2 pb-1.5 pt-7"
            >
              <span className="block truncate text-[0.56rem] font-semibold text-white/90">
                {project.shortTitle}
              </span>
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-3 text-[0.66rem] leading-relaxed text-white/40">
        Genuine screenshots from recent builds.
      </p>
    </div>
  )
}