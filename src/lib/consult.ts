import { httpsUrl } from './outbound'

export const CONSULT_DISCLAIMER =
  "Booking happens on the clinic's own site. The Glam Affair Luxury isn't a medical provider, doesn't receive any payment per booking or patient, and doesn't endorse any provider. Confirm credentials, suitability and pricing with the clinic. Results vary."

export const PAID_LISTING_LABEL = 'Featured Partner – Paid Listing'
export const PAID_LISTING_SHORT = 'Sponsored'

export type ListingTier = 'listed' | 'featured' | 'spotlight'

/** Accept only a URL that is already HTTPS. Do not upgrade http or bare domains. */
export function httpsClinicUrl(value?: string): string | undefined {
  if (!value) return undefined
  const candidate = value.trim()
  if (!/^https:\/\//i.test(candidate)) return undefined
  try {
    const url = new URL(candidate)
    if (url.protocol !== 'https:' || !url.hostname) return undefined
    return candidate
  } catch {
    return undefined
  }
}

/** Booking page when one is already HTTPS, otherwise the official HTTPS website. */
export function consultHref(bookingUrl?: string, website?: string): string | undefined {
  return httpsClinicUrl(bookingUrl) ?? httpsClinicUrl(website)
}

export function firstConsultHref(...candidates: Array<string | undefined>): string | undefined {
  for (const candidate of candidates) {
    const href = httpsClinicUrl(candidate)
    if (href) return href
  }
  return undefined
}

/**
 * OSM consult links may use only website or contact:website, and only when the
 * tag value is already HTTPS. The generic url tag is not a clinic website.
 */
export function osmConsultUrl(tags: Record<string, string | undefined>): string | undefined {
  return httpsClinicUrl(tags.website) ?? httpsClinicUrl(tags['contact:website'])
}

export function listingTier(value?: string): ListingTier {
  return value === 'featured' || value === 'spotlight' ? value : 'listed'
}

export function isPaidListing(tier?: string): boolean {
  const resolved = listingTier(tier)
  return resolved === 'featured' || resolved === 'spotlight'
}

/** Sponsored rel only when the consult destination is itself a paid chain affiliate URL. */
export function consultIsAffiliate(href: string, affiliateUrl?: string): boolean {
  const affiliate = httpsUrl(affiliateUrl ?? '')
  const destination = httpsUrl(href)
  return Boolean(affiliate && destination && affiliate === destination)
}
