const sectionPaths: Record<string, string> = {
  top: '/',
  regimen: '/regimen-finder/',
  shop: '/medical-grade-skincare/',
  treatments: '/treatments/',
  centers: '/treatment-centers/',
  doctors: '/doctors/',
  guides: '/guides/',
  partner: '/partner/',
  privacy: '/privacy/',
  terms: '/terms/',
}

export function legacyHashTarget(hash: string): string | null {
  const raw = hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  if (!raw) return null
  if (raw === 'privacy' || raw === 'terms') return `/${raw}/`
  const [section, id] = raw.split('/')
  if (section === 'centers' && id) return `/treatment-centers/?treatment=${encodeURIComponent(id)}`
  if (section === 'doctors' && id) return `/doctors/?doctor=${encodeURIComponent(id)}`
  return sectionPaths[section] ?? null
}
