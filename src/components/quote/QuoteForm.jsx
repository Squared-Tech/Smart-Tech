import { useRef, useState } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Paperclip,
  Search,
  Send,
  X,
} from 'lucide-react'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { submitEnquiry } from '../../lib/enquiryApi.js'
import { budgetOptions, quoteServices } from '../../data/quoteServices.js'
import { whatsappLink } from '../../data/site.js'

const MAX_FILE_BYTES = 4 * 1024 * 1024
const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'png', 'jpg', 'jpeg', 'webp', 'zip', 'txt']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  organisation: '',
  services: [],
  projectTitle: '',
  description: '',
  budget: '',
  preferredDate: '',
  companyWebsite: '',
}

const today = () => new Date().toISOString().slice(0, 10)

const readAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '')
    reader.onerror = () => reject(new Error('The file could not be read.'))
    reader.readAsDataURL(file)
  })

const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`

export default function QuoteForm({ initialServices = [] }) {
  const [form, setForm] = useState(() => ({ ...emptyForm, services: initialServices }))
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [sending, setSending] = useState(false)
  const [attachment, setAttachment] = useState(null)
  const [attachmentError, setAttachmentError] = useState('')
  const [confirmation, setConfirmation] = useState(null)
  const panelRef = useRef(null)
  const startedAtRef = useRef(Date.now())

  const clearError = (key) =>
    setErrors((previous) => {
      if (!previous[key]) return previous
      const next = { ...previous }
      delete next[key]
      return next
    })

  const update = (key) => (event) => {
    const value = event.target.value
    setForm((previous) => ({ ...previous, [key]: value }))
    clearError(key)
  }

  const toggleService = (id) => {
    setForm((previous) => ({
      ...previous,
      services: previous.services.includes(id)
        ? previous.services.filter((service) => service !== id)
        : [...previous.services, id],
    }))
    clearError('services')
  }

  const handleFile = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    const extension = file.name.split('.').pop()?.toLowerCase() || ''
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setAttachment(null)
      setAttachmentError('Use a PDF, Word, Excel, PowerPoint, image, text, or ZIP file.')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setAttachment(null)
      setAttachmentError('The file is larger than 4 MB. Choose a smaller file.')
      return
    }

    setAttachment(file)
    setAttachmentError('')
    clearError('attachment')
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!form.email.trim()) next.email = 'Enter your email address so we can send a confirmation.'
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter a valid email address.'

    const digits = form.phone.replace(/\D/g, '')
    if (!form.phone.trim() || digits.length < 9 || digits.length > 15) {
      next.phone = 'Enter a valid phone or WhatsApp number with 9 to 15 digits.'
    }
    if (form.services.length === 0) next.services = 'Select at least one service.'
    if (form.description.trim().length < 20) {
      next.description = 'Describe your requirements in at least 20 characters.'
    }
    if (form.preferredDate && form.preferredDate < today()) {
      next.preferredDate = 'Choose today or a future date.'
    }
    if (attachmentError) next.attachment = attachmentError
    return next
  }

  const focusFirstError = (nextErrors) => {
    const ids = {
      name: 'quote-name',
      email: 'quote-email',
      phone: 'quote-phone',
      services: 'quote-services',
      description: 'quote-description',
      preferredDate: 'quote-preferred-date',
      attachment: 'quote-attachment',
    }
    const first = Object.keys(nextErrors).find((key) => ids[key])
    if (first) document.getElementById(ids[first])?.focus()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError('')
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors)
      return
    }

    setSending(true)
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        organisation: form.organisation.trim(),
        services: form.services,
        projectTitle: form.projectTitle.trim(),
        description: form.description.trim(),
        budget: form.budget,
        preferredDate: form.preferredDate,
        companyWebsite: form.companyWebsite,
        startedAt: startedAtRef.current,
      }

      if (attachment) {
        payload.attachment = {
          name: attachment.name,
          type: attachment.type,
          data: await readAsBase64(attachment),
        }
      }

      const data = await submitEnquiry(payload)
      setConfirmation({ ...data, name: form.name.trim(), email: form.email.trim() })
      setSending(false)
      window.requestAnimationFrame(() =>
        panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      )
    } catch (error) {
      setSending(false)
      const details = error.details?.errors || null
      if (details) {
        setErrors(details)
        if (details.form) setServerError(details.form)
      } else {
        setServerError(error.message)
      }
    }
  }

  const reset = () => {
    setConfirmation(null)
    setForm({ ...emptyForm, services: initialServices })
    setAttachment(null)
    setAttachmentError('')
    setErrors({})
    setServerError('')
    startedAtRef.current = Date.now()
    window.requestAnimationFrame(() =>
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  return (
    <div ref={panelRef} className="glass-panel p-6 sm:p-9">
      {confirmation ? (
        <Confirmation data={confirmation} onReset={reset} />
      ) : (
        <>
          <span className="eyebrow">Request a quote</span>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Tell us about your project.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/60">
            Share what you need below and our team will prepare a clear quotation, usually within
            one business day. Fields marked with an asterisk are required.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
            {serverError && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-300/30 bg-rose-500/10 p-4 text-sm text-rose-50"
              >
                <div className="flex gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
                  <div>
                    <p>{serverError}</p>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-rose-100 underline hover:text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      Continue on WhatsApp instead
                    </a>
                  </div>
                </div>
              </div>
            )}

            <FormSection title="Your details">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="quote-name"
                  label="Full name"
                  required
                  error={errors.name}
                  input={
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your full name"
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'quote-name-error' : undefined}
                      className={`field ${errors.name ? 'field-error' : ''}`}
                    />
                  }
                  errorId="quote-name-error"
                />
                <Field
                  id="quote-email"
                  label="Email address"
                  required
                  error={errors.email}
                  input={
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@example.com"
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'quote-email-error' : undefined}
                      className={`field ${errors.email ? 'field-error' : ''}`}
                    />
                  }
                  errorId="quote-email-error"
                />
                <Field
                  id="quote-phone"
                  label="WhatsApp or phone number"
                  required
                  error={errors.phone}
                  input={
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="+260 97 123 4567"
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                      className={`field ${errors.phone ? 'field-error' : ''}`}
                    />
                  }
                  errorId="quote-phone-error"
                />
                <Field
                  id="quote-organisation"
                  label="Business or organisation"
                  optional
                  input={
                    <input
                      id="quote-organisation"
                      name="organisation"
                      type="text"
                      autoComplete="organization"
                      value={form.organisation}
                      onChange={update('organisation')}
                      placeholder="Optional"
                      className="field"
                    />
                  }
                />
              </div>
            </FormSection>

            <FormSection title="Services required">
              <fieldset
                id="quote-services"
                tabIndex={-1}
                aria-invalid={Boolean(errors.services)}
                aria-describedby={errors.services ? 'quote-services-error' : undefined}
              >
                <legend className="sr-only">Services required</legend>
                <p className="text-xs leading-relaxed text-white/50">
                  Select one or more services. If you are not sure, choose the closest match and
                  explain the rest below.
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {quoteServices.map((service) => {
                    const checked = form.services.includes(service.id)
                    return (
                      <label
                        key={service.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-sm transition focus-within:ring-2 focus-within:ring-brand-300/40 ${
                          checked
                            ? 'border-brand-300/50 bg-brand-400/15 text-white'
                            : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:bg-white/[0.07]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={service.id}
                          checked={checked}
                          onChange={() => toggleService(service.id)}
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                            checked
                              ? 'border-brand-300 bg-brand-500 text-white'
                              : 'border-white/25 bg-white/5 text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-semibold leading-snug">{service.label}</span>
                      </label>
                    )
                  })}
                </div>
                {errors.services && (
                  <p id="quote-services-error" className="helper">
                    {errors.services}
                  </p>
                )}
              </fieldset>
            </FormSection>

            <FormSection title="Project details">
              <div className="space-y-5">
                <Field
                  id="quote-title"
                  label="Project title"
                  optional
                  input={
                    <input
                      id="quote-title"
                      name="projectTitle"
                      type="text"
                      value={form.projectTitle}
                      onChange={update('projectTitle')}
                      placeholder="e.g. Company website and booking system"
                      className="field"
                    />
                  }
                />
                <Field
                  id="quote-description"
                  label="Detailed description of your requirements"
                  required
                  error={errors.description}
                  errorId="quote-description-error"
                  input={
                    <textarea
                      id="quote-description"
                      name="description"
                      rows={6}
                      value={form.description}
                      onChange={update('description')}
                      placeholder="Tell us what you need, who it is for, any features or content involved, and anything we should know."
                      aria-required="true"
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'quote-description-error' : undefined}
                      className={`field resize-y ${errors.description ? 'field-error' : ''}`}
                    />
                  }
                />
              </div>
            </FormSection>

            <FormSection title="Budget and timing">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="quote-budget"
                  label="Estimated budget"
                  optional
                  error={errors.budget}
                  errorId="quote-budget-error"
                  input={
                    <select
                      id="quote-budget"
                      name="budget"
                      value={form.budget}
                      onChange={update('budget')}
                      aria-invalid={Boolean(errors.budget)}
                      aria-describedby={errors.budget ? 'quote-budget-error' : undefined}
                      className={`field ${errors.budget ? 'field-error' : ''}`}
                    >
                      <option value="">Select a range</option>
                      {budgetOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  }
                />
                <Field
                  id="quote-preferred-date"
                  label="Preferred completion date"
                  optional
                  error={errors.preferredDate}
                  errorId="quote-preferred-date-error"
                  input={
                    <input
                      id="quote-preferred-date"
                      name="preferredDate"
                      type="date"
                      min={today()}
                      value={form.preferredDate}
                      onChange={update('preferredDate')}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'quote-preferred-date-error' : undefined}
                      className={`field ${errors.preferredDate ? 'field-error' : ''}`}
                    />
                  }
                />
              </div>
            </FormSection>

            <FormSection title="Attachment">
              <p className="text-xs leading-relaxed text-white/50">
                Optional. Add a brief, reference images, or other requirements. One file, up to 4 MB.
              </p>
              <input
                id="quote-attachment"
                name="attachment"
                type="file"
                className="sr-only"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.zip,.txt"
                onChange={handleFile}
                aria-invalid={Boolean(attachmentError || errors.attachment)}
                aria-describedby={attachmentError ? 'quote-attachment-error' : undefined}
              />
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label
                  htmlFor="quote-attachment"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white/80 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1] focus-within:ring-2 focus-within:ring-brand-300/40"
                >
                  <Paperclip className="h-4 w-4 text-brand-200" aria-hidden="true" />
                  {attachment ? 'Change file' : 'Choose a file'}
                </label>
                <span className="text-xs text-white/40">PDF, Word, Excel, image, ZIP, or text</span>
              </div>
              {attachment && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2.5">
                  <p className="min-w-0 truncate text-xs font-semibold text-white/75">
                    {attachment.name}
                    <span className="ml-2 font-normal text-white/40">{formatSize(attachment.size)}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    aria-label="Remove attachment"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-white/60 transition hover:border-white/30 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              {(attachmentError || errors.attachment) && (
                <p id="quote-attachment-error" className="helper">
                  {attachmentError || errors.attachment}
                </p>
              )}
            </FormSection>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="quote-company-website">Company website</label>
              <input
                id="quote-company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.companyWebsite}
                onChange={update('companyWebsite')}
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-white/45">
                Your details are stored securely and used only to prepare and discuss this
                quotation. A confirmation is sent to your email.
              </p>
              <Button type="submit" className="w-full shrink-0 sm:w-auto" disabled={sending}>
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {sending ? 'Submitting...' : 'Submit quotation request'}
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}

function FormSection({ title, children }) {
  return (
    <section className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
      <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Field({ id, label, required, optional, error, errorId, input }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}{' '}
        {required && <span className="text-brand-300">*</span>}
        {optional && <span className="font-normal text-white/40">(optional)</span>}
      </label>
      {input}
      {error && (
        <p id={errorId} className="helper">
          {error}
        </p>
      )}
    </div>
  )
}

function Confirmation({ data, onReset }) {
  const [copied, setCopied] = useState(false)

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(data.reference)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div role="status" aria-live="polite">
      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-emerald-300/30 bg-emerald-400/15 text-emerald-300">
        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-display text-2xl font-extrabold text-white sm:text-3xl">
        Enquiry received
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/65">
        Thank you, {data.name}. Your quotation request has been received by SmartTech Digital
        Centre and our team is reviewing it.
      </p>

      <div className="mt-6 rounded-2xl border border-brand-300/30 bg-brand-400/10 p-5">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-brand-200">
          Your reference number
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <p className="font-mono text-lg font-bold tracking-[0.1em] text-white sm:text-xl">
            {data.reference}
          </p>
          <button
            type="button"
            onClick={copyReference}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/75 transition hover:border-white/30 hover:text-white"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm font-bold text-white">What happens next</p>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-white/60">
          <li>We review your requirements and confirm the scope.</li>
          <li>We send you a clear quotation, usually within one business day.</li>
          <li>Once you approve, we agree a start date and timeline.</li>
        </ol>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-white/55">
        {data.emails?.client === 'sent'
          ? `A confirmation has been sent to ${data.email}.`
          : `Your enquiry is recorded. We could not send an email confirmation right now, so please use WhatsApp below if you need an immediate reply.`}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {data.whatsappUrl && (
          <a
            href={data.whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#04210F] shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:bg-[#1fbe5b]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Continue on WhatsApp
          </a>
        )}
        <Button
          to={`/find-quote?code=${encodeURIComponent(data.reference)}`}
          variant="secondary"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Find my quote
        </Button>
        <Button type="button" variant="secondary" onClick={onReset}>
          Send another enquiry
        </Button>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-white/40">
        Keep your reference number for follow-up. You can find this quote later on the Find My
        Quote page using this reference and the email or phone number you provided.
      </p>
    </div>
  )
}