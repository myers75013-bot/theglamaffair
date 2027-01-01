import { useEffect } from 'react'
import { BagDrawer } from './components/BagDrawer'
import { BagPage } from './components/BagPage'
import { AboutPage } from './components/AboutPage'
import { Breadcrumbs } from './components/Breadcrumbs'
import { DoctorsDirectory } from './components/DoctorsDirectory'
import { Footer } from './components/Footer'
import { GuidePage } from './components/GuidePage'
import { Guides } from './components/Guides'
import { Header } from './components/Header'
import { HomePage } from './components/HomePage'
import { LegalPage } from './components/LegalPage'
import { NotFound } from './components/NotFound'
import { Partner } from './components/Partner'
import { Quiz } from './components/Quiz'
import { RecoveryCompression } from './components/RecoveryCompression'
import { ReturnNotice } from './components/ReturnNotice'
import { Shop } from './components/Shop'
import { TreatmentCenters } from './components/TreatmentCenters'
import { Treatments } from './components/Treatments'
import { BagProvider } from './context/BagContext'
import { FindNearbyProvider } from './context/FindNearbyContext'
import { normalizePath, seoForPath } from './data/seo'
import { legacyHashTarget } from './lib/legacyHash'
import type { TreatmentFamily } from './data/affiliates'

function familyForPath(path: string): TreatmentFamily | undefined {
  if (path === '/treatments/laser/') return 'lasers'
  if (path === '/treatments/prp/') return 'prp'
  if (path === '/treatments/injectables/') return 'injectables'
  return undefined
}

export default function App({ url }: { url?: string }) {
  const path = normalizePath(url ?? (typeof window === 'undefined' ? '/' : window.location.pathname))
  const route = seoForPath(path)

  useEffect(() => {
    const target = legacyHashTarget(window.location.hash)
    if (!target) return
    const current = `${window.location.pathname}${window.location.search}`
    if (current === target || `${normalizePath(window.location.pathname)}` === target) return
    window.location.replace(target)
  }, [])

  useEffect(() => {
    if (route) document.title = route.title
  }, [route])

  return (
    <FindNearbyProvider>
      <BagProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {route && route.path !== '/' && <Breadcrumbs items={route.breadcrumbs} />}
        {path === '/' && <HomePage />}
        {path === '/medical-grade-skincare/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">The curated shop</p>
              <h1>{route?.h1}</h1>
            </header>
            <Shop />
          </>
        )}
        {path === '/regimen-finder/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">Interactive finder</p>
              <h1>{route?.h1}</h1>
            </header>
            <Quiz />
          </>
        )}
        {(path === '/treatments/' || familyForPath(path)) && (
          <>
            <header className="page-intro">
              <p className="eyebrow">In the treatment room</p>
              <h1>{route?.h1}</h1>
              <p>
                <a href="/treatments/laser/">Laser treatments</a>
                {' · '}
                <a href="/treatments/prp/">PRP treatments</a>
                {' · '}
                <a href="/treatments/injectables/">Injectables and fillers</a>
                {' · '}
                <a href="/treatment-centers/">Treatment centers</a>
                {' · '}
                <a href="/guides/how-to-choose-an-aesthetic-doctor/">
                  How to choose an aesthetic doctor
                </a>
              </p>
            </header>
            <Treatments family={familyForPath(path)} />
            {path === '/treatments/' && <RecoveryCompression />}
          </>
        )}
        {path === '/treatment-centers/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">International directory</p>
              <h1>{route?.h1}</h1>
            </header>
            <TreatmentCenters />
          </>
        )}
        {path === '/doctors/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">Verified credentials</p>
              <h1>{route?.h1}</h1>
            </header>
            <DoctorsDirectory />
          </>
        )}
        {path === '/guides/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">The journal</p>
              <h1>{route?.h1}</h1>
            </header>
            <Guides heading="All editorial guides" />
          </>
        )}
        {(route?.guideSlug || route?.articleSlug) && (
          <GuidePage slug={route.guideSlug ?? route.articleSlug ?? ''} />
        )}
        {path === '/partner/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">Clinics and practices</p>
              <h1>{route?.h1}</h1>
            </header>
            <Partner />
          </>
        )}
        {path === '/about/' && <AboutPage />}
        {path === '/bag/' && (
          <>
            <header className="page-intro">
              <p className="eyebrow">Your edit</p>
              <h1>{route?.h1}</h1>
            </header>
            <BagPage />
          </>
        )}
        {path === '/privacy/' && <LegalPage view="privacy" />}
        {path === '/terms/' && <LegalPage view="terms" />}
        {!route && <NotFound />}
      </main>
      <Footer />
      <ReturnNotice />
      <BagDrawer />
      </BagProvider>
    </FindNearbyProvider>
  )
}
