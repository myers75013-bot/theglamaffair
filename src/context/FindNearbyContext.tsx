import { lazy, Suspense, useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import type { FindTarget } from '../lib/findTarget'
import { FindNearbyContext } from './findNearby'

const FindNearbyDrawer = lazy(() =>
  import('../components/FindNearbyDrawer').then((module) => ({ default: module.FindNearbyDrawer })),
)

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
      {target && (
        <Suspense fallback={null}>
          <FindNearbyDrawer target={target} onClose={closeFindNearby} />
        </Suspense>
      )}
    </FindNearbyContext.Provider>
  )
}
