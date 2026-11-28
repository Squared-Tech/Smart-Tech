import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Loader2,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import PageMeta from '../lib/PageMeta.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import { lookupQuote } from '../lib/enquiryApi.js'
import { whatsappLink } from '../data/site.js'

const statusTone = {
  new: 'border-brand-300/40 bg-brand-400/15 text-brand-100',
  reviewing: 'border-sky-300/40 bg-sky-400/15 text-sky-100',
  quoted: 'border-amber-300/40 bg-amber-400/15 text-amber-100',
  'in-progress': 'border-indigo-300/40 bg-indigo-400/15 text-indigo-100',
  completed: 'border-emerald-300/40 bg-emerald-400/15 text-emerald-100',
  rejected: 'border-rose-300/40 bg-rose-400/15 text-rose-100',
}

const statusDot = {
  new: 'bg-brand-300',
  reviewing: 'bg-sky-300',
  quoted: 'bg-amber-300',
  'in-progress': 'bg-indigo-300',
  completed: 'bg-emerald-300',
  rejected: 'bg-rose-300',
}

const normalizeReference = (value) => String(value || '').toUpperCase().replace(/\s+/g, '')

const formatDate = (value) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString('en-ZM', {
        dateStyle: 'medium',
        timeZone: 'Africa/Lusaka',
      })
    : ''

const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString('en-ZM', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Africa/Lusaka',
      })
    : ''

function StatusBadge({ status, label }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] ${
        statusTone[status] || 'border-white/15 bg-white/10 text-white/70'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status] || 'bg-white/60'}`} />
      {label}
    </span>
  )
}

function LookupAside() {
  const steps = [
    { title: 'Your reference code', text: 'The code that starts with ST, shown when you submitted your request.' },
    { title: 'Your email or phone', text: 'The same contact you used on the quotation request.' },
    { title: 'Your quote details', text: 'Amount, payment terms, and current status, for that quote only.' },
  ]

  return (
    <div className="glass-panel p-6 text-white sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-brand-300/30 bg-brand-400/15 text-brand-200">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
            Private by design
          </p>
          <p className="mt-1 text-sm font-bold text-white">Two details before we show anything</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/60">
        A reference code on its own never reveals a quote. We also check the email or phone number
        you used on the request before showing any details.
      </p>
      <ol className="mt-5 space-y-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-[0.66rem] font-bold text-brand-200">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-white/85">{step.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-white/45">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white/50">
        Quote details are only shown after both match. Internal notes and staff comments are never
        included.
      </p>
    </div>
  )
}

function QuoteResult({ quote }) {
  const [copied, setCopied] = useState(false)
  const hasQuoteValues = Boolean(quote.totalAmount || quote.paymentTerms)

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(quote.reference)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="glass-card p-5 sm:p-7" aria-live="polite">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={quote.status} label={quote.statusLabel} />
            <span className="font-mono text-xs font-bold tracking-[0.08em] text-brand-200">
              {quote.reference}
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-white">
            Quote prepared for {quote.name}
          </h2>
          <p className="mt-1 text-xs text-white/40">
            Submitted {formatDateTime(quote.submittedAt)} | Last updated{' '}
            {formatDateTime(quote.updatedAt)}
          </p>
        </div>
        <button
          type="button"
          onClick={copyReference}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/75 transition hover:border-white/30 hover:text-white"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          {copied ? 'Copied' : 'Copy code'}
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-brand-300/30 bg-brand-400/10 px-5 py-4">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand-200">
            Total amount
          </p>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {quote.totalAmount || 'Awaiting quotation'}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/35">
            Current status
          </p>
          <div className="mt-2">
            <StatusBadge status={quote.status} label={quote.statusLabel} />
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/35">
            Budget range
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-white/80">
            <Wallet className="h-4 w-4 text-brand-200" aria-hidden="true" />
            {quote.budget || 'Not specified'}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/35">
            Preferred completion
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-white/80">
            <CalendarDays className="h-4 w-4 text-brand-200" aria-hidden="true" />
            {quote.preferredDate ? formatDate(quote.preferredDate) : 'Flexible'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {quote.services.map((service) => (
          <span
            key={service}
            className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/75"
          >
            {service}
          </span>
        ))}
      </div>

      {quote.projectTitle && (
        <p className="mt-4 text-sm font-bold text-white">{quote.projectTitle}</p>
      )}
      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/60">
        {quote.description}
      </p>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
        <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/35">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Payment terms
        </p>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/70">
          {quote.paymentTerms || 'Payment terms will be confirmed with your quotation.'}
        </p>
      </div>

      {!hasQuoteValues && (
        <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-white/45">
          The amount and payment terms for this quote have not been added yet. Use the WhatsApp
          button below if you need them now.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
        <Button to="/contact" variant="secondary">
          View services and request again
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button href={whatsappLink(`I would like to follow up on my quote, reference ${quote.reference}.`)} variant="whatsapp">
          Ask about this quote
        </Button>
      </div>
    </div>
  )
}

export default function FindQuote() {
  const [searchParams] = useSearchParams()
  const [reference, setReference] = useState(() => normalizeReference(searchParams.get('code')))
  const [contact, setContact] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [quote, setQuote] = useState(null)
  const resultRef = useRef(null)

  const submit = async (event) => {
    event.preventDefault()
    const normalized = normalizeReference(reference)
    const nextErrors = {}
    if (!normalized) nextErrors.reference = 'Enter your quote reference code.'
    if (!contact.trim()) nextErrors.contact = 'Enter the email or phone number you used on the request.'

    setFieldErrors(nextErrors)
    setError('')
    setQuote(null)
    if (Object.keys(nextErrors).length > 0) return

    setReference(normalized)
    setBusy(true)
    try {
      const data = await lookupQuote({ reference: normalized, contact: contact.trim() })
      setQuote(data.quote)
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    } catch (err) {
      if (err.status === 422 && err.details?.errors?.contact) {
        setFieldErrors({ contact: err.details.errors.contact })
      } else {
        setError(err.message)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageMeta
        title="Find My Quote"
        description="Find your SmartTech Digital Centre quote with your reference code and the email or phone number used on the request. See your quote details, total amount, payment terms, and current status."
      />

      <PageHero
        eyebrow="Find my quote"
        title="Check your quote, anytime."
        description="Enter the reference code from your quotation request and the email or phone number you used. We will show the details, total amount, payment terms, and current status for that quote."
        aside={<LookupAside />}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#find-quote-form">
            <Search className="h-4 w-4" aria-hidden="true" />
            Find my quote
          </Button>
          <Button to="/contact" variant="secondary">
            Request a new quote
          </Button>
        </div>
      </PageHero>

      <section id="find-quote-form" className="section scroll-mt-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={submit} noValidate className="glass-panel p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-brand-300/30 bg-brand-400/15 text-brand-200">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-white">Find your quote</h2>
                  <p className="mt-1 text-sm text-white/55">
                    Both details must match the original request.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-reference" className="label">
                    Enter your quote reference code <span className="text-brand-300">*</span>
                  </label>
                  <input
                    id="quote-reference"
                    name="reference"
                    type="text"
                    value={reference}
                    onChange={(event) => {
                      setReference(event.target.value)
                      setFieldErrors((previous) => ({ ...previous, reference: undefined }))
                    }}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck="false"
                    placeholder="ST-20260101-7K3MP"
                    className="field font-mono uppercase tracking-[0.06em]"
                    aria-invalid={Boolean(fieldErrors.reference)}
                    aria-describedby={fieldErrors.reference ? 'quote-reference-error' : undefined}
                    required
                  />
                  {fieldErrors.reference && (
                    <p id="quote-reference-error" className="helper">
                      {fieldErrors.reference}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-contact" className="label">
                    Email or phone number used on the request{' '}
                    <span className="text-brand-300">*</span>
                  </label>
                  <input
                    id="quote-contact"
                    name="contact"
                    type="text"
                    value={contact}
                    onChange={(event) => {
                      setContact(event.target.value)
                      setFieldErrors((previous) => ({ ...previous, contact: undefined }))
                    }}
                    autoComplete="email"
                    placeholder="you@example.com or +260 97 123 4567"
                    className="field"
                    aria-invalid={Boolean(fieldErrors.contact)}
                    aria-describedby={fieldErrors.contact ? 'quote-contact-error' : undefined}
                    required
                  />
                  {fieldErrors.contact && (
                    <p id="quote-contact-error" className="helper">
                      {fieldErrors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-white/40">
                  Spaces and lowercase letters are fine. We match the code automatically.
                </p>
                <Button type="submit" disabled={busy} className="shrink-0">
                  {busy ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Search className="h-4 w-4" aria-hidden="true" />
                  )}
                  {busy ? 'Searching...' : 'Search Quote'}
                </Button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-300/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-50"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}
            </form>

            <div ref={resultRef} className="scroll-mt-24">
              {quote && <QuoteResult quote={quote} />}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-white/50">
                For your privacy, a quote is only shown when the reference code and the email or
                phone number both match the original request. Internal notes and staff comments are
                never shown.
              </p>
            </div>

            {quote && (
              <p className="mt-5 flex items-center gap-2 text-xs text-emerald-200/80">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Quote verified and retrieved securely.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}