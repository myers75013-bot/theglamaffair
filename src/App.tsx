import { Footer } from './components/Footer'
import { Guides } from './components/Guides'
import { Header } from './components/Header'
import { Monogram } from './components/Monogram'
import { Partner } from './components/Partner'
import { Quiz } from './components/Quiz'
import { Shop } from './components/Shop'
import { Treatments } from './components/Treatments'
import { FindNearbyProvider } from './context/FindNearbyContext'

export default function App() {
  return (
    <FindNearbyProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <Monogram className="hero-mark" title="The Glam Affair GA monogram" />
            <h1 className="hero-kicker">The Glam Affair</h1>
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
              <a className="btn btn-gold" href="#regimen">
                Start the regimen quiz
              </a>
              <a className="btn btn-ghost" href="#shop">
                Browse the curated shop
              </a>
            </div>
          </div>
          <figure className="hero-atelier">
            <img
              src="/images/atelier.jpg"
              alt="Reception of The Glam Affair Luxury, with a black marble wall, gold GA monogram, fluted ivory desk, and blush velvet chairs"
            />
          </figure>
        </section>

        <Quiz />
        <Shop />
        <Treatments />
        <Guides />
        <Partner />
      </main>
      <Footer />
    </FindNearbyProvider>
  )
}
