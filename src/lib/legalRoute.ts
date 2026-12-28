export type LegalView = 'privacy' | 'terms'

export function legalHref(view: LegalView): string {
  return `/#/${view}`
}

export function readLegalView(): LegalView | null {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  if (hash === 'privacy' || hash === 'terms') return hash
  if (path === '/privacy' || path === '/terms') return path.slice(1) as LegalView
  return null
}
