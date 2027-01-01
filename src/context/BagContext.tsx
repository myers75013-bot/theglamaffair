import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  BAG_EVENT,
  bagItems,
  readBagLines,
  readBagParam,
  sanitizeBagLines,
  writeBagLines,
  type BagItem,
  type BagLine,
} from '../lib/bag'

interface BagContextValue {
  ids: string[]
  lines: BagLine[]
  items: BagItem[]
  count: number
  drawerOpen: boolean
  has: (id: string) => boolean
  toggle: (id: string) => void
  remove: (id: string) => void
  setQuantity: (id: string, qty: number) => void
  openDrawer: () => void
  closeDrawer: () => void
}

const BagContext = createContext<BagContextValue | null>(null)

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const shared = readBagParam(window.location.search)
    const next = shared ?? readBagLines()
    setLines(writeBagLines(next))
    function sync() {
      setLines(readBagLines())
    }
    window.addEventListener(BAG_EVENT, sync)
    return () => window.removeEventListener(BAG_EVENT, sync)
  }, [])

  const value = useMemo<BagContextValue>(() => {
    const items = bagItems(lines)
    return {
      ids: lines.map((line) => line.id),
      lines,
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      drawerOpen,
      has: (id) => lines.some((line) => line.id === id),
      toggle: (id) => {
        const next = lines.some((line) => line.id === id)
          ? lines.filter((line) => line.id !== id)
          : [...lines, { id, qty: 1 }]
        setLines(writeBagLines(sanitizeBagLines(next)))
      },
      remove: (id) => {
        setLines(writeBagLines(lines.filter((line) => line.id !== id)))
      },
      setQuantity: (id, qty) => {
        if (qty < 1) {
          setLines(writeBagLines(lines.filter((line) => line.id !== id)))
          return
        }
        setLines(writeBagLines(lines.map((line) => (line.id === id ? { id, qty } : line))))
      },
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
    }
  }, [lines, drawerOpen])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const value = useContext(BagContext)
  if (!value) throw new Error('useBag must be used within BagProvider')
  return value
}
