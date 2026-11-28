import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ProjectCard from '../components/cards/ProjectCard.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import PortfolioHeroIndex from '../components/hero/PortfolioHeroIndex.jsx'
import { projectCategories, projects } from '../data/projects.js'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All projects')
  const visibleProjects =
    activeCategory === 'All projects'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <PageMeta
        title="Portfolio"
        description="Explore selected SmartTech Digital Centre work: websites, web applications, and software and database systems."
      />

      <PageHero
        eyebrow="Portfolio"
        title="Work that solves real problems."
        description="A selection of websites and software systems, with a clear view of the scope and the thinking behind each build."
        aside={<PortfolioHeroIndex />}
      >
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/45 lg:hidden">
          <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
          {projects.length} portfolio entries
        </p>
        <div className="hidden lg:block">
          <Button to="/contact">
            Discuss a project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter portfolio by category">
            {projectCategories.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'border border-white/20 bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-lg shadow-[#7C3AED]/30'
                      : 'border border-white/15 bg-white/[0.05] text-white/60 backdrop-blur-md hover:border-white/30 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <Reveal key={`${activeCategory}-${project.slug}`} delay={(index % 3) * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-white/45">
            More screenshots and project details are available on request.
          </p>
        </div>
      </section>

      <CtaSection
        title="Have a project in mind?"
        description="Share the idea, the goal, and the timeline. We will recommend a practical way forward."
      />
    </>
  )
}
