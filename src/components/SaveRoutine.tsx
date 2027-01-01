import { useEffect, useState } from 'react'
import { encodeRoutine, readRoutineParam, routineAbsoluteUrl, routinePath } from '../lib/routineShare'
import type { QuizAnswers } from '../lib/regimen'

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

export function SaveRoutine({ answers }: { answers: QuizAnswers }) {
  const [saved, setSaved] = useState(false)
  const [status, setStatus] = useState('')
  const [canShare, setCanShare] = useState(false)
  const shareUrl =
    typeof window === 'undefined'
      ? routineAbsoluteUrl(answers)
      : `${window.location.origin}${routinePath(answers)}`

  useEffect(() => {
    const shared = readRoutineParam(window.location.search)
    if (shared && encodeRoutine(shared) === encodeRoutine(answers)) setSaved(true)
    setCanShare(typeof navigator.share === 'function')
  }, [answers])

  function saveRoutine() {
    const next = routinePath(answers)
    window.history.replaceState(null, '', next)
    setSaved(true)
    setStatus('Routine link saved in the address bar.')
  }

  async function copyLink() {
    const copied = await copyText(shareUrl)
    setStatus(copied ? 'Link copied.' : 'Copy the link from the address bar.')
  }

  async function shareLink() {
    if (!navigator.share) return
    try {
      await navigator.share({
        title: 'My Glam Affair routine',
        url: shareUrl,
      })
    } catch {
      // A cancelled share sheet is not an error.
    }
  }

  return (
    <div className="save-routine">
      <button className="btn btn-gold" type="button" onClick={saveRoutine}>
        Save my routine
      </button>
      {saved && (
        <div className="save-routine-actions">
          <button className="btn btn-ghost" type="button" onClick={() => void copyLink()}>
            Copy link
          </button>
          {canShare && (
            <button className="btn btn-ghost" type="button" onClick={() => void shareLink()}>
              Share
            </button>
          )}
          <p className="save-routine-hint">Bookmark this page to come back to your picks.</p>
          <p className="save-routine-url">{shareUrl}</p>
        </div>
      )}
      {status && <p role="status">{status}</p>}
    </div>
  )
}
