import path from 'node:path'
import { fileURLToPath } from 'node:url'

const resolveRoot = () => {
  try {
    return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  } catch {
    return process.cwd()
  }
}

const root = resolveRoot()

const onNetlify =
  Boolean(process.env.NETLIFY) ||
  Boolean(process.env.NETLIFY_BLOBS_CONTEXT) ||
  Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME)
const isProd = process.env.NODE_ENV === 'production' || onNetlify
const smtpHost = process.env.SMTP_HOST || ''

let mailMode = 'file'
if (smtpHost) mailMode = 'smtp'
else if (isProd) mailMode = 'none'

const devSessionSecret = 'smarttech-local-development-session-secret'

export const config = {
  root,
  isProd,
  dataDir: process.env.DATA_DIR || path.join(root, 'server', 'data'),
  publicUrl: process.env.PUBLIC_SITE_URL || 'http://localhost:3001',
  notifyEmail: process.env.NOTIFY_EMAIL || 'chundweisaac@gmail.com',
  adminEmail: process.env.ADMIN_EMAIL || process.env.NOTIFY_EMAIL || 'chundweisaac@gmail.com',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  sessionSecret: process.env.SESSION_SECRET || (isProd ? '' : devSessionSecret),
  whatsappNumber: process.env.WHATSAPP_NUMBER || '260763884623',
  mail: {
    mode: mailMode,
    host: smtpHost,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || `SmartTech Digital Centre <${process.env.SMTP_USER || 'chundweisaac@gmail.com'}>`,
  },
  maxAttachmentBytes: Number(process.env.MAX_ATTACHMENT_BYTES || 4 * 1024 * 1024),
  duplicateWindowMs: Number(process.env.DUPLICATE_WINDOW_MS || 10 * 60 * 1000),
  rateLimit: {
    max: Number(process.env.RATE_LIMIT_MAX || 6),
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60 * 60 * 1000),
  },
  quoteLookup: {
    max: Number(process.env.QUOTE_LOOKUP_MAX || 12),
    windowMs: Number(process.env.QUOTE_LOOKUP_WINDOW_MS || 10 * 60 * 1000),
  },
  sessionTtlSeconds: 8 * 60 * 60,
}

export const allowedAttachmentTypes = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  zip: 'application/zip',
  txt: 'text/plain',
}