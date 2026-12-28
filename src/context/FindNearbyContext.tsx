import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { FindNearbyDrawer } from '../components/FindNearbyDrawer'
import type { FindTarget } from '../lib/findTarget'
import { FindNearbyContext } from './findNearby'

export function FindNearbyProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<FindTarget | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const openFindNearby = useCallback((next: FindTarget, opener?: HTMLElement | null) => {
    openerRef.current = opener ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setTarget(next)
  }, [])

  const closeFindNearby = useCallback(() => {
    setTarget(null)
    window.requestAnimationFrame(() => openerRef.current?.focus())
  }, [])

  const value = useMemo(() => ({ openFindNearby }), [openFindNearby])

  return (
    <FindNearbyContext.Provider value={value}>
      {children}
      {target && <FindNearbyDrawer target={target} onClose={closeFindNearby} />}
    </FindNearbyContext.Provider>
  )
}
