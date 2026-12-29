import { clinicSponsors, type ClinicSponsor, type SponsorTier } from '../data/sponsors'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function todayIso(now = new Date()): string {
  return now.toISOString().slice(0, 10)
}

export function httpsUrl(value: string): string | undefined {
  try {
    const url = new URL(value.trim())
    if (url.protocol === 'https:') return url.toString()
  } catch {
    return undefined
  }
  return undefined
}

function selfHostedPhoto(path: string): boolean {
  return path.startsWith('/images/sponsors/') && !path.includes('..') && !path.includes('://')
}

export function isSponsorLive(sponsor: ClinicSponsor, today = todayIso()): boolean {
  if (!sponsor.active) return false
  if (!DATE_PATTERN.test(sponsor.startsOn) || !DATE_PATTERN.test(sponsor.endsOn)) return false
  if (today < sponsor.startsOn || today > sponsor.endsOn) return false
  if (!httpsUrl(sponsor.website) || !httpsUrl(sponsor.bookingUrl)) return false
  if (!selfHostedPhoto(sponsor.photo)) return false
  if (!Number.isFinite(sponsor.lat) || !Number.isFinite(sponsor.lng)) return false
  if (!sponsor.clinicName.trim() || !sponsor.city.trim() || sponsor.treatments.length === 0) return false
  return sponsor.tier === 'featured' || sponsor.tier === 'spotlight'
}

export function activeSponsors(today = todayIso()): ClinicSponsor[] {
  return clinicSponsors.filter((sponsor) => isSponsorLive(sponsor, today))
}

export function sponsorTierLabel(tier: SponsorTier): string {
  return tier === 'spotlight' ? 'Spotlight' : 'Featured'
}

export function sponsorCoversTreatment(sponsor: ClinicSponsor, treatmentId: string | undefined): boolean {
  if (!treatmentId) return true
  return sponsor.treatments.includes(treatmentId)
}

export function sameCity(left: string | undefined, right: string | undefined): boolean {
  if (!left || !right) return false
  return left.trim().toLowerCase() === right.trim().toLowerCase()
}
