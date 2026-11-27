import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Bubbles from '../components/ui/Bubbles.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import { RepresentativeSelector } from '../components/sections/RepresentativeSection.jsx'
import { useRepresentative } from '../context/RepresentativeContext.jsx'
import { serviceCategories } from '../data/services.js'
import { repLocationLabel, site, whatsappLabel, whatsappLink } from '../data/site.js'

const serviceOptions = [...serviceCategories.map((category) => category.title), 'Other / not sure']

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  service: '',
  town: '',
  message: '',
}

export default function Contact() {
  const { rep } = useRepresentative()
  const [searchParams] = useSearchParams()
  const requestedService = searchParams.get('service') || ''
  const [form, setForm] = useState({
    ...emptyForm,
    service: serviceOptions.includes(requestedService) ? requestedService : '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)

  useEffect(() => {
    if (requestedService && serviceOptions.includes(requestedService)) {
      setForm((previous) => ({ ...previous, service: requestedService }))
    }
  }, [requestedService])

  const update = (key) => (event) => {
    const value = event.target.value
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => {
      if (!previous[key]) return previous
      const next = { ...previous }
      delete next[key]
      return next
    })
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.'
    }
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 9 || digits.length > 15) {
      next.phone = 'Enter a valid phone number with at least 9 digits.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address, or leave this field empty.'
    }
    if (!form.service) {
      next.service = 'Please select the service you need.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please describe your project in at least 10 characters.'
    }
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSent(null)
      const firstKey = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstKey}`)?.focus()
      return
    }

    const lines = [
      'New enquiry from the SmartTech Digital Centre website',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      form.town.trim() ? `Town/District: ${form.town.trim()}` : null,
      `Service: ${form.service}`,
      '',
      'Project details:',
      form.message.trim(),
    ]

    const message = lines.filter((line) => line !== null).join('\n')
    const url = whatsappLink(message)
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Website enquiry: ${form.service}`,
    )}&body=${encodeURIComponent(message)}`

    window.open(url, '_blank', 'noopener,noreferrer')
    setSent({ url, mailto })
  }

  return (
    <>
      <PageMeta
        title="Contact and Quotes"
        description="Contact SmartTech Digital Centre in Chibombo or Lusaka for websites, software, data services, documents, and business support. Message us on WhatsApp, email, or request a quotation online."
      />

      <PageHero
        eyebrow="Contact"
        title="Let us talk about what you need."
        description="Send a message, email, or request a quotation. We work with clients in Chibombo, Kabwe, Lusaka, Ndola, and across Zambia, with many services available remotely."
      >
        <div className="flex flex-wrap gap-3">
          <Button href={whatsappLink()} variant="whatsapp">
            <WhatsAppIcon className="h-4 w-4" />
            {whatsappLabel}
          </Button>
        </div>
        <p className="mt-4 text-sm text-white/60">
          Your local contact:{' '}
          <span className="font-semibold text-white">{rep.name}</span>, {repLocationLabel(rep)}
        </p>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <Reveal>
            <div className="glass-panel p-6 sm:p-9">
              <span className="eyebrow">Request a quote</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Tell us about your project.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Complete the details below. Your enquiry opens in WhatsApp, ready to send, so we
                can reply quickly. Required fields are marked with an asterisk.
              </p>

              <RepresentativeSelector className="mt-6" />

              <p className="mt-4 rounded-2xl border border-brand-300/25 bg-brand-400/10 px-4 py-3 text-sm text-white/75">
                Your enquiry opens in WhatsApp, ready to send to SmartTech. Your local contact is{' '}
                <span className="font-semibold text-white">{rep.name}</span> in {rep.town}.
              </p>

              {sent && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-emerald-300/25 bg-emerald-400/10 p-5 backdrop-blur-md"
                >
                  <div className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-emerald-100">
                        WhatsApp should now be open with your enquiry to SmartTech.
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-emerald-100/80">
                        Complete the message there and we will take it from you. If the WhatsApp
                        window did not open, use one of the options below.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={sent.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#04210F] transition hover:bg-[#1fbe5b]"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Open WhatsApp again
                        </a>
                        <a
                          href={sent.mailto}
                          className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-white/10 px-4 py-2 text-xs font-bold text-emerald-100 transition hover:border-emerald-300/60 hover:bg-white/15"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Send by email instead
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="label">
                      Full name <span className="text-brand-300">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your full name"
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`field ${errors.name ? 'field-error' : ''}`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="helper">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="label">
                      Phone number <span className="text-brand-300">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="Your phone number"
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={`field ${errors.phone ? 'field-error' : ''}`}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="helper">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="label">
                      Email address <span className="font-normal text-white/40">(optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`field ${errors.email ? 'field-error' : ''}`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="helper">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-town" className="label">
                      Town or district <span className="font-normal text-white/40">(optional)</span>
                    </label>
                    <input
                      id="contact-town"
                      name="town"
                      type="text"
                      autoComplete="address-level2"
                      value={form.town}
                      onChange={update('town')}
                      placeholder="e.g. Kabwe"
                      className="field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="label">
                    Service required <span className="text-brand-300">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={update('service')}
                    aria-required="true"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'contact-service-error' : undefined}
                    className={`field ${errors.service ? 'field-error' : ''}`}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="contact-service-error" className="helper">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="label">
                    Project description <span className="text-brand-300">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell us what you need, any deadlines, and anything we should know."
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`field resize-y ${errors.message ? 'field-error' : ''}`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="helper">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-white/45">
                    Nothing is stored on a server. The form prepares a WhatsApp message to our team
                    from the details you enter.
                  </p>
                  <Button type="submit" className="w-full shrink-0 sm:w-auto">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send enquiry via WhatsApp
                  </Button>
                </div>
              </form>

              <p className="mt-5 text-xs text-white/45">
                Prefer email? Write to{' '}
                <a href={site.emailHref} className="font-semibold text-brand-200 hover:underline">
                  {site.email}
                </a>{' '}
                with the same details.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#451D8A]/85 via-[#2A0F55]/85 to-[#120522]/90 p-7 text-white shadow-[0_30px_80px_-30px_rgba(76,29,149,0.9)] backdrop-blur-sm">
              <Bubbles variant="dark" />
              <div className="relative z-10">
                <h2 className="font-display text-xl font-extrabold">Talk to us directly</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  WhatsApp reaches our team fastest, wherever you are in Zambia.
                </p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                    {repLocationLabel(rep)}
                  </p>
                  <p className="mt-1 text-base font-bold text-white">{rep.name}</p>
                  <p className="mt-0.5 text-sm font-semibold text-white/55">Local contact</p>
                </div>

                <div className="mt-3 flex flex-col gap-2.5">
                  <Button href={whatsappLink()} variant="whatsapp" className="justify-start">
                    <WhatsAppIcon className="h-4 w-4" />
                    {whatsappLabel}
                  </Button>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <a href={site.emailHref} className="flex items-start gap-3 text-white/70 transition hover:text-white">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                    <span className="break-all">{site.email}</span>
                  </a>
                  <div className="flex items-start gap-3 text-white/70">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                    <span>
                      Offices: Chibombo and Lusaka
                      <span className="mt-1 block text-white/50">{site.location}</span>
                    </span>
                  </div>
                </div>

                <p className="mt-5 rounded-2xl bg-white/5 px-4 py-3 text-xs leading-relaxed text-white/50">
                  Printing, photocopying, and other physical services are handled at the Chibombo
                  office. Message ahead to confirm availability before travelling.
                </p>
              </div>
            </div>

            <div className="glass-panel p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-brand-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-white">
                Not in Chibombo? No problem.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                We serve clients throughout Zambia, with many services available remotely.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Chibombo', 'Kabwe', 'Lusaka', 'Ndola', 'All of Zambia'].map((town) => (
                  <span
                    key={town}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/70 backdrop-blur-md"
                  >
                    <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                    {town}
                  </span>
                ))}
              </div>
              <a
                href="#contact-name"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-200 hover:underline"
              >
                Start an enquiry above
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="glass-panel p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-200" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-white">About online applications</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                    SmartTech assists with preparing and submitting applications. We are not a
                    government agency and cannot issue official documents or guarantee approvals.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
