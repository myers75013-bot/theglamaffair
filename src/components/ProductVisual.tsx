import { useState } from 'react'
import type { CatalogItem } from '../data/affiliates'
import { Monogram } from './Monogram'

export function ProductVisual({ item, compact = false }: { item: CatalogItem; compact?: boolean }) {
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(item.image) && !failed

  return (
    <div className={compact ? 'product-frame is-compact' : 'product-frame'}>
      {showPhoto ? (
        <img
          src={item.image}
          alt={item.imageAlt || `${item.brand} ${item.name}`}
          width={800}
          height={800}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="product-frame-fallback">
          <Monogram className="product-frame-mark" title={`${item.brand} monogram`} />
        </div>
      )}
    </div>
  )
}
