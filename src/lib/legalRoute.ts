export type LegalView = 'privacy' | 'terms'

export function legalHref(view: LegalView): string {
  return `/${view}/`
}

export function readLegalView(pathname = ''): LegalView | null {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/privacy' || path === '/terms') return path.slice(1) as LegalView
  return null
}
