import { directoryRegions } from '../data/regions'
import { treatments } from '../data/treatments'

export interface DirectoryFilterState {
  countryCode: string
  city: string
  treatmentId: string
}

export function DirectoryFilters({
  value,
  cities,
  onChange,
}: {
  value: DirectoryFilterState
  cities: string[]
  onChange: (next: DirectoryFilterState) => void
}) {
  return (
    <div className="directory-filters">
      <label>
        Country
        <select
          value={value.countryCode}
          onChange={(event) => onChange({ countryCode: event.target.value, city: 'all', treatmentId: value.treatmentId })}
        >
          <option value="all">All countries</option>
          {directoryRegions.map((region) => (
            <option key={region.countryCode} value={region.countryCode}>
              {region.country}
            </option>
          ))}
        </select>
      </label>
      <label>
        City
        <select value={value.city} onChange={(event) => onChange({ ...value, city: event.target.value })}>
          <option value="all">All cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </label>
      <label>
        Treatment
        <select
          value={value.treatmentId}
          onChange={(event) => onChange({ ...value, treatmentId: event.target.value })}
        >
          <option value="all">All treatments</option>
          {treatments.map((treatment) => (
            <option key={treatment.id} value={treatment.id}>
              {treatment.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export function readDirectoryHash(prefix: 'centers' | 'doctors'): string {
  const hash = window.location.hash.replace(/^#\/?/, '')
  const match = hash.match(new RegExp(`^${prefix}/([a-z0-9-]+)$`))
  return match?.[1] ?? 'all'
}
