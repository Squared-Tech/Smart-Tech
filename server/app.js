import { existsSync } from 'node:fs'
import path from 'node:path'
import express from 'express'
import { config } from './config.js'
import { validateAdminPatch, validateEnquiry } from './lib/validation.js'
import {
  findDuplicate,
  getAttachment,
  getEnquiry,
  listEnquiries,
  markDuplicate,
  saveEnquiry,
  updateEnquiry,
} from './lib/storage.js'
import { buildWhatsAppUrl, emailConfigured, sendEnquiryEmails } from './lib/mailer.js'
import {
  adminLogin,
  adminLogout,
  checkOrigin,
  requireAdmin,
} from './lib/auth.js'
import { adminConfigured } from './lib/accounts.js'
import { generateReference, sha256 } from './lib/references.js'
import {
  REFERENCE_RE,
  contactMatches,
  normalizeReference,
  publicQuote,
} from './lib/quoteLookup.js'
import { quoteServiceLabel, statusLabel } from '../src/data/quoteServices.js'

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', true)

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options', 'DENY')
  next()
})

app.use(express.json({ limit: '6mb' }))

const api = express.Router()
api.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  next()
})

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next)

const submissions = new Map()
const quoteLookups = new Map()

function checkLookupLimit(ip) {
  const now = Date.now()
  const recent = (quoteLookups.get(ip) || []).filter(
    (time) => now - time < config.quoteLookup.windowMs,
  )
  if (recent.length >= config.quoteLookup.max) {
    const retryAfter = Math.ceil((config.quoteLookup.windowMs - (now - recent[0])) / 1000)
    quoteLookups.set(ip, recent)
    return { allowed: false, retryAfter }
  }
  recent.push(now)
  quoteLookups.set(ip, recent)
  return { allowed: true }
}

function checkSubmissionLimit(ip) {
  const now = Date.now()
  const recent = (submissions.get(ip) || []).filter((time) => now - time < config.rateLimit.windowMs)
  if (recent.length >= config.rateLimit.max) {
    const retryAfter = Math.ceil((config.rateLimit.windowMs - (now - recent[0])) / 1000)
    submissions.set(ip, recent)
    return { allowed: false, retryAfter }
  }
  recent.push(now)
  submissions.set(ip, recent)
  return { allowed: true }
}

const clientIp = (req) =>
  req.headers['x-nf-client-connection-ip'] ||
  String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
  req.ip ||
  'unknown'

const ipHash = (req) => sha256(`${clientIp(req)}|${config.sessionSecret || 'local'}`).slice(0, 24)

api.get('/health', (req, res) => {
  res.json({
    ok: true,
    email: config.mail.mode,
    emailConfigured: emailConfigured(),
    adminConfigured,
    storage: process.env.NETLIFY_BLOBS_CONTEXT ? 'netlify-blobs' : 'local-files',
  })
})

api.post(
  '/enquiries',
  asyncHandler(async (req, res) => {
    const limit = checkSubmissionLimit(clientIp(req))
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfter))
      return res.status(429).json({
        error: 'We have received several requests from this connection. Please try again later.',
      })
    }

    const result = validateEnquiry(req.body || {})
    if (result.spam) {
      return res.status(400).json({ error: 'We could not verify this submission. Please try again.' })
    }
    if (!result.ok) {
      return res.status(422).json({ errors: result.errors })
    }

    const { values, attachment } = result
    const duplicateHash = sha256(
      [
        values.email,
        values.services.slice().sort().join(','),
        values.description.toLowerCase(),
      ].join('|'),
    )

    const duplicate = await findDuplicate(duplicateHash)
    if (duplicate) {
      return res.status(409).json({
        error:
          'This enquiry was already received a few minutes ago. Please wait for our reply, or continue on WhatsApp.',
      })
    }

    let reference = generateReference()
    for (let attempt = 0; attempt < 5; attempt += 1) {
      if (!(await getEnquiry(reference))) break
      reference = generateReference()
    }

    const now = new Date().toISOString()
    const record = {
      reference,
      createdAt: now,
      updatedAt: now,
      status: 'new',
      source: 'website',
      client: {
        name: values.name,
        email: values.email,
        phone: values.phone,
        organisation: values.organisation,
      },
      services: values.services,
      projectTitle: values.projectTitle,
      description: values.description,
      budget: values.budget,
      preferredDate: values.preferredDate,
      totalAmount: '',
      paymentTerms: '',
      attachment: null,
      followUpAt: null,
      notes: [],
      timeline: [
        {
          at: now,
          type: 'submitted',
          by: 'client',
          text: 'Enquiry submitted through the website.',
        },
      ],
      emails: {},
      ipHash: ipHash(req),
      whatsappUrl: '',
    }
    record.whatsappUrl = buildWhatsAppUrl(record)

    const stored = await saveEnquiry(record, attachment)
    const emails = await sendEnquiryEmails(stored, attachment?.buffer)
    stored.emails = emails
    stored.updatedAt = new Date().toISOString()
    if (emails.admin.status === 'sent' || emails.client.status === 'sent') {
      stored.timeline.push({
        at: stored.updatedAt,
        type: 'email',
        by: 'system',
        text: `Notification email ${emails.admin.status}, client confirmation ${emails.client.status}.`,
      })
    }
    await updateEnquiry(stored)
    await markDuplicate(duplicateHash, reference)

    res.status(201).json({
      reference: stored.reference,
      whatsappUrl: stored.whatsappUrl,
      emailConfigured: emailConfigured(),
      emails: {
        admin: emails.admin.status,
        client: emails.client.status,
      },
    })
  }),
)

api.post(
  '/quotes/lookup',
  asyncHandler(async (req, res) => {
    const limit = checkLookupLimit(clientIp(req))
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfter))
      return res.status(429).json({
        error: 'Too many searches. Please wait a few minutes and try again.',
      })
    }

    const reference = normalizeReference(req.body?.reference)
    const contact = String(req.body?.contact || '').trim()

    if (!contact) {
      return res.status(422).json({
        errors: {
          contact: 'Enter the email or phone number you used on the request.',
        },
      })
    }

    const notFound = () =>
      res.status(404).json({
        error: 'No quote found. Please check your reference code and try again.',
      })

    if (!REFERENCE_RE.test(reference)) return notFound()

    const record = await getEnquiry(reference)
    if (!record || !contactMatches(record, contact)) return notFound()

    res.json({ quote: publicQuote(record) })
  }),
)

api.post('/admin/login', checkOrigin, adminLogin)
api.post('/admin/logout', checkOrigin, adminLogout)
api.get('/admin/session', requireAdmin, (req, res) =>
  res.json({ email: req.admin.email, name: req.admin.name, role: req.admin.role }),
)

api.get(
  '/admin/enquiries',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const status = String(req.query.status || '')
    const query = String(req.query.q || '').trim().toLowerCase()
    let records = await listEnquiries()

    if (status) records = records.filter((record) => record.status === status)
    if (query) {
      records = records.filter((record) => {
        const haystack = [
          record.reference,
          record.client.name,
          record.client.email,
          record.client.phone,
          record.client.organisation,
          record.projectTitle,
          ...record.services.map(quoteServiceLabel),
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(query)
      })
    }

    res.json({
      enquiries: records.map((record) => ({
        reference: record.reference,
        createdAt: record.createdAt,
        status: record.status,
        statusLabel: statusLabel(record.status),
        name: record.client.name,
        email: record.client.email,
        phone: record.client.phone,
        organisation: record.client.organisation,
        services: record.services.map(quoteServiceLabel),
        projectTitle: record.projectTitle,
        followUpAt: record.followUpAt,
        excerpt: record.description.slice(0, 160),
        attachment: record.attachment ? { name: record.attachment.name, size: record.attachment.size } : null,
        emails: record.emails,
      })),
    })
  }),
)

api.get(
  '/admin/enquiries/:reference',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const record = await getEnquiry(req.params.reference)
    if (!record) return res.status(404).json({ error: 'Enquiry not found.' })
    res.json(record)
  }),
)

api.patch(
  '/admin/enquiries/:reference',
  checkOrigin,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const record = await getEnquiry(req.params.reference)
    if (!record) return res.status(404).json({ error: 'Enquiry not found.' })

    const result = validateAdminPatch(req.body || {})
    if (!result.ok) return res.status(422).json({ errors: result.errors })

    const now = new Date().toISOString()
    if (result.patch.status && result.patch.status !== record.status) {
      record.timeline.push({
        at: now,
        type: 'status',
        by: req.admin.name,
        text: `Status changed from ${statusLabel(record.status)} to ${statusLabel(result.patch.status)}.`,
      })
      record.status = result.patch.status
    }
    if (result.patch.followUpAt !== undefined) {
      record.followUpAt = result.patch.followUpAt
      record.timeline.push({
        at: now,
        type: 'follow-up',
        by: req.admin.name,
        text: result.patch.followUpAt
          ? `Follow-up scheduled for ${result.patch.followUpAt}.`
          : 'Follow-up date cleared.',
      })
    }
    if (result.patch.note) {
      record.notes.push({ at: now, by: req.admin.name, text: result.patch.note })
      record.timeline.push({ at: now, type: 'note', by: req.admin.name, text: result.patch.note })
    }
    if (
      result.patch.totalAmount !== undefined ||
      result.patch.paymentTerms !== undefined
    ) {
      const before = JSON.stringify([record.totalAmount || '', record.paymentTerms || ''])
      if (result.patch.totalAmount !== undefined) record.totalAmount = result.patch.totalAmount
      if (result.patch.paymentTerms !== undefined) record.paymentTerms = result.patch.paymentTerms
      const after = JSON.stringify([record.totalAmount || '', record.paymentTerms || ''])
      if (after !== before) {
        record.timeline.push({
          at: now,
          type: 'quote',
          by: req.admin.name,
          text: 'Quotation amount and payment terms updated.',
        })
      }
    }

    record.updatedAt = now
    await updateEnquiry(record)
    res.json(record)
  }),
)

api.get(
  '/admin/enquiries/:reference/attachment',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const record = await getEnquiry(req.params.reference)
    if (!record?.attachment) return res.status(404).json({ error: 'No attachment for this enquiry.' })
    const buffer = await getAttachment(record.attachment.key)
    if (!buffer) return res.status(404).json({ error: 'The attachment could not be found.' })

    res.setHeader('Content-Type', record.attachment.type || 'application/octet-stream')
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(record.attachment.name)}`)
    res.setHeader('Content-Length', String(buffer.length))
    res.send(buffer)
  }),
)

api.post(
  '/admin/enquiries/:reference/resend',
  checkOrigin,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const record = await getEnquiry(req.params.reference)
    if (!record) return res.status(404).json({ error: 'Enquiry not found.' })

    const buffer = record.attachment ? await getAttachment(record.attachment.key) : null
    const emails = await sendEnquiryEmails(record, buffer)
    record.emails = emails
    record.updatedAt = new Date().toISOString()
    record.timeline.push({
      at: record.updatedAt,
      type: 'email',
      by: req.admin.name,
      text: `Emails resent. Notification ${emails.admin.status}, client confirmation ${emails.client.status}.`,
    })
    await updateEnquiry(record)
    res.json({ emails })
  }),
)

api.use((req, res) => res.status(404).json({ error: 'Not found.' }))

app.use(['/api', '/.netlify/functions/api'], api)

const distDir = path.join(config.root, 'dist')
if (!process.env.NETLIFY && existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('index.html')) res.setHeader('Cache-Control', 'no-store')
      },
    }),
  )
  app.get('*', (req, res) => res.sendFile(path.join(distDir, 'index.html')))
}

app.use((error, req, res, next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'The form data is too large. Reduce the attachment size and try again.',
    })
  }
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'The request could not be read. Please try again.' })
  }
  console.error('[api] unhandled error:', error)
  return res.status(500).json({ error: 'Something went wrong. Please try again or use WhatsApp.' })
})

export default app