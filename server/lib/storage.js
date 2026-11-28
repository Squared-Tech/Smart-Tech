import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { config } from '../config.js'

let useBlobs = Boolean(process.env.NETLIFY_BLOBS_CONTEXT)

export const isUsingBlobs = () => useBlobs

export function enableNetlifyBlobs() {
  useBlobs = true
}

let storesPromise = null
function getStores() {
  if (!storesPromise) {
    storesPromise = import('@netlify/blobs').then(({ getStore }) => ({
      enquiries: getStore('smarttech-enquiries'),
      files: getStore('smarttech-enquiry-files'),
    }))
  }
  return storesPromise
}

const enquiriesDir = () => path.join(config.dataDir, 'enquiries')
const filesDir = () => path.join(config.dataDir, 'files')
const dedupeDir = () => path.join(config.dataDir, 'dedupe')

async function ensureDirs() {
  await Promise.all([
    fs.mkdir(enquiriesDir(), { recursive: true }),
    fs.mkdir(filesDir(), { recursive: true }),
    fs.mkdir(dedupeDir(), { recursive: true }),
  ])
}

export function isPersistentStorageConfigured() {
  return useBlobs || !config.isProd
}

export async function saveEnquiry(record, attachment) {
  let stored = record

  if (attachment?.buffer) {
    const key = `${record.reference}-${crypto.randomBytes(12).toString('hex')}`
    if (useBlobs) {
      const { files } = await getStores()
      await files.set(key, attachment.buffer)
    } else {
      await ensureDirs()
      await fs.writeFile(path.join(filesDir(), key), attachment.buffer)
    }
    stored = {
      ...record,
      attachment: {
        name: attachment.name,
        type: attachment.type,
        size: attachment.size,
        key,
      },
    }
  }

  if (useBlobs) {
    const { enquiries } = await getStores()
    await enquiries.setJSON(`enquiries/${record.reference}`, stored)
  } else {
    await ensureDirs()
    await fs.writeFile(
      path.join(enquiriesDir(), `${record.reference}.json`),
      JSON.stringify(stored, null, 2),
    )
  }

  return stored
}

export async function updateEnquiry(record) {
  if (useBlobs) {
    const { enquiries } = await getStores()
    await enquiries.setJSON(`enquiries/${record.reference}`, record)
  } else {
    await ensureDirs()
    await fs.writeFile(
      path.join(enquiriesDir(), `${record.reference}.json`),
      JSON.stringify(record, null, 2),
    )
  }
  return record
}

export async function getEnquiry(reference) {
  if (useBlobs) {
    const { enquiries } = await getStores()
    return (await enquiries.get(`enquiries/${reference}`, { type: 'json' })) || null
  }
  try {
    const raw = await fs.readFile(path.join(enquiriesDir(), `${reference}.json`), 'utf8')
    return JSON.parse(raw)
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

export async function listEnquiries() {
  let records = []
  if (useBlobs) {
    const { enquiries } = await getStores()
    const { blobs } = await enquiries.list({ prefix: 'enquiries/' })
    records = (
      await Promise.all(blobs.map((blob) => enquiries.get(blob.key, { type: 'json' })))
    ).filter(Boolean)
  } else {
    await ensureDirs()
    const entries = await fs.readdir(enquiriesDir())
    records = (
      await Promise.all(
        entries
          .filter((entry) => entry.endsWith('.json'))
          .map(async (entry) => {
            try {
              return JSON.parse(await fs.readFile(path.join(enquiriesDir(), entry), 'utf8'))
            } catch {
              return null
            }
          }),
      )
    ).filter(Boolean)
  }

  return records.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export async function getAttachment(key) {
  if (!key || key.includes('..') || key.includes('/') || key.includes('\\')) return null
  if (useBlobs) {
    const { files } = await getStores()
    const data = await files.get(key, { type: 'arrayBuffer' })
    return data ? Buffer.from(data) : null
  }
  try {
    return await fs.readFile(path.join(filesDir(), key))
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

export async function findDuplicate(hash) {
  const key = `dedupe/${hash}`
  let entry = null
  if (useBlobs) {
    const { enquiries } = await getStores()
    entry = await enquiries.get(key, { type: 'json' })
  } else {
    try {
      entry = JSON.parse(await fs.readFile(path.join(dedupeDir(), `${hash}.json`), 'utf8'))
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  if (!entry) return null
  if (Date.now() - entry.at > config.duplicateWindowMs) return null
  return entry
}

export async function markDuplicate(hash, reference) {
  const entry = { at: Date.now(), reference }
  if (useBlobs) {
    const { enquiries } = await getStores()
    await enquiries.setJSON(`dedupe/${hash}`, entry)
  } else {
    await ensureDirs()
    await fs.writeFile(path.join(dedupeDir(), `${hash}.json`), JSON.stringify(entry))
  }
}