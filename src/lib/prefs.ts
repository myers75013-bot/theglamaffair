import type { Concern, SkinType } from '../data/affiliates'
import type { GeoPoint } from './geo'
import type { DistanceUnit } from './nearby'
import type { RoutineLength } from './regimen'

export const PREFS_KEY = 'ga:prefs:v1'
const LEGACY_NEARBY_KEY = 'glam-nearby-place'

const SKIN_TYPES: SkinType[] = ['dry', 'oily', 'combination', 'sensitive', 'normal']
const CONCERNS: Concern[] = ['aging', 'pigment', 'acne', 'barrier', 'recovery']
const ROUTINES: RoutineLength[] = ['essential', 'complete']
const RADII = [10, 25, 50]

export interface RegimenPrefs {
  skinType: SkinType | null
  concern: Concern | null
  routine: RoutineLength | null
  step: number
  complete: boolean
}

export interface NearbyPrefs {
  countryCode: string
  countrySaved: boolean
  detectedCountry: string
  query: string
  radius: number
  unit: DistanceUnit
  unitLocked: boolean
  treatmentId: string
  place: GeoPoint | null
}

interface PrefsFile {
  regimen?: RegimenPrefs
  nearby?: NearbyPrefs
}

function storage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null
    const probe = '__ga_prefs_probe__'
    localStorage.setItem(probe, '1')
    localStorage.removeItem(probe)
    return localStorage
  } catch {
    return null
  }
}

function readFile(): PrefsFile {
  const store = storage()
  if (!store) return {}
  try {
    const raw = store.getItem(PREFS_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as PrefsFile
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function writeFile(next: PrefsFile) {
  const store = storage()
  if (!store) return
  try {
    if (!next.regimen && !next.nearby) store.removeItem(PREFS_KEY)
    else store.setItem(PREFS_KEY, JSON.stringify(next))
  } catch {
    // Private mode and blocked storage should not break the page.
  }
}

function isSkinType(value: unknown): value is SkinType {
  return typeof value === 'string' && SKIN_TYPES.includes(value as SkinType)
}

function isConcern(value: unknown): value is Concern {
  return typeof value === 'string' && CONCERNS.includes(value as Concern)
}

function isRoutine(value: unknown): value is RoutineLength {
  return typeof value === 'string' && ROUTINES.includes(value as RoutineLength)
}

function readPlace(value: unknown): GeoPoint | null {
  if (!value || typeof value !== 'object') return null
  const place = value as GeoPoint
  if (!Number.isFinite(place.lat) || !Number.isFinite(place.lon) || typeof place.label !== 'string' || !place.label) {
    return null
  }
  return {
    lat: place.lat,
    lon: place.lon,
    label: place.label,
    city: typeof place.city === 'string' ? place.city : undefined,
    state: typeof place.state === 'string' ? place.state : undefined,
    zip: typeof place.zip === 'string' ? place.zip : undefined,
    country: typeof place.country === 'string' ? place.country : undefined,
    countryCode: typeof place.countryCode === 'string' ? place.countryCode : undefined,
  }
}

export function readRegimenPrefs(): RegimenPrefs | null {
  const saved = readFile().regimen
  if (!saved || typeof saved !== 'object') return null
  const skinType = isSkinType(saved.skinType) ? saved.skinType : null
  const concern = isConcern(saved.concern) ? saved.concern : null
  const routine = isRoutine(saved.routine) ? saved.routine : null
  const step = saved.step === 1 || saved.step === 2 ? saved.step : 0
  const complete = Boolean(saved.complete && skinType && concern && routine)
  if (!skinType && !concern && !routine && !complete) return null
  return { skinType, concern, routine, step, complete }
}

export function saveRegimenPrefs(prefs: RegimenPrefs) {
  const current = readFile()
  writeFile({ ...current, regimen: prefs })
}

export function clearRegimenPrefs() {
  const current = readFile()
  delete current.regimen
  writeFile(current)
}

export function readNearbyPrefs(): NearbyPrefs | null {
  dropLegacyNearbyPlace()
  const saved = readFile().nearby
  if (!saved || typeof saved !== 'object') return null
  const radius = RADII.includes(saved.radius) ? saved.radius : 25
  const unit: DistanceUnit = saved.unit === 'km' ? 'km' : 'mi'
  return {
    countryCode: typeof saved.countryCode === 'string' ? saved.countryCode : '',
    countrySaved: Boolean(saved.countrySaved),
    detectedCountry: typeof saved.detectedCountry === 'string' ? saved.detectedCountry : '',
    query: typeof saved.query === 'string' ? saved.query : '',
    radius,
    unit,
    unitLocked: Boolean(saved.unitLocked),
    treatmentId: typeof saved.treatmentId === 'string' ? saved.treatmentId : '',
    place: readPlace(saved.place),
  }
}

export function saveNearbyPrefs(prefs: NearbyPrefs) {
  const current = readFile()
  writeFile({
    ...current,
    nearby: {
      countryCode: prefs.countryCode,
      countrySaved: prefs.countrySaved,
      detectedCountry: prefs.detectedCountry,
      query: prefs.query,
      radius: prefs.radius,
      unit: prefs.unit,
      unitLocked: prefs.unitLocked,
      treatmentId: prefs.treatmentId,
      place: prefs.place,
    },
  })
}

export function clearNearbyPrefs() {
  const current = readFile()
  delete current.nearby
  writeFile(current)
  dropLegacyNearbyPlace()
}

export function clearAllPrefs() {
  const store = storage()
  if (!store) return
  try {
    store.removeItem(PREFS_KEY)
    store.removeItem('ga:bag:v1')
  } catch {
    // Ignore blocked storage.
  }
  dropLegacyNearbyPlace()
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('ga:bag-change'))
}

function dropLegacyNearbyPlace() {
  try {
    sessionStorage.removeItem(LEGACY_NEARBY_KEY)
  } catch {
    // Ignore blocked storage.
  }
}
