import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RepresentativeProvider } from './context/RepresentativeContext.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import SiteBackground from './components/layout/SiteBackground.jsx'
import WhatsAppFloat from './components/layout/WhatsAppFloat.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Team from './pages/Team.jsx'
import Services from './pages/Services.jsx'
import Portfolio from './pages/Portfolio.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Promotions from './pages/Promotions.jsx'
import FindQuote from './pages/FindQuote.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

function ScrollManager() {
  const location = useLocation()
  const { pathname, hash, key } = location

  useEffect(() => {
    let timer

    const scrollToHash = () => {
      if (!hash) return false
      const target = document.getElementById(hash.replace('#', ''))
      if (!target) return false
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return true
    }

    if (hash) {
      if (!scrollToHash()) {
        timer = setTimeout(() => {
          if (!scrollToHash()) window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
        }, 450)
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    return () => clearTimeout(timer)
  }, [key, pathname, hash])

  return null
}

export default function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const isAdmin = location.pathname === '/admin' || location.pathname.startsWith('/admin/')

  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div className="grid min-h-screen place-items-center bg-[#0C0319] text-sm text-white/50">
            Loading admin dashboard...
          </div>
        }
      >
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>
    )
  }

  return (
    <RepresentativeProvider>
      <div className="relative flex min-h-screen flex-col">
        <SiteBackground />
        <a
          href="#main-content"
          className="sr-only z-[60] rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-5 focus:top-5"
        >
          Skip to content
        </a>
        <ScrollManager />
        <Navbar />
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={location.pathname}
            id="main-content"
            className="flex-1"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/:slug" element={<ProjectDetail />} />
              <Route path="/promotions" element={<Promotions />} />
              <Route path="/find-quote" element={<FindQuote />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <Footer />
        <WhatsAppFloat />
      </div>
    </RepresentativeProvider>
  )
}
