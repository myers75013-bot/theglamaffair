import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref } from '../lib/legalRoute'
import { MedicalDisclaimer } from './MedicalDisclaimer'

export function AboutPage() {
  return (
    <article className="legal-page about-page">
      <MedicalDisclaimer />
      <p className="eyebrow">Editorial standards</p>
      <h1>About The Glam Affair Luxury</h1>
      <p className="legal-updated">Updated January 1, 2027</p>
      <div className="legal-copy">
        <p>
          The Glam Affair Luxury, owned by Jennifer Michelle Myers, is an independent editorial and
          affiliate publisher. The site helps readers compare medical-grade facial skincare, build a
          regimen, and find aesthetic treatments, clinics, and doctors. It is not a clinic, and it
          does not provide medical care.
        </p>
        <h2>How products are selected</h2>
        <p>
          The curated shop includes published medical-grade and clinical skincare from brands whose
          official product pages we can verify. Modern Age Skin listings are luxury cosmetic
          skincare for peri- and post-menopausal skin. Each listing keeps the product name, size, typical
          retail price, and active ingredients from those sources. Prices can change. We do not
          invent ratings, reviews, or clinical results.
        </p>
        <h2>How treatments, centers, and doctors are selected</h2>
        <p>
          Treatment notes describe published procedures, typical downtime, and aftercare companions.
          Treatment centers and doctors are listed only when an official practice or profile page
          supports the name, location, and credential note shown. Credential notes stay within what
          those sources state. A listing is editorial identification, not an endorsement or a
          guarantee of availability.
        </p>
        <h2>Paid clinic placements</h2>
        <p>
          Some clinic listings are paid placements. A paid listing is labeled Featured Partner – Paid
          Listing, or Sponsored in tight spaces, and a Featured or Spotlight badge may also appear.
          A paid tier does not change order unless that label is shown. Labeled paid cards may sit in
          a labeled section. Paid placement is not an endorsement or a medical recommendation, and it
          does not mean The Glam Affair Luxury has evaluated clinical results.
        </p>
        <h2>How affiliate links work</h2>
        <p>
          Some shop buttons use affiliate tracking links. If you buy through one, The Glam Affair
          Luxury may earn a commission at no extra cost to you. When an affiliate link is not
          available, the button opens the official brand or clinic page. Recommendations are based
          on published product information and skin-profile matching, not on commission. Read the{' '}
          <a href={legalHref('terms')}>Terms of Service</a> and{' '}
          <a href={legalHref('privacy')}>Privacy Policy</a> for the full disclosures.
        </p>
        <h2>Guides and review dates</h2>
        <p>
          Editorial guides show a review date and an update date. They are written for general
          education and point to public sources such as the U.S. Food and Drug Administration and
          the American Academy of Dermatology. They are not a diagnosis or a substitute for care
          from a licensed clinician.
        </p>
        <h2>Contact</h2>
        <p>
          Mailing address: 1314 W McDermott Dr Ste 106-138, Allen, TX 75013. Email:{' '}
          <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </article>
  )
}
