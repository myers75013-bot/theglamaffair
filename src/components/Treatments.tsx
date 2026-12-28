import { useState } from 'react'
import { TREATMENT_FAMILIES, familyLabel, getItem, outboundUrl, type TreatmentFamily } from '../data/affiliates'
import { treatmentUrl, treatments } from '../data/treatments'

export function Treatments() {
  const [family, setFamily] = useState<TreatmentFamily | 'all'>('all')
  const visible = treatments.filter((treatment) => family === 'all' || treatment.family === family)
  const groups = TREATMENT_FAMILIES.filter((entry) => entry.id !== 'all').map((entry) => ({
    ...entry,
    items: visible.filter((treatment) => treatment.family === entry.id),
  }))

  return (
    <section className="section section-cream" id="treatments">
      <div className="section-heading">
        <p className="eyebrow">In the treatment room</p>
        <h2>Aesthetic treatments, then the recovery edit</h2>
        <p>
          Facials and peels, lasers, PRP, and injectables and fillers, each paired with skincare that
          respects freshly treated skin.
        </p>
      </div>

      <div className="chip-row family-row" role="group" aria-label="Filter treatments by type">
        {TREATMENT_FAMILIES.map((option) => (
          <button
            key={option.id}
            type="button"
            className={family === option.id ? 'chip is-active' : 'chip'}
            aria-pressed={family === option.id}
            onClick={() => setFamily(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="treatment-layout">
        <figure className="treatment-figure">
          <img
            src="/images/atelier.jpg"
            alt="The Glam Affair Luxury atelier, with black marble, gold lighting, blush velvet seating, and the GA monogram"
          />
        </figure>
        <div className="treatment-list">
          {groups.map((group) =>
            group.items.length === 0 ? null : (
              <section key={group.id} className="treatment-group" aria-labelledby={`treatment-${group.id}`}>
                <h3 id={`treatment-${group.id}`}>{group.label}</h3>
                {group.items.map((treatment) => (
                  <article key={treatment.id} className="treatment-card">
                    <p className="eyebrow">{familyLabel(treatment.family)}</p>
                    <h4>{treatment.name}</h4>
                    <p>{treatment.summary}</p>
                    <p className="muted">{treatment.downtime}</p>
                    <p className="eyebrow">Aftercare companions</p>
                    <ul className="companion-list">
                      {treatment.productIds.map((id) => {
                        const product = getItem(id)
                        return (
                          <li key={id}>
                            <a href={outboundUrl(product)} target="_blank" rel="sponsored noopener noreferrer">
                              {product.brand} {product.name}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                    <a
                      className="btn btn-gold"
                      href={treatmentUrl(treatment)}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                    >
                      {treatment.ctaLabel}
                    </a>
                  </article>
                ))}
              </section>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
