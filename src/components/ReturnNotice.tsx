import { useEffect, useState } from 'react'
import {
  RETURN_NOTICE_EVENT,
  markReturnNoticeSeen,
  returnNoticeSeen,
} from '../lib/returnNotice'

export function ReturnNotice() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onBuyClick() {
      if (returnNoticeSeen()) return
      markReturnNoticeSeen()
      setVisible(true)
    }
    window.addEventListener(RETURN_NOTICE_EVENT, onBuyClick)
    return () => window.removeEventListener(RETURN_NOTICE_EVENT, onBuyClick)
  }, [])

  if (!visible) return null

  return (
    <div className="return-notice" role="status" aria-live="polite">
      <p>Your routine is still here. Come back anytime to see your next step.</p>
      <div className="return-notice-actions">
        <button className="btn btn-gold" type="button" onClick={() => setVisible(false)}>
          Keep shopping
        </button>
        <button
          className="return-notice-close"
          type="button"
          aria-label="Close"
          onClick={() => setVisible(false)}
        >
          ×
        </button>
      </div>
    </div>
  )
}
