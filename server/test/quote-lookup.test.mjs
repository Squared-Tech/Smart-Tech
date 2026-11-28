import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test, { after, before } from 'node:test'

const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'smarttech-lookup-'))
process.env.NODE_ENV = 'test'
process.env.DATA_DIR = dataDir
process.env.ADMIN_PASSWORD = 'test-admin-password-2026'
process.env.ADMIN_EMAIL = 'admin@smarttech.test'
process.env.SESSION_SECRET = 'test-session-secret-0123456789'
process.env.NOTIFY_EMAIL = 'quotes@smarttech.test'
process.env.RATE_LIMIT_MAX = '20'
process.env.QUOTE_LOOKUP_MAX = '12'
process.env.WHATSAPP_NUMBER = '260763884623'

const { default: app } = await import('../app.js')

let server
let base
let adminCookie
let reference

const post = (url, body, headers = {}) =>
  fetch(base + url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  })

const lookup = (body) => post('/api/quotes/lookup', body)

before(async () => {
  server = http.createServer(app)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve) => server.close(resolve))
  await fs.rm(dataDir, { recursive: true, force: true })
})

test('creates a quote request with no amount yet', async () => {
  const response = await post('/api/enquiries', {
    name: 'Lweendo Phiri',
    email: 'lweendo@example.com',
    phone: '+260 977 123 456',
    organisation: '',
    services: ['web-design', 'graphic-design'],
    projectTitle: 'Company website refresh',
    description: 'We need a new company website with a services page and a contact form.',
    budget: '5000-15000',
    preferredDate: '',
    companyWebsite: '',
    startedAt: Date.now() - 5000,
  })
  assert.equal(response.status, 201)
  reference = (await response.json()).reference
  assert.match(reference, /^ST-\d{8}-[A-Z0-9]{5}$/)

  const stored = JSON.parse(
    await fs.readFile(path.join(dataDir, 'enquiries', `${reference}.json`), 'utf8'),
  )
  assert.equal(stored.totalAmount, '')
  assert.equal(stored.paymentTerms, '')
})

test('admin can set the quote amount and payment terms', async () => {
  const login = await post('/api/admin/login', {
    email: 'admin@smarttech.test',
    password: 'test-admin-password-2026',
  })
  assert.equal(login.status, 200)
  adminCookie = login.headers.get('set-cookie').split(';')[0]

  const response = await fetch(`${base}/api/admin/enquiries/${reference}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
    body: JSON.stringify({
      status: 'quoted',
      totalAmount: 'K12,500',
      paymentTerms: '50% deposit on approval, balance on delivery.',
    }),
  })
  assert.equal(response.status, 200)
  const record = await response.json()
  assert.equal(record.totalAmount, 'K12,500')
  assert.equal(record.paymentTerms, '50% deposit on approval, balance on delivery.')
  assert.ok(record.timeline.some((entry) => entry.type === 'quote'))
})

test('finds a quote with lowercase and spaced reference and matching email', async () => {
  const messy = `  ${reference.slice(0, 3).toLowerCase()} ${reference.slice(3).toLowerCase()}  `
  const response = await lookup({ reference: messy, contact: 'LWEENDO@EXAMPLE.COM' })
  assert.equal(response.status, 200)
  const body = await response.json()
  assert.equal(body.quote.reference, reference)
  assert.equal(body.quote.totalAmount, 'K12,500')
  assert.equal(body.quote.paymentTerms, '50% deposit on approval, balance on delivery.')
  assert.equal(body.quote.status, 'quoted')
  assert.equal(body.quote.statusLabel, 'Quoted')
  assert.deepEqual(body.quote.services, [
    'Web Design and Development',
    'Graphic Design and Branding',
  ])
  assert.equal(body.quote.budget, 'K5,000 to K15,000')
  assert.equal(body.quote.name, 'Lweendo Phiri')
})

test('does not reveal private fields in the public response', async () => {
  const response = await lookup({ reference, contact: 'lweendo@example.com' })
  assert.equal(response.status, 200)
  const body = await response.json()
  const serialized = JSON.stringify(body.quote)
  assert.ok(!serialized.includes('ipHash'))
  assert.ok(!serialized.includes('timeline'))
  assert.ok(!serialized.includes('notes'))
  assert.ok(!serialized.includes('attachment'))
  assert.ok(!serialized.includes('emails'))
  assert.ok(!serialized.includes('lweendo@example.com'))
  assert.ok(!serialized.includes('977 123 456'))
})

test('accepts the matching phone number in local format', async () => {
  const response = await lookup({ reference, contact: '0977123456' })
  assert.equal(response.status, 200)
  assert.equal((await response.json()).quote.reference, reference)
})

test('rejects the right code with the wrong contact', async () => {
  const response = await lookup({ reference, contact: 'someone-else@example.com' })
  assert.equal(response.status, 404)
  const body = await response.json()
  assert.equal(body.error, 'No quote found. Please check your reference code and try again.')
})

test('rejects an unknown reference code', async () => {
  const response = await lookup({
    reference: 'ST-20260101-ZZZZZ',
    contact: 'lweendo@example.com',
  })
  assert.equal(response.status, 404)
  assert.equal(
    (await response.json()).error,
    'No quote found. Please check your reference code and try again.',
  )
})

test('rejects a malformed reference code', async () => {
  const response = await lookup({ reference: '../enquiries/x', contact: 'lweendo@example.com' })
  assert.equal(response.status, 404)
})

test('requires a contact for verification', async () => {
  const response = await lookup({ reference, contact: '   ' })
  assert.equal(response.status, 422)
  const body = await response.json()
  assert.ok(body.errors.contact)
})

test('throttles repeated searches', async () => {
  let lastStatus = 200
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const response = await lookup({
      reference: 'ST-20260101-ZZZZZ',
      contact: 'nobody@example.com',
    })
    lastStatus = response.status
    if (lastStatus === 429) {
      assert.ok(response.headers.get('retry-after'))
      break
    }
  }
  assert.equal(lastStatus, 429)
})