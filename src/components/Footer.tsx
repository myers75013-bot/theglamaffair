import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref } from '../lib/legalRoute'
import { BackToGlam } from './BackToGlam'
import { Monogram } from './Monogram'
import { NewsletterForm } from './NewsletterForm'
import { OutboundLink } from './OutboundLink'

const socialLinks = [
  {
    href: 'https://www.facebook.com/profile.php?id=61598342093328',
    label: 'The Glam Affair Luxury on Facebook',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M14.5 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V3h-2.2C12.6 3 11 4.6 11 6.8v1.7H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7z"
        />
      </svg>
    ),
  },
  {
    href: 'https://www.youtube.com/@theglamaffairluxury',
    label: 'The Glam Affair Luxury on YouTube',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z"
        />
      </svg>
    ),
  },
  {
    href: 'https://www.pinterest.com/theglamaffairluxury/',
    label: 'The Glam Affair Luxury on Pinterest',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.7-.2-1.9 0-2.7l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.5-.3 1.1.5 1.9 1.5 1.9 1.8 0 3.2-1.9 3.2-4.7 0-2.4-1.8-4.2-4.3-4.2-2.9 0-4.7 2.2-4.7 4.5 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.4-.7-2.3-2.7-2.3-4.4 0-3.6 2.6-6.9 7.5-6.9 4 0 7 2.8 7 6.6 0 3.9-2.5 7.1-5.9 7.1-1.2 0-2.2-.6-2.6-1.3l-.7 2.7c-.3 1-.9 2.2-1.4 3A9 9 0 1 0 12 3z"
        />
      </svg>
    ),
  },
]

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
      <NewsletterForm source="footer" />
      <nav className="footer-social" aria-label="Social media">
        {socialLinks.map((link) => (
          <OutboundLink key={link.href} href={link.href} kind="external" aria-label={link.label}>
            {link.icon}
          </OutboundLink>
        ))}
      </nav>
      <nav className="footer-links" aria-label="Site, legal, and contact">
        <a href="/about/">About</a>
        <a href="/medical-grade-skincare/">Skincare</a>
        <a href="/treatments/">Treatments</a>
        <a href="/treatment-centers/">Treatment centers</a>
        <a href="/partner/">Partner With Us</a>
        <a href="/guides/">Guides</a>
        <a href={legalHref('privacy')}>Privacy Policy</a>
        <a href={legalHref('terms')}>Terms of Service</a>
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      </nav>
      <p className="disclosure">
        FTC affiliate disclosure: The Glam Affair Luxury is an editorial affiliate site. We may earn a
        commission when you buy through links to Obagi Medical, Le Mieux, IMAGE Skincare, mixsoon, ShapewearUSA,
        Alastin Skincare, EltaMD, Revision Skincare, SkinCeuticals, Dermlane, Skin Cabinet, DermAvenue, SkinMedica, iS CLINICAL,
        Epicutis, skinbetter science, Pavise, True Beauty Lashes, Modern Age Skin, LaserAway, Advanced Dermatology, OVME, or other brands and clinics, at
        no additional cost to you.
        Recommendations are based on published product information and skin-profile matching. They are
        not medical advice, a diagnosis, or a substitute for care from a licensed clinician. Prices
        shown are typical retail figures and may change. Always read the product label and follow your
        provider’s instructions, especially after an aesthetic treatment.{' '}
        <BackToGlam />
      </p>
      <p className="trademark-notice">
        Obagi Medical®, SkinCeuticals®, Alastin Skincare®, EltaMD®, Revision Skincare®, Le Mieux®, IMAGE Skincare®,
        mixsoon, ShapewearUSA, ContourMD, Clearpoint Medical, Caromed, Fajas M & D,
        SkinMedica®, iS CLINICAL®, Epicutis®, skinbetter science®, Pavise®, True Beauty Lashes, True Glue,
        Modern Age Skin,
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
