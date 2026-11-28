import crypto from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { config } from '../config.js'

const normalize = (value) => String(value || '').trim().toLowerCase()

const scrypt = (password, salt) =>
  crypto.scryptSync(String(password), salt, 64).toString('hex')

const makeSalt = () => crypto.randomBytes(16).toString('hex')

function readFileAccounts() {
  const file = path.join(config.dataDir, 'admins.json')
  if (!existsSync(file)) return []
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'))
    if (!Array.isArray(parsed)) throw new Error('expected an array')
    return parsed
      .filter((entry) => entry?.email && entry?.salt && entry?.hash)
      .map((entry) => ({
        email: normalize(entry.email),
        name: String(entry.name || entry.email),
        role: String(entry.role || 'Administrator'),
        salt: String(entry.salt),
        hash: String(entry.hash),
      }))
  } catch (error) {
    console.warn(`[accounts] Could not read ${file}: ${error.message}`)
    return []
  }
}

function readEnvAccounts() {
  const raw = process.env.ADMIN_ACCOUNTS
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) throw new Error('expected an array')
    return parsed
      .map((entry) => {
        const email = normalize(entry?.email)
        if (!email) return null
        const name = String(entry.name || email)
        const role = String(entry.role || 'Administrator')
        if (entry.hash && entry.salt) {
          return { email, name, role, salt: String(entry.salt), hash: String(entry.hash) }
        }
        if (entry.password) {
          const salt = makeSalt()
          return { email, name, role, salt, hash: scrypt(entry.password, salt) }
        }
        return null
      })
      .filter(Boolean)
  } catch (error) {
    console.warn(`[accounts] ADMIN_ACCOUNTS is not valid JSON: ${error.message}`)
    return []
  }
}

function legacyAccount() {
  if (!config.adminEmail || !config.adminPassword) return []
  const salt = makeSalt()
  return [
    {
      email: normalize(config.adminEmail),
      name: 'SmartTech admin',
      role: 'Administrator',
      salt,
      hash: scrypt(config.adminPassword, salt),
    },
  ]
}

const byEmail = new Map()
for (const account of [...readFileAccounts(), ...readEnvAccounts(), ...legacyAccount()]) {
  byEmail.set(account.email, account)
}

export const adminAccounts = [...byEmail.values()]
export const adminConfigured = adminAccounts.length > 0 && Boolean(config.sessionSecret)

export function findAdminAccount(email) {
  return byEmail.get(normalize(email)) || null
}

const dummy = { salt: makeSalt(), hash: scrypt(crypto.randomBytes(18).toString('hex'), makeSalt()) }

export function verifyAdminPassword(account, password) {
  const target = account || dummy
  const candidate = Buffer.from(scrypt(password, target.salt), 'hex')
  const expected = Buffer.from(target.hash, 'hex')
  const matches = candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected)
  return Boolean(account) && matches
}