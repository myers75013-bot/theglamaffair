import { categoryLabel, familyLabel, outboundUrl, type CatalogItem } from '../data/affiliates'

export function ProductCard({ item }: { item: CatalogItem }) {
  return (
    <article className="product-card">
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
      <a className="btn btn-gold" href={outboundUrl(item)} target="_blank" rel="sponsored noopener noreferrer">
        {item.ctaLabel}
      </a>
    </article>
  )
}
