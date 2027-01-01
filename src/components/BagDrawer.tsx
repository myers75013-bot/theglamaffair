import { useEffect, useRef } from 'react'
import { useBag } from '../context/BagContext'
import { BagView } from './BagView'

export function BagDrawer() {
  const { drawerOpen, closeDrawer } = useBag()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!drawerOpen) return
    closeRef.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, closeDrawer])

  if (!drawerOpen) return null

  return (
    <div className="bag-backdrop" onClick={closeDrawer}>
      <aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bag-drawer-bar">
          <h2 id="bag-drawer-title">Glam Bag</h2>
          <button ref={closeRef} className="btn btn-ghost" type="button" onClick={closeDrawer}>
            Close
          </button>
        </div>
        <BagView heading={false} />
        <p>
          <a href="/bag/">Open the Glam Bag page</a>
        </p>
      </aside>
    </div>
  )
}
