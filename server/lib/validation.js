import path from 'node:path'
import { allowedAttachmentTypes, config } from '../config.js'
import { budgetOptions, quoteServices } from '../../src/data/quoteServices.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const PHONE_RE = /^\+?[0-9()\-\s]{9,26}$/

const cleanText = (value, max) =>
  typeof value === 'string'
    ? value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max)
    : ''

const serviceIds = new Set(quoteServices.map((service) => service.id))
const budgetValues = new Set(budgetOptions.map((option) => option.value))

export function validateEnquiry(body) {
  const errors = {}
  const today = new Date().toISOString().slice(0, 10)
  const latest = new Date(Date.now() + 730 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

  const name = cleanText(body.name, 120)
  const email = cleanText(body.email, 254).toLowerCase()
  const phone = cleanText(body.phone, 40)
  const organisation = cleanText(body.organisation, 160)
  const projectTitle = cleanText(body.projectTitle, 160)
  const description = cleanText(body.description, 5000)
  const budget = cleanText(body.budget, 40)
  const preferredDate = cleanText(body.preferredDate, 10)
  const honeypot = cleanText(body.companyWebsite, 200)
  const startedAt = Number(body.startedAt)

  if (honeypot) return { ok: false, spam: true, errors: {}, values: null, attachment: null }

  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2000) {
    errors.form = 'Please take a moment to review your details, then submit again.'
  }

  if (name.length < 2) errors.name = 'Enter your full name.'
  if (!email) errors.email = 'Enter your email address so we can send a confirmation.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'

  const digits = phone.replace(/\D/g, '')
  if (!phone || !PHONE_RE.test(phone) || digits.length < 9 || digits.length > 15) {
    errors.phone = 'Enter a valid phone or WhatsApp number with 9 to 15 digits.'
  }

  const services = Array.isArray(body.services)
    ? [...new Set(body.services.filter((id) => typeof id === 'string' && serviceIds.has(id)))]
    : []
  if (services.length === 0) errors.services = 'Select at least one service.'
  if (services.length > quoteServices.length) errors.services = 'Select the services you need.'

  if (description.length < 20) {
    errors.description = 'Describe your requirements in at least 20 characters.'
  }

  if (budget && !budgetValues.has(budget)) errors.budget = 'Choose a valid budget option.'

  if (preferredDate) {
    if (!DATE_RE.test(preferredDate) || Number.isNaN(Date.parse(preferredDate))) {
      errors.preferredDate = 'Enter a valid date.'
    } else if (preferredDate < today) {
      errors.preferredDate = 'Choose today or a future date.'
    } else if (preferredDate > latest) {
      errors.preferredDate = 'Choose a date within the next two years.'
    }
  }

  const attachment = validateAttachment(body.attachment, errors)

  return {
    ok: Object.keys(errors).length === 0,
    spam: false,
    errors,
    attachment,
    values: {
      name,
      email,
      phone,
      organisation,
      services,
      projectTitle,
      description,
      budget,
      preferredDate,
    },
  }
}

function validateAttachment(input, errors) {
  if (!input) return null
  const name = cleanText(input.name, 180)
  const data = typeof input.data === 'string' ? input.data.replace(/^data:[^;]+;base64,/, '') : ''

  if (!name || !data) {
    errors.attachment = 'The selected file could not be read. Choose it again or submit without it.'
    return null
  }

  const extension = path.extname(name).slice(1).toLowerCase()
  if (!allowedAttachmentTypes[extension]) {
    errors.attachment = 'Use a PDF, document, spreadsheet, presentation, image, text file, or ZIP.'
    return null
  }

  let buffer
  try {
    buffer = Buffer.from(data, 'base64')
  } catch {
    errors.attachment = 'The selected file could not be read. Choose it again.'
    return null
  }

  if (buffer.length === 0) {
    errors.attachment = 'The selected file is empty.'
    return null
  }
  if (buffer.length > config.maxAttachmentBytes) {
    const limit = Math.round(config.maxAttachmentBytes / (1024 * 1024))
    errors.attachment = `The file is larger than ${limit} MB.`
    return null
  }

  return {
    name,
    type: allowedAttachmentTypes[extension],
    size: buffer.length,
    extension,
    buffer,
  }
}

export function validateAdminPatch(body) {
  const errors = {}
  const statuses = ['new', 'reviewing', 'quoted', 'in-progress', 'completed', 'rejected']
  const patch = {}

  if (body.status !== undefined) {
    if (!statuses.includes(body.status)) errors.status = 'Choose a valid status.'
    else patch.status = body.status
  }

  if (body.followUpAt !== undefined) {
    const value = cleanText(body.followUpAt, 10)
    if (!value) patch.followUpAt = null
    else if (!DATE_RE.test(value) || Number.isNaN(Date.parse(value))) errors.followUpAt = 'Enter a valid follow-up date.'
    else patch.followUpAt = value
  }

  if (body.note !== undefined) {
    const note = cleanText(body.note, 2000)
    if (note) patch.note = note
  }

  if (body.totalAmount !== undefined) {
    patch.totalAmount = cleanText(body.totalAmount, 60)
  }

  if (body.paymentTerms !== undefined) {
    patch.paymentTerms = cleanText(body.paymentTerms, 600)
  }

  return { ok: Object.keys(errors).length === 0, errors, patch }
}