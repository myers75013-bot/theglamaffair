import { treatmentCenters, type TreatmentCenter } from '../data/centers'
import { directoryProviders, type DirectoryProvider } from '../data/providers'
import type { ClinicSponsor, SponsorTier } from '../data/sponsors'
import { consultHref, firstConsultHref, isPaidListing, listingTier, type ListingTier } from './consult'
import { haversineMiles, type GeoPoint } from './geo'
import type { FindTarget } from './findTarget'
import { activeSponsors, httpsUrl, sameCity, sponsorCoversTreatment, sponsorTierLabel } from './sponsors'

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
  kind: 'center' | 'doctor' | 'sponsor'
  name: string
  lat: number
  lon: number
  distanceMi: number
  detail: string
  note: string
  href: string
  consultUrl?: string
  phone?: string
  sponsored?: boolean
  tier?: SponsorTier | ListingTier
  photo?: string
  photoAlt?: string
  bookingUrl?: string
  city?: string
}

export function spotlightIdForTarget(target: FindTarget): string | undefined {
  if (target.kind !== 'treatment') return undefined
  if (target.id === 'find-nearby') return undefined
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

  const sponsors = activeSponsors()
    .filter((sponsor) => sponsorCoversTreatment(sponsor, treatmentId))
    .map((sponsor) => toSponsorItem(sponsor, origin))
    .filter((item): item is CuratedNearbyItem => item !== null && item.distanceMi <= radiusMi + 0.15)
    .sort((a, b) => compareSponsors(a, b, origin.city))

  const editorial = [...centers, ...doctors].sort(
    (a, b) => a.distanceMi - b.distanceMi || a.name.localeCompare(b.name),
  )
  const paidEditorial = editorial.filter((item) => item.sponsored)
  const listedEditorial = editorial.filter((item) => !item.sponsored)

  return [...sponsors, ...paidEditorial, ...listedEditorial]
}

function compareSponsors(a: CuratedNearbyItem, b: CuratedNearbyItem, city: string | undefined): number {
  const cityRank = (item: CuratedNearbyItem) => (sameCity(item.city, city) ? 0 : 1)
  const tierRank = (item: CuratedNearbyItem) => (item.tier === 'spotlight' ? 0 : 1)
  return (
    cityRank(a) - cityRank(b) ||
    tierRank(a) - tierRank(b) ||
    a.distanceMi - b.distanceMi ||
    a.name.localeCompare(b.name)
  )
}

function toSponsorItem(sponsor: ClinicSponsor, origin: GeoPoint): CuratedNearbyItem | null {
  const website = httpsUrl(sponsor.website)
  const bookingUrl = httpsUrl(sponsor.bookingUrl)
  if (!website || !bookingUrl) return null
  return {
    id: `sponsor-${sponsor.id}`,
    kind: 'sponsor',
    name: sponsor.clinicName,
    lat: sponsor.lat,
    lon: sponsor.lng,
    distanceMi: haversineMiles(origin, { lat: sponsor.lat, lon: sponsor.lng }),
    detail: `${sponsor.city}, ${sponsor.region}`,
    note: `${sponsorTierLabel(sponsor.tier)} paid placement. Not an endorsement or medical recommendation.`,
    href: website,
    consultUrl: consultHref(bookingUrl, website),
    sponsored: true,
    tier: sponsor.tier,
    photo: sponsor.photo,
    photoAlt: sponsor.photoAlt,
    bookingUrl,
    city: sponsor.city,
  }
}

function toCenterItem(center: TreatmentCenter, origin: GeoPoint): CuratedNearbyItem {
  const tier = listingTier(center.tier)
  const paid = isPaidListing(tier)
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
    consultUrl: consultHref(center.bookingUrl, center.website),
    phone: center.phone,
    sponsored: paid,
    tier: paid ? tier : undefined,
  }
}

function toDoctorItem(provider: DirectoryProvider, origin: GeoPoint): CuratedNearbyItem {
  const tier = listingTier(provider.tier)
  const paid = isPaidListing(tier)
  const centerSites = provider.centerIds.flatMap((id) => {
    const center = treatmentCenters.find((entry) => entry.id === id)
    return center ? [center.bookingUrl, center.website] : []
  })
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
    consultUrl: firstConsultHref(provider.bookingUrl, ...centerSites, provider.profileUrl),
    sponsored: paid,
    tier: paid ? tier : undefined,
  }
}
