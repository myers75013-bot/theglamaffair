/**
 * Paid clinic sponsorships.
 *
 * Ship with zero active sponsors. Do not add a real clinic until that clinic
 * has paid and approved the listing. The example below is a template only:
 * `active` is false, so it never renders.
 *
 * To add a paying clinic, copy the example and fill every field:
 * - id: stable unique id, letters, numbers, and hyphens
 * - tier: 'featured' ($149/mo) or 'spotlight' ($299/mo)
 * - clinicName, city, country, countryCode, region
 * - lat, lng: clinic coordinates
 * - website: HTTPS clinic website
 * - bookingUrl: HTTPS booking page
 * - photo: self-hosted path under /images/sponsors/
 * - photoAlt: short description of that photo
 * - treatments: treatment ids from src/data/treatments.ts, such as 'hydra' or 'laser'
 * - active: true only while the paid placement should show
 * - startsOn, endsOn: inclusive dates, YYYY-MM-DD
 *
 * A listing renders only when active is true, today is within startsOn and
 * endsOn, and the website, booking URL, and photo pass the checks in
 * src/lib/sponsors.ts. Inactive or expired listings stay in this file and do
 * not appear on the site.
 */

export type SponsorTier = 'featured' | 'spotlight'

export interface ClinicSponsor {
  id: string
  tier: SponsorTier
  clinicName: string
  city: string
  country: string
  countryCode: string
  region: string
  lat: number
  lng: number
  website: string
  bookingUrl: string
  photo: string
  photoAlt: string
  treatments: string[]
  active: boolean
  startsOn: string
  endsOn: string
}

export const clinicSponsors: ClinicSponsor[] = [
  {
    id: 'example-inactive-sponsor',
    tier: 'featured',
    clinicName: 'Example Clinic (inactive template)',
    city: 'Example City',
    country: 'United States',
    countryCode: 'US',
    region: 'Example Region',
    lat: 0,
    lng: 0,
    website: 'https://example.com/',
    bookingUrl: 'https://example.com/book',
    photo: '/images/sponsors/example-clinic.webp',
    photoAlt: 'Placeholder photo for the inactive sponsor template',
    treatments: ['hydra'],
    active: false,
    startsOn: '2026-01-01',
    endsOn: '2026-12-31',
  },
]
