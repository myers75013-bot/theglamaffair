import { CONSULT_DISCLAIMER, consultIsAffiliate, httpsClinicUrl } from '../lib/consult'
import { OutboundLink } from './OutboundLink'

export function ConsultDisclaimer() {
  return <p className="consult-disclaimer">{CONSULT_DISCLAIMER}</p>
}

export function BookConsult({
  href,
  affiliateUrl,
}: {
  href?: string
  affiliateUrl?: string
}) {
  const safe = httpsClinicUrl(href)
  if (!safe) return null
  return (
    <div className="consult-group">
      <OutboundLink
        className="btn btn-gold"
        href={safe}
        kind={consultIsAffiliate(safe, affiliateUrl) ? 'sponsored' : 'external'}
        buyNotice
      >
        Book a consult
      </OutboundLink>
      <ConsultDisclaimer />
    </div>
  )
}
