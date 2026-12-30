import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref } from '../lib/legalRoute'
import { Monogram } from './Monogram'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Monogram className="brand-mark" />
        <div>
          <p className="brand-name">The Glam Affair</p>
          <p className="brand-sub">
            <span className="hairline" aria-hidden="true" />
            Luxury Aesthetics
            <span className="hairline" aria-hidden="true" />
          </p>
          <p className="script-line">Never Settle for Ordinary.</p>
        </div>
      </div>
      <nav className="footer-links" aria-label="Site, legal, and contact">
        <a href="/about/">About</a>
        <a href="/medical-grade-skincare/">Skincare</a>
        <a href="/treatments/">Treatments</a>
        <a href="/guides/">Guides</a>
        <a href={legalHref('privacy')}>Privacy Policy</a>
        <a href={legalHref('terms')}>Terms of Service</a>
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      </nav>
      <p className="disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury is an editorial affiliate site. We may earn a
        commission when you buy through links to Obagi Medical, Le Mieux, IMAGE Skincare, mixsoon, ShapewearUSA,
        Alastin Skincare, EltaMD, Revision Skincare, SkinCeuticals, Dermlane, Skin Cabinet, DermAvenue, SkinMedica, iS CLINICAL,
        Epicutis, skinbetter science, Pavise, True Beauty Lashes, LaserAway, Advanced Dermatology, OVME, or other brands and clinics, at
        no additional cost to you.
        Recommendations are based on published product information and skin-profile matching. They are
        not medical advice, a diagnosis, or a substitute for care from a licensed clinician. Prices
        shown are typical retail figures and may change. Always read the product label and follow your
        provider’s instructions, especially after an aesthetic treatment.
      </p>
      <p className="trademark-notice">
        Obagi Medical®, SkinCeuticals®, Alastin Skincare®, EltaMD®, Revision Skincare®, Le Mieux®, IMAGE Skincare®,
        mixsoon, ShapewearUSA, ContourMD, Clearpoint Medical, Caromed, Fajas M & D,
        SkinMedica®, iS CLINICAL®, Epicutis®, skinbetter science®, Pavise®, True Beauty Lashes, True Glue,
        Dermlane, Skin Cabinet, DermAvenue,
        LaserAway®, Advanced Dermatology®, OVME®, Botox® Cosmetic, Xeomin®, Juvéderm®, Ultherapy®,
        Sofwave®, Morpheus8®, Sculptra®, Radiesse®, Profhilo®, Rejuran®, PicoWay®, BBL® HEROic, and
        MOXI® are trademarks of their respective owners. The Glam Affair Luxury is an independent
        editorial and affiliate publisher. References to third-party brands, products, clinics,
        practices, and providers are for identification only and do not imply endorsement,
        sponsorship, or affiliation unless expressly stated.
      </p>
      <p className="fine-print">
        The Glam Affair Luxury, owned by Jennifer Michelle Myers. 1314 W McDermott Dr Ste 106-138,
        Allen, TX 75013. {CONTACT_EMAIL}
      </p>
      <p className="fine-print">© 2026 The Glam Affair Luxury. All rights reserved.</p>
    </footer>
  )
}
