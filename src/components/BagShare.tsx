import { useState } from 'react'
import { bagPath, type BagLine } from '../lib/bag'

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // Fall through to the manual copy path.
  }
  const field = document.createElement('textarea')
  field.value = value
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.left = '-9999px'
  document.body.appendChild(field)
  field.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  field.remove()
  return copied
}

export function BagShare({ ids }: { ids: Array<string | BagLine> }) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const shareUrl =
    typeof window === 'undefined' ? bagPath(ids) : `${window.location.origin}${bagPath(ids)}`

  function saveBag() {
    if (window.location.pathname.replace(/\/+$/, '') === '/bag') {
      window.history.replaceState(null, '', bagPath(ids))
    }
    setOpen(true)
    setStatus('Bag link ready to copy or share.')
  }

  async function copyLink() {
    const copied = await copyText(shareUrl)
    setStatus(copied ? 'Link copied.' : 'Copy the link from the address bar.')
  }

  async function shareLink() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'My Glam Bag', url: shareUrl })
        return
      } catch {
        // A cancelled share sheet is not an error.
        return
      }
    }
    const copied = await copyText(shareUrl)
    setStatus(copied ? 'Share is unavailable here. Link copied.' : 'Copy the link from the address bar.')
  }

  if (ids.length === 0) return null

  return (
    <div className="bag-share">
      <button className="btn btn-gold" type="button" onClick={saveBag}>
        Save or share my bag
      </button>
      {open && (
        <div className="save-routine-actions">
          <button className="btn btn-ghost" type="button" onClick={() => void copyLink()}>
            Copy link
          </button>
          <button className="btn btn-ghost" type="button" onClick={() => void shareLink()}>
            Share
          </button>
          <p className="save-routine-url">{shareUrl}</p>
        </div>
      )}
      {status && <p role="status">{status}</p>}
    </div>
  )
}
