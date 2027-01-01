import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref, type LegalView } from '../lib/legalRoute'

export function LegalPage({ view }: { view: LegalView }) {
  return (
    <article className="legal-page">
      <p className="eyebrow">{view === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</p>
      <h1>{view === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h1>
      <p className="legal-updated">
        Last updated January 1, 2027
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
        does with information when you browse, use Find Nearby, join the newsletter, save settings on
        your device, or write to us.
      </p>

      <h2>Who we are</h2>
      <p>
        This site is operated by The Glam Affair Luxury, owned by Jennifer Michelle Myers, 1314 W
        McDermott Dr Ste 106-138, Allen, TX 75013. Privacy questions and requests:{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Country preselection for Find Nearby</h2>
      <p>
        When Find Nearby opens and you have not already saved a country choice, the browser asks
        api.country.is for a country code based on the visitor’s IP address. That lookup is used only
        to preselect the map country. The site does not store or log the IP address, and it sends
        nothing else to that service. Only the country code is kept, on your device, in the saved
        settings described below. If the lookup fails or is blocked, the site guesses a country from
        the browser timezone or language, then falls back to the United States. A saved preference or
        a country you choose yourself always wins over detection. Clear my saved settings removes the
        stored country code.
      </p>

      <h2>Find Nearby and third-party map services</h2>
      <p>
        Find Nearby looks up a place and nearby clinics only when you ask it to. Depending on what
        you enter, the browser sends that request directly to third-party services. The Glam Affair
        does not operate those services and does not receive a copy on a Glam Affair server.
      </p>
      <ul>
        <li>
          When the United States is selected, or when no country is selected, a U.S. ZIP code is sent
          to Zippopotam to resolve the ZIP into a city and coordinates. Other postal codes are not
          sent to Zippopotam.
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

      <h2>Saved settings on this device</h2>
      <p>
        The Skin Regimen Finder, Find Nearby and the Glam Bag can save your choices in this browser’s{' '}
        <code>localStorage</code> under the keys <code>ga:prefs:v1</code> and <code>ga:bag:v1</code>. Finder settings can include
        skin type, concern, routine length, the current step, and whether results were shown. Find
        Nearby settings can include country, location text, the treatment or product the search was
        opened for, radius, units, and the resolved place. A resolved place can include coordinates, a
        label, city, state, postal code, country, and country code. The detected country code is kept
        in the same saved settings so the country lookup runs at most once until you clear them.
      </p>
      <p>
        These settings stay on your device. They are not sent to a Glam Affair server. Nothing is
        stored server-side for this feature. If the browser blocks storage, the finder and Find Nearby
        still work for the current visit and simply do not remember the choices. Use Clear my saved
        settings on either feature, or clear site data for this page, to remove them.
      </p>
      <p>
        Save my routine can put the quiz answers in the page address, as skin type, concern, and
        routine length. That share link contains only those quiz answers. It does not include a name,
        email address, or other personal data, and it is not stored on a Glam Affair server.
      </p>
      <p>
        When you follow a buy link, this site can show a short return notice. A flag that the notice
        has already appeared is kept in this browser’s <code>sessionStorage</code> for the current
        visit only. It stays on your device and is not a cookie.
      </p>

      <h2>Hosting and technical data</h2>
      <p>
        Our hosting and security providers (including Render and Cloudflare) may process standard
        technical information such as IP address, browser type, and request time to deliver and
        protect the site. We do not use advertising or analytics trackers.
      </p>

      <h2>AvantLink verification</h2>
      <p>
        The homepage temporarily loads an AvantLink verification script from classic.avantlink.com so
        the affiliate program can confirm the site. That request can reveal ordinary technical details,
        such as IP address and browser type, to AvantLink. The script is not an analytics tracker and
        is not loaded on other pages.
      </p>

      <h2>Email</h2>
      <p>
        If you write to us, we use your message and contact details only to respond and keep ordinary
        business records.
      </p>

      <h2>Newsletter</h2>
      <p>
        If you join The Glam Affair Luxury newsletter, we collect your email address, a record of
        consent, the page you signed up from, and whether the signup came from the footer or the Skin
        Regimen Finder. We use that information only to send skincare guides, curated edits, and news,
        and to keep a record of the signup. You can unsubscribe at any time using the unsubscribe
        link in any newsletter email or by writing to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>; we honor requests within 10 business days. We
        keep newsletter signups while you're subscribed, and after you unsubscribe we keep only your
        email address on a do-not-email list so we don't email you again.
      </p>

      <h2>Email me my routine</h2>
      <p>
        If you ask us to email your Skin Regimen Finder routine, we collect your email address, the
        date and time of your request, and whether you also opted in to the newsletter. We send you
        one email with a summary of the picks you chose (such as skin type, concern, and routine
        length) and a link to reopen them. Your quiz answers are carried in that link and in the
        email itself; they are not saved in our signup records. Skin type and concerns are
        preferences you choose to share, not a medical diagnosis, and we use them only to send the
        email you asked for.
      </p>
      <p>
        The email is sent with Google (Gmail and Google Apps Script) from The Glam Affair Luxury's
        Google account, and your email address is logged in that account's Google Sheet. Google acts
        as our service provider and processes this data on our behalf. We use the address only to
        send the routine you requested and to prevent misuse, such as repeated requests. We do not
        add you to any mailing list unless you check the separate newsletter box, and we never sell
        your data or use it for targeted advertising.
      </p>
      <p>
        We delete routine-email records, including our sent copy, within 90 days, unless you also
        joined the newsletter. This feature is for adults 18 and older.
      </p>

      <h2>Form submissions</h2>
      <p>
        Newsletter and partner form submissions are stored in The Glam Affair Luxury’s Google account
        (Google Sheets) and emailed to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. They are used only for the newsletter or the
        inquiry. You can unsubscribe or ask for deletion at{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. If the form cannot be sent, the page offers a
        prefilled email to the same address.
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
        A partner inquiry includes the clinic name, contact name, email, city, website, tier interest,
        message, and consent. Those submissions are stored in The Glam Affair Luxury’s Google account
        (Google Sheets) and emailed to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>, and they are used only to respond to the
        inquiry. You can ask for deletion at that address. If the form cannot be sent, the page
        offers a prefilled email to the same inbox.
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
        above and may be kept in saved settings on your device. To make a request, email{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. We will respond within 45 days. If we decline
        a request, you may appeal by replying to our decision, and you may contact the Texas
        Attorney General. You can also ask us to delete a routine email request at any time. If you are in the EU or UK, we rely on your consent to send the routine; you may withdraw it, and request access or deletion, at hello@theglamaffair.com, and you may complain to your local data protection authority.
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
        Modern Age Skin,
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
        are paid placements. Those listings are labeled Featured Partner – Paid Listing, or Sponsored
        in tight spaces. A paid tier does not change order unless that label is shown. A paid
        placement is not an endorsement or a medical recommendation. Confirm services, credentials,
        and suitability with the clinic before you book. Book a consult opens the clinic's own
        booking page or official website. The Glam Affair Luxury isn't a medical provider, doesn't
        receive any payment per booking or patient, and doesn't endorse any provider.
      </p>

      <h2>Find Nearby</h2>
      <p>
        Find Nearby shows publicly listed places and straight-line distances. Listings can be
        incomplete or out of date. Confirm services, hours, and credentials with the provider before
        you book. Location lookups use third-party map and directory services, as described in the{' '}
        <a href={legalHref('privacy')}>Privacy Policy</a>.
      </p>

      <h2>Email me my routine</h2>
      <p>
        If you email yourself your Skin Regimen Finder routine, you confirm you are 18 or older and
        that the email address is yours. The routine is informational only and is subject to the
        Medical &amp; Skincare Disclaimer above.
      </p>

      <h2>Partner form</h2>
      <p>
        A Featured or Spotlight placement inquiry asks for the clinic, contact, email, city, website,
        tier interest, message, and consent. The inquiry is stored for The Glam Affair Luxury and
        emailed to <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. If the form cannot be sent, the page
        offers a prefilled email to that address. This site does not take payment for a placement. Every
        placement is a flat monthly advertising fee with no setup fee, month-to-month, and you can
        cancel anytime. The fee never depends on patient referrals, consultations, leads, or procedure
        revenue. Sponsored listings are clearly labeled.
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
