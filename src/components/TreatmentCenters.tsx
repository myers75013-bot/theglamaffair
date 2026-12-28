import { useEffect, useMemo, useState } from 'react'
import { treatmentCenters } from '../data/centers'
import { directoryProviders } from '../data/providers'
import { countryName } from '../data/regions'
import { treatments } from '../data/treatments'
import { telHref } from '../lib/nearby'
import { DirectoryFilters, readDirectoryHash, type DirectoryFilterState } from './DirectoryFilters'
import { MedicalDisclaimer } from './MedicalDisclaimer'

function treatmentLabel(id: string): string {
  return treatments.find((treatment) => treatment.id === id)?.name ?? id
}

export function TreatmentCenters() {
  const [filters, setFilters] = useState<DirectoryFilterState>(() => ({
    countryCode: 'all',
    city: 'all',
    treatmentId: typeof window === 'undefined' ? 'all' : readDirectoryHash('centers'),
  }))

  useEffect(() => {
    const sync = () => {
      const treatmentId = readDirectoryHash('centers')
      if (treatmentId !== 'all') {
        setFilters((current) => ({ ...current, treatmentId }))
        document.getElementById('centers')?.scrollIntoView({ block: 'start' })
      }
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const cities = useMemo(() => {
    const source = treatmentCenters.filter(
      (center) => filters.countryCode === 'all' || center.countryCode === filters.countryCode,
    )
    return [...new Set(source.map((center) => center.city))].sort()
  }, [filters.countryCode])

  const visible = treatmentCenters.filter((center) => {
    const countryMatch = filters.countryCode === 'all' || center.countryCode === filters.countryCode
    const cityMatch = filters.city === 'all' || center.city === filters.city
    const treatmentMatch = filters.treatmentId === 'all' || center.treatmentIds.includes(filters.treatmentId)
    return countryMatch && cityMatch && treatmentMatch
  })

  return (
    <section className="section section-dark" id="centers">
      <MedicalDisclaimer />
      <div className="section-heading">
        <p className="eyebrow">International directory</p>
        <h2>Treatment centers</h2>
        <p>
          Flagship clinics and aesthetic practices across the United States, United Kingdom, France,
          Switzerland, Italy, the United Arab Emirates, South Korea, and Japan. Listings are editorial
          and independent.
        </p>
      </div>

      <DirectoryFilters value={filters} cities={cities} onChange={setFilters} />

      <p className="result-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'center' : 'centers'}
      </p>
      <p className="inline-disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you book through
        links on this page, at no extra cost to you. Center websites are official practice pages.
      </p>

      {visible.length === 0 ? (
        <p className="empty-state">No centers match those filters. Choose another country, city, or treatment.</p>
      ) : (
        <div className="directory-grid">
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
                        <a href={`/#doctors/${doctor.id}`}>{doctor.name}</a>
                      </span>
                    ))}
                  </p>
                )}
                <div className="card-actions">
                  <a className="btn btn-gold" href={center.website} target="_blank" rel="noopener noreferrer">
                    Visit center
                  </a>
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
