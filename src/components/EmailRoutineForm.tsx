import { useId, useState, type FormEvent } from 'react'
import { EMAIL_ROUTINE_ENABLED, NEWSLETTER_ENDPOINT } from '../data/forms'
import { routineAbsoluteUrl, routineSummary } from '../lib/routineShare'
import type { QuizAnswers, RegimenPlan } from '../lib/regimen'
import { isValidEmail, postForm } from '../lib/submitForm'
import { HoneypotField } from './HoneypotField'

export function EmailRoutineForm({ answers, plan }: { answers: QuizAnswers; plan: RegimenPlan }) {
  if (!EMAIL_ROUTINE_ENABLED) return null
  return <EmailRoutineFields answers={answers} plan={plan} />
}

function EmailRoutineFields({ answers, plan }: { answers: QuizAnswers; plan: RegimenPlan }) {
  const titleId = useId()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [newsletter, setNewsletter] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = email.trim()
    if (!isValidEmail(address)) {
      setError('Enter a valid email address.')
      return
    }
    if (!consent) {
      setError('Please confirm that we may email you this routine once.')
      return
    }
    const link = routineAbsoluteUrl(answers)
    if (!link.startsWith('https://theglamaffair.com/regimen-finder/')) {
      setError('The routine link could not be prepared.')
      return
    }
    setError('')
    if (honeypot.trim()) {
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      await postForm(NEWSLETTER_ENDPOINT, {
        form: 'routine',
        email: address,
        consent: 'yes',
        newsletter: newsletter ? 'yes' : 'no',
        link,
        summary: routineSummary(answers, plan),
        website_hp: '',
      })
      setStatus('sent')
    } catch {
      setStatus('idle')
      setError('The routine email could not be sent. Please try again.')
    }
  }

  if (status === 'sent') {
    return (
      <section className="email-routine" aria-labelledby={titleId}>
        <h3 id={titleId}>Email me my routine</h3>
        <p role="status">Thank you. Your routine email was received.</p>
      </section>
    )
  }

  return (
    <section className="email-routine" aria-labelledby={titleId}>
      <h3 id={titleId}>Email me my routine</h3>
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
            Email me my routine. I'm 18 or older and want The Glam Affair Luxury to send my Skin
            Regimen Finder picks to this email address. See the{' '}
            <a href="/privacy/" onClick={(event) => event.stopPropagation()}>
              Privacy Policy
            </a>.
          </span>
        </label>
        <label className="newsletter-consent">
          <input
            type="checkbox"
            name="newsletter"
            checked={newsletter}
            onChange={(event) => setNewsletter(event.target.checked)}
          />
          <span>Also send me occasional skincare guides, product picks, and clinic picks. Unsubscribe anytime.</span>
        </label>
        <p className="email-routine-note">
          Your routine is informational only and is not medical advice. We never sell your data.
        </p>
        <button className="btn btn-gold" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Email me my routine'}
        </button>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  )
}
