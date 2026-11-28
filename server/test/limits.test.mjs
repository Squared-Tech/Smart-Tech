import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test, { after, before } from 'node:test'

const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'smarttech-limits-'))
process.env.NODE_ENV = 'test'
process.env.DATA_DIR = dataDir
process.env.ADMIN_PASSWORD = 'limit-test-password'
process.env.ADMIN_EMAIL = 'admin@smarttech.test'
process.env.SESSION_SECRET = 'limit-test-session-secret'
process.env.RATE_LIMIT_MAX = '3'
process.env.MAX_ATTACHMENT_BYTES = '4194304'

const { default: app } = await import('../app.js')

let server
let base

const startedAt = () => Date.now() - 5000

const payload = (index) => ({
  name: `Client ${index}`,
  email: `client${index}@example.com`,
  phone: '+260 966 000 111',
  organisation: '',
  services: ['it-support'],
  projectTitle: '',
  description: `Request number ${index} for a network setup and ongoing IT support at our office.`,
  budget: '2000-5000',
  preferredDate: '',
  companyWebsite: '',
  startedAt: startedAt(),
})

const submit = (body, headers = {}) =>
  fetch(`${base}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  })

before(async () => {
  server = http.createServer(app)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve) => server.close(resolve))
  await fs.rm(dataDir, { recursive: true, force: true })
})

test('rejects oversized attachments', async () => {
  const big = Buffer.alloc(4.2 * 1024 * 1024, 97).toString('base64')
  const response = await submit({
    ...payload(90),
    attachment: { name: 'large.pdf', type: 'application/pdf', data: big },
  })
  assert.equal(response.status, 422)
  const body = await response.json()
  assert.match(body.errors.attachment, /larger than 4 MB/)
})

test('rate limits repeated submissions from one connection', async () => {
  assert.equal((await submit(payload(1))).status, 201)
  assert.equal((await submit(payload(2))).status, 201)
  const blocked = await submit(payload(3))
  assert.equal(blocked.status, 429)
  assert.ok(Number(blocked.headers.get('retry-after')) > 0)
  const body = await blocked.json()
  assert.match(body.error, /several requests/i)
})

test('rejects tampered admin session cookies', async () => {
  const login = await fetch(`${base}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@smarttech.test', password: 'limit-test-password' }),
  })
  assert.equal(login.status, 200)
  const cookie = login.headers.get('set-cookie').split(';')[0]
  assert.equal((await fetch(`${base}/api/admin/session`, { headers: { Cookie: cookie } })).status, 200)

  const tampered = cookie.slice(0, -2) + (cookie.endsWith('aa') ? 'bb' : 'aa')
  assert.equal((await fetch(`${base}/api/admin/session`, { headers: { Cookie: tampered } })).status, 401)
})

test('throttles repeated admin sign-in failures', async () => {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(`${base}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@smarttech.test', password: `wrong-${attempt}` }),
    })
    assert.equal(response.status, 401)
  }
  const blocked = await fetch(`${base}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@smarttech.test', password: 'limit-test-password' }),
  })
  assert.equal(blocked.status, 429)
})