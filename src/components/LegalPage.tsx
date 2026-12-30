import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref, type LegalView } from '../lib/legalRoute'

export function LegalPage({ view }: { view: LegalView }) {
  return (
    <article className="legal-page">
      <p className="eyebrow">{view === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</p>
      <h1>{view === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h1>
      <p className="legal-updated">
        Last updated {view === 'privacy' ? 'December 28, 2026' : 'December 29, 2026'}
      </p>
      {view === 'privacy' ? <PrivacyCopy /> : <TermsCopy />}
      <p className="legal-switch">
        {view === 'privacy' ? (
          <a href={legalHref('terms')}>Read the Terms of Service</a>
        ) : (
          <a href={legalHref('privacy')}>Read the Privacy Policy</a>
        )}
      </p>
    </article>
  )
}

function PrivacyCopy() {
  return (
    <div className="legal-copy">
      <p>
        The Glam Affair Luxury is an editorial affiliate site. This policy explains what the site
        does with information when you browse, use Find Nearby, or write to us.
      </p>

      <h2>Who we are</h2>
      <p>
        This site is operated by The Glam Affair Luxury, owned by Jennifer Michelle Myers, 1314 W
        McDermott Dr Ste 106-138, Allen, TX 75013. Privacy questions and requests:{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Find Nearby and third-party map services</h2>
      <p>
        Find Nearby looks up a place and nearby clinics only when you ask it to. Depending on what
        you enter, the browser sends that request directly to third-party services. The Glam Affair
        does not operate those services and does not receive a copy on a Glam Affair server.
      </p>
      <ul>
        <li>
          When the United States is selected, a U.S. ZIP code is sent to Zippopotam to resolve the
          ZIP into a city and coordinates. Other postal codes are not sent to Zippopotam.
        </li>
        <li>
          A postal code, city, or country is sent to Nominatim / OpenStreetMap to resolve
          coordinates. If a country is selected, that country is included in the lookup.
        </li>
        <li>
          If you choose Use My Location, the browser asks for permission and, if you allow it, reads
          coordinates from the device. Those coordinates are then sent to Nominatim / OpenStreetMap
          to name the place, and to the clinic-directory searches described below.
        </li>
        <li>
          Nearby clinic and studio search sends the coordinates and chosen radius to the Overpass
          API. If Overpass is unavailable, the same search may fall back to Nominatim /
          OpenStreetMap.
        </li>
        <li>
          The map display requests Esri/ArcGIS map tiles. Those tile requests reveal the map area
          being viewed, along with ordinary technical details such as IP address, to Esri/ArcGIS.
        </li>
      </ul>
      <p>
        Directions and fallback search links open Google Maps in a new tab. Google then receives the
        destination or search query you chose to open.
      </p>

      <h2>What stays in this browser session</h2>
      <p>
        After a successful place lookup, Find Nearby stores the resolved place in this browser’s{' '}
        <code>sessionStorage</code> under the key <code>glam-nearby-place</code>. That saved place
        can include coordinates, a label, city, state, postal code, country, and country code. It is kept only for the current
        browser session so a later Find Nearby search can reuse it.
      </p>
      <p>
        The saved place is never sent to a Glam Affair server. The site does not store it in cookies
        or in <code>localStorage</code>. Closing the browser session clears it. You can also
        clear site data for this page in the browser.
      </p>

      <h2>Hosting and technical data</h2>
      <p>
        Our hosting and security providers (including Render and Cloudflare) may process standard
        technical information such as IP address, browser type, and request time to deliver and
        protect the site. We do not use advertising or analytics trackers.
      </p>

      <h2>Email</h2>
      <p>
        If you write to us, we use your message and contact details only to respond and keep ordinary
        business records.
      </p>

      <h2>Affiliate links and merchant sites</h2>
      <p>
        Product, treatment, and booking buttons may be affiliate links. If you follow one, you leave
        this site for a brand, clinic, or other merchant. Those sites have their own privacy
        practices. The Glam Affair Luxury may earn a commission if you buy through an affiliate
        link, at no additional cost to you.
      </p>

      <h2>Partner inquiries</h2>
      <p>
        The partner form does not submit to a Glam Affair inbox. It opens your email app with a
        message addressed to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. What you send is handled as ordinary email.
      </p>

      <h2>Children</h2>
      <p>
        This site is intended for adults and is not directed to children under 13. We do not
        knowingly collect children's personal data.
      </p>

      <h2>Your privacy rights</h2>
      <p>
        Depending on where you live, including under the Texas Data Privacy and Security Act, you
        may have the right to confirm whether we process your personal data, access it, correct it,
        delete it, obtain a portable copy, and opt out of the sale of personal data, targeted
        advertising, or certain profiling. We do not sell personal data, including precise
        geolocation data, and we do not use it for targeted advertising. Location details you enter
        in Find Nearby are sent directly from your browser to the third-party map services listed
        above and are kept only in your browser session. To make a request, email{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. We will respond within 45 days. If we decline
        a request, you may appeal by replying to our decision, and you may contact the Texas
        Attorney General.
      </p>

      <h2>Changes</h2>
      <p>We will post any updates to this policy on this page with a revised date.</p>

      <h2>Contact</h2>
      <p>
        For privacy questions, write to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>
    </div>
  )
}

function TermsCopy() {
  return (
    <div className="legal-copy">
      <p>
        These terms cover use of The Glam Affair Luxury, owned by Jennifer Michelle Myers, including
        the regimen finder, curated shop, treatment edit, treatment-center and doctor directories,
        and Find Nearby.
      </p>

      <h2>Medical &amp; Skincare Disclaimer</h2>
      <p>
        The Glam Affair Luxury provides editorial and informational content only. Our Skin Regimen
        Finder, product notes, guides, and treatment and aftercare descriptions — including
        references to retinoids, acids, neuromodulators such as Botox Cosmetic and Xeomin,
        dermal fillers and biostimulators such as Juvéderm, Sculptra, and Radiesse, and device
        treatments such as Ultherapy, Sofwave, and Morpheus8 — are not medical, dermatological, or professional advice,
        diagnosis, or treatment, and do not create a provider-patient relationship. Individual
        results and suitability vary. Always consult a licensed dermatologist or qualified clinician
        before starting medical-grade actives, and follow your treating provider's instructions
        before, during, and after any aesthetic procedure. Compression garments, including facial
        and neck wraps, should be used as directed by the treating provider. If you experience an
        adverse reaction, seek medical care promptly.
      </p>

      <h2>Trademarks &amp; Non-Affiliation</h2>
      <p>
        Obagi Medical®, SkinCeuticals®, Alastin Skincare®, EltaMD®, Revision Skincare®, Le Mieux®, IMAGE Skincare®,
        mixsoon, ShapewearUSA, ContourMD, Clearpoint Medical, Caromed, Fajas M & D,
        SkinMedica®, iS CLINICAL®, Epicutis®, skinbetter science®, Pavise®, True Beauty Lashes, True Glue,
        Dermlane, Skin Cabinet, DermAvenue,
        LaserAway®, Advanced Dermatology®, OVME®, Botox® Cosmetic, Xeomin®, Juvéderm®, Ultherapy®,
        Sofwave®, Morpheus8®, Sculptra®, Radiesse®, Profhilo®, Rejuran®, PicoWay®, BBL® HEROic, and
        MOXI® are trademarks of their respective owners. The Glam Affair Luxury is an independent
        editorial and affiliate publisher. Brand, product, clinic, practice, and provider names are
        used for identification only and do not imply endorsement, sponsorship, or affiliation
        unless expressly stated.
      </p>

      <h2>Affiliate links and third-party sites</h2>
      <p>
        Shop, booking, locator, directions, and map links may take you to third-party sites. The
        Glam Affair Luxury may earn a commission when you buy through an affiliate link, at no
        additional cost to you. We do not control merchant prices, inventory, clinic availability, or
        the content of those sites.
      </p>

      <h2>Paid clinic placements</h2>
      <p>
        Some clinic listings in the treatment-center directory, Find Nearby, and on treatment pages
        are paid placements. Those listings are labeled Sponsored/Featured Partner. A paid placement
        is not an endorsement or a medical recommendation. Confirm services, credentials, and
        suitability with the clinic before you book.
      </p>

      <h2>Find Nearby</h2>
      <p>
        Find Nearby shows publicly listed places and straight-line distances. Listings can be
        incomplete or out of date. Confirm services, hours, and credentials with the provider before
        you book. Location lookups use third-party map and directory services, as described in the{' '}
        <a href={legalHref('privacy')}>Privacy Policy</a>.
      </p>

      <h2>Partner form</h2>
      <p>
        A Featured or Spotlight placement inquiry opens your email app so you can write to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. Sending the form on this page does not by
        itself deliver a message to a server inbox, and this site does not take payment for a
        placement.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You agree not to misuse the site, interfere with its operation, attempt unauthorized access,
        scrape it at a scale that burdens the service, or use it for unlawful purposes.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The site's original text, design, monogram, and branding belong to The Glam Affair Luxury.
        You may not copy or republish them without permission, except for personal, non-commercial
        use.
      </p>

      <h2>No warranty</h2>
      <p>
        The site and its content are provided "as is" and "as available," without warranties of any
        kind, express or implied, including accuracy, completeness, merchantability, or fitness for a
        particular purpose. Third-party listings, prices, and availability may change without notice.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, The Glam Affair Luxury and its owner are not liable
        for any indirect, incidental, special, consequential, or punitive damages, or for any injury
        or loss arising from your use of the site, reliance on its content, or dealings with
        third-party brands, clinics, or websites.
      </p>

      <h2>Indemnity</h2>
      <p>
        You agree to indemnify The Glam Affair Luxury against claims arising from your misuse of the
        site or violation of these terms.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Texas, without regard to conflict-of-law
        rules. Any dispute will be brought exclusively in the state or federal courts located in
        Collin County, Texas.
      </p>

      <h2>Copyright complaints (DMCA)</h2>
      <p>
        If you believe content on this site infringes your copyright, send a written notice to our
        designated agent with: (1) your physical or electronic signature; (2) identification of the
        copyrighted work; (3) identification and location of the material claimed to infringe; (4)
        your name, address, telephone number, and email; (5) a statement that you have a good-faith
        belief the use is not authorized by the copyright owner, its agent, or the law; and (6) a
        statement, under penalty of perjury, that the information is accurate and that you are the
        copyright owner or authorized to act for the owner. Send notices to: DMCA Agent, The Glam
        Affair Luxury, 1314 W McDermott Dr Ste 106-138, Allen, TX 75013, or{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. If your material was removed and you believe
        this was a mistake, you may send a counter-notice with the information required by 17 U.S.C.
        § 512(g).
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms by posting a revised version with a new date. Continued use of the
        site means you accept the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>
    </div>
  )
}
