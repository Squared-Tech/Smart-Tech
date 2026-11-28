export async function submitEnquiry(payload) {
  const response = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const error = new Error(data?.error || 'Your enquiry could not be submitted. Please try again.')
    error.status = response.status
    error.details = data
    throw error
  }

  return data
}

export async function lookupQuote(payload) {
  const response = await fetch('/api/quotes/lookup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const error = new Error(
      data?.error || 'Your quote could not be found. Please try again in a moment.',
    )
    error.status = response.status
    error.details = data
    throw error
  }

  return data
}

export async function adminRequest(path, options = {}) {
  const response = await fetch(`/api/admin${path}`, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const error = new Error(data?.error || 'The request failed. Please try again.')
    error.status = response.status
    error.details = data
    throw error
  }

  return data
}