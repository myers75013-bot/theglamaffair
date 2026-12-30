import { FindNearbyButton } from './FindNearbyButton'
import { Monogram } from './Monogram'

const hubs = [
  {
    href: '/regimen-finder/',
    kicker: 'Start here',
    title: 'Skin regimen finder',
    body: 'Answer three questions and receive a morning and evening order matched to your skin.',
  },
  {
    href: '/medical-grade-skincare/',
    kicker: 'The shop',
    title: 'Medical-grade skincare',
    body: 'Compare cleansers, serums, moisturizers, and sunscreens from the curated clinical edit.',
  },
  {
    href: '/treatments/',
    kicker: 'In clinic',
    title: 'Aesthetic treatments',
    body: 'Read how facials, lasers, PRP, and injectables differ, including recovery and aftercare.',
  },
  {
    href: '/treatment-centers/',
    kicker: 'Worldwide',
    title: 'Treatment centers',
    body: 'Browse flagship aesthetic practices across eight countries, filtered by place and treatment.',
  },
  {
    href: '/doctors/',
    kicker: 'Specialists',
    title: 'Doctors and providers',
    body: 'See verified credential notes for dermatologists and aesthetic doctors in the directory.',
  },
  {
    href: '/guides/',
    kicker: 'The journal',
    title: 'Editorial guides',
    body: 'Read practical notes on clinical skincare, recovery after procedures, and the order of actives.',
  },
]

export function HomePage() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <Monogram className="hero-mark" title="The Glam Affair GA monogram" />
          <h1 className="hero-kicker">The Glam Affair Luxury</h1>
          <p className="hero-rule">
            <span className="hairline" aria-hidden="true" />
            Luxury Aesthetics
            <span className="hairline" aria-hidden="true" />
          </p>
          <p className="script-line">Never Settle for Ordinary.</p>
          <p className="hero-lede">
            A regimen finder and curated edit of medical-grade facial care, written for skin that
            expects both results and restraint.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="/regimen-finder/">
              Start the regimen quiz
            </a>
            <a className="btn btn-ghost" href="/medical-grade-skincare/">
              Browse the curated shop
            </a>
            <FindNearbyButton label="Find providers near you" />
          </div>
        </div>
        <figure className="hero-atelier">
          <img
            src="/images/atelier.jpg"
            alt="Reception of The Glam Affair Luxury, with a black marble wall, gold GA monogram, fluted ivory desk, and blush velvet chairs"
          />
        </figure>
      </section>

      <section className="section section-dark" aria-labelledby="home-hubs">
        <div className="section-heading">
          <p className="eyebrow">The edit</p>
          <h2 id="home-hubs">Where to begin</h2>
          <p>
            Each guide, shop, and directory now has its own page. The interactive finder, product
            photos, treatment notes, and Find Nearby search remain available from those pages. For a
            morning and evening order, read{' '}
            <a href="/guides/how-to-layer-vitamin-c-peptides-retinol/">
              how to layer vitamin C, peptides, and retinol
            </a>
            . Before booking a procedure, read{' '}
            <a href="/guides/how-to-choose-an-aesthetic-doctor/">
              how to choose an aesthetic doctor and check their credentials
            </a>
            .
          </p>
        </div>
        <div className="hub-grid">
          {hubs.map((hub) => (
            <article key={hub.href} className="guide-card">
              <p className="eyebrow">{hub.kicker}</p>
              <h3>{hub.title}</h3>
              <p>{hub.body}</p>
              <a className="btn btn-ghost" href={hub.href}>
                Open {hub.title}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-cream" aria-labelledby="home-clinics">
        <div className="section-heading">
          <p className="eyebrow">For clinics</p>
          <h2 id="home-clinics">Feature your practice</h2>
          <p>
            Aesthetic clinics can ask about a labeled Featured or Spotlight placement in the
            treatment-center directory and Find Nearby. The first five partners receive the founding
            Featured offer.
          </p>
          <p>
            <a className="btn btn-gold" href="/partner/">
              See partnership options
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
