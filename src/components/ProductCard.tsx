import { categoryLabel, familyLabel, outboundUrl, type CatalogItem } from '../data/affiliates'
import { useFindNearby } from '../context/findNearby'
import { targetFromCatalog } from '../lib/findTarget'

export function ProductCard({ item }: { item: CatalogItem }) {
  const { openFindNearby } = useFindNearby()
  const target = targetFromCatalog(item)

  return (
    <article
      className="product-card is-selectable"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('a, button')) return
        openFindNearby(target, event.currentTarget)
      }}
    >
      <div className="product-vessel" aria-hidden="true">
        <span>{item.brand.slice(0, 1)}</span>
      </div>
      <p className="eyebrow">{item.brand}</p>
      <h3>{item.name}</h3>
      <p className="product-meta">
        <span>{item.family ? familyLabel(item.family) : categoryLabel(item.category)}</span>
        <span>{item.priceLabel}</span>
      </p>
      <p>{item.summary}</p>
      <ul className="active-list">
        {item.actives.map((active) => (
          <li key={active}>{active}</li>
        ))}
      </ul>
      <div className="card-actions">
        <a className="btn btn-gold" href={outboundUrl(item)} target="_blank" rel="sponsored noopener noreferrer">
          {item.ctaLabel}
        </a>
        <button className="btn btn-ghost" type="button" onClick={(event) => openFindNearby(target, event.currentTarget)}>
          Find Nearby
        </button>
      </div>
    </article>
  )
}
