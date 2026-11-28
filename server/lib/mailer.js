import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import nodemailer from 'nodemailer'
import { config } from '../config.js'
import { budgetLabel, quoteServiceLabel } from '../../src/data/quoteServices.js'

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const formatDay = (value) => {
  if (!value) return 'Not specified'
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', {
    timeZone: 'Africa/Lusaka',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const formatDate = (value) => {
  if (!value) return 'Not specified'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-GB', {
    timeZone: 'Africa/Lusaka',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function buildWhatsAppUrl(record) {
  const services = record.services.map(quoteServiceLabel).join(', ')
  const lines = [
    'Hello SmartTech Digital Centre, this is a website quotation request.',
    `Reference: ${record.reference}`,
    `Name: ${record.client.name}`,
    `Services: ${services}`,
    record.projectTitle ? `Project: ${record.projectTitle}` : null,
    '',
    record.description.length > 600 ? `${record.description.slice(0, 600)}...` : record.description,
  ].filter((line) => line !== null)
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}

export const emailConfigured = () => config.mail.mode !== 'none'

let transport = null
function getTransport() {
  if (config.mail.mode === 'none') return null
  if (transport) return transport
  if (config.mail.mode === 'smtp') {
    transport = nodemailer.createTransport({
      host: config.mail.host,
      port: config.mail.port,
      secure: config.mail.secure,
      auth: config.mail.user ? { user: config.mail.user, pass: config.mail.pass } : undefined,
    })
  } else {
    transport = nodemailer.createTransport({
      streamTransport: true,
      buffer: true,
      newline: 'unix',
    })
  }
  return transport
}

async function deliver(message) {
  const activeTransport = getTransport()
  if (!activeTransport) {
    return { status: 'failed', error: 'Email is not configured on this server.' }
  }

  try {
    const info = await activeTransport.sendMail({ from: config.mail.from, ...message })
    if (config.mail.mode === 'file') {
      const outbox = path.join(config.dataDir, 'outbox')
      await fs.mkdir(outbox, { recursive: true })
      const safeTo = message.to.replace(/[^a-z0-9@._-]/gi, '_').slice(0, 60)
      const file = path.join(
        outbox,
        `${Date.now()}-${crypto.randomBytes(3).toString('hex')}-${safeTo}.eml`,
      )
      await fs.writeFile(file, info.message)
    }
    return { status: 'sent', id: info.messageId || null }
  } catch (error) {
    return { status: 'failed', error: error.message || 'Email delivery failed.' }
  }
}

const brandHeader = `
  <div style="background:linear-gradient(135deg,#6D28D9,#8B5CF6);padding:26px 30px;">
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#ffffff;letter-spacing:0.4px;">SmartTech Digital Centre</p>
    <p style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#EDE9FE;">Smart Digital Solutions. Real Business Growth.</p>
  </div>`

const emailShell = (title, body) => `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f4f1fb;font-family:Arial,Helvetica,sans-serif;color:#241436;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5def5;">
    ${brandHeader}
    <div style="padding:28px 30px;">
      <h1 style="margin:0 0 14px;font-size:20px;line-height:1.3;color:#2A0F55;">${title}</h1>
      ${body}
    </div>
    <div style="padding:18px 30px;background:#faf8ff;border-top:1px solid #eee7fb;">
      <p style="margin:0;font-size:11px;line-height:1.6;color:#7c6f92;">SmartTech Digital Centre. Representatives serving Chibombo, Kabwe, Lusaka, and Ndola, and clients across Zambia.</p>
      <p style="margin:6px 0 0;font-size:11px;color:#7c6f92;">This message was sent from the SmartTech website enquiry system.</p>
    </div>
  </div>
</body></html>`

const row = (label, value) => {
  if (!value) return ''
  return `<tr>
    <td style="padding:7px 12px 7px 0;font-size:12px;color:#7c6f92;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td>
    <td style="padding:7px 0;font-size:13px;color:#241436;vertical-align:top;">${value}</td>
  </tr>`
}

export async function sendEnquiryEmails(record, attachmentBuffer) {
  const whatsappUrl = record.whatsappUrl || buildWhatsAppUrl(record)
  const services = record.services.map(quoteServiceLabel)
  const adminLink = `${config.publicUrl}/admin?ref=${encodeURIComponent(record.reference)}`
  const lookupLink = `${config.publicUrl}/find-quote?code=${encodeURIComponent(record.reference)}`
  const submitted = formatDate(record.createdAt)
  const attachmentMeta = record.attachment
    ? `${escapeHtml(record.attachment.name)} (${Math.round(record.attachment.size / 1024)} KB)`
    : ''

  const adminHtml = emailShell(
    `New quote request: ${escapeHtml(record.reference)}`,
    `<p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#4a3a63;">A new quotation request was submitted through the SmartTech website on ${escapeHtml(submitted)}.</p>
     <table role="presentation" style="border-collapse:collapse;width:100%;margin:0 0 16px;">
       ${row('Reference', `<strong>${escapeHtml(record.reference)}</strong>`)}
       ${row('Name', escapeHtml(record.client.name))}
       ${row('Organisation', escapeHtml(record.client.organisation))}
       ${row('Email', `<a href="mailto:${escapeHtml(record.client.email)}" style="color:#6D28D9;">${escapeHtml(record.client.email)}</a>`)}
       ${row('Phone / WhatsApp', escapeHtml(record.client.phone))}
       ${row('Services', services.map(escapeHtml).join('<br>'))}
       ${row('Project title', escapeHtml(record.projectTitle))}
       ${row('Estimated budget', escapeHtml(record.budget ? budgetLabel(record.budget) : ''))}
       ${row('Preferred completion', escapeHtml(record.preferredDate ? formatDay(record.preferredDate) : ''))}
       ${row('Attachment', attachmentMeta)}
     </table>
     <div style="background:#faf8ff;border:1px solid #eee7fb;border-radius:12px;padding:14px 16px;margin:0 0 18px;">
       <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#6D28D9;text-transform:uppercase;letter-spacing:0.08em;">Requirements</p>
       <p style="margin:0;font-size:13px;line-height:1.6;color:#3b2b55;white-space:pre-wrap;">${escapeHtml(record.description)}</p>
     </div>
     <p style="margin:0 0 18px;">
       <a href="${escapeHtml(adminLink)}" style="display:inline-block;background:#7C3AED;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:12px 20px;border-radius:999px;">Open in the admin dashboard</a>
     </p>
     <p style="margin:0;font-size:12px;color:#7c6f92;">Reply directly to this email to reach ${escapeHtml(record.client.name)}.</p>`,
  )

  const adminText = [
    `New quote request: ${record.reference}`,
    `Submitted: ${submitted}`,
    '',
    `Name: ${record.client.name}`,
    record.client.organisation ? `Organisation: ${record.client.organisation}` : null,
    `Email: ${record.client.email}`,
    `Phone / WhatsApp: ${record.client.phone}`,
    `Services: ${services.join(', ')}`,
    record.projectTitle ? `Project title: ${record.projectTitle}` : null,
    record.budget ? `Estimated budget: ${budgetLabel(record.budget)}` : null,
    record.preferredDate ? `Preferred completion: ${formatDay(record.preferredDate)}` : null,
    record.attachment ? `Attachment: ${record.attachment.name}` : null,
    '',
    'Requirements:',
    record.description,
    '',
    `Admin dashboard: ${adminLink}`,
  ]
    .filter((line) => line !== null)
    .join('\n')

  const clientHtml = emailShell(
    'We received your quotation request',
    `<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#4a3a63;">Hello ${escapeHtml(record.client.name)},</p>
     <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#4a3a63;">Thank you for contacting SmartTech Digital Centre. Your enquiry has been received and our team is reviewing it.</p>
     <div style="background:#f3edff;border:1px solid #ddd0f7;border-radius:12px;padding:16px;margin:0 0 18px;text-align:center;">
       <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#6D28D9;text-transform:uppercase;letter-spacing:0.12em;">Your reference number</p>
       <p style="margin:0;font-size:20px;font-weight:700;color:#2A0F55;letter-spacing:1px;">${escapeHtml(record.reference)}</p>
     </div>
     <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#2A0F55;">What happens next</p>
     <ol style="margin:0 0 18px;padding-left:20px;font-size:13px;line-height:1.7;color:#4a3a63;">
       <li>We review your requirements and confirm the scope.</li>
       <li>We send you a clear quotation, usually within one business day.</li>
       <li>Once you approve, we agree a start date and timeline.</li>
     </ol>
     <table role="presentation" style="border-collapse:collapse;width:100%;margin:0 0 18px;">
       ${row('Services', services.map(escapeHtml).join('<br>'))}
       ${row('Project title', escapeHtml(record.projectTitle))}
       ${row('Budget', escapeHtml(record.budget ? budgetLabel(record.budget) : ''))}
       ${row('Preferred completion', escapeHtml(record.preferredDate ? formatDay(record.preferredDate) : ''))}
     </table>
     <p style="margin:0 0 18px;">
       <a href="${escapeHtml(whatsappUrl)}" style="display:inline-block;background:#25D366;color:#04210F;text-decoration:none;font-size:13px;font-weight:700;padding:12px 20px;border-radius:999px;">Continue on WhatsApp</a>
     </p>
     <div style="background:#faf8ff;border:1px solid #eee7fb;border-radius:12px;padding:14px 16px;margin:0 0 18px;">
       <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#2A0F55;">Check your quote later</p>
       <p style="margin:0 0 10px;font-size:12px;line-height:1.6;color:#4a3a63;">Use your reference number with the email or phone number you provided to see your quote details, amount, payment terms, and current status.</p>
       <a href="${escapeHtml(lookupLink)}" style="display:inline-block;background:#7C3AED;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:10px 16px;border-radius:999px;">Find my quote</a>
     </div>
     <p style="margin:0;font-size:12px;line-height:1.6;color:#7c6f92;">If you need to add anything, reply to this email or message us on WhatsApp and quote your reference number. Please keep this reference for your records.</p>`,
  )

  const clientText = [
    `Hello ${record.client.name},`,
    '',
    'Thank you for contacting SmartTech Digital Centre. Your enquiry has been received and our team is reviewing it.',
    '',
    `Your reference number: ${record.reference}`,
    '',
    'What happens next:',
    '1. We review your requirements and confirm the scope.',
    '2. We send you a clear quotation, usually within one business day.',
    '3. Once you approve, we agree a start date and timeline.',
    '',
    `Services: ${services.join(', ')}`,
    record.projectTitle ? `Project title: ${record.projectTitle}` : null,
    record.budget ? `Budget: ${budgetLabel(record.budget)}` : null,
    record.preferredDate ? `Preferred completion: ${formatDay(record.preferredDate)}` : null,
    '',
    `Continue on WhatsApp: ${whatsappUrl}`,
    '',
    'Check your quote later:',
    lookupLink,
    'Use your reference number with the email or phone number you provided to see your quote details, amount, payment terms, and current status.',
    '',
    'If you need to add anything, reply to this email or message us on WhatsApp and quote your reference number.',
  ]
    .filter((line) => line !== null)
    .join('\n')

  const attachments = record.attachment && attachmentBuffer
    ? [
        {
          filename: record.attachment.name,
          content: attachmentBuffer,
          contentType: record.attachment.type,
        },
      ]
    : []

  const [admin, client] = await Promise.all([
    deliver({
      to: config.notifyEmail,
      replyTo: record.client.email,
      subject: `New quote request ${record.reference}: ${services.slice(0, 2).join(', ')}${services.length > 2 ? ' +' + (services.length - 2) : ''}`,
      text: adminText,
      html: adminHtml,
      attachments,
    }),
    deliver({
      to: record.client.email,
      replyTo: config.notifyEmail,
      subject: `We received your SmartTech quotation request (${record.reference})`,
      text: clientText,
      html: clientHtml,
    }),
  ])

  return { admin, client }
}