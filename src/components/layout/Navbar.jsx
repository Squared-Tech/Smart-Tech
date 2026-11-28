import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, Search, X } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { navLinks, whatsappLabel, whatsappLink } from '../../data/site.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? 'border-white/10 bg-[#100421]/85 shadow-[0_24px_60px_-32px_rgba(4,0,14,0.95)] backdrop-blur-md'
          : 'border-white/5 bg-[#16072E]/35 backdrop-blur-md'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-2 xl:gap-4">
        <Logo compactOnMobile />

        <nav aria-label="Main navigation" className="hidden items-center xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-2 py-2 text-sm font-semibold transition xl:px-3 ${
                  isActive ? 'text-white' : 'text-white/65 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-300 shadow-[0_0_10px_rgba(196,181,253,0.9)] transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={whatsappLabel}
            title={whatsappLabel}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm font-semibold text-white/75 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
          </a>
          <Button
            to="/find-quote"
            variant="secondary"
            className="shrink-0 whitespace-nowrap px-4 py-2.5"
          >
            <Search className="h-4 w-4" />
            Find my quote
          </Button>
          <Button to="/contact#contact-form" className="shrink-0 whitespace-nowrap px-5 py-2.5">
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <Link
            to="/find-quote"
            aria-label="Find my quote"
            title="Find my quote"
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 text-[0.7rem] font-bold text-brand-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1] min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-xs"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Find my quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#100421]/95 backdrop-blur-md xl:hidden"
          >
            <div className="container-x flex max-h-[calc(100vh-5rem)] flex-col gap-1 overflow-y-auto pb-24 pt-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'border border-white/10 bg-white/10 text-white'
                        : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <Button to="/contact#contact-form">
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/find-quote" variant="secondary">
                  <Search className="h-4 w-4" />
                  Find my quote
                </Button>
                <Button href={whatsappLink()} variant="whatsapp">
                  <WhatsAppIcon className="h-4 w-4" />
                  {whatsappLabel}
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
