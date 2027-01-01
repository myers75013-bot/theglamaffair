import { osmConsultUrl } from './consult'
import type { FindTarget } from './findTarget'
import { boundingBox, haversineMiles, type GeoPoint } from './geo'

export type SearchRadius = number
export type DistanceUnit = 'mi' | 'km'

export interface NearbyProvider {
  id: string
  name: string
  lat: number
  lon: number
  distanceMi: number
  address: string
  category: string
  relevance: string
  phone?: string
  website?: string
  /** HTTPS clinic URL from OSM website or contact:website only. */
  consultUrl?: string
  score: number
}

export interface NearbySearchResult {
  providers: NearbyProvider[]
  source: 'overpass' | 'nominatim' | 'none'
  partial: boolean
}

const OVERPASS_ENDPOINTS = [
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
]

const KNOWN_BRANDS = ['laseraway', 'ovme', 'advanced dermatology']

const EXCLUDE_PATTERN =
  /\b(dental|dentist|pediatric|paediatric|veterinar|chiropract|pharmacy|orthodont|optometr|ophthalm|fertility|ivf|reproductive|urgent care|emergency|hospital|kaiser|dialysis|podiatr|physical therapy|aquatic)\b/i

const AESTHETIC_PATTERN =
  /\b(derm|dermatolog|aesthetic|aesthetics|med(?:ical)?\s*spa|medspa|laser|botox|filler|inject|cosmetic|plastic|skin|facial|prp|glow|rejuven)/i

export function googleMapsSearchUrl(target: FindTarget, place: GeoPoint): string {
  const near = [place.zip || place.label, place.country].filter(Boolean).join(', ')
  const query = `${target.mapsQuery} near ${near}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function googleMapsDirectionsUrl(provider: NearbyProvider): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${provider.lat},${provider.lon}`
}

export function milesFromUnit(value: number, unit: DistanceUnit): number {
  return unit === 'km' ? value / 1.609344 : value
}

export function formatDistance(miles: number, unit: DistanceUnit = 'mi'): string {
  if (unit === 'km') return `${(miles * 1.609344).toFixed(1)} km`
  return `${miles.toFixed(1)} mi`
}

export function safeWebsite(value?: string): string | undefined {
  if (!value) return undefined
  const candidate = value.trim()
  if (!candidate) return undefined
  try {
    if (/^[a-z][a-z0-9+.-]*:/i.test(candidate) && !/^https:/i.test(candidate)) return undefined
    const url = new URL(candidate.includes('://') ? candidate : `https://${candidate}`)
    if (url.protocol === 'https:') return url.toString()
  } catch {
    return undefined
  }
  return undefined
}

export function telHref(phone?: string): string | undefined {
  if (!phone) return undefined
  const digits = phone.replace(/[^\d+]/g, '')
  if (digits.replace(/\D/g, '').length < 7) return undefined
  return `tel:${digits}`
}

export async function searchNearbyProviders(
  origin: GeoPoint,
  radiusMi: SearchRadius,
  target: FindTarget,
  signal?: AbortSignal,
): Promise<NearbySearchResult> {
  let overpassReached = false
  let nominatimReached = false

  try {
    const overpass = await searchOverpass(origin, radiusMi, target, signal)
    overpassReached = true
    if (overpass.length > 0) {
      return { providers: overpass, source: 'overpass', partial: overpass.length < 3 }
    }
  } catch (error) {
    if (signal?.aborted) throw error
  }

  try {
    const nominatim = await searchNominatim(origin, radiusMi, target, signal)
    nominatimReached = true
    if (nominatim.length > 0) {
      return { providers: nominatim, source: 'nominatim', partial: true }
    }
  } catch (error) {
    if (signal?.aborted) throw error
  }

  if (!overpassReached && !nominatimReached) {
    throw new Error('Nearby clinic search is unavailable.')
  }

  return { providers: [], source: 'none', partial: true }
}

async function searchOverpass(
  origin: GeoPoint,
  radiusMi: SearchRadius,
  target: FindTarget,
  signal?: AbortSignal,
): Promise<NearbyProvider[]> {
  const query = buildOverpassQuery(origin, radiusMi)
  let lastError: unknown

  for (const endpoint of OVERPASS_ENDPOINTS) {
    const started = Date.now()
    try {
      const payload = await postOverpass(endpoint, query, signal)
      return rankProviders(parseOverpass(payload, origin, radiusMi, target))
    } catch (error) {
      if (signal?.aborted) throw error
      lastError = error
      if (Date.now() - started > 1800) break
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Nearby clinic search is unavailable.')
}

async function searchNominatim(
  origin: GeoPoint,
  radiusMi: SearchRadius,
  target: FindTarget,
  signal?: AbortSignal,
): Promise<NearbyProvider[]> {
  const box = boundingBox(origin, radiusMi)
  const viewbox = `${box.west},${box.north},${box.east},${box.south}`
  const queries = nominatimQueries(target)
  const collected: NearbyProvider[] = []
  let reached = false

  for (const [index, query] of queries.entries()) {
    if (index > 0) await wait(1100, signal)
    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('format', 'jsonv2')
    url.searchParams.set('q', query)
    url.searchParams.set('limit', '12')
    url.searchParams.set('addressdetails', '1')
    url.searchParams.set('extratags', '1')
    url.searchParams.set('viewbox', viewbox)
    url.searchParams.set('bounded', '1')

    const response = await fetch(url, {
      signal: timeoutSignal(signal, 8000),
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) continue
    reached = true
    const rows = (await response.json()) as NominatimSearchHit[]
    for (const row of rows) {
      const provider = fromNominatim(row, origin, radiusMi, target)
      if (provider) collected.push(provider)
    }
  }

  if (!reached) {
    throw new Error('Nominatim search is unavailable.')
  }

  return rankProviders(dedupe(collected))
}

function buildOverpassQuery(origin: GeoPoint, radiusMi: SearchRadius): string {
  const full = Math.round(radiusMi * 1609.34)
  const { lat, lon } = origin
  return `[out:json][timeout:20];
(
  nwr["healthcare:speciality"~"dermatology|plastic_surgery",i](around:${full},${lat},${lon});
  nwr["name"~"LaserAway|OVME|Advanced Dermatology",i](around:${full},${lat},${lon});
  nwr["amenity"~"clinic|doctors"]["name"~"derm|dermatolog|aesthetic|laser|med.?spa|medspa|skin|botox|plastic|cosmetic|prp",i](around:${full},${lat},${lon});
  nwr["healthcare"="clinic"]["name"~"derm|dermatolog|aesthetic|laser|med.?spa|medspa|skin|botox|plastic|cosmetic|prp",i](around:${full},${lat},${lon});
  nwr["shop"="beauty"]["name"~"med.?spa|medspa|laser|skin|aesthetic|derm",i](around:${full},${lat},${lon});
  nwr["leisure"="spa"]["name"~"med.?spa|medspa|laser|skin|aesthetic|derm",i](around:${full},${lat},${lon});
  nwr["amenity"="spa"]["name"~"med.?spa|medspa|laser|skin|aesthetic|derm",i](around:${full},${lat},${lon});
);
out center tags;`
}

async function postOverpass(endpoint: string, query: string, signal?: AbortSignal): Promise<OverpassResponse> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 6500)
  const onAbort = () => controller.abort()
  signal?.addEventListener('abort', onAbort)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
      body: `data=${encodeURIComponent(query)}`,
    })
    if (!response.ok) {
      throw new Error(`Overpass ${response.status}`)
    }
    const text = await response.text()
    if (!text.trim().startsWith('{')) {
      throw new Error('Overpass returned a non-JSON response')
    }
    return JSON.parse(text) as OverpassResponse
  } finally {
    window.clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}

function parseOverpass(
  payload: OverpassResponse,
  origin: GeoPoint,
  radiusMi: SearchRadius,
  target: FindTarget,
): NearbyProvider[] {
  const providers: NearbyProvider[] = []
  for (const element of payload.elements ?? []) {
    const tags = element.tags ?? {}
    const name = tags.name?.trim()
    const lat = element.lat ?? element.center?.lat
    const lon = element.lon ?? element.center?.lon
    if (!name || lat == null || lon == null) continue
    const provider = buildProvider(
      {
        id: `${element.type}-${element.id}`,
        name,
        lat,
        lon,
        tags,
        address: formatAddress(tags),
      },
      origin,
      radiusMi,
      target,
    )
    if (provider) providers.push(provider)
  }
  return dedupe(providers)
}

function fromNominatim(
  hit: NominatimSearchHit,
  origin: GeoPoint,
  radiusMi: SearchRadius,
  target: FindTarget,
): NearbyProvider | null {
  const lat = Number(hit.lat)
  const lon = Number(hit.lon)
  const name = hit.name?.trim() || hit.display_name?.split(',')[0]?.trim()
  if (!name || !Number.isFinite(lat) || !Number.isFinite(lon)) return null
  return buildProvider(
    {
      id: `nominatim-${hit.osm_type ?? 'place'}-${hit.osm_id ?? `${lat},${lon}`}`,
      name,
      lat,
      lon,
      tags: {
        ...(hit.extratags ?? {}),
        amenity: hit.class === 'amenity' ? hit.type : hit.extratags?.amenity,
        healthcare: hit.class === 'healthcare' ? hit.type : hit.extratags?.healthcare,
        shop: hit.class === 'shop' ? hit.type : hit.extratags?.shop,
        leisure: hit.class === 'leisure' ? hit.type : hit.extratags?.leisure,
        'healthcare:speciality': hit.extratags?.['healthcare:speciality'],
      },
      address: shortenDisplayName(hit.display_name ?? '', name),
    },
    origin,
    radiusMi,
    target,
  )
}

function buildProvider(
  raw: {
    id: string
    name: string
    lat: number
    lon: number
    tags: Record<string, string | undefined>
    address: string
  },
  origin: GeoPoint,
  radiusMi: SearchRadius,
  target: FindTarget,
): NearbyProvider | null {
  const haystack = `${raw.name} ${raw.tags.healthcare ?? ''} ${raw.tags['healthcare:speciality'] ?? ''} ${raw.tags.amenity ?? ''} ${raw.tags.shop ?? ''} ${raw.tags.leisure ?? ''}`
  if (EXCLUDE_PATTERN.test(haystack) && !AESTHETIC_PATTERN.test(raw.name)) return null

  const distanceMi = haversineMiles(origin, raw)
  if (distanceMi > radiusMi + 0.15) return null

  const relevance = relevanceFor(raw.name, raw.tags, target)
  if (!relevance) return null

  return {
    id: raw.id,
    name: raw.name,
    lat: raw.lat,
    lon: raw.lon,
    distanceMi,
    address: raw.address || 'Address listed on the map',
    category: categoryFor(raw.tags, raw.name),
    relevance,
    phone: raw.tags.phone || raw.tags['contact:phone'] || raw.tags['contact:mobile'],
    website: safeWebsite(raw.tags.website || raw.tags['contact:website'] || raw.tags.url),
    consultUrl: osmConsultUrl(raw.tags),
    score: scoreFor(raw.name, raw.tags, target, distanceMi),
  }
}

function relevanceFor(
  name: string,
  tags: Record<string, string | undefined>,
  target: FindTarget,
): string | null {
  const speciality = (tags['healthcare:speciality'] ?? '').toLowerCase()
  const lower = name.toLowerCase()
  const known = KNOWN_BRANDS.find((brand) => lower.includes(brand))
  if (known) return `Known clinic · ${titleCase(known)}`

  const aesthetic = AESTHETIC_PATTERN.test(name) || speciality.includes('dermatology') || speciality.includes('plastic')
  const clinical =
    tags.amenity === 'clinic' ||
    tags.amenity === 'doctors' ||
    tags.healthcare === 'clinic' ||
    tags.healthcare === 'doctor' ||
    Boolean(speciality)
  const beauty = tags.shop === 'beauty' || tags.leisure === 'spa' || tags.amenity === 'spa'

  if (target.kind === 'treatment') {
    if (target.family === 'lasers' && /laser|ipl|derm|aesthetic|med(?:ical)?\s*spa|skin/i.test(name)) {
      return 'Laser or dermatology clinic'
    }
    if (target.family === 'injectables' && /botox|filler|inject|aesthetic|med(?:ical)?\s*spa|derm|plastic/i.test(name)) {
      return 'Injectables or medspa'
    }
    if (target.family === 'prp' && /prp|hair|derm|aesthetic|med(?:ical)?\s*spa|skin/i.test(name)) {
      return 'PRP or dermatology clinic'
    }
    if (aesthetic || (clinical && speciality.includes('dermatology'))) return 'Aesthetic clinic'
    if (beauty && aesthetic) return 'Spa or skin studio'
    return null
  }

  if (speciality.includes('dermatology') || /derm|dermatolog/i.test(name)) return 'Dermatology clinic'
  if (aesthetic || /med(?:ical)?\s*spa|plastic/i.test(name)) return 'Luxury medspa'
  if (clinical && /skin|aesthetic|cosmetic/i.test(name)) return 'Skin clinic'
  if (beauty && /skin|aesthetic|medical|laser/i.test(name)) return 'Professional skin studio'
  return null
}

function categoryFor(tags: Record<string, string | undefined>, name: string): string {
  const speciality = tags['healthcare:speciality']
  if (speciality?.toLowerCase().includes('dermatology')) return 'Dermatology'
  if (speciality?.toLowerCase().includes('plastic')) return 'Plastic surgery'
  if (/laseraway|laser/i.test(name)) return 'Laser clinic'
  if (/med(?:ical)?\s*spa|medspa/i.test(name)) return 'Medspa'
  if (tags.amenity === 'doctors' || tags.healthcare === 'doctor') return 'Physician clinic'
  if (tags.amenity === 'clinic' || tags.healthcare === 'clinic') return 'Clinic'
  if (tags.shop === 'beauty' || tags.leisure === 'spa' || tags.amenity === 'spa') return 'Spa'
  return 'Aesthetics provider'
}

function scoreFor(
  name: string,
  tags: Record<string, string | undefined>,
  target: FindTarget,
  distanceMi: number,
): number {
  const lower = name.toLowerCase()
  let score = 40 - distanceMi
  if (KNOWN_BRANDS.some((brand) => lower.includes(brand))) score += 35
  if (target.brand && lower.includes(target.brand.toLowerCase())) score += 40
  if ((tags['healthcare:speciality'] ?? '').includes('dermatology')) score += 18
  if (AESTHETIC_PATTERN.test(name)) score += 12
  if (target.kind === 'treatment' && target.family === 'lasers' && /laser/i.test(name)) score += 10
  if (target.kind === 'treatment' && target.family === 'injectables' && /botox|filler|inject|med(?:ical)?\s*spa/i.test(name)) {
    score += 10
  }
  if (target.kind === 'product' && /derm|dermatolog|med(?:ical)?\s*spa/i.test(name)) score += 8
  return score
}

function rankProviders(providers: NearbyProvider[]): NearbyProvider[] {
  return [...providers]
    .sort((a, b) => a.distanceMi - b.distanceMi || b.score - a.score)
    .slice(0, 24)
}

function nominatimQueries(target: FindTarget): string[] {
  const queries = ['dermatology', 'med spa']
  if (target.kind === 'treatment') {
    if (target.brand === 'LaserAway' || target.brand === 'OVME' || target.brand === 'Advanced Dermatology') {
      queries.unshift(target.brand)
    }
    if (target.family === 'lasers') queries.push('laser clinic')
    if (target.family === 'injectables') queries.push('botox')
  } else {
    queries.push(target.brand)
  }
  return [...new Set(queries)].slice(0, 4)
}

function formatAddress(tags: Record<string, string | undefined>): string {
  const line = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ')
  const city = [tags['addr:city'], tags['addr:state'], tags['addr:postcode']].filter(Boolean).join(', ')
  return [line, city].filter(Boolean).join(', ')
}

function dedupe(providers: NearbyProvider[]): NearbyProvider[] {
  const seen = new Set<string>()
  const unique: NearbyProvider[] = []
  for (const provider of providers) {
    const key = `${provider.name.toLowerCase()}|${provider.lat.toFixed(4)}|${provider.lon.toFixed(4)}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(provider)
  }
  return unique
}

function titleCase(value: string): string {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function timeoutSignal(signal: AbortSignal | undefined, ms: number): AbortSignal {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), ms)
  signal?.addEventListener('abort', () => controller.abort(), { once: true })
  controller.signal.addEventListener('abort', () => window.clearTimeout(timer), { once: true })
  return controller.signal
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

function shortenDisplayName(display: string, name: string): string {
  const parts = display
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
  const withoutName = parts[0]?.toLowerCase() === name.toLowerCase() ? parts.slice(1) : parts
  const compact = withoutName.filter(
    (part) => !/neighborhood council|county|united states|^usa$/i.test(part),
  )
  return compact.slice(0, 4).join(', ') || display
}

interface OverpassResponse {
  elements?: Array<{
    type: string
    id: number
    lat?: number
    lon?: number
    center?: { lat: number; lon: number }
    tags?: Record<string, string>
  }>
}

interface NominatimSearchHit {
  lat: string
  lon: string
  name?: string
  display_name?: string
  osm_type?: string
  osm_id?: number
  class?: string
  type?: string
  extratags?: Record<string, string>
}
