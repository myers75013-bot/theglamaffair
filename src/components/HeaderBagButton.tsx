import { useBag } from '../context/BagContext'
import { BagGlyph } from './AddToBagButton'

export function HeaderBagButton() {
  const { count, openDrawer } = useBag()
  return (
    <button
      className="header-bag"
      type="button"
      aria-label={`Glam Bag, ${count} ${count === 1 ? 'item' : 'items'}`}
      onClick={openDrawer}
    >
      <BagGlyph />
      <span className="header-bag-count">{count}</span>
    </button>
  )
}
