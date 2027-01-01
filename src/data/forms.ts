/**
 * Google Apps Script web app owned by The Glam Affair Luxury Google account.
 * A successful POST is stored in Google Sheets and emailed to hello@theglamaffair.com.
 * Mailto is only a fallback when the browser cannot reach the endpoint.
 */
export const NEWSLETTER_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzX011gEK3oOqGtdgNWay02QlnNkFTZLalknDIiY4v1SIqMyrupy6oHAdz-T7ZYT-_f2A/exec'
export const PARTNER_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzX011gEK3oOqGtdgNWay02QlnNkFTZLalknDIiY4v1SIqMyrupy6oHAdz-T7ZYT-_f2A/exec'
/** Off until a live test send. When false, the form does not render or send. */
export const EMAIL_ROUTINE_ENABLED = true
