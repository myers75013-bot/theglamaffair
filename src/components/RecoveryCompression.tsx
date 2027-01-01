import { productUrl, recoveryGarments } from '../data/affiliates'
import { AddToBagButton } from './AddToBagButton'
import { BackToGlam } from './BackToGlam'
import { OutboundLink } from './OutboundLink'

export function RecoveryCompression() {
  return (
    <section className="section section-cream" id="recovery-compression">
      <div className="section-heading">
        <p className="eyebrow">After the procedure</p>
        <h2>Post-procedure compression</h2>
        <p>
          Facial and neck compression garments from ShapewearUSA, listed for people whose treating
          provider has recommended a garment. These pieces are separate from the skincare shop.
        </p>
      </div>
      <p className="recovery-note" role="note">
        Compression garments should be used as directed by the treating provider. Fit, timing, and
        how long to wear a garment are clinical decisions. This list is not medical advice, and it
        does not replace the instructions from your surgeon or clinician.
      </p>
      <p className="inline-disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury may earn a commission if you buy through
        these ShapewearUSA links, at no extra cost to you. Coupon JENNIFERMYERS is shown on each
        garment.{' '}
        <BackToGlam />
      </p>
      <div className="product-grid">
        {recoveryGarments.map((item) => (
          <article key={item.id} className="product-card">
            <div className="product-frame">
              <img src={item.image} alt={item.imageAlt} width={800} height={800} loading="lazy" decoding="async" />
            </div>
            <p className="eyebrow">{item.brand}</p>
            <h3>{item.name}</h3>
            <p className="product-meta">
              <span>ShapewearUSA</span>
              <span>{item.priceLabel}</span>
            </p>
            <p className="product-size">{item.size}</p>
            <p className="product-coupon">Coupon {item.couponCode}</p>
            <p>{item.summary}</p>
            <ul className="active-list">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <div className="card-actions">
              <OutboundLink className="btn btn-gold" href={productUrl(item)} kind="sponsored" buyNotice>
                Shop Now
              </OutboundLink>
              <AddToBagButton id={item.id} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
