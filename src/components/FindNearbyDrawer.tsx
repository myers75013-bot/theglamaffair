import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import type { FindTarget } from '../lib/findTarget'
import {
  geocodeQuery,
  readBrowserLocation,
  reverseGeocode,
  type GeoPoint,
} from '../lib/geo'
import {
  formatDistance,
  googleMapsDirectionsUrl,
  googleMapsSearchUrl,
  milesFromUnit,
  searchNearbyProviders,
  telHref,
  type DistanceUnit,
  type NearbyProvider,
} from '../lib/nearby'
import { curatedNearby, type CuratedNearbyItem } from '../lib/curatedNearby'
import { directoryRegions, usesMiles } from '../data/regions'
import { legalHref } from '../lib/legalRoute'
import { sponsorTierLabel } from '../lib/sponsors'
import { NearbyMap } from './NearbyMap'

const STORAGE_KEY = 'glam-nearby-place'
const RADII = [10, 25, 50]

interface FindNearbyDrawerProps {
  target: FindTarget
  onClose: () => void
}

export function FindNearbyDrawer({ target, onClose }: FindNearbyDrawerProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  const [query, setQuery] = useState(() => readSavedPlace()?.zip || readSavedPlace()?.label || '')
  const [countryCode, setCountryCode] = useState(() => readSavedPlace()?.countryCode || '')
  const [unit, setUnit] = useState<DistanceUnit>(() =>
    readSavedPlace()?.countryCode && !usesMiles(readSavedPlace()?.countryCode) ? 'km' : 'mi',
  )
  const [unitLocked, setUnitLocked] = useState(false)
  const [radius, setRadius] = useState(25)
  const [place, setPlace] = useState<GeoPoint | null>(() => readSavedPlace())
  const [providers, setProviders] = useState<NearbyProvider[]>([])
  const [curated, setCurated] = useState<CuratedNearbyItem[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'locating' | 'searching' | 'ready' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const radiusMi = milesFromUnit(radius, unit)

  const mapsUrl = useMemo(() => (place ? googleMapsSearchUrl(target, place) : ''), [place, target])

  useEffect(() => {
    closeRef.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
      abortRef.current?.abort()
    }
  }, [onClose])

  const runSearch = useCallback(
    async (nextPlace: GeoPoint, nextRadiusMi: number) => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      setStatus('searching')
      setMessage(`Looking for providers near ${nextPlace.label}…`)
      setSelectedId(null)
      setProviders([])
      setCurated(curatedNearby(nextPlace, nextRadiusMi, target))

      let timedOut = false
      const timeout = window.setTimeout(() => {
        timedOut = true
        controller.abort()
      }, 28000)
      try {
        const result = await searchNearbyProviders(nextPlace, nextRadiusMi, target, controller.signal)
        window.clearTimeout(timeout)
        if (controller.signal.aborted) return
        setProviders(result.providers)
        setStatus('ready')
        const curatedCount = curatedNearby(nextPlace, nextRadiusMi, target).length
        const curatedItems = curatedNearby(nextPlace, nextRadiusMi, target)
        const sponsorCount = curatedItems.filter((item) => item.kind === 'sponsor').length
        setMessage(
          result.providers.length || curatedCount
            ? sponsorCount
              ? `${sponsorCount} paid ${sponsorCount === 1 ? 'placement' : 'placements'} listed first, then ${curatedCount - sponsorCount} curated ${curatedCount - sponsorCount === 1 ? 'listing' : 'listings'} and ${result.providers.length} mapped ${result.providers.length === 1 ? 'provider' : 'providers'} near ${nextPlace.label}.`
              : `${curatedCount} curated ${curatedCount === 1 ? 'listing' : 'listings'} and ${result.providers.length} mapped ${result.providers.length === 1 ? 'provider' : 'providers'} near ${nextPlace.label}, nearest first.`
            : `No curated or mapped clinics turned up within ${formatDistance(nextRadiusMi, unit)}. Use the Google Maps search or the official locator below.`,
        )
      } catch {
        window.clearTimeout(timeout)
        if (controller.signal.aborted && !timedOut) return
        setProviders([])
        setStatus('error')
        setMessage('Nearby clinic search is unavailable right now. Curated centers and doctors are still listed when they fall inside the radius.')
      }
    },
    [target, unit],
  )

  useEffect(() => {
    if (!place) return
    if (!unitLocked) setUnit(usesMiles(place.countryCode) || !place.countryCode ? 'mi' : 'km')
    const frame = window.requestAnimationFrame(() => {
      void runSearch(place, radiusMi)
    })
    return () => {
      window.cancelAnimationFrame(frame)
      abortRef.current?.abort()
    }
  }, [place, radiusMi, runSearch, unitLocked])

  async function locateMe() {
    setStatus('locating')
    setMessage('Asking the browser for your location…')
    try {
      const coords = await readBrowserLocation()
      const nextPlace = await reverseGeocode(coords.lat, coords.lon)
      setPlace(nextPlace)
      savePlace(nextPlace)
      setCountryCode(nextPlace.countryCode || '')
      setQuery(nextPlace.zip || nextPlace.label)
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Location is unavailable.')
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus('searching')
    setMessage('Finding that place…')
    try {
      const nextPlace = await geocodeQuery(query, undefined, { countryCode: countryCode || undefined })
      setPlace(nextPlace)
      savePlace(nextPlace)
      setCountryCode(nextPlace.countryCode || countryCode)
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'That place could not be found.')
    }
  }

  function selectProvider(id: string) {
    setSelectedId(id)
    const card = listRef.current?.querySelector(`[data-provider-id="${cssEscape(id)}"]`)
    card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  return (
    <div className="nearby-backdrop" onClick={onClose}>
      <aside
        className="nearby-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="nearby-header">
          <div>
            <p className="eyebrow">Find near you</p>
            <h2 id={titleId}>{target.name}</h2>
            <p className="nearby-meta">
              <span>{target.brand}</span>
              <span>{target.categoryLabel}</span>
              <span>{target.priceLabel}</span>
            </p>
          </div>
          <div className="nearby-header-actions">
            <a className="btn btn-gold" href={target.officialUrl} target="_blank" rel="sponsored noopener noreferrer">
              {target.ctaLabel}
            </a>
            <button ref={closeRef} className="btn btn-ghost" type="button" onClick={onClose}>
              Close
            </button>
          </div>
        </header>

        <form className="nearby-form" onSubmit={onSubmit}>
          <button className="btn btn-gold" type="button" onClick={() => void locateMe()} disabled={status === 'locating'}>
            Use My Location
          </button>
          <label className="nearby-query">
            Postal code, city, or country
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="75013, Paris, or Dubai"
              autoComplete="postal-code"
            />
          </label>
          <label className="nearby-country">
            Country
            <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)}>
              <option value="">Any country</option>
              {directoryRegions.map((region) => (
                <option key={region.countryCode} value={region.countryCode}>
                  {region.country}
                </option>
              ))}
            </select>
          </label>
          <label className="nearby-radius">
            Radius
            <select
              value={radius}
              onChange={(event) => {
                setRadius(Number(event.target.value))
              }}
            >
              {RADII.map((value) => (
                <option key={value} value={value}>
                  {value} {unit}
                </option>
              ))}
            </select>
          </label>
          <label className="nearby-unit">
            Units
            <select
              value={unit}
              onChange={(event) => {
                setUnitLocked(true)
                setUnit(event.target.value as DistanceUnit)
              }}
            >
              <option value="mi">Miles</option>
              <option value="km">Kilometers</option>
            </select>
          </label>
          <button className="btn btn-ghost" type="submit" disabled={!query.trim() || status === 'searching'}>
            Search
          </button>
        </form>

        <p className="nearby-status" aria-live="polite">
          {message || 'Share a location or enter a postal code, city, or country to see clinics and studios on the map.'}
        </p>
        <p className="nearby-privacy">
          Location and postal-code lookups use third-party map and directory services and are saved only in
          the current browser session (<code>sessionStorage</code>). See the{' '}
          <a href={legalHref('privacy')} onClick={onClose}>Privacy Policy</a>.
        </p>
        <p className="nearby-privacy">
          FTC affiliate disclosure: shop and booking links may earn The Glam Affair Luxury a
          commission, at no extra cost to you. Some clinic listings are paid placements, labeled
          Sponsored/Featured Partner, and are not endorsements or medical recommendations.
        </p>

        <div className="nearby-body">
          <div className="nearby-map-pane">
            {place ? (
              <NearbyMap
                origin={place}
                providers={providers}
                curated={curated}
                unit={unit}
                selectedId={selectedId}
                onSelect={selectProvider}
              />
            ) : (
              <div className="nearby-map-empty">
                <p>The map appears after a location is set.</p>
              </div>
            )}
          </div>

          <div className="nearby-results" ref={listRef}>
            {curated.length > 0 && (
              <section className="nearby-curated" aria-label="Curated by The Glam Affair">
                <p className="eyebrow">Curated by The Glam Affair</p>
                {curated.map((item) => (
                  <article
                    key={item.id}
                    data-provider-id={item.id}
                    className={
                      selectedId === item.id
                        ? `nearby-card is-selected is-curated${item.kind === 'sponsor' ? ' is-sponsored' : ''}`
                        : `nearby-card is-curated${item.kind === 'sponsor' ? ' is-sponsored' : ''}`
                    }
                  >
                    {item.kind === 'sponsor' && item.photo && (
                      <img
                        className="sponsor-photo"
                        src={item.photo}
                        alt={item.photoAlt || ''}
                        width={800}
                        height={800}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    {item.kind === 'sponsor' && (
                      <>
                        <p className="sponsor-label">Sponsored/Featured Partner</p>
                        {item.tier && <p className="sponsor-badge">{sponsorTierLabel(item.tier)}</p>}
                      </>
                    )}
                    <button className="nearby-card-select" type="button" onClick={() => selectProvider(item.id)}>
                      <span className="nearby-index">
                        {item.kind === 'sponsor' ? '★' : item.kind === 'center' ? 'C' : 'D'}
                      </span>
                      <span>
                        <strong>{item.name}</strong>
                        <em>{formatDistance(item.distanceMi, unit)}</em>
                      </span>
                    </button>
                    <p className="nearby-tags">
                      <span>
                        {item.kind === 'sponsor'
                          ? 'Paid placement'
                          : item.kind === 'center'
                            ? 'Treatment center'
                            : 'Doctor'}
                      </span>
                      <span>{item.detail}</span>
                    </p>
                    <p>{item.note}</p>
                    <div className="nearby-card-actions">
                      {item.phone && telHref(item.phone) && <a href={telHref(item.phone)}>{item.phone}</a>}
                      {item.kind === 'sponsor' && item.bookingUrl ? (
                        <>
                          <a
                            className="btn btn-gold"
                            href={item.bookingUrl}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                          >
                            Book now
                          </a>
                          <a href={item.href} target="_blank" rel="sponsored noopener noreferrer">
                            Clinic website
                          </a>
                        </>
                      ) : (
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          {item.kind === 'center' ? 'Center website' : 'Doctor profile'}
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            )}
            {providers.length > 0 && <p className="eyebrow">OpenStreetMap listings</p>}
            {providers.map((provider, index) => {
              const phone = telHref(provider.phone)
              return (
                <article
                  key={provider.id}
                  data-provider-id={provider.id}
                  className={selectedId === provider.id ? 'nearby-card is-selected' : 'nearby-card'}
                >
                  <button className="nearby-card-select" type="button" onClick={() => selectProvider(provider.id)}>
                    <span className="nearby-index">{index + 1}</span>
                    <span>
                      <strong>{provider.name}</strong>
                        <em>{formatDistance(provider.distanceMi, unit)}</em>
                    </span>
                  </button>
                  <p className="nearby-tags">
                    <span>{provider.category}</span>
                    <span>{provider.relevance}</span>
                  </p>
                  <p>{provider.address}</p>
                  <div className="nearby-card-actions">
                    {phone && (
                      <a href={phone}>
                        {provider.phone}
                      </a>
                    )}
                    {provider.website && (
                      <a href={provider.website} target="_blank" rel="noopener noreferrer">
                        Website
                      </a>
                    )}
                    <a
                      className="btn btn-gold"
                      href={googleMapsDirectionsUrl(provider)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Directions
                    </a>
                  </div>
                </article>
              )
            })}

            {place && status !== 'searching' && status !== 'locating' && (
              <div className="nearby-fallback">
                <p>
                  OpenStreetMap listings can be thin in some areas. Search the same request in Google Maps, or use the
                  brand’s official locator.
                </p>
                <a className="btn btn-gold" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  Search {target.mapsQuery} near {place.zip || place.label} in Google Maps
                </a>
                {target.locator && (
                  <a className="btn btn-ghost" href={target.locator.url} target="_blank" rel="noopener noreferrer">
                    {target.locator.label}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <p className="nearby-footnote">
          Distances are straight-line {unit === 'km' ? 'kilometers' : 'miles'}. Confirm services with the provider before you book. Map data ©
          OpenStreetMap contributors, tiles © Esri.
        </p>
      </aside>
    </div>
  )
}

function readSavedPlace(): GeoPoint | null {
  if (typeof sessionStorage === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as GeoPoint
    if (!Number.isFinite(parsed.lat) || !Number.isFinite(parsed.lon) || !parsed.label) return null
    return parsed
  } catch {
    return null
  }
}

function savePlace(place: GeoPoint) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(place))
  } catch {
    // Ignore private-mode storage failures.
  }
}

function cssEscape(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value)
  return value.replace(/"/g, '\\"')
}
