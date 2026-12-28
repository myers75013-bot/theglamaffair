import { useEffect, useId, useRef, useState } from 'react'
import { guides, type Guide } from '../data/guides'

export function Guides() {
  const [active, setActive] = useState<Guide | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const titleId = useId()

  useEffect(() => {
    if (!active) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      openerRef.current?.focus()
    }
  }, [active])

  return (
    <section className="section section-dark" id="guides">
      <div className="section-heading">
        <p className="eyebrow">The journal</p>
        <h2>Editorial guides</h2>
        <p>Short, readable notes on clinical skincare, recovery, and the order of actives.</p>
      </div>
      <div className="guide-grid">
        {guides.map((guide) => (
          <article key={guide.id} className="guide-card">
            <img src={guide.image} alt={guide.imageAlt} />
            <p className="eyebrow">{guide.kicker}</p>
            <h3>{guide.title}</h3>
            <p>{guide.dek}</p>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget
                setActive(guide)
              }}
            >
              Read the guide
            </button>
          </article>
        ))}
      </div>

      {active && (
        <div className="modal-backdrop" onClick={() => setActive(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <button ref={closeRef} className="modal-close" type="button" onClick={() => setActive(null)}>
              Close
            </button>
            <img src={active.image} alt="" />
            <p className="eyebrow">{active.kicker}</p>
            <h2 id={titleId}>{active.title}</h2>
            <p className="dek">{active.dek}</p>
            {active.sections.map((section) => (
              <section key={section.heading}>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
