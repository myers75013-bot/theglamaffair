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
  searchNearbyProviders,
  telHref,
  type NearbyProvider,
  type SearchRadius,
} from '../lib/nearby'
import { legalHref } from '../lib/legalRoute'
import { NearbyMap } from './NearbyMap'

const STORAGE_KEY = 'glam-nearby-place'
const RADII: SearchRadius[] = [10, 25, 50]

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
  const [radius, setRadius] = useState<SearchRadius>(25)
  const [place, setPlace] = useState<GeoPoint | null>(() => readSavedPlace())
  const [providers, setProviders] = useState<NearbyProvider[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'locating' | 'searching' | 'ready' | 'error'>('idle')
  const [message, setMessage] = useState('')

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
    async (nextPlace: GeoPoint, nextRadius: SearchRadius) => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      setStatus('searching')
      setMessage(`Looking for providers near ${nextPlace.label}…`)
      setSelectedId(null)
      setProviders([])

      let timedOut = false
      const timeout = window.setTimeout(() => {
        timedOut = true
        controller.abort()
      }, 28000)
      try {
        const result = await searchNearbyProviders(nextPlace, nextRadius, target, controller.signal)
        window.clearTimeout(timeout)
        if (controller.signal.aborted) return
        setProviders(result.providers)
        setStatus('ready')
        setMessage(
          result.providers.length
            ? `${result.providers.length} nearby ${result.providers.length === 1 ? 'provider' : 'providers'}, nearest first.`
            : `No mapped clinics turned up within ${nextRadius} miles. Use the Google Maps search or the official locator below.`,
        )
      } catch {
        window.clearTimeout(timeout)
        if (controller.signal.aborted && !timedOut) return
        setProviders([])
        setStatus('error')
        setMessage('Nearby clinic search is unavailable right now. Use Google Maps or the official locator.')
      }
    },
    [target],
  )

  useEffect(() => {
    if (!place) return
    const frame = window.requestAnimationFrame(() => {
      void runSearch(place, radius)
    })
    return () => {
      window.cancelAnimationFrame(frame)
      abortRef.current?.abort()
    }
  }, [place, radius, runSearch])

  async function locateMe() {
    setStatus('locating')
    setMessage('Asking the browser for your location…')
    try {
      const coords = await readBrowserLocation()
      const nextPlace = await reverseGeocode(coords.lat, coords.lon)
      setPlace(nextPlace)
      savePlace(nextPlace)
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
      const nextPlace = await geocodeQuery(query)
      setPlace(nextPlace)
      savePlace(nextPlace)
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
          <label>
            ZIP code or City, State
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="90210 or Beverly Hills, CA"
              autoComplete="postal-code"
            />
          </label>
          <label>
            Radius
            <select
              value={radius}
              onChange={(event) => {
                const next = Number(event.target.value) as SearchRadius
                setRadius(next)
              }}
            >
              {RADII.map((value) => (
                <option key={value} value={value}>
                  {value} mi
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-ghost" type="submit" disabled={!query.trim() || status === 'searching'}>
            Search
          </button>
        </form>

        <p className="nearby-status" aria-live="polite">
          {message || 'Share a location or enter a ZIP code to see clinics and studios on the map.'}
        </p>
        <p className="nearby-privacy">
          Location and ZIP lookups use third-party map and directory services and are saved only in
          the current browser session (<code>sessionStorage</code>). See the{' '}
          <a href={legalHref('privacy')} onClick={onClose}>Privacy Policy</a>.
        </p>
        <p className="nearby-privacy">
          FTC affiliate disclosure: shop and booking links may earn The Glam Affair Luxury a
          commission, at no extra cost to you.
        </p>

        <div className="nearby-body">
          <div className="nearby-map-pane">
            {place ? (
              <NearbyMap origin={place} providers={providers} selectedId={selectedId} onSelect={selectProvider} />
            ) : (
              <div className="nearby-map-empty">
                <p>The map appears after a location is set.</p>
              </div>
            )}
          </div>

          <div className="nearby-results" ref={listRef}>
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
                      <em>{formatDistance(provider.distanceMi)}</em>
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
          Distances are straight-line miles. Confirm services with the provider before you book. Map data ©
          OpenStreetMap contributors, tiles © Esri.
        </p>
      </aside>
    </div>
  )
}

function readSavedPlace(): GeoPoint | null {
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
