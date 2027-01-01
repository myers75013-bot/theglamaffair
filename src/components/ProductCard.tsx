import { categoryLabel, familyLabel, productUrl, type CatalogItem } from '../data/affiliates'
import { useFindNearby } from '../context/findNearby'
import { targetFromCatalog } from '../lib/findTarget'
import { consultHref } from '../lib/consult'
import { AddToBagButton } from './AddToBagButton'
import { BookConsult } from './BookConsult'
import { OutboundLink } from './OutboundLink'
import { ProductVisual } from './ProductVisual'

export function ProductCard({ item }: { item: CatalogItem }) {
  const { openFindNearby } = useFindNearby()
  const target = targetFromCatalog(item)

  return (
    <article
      id={item.id}
      className="product-card is-selectable"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('a, button')) return
        openFindNearby(target, event.currentTarget)
      }}
    >
      <ProductVisual item={item} />
      <p className="eyebrow">{item.brand}</p>
      <h3>{item.name}</h3>
      <p className="product-meta">
        <span>{item.family ? familyLabel(item.family) : categoryLabel(item.category)}</span>
        <span>{item.priceLabel}</span>
      </p>
      {item.size && <p className="product-size">{item.size}</p>}
      {item.couponCode && <p className="product-coupon">Coupon {item.couponCode}</p>}
      {item.soldOut && <p className="product-sold-out">Currently sold out at retailer</p>}
      <p>{item.summary}</p>
      <ul className="active-list">
        {item.actives.map((active) => (
          <li key={active}>{active}</li>
        ))}
      </ul>
      <div className="card-actions">
        <OutboundLink className="btn btn-gold" href={productUrl(item)} kind="sponsored" buyNotice>
          {item.ctaLabel}
        </OutboundLink>
        <button className="btn btn-ghost" type="button" onClick={(event) => openFindNearby(target, event.currentTarget)}>
          Find Nearby
        </button>
        <AddToBagButton id={item.id} />
      </div>
      {item.kind === 'treatment' && (
        <BookConsult href={consultHref(undefined, item.officialUrl)} affiliateUrl={item.affiliateUrl} />
      )}
    </article>
  )
}
