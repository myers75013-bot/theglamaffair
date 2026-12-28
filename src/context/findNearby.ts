import { createContext, useContext } from 'react'
import type { FindTarget } from '../lib/findTarget'

export interface FindNearbyContextValue {
  openFindNearby: (target: FindTarget, opener?: HTMLElement | null) => void
}

export const FindNearbyContext = createContext<FindNearbyContextValue | null>(null)

export function useFindNearby(): FindNearbyContextValue {
  const context = useContext(FindNearbyContext)
  if (!context) {
    throw new Error('useFindNearby must be used within FindNearbyProvider')
  }
  return context
}
