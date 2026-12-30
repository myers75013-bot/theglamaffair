import { useId, useState, type FormEvent } from 'react'
import { NEWSLETTER_ENDPOINT } from '../data/forms'
import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref } from '../lib/legalRoute'
import { isValidEmail, postForm } from '../lib/submitForm'
import { HoneypotField } from './HoneypotField'

const NEWSLETTER_MAILTO = `${CONTACT_MAILTO}?subject=${encodeURIComponent('Newsletter signup')}`

export function NewsletterForm({ source }: { source: 'footer' | 'regimen-finder' }) {
  const titleId = useId()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [mailtoHref, setMailtoHref] = useState(NEWSLETTER_MAILTO)

  function newsletterMailto(address: string) {
    const body = `Please add ${address} to The Glam Affair Luxury newsletter.`
    return `${NEWSLETTER_MAILTO}&body=${encodeURIComponent(body)}`
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = email.trim()
    if (!isValidEmail(address)) {
      setError('Enter a valid email address.')
      return
    }
    if (!consent) {
      setError('Please confirm that you want to receive the newsletter.')
      return
    }
    setError('')
    const href = newsletterMailto(address)
    setMailtoHref(href)

    if (honeypot.trim()) {
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      await postForm(NEWSLETTER_ENDPOINT, {
        form: 'newsletter',
        email: address,
        source,
        consent: 'yes',
        page: window.location.pathname,
        website_hp: '',
      })
      setStatus('sent')
    } catch {
      setStatus('idle')
      setError('The newsletter signup could not be sent. You can email us instead.')
    }
  }

  if (status === 'sent') {
    return (
      <section className="newsletter" aria-labelledby={titleId}>
        <h2 id={titleId}>The Glam Affair Luxury newsletter</h2>
        <p role="status">Thank you. Your newsletter signup was received.</p>
      </section>
    )
  }

  return (
    <section className="newsletter" aria-labelledby={titleId}>
      <h2 id={titleId}>The Glam Affair Luxury newsletter</h2>
      <p>Skincare guides, curated edits, and news. You can unsubscribe at any time.</p>
      <form onSubmit={onSubmit} noValidate>
        <HoneypotField value={honeypot} onChange={setHoneypot} />
        <label>
          Email address
          <input
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="newsletter-consent">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            required
          />
          <span>
            Send me skincare guides, curated edits, and news from The Glam Affair Luxury. I can
            unsubscribe at any time.
          </span>
        </label>
        <button className="btn btn-gold" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Join the newsletter'}
        </button>
        {error && (
          <p className="form-error" role="alert">
            {error}{' '}
            {error.includes('could not be sent') && (
              <a href={mailtoHref}>Email {CONTACT_EMAIL} to join</a>
            )}
          </p>
        )}
        <p className="newsletter-note">
          See our <a href={legalHref('privacy')}>Privacy Policy</a>.
        </p>
      </form>
    </section>
  )
}
