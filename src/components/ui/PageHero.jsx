import { Sparkles } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function PageHero({ eyebrow, title, description, children, aside }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            'radial-gradient(70% 80% at 15% 0%, rgba(124,58,237,0.22) 0%, transparent 62%), radial-gradient(50% 60% at 88% 10%, rgba(192,38,211,0.14) 0%, transparent 68%)',
        }}
      />
      <div className="container-x relative z-10 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div
          className={
            aside ? 'lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 xl:gap-16' : ''
          }
        >
          <Reveal className={aside ? 'max-w-3xl lg:max-w-2xl' : 'max-w-3xl'}>
            {eyebrow && (
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {eyebrow}
              </span>
            )}
            <h1
              className={`mt-6 font-display font-extrabold leading-[1.07] text-white ${
                aside
                  ? 'text-4xl sm:text-5xl lg:text-[2.6rem] xl:text-[3.4rem]'
                  : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {title}
            </h1>
            {description && (
              <p
                className={`mt-5 text-base leading-relaxed text-white/65 sm:text-lg ${
                  aside ? 'max-w-2xl lg:max-w-xl' : 'max-w-2xl'
                }`}
              >
                {description}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </Reveal>
          {aside && (
            <Reveal
              delay={0.12}
              className="relative mx-auto hidden w-full max-w-xl lg:mx-0 lg:block lg:max-w-none"
            >
              {aside}
            </Reveal>
          )}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  )
}