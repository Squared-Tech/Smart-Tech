import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProjectPreview from '../visuals/ProjectPreview.jsx'

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="glass-card group flex h-full flex-col overflow-hidden hover:-translate-y-1.5"
    >
      <div className="relative aspect-[4/5] overflow-hidden border-b border-white/[0.06] bg-[#150730] sm:aspect-[16/10]">
        {project.cover ? (
          <img
            src={project.cover}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectPreview
            variant={project.preview}
            className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute left-4 top-4 max-w-[calc(100%-2rem)] truncate rounded-full border border-white/15 bg-[#100421]/75 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand-100 shadow-lg shadow-black/30 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{project.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-200">
          View project
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
