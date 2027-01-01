import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { GeoPoint } from '../lib/geo'
import type { CuratedNearbyItem } from '../lib/curatedNearby'
import { formatDistance, type DistanceUnit, type NearbyProvider } from '../lib/nearby'
import { PAID_LISTING_LABEL } from '../lib/consult'
import { sponsorTierLabel } from '../lib/sponsors'

interface NearbyMapProps {
  origin: GeoPoint
  providers: NearbyProvider[]
  curated: CuratedNearbyItem[]
  unit: DistanceUnit
  selectedId: string | null
  onSelect: (id: string) => void
}

export function NearbyMap({ origin, providers, curated, unit, selectedId, onSelect }: NearbyMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const originMarkerRef = useRef<L.Marker | null>(null)
  const onSelectRef = useRef(onSelect)
  const selectedIdRef = useRef(selectedId)
  const providersRef = useRef(providers)
  const curatedRef = useRef(curated)
  const originRef = useRef(origin)

  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  useEffect(() => {
    selectedIdRef.current = selectedId
    providersRef.current = providers
    curatedRef.current = curated
    originRef.current = origin
  }, [origin, providers, curated, selectedId])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = L.map(container, {
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
    })
    L.control.zoom({ position: 'topright' }).addTo(map)

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &copy; OpenStreetMap contributors',
        maxZoom: 16,
      },
    ).addTo(map)
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Labels &copy; Esri',
        maxZoom: 16,
      },
    ).addTo(map)

    map.setView([origin.lat, origin.lon], 12)
    mapRef.current = map

    const resize = () => {
      if (mapRef.current !== map) return
      map.invalidateSize()
      if (!selectedIdRef.current) {
        fitProviderBounds(map, originRef.current, [...providersRef.current, ...curatedRef.current])
        separateOverlappingPins(map, originRef.current, [...providersRef.current, ...curatedRef.current], markersRef.current)
      }
    }
    const onZoomEnd = () => {
      if (mapRef.current !== map) return
      separateOverlappingPins(map, originRef.current, [...providersRef.current, ...curatedRef.current], markersRef.current)
    }
    map.on('zoomend', onZoomEnd)
    const frame = window.requestAnimationFrame(resize)
    const observer = new ResizeObserver(resize)
    observer.observe(container)
    window.addEventListener('resize', resize)

    const markers = markersRef.current
    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      map.remove()
      mapRef.current = null
      markers.clear()
      originMarkerRef.current = null
    }
  }, [origin.lat, origin.lon])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    originMarkerRef.current?.remove()
    originMarkerRef.current = L.marker([origin.lat, origin.lon], {
      icon: L.divIcon({
        className: 'nearby-pin nearby-pin-origin',
        html: '<span>You</span>',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      }),
      zIndexOffset: 560,
      title: origin.label,
    }).addTo(map)

    for (const marker of markersRef.current.values()) marker.remove()
    markersRef.current.clear()

    curated.forEach((item) => {
      const sponsored = item.kind === 'sponsor'
      const marker = L.marker([item.lat, item.lon], {
        icon: curatedIcon(item.kind, selectedIdRef.current === item.id),
        zIndexOffset: sponsored ? 520 : 420,
        title: `${item.name}, ${formatDistance(item.distanceMi, unit)}`,
      })
      marker.bindPopup(curatedPopup(item, unit), {
        autoPan: true,
        autoPanPaddingTopLeft: [18, 18],
        autoPanPaddingBottomRight: [18, 28],
        maxWidth: 240,
        offset: [0, -8],
      })
      marker.on('click', () => onSelectRef.current(item.id))
      marker.addTo(map)
      markersRef.current.set(item.id, marker)
    })

    providers.forEach((provider, index) => {
      const marker = L.marker([provider.lat, provider.lon], {
        icon: pinIcon(index + 1, selectedIdRef.current === provider.id),
        zIndexOffset: 240,
        title: `${provider.name}, ${formatDistance(provider.distanceMi, unit)}`,
      })
      marker.bindPopup(
        `<strong>${escapeHtml(provider.name)}</strong><br>${formatDistance(provider.distanceMi, unit)}`,
        {
          autoPan: true,
          autoPanPaddingTopLeft: [18, 18],
          autoPanPaddingBottomRight: [18, 28],
          maxWidth: 220,
          offset: [0, -8],
        },
      )
      marker.on('click', () => onSelectRef.current(provider.id))
      marker.addTo(map)
      markersRef.current.set(provider.id, marker)
    })

    const frame = window.requestAnimationFrame(() => {
      if (mapRef.current !== map) return
      map.invalidateSize()
      if (!selectedIdRef.current) {
        fitProviderBounds(map, origin, [...providers, ...curated])
        separateOverlappingPins(map, origin, [...providers, ...curated], markersRef.current)
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [origin, providers, curated, unit])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    curated.forEach((item) => {
      const marker = markersRef.current.get(item.id)
      if (!marker) return
      marker.setIcon(curatedIcon(item.kind, selectedId === item.id))
      marker.setZIndexOffset(selectedId === item.id ? 760 : item.kind === 'sponsor' ? 520 : 420)
    })

    providers.forEach((provider, index) => {
      const marker = markersRef.current.get(provider.id)
      if (!marker) return
      marker.setIcon(pinIcon(index + 1, selectedId === provider.id))
      marker.setZIndexOffset(selectedId === provider.id ? 720 : 240)
    })

    if (!selectedId) return
    const provider = [...providers, ...curated].find((entry) => entry.id === selectedId)
    const marker = markersRef.current.get(selectedId)
    if (!provider || !marker) return

    const frame = window.requestAnimationFrame(() => {
      if (mapRef.current !== map) return
      map.flyTo([provider.lat, provider.lon], Math.max(map.getZoom(), 15), { duration: 0.55 })
      marker.openPopup()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [providers, curated, selectedId])

  return <div ref={containerRef} className="nearby-map" role="presentation" />
}

function fitProviderBounds(
  map: L.Map,
  origin: GeoPoint,
  providers: Array<{ lat: number; lon: number }>,
) {
  const size = map.getSize()
  if (size.x < 40 || size.y < 40) {
    map.setView([origin.lat, origin.lon], 12)
    return
  }

  if (providers.length === 0) {
    map.setView([origin.lat, origin.lon], 12)
    return
  }

  const bounds = L.latLngBounds([[origin.lat, origin.lon]])
  for (const provider of providers) bounds.extend([provider.lat, provider.lon])
  map.fitBounds(bounds.pad(0.12), {
    maxZoom: 13,
    animate: false,
    paddingTopLeft: [24, 24],
    paddingBottomRight: [24, 32],
  })

  const readableZoom = zoomToShowMiles(map, origin, 18, Math.min(size.x, size.y) * 0.92)
  if (map.getZoom() < readableZoom) {
    map.setView([origin.lat, origin.lon], readableZoom, { animate: false })
  }
}

function zoomToShowMiles(map: L.Map, origin: GeoPoint, miles: number, pixels: number): number {
  let chosen = 11
  for (let zoom = 10; zoom <= 13; zoom += 1) {
    const from = map.project([origin.lat, origin.lon], zoom)
    const to = map.project([origin.lat + miles / 69, origin.lon], zoom)
    if (from.distanceTo(to) <= pixels) chosen = zoom
  }
  return chosen
}

function separateOverlappingPins(
  map: L.Map,
  origin: GeoPoint,
  providers: Array<{ id: string; lat: number; lon: number }>,
  markers: Map<string, L.Marker>,
) {
  const size = map.getSize()
  if (size.x < 40 || size.y < 40) return

  const originPoint = map.latLngToContainerPoint([origin.lat, origin.lon])
  const entries = providers.flatMap((provider) => {
    const marker = markers.get(provider.id)
    if (!marker) return []
    marker.setLatLng([provider.lat, provider.lon])
    return [{ provider, marker, truth: map.latLngToContainerPoint([provider.lat, provider.lon]) }]
  })

  const used = new Set<number>()
  entries.forEach((_entry, index) => {
    if (used.has(index)) return
    const cluster = [index]
    used.add(index)
    for (let cursor = 0; cursor < cluster.length; cursor += 1) {
      const current = entries[cluster[cursor]]
      entries.forEach((other, otherIndex) => {
        if (used.has(otherIndex)) return
        if (current.truth.distanceTo(other.truth) < 30) {
          used.add(otherIndex)
          cluster.push(otherIndex)
        }
      })
    }

    const members = cluster.map((memberIndex) => entries[memberIndex])
    const nearOrigin = members.some((member) => member.truth.distanceTo(originPoint) < 28)
    if (members.length === 1 && !nearOrigin) return

    const center = members.reduce(
      (sum, member) => L.point(sum.x + member.truth.x, sum.y + member.truth.y),
      L.point(0, 0),
    )
    center.x /= members.length
    center.y /= members.length
    if (nearOrigin) {
      center.x = (center.x + originPoint.x) / 2
      center.y = (center.y + originPoint.y) / 2
    }

    const radius = Math.min(30, 16 + members.length * 3)
    members.forEach((member, memberIndex) => {
      const angle = (memberIndex / members.length) * Math.PI * 2 - Math.PI / 2
      let point = L.point(center.x + Math.cos(angle) * radius, center.y + Math.sin(angle) * radius)
      if (member.truth.distanceTo(point) > 28) {
        const dx = point.x - member.truth.x
        const dy = point.y - member.truth.y
        const length = Math.hypot(dx, dy) || 1
        point = L.point(member.truth.x + (dx / length) * 28, member.truth.y + (dy / length) * 28)
      }
      if (point.x < 16 || point.y < 16 || point.x > size.x - 16 || point.y > size.y - 16) {
        member.marker.setLatLng([member.provider.lat, member.provider.lon])
        return
      }
      member.marker.setLatLng(map.containerPointToLatLng(point))
    })
  })
}

function pinIcon(label: number, selected: boolean) {
  return L.divIcon({
    className: `nearby-pin${selected ? ' is-selected' : ''}`,
    html: `<span>${label}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  })
}

function curatedIcon(kind: CuratedNearbyItem['kind'], selected: boolean) {
  if (kind === 'sponsor') {
    return L.divIcon({
      className: `nearby-pin nearby-pin-sponsored${selected ? ' is-selected' : ''}`,
      html: '<span><b>★</b></span>',
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    })
  }
  return L.divIcon({
    className: `nearby-pin nearby-pin-curated${selected ? ' is-selected' : ''}`,
    html: `<span>${kind === 'center' ? 'C' : 'D'}</span>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}

function curatedPopup(item: CuratedNearbyItem, unit: DistanceUnit): string {
  const distance = formatDistance(item.distanceMi, unit)
  if (item.sponsored && (item.tier === 'featured' || item.tier === 'spotlight')) {
    return `<strong>${escapeHtml(item.name)}</strong><br>${escapeHtml(PAID_LISTING_LABEL)} · ${escapeHtml(sponsorTierLabel(item.tier))}<br>${distance}`
  }
  return `<strong>${escapeHtml(item.name)}</strong><br>Curated · ${distance}`
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
