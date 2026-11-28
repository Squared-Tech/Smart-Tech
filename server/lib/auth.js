import crypto from 'node:crypto'
import { config } from '../config.js'
import {
  adminConfigured,
  findAdminAccount,
  verifyAdminPassword,
} from './accounts.js'

const b64url = (input) => Buffer.from(input).toString('base64url')

function safeEqual(a, b) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return crypto.timingSafeEqual(left, right)
}

export function createSessionToken(account) {
  if (!config.sessionSecret) return null
  const payload = {
    sub: account.email,
    name: account.name,
    role: account.role,
    exp: Math.floor(Date.now() / 1000) + config.sessionTtlSeconds,
  }
  const body = b64url(JSON.stringify(payload))
  const signature = crypto
    .createHmac('sha256', config.sessionSecret)
    .update(body)
    .digest('base64url')
  return `${body}.${signature}`
}

export function verifySessionToken(token) {
  if (!token || !config.sessionSecret) return null
  const [body, signature] = token.split('.')
  if (!body || !signature) return null
  const expected = crypto
    .createHmac('sha256', config.sessionSecret)
    .update(body)
    .digest('base64url')
  if (!safeEqual(signature, expected)) return null
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
    if (!payload.sub || !payload.exp || payload.exp * 1000 < Date.now()) return null
    return payload
  } catch {
    return null
  }
}

export function parseCookies(header = '') {
  const cookies = {}
  for (const part of header.split(';')) {
    const index = part.indexOf('=')
    if (index === -1) continue
    cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim())
  }
  return cookies
}

const revoked = new Map()

export function revokeSessionToken(token) {
  const session = verifySessionToken(token)
  if (!session) return
  const now = Date.now()
  for (const [entry, exp] of revoked) {
    if (exp * 1000 < now) revoked.delete(entry)
  }
  revoked.set(token, session.exp)
}

const isHttps = (req) =>
  req.secure || String(req.headers['x-forwarded-proto'] || '').split(',')[0] === 'https'

export function setAdminCookie(req, res, token) {
  const parts = [
    `st_admin=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${config.sessionTtlSeconds}`,
  ]
  if (isHttps(req)) parts.push('Secure')
  res.setHeader('Set-Cookie', parts.join('; '))
}

export function clearAdminCookie(req, res) {
  const parts = ['st_admin=', 'Path=/', 'HttpOnly', 'SameSite=Strict', 'Max-Age=0']
  if (isHttps(req)) parts.push('Secure')
  res.setHeader('Set-Cookie', parts.join('; '))
}

export function requireAdmin(req, res, next) {
  const token = parseCookies(req.headers.cookie)['st_admin']
  const session = verifySessionToken(token)
  const account = session ? findAdminAccount(session.sub) : null
  if (!session || !account || revoked.has(token)) {
    return res.status(401).json({ error: 'Please sign in to continue.' })
  }
  req.admin = { email: account.email, name: account.name, role: account.role }
  next()
}

const attempts = new Map()

export function adminLogin(req, res) {
  if (!adminConfigured || !config.sessionSecret) {
    return res.status(503).json({ error: 'Admin access is not configured on this server.' })
  }

  const ip = req.ip || 'unknown'
  const now = Date.now()
  const record = attempts.get(ip)
  if (record && record.resetAt > now && record.count >= 5) {
    return res.status(429).json({ error: 'Too many sign-in attempts. Try again in a few minutes.' })
  }

  const email = String(req.body?.email || '').trim().toLowerCase()
  const password = String(req.body?.password || '')
  const account = findAdminAccount(email)

  if (!verifyAdminPassword(account, password)) {
    const next = record && record.resetAt > now ? record : { count: 0, resetAt: now + 10 * 60 * 1000 }
    next.count += 1
    attempts.set(ip, next)
    return res.status(401).json({ error: 'The email or password is incorrect.' })
  }

  attempts.delete(ip)
  setAdminCookie(req, res, createSessionToken(account))
  res.json({ email: account.email, name: account.name, role: account.role })
}

export function adminLogout(req, res) {
  const token = parseCookies(req.headers.cookie)['st_admin']
  if (token) revokeSessionToken(token)
  clearAdminCookie(req, res)
  res.json({ ok: true })
}

export function checkOrigin(req, res, next) {
  const origin = req.headers.origin
  if (!origin) return next()
  try {
    if (new URL(origin).host !== req.headers.host) {
      return res.status(403).json({ error: 'Request origin was not accepted.' })
    }
  } catch {
    return res.status(403).json({ error: 'Request origin was not accepted.' })
  }
  next()
}