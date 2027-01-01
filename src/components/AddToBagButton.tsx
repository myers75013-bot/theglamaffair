import { bagItem } from '../lib/bag'
import { useBag } from '../context/BagContext'

function BagGlyph() {
  return (
    <svg className="bag-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M7 8V7a5 5 0 0 1 10 0v1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M5.5 8.5h13l-.8 11.2a1.5 1.5 0 0 1-1.5 1.3H7.8a1.5 1.5 0 0 1-1.5-1.3L5.5 8.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AddToBagButton({ id }: { id: string }) {
  const { has, toggle } = useBag()
  if (!bagItem(id)) return null
  const added = has(id)
  return (
    <button
      className={added ? 'btn btn-bag is-added' : 'btn btn-bag'}
      type="button"
      aria-pressed={added}
      onClick={(event) => {
        event.stopPropagation()
        toggle(id)
      }}
    >
      <BagGlyph />
      {added ? 'In your bag' : 'Add to Glam Bag'}
    </button>
  )
}

export { BagGlyph }
