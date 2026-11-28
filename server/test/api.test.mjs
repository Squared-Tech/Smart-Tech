import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test, { after, before } from 'node:test'

const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'smarttech-api-'))
process.env.NODE_ENV = 'test'
process.env.DATA_DIR = dataDir
process.env.ADMIN_PASSWORD = 'test-admin-password-2026'
process.env.ADMIN_EMAIL = 'admin@smarttech.test'
process.env.SESSION_SECRET = 'test-session-secret-0123456789'
process.env.NOTIFY_EMAIL = 'quotes@smarttech.test'
process.env.RATE_LIMIT_MAX = '20'
process.env.WHATSAPP_NUMBER = '260763884623'

const { default: app } = await import('../app.js')

let server
let base
let adminCookie
let reference

const startedAt = () => Date.now() - 5000

const basePayload = (overrides = {}) => ({
  name: 'Chanda Mwila',
  email: 'chanda@example.com',
  phone: '+260 977 123 456',
  organisation: 'Mwila Traders',
  services: ['web-design', 'database'],
  projectTitle: 'Company website and stock database',
  description: 'We need a company website with a product catalogue and a simple enquiry form for customers.',
  budget: '5000-15000',
  preferredDate: '',
  companyWebsite: '',
  startedAt: startedAt(),
  ...overrides,
})

const pdfBase64 = Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n').toString('base64')

const post = (url, body, headers = {}) =>
  fetch(base + url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  })

const patch = (url, body, headers = {}) =>
  fetch(base + url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  })

const cookieHeader = () => ({ Cookie: adminCookie })

before(async () => {
  server = http.createServer(app)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve) => server.close(resolve))
  await fs.rm(dataDir, { recursive: true, force: true })
})

test('health endpoint reports file mail mode', async () => {
  const response = await fetch(`${base}/api/health`)
  assert.equal(response.status, 200)
  const body = await response.json()
  assert.equal(body.ok, true)
  assert.equal(body.email, 'file')
  assert.equal(body.emailConfigured, true)
  assert.equal(body.adminConfigured, true)
})

test('rejects empty submissions with field errors', async () => {
  const response = await post('/api/enquiries', {})
  assert.equal(response.status, 422)
  const body = await response.json()
  assert.ok(body.errors.name)
  assert.ok(body.errors.email)
  assert.ok(body.errors.phone)
  assert.ok(body.errors.services)
  assert.ok(body.errors.description)
})

test('accepts a valid enquiry, stores it, and writes both emails', async () => {
  const response = await post('/api/enquiries', {
    ...basePayload(),
    attachment: { name: 'brief.pdf', type: 'application/pdf', data: pdfBase64 },
  })
  assert.equal(response.status, 201)
  const body = await response.json()
  assert.match(body.reference, /^ST-\d{8}-[A-Z0-9]{5}$/)
  assert.equal(body.emails.admin, 'sent')
  assert.equal(body.emails.client, 'sent')
  assert.match(body.whatsappUrl, /^https:\/\/wa\.me\/260763884623\?text=/)
  assert.ok(decodeURIComponent(body.whatsappUrl).includes(body.reference))
  reference = body.reference

  const record = JSON.parse(await fs.readFile(path.join(dataDir, 'enquiries', `${reference}.json`), 'utf8'))
  assert.equal(record.status, 'new')
  assert.deepEqual(record.services, ['web-design', 'database'])
  assert.equal(record.client.email, 'chanda@example.com')
  assert.equal(record.attachment.name, 'brief.pdf')
  assert.ok(record.ipHash)
  assert.ok(!JSON.stringify(record).includes('127.0.0.1'), 'raw IP must not be stored')

  const attachmentPath = path.join(dataDir, 'files', record.attachment.key)
  const attachment = await fs.readFile(attachmentPath)
  assert.match(attachment.toString(), /^%PDF/)

  const outbox = await fs.readdir(path.join(dataDir, 'outbox'))
  assert.equal(outbox.length, 2)
  const messages = await Promise.all(
    outbox.map((file) => fs.readFile(path.join(dataDir, 'outbox', file), 'utf8')),
  )
  assert.ok(messages.some((message) => message.includes('We received your SmartTech quotation')))
  assert.ok(messages.some((message) => message.includes('New quote request')))
  assert.ok(messages.every((message) => message.includes(reference)))
})

test('blocks a duplicate enquiry within the window', async () => {
  const response = await post('/api/enquiries', basePayload())
  assert.equal(response.status, 409)
  const body = await response.json()
  assert.match(body.error, /already received/i)
})

test('rejects a submission that arrives too quickly', async () => {
  const response = await post('/api/enquiries', basePayload({ startedAt: Date.now() - 300, email: 'fast@example.com' }))
  assert.equal(response.status, 422)
  const body = await response.json()
  assert.ok(body.errors.form)
})

test('rejects a filled honeypot', async () => {
  const response = await post('/api/enquiries', basePayload({ companyWebsite: 'https://spam.example', email: 'spam@example.com' }))
  assert.equal(response.status, 400)
})

test('rejects unsupported attachment types', async () => {
  const response = await post('/api/enquiries', basePayload({
    email: 'extension@example.com',
    services: ['research'],
    description: 'Please review this executable file and tell us whether it is safe to use.',
    attachment: { name: 'payload.exe', type: 'application/octet-stream', data: pdfBase64 },
  }))
  assert.equal(response.status, 422)
  const body = await response.json()
  assert.ok(body.errors.attachment)
})

test('locks admin routes without a session', async () => {
  assert.equal((await fetch(`${base}/api/admin/enquiries`)).status, 401)
  assert.equal((await fetch(`${base}/api/admin/enquiries/${reference}`)).status, 401)
  assert.equal((await fetch(`${base}/api/admin/enquiries/${reference}/attachment`)).status, 401)
  assert.equal((await patch(`/api/admin/enquiries/${reference}`, { status: 'quoted' })).status, 401)
})

test('rejects a wrong admin password', async () => {
  const response = await post('/api/admin/login', { email: 'admin@smarttech.test', password: 'wrong-password' })
  assert.equal(response.status, 401)
})

test('signs an admin in and returns the session', async () => {
  const response = await post('/api/admin/login', {
    email: 'admin@smarttech.test',
    password: 'test-admin-password-2026',
  })
  assert.equal(response.status, 200)
  const setCookie = response.headers.get('set-cookie')
  assert.match(setCookie, /st_admin=/)
  assert.match(setCookie, /HttpOnly/)
  assert.match(setCookie, /SameSite=Strict/)
  adminCookie = setCookie.split(';')[0]

  const session = await fetch(`${base}/api/admin/session`, { headers: cookieHeader() })
  assert.equal(session.status, 200)
  assert.equal((await session.json()).email, 'admin@smarttech.test')
})

test('lists and searches enquiries', async () => {
  const all = await fetch(`${base}/api/admin/enquiries`, { headers: cookieHeader() })
  assert.equal(all.status, 200)
  const body = await all.json()
  assert.equal(body.enquiries.length, 1)
  assert.equal(body.enquiries[0].reference, reference)
  assert.deepEqual(body.enquiries[0].services, ['Web Design and Development', 'Database Design and Management'])
  assert.equal(body.enquiries[0].attachment.name, 'brief.pdf')

  const filtered = await fetch(`${base}/api/admin/enquiries?status=new&q=chanda`, { headers: cookieHeader() })
  assert.equal((await filtered.json()).enquiries.length, 1)
  const empty = await fetch(`${base}/api/admin/enquiries?status=completed`, { headers: cookieHeader() })
  assert.equal((await empty.json()).enquiries.length, 0)
})

test('returns the full enquiry record', async () => {
  const response = await fetch(`${base}/api/admin/enquiries/${reference}`, { headers: cookieHeader() })
  assert.equal(response.status, 200)
  const record = await response.json()
  assert.equal(record.reference, reference)
  assert.equal(record.client.organisation, 'Mwila Traders')
  assert.equal(record.notes.length, 0)
  assert.equal(record.timeline.length, 2)
})

test('updates status, follow-up date and notes with an audit trail', async () => {
  const response = await patch(
    `/api/admin/enquiries/${reference}`,
    { status: 'quoted', followUpAt: '2026-12-02', note: 'Quotation sent by email. Follow up on Monday.' },
    cookieHeader(),
  )
  assert.equal(response.status, 200)
  const record = await response.json()
  assert.equal(record.status, 'quoted')
  assert.equal(record.followUpAt, '2026-12-02')
  assert.equal(record.notes.length, 1)
  assert.equal(record.notes[0].text, 'Quotation sent by email. Follow up on Monday.')
  assert.ok(record.timeline.some((entry) => entry.type === 'status'))
  assert.ok(record.timeline.some((entry) => entry.type === 'note'))

  const invalid = await patch(`/api/admin/enquiries/${reference}`, { status: 'lost' }, cookieHeader())
  assert.equal(invalid.status, 422)
})

test('rejects cross-origin admin changes', async () => {
  const response = await patch(
    `/api/admin/enquiries/${reference}`,
    { status: 'completed' },
    { ...cookieHeader(), Origin: 'https://evil.example' },
  )
  assert.equal(response.status, 403)
})

test('downloads the attachment only with a session', async () => {
  const response = await fetch(`${base}/api/admin/enquiries/${reference}/attachment`, { headers: cookieHeader() })
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('content-type'), 'application/pdf')
  assert.match(response.headers.get('content-disposition'), /attachment; filename\*=UTF-8''brief\.pdf/)
  const body = Buffer.from(await response.arrayBuffer())
  assert.match(body.toString(), /^%PDF/)
})

test('resends emails and records the action', async () => {
  const response = await post(`/api/admin/enquiries/${reference}/resend`, {}, cookieHeader())
  assert.equal(response.status, 200)
  const body = await response.json()
  assert.equal(body.emails.admin.status, 'sent')
  assert.equal(body.emails.client.status, 'sent')

  const detail = await fetch(`${base}/api/admin/enquiries/${reference}`, { headers: cookieHeader() })
  const record = await detail.json()
  assert.ok(record.timeline.some((entry) => entry.text.includes('Emails resent')))
})

test('logs out and invalidates the session', async () => {
  const response = await post('/api/admin/logout', {}, cookieHeader())
  assert.equal(response.status, 200)
  const session = await fetch(`${base}/api/admin/session`, { headers: cookieHeader() })
  assert.equal(session.status, 401)
})