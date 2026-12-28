import { treatmentCenters, type TreatmentCenter } from '../data/centers'
import { directoryProviders, type DirectoryProvider } from '../data/providers'
import { haversineMiles, type GeoPoint } from './geo'
import type { FindTarget } from './findTarget'

const CATALOG_TREATMENT_IDS: Record<string, string> = {
  'laseraway-hydrafacial': 'hydra',
  'laseraway-clear-brilliant': 'laser',
  'laseraway-instant-glow': 'laser',
  'laseraway-rf': 'rf',
  'laseraway-botox': 'botox',
  'laseraway-ipl': 'ipl',
  'laseraway-hair-removal': 'hair-removal',
  'laseraway-tattoo-removal': 'tattoo-removal',
  'advancedderm-prp-microneedling': 'prp-microneedling',
  'ovme-prp-under-eye': 'prp-under-eye',
  'advancedderm-prp-hair': 'prp-hair',
  'laseraway-xeomin': 'xeomin',
  'laseraway-juvederm': 'juvederm',
  'laseraway-lip-fillers': 'lip-fillers',
  'laseraway-cheek-filler': 'cheek-filler',
}

export interface CuratedNearbyItem {
  id: string
  kind: 'center' | 'doctor'
  name: string
  lat: number
  lon: number
  distanceMi: number
  detail: string
  note: string
  href: string
  phone?: string
}

export function spotlightIdForTarget(target: FindTarget): string | undefined {
  if (target.kind !== 'treatment') return undefined
  if (target.id.startsWith('treatment-')) return target.id.slice('treatment-'.length)
  return CATALOG_TREATMENT_IDS[target.id] ?? target.id
}

export function curatedNearby(
  origin: GeoPoint,
  radiusMi: number,
  target: FindTarget,
): CuratedNearbyItem[] {
  const treatmentId = spotlightIdForTarget(target)
  const centers = treatmentCenters
    .filter((center) => !treatmentId || center.treatmentIds.includes(treatmentId))
    .map((center) => toCenterItem(center, origin))
    .filter((item) => item.distanceMi <= radiusMi + 0.15)

  const doctors = directoryProviders
    .filter((provider) => !treatmentId || provider.treatmentIds.includes(treatmentId))
    .map((provider) => toDoctorItem(provider, origin))
    .filter((item) => item.distanceMi <= radiusMi + 0.15)

  return [...centers, ...doctors].sort((a, b) => a.distanceMi - b.distanceMi || a.name.localeCompare(b.name))
}

function toCenterItem(center: TreatmentCenter, origin: GeoPoint): CuratedNearbyItem {
  return {
    id: `center-${center.id}`,
    kind: 'center',
    name: center.name,
    lat: center.lat,
    lon: center.lon,
    distanceMi: haversineMiles(origin, center),
    detail: `${center.city}, ${center.region}`,
    note: center.notes || center.address,
    href: center.website,
    phone: center.phone,
  }
}

function toDoctorItem(provider: DirectoryProvider, origin: GeoPoint): CuratedNearbyItem {
  return {
    id: `doctor-${provider.id}`,
    kind: 'doctor',
    name: provider.name,
    lat: provider.lat,
    lon: provider.lon,
    distanceMi: haversineMiles(origin, provider),
    detail: `${provider.credentials} · ${provider.city}`,
    note: provider.credentialNote,
    href: provider.profileUrl,
  }
}
