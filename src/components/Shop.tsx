import { useMemo, useState } from 'react'
import {
  CATEGORIES,
  CONCERNS,
  TREATMENT_FAMILIES,
  catalog,
  type Category,
  type Concern,
  type TreatmentFamily,
} from '../data/affiliates'
import { BackToGlam } from './BackToGlam'
import { ProductCard } from './ProductCard'

export function Shop() {
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [concern, setConcern] = useState<Concern | 'all'>('all')
  const [family, setFamily] = useState<TreatmentFamily | 'all'>('all')

  const items = useMemo(
    () =>
      catalog.filter((item) => {
        const categoryMatch = category === 'all' || item.category === category
        const concernMatch = concern === 'all' || item.concerns.includes(concern)
        const familyMatch =
          family === 'all' || (item.kind === 'treatment' && item.family === family)
        return categoryMatch && concernMatch && familyMatch
      }),
    [category, concern, family],
  )

  const showFamilies = category === 'all' || category === 'treatments'
  const treatmentGroups =
    family === 'all' && (category === 'treatments' || category === 'all')
      ? TREATMENT_FAMILIES.filter((entry) => entry.id !== 'all').map((entry) => ({
          ...entry,
          items: items.filter((item) => item.kind === 'treatment' && item.family === entry.id),
        }))
      : []
  const productItems = items.filter((item) => item.kind === 'product')
  const groupedTreatments = treatmentGroups.some((group) => group.items.length > 0)

  return (
    <section className="section section-dark" id="shop">
      <div className="section-heading">
        <p className="eyebrow">The curated shop</p>
        <h2>Medical-grade and clinical luxury</h2>
        <p>
          Obagi Medical, Le Mieux, IMAGE Skincare, mixsoon, Alastin, EltaMD, Revision Skincare, SkinCeuticals,
          SkinMedica, iS CLINICAL, Epicutis, skinbetter science, Pavise, True Beauty Lashes, LaserAway,
          Advanced Dermatology, OVME, and additional aesthetic treatments. Modern Age Skin is luxury
          cosmetic skincare for peri- and post-menopausal skin. Filter by ritual step,
          treatment type, or the concern you want to address. EltaMD UV Clear is a hybrid sunscreen
          with zinc oxide and octinoxate, not a mineral-only formula. mixsoon cards show coupon
          JENNIFERMYERS10. Several clinical products open at Dermlane, Skin Cabinet, or DermAvenue, and lash
          pieces open at True Beauty Lashes. For context before you shop, read{' '}
          <a href="/guides/medical-grade-vs-drugstore-skincare/">medical-grade vs. drugstore skincare</a>,{' '}
          <a href="/guides/how-to-layer-vitamin-c-peptides-retinol/">how to layer vitamin C, peptides, and retinol</a>,
          and{' '}
          <a href="/guides/skinceuticals-vs-obagi-vitamin-c/">SkinCeuticals C E Ferulic vs. Obagi Professional-C</a>.
        </p>
      </div>

      <div className="filter-bar">
        <div className="chip-row" role="group" aria-label="Filter by category">
          {CATEGORIES.map((option) => (
            <button
              key={option.id}
              type="button"
              className={category === option.id ? 'chip is-active' : 'chip'}
              aria-pressed={category === option.id}
              onClick={() => {
                setCategory(option.id)
                if (option.id !== 'all' && option.id !== 'treatments') setFamily('all')
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
        <label className="concern-filter">
          Skin concern
          <select value={concern} onChange={(event) => setConcern(event.target.value as Concern | 'all')}>
            {CONCERNS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {showFamilies && (
        <div className="chip-row family-row" role="group" aria-label="Filter by treatment type">
          {TREATMENT_FAMILIES.map((option) => (
            <button
              key={option.id}
              type="button"
              className={family === option.id ? 'chip is-active' : 'chip'}
              aria-pressed={family === option.id}
              onClick={() => {
                setFamily(option.id)
                if (option.id !== 'all') setCategory('treatments')
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      <p className="result-count" aria-live="polite">
        {items.length} {items.length === 1 ? 'selection' : 'selections'}
      </p>

      <p className="inline-disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you purchase through
        links on this page, at no extra cost to you. Links may open a brand, clinic, or affiliate partner page.{' '}
        <BackToGlam />
      </p>

      {items.length === 0 ? (
        <p className="empty-state">No pieces match both filters. Choose another category or concern.</p>
      ) : groupedTreatments ? (
        <>
          {productItems.length > 0 && (
            <div className="product-grid">
              {productItems.map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          )}
          {treatmentGroups.map((group) =>
            group.items.length === 0 ? null : (
              <section key={group.id} className="shop-group" aria-labelledby={`shop-${group.id}`}>
                <h3 id={`shop-${group.id}`}>{group.label}</h3>
                <div className="product-grid">
                  {group.items.map((item) => (
                    <ProductCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ),
          )}
        </>
      ) : (
        <div className="product-grid">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}
