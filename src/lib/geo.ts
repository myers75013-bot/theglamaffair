import { countryName } from '../data/regions'

export interface GeoPoint {
  lat: number
  lon: number
  label: string
  city?: string
  state?: string
  zip?: string
  country?: string
  countryCode?: string
}

export interface GeocodeOptions {
  countryCode?: string
}

const EARTH_MILES = 3958.8
const ZIP_PATTERN = /^\d{5}(?:-\d{4})?$/

export function haversineMiles(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number },
): number {
  const dLat = toRad(to.lat - from.lat)
  const dLon = toRad(to.lon - from.lon)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * EARTH_MILES * Math.asin(Math.min(1, Math.sqrt(a)))
}

export function boundingBox(point: { lat: number; lon: number }, radiusMi: number) {
  const latDelta = radiusMi / 69
  const lonDelta = radiusMi / Math.max(0.2, 69 * Math.cos(toRad(point.lat)))
  return {
    west: point.lon - lonDelta,
    south: point.lat - latDelta,
    east: point.lon + lonDelta,
    north: point.lat + latDelta,
  }
}

export function isUsZip(value: string): boolean {
  return ZIP_PATTERN.test(value.trim())
}

export async function geocodeQuery(
  query: string,
  signal?: AbortSignal,
  options: GeocodeOptions = {},
): Promise<GeoPoint> {
  const trimmed = query.trim()
  if (!trimmed) {
    throw new Error('Enter a postal code, city, or country.')
  }

  const countryCode = options.countryCode?.toUpperCase()
  if ((!countryCode || countryCode === 'US') && isUsZip(trimmed)) {
    try {
      return await geocodeZip(trimmed.slice(0, 5), signal)
    } catch {
      return geocodePlace(trimmed, signal, countryCode)
    }
  }

  return geocodePlace(trimmed, signal, countryCode)
}

export async function reverseGeocode(
  lat: number,
  lon: number,
  signal?: AbortSignal,
): Promise<GeoPoint> {
  const url = new URL('https://nominatim.openstreetmap.org/reverse')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lon))
  url.searchParams.set('zoom', '12')
  url.searchParams.set('addressdetails', '1')

  try {
    const data = await fetchJson<NominatimPlace>(url, signal)
    return pointFromNominatim(lat, lon, data, 'Your location')
  } catch {
    return { lat, lon, label: 'Your location' }
  }
}

export function readBrowserLocation(): Promise<{ lat: number; lon: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('This browser cannot share a location. Enter a postal code, city, or country instead.'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({ lat: position.coords.latitude, lon: position.coords.longitude })
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          reject(new Error('Location permission was declined. Enter a postal code, city, or country instead.'))
          return
        }
        if (error.code === error.TIMEOUT) {
          reject(new Error('Location lookup timed out. Enter a postal code, city, or country instead.'))
          return
        }
        reject(new Error('Location is unavailable right now. Enter a postal code, city, or country instead.'))
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 },
    )
  })
}

async function geocodeZip(zip: string, signal?: AbortSignal): Promise<GeoPoint> {
  const response = await fetch(`https://api.zippopotam.us/us/${zip}`, {
    signal: timeoutSignal(signal, 8000),
  })
  if (!response.ok) {
    throw new Error('That ZIP code could not be found.')
  }
  const data = (await response.json()) as ZippopotamResponse
  const place = data.places?.[0]
  if (!place) {
    throw new Error('That ZIP code could not be found.')
  }
  const lat = Number(place.latitude)
  const lon = Number(place.longitude)
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('That ZIP code could not be mapped.')
  }
  const city = place['place name']
  const state = place['state abbreviation'] || place.state
  return {
    lat,
    lon,
    city,
    state,
    zip,
    country: 'United States',
    countryCode: 'US',
    label: `${city}, ${state} ${zip}, United States`,
  }
}

async function geocodePlace(
  query: string,
  signal?: AbortSignal,
  countryCode?: string,
): Promise<GeoPoint> {
  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.searchParams.set('format', 'jsonv2')
  const country = countryCode ? countryName(countryCode) : ''
  const q =
    country && !query.toLowerCase().includes(country.toLowerCase()) ? `${query}, ${country}` : query
  url.searchParams.set('q', q)
  url.searchParams.set('limit', '1')
  url.searchParams.set('addressdetails', '1')
  if (countryCode) url.searchParams.set('countrycodes', countryCode.toLowerCase())

  const results = await fetchJson<NominatimPlace[]>(url, signal)
  const match = results[0]
  if (!match) {
    throw new Error('That place could not be found. Try a postal code, city, or country.')
  }

  const lat = Number(match.lat)
  const lon = Number(match.lon)
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('That place could not be mapped.')
  }

  return pointFromNominatim(lat, lon, match, query)
}

function pointFromNominatim(
  lat: number,
  lon: number,
  place: NominatimPlace,
  fallback: string,
): GeoPoint {
  const city = cityFromAddress(place.address) || place.name
  const state = place.address?.state
  const zip = place.address?.postcode
  const code = place.address?.country_code?.toUpperCase()
  const country = place.address?.country || (code ? countryName(code) : undefined)
  const label =
    [city, state, country].filter(Boolean).join(', ') || place.display_name || fallback
  return { lat, lon, label, city, state, zip, country, countryCode: code }
}

async function fetchJson<T>(url: URL, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    signal: timeoutSignal(signal, 8000),
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error('The location service is busy. Try again in a moment.')
  }
  return (await response.json()) as T
}

function cityFromAddress(address?: NominatimAddress): string | undefined {
  return address?.city || address?.town || address?.village || address?.hamlet || address?.municipality
}

function timeoutSignal(signal: AbortSignal | undefined, ms: number): AbortSignal {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), ms)
  const abort = () => {
    window.clearTimeout(timer)
    controller.abort()
  }
  signal?.addEventListener('abort', abort, { once: true })
  controller.signal.addEventListener('abort', () => window.clearTimeout(timer), { once: true })
  return controller.signal
}

function toRad(value: number): number {
  return (value * Math.PI) / 180
}

interface ZippopotamResponse {
  places?: Array<{
    'place name': string
    latitude: string
    longitude: string
    state: string
    'state abbreviation': string
  }>
}

interface NominatimAddress {
  city?: string
  town?: string
  village?: string
  hamlet?: string
  municipality?: string
  state?: string
  postcode?: string
  country?: string
  country_code?: string
}

interface NominatimPlace {
  lat: string
  lon: string
  name?: string
  display_name?: string
  address?: NominatimAddress
}
