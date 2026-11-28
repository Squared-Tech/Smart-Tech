import { budgetLabel, quoteServiceLabel, statusLabel } from '../../src/data/quoteServices.js'

export const normalizeReference = (value) =>
  String(value || '').toUpperCase().replace(/\s+/g, '')

export const REFERENCE_RE = /^ST-\d{8}-[0-9A-Z]{5}$/

export const normalizePhone = (value) => {
  let digits = String(value || '').replace(/\D/g, '')
  if (digits.startsWith('260')) digits = digits.slice(3)
  if (digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

export function contactMatches(record, contact) {
  const value = String(contact || '').trim()
  if (!value) return false

  if (value.includes('@')) {
    return record.client.email.toLowerCase() === value.toLowerCase()
  }

  const digits = normalizePhone(value)
  const stored = normalizePhone(record.client.phone)
  return digits.length >= 9 && digits === stored
}

export function publicQuote(record) {
  return {
    reference: record.reference,
    submittedAt: record.createdAt,
    updatedAt: record.updatedAt,
    status: record.status,
    statusLabel: statusLabel(record.status),
    name: record.client.name,
    organisation: record.client.organisation || '',
    services: record.services.map(quoteServiceLabel),
    projectTitle: record.projectTitle || '',
    description: record.description,
    budget: record.budget ? budgetLabel(record.budget) : '',
    preferredDate: record.preferredDate || '',
    totalAmount: record.totalAmount || '',
    paymentTerms: record.paymentTerms || '',
  }
}