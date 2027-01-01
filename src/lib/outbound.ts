export const SITE_ORIGIN = 'https://theglamaffair.com'

export const SPONSORED_REL = 'noopener sponsored'
export const EXTERNAL_REL = 'noopener'

/** Return a trimmed https URL, or undefined when the value is missing or not https. */
export function httpsUrl(value: string): string | undefined {
  const candidate = value.trim()
  if (!candidate) return undefined
  try {
    const url = new URL(candidate)
    if (url.protocol === 'https:') return url.toString()
  } catch {
    return undefined
  }
  return undefined
}

export function isInternalHref(href: string): boolean {
  if (href.startsWith('/') && !href.startsWith('//')) return true
  try {
    return new URL(href).origin === SITE_ORIGIN
  } catch {
    return false
  }
}
