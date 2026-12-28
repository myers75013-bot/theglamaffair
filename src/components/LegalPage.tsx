import { CONTACT_EMAIL, CONTACT_MAILTO } from '../lib/contact'
import { legalHref, type LegalView } from '../lib/legalRoute'

export function LegalPage({ view }: { view: LegalView }) {
  return (
    <article className="legal-page">
      <p className="eyebrow">{view === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</p>
      <h1>{view === 'privacy' ? 'How this site handles information' : 'Terms for using this site'}</h1>
      <p className="legal-updated">Last updated December 28, 2026</p>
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

      <h2>Find Nearby and third-party map services</h2>
      <p>
        Find Nearby looks up a place and nearby clinics only when you ask it to. Depending on what
        you enter, the browser sends that request directly to third-party services. The Glam Affair
        does not operate those services and does not receive a copy on a Glam Affair server.
      </p>
      <ul>
        <li>
          A U.S. ZIP code is sent to Zippopotam to resolve the ZIP into a city and coordinates.
        </li>
        <li>
          A city and state, or another place name, is sent to Nominatim / OpenStreetMap to resolve
          coordinates.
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
        can include coordinates, a label, city, state, and ZIP code. It is kept only for the current
        browser session so a later Find Nearby search can reuse it.
      </p>
      <p>
        The saved place is never sent to a Glam Affair server. The site does not store it in cookies
        or in <code>localStorage</code>. Closing the browser session clears it. You can also
        clear site data for this page in the browser.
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
        These terms cover use of The Glam Affair Luxury, including the regimen finder, curated shop,
        treatment edit, and Find Nearby.
      </p>

      <h2>Editorial information, not medical care</h2>
      <p>
        Product notes, regimen suggestions, and treatment descriptions are editorial. They are not
        medical advice, a diagnosis, or a substitute for care from a licensed clinician. Confirm
        products and procedures with your provider, especially after an aesthetic treatment.
      </p>

      <h2>Affiliate links and third-party sites</h2>
      <p>
        Shop, booking, locator, directions, and map links may take you to third-party sites. The
        Glam Affair Luxury may earn a commission when you buy through an affiliate link, at no
        additional cost to you. We do not control merchant prices, inventory, clinic availability, or
        the content of those sites.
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
        A featured-placement request opens your email app so you can write to{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>. Sending the form on this page does not by
        itself deliver a message to a server inbox.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{' '}
        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
      </p>
    </div>
  )
}
