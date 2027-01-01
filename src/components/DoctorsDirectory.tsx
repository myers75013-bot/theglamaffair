import { useEffect, useMemo, useState } from 'react'
import { treatmentCenters } from '../data/centers'
import { directoryProviders } from '../data/providers'
import { countryName } from '../data/regions'
import { treatments } from '../data/treatments'
import { firstConsultHref, isPaidListing, listingTier, PAID_LISTING_LABEL } from '../lib/consult'
import { AddToBagButton } from './AddToBagButton'
import { BookConsult } from './BookConsult'
import { DirectoryFilters, readDirectoryQuery, type DirectoryFilterState } from './DirectoryFilters'
import { MedicalDisclaimer } from './MedicalDisclaimer'
import { OutboundLink } from './OutboundLink'
import { PaidListingLabel } from './PaidListingLabel'

function treatmentLabel(id: string): string {
  return treatments.find((treatment) => treatment.id === id)?.name ?? id
}

export function DoctorsDirectory() {
  const [filters, setFilters] = useState<DirectoryFilterState>({
    countryCode: 'all',
    city: 'all',
    treatmentId: 'all',
  })
  const [focusId, setFocusId] = useState<string | null>(null)

  useEffect(() => {
    const sync = () => {
      const doctorId = readDirectoryQuery('doctor')
      if (doctorId === 'all') return
      setFocusId(doctorId)
      const doctor = directoryProviders.find((provider) => provider.id === doctorId)
      if (doctor) {
        setFilters({ countryCode: doctor.countryCode, city: doctor.city, treatmentId: 'all' })
      }
      window.requestAnimationFrame(() => {
        document.getElementById(`doctor-${doctorId}`)?.scrollIntoView({ block: 'center' })
      })
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const cities = useMemo(() => {
    const source = directoryProviders.filter(
      (provider) => filters.countryCode === 'all' || provider.countryCode === filters.countryCode,
    )
    return [...new Set(source.map((provider) => provider.city))].sort()
  }, [filters.countryCode])

  const visible = directoryProviders.filter((provider) => {
    const countryMatch = filters.countryCode === 'all' || provider.countryCode === filters.countryCode
    const cityMatch = filters.city === 'all' || provider.city === filters.city
    const treatmentMatch =
      filters.treatmentId === 'all' || provider.treatmentIds.includes(filters.treatmentId)
    return countryMatch && cityMatch && treatmentMatch
  })
  const paidDoctors = visible.filter((doctor) => isPaidListing(doctor.tier))
  const listedDoctors = visible.filter((doctor) => !isPaidListing(doctor.tier))

  return (
    <section className="section section-cream" id="doctors">
      <MedicalDisclaimer />
      <div className="section-heading">
        <p className="eyebrow">Verified credentials</p>
        <h2>Doctors &amp; specialists</h2>
        <p>
          Physicians and aesthetic doctors listed with the credential note from the verified directory.
          Confirm current licensure and appointment availability with the practice. Before you book,
          read{' '}
          <a href="/guides/how-to-choose-an-aesthetic-doctor/">
            how to choose an aesthetic doctor and check their credentials
          </a>
          . If you are comparing neuromodulators, read{' '}
          <a href="/treatments/injectables/botox-vs-xeomin/">Botox vs. Xeomin</a>. Directory notes are
          a starting point, not a substitute for checking the regulator.
        </p>
      </div>

      <DirectoryFilters value={filters} cities={cities} onChange={setFilters} />

      <p className="result-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'doctor' : 'doctors'}
      </p>

      {visible.length === 0 ? (
        <p className="empty-state">No doctors match those filters. Choose another country, city, or treatment.</p>
      ) : (
        <>
          {paidDoctors.length > 0 && (
            <section className="paid-listing-section" aria-labelledby="paid-doctors-heading">
              <h3 id="paid-doctors-heading">{PAID_LISTING_LABEL}</h3>
              <div className="directory-grid">
                {paidDoctors.map((doctor) => (
                  <DoctorDirectoryCard key={doctor.id} doctor={doctor} focused={focusId === doctor.id} />
                ))}
              </div>
            </section>
          )}
          {listedDoctors.length > 0 && (
            <div className="directory-grid">
              {listedDoctors.map((doctor) => (
                <DoctorDirectoryCard key={doctor.id} doctor={doctor} focused={focusId === doctor.id} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

function DoctorDirectoryCard({
  doctor,
  focused,
}: {
  doctor: (typeof directoryProviders)[number]
  focused: boolean
}) {
  const centers = treatmentCenters.filter((center) => doctor.centerIds.includes(center.id))
  const paid = isPaidListing(doctor.tier)
  const consultUrl = firstConsultHref(
    doctor.bookingUrl,
    ...centers.flatMap((center) => [center.bookingUrl, center.website]),
    doctor.profileUrl,
  )
  return (
    <article
      id={`doctor-${doctor.id}`}
      className={`${focused ? 'directory-card is-focus' : 'directory-card'}${paid ? ' is-sponsored' : ''}`}
    >
      <PaidListingLabel tier={listingTier(doctor.tier)} />
      <p className="eyebrow">{doctor.specialty}</p>
      <h3>{doctor.name}</h3>
      <p className="product-meta">
        <span>{doctor.credentials}</span>
        <span>
          {doctor.city}, {countryName(doctor.countryCode)}
        </span>
      </p>
      <p>{doctor.credentialNote}</p>
      {doctor.treatmentIds.length > 0 ? (
        <>
          <p className="eyebrow">Treatments named in the source</p>
          <ul className="active-list">
            {doctor.treatmentIds.map((id) => (
              <li key={id}>{treatmentLabel(id)}</li>
            ))}
          </ul>
        </>
      ) : (
        <p className="muted">{doctor.treatmentNote}</p>
      )}
      {centers.length > 0 && (
        <p className="directory-doctors">
          Center:{' '}
          {centers.map((center, index) => (
            <span key={center.id}>
              {index > 0 ? ', ' : ''}
              <a href="/treatment-centers/">{center.name}</a>
            </span>
          ))}
        </p>
      )}
      <div className="card-actions">
        <OutboundLink className="btn btn-gold" href={doctor.profileUrl} kind="external">
          View profile
        </OutboundLink>
        <AddToBagButton id={doctor.id} />
      </div>
      <BookConsult href={consultUrl} />
    </article>
  )
}
