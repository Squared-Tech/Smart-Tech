import crypto from 'node:crypto'

const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

export function generateReference(date = new Date()) {
  const day = date.toISOString().slice(0, 10).replace(/-/g, '')
  let suffix = ''
  for (let index = 0; index < 5; index += 1) {
    suffix += ALPHABET[crypto.randomInt(0, ALPHABET.length)]
  }
  return `ST-${day}-${suffix}`
}

export const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex')