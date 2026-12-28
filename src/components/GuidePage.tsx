import { guideBySlug, guideHref, guides } from '../data/guides'
import { MedicalDisclaimer } from './MedicalDisclaimer'

export function GuidePage({ slug }: { slug: string }) {
  const guide = guideBySlug(slug)
  if (!guide) return null

  return (
    <article className="legal-page guide-page">
      <MedicalDisclaimer />
      <p className="eyebrow">{guide.kicker}</p>
      <h1>
        {guide.slug === 'medical-grade-vs-drugstore-skincare'
          ? 'Medical-grade vs. drugstore skincare'
          : guide.slug === 'skincare-after-laser-treatment'
            ? 'Skincare after laser, peel, or microneedling treatment'
            : 'How to layer vitamin C, peptides, and retinol'}
      </h1>
      <p className="dek">{guide.dek}</p>
      <p className="legal-updated">
        Reviewed {guide.reviewed}. Updated {guide.reviewed}. Editorial guide by The Glam Affair
        Luxury, owned by Jennifer Michelle Myers.
      </p>
      <img className="guide-hero" src={guide.image} alt={guide.imageAlt} width={1200} height={800} />
      {guide.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
      <section>
        <h2>Sources</h2>
        <ul>
          {guide.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <p>
        Continue with the <a href="/medical-grade-skincare/">medical-grade skincare edit</a>, the{' '}
        <a href="/treatments/">treatment guide</a>, or the other{' '}
        <a href="/guides/">editorial guides</a>.
      </p>
      <nav aria-label="More guides">
        <ul className="guide-more">
          {guides
            .filter((entry) => entry.slug !== guide.slug)
            .map((entry) => (
              <li key={entry.slug}>
                <a href={guideHref(entry)}>{entry.title}</a>
              </li>
            ))}
        </ul>
      </nav>
    </article>
  )
}
