import { sponsorTierLabel, activeSponsors, httpsUrl } from '../lib/sponsors'
import type { ClinicSponsor } from '../data/sponsors'
import { OutboundLink } from './OutboundLink'

export function FeaturedClinics({ treatmentIds }: { treatmentIds: string[] }) {
  const clinics = activeSponsors().filter(
    (sponsor) =>
      sponsor.tier === 'spotlight' && sponsor.treatments.some((id) => treatmentIds.includes(id)),
  )
  if (clinics.length === 0) return null

  return (
    <section className="featured-clinics" aria-labelledby="featured-clinics-heading">
      <p className="eyebrow">Paid placement</p>
      <h3 id="featured-clinics-heading">Featured clinics</h3>
      <p className="muted">
        These Spotlight listings are paid placements. They are labeled as sponsored and are not
        endorsements or medical recommendations.
      </p>
      <div className="featured-clinic-grid">
        {clinics.map((clinic) => (
          <SponsorMention key={clinic.id} clinic={clinic} />
        ))}
      </div>
    </section>
  )
}

function SponsorMention({ clinic }: { clinic: ClinicSponsor }) {
  const bookingUrl = httpsUrl(clinic.bookingUrl)
  const website = httpsUrl(clinic.website)
  return (
    <article className="featured-clinic-card">
      <img
        className="sponsor-photo"
        src={clinic.photo}
        alt={clinic.photoAlt}
        width={800}
        height={800}
        loading="lazy"
        decoding="async"
      />
      <p className="sponsor-label">Sponsored/Featured Partner</p>
      <p className="sponsor-badge">{sponsorTierLabel(clinic.tier)}</p>
      <h4>{clinic.clinicName}</h4>
      <p className="muted">
        {clinic.city}, {clinic.country}
      </p>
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
