export const RETURN_NOTICE_KEY = 'ga:return-notice:v1'
export const RETURN_NOTICE_EVENT = 'ga:buy-click'

export function noteBuyClick() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(RETURN_NOTICE_EVENT))
}

export function returnNoticeSeen(): boolean {
  try {
    return sessionStorage.getItem(RETURN_NOTICE_KEY) === '1'
  } catch {
    return false
  }
}

export function markReturnNoticeSeen() {
  try {
    sessionStorage.setItem(RETURN_NOTICE_KEY, '1')
  } catch {
    // Blocked storage should not stop the notice for this page view.
  }
}
