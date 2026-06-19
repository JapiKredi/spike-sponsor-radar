import type { Brand } from '../types'

export interface Shortlist {
  profileName: string
  audienceTags: string[]
  brands: Brand[]
}

export interface SearchParams {
  city: string
  country: string
  date: string
}

const PW_KEY = 'spike_pw'

export function getStoredPassword(): string {
  try {
    return localStorage.getItem(PW_KEY) || ''
  } catch {
    return ''
  }
}

export function storePassword(pw: string): void {
  try {
    localStorage.setItem(PW_KEY, pw)
  } catch {
    // localStorage unavailable (private mode) — password just isn't persisted
  }
}

/**
 * Ask the backend to generate an AI shortlist for the given location.
 * Throws an Error (with .status) on failure so the caller can fall back to
 * the bundled demo data, prompt for a password (401), or show a message.
 */
export async function generateShortlist(params: SearchParams): Promise<Shortlist> {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-spike-password': getStoredPassword(),
    },
    body: JSON.stringify(params),
  })

  if (!res.ok) {
    let message = 'Live zoeken is niet beschikbaar.'
    try {
      const body = await res.json()
      if (body?.message) message = body.message
    } catch {
      // non-JSON error (e.g. 404 when no backend) — keep the default message
    }
    const err = new Error(message) as Error & { status?: number }
    err.status = res.status
    throw err
  }

  return res.json()
}
