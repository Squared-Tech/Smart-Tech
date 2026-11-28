import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test, { after, before } from 'node:test'

const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'smarttech-accounts-'))
process.env.NODE_ENV = 'production'
process.env.DATA_DIR = dataDir
process.env.SESSION_SECRET = 'test-session-secret-multi-account'
process.env.PUBLIC_SITE_URL = 'http://localhost:3001'
delete process.env.ADMIN_PASSWORD
delete process.env.ADMIN_EMAIL
delete process.env.ADMIN_ACCOUNTS
delete process.env.SMTP_HOST

const sharedPassword = 'test-shared-password'
const makeAccount = (name, email) => {
  const salt = crypto.randomBytes(16).toString('hex')
  return {
    name,
    email,
    role: 'Administrator',
    salt,
    hash: crypto.scryptSync(sharedPassword, salt, 64).toString('hex'),
  }
}

await fs.writeFile(
  path.join(dataDir, 'admins.json'),
  JSON.stringify([makeAccount('Danny Mwansa', 'danny@smarttech'), makeAccount('Brian Mwape', 'brian@smarttech')]),
)

const { default: app } = await import('../app.js')

let server
let base
let dannyCookie

const login = (email, password) =>
  fetch(`${base}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

const cookieFrom = (response) => {
  const header = response.headers.get('set-cookie') || ''
  return header.split(';')[0]
}

before(async () => {
  server = http.createServer(app)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve) => server.close(resolve))
  await fs.rm(dataDir, { recursive: true, force: true })
})

test('health reports admin accounts as configured', async () => {
  const response = await fetch(`${base}/api/health`)
  assert.equal(response.status, 200)
  assert.equal((await response.json()).adminConfigured, true)
})

test('each account can sign in and receives its own identity', async () => {
  for (const [email, name] of [
    ['danny@smarttech', 'Danny Mwansa'],
    ['brian@smarttech', 'Brian Mwape'],
  ]) {
    const response = await login(email, sharedPassword)
    assert.equal(response.status, 200)
    const body = await response.json()
    assert.equal(body.email, email)
    assert.equal(body.name, name)
    assert.ok(cookieFrom(response))
  }
})

test('rejects a wrong password and an unknown email', async () => {
  assert.equal((await login('danny@smarttech', 'not-the-password')).status, 401)
  assert.equal((await login('stranger@smarttech', sharedPassword)).status, 401)
})

test('a signed-in account can read protected enquiries', async () => {
  const response = await login('danny@smarttech', sharedPassword)
  dannyCookie = cookieFrom(response)
  const list = await fetch(`${base}/api/admin/enquiries`, { headers: { Cookie: dannyCookie } })
  assert.equal(list.status, 200)
})

test('logout revokes the session for that account', async () => {
  const response = await fetch(`${base}/api/admin/logout`, {
    method: 'POST',
    headers: { Cookie: dannyCookie },
  })
  assert.equal(response.status, 200)
  const session = await fetch(`${base}/api/admin/session`, { headers: { Cookie: dannyCookie } })
  assert.equal(session.status, 401)
})