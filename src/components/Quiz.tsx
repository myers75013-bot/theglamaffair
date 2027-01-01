import { useEffect, useMemo, useState } from 'react'
import { CONCERNS, SKIN_TYPES, productUrl, type Concern, type SkinType } from '../data/affiliates'
import { useFindNearby } from '../context/findNearby'
import { targetFromCatalog } from '../lib/findTarget'
import { clearAllPrefs, clearRegimenPrefs, readRegimenPrefs, saveRegimenPrefs } from '../lib/prefs'
import { buildRegimen, type QuizAnswers, type RegimenStep, type RoutineLength } from '../lib/regimen'
import { readRoutineParam } from '../lib/routineShare'
import { AddToBagButton } from './AddToBagButton'
import { BackToGlam } from './BackToGlam'
import { EmailRoutineForm } from './EmailRoutineForm'
import { MedicalDisclaimer } from './MedicalDisclaimer'
import { NewsletterForm } from './NewsletterForm'
import { OutboundLink } from './OutboundLink'
import { ProductVisual } from './ProductVisual'
import { SaveRoutine } from './SaveRoutine'

const steps = ['Skin type', 'Primary concern', 'Routine'] as const

function StepList({ title, steps: regimenSteps }: { title: string; steps: RegimenStep[] }) {
  const { openFindNearby } = useFindNearby()

  return (
    <div className="regimen-column">
      <h3>{title}</h3>
      <ol>
        {regimenSteps.map((step) => {
          const target = targetFromCatalog(step.product)
          return (
          <li
            key={`${title}-${step.order}`}
            className="is-selectable"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest('a, button')) return
              openFindNearby(target, event.currentTarget)
            }}
          >
            <p className="step-kicker">
              Step {step.order} · {step.name}
            </p>
            <ProductVisual item={step.product} compact />
            <h4>{step.product.name}</h4>
            {step.product.size && <p className="product-size">{step.product.size}</p>}
            {step.product.soldOut && <p className="product-sold-out">Currently sold out at retailer</p>}
            <p className="eyebrow">{step.product.brand}</p>
            <p>{step.instruction}</p>
            <p className="muted">
              <strong>Actives:</strong> {step.product.actives.join(', ')}
            </p>
            <p>{step.why}</p>
            <div className="card-actions">
              <OutboundLink className="btn btn-gold" href={productUrl(step.product)} kind="sponsored" buyNotice>
                {step.product.ctaLabel}
              </OutboundLink>
              <button
                className="btn btn-ghost"
                type="button"
                onClick={(event) => openFindNearby(target, event.currentTarget)}
              >
                Find Nearby
              </button>
              <AddToBagButton id={step.product.id} />
            </div>
          </li>
          )
        })}
      </ol>
    </div>
  )
}

export function Quiz() {
  const [step, setStep] = useState(0)
  const [skinType, setSkinType] = useState<SkinType | null>(null)
  const [concern, setConcern] = useState<Concern | null>(null)
  const [routine, setRoutine] = useState<RoutineLength | null>(null)
  const [complete, setComplete] = useState(false)
  const [prefsNote, setPrefsNote] = useState('')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const shared = readRoutineParam(window.location.search)
    if (shared) {
      setSkinType(shared.skinType)
      setConcern(shared.concern)
      setRoutine(shared.routine)
      setStep(2)
      setComplete(true)
    } else {
      const saved = readRegimenPrefs()
      if (saved) {
        setSkinType(saved.skinType)
        setConcern(saved.concern)
        setRoutine(saved.routine)
        setStep(saved.complete ? 2 : saved.step)
        setComplete(saved.complete)
      }
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    if (!skinType && !concern && !routine && !complete) return
    saveRegimenPrefs({ skinType, concern, routine, step, complete })
  }, [hydrated, skinType, concern, routine, step, complete])

  const plan = useMemo(() => {
    if (!complete || !skinType || !concern || !routine) return null
    const answers: QuizAnswers = { skinType, concern, routine }
    return buildRegimen(answers)
  }, [complete, skinType, concern, routine])

  function reset() {
    setStep(0)
    setSkinType(null)
    setConcern(null)
    setRoutine(null)
    setComplete(false)
    setPrefsNote('')
    clearRegimenPrefs()
    if (window.location.search) window.history.replaceState(null, '', '/regimen-finder/')
  }

  function clearSavedSettings() {
    clearAllPrefs()
    reset()
    setPrefsNote('Saved settings were cleared from this browser.')
  }

  const canContinue =
    (step === 0 && skinType) || (step === 1 && concern) || (step === 2 && routine)

  return (
    <section className="section section-cream" id="regimen">
      <MedicalDisclaimer />
      <div className="section-heading">
        <p className="eyebrow">Interactive finder</p>
        <h2>Skin Regimen Finder</h2>
        <p>
          Three questions. A tailored morning and evening order, with the actives and the reason each
          product belongs on your profile. For the reasoning behind the order, read{' '}
          <a href="/guides/how-to-layer-vitamin-c-peptides-retinol/">how to layer vitamin C, peptides, and retinol</a>,{' '}
          <a href="/guides/medical-grade-vs-drugstore-skincare/">medical-grade vs. drugstore skincare</a>, and{' '}
          <a href="/guides/skinceuticals-vs-obagi-vitamin-c/">SkinCeuticals C E Ferulic vs. Obagi Professional-C</a>.
        </p>
      </div>

      {!plan ? (
        <div className="quiz-panel">
          <ol className="quiz-progress" aria-label="Quiz progress">
            {steps.map((label, index) => (
              <li key={label} className={index === step ? 'is-current' : index < step ? 'is-done' : ''}>
                <span>{index + 1}</span>
                {label}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <fieldset>
              <legend>What is your skin type?</legend>
              <div className="choice-grid">
                {SKIN_TYPES.map((option) => (
                  <label key={option.id} className={skinType === option.id ? 'choice is-selected' : 'choice'}>
                    <input
                      type="radio"
                      name="skinType"
                      value={option.id}
                      checked={skinType === option.id}
                      onChange={() => setSkinType(option.id)}
                    />
                    <strong>{option.label}</strong>
                    <span>{option.detail}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset>
              <legend>What is your primary skin concern?</legend>
              <div className="choice-grid">
                {CONCERNS.filter((option) => option.id !== 'all').map((option) => (
                  <label
                    key={option.id}
                    className={concern === option.id ? 'choice is-selected' : 'choice'}
                  >
                    <input
                      type="radio"
                      name="concern"
                      value={option.id}
                      checked={concern === option.id}
                      onChange={() => setConcern(option.id as Concern)}
                    />
                    <strong>{option.label}</strong>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend>Which routine do you prefer?</legend>
              <div className="choice-grid choice-grid-2">
                <label className={routine === 'essential' ? 'choice is-selected' : 'choice'}>
                  <input
                    type="radio"
                    name="routine"
                    checked={routine === 'essential'}
                    onChange={() => setRoutine('essential')}
                  />
                  <strong>Essential 3-Step</strong>
                  <span>Cleanse, treat, and protect or moisturize. A polished daily minimum.</span>
                </label>
                <label className={routine === 'complete' ? 'choice is-selected' : 'choice'}>
                  <input
                    type="radio"
                    name="routine"
                    checked={routine === 'complete'}
                    onChange={() => setRoutine('complete')}
                  />
                  <strong>Complete 5-Step Luxury</strong>
                  <span>A fuller morning and evening order with antioxidant, corrector, and recovery steps.</span>
                </label>
              </div>
            </fieldset>
          )}

          <div className="quiz-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
              Back
            </button>
            {step < 2 ? (
              <button className="btn btn-gold" type="button" disabled={!canContinue} onClick={() => setStep((value) => value + 1)}>
                Continue
              </button>
            ) : (
              <button className="btn btn-gold" type="button" disabled={!canContinue} onClick={() => setComplete(true)}>
                Reveal my regimen
              </button>
            )}
          </div>
          <p className="quiz-saved-note">
            Answers stay in this browser so the finder can pre-fill them next time.
          </p>
          <button className="btn btn-ghost" type="button" onClick={clearSavedSettings}>
            Clear my saved settings
          </button>
          {prefsNote && <p role="status">{prefsNote}</p>}
        </div>
      ) : (
        <div className="regimen-result">
          <div className="result-intro">
            <p className="eyebrow">Your edit</p>
            <h3>{plan.title}</h3>
            <p>{plan.summary}</p>
            <ul className="note-list">
              {plan.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="quiz-actions">
              <button className="btn btn-ghost" type="button" onClick={reset}>
                Retake the quiz
              </button>
              <button className="btn btn-ghost" type="button" onClick={clearSavedSettings}>
                Clear my saved settings
              </button>
            </div>
            {skinType && concern && routine && (
              <SaveRoutine answers={{ skinType, concern, routine }} />
            )}
            {skinType && concern && routine && (
              <EmailRoutineForm answers={{ skinType, concern, routine }} plan={plan} />
            )}
            {prefsNote && <p role="status">{prefsNote}</p>}
          </div>
          <NewsletterForm source="regimen-finder" />
          <p className="inline-disclosure">
            FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you buy through
            the recommendation links below, at no extra cost to you.{' '}
            <BackToGlam />
          </p>
          <div className="regimen-grid">
            <StepList title="Morning" steps={plan.am} />
            <StepList title="Evening" steps={plan.pm} />
          </div>
        </div>
      )}
    </section>
  )
}
