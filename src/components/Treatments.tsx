import { useState } from 'react'
import { TREATMENT_FAMILIES, familyLabel, getItem, productUrl, type TreatmentFamily } from '../data/affiliates'
import { treatmentUrl, treatments } from '../data/treatments'
import { useFindNearby } from '../context/findNearby'
import { consultHref } from '../lib/consult'
import { targetFromTreatment } from '../lib/findTarget'
import { AddToBagButton } from './AddToBagButton'
import { BackToGlam } from './BackToGlam'
import { BookConsult } from './BookConsult'
import { FeaturedClinics } from './FeaturedClinics'
import { FindNearbyButton } from './FindNearbyButton'
import { MedicalDisclaimer } from './MedicalDisclaimer'
import { OutboundLink } from './OutboundLink'

export function Treatments({ family: lockedFamily }: { family?: TreatmentFamily }) {
  const { openFindNearby } = useFindNearby()
  const [family, setFamily] = useState<TreatmentFamily | 'all'>(lockedFamily ?? 'all')
  const activeFamily = lockedFamily ?? family
  const visible = treatments.filter((treatment) => activeFamily === 'all' || treatment.family === activeFamily)
  const groups = TREATMENT_FAMILIES.filter((entry) => entry.id !== 'all').map((entry) => ({
    ...entry,
    items: visible.filter((treatment) => treatment.family === entry.id),
  }))

  return (
    <section className="section section-cream" id="treatments">
      <MedicalDisclaimer />
      <div className="section-heading">
        <p className="eyebrow">In the treatment room</p>
        <h2>Aesthetic treatments, then the recovery edit</h2>
        <p>
          Facials and peels, lasers, PRP, and injectables and fillers, each paired with skincare that
          respects freshly treated skin.
          {(activeFamily === 'lasers' || activeFamily === 'prp') && (
            <>
              {' '}
              After a procedure, read{' '}
              <a href="/guides/skincare-after-laser-treatment/">skincare after laser treatment</a> and
              follow the written instructions from the clinician who treated you.
            </>
          )}
          {(activeFamily === 'all' || activeFamily === 'lasers') && (
            <>
              {' '}
              Compare devices in <a href="/treatments/laser/moxi-vs-bbl/">MOXI vs. BBL</a>.
            </>
          )}
          {(activeFamily === 'all' || activeFamily === 'prp') && (
            <>
              {' '}
              Compare procedures in{' '}
              <a href="/treatments/prp/prp-facial-vs-microneedling/">PRP facial vs. microneedling</a>.
            </>
          )}
          {(activeFamily === 'all' || activeFamily === 'injectables') && (
            <>
              {' '}
              Compare products in <a href="/treatments/injectables/botox-vs-xeomin/">Botox vs. Xeomin</a>.
            </>
          )}
        </p>
        <p>
          <FindNearbyButton />
        </p>
      </div>

      {!lockedFamily && (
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
      )}

      <p className="inline-disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you book or buy
        through the treatment and aftercare links below, at no extra cost to you.{' '}
        <BackToGlam />
      </p>

      <FeaturedClinics treatmentIds={visible.map((treatment) => treatment.id)} />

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
                {group.items.map((treatment) => {
                  const target = targetFromTreatment(treatment)
                  return (
                  <article
                    key={treatment.id}
                    className="treatment-card is-selectable"
                    onClick={(event) => {
                      if ((event.target as HTMLElement).closest('a, button')) return
                      openFindNearby(target, event.currentTarget)
                    }}
                  >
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
                            <OutboundLink href={productUrl(product)} kind="sponsored" buyNotice>
                              {product.brand} {product.name}
                            </OutboundLink>
                            {product.kind === 'product' && <AddToBagButton id={product.id} />}
                          </li>
                        )
                      })}
                    </ul>
                    <div className="card-actions">
                      <OutboundLink className="btn btn-gold" href={treatmentUrl(treatment)} kind="sponsored" buyNotice>
                        {treatment.ctaLabel}
                      </OutboundLink>
                      <button
                        className="btn btn-ghost"
                        type="button"
                        onClick={(event) => openFindNearby(target, event.currentTarget)}
                      >
                        Find Nearby
                      </button>
                      <a className="btn btn-ghost" href={`/treatment-centers/?treatment=${treatment.id}`}>
                        Treatment centers
                      </a>
                      <a className="btn btn-ghost" href="/doctors/">
                        Doctors
                      </a>
                      <AddToBagButton id={treatment.id} />
                    </div>
                    <BookConsult
                      href={consultHref(undefined, treatment.officialUrl)}
                      affiliateUrl={treatment.affiliateUrl}
                    />
                  </article>
                  )
                })}
              </section>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
