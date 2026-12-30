import { guideHref, guides } from '../data/guides'

export function Guides({ heading = 'Editorial guides' }: { heading?: string }) {
  return (
    <section className="section section-dark" id="guides">
      <div className="section-heading">
        <p className="eyebrow">The journal</p>
        <h2>{heading}</h2>
        <p>
          Practical notes on clinical skincare, recovery, choosing a clinician, and the order of
          actives. Treatment comparisons include{' '}
          <a href="/treatments/laser/moxi-vs-bbl/">MOXI vs. BBL</a>,{' '}
          <a href="/treatments/prp/prp-facial-vs-microneedling/">PRP facial vs. microneedling</a>, and{' '}
          <a href="/treatments/injectables/botox-vs-xeomin/">Botox vs. Xeomin</a>.
        </p>
      </div>
      <div className="guide-grid">
        {guides.map((guide) => (
          <article key={guide.id} className="guide-card">
            <img src={guide.image} alt={guide.imageAlt} width={1200} height={800} loading="lazy" />
            <p className="eyebrow">{guide.kicker}</p>
            <h3>{guide.h1}</h3>
            <p>{guide.dek}</p>
            <p className="legal-updated">
              Editorial review {guide.reviewed}. Updated {guide.updated}.
            </p>
            <a className="btn btn-ghost" href={guideHref(guide)}>
              Read the guide
            </a>
          </article>
        ))}
      </div>
      <p className="guide-index-link">
        <a href="/guides/">See all editorial guides</a>
      </p>
    </section>
  )
}
