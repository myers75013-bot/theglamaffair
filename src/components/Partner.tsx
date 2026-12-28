import { useState, type FormEvent } from 'react'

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
    setSubmitted(true)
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
            <p className="eyebrow">Inquiry received</p>
            <h3>Thank you, {form.contact.trim()}.</h3>
            <p>
              {form.clinic.trim()} in {form.city.trim()} is noted for featured placement review. This
              confirmation stays on this page. A clinic inbox is not connected yet, so the details
              are not emailed from the site.
            </p>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                setForm(empty)
                setSubmitted(false)
              }}
            >
              Submit another inquiry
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
            <button className="btn btn-gold" type="submit">
              Request featured placement
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
