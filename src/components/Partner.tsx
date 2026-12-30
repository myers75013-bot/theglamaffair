import { useState, type FormEvent } from 'react'
import { PARTNER_ENDPOINT } from '../data/forms'
import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref } from '../lib/legalRoute'
import { isValidEmail, postForm } from '../lib/submitForm'
import { HoneypotField } from './HoneypotField'

interface PartnerForm {
  clinic: string
  name: string
  email: string
  city: string
  site: string
  tier: string
  message: string
  consent: boolean
}

const empty: PartnerForm = {
  clinic: '',
  name: '',
  email: '',
  city: '',
  site: '',
  tier: 'Founding Featured — $74.50/month for the first three months',
  message: '',
  consent: false,
}

const tiers = [
  'Founding Featured — $74.50/month for the first three months',
  'Featured — $149/month',
  'Spotlight — $299/month',
]

export function Partner() {
  const [form, setForm] = useState<PartnerForm>(empty)
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [mailtoHref, setMailtoHref] = useState(CONTACT_MAILTO)

  function update<K extends keyof PartnerForm>(field: K, value: PartnerForm[K]) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function inquiryMailto(next: PartnerForm) {
    const subject = `Placement inquiry: ${next.clinic.trim()}`
    const body = [
      `Clinic: ${next.clinic.trim()}`,
      `Contact: ${next.name.trim()}`,
      `Email: ${next.email.trim()}`,
      `City: ${next.city.trim()}`,
      `Website: ${next.site.trim()}`,
      `Tier: ${next.tier}`,
      `Message: ${next.message.trim()}`,
      'Consent: yes',
    ].join('\n')
    return `${CONTACT_MAILTO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const emailOk = isValidEmail(form.email)
    if (
      !form.clinic.trim() ||
      !form.name.trim() ||
      !form.city.trim() ||
      !form.site.trim() ||
      !form.tier.trim() ||
      !form.message.trim() ||
      !emailOk
    ) {
      setError('Please complete every field with a valid email so the inquiry can be reviewed.')
      return
    }
    if (!form.consent) {
      setError('Please confirm that we may use these details to respond to this inquiry.')
      return
    }
    setError('')
    const href = inquiryMailto(form)
    setMailtoHref(href)

    if (honeypot.trim()) {
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      await postForm(PARTNER_ENDPOINT, {
        form: 'partner',
        clinic: form.clinic.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        city: form.city.trim(),
        site: form.site.trim(),
        tier: form.tier,
        message: form.message.trim(),
        consent: 'yes',
        page: window.location.pathname,
        website_hp: '',
      })
      setStatus('sent')
    } catch {
      setStatus('idle')
      setError('The inquiry could not be sent. You can email us instead.')
    }
  }

  return (
    <section className="section section-cream" id="partner">
      <div className="section-heading align-left">
        <p className="eyebrow">Medspa partners</p>
        <h2>Feature your medspa</h2>
        <p>
          Clinics can inquire about a paid Featured or Spotlight placement. Paid listings are labeled
          as sponsored and are not endorsements or medical recommendations. There is no on-site
          payment. Write to {CONTACT_EMAIL} to ask about availability.
        </p>
      </div>

      <div className="partner-tiers">
        <article className="partner-tier">
          <p className="eyebrow">Featured</p>
          <h3>$149/mo</h3>
          <ul className="note-list">
            <li>Priority map pin and top-of-city placement in Find Nearby</li>
            <li>Top-of-city placement in the treatment-center directory</li>
            <li>A Featured badge, a clinic photo, and a direct booking link</li>
            <li>
              <strong>Founding Partner offer:</strong> the first five partners get 50% off their first
              three months, $74.50/month, then $149/month (Featured).
            </li>
          </ul>
        </article>
        <article className="partner-tier">
          <p className="eyebrow">Spotlight</p>
          <h3>$299/mo</h3>
          <ul className="note-list">
            <li>Everything in Featured</li>
            <li>A mention on the matching treatment hub and treatment pages</li>
          </ul>
        </article>
      </div>

      <p className="partner-terms">
        Every placement is a flat monthly advertising fee with no setup fee. It is month-to-month, and
        you can cancel anytime. The price never depends on patient referrals, consultations, leads, or
        procedure revenue. Sponsored listings are clearly labeled.
      </p>

      <div className="partner-layout">
        <div className="section-heading align-left">
          <p className="eyebrow">Inquiry</p>
          <h3>Ask about a placement</h3>
          <p>
            Share the practice, the city, the placement of interest, and a short note. The inquiry is
            sent to {CONTACT_EMAIL}.
          </p>
        </div>

        {status === 'sent' ? (
          <div className="confirm-card" role="status">
            <p className="eyebrow">Inquiry received</p>
            <h3>Thank you. Your placement inquiry was received.</h3>
            <p>We use these details only to respond about a Featured or Spotlight listing.</p>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                setForm(empty)
                setHoneypot('')
                setMailtoHref(CONTACT_MAILTO)
                setStatus('idle')
              }}
            >
              Write another inquiry
            </button>
          </div>
        ) : (
          <form className="partner-form" onSubmit={onSubmit} noValidate>
            <HoneypotField value={honeypot} onChange={setHoneypot} />
            <label>
              Clinic name
              <input value={form.clinic} onChange={(event) => update('clinic', event.target.value)} autoComplete="organization" />
            </label>
            <label>
              Contact name
              <input value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" />
            </label>
            <label>
              City
              <input value={form.city} onChange={(event) => update('city', event.target.value)} autoComplete="address-level2" />
            </label>
            <label>
              Website
              <input
                type="url"
                value={form.site}
                onChange={(event) => update('site', event.target.value)}
                autoComplete="url"
                placeholder="https://"
              />
            </label>
            <label>
              Tier interest
              <select value={form.tier} onChange={(event) => update('tier', event.target.value)}>
                {tiers.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
            </label>
            <label className="full">
              Message
              <textarea
                rows={4}
                value={form.message}
                onChange={(event) => update('message', event.target.value)}
                placeholder="Tell us about the practice and the placement you want to discuss."
              />
            </label>
            <label className="full partner-consent">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(event) => update('consent', event.target.checked)}
              />
              <span>
                I agree that The Glam Affair Luxury may use these details to respond to this placement
                inquiry. See the <a href={legalHref('privacy')}>Privacy Policy</a>.
              </span>
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}{' '}
                {error.includes('could not be sent') && (
                  <a href={mailtoHref}>Email {CONTACT_EMAIL} with this inquiry</a>
                )}
              </p>
            )}
            <p className="partner-note">
              Submitting sends this inquiry to {CONTACT_EMAIL}. If the form cannot be sent, you can
              email the same address instead.
            </p>
            <button className="btn btn-gold" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send inquiry'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
