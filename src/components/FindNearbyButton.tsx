import { useFindNearby } from '../context/findNearby'
import { nearbySearchTarget } from '../lib/findTarget'

export function FindNearbyButton({ label = 'Find Nearby' }: { label?: string }) {
  const { openFindNearby } = useFindNearby()
  return (
    <button
      className="btn btn-gold"
      type="button"
      onClick={(event) => openFindNearby(nearbySearchTarget, event.currentTarget)}
    >
      {label}
    </button>
  )
}
