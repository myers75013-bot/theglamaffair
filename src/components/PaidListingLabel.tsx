import { PAID_LISTING_LABEL, PAID_LISTING_SHORT, isPaidListing } from '../lib/consult'

export function PaidListingLabel({
  tier,
  compact = false,
}: {
  tier?: string
  compact?: boolean
}) {
  if (!isPaidListing(tier)) return null
  return <p className="sponsor-label">{compact ? PAID_LISTING_SHORT : PAID_LISTING_LABEL}</p>
}
