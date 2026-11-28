import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  LogOut,
  Mail,
  MessageSquare,
  Paperclip,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx'
import { adminRequest } from '../lib/enquiryApi.js'
import {
  budgetLabel,
  enquiryStatuses,
  quoteServiceLabel,
  statusLabel,
} from '../data/quoteServices.js'

const statusStyles = {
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

const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString('en-ZM', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Africa/Lusaka',
      })
    : ''

const formatDate = (value) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString('en-ZM', {
        dateStyle: 'medium',
        timeZone: 'Africa/Lusaka',
      })
    : ''

const formatSize = (bytes) => {
  if (!bytes) return ''
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] ${
        statusStyles[status] || 'border-white/15 bg-white/10 text-white/70'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status] || 'bg-white/60'}`} />
      {statusLabel(status)}
    </span>
  )
}

function ErrorBanner({ message, onRetry }) {
  if (!message) return null
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-300/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-50">
      <span className="flex items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
        {message}
      </span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="text-xs font-bold underline hover:text-white">
          Try again
        </button>
      )}
    </div>
  )
}

export default function AdminApp() {
  const [session, setSession] = useState(undefined)
  const [booting, setBooting] = useState(true)
  const [toast, setToast] = useState('')

  useEffect(() => {
    let active = true
    adminRequest('/session')
      .then((data) => {
        if (active) setSession(data)
      })
      .catch(() => {
        if (active) setSession(null)
      })
      .finally(() => {
        if (active) setBooting(false)
      })
    return () => {
      active = false
    }
  }, [])

  const notify = useCallback((message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 4000)
  }, [])

  if (booting) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#0C0319] text-white/60">
        <div className="flex items-center gap-3 text-sm">
          <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
          Checking your session...
        </div>
      </div>
    )
  }

  if (!session) {
    return <LoginView onSignedIn={setSession} />
  }

  return (
    <AdminWorkspace
      session={session}
      notify={notify}
      toast={toast}
      onSignedOut={() => setSession(null)}
    />
  )
}

function LoginView({ onSignedIn }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const data = await adminRequest('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      onSignedIn(data)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0319] px-5 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#4C1D95]/40 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to smarttech site
        </Link>

        <div className="rounded-[2rem] border border-white/12 bg-white/[0.05] p-8 shadow-[0_40px_120px_-40px_rgba(76,29,149,0.9)] backdrop-blur-xl">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-brand-300/30 bg-brand-400/15 text-brand-200">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-white">SmartTech admin</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/55">
            Sign in with your authorised SmartTech administrator account to review enquiries.
          </p>

          <form onSubmit={submit} noValidate className="mt-7 space-y-4">
            <ErrorBanner message={error} />
            <div>
              <label htmlFor="admin-email" className="label">
                Admin email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="field"
                placeholder="you@smarttech.com"
                required
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="label">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="field"
                placeholder="Your password"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              {busy ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-5 text-xs leading-relaxed text-white/35">
            Admin access is limited to authorised staff. Sessions expire automatically after eight
            hours.
          </p>
        </div>
      </div>
    </div>
  )
}

function AdminWorkspace({ session, notify, toast, onSignedOut }) {
  const [searchParams] = useSearchParams()
  const [statusFilter, setStatusFilter] = useState('')
  const [query, setQuery] = useState('')
  const [list, setList] = useState([])
  const [listLoading, setListLoading] = useState(true)
  const [listError, setListError] = useState('')
  const [selectedRef, setSelectedRef] = useState(() => searchParams.get('ref') || '')
  const [detail, setDetail] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [busyAction, setBusyAction] = useState('')
  const [note, setNote] = useState('')
  const [quoteDraft, setQuoteDraft] = useState({ totalAmount: '', paymentTerms: '' })

  const loadList = useCallback(async () => {
    setListLoading(true)
    setListError('')
    try {
      const params = new URLSearchParams()
      if (statusFilter) params.set('status', statusFilter)
      if (query.trim()) params.set('q', query.trim())
      const suffix = params.toString() ? `?${params}` : ''
      const data = await adminRequest(`/enquiries${suffix}`)
      setList(data.enquiries || [])
    } catch (err) {
      setListError(err.message)
      if (err.status === 401) onSignedOut()
    } finally {
      setListLoading(false)
    }
  }, [statusFilter, query, onSignedOut])

  useEffect(() => {
    const timer = window.setTimeout(loadList, query ? 300 : 0)
    return () => window.clearTimeout(timer)
  }, [loadList, query])

  const loadDetail = useCallback(
    async (reference) => {
      if (!reference) {
        setDetail(null)
        return
      }
      setDetailLoading(true)
      setDetailError('')
      try {
        setDetail(await adminRequest(`/enquiries/${reference}`))
      } catch (err) {
        setDetailError(err.message)
        if (err.status === 401) onSignedOut()
      } finally {
        setDetailLoading(false)
      }
    },
    [onSignedOut],
  )

  useEffect(() => {
    if (selectedRef) loadDetail(selectedRef)
  }, [selectedRef, loadDetail])

  useEffect(() => {
    if (!detail) return
    setQuoteDraft({
      totalAmount: detail.totalAmount || '',
      paymentTerms: detail.paymentTerms || '',
    })
  }, [detail?.reference])

  const applyPatch = async (payload, actionKey, message) => {
    setBusyAction(actionKey)
    setDetailError('')
    try {
      const updated = await adminRequest(`/enquiries/${selectedRef}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      })
      setDetail(updated)
      setList((previous) =>
        previous.map((item) =>
          item.reference === updated.reference
            ? { ...item, status: updated.status, statusLabel: statusLabel(updated.status), followUpAt: updated.followUpAt }
            : item,
        ),
      )
      notify(message)
      return true
    } catch (err) {
      setDetailError(err.message)
      if (err.status === 401) onSignedOut()
      return false
    } finally {
      setBusyAction('')
    }
  }

  const addNote = async (event) => {
    event.preventDefault()
    if (!note.trim()) return
    const added = await applyPatch({ note: note.trim() }, 'note', 'Note added to the enquiry.')
    if (added) setNote('')
  }

  const saveQuote = async (event) => {
    event.preventDefault()
    await applyPatch(
      {
        totalAmount: quoteDraft.totalAmount.trim(),
        paymentTerms: quoteDraft.paymentTerms.trim(),
      },
      'quote',
      'Quotation details saved.',
    )
  }

  const resendEmails = async () => {
    setBusyAction('resend')
    setDetailError('')
    try {
      const result = await adminRequest(`/enquiries/${selectedRef}/resend`, { method: 'POST' })
      setDetail((previous) => ({ ...previous, emails: result.emails }))
      notify('Notification and confirmation emails were resent.')
    } catch (err) {
      setDetailError(err.message)
      if (err.status === 401) onSignedOut()
    } finally {
      setBusyAction('')
    }
  }

  const signOut = async () => {
    try {
      await adminRequest('/logout', { method: 'POST' })
    } catch {
      // Cookie is cleared on the server; sign out locally even if the call fails.
    }
    onSignedOut()
  }

  return (
    <div className="min-h-screen bg-[#0C0319] text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#7C3AED]/15 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#4C1D95]/25 blur-[130px]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0C0319]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-brand-300/30 bg-brand-400/15 text-brand-200">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">SmartTech enquiries</p>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/35">Admin dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden max-w-[16rem] truncate text-xs text-white/40 md:block" title={session.email}>
              {session.name}
            </span>
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white/70 transition hover:border-white/30 hover:text-white sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View site
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white/70 transition hover:border-white/30 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8">
        {toast && (
          <div
            role="status"
            className="fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-100 shadow-xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            {toast}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(320px,390px)_minmax(0,1fr)]">
          <section className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h1 className="font-display text-xl font-extrabold">Client enquiries</h1>
                <p className="mt-1 text-xs text-white/40">
                  {listLoading ? 'Loading...' : `${list.length} enquir${list.length === 1 ? 'y' : 'ies'} shown`}
                </p>
              </div>
              <button
                type="button"
                onClick={loadList}
                disabled={listLoading}
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/[0.05] text-white/60 transition hover:border-white/30 hover:text-white disabled:opacity-40"
                aria-label="Refresh enquiry list"
              >
                <RefreshCw className={`h-4 w-4 ${listLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search enquiries"
                  aria-label="Search enquiries"
                  className="field pl-10"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setStatusFilter('')}
                  className={`rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition ${
                    statusFilter === ''
                      ? 'border-brand-300/50 bg-brand-400/20 text-white'
                      : 'border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white'
                  }`}
                >
                  All
                </button>
                {enquiryStatuses.map((status) => (
                  <button
                    key={status.value}
                    type="button"
                    onClick={() => setStatusFilter(status.value)}
                    className={`rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition ${
                      statusFilter === status.value
                        ? 'border-brand-300/50 bg-brand-400/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <ErrorBanner message={listError} onRetry={loadList} />
              {!listLoading && !listError && list.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/15 px-4 py-10 text-center">
                  <FileText className="mx-auto h-6 w-6 text-white/25" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-white/60">No enquiries match</p>
                  <p className="mt-1 text-xs text-white/35">New website enquiries appear here automatically.</p>
                </div>
              )}
              {list.map((item) => (
                <button
                  key={item.reference}
                  type="button"
                  onClick={() => setSelectedRef(item.reference)}
                  className={`w-full min-w-0 rounded-2xl border px-4 py-3.5 text-left transition ${
                    selectedRef === item.reference
                      ? 'border-brand-300/50 bg-brand-400/15'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.72rem] font-bold tracking-[0.06em] text-brand-200">
                      {item.reference}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-2 truncate text-sm font-bold text-white">{item.name}</p>
                  <p className="truncate text-xs text-white/45">
                    {item.organisation || item.email}
                  </p>
                  <p className="mt-1.5 truncate text-xs text-white/40">{item.services.join(', ')}</p>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[0.68rem] text-white/35">
                    <span>{formatDateTime(item.createdAt)}</span>
                    <span className="flex items-center gap-2">
                      {item.attachment && (
                        <span className="inline-flex items-center gap-1" title="Has an attachment">
                          <Paperclip className="h-3 w-3" aria-hidden="true" />
                        </span>
                      )}
                      {item.followUpAt && (
                        <span className="inline-flex items-center gap-1 text-amber-200/70" title={`Follow up ${formatDate(item.followUpAt)}`}>
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {formatDate(item.followUpAt)}
                        </span>
                      )}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="min-w-0">
            {!selectedRef && (
              <div className="grid min-h-[24rem] place-items-center rounded-3xl border border-dashed border-white/12 bg-white/[0.02] p-8 text-center">
                <div>
                  <MessageSquare className="mx-auto h-8 w-8 text-white/20" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-lg font-extrabold text-white/70">Select an enquiry</h2>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/40">
                    Choose an enquiry from the list to see the client details, requirements,
                    attachments, notes, and follow-up actions.
                  </p>
                </div>
              </div>
            )}

            {selectedRef && (
              <div className="space-y-4">
                {detailError && <ErrorBanner message={detailError} onRetry={() => loadDetail(selectedRef)} />}
                {detailLoading && !detail && (
                  <div className="grid min-h-[24rem] place-items-center rounded-3xl border border-white/10 bg-white/[0.03]">
                    <RefreshCw className="h-5 w-5 animate-spin text-white/40" aria-hidden="true" />
                  </div>
                )}
                {detail && detail.reference === selectedRef && (
                  <>
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status={detail.status} />
                            <span className="font-mono text-xs font-bold tracking-[0.08em] text-brand-200">
                              {detail.reference}
                            </span>
                          </div>
                          <h2 className="mt-3 font-display text-2xl font-extrabold text-white">
                            {detail.client.name}
                          </h2>
                          <p className="mt-1 text-xs text-white/40">
                            Submitted {formatDateTime(detail.createdAt)} | Updated {formatDateTime(detail.updatedAt)}
                          </p>
                        </div>
                        {detail.whatsappUrl && (
                          <a
                            href={detail.whatsappUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-[#04210F] transition hover:bg-[#1fbe5b]"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            Open in WhatsApp
                          </a>
                        )}
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <a
                          href={`mailto:${detail.client.email}`}
                          className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/75 transition hover:border-white/25 hover:text-white"
                        >
                          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                          <span className="min-w-0 break-all">{detail.client.email}</span>
                        </a>
                        <a
                          href={`tel:${detail.client.phone.replace(/[^+\d]/g, '')}`}
                          className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/75 transition hover:border-white/25 hover:text-white"
                        >
                          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                          <span>{detail.client.phone}</span>
                        </a>
                        {detail.client.organisation && (
                          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/75 sm:col-span-2">
                            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                            <span>{detail.client.organisation}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                      <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                        Request details
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {detail.services.map((id) => (
                          <span key={id} className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/75">
                            {quoteServiceLabel(id)}
                          </span>
                        ))}
                      </div>
                      {detail.projectTitle && (
                        <p className="mt-4 text-sm font-bold text-white">{detail.projectTitle}</p>
                      )}
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/65">
                        {detail.description}
                      </p>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/35">Budget</p>
                          <p className="mt-1 text-sm font-semibold text-white/80">
                            {detail.budget ? budgetLabel(detail.budget) : 'Not specified'}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/35">Preferred completion</p>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-white/80">
                            <CalendarDays className="h-4 w-4 text-brand-200" aria-hidden="true" />
                            {detail.preferredDate ? formatDate(detail.preferredDate) : 'Flexible'}
                          </p>
                        </div>
                      </div>

                      {detail.attachment ? (
                        <a
                          href={`/api/admin/enquiries/${detail.reference}/attachment`}
                          className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-white/75 transition hover:border-white/30 hover:text-white"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <Paperclip className="h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                            <span className="truncate">{detail.attachment.name}</span>
                            <span className="shrink-0 text-xs text-white/35">{formatSize(detail.attachment.size)}</span>
                          </span>
                          <Download className="h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-3 text-xs text-white/35">No attachment was included.</p>
                      )}
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                      <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                        Quotation
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/40">
                        Shown to the client on the Find My Quote page after they verify their
                        reference code and contact.
                      </p>
                      <form onSubmit={saveQuote} className="mt-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label htmlFor="admin-total" className="label">
                              Total amount
                            </label>
                            <input
                              id="admin-total"
                              type="text"
                              value={quoteDraft.totalAmount}
                              onChange={(event) =>
                                setQuoteDraft((previous) => ({
                                  ...previous,
                                  totalAmount: event.target.value,
                                }))
                              }
                              placeholder="e.g. K12,500"
                              className="field"
                            />
                          </div>
                          <div>
                            <label htmlFor="admin-payment-terms" className="label">
                              Payment terms
                            </label>
                            <textarea
                              id="admin-payment-terms"
                              rows={3}
                              value={quoteDraft.paymentTerms}
                              onChange={(event) =>
                                setQuoteDraft((previous) => ({
                                  ...previous,
                                  paymentTerms: event.target.value,
                                }))
                              }
                              placeholder="e.g. 50% deposit on approval, balance on delivery."
                              className="field resize-y"
                            />
                          </div>
                        </div>
                        <div className="mt-3 flex justify-end">
                          <Button
                            type="submit"
                            disabled={busyAction === 'quote'}
                            className="px-5 py-2.5 text-xs"
                          >
                            {busyAction === 'quote' ? 'Saving...' : 'Save quotation'}
                          </Button>
                        </div>
                      </form>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                      <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                        Follow-up
                      </h3>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="admin-status" className="label">
                            Status
                          </label>
                          <select
                            id="admin-status"
                            value={detail.status}
                            disabled={busyAction === 'status'}
                            onChange={(event) =>
                              applyPatch({ status: event.target.value }, 'status', 'Status updated.')
                            }
                            className="field"
                          >
                            {enquiryStatuses.map((status) => (
                              <option key={status.value} value={status.value}>
                                {status.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="admin-followup" className="label">
                            Follow-up date
                          </label>
                          <input
                            id="admin-followup"
                            type="date"
                            value={detail.followUpAt || ''}
                            disabled={busyAction === 'follow-up'}
                            onChange={(event) =>
                              applyPatch(
                                { followUpAt: event.target.value },
                                'follow-up',
                                event.target.value ? 'Follow-up date saved.' : 'Follow-up date cleared.',
                              )
                            }
                            className="field"
                          />
                        </div>
                      </div>

                      <form onSubmit={addNote} className="mt-4">
                        <label htmlFor="admin-note" className="label">
                          Internal note
                        </label>
                        <textarea
                          id="admin-note"
                          rows={3}
                          value={note}
                          onChange={(event) => setNote(event.target.value)}
                          placeholder="Add an internal note. Only SmartTech administrators can see this."
                          className="field resize-y"
                        />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <Button type="submit" disabled={busyAction === 'note' || !note.trim()} className="px-5 py-2.5 text-xs">
                            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                            {busyAction === 'note' ? 'Saving...' : 'Add note'}
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={resendEmails}
                            disabled={busyAction === 'resend'}
                            className="px-5 py-2.5 text-xs"
                          >
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                            {busyAction === 'resend' ? 'Resending...' : 'Resend emails'}
                          </Button>
                        </div>
                      </form>

                      <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-3 text-[0.68rem] text-white/40">
                        <span>Admin notification: {detail.emails?.admin?.status || 'not sent'}</span>
                        <span>Client confirmation: {detail.emails?.client?.status || 'not sent'}</span>
                      </div>
                    </div>

                    {detail.notes.length > 0 && (
                      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                        <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                          Internal notes
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {detail.notes.map((entry) => (
                            <li key={`${entry.at}-${entry.text}`} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                              <p className="text-sm leading-relaxed text-white/70">{entry.text}</p>
                              <p className="mt-1.5 text-[0.65rem] text-white/30">{formatDateTime(entry.at)}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                      <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-200">
                        Activity
                      </h3>
                      <ol className="mt-3 space-y-3">
                        {[...detail.timeline].reverse().map((entry, index) => (
                          <li key={`${entry.at}-${index}`} className="flex gap-3">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                            <div>
                              <p className="text-sm leading-relaxed text-white/65">{entry.text}</p>
                              <p className="mt-0.5 text-[0.65rem] text-white/30">
                                {formatDateTime(entry.at)} | {entry.by}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}