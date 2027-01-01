import { getItem, productUrl } from '../data/affiliates'
import {
  guideBySlug,
  guideHref,
  guides,
  type GuideBlock,
  type GuideInline,
} from '../data/guides'
import { treatmentArticleBySlug } from '../data/treatmentArticles'
import { BackToGlam } from './BackToGlam'
import { MedicalDisclaimer } from './MedicalDisclaimer'
import { OutboundLink } from './OutboundLink'

function RichText({ content }: { content: GuideInline[] }) {
  return (
    <>
      {content.map((part, index) => {
        if (typeof part === 'string') return <span key={index}>{part}</span>
        const outbound = part.external || part.sponsored
        if (outbound) {
          return (
            <OutboundLink
              key={`${part.href}-${index}`}
              href={part.href}
              kind={part.sponsored ? 'sponsored' : 'external'}
              buyNotice={Boolean(part.sponsored)}
            >
              {part.text}
            </OutboundLink>
          )
        }
        return (
          <a key={`${part.href}-${index}`} href={part.href}>
            {part.text}
          </a>
        )
      })}
    </>
  )
}

function GuideBlocks({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'h3') return <h3 key={index}>{block.text}</h3>
        if (block.type === 'p') {
          return (
            <p key={index}>
              <RichText content={block.text} />
            </p>
          )
        }
        if (block.type === 'note') {
          return (
            <p key={index} className="guide-note">
              <RichText content={block.text} />
            </p>
          )
        }
        if (block.type === 'ul') {
          return (
            <ul key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <RichText content={item} />
                </li>
              ))}
            </ul>
          )
        }
        if (block.type === 'table') {
          return (
            <figure key={index} className="guide-table-wrap">
              {block.note && (
                <p className="guide-note">
                  <RichText content={block.note} />
                </p>
              )}
              <figcaption>{block.caption}</figcaption>
              <p className="guide-table-hint">Swipe sideways to see every column.</p>
              <div
                className="guide-table-scroll"
                tabIndex={0}
                role="region"
                aria-label={block.caption}
              >
                <table className="guide-table">
                  <thead>
                    <tr>
                      {block.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, cellIndex) =>
                          cellIndex === 0 ? (
                            <th key={cellIndex} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={cellIndex}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
          )
        }
        return (
          <div key={index} className="guide-shop">
            <p>{block.label}</p>
            <ul>
              {block.productIds.map((id) => {
                const item = getItem(id)
                return (
                  <li key={id}>
                    <a href={`/medical-grade-skincare/#${item.id}`}>
                      {item.brand} {item.name}
                    </a>
                    {' · '}
                    <OutboundLink href={productUrl(item)} kind="sponsored" buyNotice>
                      {item.ctaLabel}
                    </OutboundLink>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </>
  )
}

export function GuidePage({ slug }: { slug: string }) {
  const guide = guideBySlug(slug) ?? treatmentArticleBySlug(slug)
  if (!guide) return null

  return (
    <article className="legal-page guide-page">
      <MedicalDisclaimer />
      <p className="eyebrow">{guide.kicker}</p>
      <h1>{guide.h1}</h1>
      <p className="legal-updated">
        Editorial guide by The Glam Affair Luxury, owned by Jennifer Michelle Myers. Published{' '}
        {guide.published}. Editorial review {guide.reviewed}. Updated {guide.updated}.
      </p>
      {guide.affiliateDisclosure && (
        <p className="inline-disclosure">
          Disclosure: The Glam Affair Luxury may earn a commission if you buy or book through some
          links on this page, at no extra cost to you. Read{' '}
          <a href="/about/">our editorial standards</a> or the{' '}
          <a href="/terms/">Terms of Service</a>.{' '}
          <BackToGlam />
        </p>
      )}
      <p className="dek">
        <RichText content={guide.opening} />
      </p>
      <img className="guide-hero" src={guide.image} alt={guide.imageAlt} width={1200} height={800} />
      {guide.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <GuideBlocks blocks={section.blocks} />
        </section>
      ))}
      <section>
        <h2>Frequently asked questions</h2>
        {guide.faqs.map((faq) => (
          <div key={faq.question} className="guide-faq">
            <h3>{faq.question}</h3>
            <p>
              <RichText content={faq.answer} />
            </p>
          </div>
        ))}
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          {guide.sources.map((source) => (
            <li key={source.href}>
              <OutboundLink href={source.href} kind="external">
                {source.label}
              </OutboundLink>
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
          {(guide.related ?? []).map((entry) => (
            <li key={entry.href}>
              <a href={entry.href}>{entry.label}</a>
            </li>
          ))}
          {guides
            .filter((entry) => entry.slug !== guide.slug)
            .map((entry) => (
              <li key={entry.slug}>
                <a href={guideHref(entry)}>{entry.h1}</a>
              </li>
            ))}
        </ul>
      </nav>
    </article>
  )
}
