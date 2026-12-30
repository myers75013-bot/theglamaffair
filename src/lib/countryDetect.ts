import { COUNTRY_NAMES } from '../data/regions'

const LOOKUP_URL = 'https://api.country.is/'
const LOOKUP_TIMEOUT_MS = 2000

const ZONE_COUNTRY: Record<string, string> = {
  'Europe/London': 'GB',
  'Europe/Belfast': 'GB',
  'Europe/Paris': 'FR',
  'Europe/Zurich': 'CH',
  'Europe/Rome': 'IT',
  'Asia/Dubai': 'AE',
  'Asia/Seoul': 'KR',
  'Asia/Tokyo': 'JP',
  'Pacific/Honolulu': 'US',
}

export function listedCountry(code: string | undefined): string {
  const normalized = code?.trim().toUpperCase() ?? ''
  return normalized && COUNTRY_NAMES[normalized] ? normalized : 'US'
}

export function guessCountryFromBrowser(): string {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  if (ZONE_COUNTRY[zone]) return ZONE_COUNTRY[zone]
  if (zone.startsWith('America/')) return 'US'

  const language = navigator.language || ''
  const region = language.split('-')[1]?.toUpperCase()
  if (region && COUNTRY_NAMES[region]) return region
  const primary = language.split('-')[0]?.toLowerCase()
  if (primary === 'fr') return 'FR'
  if (primary === 'it') return 'IT'
  if (primary === 'ko') return 'KR'
  if (primary === 'ja') return 'JP'
  return 'US'
}

export async function detectVisitorCountry(): Promise<string> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), LOOKUP_TIMEOUT_MS)
  try {
    const response = await fetch(LOOKUP_URL, {
      method: 'GET',
      signal: controller.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return guessCountryFromBrowser()
    const data = (await response.json()) as { country?: unknown }
    const code = typeof data.country === 'string' ? data.country : ''
    return listedCountry(code)
  } catch {
    return guessCountryFromBrowser()
  } finally {
    window.clearTimeout(timer)
  }
}
