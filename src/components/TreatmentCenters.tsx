import { useEffect, useMemo, useState } from 'react'
import { treatmentCenters } from '../data/centers'
import { directoryProviders } from '../data/providers'
import { countryName } from '../data/regions'
import type { ClinicSponsor } from '../data/sponsors'
import { treatments } from '../data/treatments'
import { telHref } from '../lib/nearby'
import { activeSponsors, httpsUrl, sponsorCoversTreatment, sponsorTierLabel } from '../lib/sponsors'
import { BackToGlam } from './BackToGlam'
import { DirectoryFilters, readDirectoryQuery, type DirectoryFilterState } from './DirectoryFilters'
import { FindNearbyButton } from './FindNearbyButton'
import { MedicalDisclaimer } from './MedicalDisclaimer'
import { OutboundLink } from './OutboundLink'

function treatmentLabel(id: string): string {
  return treatments.find((treatment) => treatment.id === id)?.name ?? id
}

function sponsorMatches(sponsor: ClinicSponsor, filters: DirectoryFilterState): boolean {
  const countryMatch = filters.countryCode === 'all' || sponsor.countryCode === filters.countryCode
  const cityMatch = filters.city === 'all' || sponsor.city === filters.city
  const treatmentMatch =
    filters.treatmentId === 'all' || sponsorCoversTreatment(sponsor, filters.treatmentId)
  return countryMatch && cityMatch && treatmentMatch
}

function compareSponsors(a: ClinicSponsor, b: ClinicSponsor): number {
  const tierRank = (sponsor: ClinicSponsor) => (sponsor.tier === 'spotlight' ? 0 : 1)
  return tierRank(a) - tierRank(b) || a.clinicName.localeCompare(b.clinicName)
}

export function TreatmentCenters() {
  const [filters, setFilters] = useState<DirectoryFilterState>({
    countryCode: 'all',
    city: 'all',
    treatmentId: 'all',
  })

  useEffect(() => {
    const treatmentId = readDirectoryQuery('treatment')
    if (treatmentId === 'all') return
    setFilters((current) => ({ ...current, treatmentId }))
  }, [])

  const liveSponsors = activeSponsors()

  const cities = useMemo(() => {
    const source = treatmentCenters.filter(
      (center) => filters.countryCode === 'all' || center.countryCode === filters.countryCode,
    )
    const sponsorCities = liveSponsors
      .filter((sponsor) => filters.countryCode === 'all' || sponsor.countryCode === filters.countryCode)
      .map((sponsor) => sponsor.city)
    return [...new Set([...source.map((center) => center.city), ...sponsorCities])].sort()
  }, [filters.countryCode, liveSponsors])

  const visibleSponsors = liveSponsors.filter((sponsor) => sponsorMatches(sponsor, filters)).sort(compareSponsors)

  const visible = treatmentCenters.filter((center) => {
    const countryMatch = filters.countryCode === 'all' || center.countryCode === filters.countryCode
    const cityMatch = filters.city === 'all' || center.city === filters.city
    const treatmentMatch = filters.treatmentId === 'all' || center.treatmentIds.includes(filters.treatmentId)
    return countryMatch && cityMatch && treatmentMatch
  })

  const listingCount = visibleSponsors.length + visible.length

  return (
    <section className="section section-dark" id="centers">
      <MedicalDisclaimer />
      <div className="section-heading">
        <p className="eyebrow">International directory</p>
        <h2>Treatment centers</h2>
        <p>
          Flagship clinics and aesthetic practices across the United States, United Kingdom, France,
          Switzerland, Italy, the United Arab Emirates, South Korea, and Japan. Editorial listings are
          independent. Some clinic listings are paid placements, labeled as such, and are not
          endorsements or medical recommendations. Before you book, read{' '}
          <a href="/guides/how-to-choose-an-aesthetic-doctor/">
            how to choose an aesthetic doctor and check their credentials
          </a>
          .
        </p>
        <p>
          <FindNearbyButton />
        </p>
      </div>

      <DirectoryFilters value={filters} cities={cities} onChange={setFilters} />

      <p className="result-count" aria-live="polite">
        {listingCount} {listingCount === 1 ? 'center' : 'centers'}
      </p>
      <p className="inline-disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you book through
        links on this page, at no extra cost to you. Center websites are official practice pages.
        Some clinic listings are paid placements. Those listings are labeled Sponsored/Featured
        Partner and are not endorsements or medical recommendations.{' '}
        <BackToGlam />
      </p>

      {listingCount === 0 ? (
        <p className="empty-state">No centers match those filters. Choose another country, city, or treatment.</p>
      ) : (
        <div className="directory-grid">
          {visibleSponsors.map((sponsor) => (
            <SponsorDirectoryCard key={sponsor.id} sponsor={sponsor} />
          ))}
          {visible.map((center) => {
            const doctors = directoryProviders.filter((provider) => provider.centerIds.includes(center.id))
            const phone = telHref(center.phone)
            return (
              <article key={center.id} className="directory-card">
                <p className="eyebrow">{center.type}</p>
                <h3>{center.name}</h3>
                <p className="product-meta">
                  <span>
                    {center.city}, {countryName(center.countryCode)}
                  </span>
                  <span>{center.region}</span>
                </p>
                <p>{center.address}</p>
                {center.notes && <p className="muted">{center.notes}</p>}
                <p className="eyebrow">Listed treatments</p>
                <ul className="active-list">
                  {center.treatmentIds.map((id) => (
                    <li key={id}>{treatmentLabel(id)}</li>
                  ))}
                </ul>
                {doctors.length > 0 && (
                  <p className="directory-doctors">
                    Doctors:{' '}
                    {doctors.map((doctor, index) => (
                      <span key={doctor.id}>
                        {index > 0 ? ', ' : ''}
                        <a href={`/doctors/?doctor=${doctor.id}`}>{doctor.name}</a>
                      </span>
                    ))}
                  </p>
                )}
                <div className="card-actions">
                  <OutboundLink className="btn btn-gold" href={center.website} kind="external">
                    Visit center
                  </OutboundLink>
                  {phone && (
                    <a className="btn btn-ghost" href={phone}>
                      {center.phone}
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

function SponsorDirectoryCard({ sponsor }: { sponsor: ClinicSponsor }) {
  const bookingUrl = httpsUrl(sponsor.bookingUrl)
  const website = httpsUrl(sponsor.website)
  return (
    <article className="directory-card is-sponsored">
      <img
        className="sponsor-photo"
        src={sponsor.photo}
        alt={sponsor.photoAlt}
        width={800}
        height={800}
        loading="lazy"
        decoding="async"
      />
      <p className="sponsor-label">Sponsored/Featured Partner</p>
      <p className="sponsor-badge">{sponsorTierLabel(sponsor.tier)}</p>
      <h3>{sponsor.clinicName}</h3>
      <p className="product-meta">
        <span>
          {sponsor.city}, {sponsor.country}
        </span>
        <span>{sponsor.region}</span>
      </p>
      <p className="eyebrow">Listed treatments</p>
      <ul className="active-list">
        {sponsor.treatments.map((id) => (
          <li key={id}>{treatmentLabel(id)}</li>
        ))}
      </ul>
      <div className="card-actions">
        {bookingUrl && (
          <OutboundLink className="btn btn-gold" href={bookingUrl} kind="sponsored">
            Book now
          </OutboundLink>
        )}
        {website && (
          <OutboundLink className="btn btn-ghost" href={website} kind="sponsored">
            Clinic website
          </OutboundLink>
        )}
      </div>
    </article>
  )
}
