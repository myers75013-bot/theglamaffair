import { useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'

interface PartnerForm {
  clinic: string
  contact: string
  email: string
  city: string
  treatments: string
}

const empty: PartnerForm = {
  clinic: '',
  contact: '',
  email: '',
  city: '',
  treatments: '',
}

export function Partner() {
  const [form, setForm] = useState<PartnerForm>(empty)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [mailtoHref, setMailtoHref] = useState(CONTACT_MAILTO)

  function update(field: keyof PartnerForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    if (!form.clinic.trim() || !form.contact.trim() || !form.city.trim() || !form.treatments.trim() || !emailOk) {
      setError('Please complete every field with a valid email so the inquiry can be reviewed.')
      return
    }
    setError('')
    const subject = `Featured placement inquiry: ${form.clinic.trim()}`
    const body = [
      `Clinic: ${form.clinic.trim()}`,
      `Contact: ${form.contact.trim()}`,
      `Email: ${form.email.trim()}`,
      `City: ${form.city.trim()}`,
      `Treatments: ${form.treatments.trim()}`,
    ].join('\n')
    const href = `${CONTACT_MAILTO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setMailtoHref(href)
    setSubmitted(true)
    window.location.href = href
  }

  return (
    <section className="section section-cream" id="partner">
      <div className="partner-layout">
        <div className="section-heading align-left">
          <p className="eyebrow">Medspa partners</p>
          <h2>Feature your medspa</h2>
          <p>
            Local clinics can apply for a featured placement beside the treatment edit. Share the
            practice, the city, and the facial services you offer.
          </p>
        </div>

        {submitted ? (
          <div className="confirm-card" role="status">
            <p className="eyebrow">Email app</p>
            <h3>Send the inquiry from your email.</h3>
            <p>
              Clicking opens your email app so you can send this note directly to{' '}
              <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. This site does not deliver the form to a
              server inbox.
            </p>
            <p>
              <a className="btn btn-gold" href={mailtoHref}>
                Open email app
              </a>
            </p>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                setForm(empty)
                setMailtoHref(CONTACT_MAILTO)
                setSubmitted(false)
              }}
            >
              Write another inquiry
            </button>
          </div>
        ) : (
          <form className="partner-form" onSubmit={onSubmit} noValidate>
            <label>
              Clinic name
              <input value={form.clinic} onChange={(event) => update('clinic', event.target.value)} autoComplete="organization" />
            </label>
            <label>
              Contact name
              <input value={form.contact} onChange={(event) => update('contact', event.target.value)} autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" />
            </label>
            <label>
              City
              <input value={form.city} onChange={(event) => update('city', event.target.value)} autoComplete="address-level2" />
            </label>
            <label className="full">
              Treatments offered
              <textarea
                rows={4}
                value={form.treatments}
                onChange={(event) => update('treatments', event.target.value)}
                placeholder="Peels, RF microneedling, laser facials, hydradermabrasion, neurotoxins"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <p className="partner-note">
              Submitting opens your email app with this inquiry addressed to{' '}
              <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. Nothing is sent to a server inbox from
              this page.
            </p>
            <button className="btn btn-gold" type="submit">
              Open email to send inquiry
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
