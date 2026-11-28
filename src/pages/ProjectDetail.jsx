import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Layers, Sparkles } from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import ProjectPreview from '../components/visuals/ProjectPreview.jsx'
import ProjectCard from '../components/cards/ProjectCard.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import { getProject, projects } from '../data/projects.js'
import { whatsappLabel, whatsappLink } from '../data/site.js'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return <NotFound />
  }

  const otherProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 3)

  return (
    <>
      <PageMeta title={project.title} description={project.summary} />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-full lg:block"
          style={{
            background:
              'radial-gradient(70% 80% at 15% 0%, rgba(124,58,237,0.22) 0%, transparent 62%), radial-gradient(50% 60% at 88% 10%, rgba(192,38,211,0.14) 0%, transparent 68%)',
          }}
        />
        <div className="container-x relative z-10 pb-14 pt-32 sm:pt-36">
          <div className="lg:grid lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-10">
            <Reveal>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition hover:text-brand-200"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to portfolio
              </Link>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand-200">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="rounded-full border border-white/20 bg-gradient-to-r from-brand-500 to-brand-700 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">
                    Featured project
                  </span>
                )}
              </div>

              <h1 className="mt-5 max-w-4xl font-display text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:max-w-3xl lg:text-[2.85rem] xl:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
                {project.summary}
              </p>
            </Reveal>

            <Reveal delay={0.12} className="hidden w-full max-w-md lg:block lg:max-w-none">
              <aside className="glass-panel p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                    Project snapshot
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-white/10 border-t border-white/10">
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/35">
                      Category
                    </dt>
                    <dd className="max-w-[62%] text-right text-xs font-semibold leading-snug text-white/75">
                      {project.category}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/35">
                      Primary service
                    </dt>
                    <dd className="max-w-[62%] text-right text-xs font-semibold leading-snug text-white/75">
                      {project.service}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/35">
                      Focus areas
                    </dt>
                    <dd className="text-xs font-semibold text-white/75">
                      {String(project.scope.length).padStart(2, '0')}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/35">
                    Key areas
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.62rem] font-semibold text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-[0.68rem] leading-relaxed text-white/40">
                  A genuine cover preview, full overview, and scope follow below.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <Reveal className="glass-panel -mt-2 overflow-hidden">
            <div className={project.cover ? 'aspect-[4/5] w-full sm:aspect-[16/9]' : 'aspect-[16/9] w-full'}>
              {project.cover ? (
                <img
                  src={project.cover}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProjectPreview variant={project.preview} className="h-full w-full" />
              )}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
            <Reveal>
              <span className="eyebrow">Project overview</span>
              <div className="mt-5 space-y-4">
                {project.description.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-white/65">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-2xl font-extrabold text-white">What the project covered</h2>
              <ul className="mt-5 space-y-3">
                {project.scope.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-white/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="glass-deep mt-8 px-5 py-4 text-xs leading-relaxed text-white/50">
                More screenshots and further project details are available on request.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <aside className="glass-panel p-7 lg:sticky lg:top-28">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-200">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-extrabold text-white">Need something similar?</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Tell us about your project and we will recommend a practical scope, timeline, and
                  quotation.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Button to={`/contact?service=${encodeURIComponent(project.service)}#contact-form`}>
                    Start a similar project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    href={whatsappLink(
                      `I saw the ${project.title} project on your website and would like something similar.`,
                    )}
                    variant="whatsapp"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {whatsappLabel}
                  </Button>
                  <Button to="/portfolio" variant="ghost">
                    View all projects
                  </Button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/45">
                  Chats are answered on WhatsApp by our team.
                </p>

                <div className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/45">
                  <p className="inline-flex items-center gap-1.5 font-semibold text-white/60">
                    <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                    Service category
                  </p>
                  <p className="mt-1">{project.service}</p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container-x">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">More projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <ProjectCard project={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
