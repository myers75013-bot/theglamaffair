import { useMemo, useState } from 'react'
import { useBag } from '../context/BagContext'
import { checkoutItems } from '../data/commerce'
import { dropshipCheckoutReady, startCheckout } from '../lib/shopifyCart'
import {
  DROPSHIP_GROUP,
  consultBagItems,
  dropshipBagItems,
  dropshipSubtotal,
  formatMoney,
  groupBagItems,
  lineTotal,
  productBagItems,
} from '../lib/bag'
import { BagShare } from './BagShare'
import { BookConsult, ConsultDisclaimer } from './BookConsult'
import { OutboundLink } from './OutboundLink'

export function BagView({ heading = true }: { heading?: boolean }) {
  const { items, lines, remove, setQuantity } = useBag()
  const groups = useMemo(() => groupBagItems(items), [items])
  const dropship = useMemo(() => dropshipBagItems(items), [items])
  const consults = useMemo(() => consultBagItems(items), [items])
  const products = useMemo(() => productBagItems(items), [items])
  const [walkIndex, setWalkIndex] = useState<number | null>(null)
  const [visited, setVisited] = useState<string[]>([])
  const [checkoutError, setCheckoutError] = useState('')
  const [checkingOut, setCheckingOut] = useState(false)
  const checkoutReady = dropshipCheckoutReady()
  const total = products.every((item) => lineTotal(item) !== null)
    ? products.reduce((sum, item) => sum + (lineTotal(item) ?? 0), 0)
    : null
  const current = walkIndex === null ? null : groups[walkIndex]
  const next = walkIndex === null ? null : groups[walkIndex + 1]
  const houseSubtotal = dropshipSubtotal(items)

  function markVisited(group: string) {
    setVisited((currentVisited) => (currentVisited.includes(group) ? currentVisited : [...currentVisited, group]))
  }

  return (
    <div className="bag-view">
      {heading && <h2>Glam Bag</h2>}
      <p>Checkout happens on each brand's own site.</p>
      <p className="inline-disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you buy through links
        in this bag, at no extra cost to you.
      </p>
      {consults.length > 0 && <ConsultDisclaimer />}
      {items.length === 0 ? (
        <p className="empty-state">Your Glam Bag is empty. Add products, treatments, or clinics from the shop, treatment pages, or directories.</p>
      ) : (
        <>
          {dropship.length > 0 && (
            <section className="bag-group bag-dropship" aria-labelledby="bag-dropship">
              <h3 id="bag-dropship">{DROPSHIP_GROUP}</h3>
              <p className="bag-dropship-note">
                {checkoutReady
                  ? 'Secure checkout by Shopify. Each partner ships your items directly.'
                  : "Ships directly from each brand's partner."}
              </p>
              <ul>
                {dropship.map((item) => (
                  <li key={item.id} className="bag-item">
                    {item.image ? (
                      <img src={item.image} alt={item.imageAlt} width={72} height={72} loading="lazy" decoding="async" />
                    ) : (
                      <span className="bag-item-fallback" aria-hidden="true" />
                    )}
                    <div>
                      <p className="eyebrow">{item.brand}</p>
                      <p className="bag-item-name">{item.name}</p>
                      {item.variant && <p>{item.variant}</p>}
                      <p>{item.priceLabel}</p>
                      <div className="bag-qty">
                        <button
                          className="btn btn-ghost"
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => setQuantity(item.id, item.qty - 1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.qty}</span>
                        <button
                          className="btn btn-ghost"
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => setQuantity(item.id, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button className="btn btn-ghost" type="button" onClick={() => remove(item.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <p className="bag-subtotal">
                Subtotal {houseSubtotal === null ? 'unavailable' : formatMoney(houseSubtotal)}
              </p>
              {checkoutReady && (
                <>
                  <button
                    className="btn btn-gold"
                    type="button"
                    disabled={checkingOut}
                    onClick={() => {
                      setCheckoutError('')
                      setCheckingOut(true)
                      void startCheckout(checkoutItems(dropship)).catch((error: unknown) => {
                        setCheckoutError(error instanceof Error ? error.message : 'Checkout could not start. Please try again.')
                        setCheckingOut(false)
                      })
                    }}
                  >
                    Checkout
                  </button>
                  {checkoutError && (
                    <p className="bag-checkout-error" role="alert">
                      {checkoutError}
                    </p>
                  )}
                </>
              )}
            </section>
          )}
          {consults.length > 0 && (
            <section className="bag-group bag-consults" aria-labelledby="bag-consults">
              <h3 id="bag-consults">Treatments and clinics</h3>
              <ul>
                {consults.map((item) => (
                  <li key={item.id} className="bag-item">
                    {item.image ? (
                      <img src={item.image} alt={item.imageAlt} width={72} height={72} loading="lazy" decoding="async" />
                    ) : (
                      <span className="bag-item-fallback" aria-hidden="true" />
                    )}
                    <div>
                      <p className="eyebrow">{item.brand}</p>
                      <p className="bag-item-name">{item.name}</p>
                      <p>{item.priceLabel}</p>
                      <BookConsult href={item.href} />
                    </div>
                    <button className="btn btn-ghost" type="button" onClick={() => remove(item.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {groups.map((entry) => (
            <section key={entry.group} className="bag-group" aria-labelledby={`bag-${entry.group}`}>
              <h3 id={`bag-${entry.group}`}>{entry.group}</h3>
              <ul>
                {entry.items.map((item) => (
                  <li key={item.id} className="bag-item">
                    {item.image ? (
                      <img src={item.image} alt={item.imageAlt} width={72} height={72} loading="lazy" decoding="async" />
                    ) : (
                      <span className="bag-item-fallback" aria-hidden="true" />
                    )}
                    <div>
                      <p className="eyebrow">{item.brand}</p>
                      <p className="bag-item-name">{item.name}</p>
                      <p>{item.priceLabel}</p>
                    </div>
                    <button className="btn btn-ghost" type="button" onClick={() => remove(item.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <p className="bag-subtotal">
                Subtotal {entry.subtotal === null ? 'unavailable' : formatMoney(entry.subtotal)}
              </p>
              <div className="bag-shop-links">
                <OutboundLink
                  className="btn btn-gold"
                  href={entry.items[0].href}
                  kind="sponsored"
                  buyNotice
                  onClick={() => markVisited(entry.group)}
                >
                  Shop {entry.group}
                </OutboundLink>
                <p>This retailer is linked by product.</p>
                {entry.items.map((item) => (
                  <OutboundLink
                    key={item.id}
                    href={item.href}
                    kind="sponsored"
                    buyNotice
                    onClick={() => markVisited(entry.group)}
                  >
                    {item.ctaLabel}: {item.name}
                  </OutboundLink>
                ))}
              </div>
            </section>
          ))}
          {products.length > 0 && (
            <>
              <p className="bag-total">Estimated total {total === null ? 'unavailable' : formatMoney(total)}</p>
              <p className="bag-price-note">
                Prices set by each retailer; final price, tax and shipping are shown at checkout.
              </p>
            </>
          )}
          {groups.length > 0 && (
            <div className="bag-walk">
              {walkIndex === null ? (
                <OutboundLink
                  className="btn btn-gold"
                  href={groups[0].items[0].href}
                  kind="sponsored"
                  buyNotice
                  onClick={() => {
                    setWalkIndex(0)
                    markVisited(groups[0].group)
                  }}
                >
                  Shop all
                </OutboundLink>
              ) : current ? (
                <div className="bag-walk-step">
                  <p>
                    Step {walkIndex + 1} of {groups.length}: {current.group}
                    {visited.includes(current.group) ? ' · Visited' : ''}
                  </p>
                  <OutboundLink
                    className="btn btn-gold"
                    href={current.items[0].href}
                    kind="sponsored"
                    buyNotice
                    onClick={() => markVisited(current.group)}
                  >
                    Shop {current.group}
                  </OutboundLink>
                  {current.items.map((item) => (
                    <OutboundLink
                      key={item.id}
                      href={item.href}
                      kind="sponsored"
                      buyNotice
                      onClick={() => markVisited(item.group)}
                    >
                      {item.ctaLabel}: {item.name}
                    </OutboundLink>
                  ))}
                  {next ? (
                    <OutboundLink
                      className="btn btn-ghost"
                      href={next.items[0].href}
                      kind="sponsored"
                      buyNotice
                      onClick={() => {
                        markVisited(current.group)
                        markVisited(next.group)
                        setWalkIndex(walkIndex + 1)
                      }}
                    >
                      Next brand
                    </OutboundLink>
                  ) : (
                    <button className="btn btn-ghost" type="button" onClick={() => setWalkIndex(null)}>
                      Finish shopping
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          )}
          {groups.length > 0 && (
            <ol className="bag-walk-status">
              {groups.map((entry) => (
                <li key={entry.group}>
                  {entry.group}
                  {visited.includes(entry.group) ? ' · Visited' : ''}
                </li>
              ))}
            </ol>
          )}
          <BagShare ids={lines} />
        </>
      )}
    </div>
  )
}
