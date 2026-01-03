import React, { useEffect, useState } from 'react'

type Props = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function ThumbprintModal({ open, onClose, onConfirm }: Props) {
  const [captured, setCaptured] = useState(false)

  useEffect(() => {
    if (open) setCaptured(false)
  }, [open])

  const handleCapture = () => setCaptured(true)

  const handleKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleCapture()
    }
  }

  if (!open) return null
  return (
    <div className="modal-backdrop" aria-modal="true" role="dialog">
      <div className="modal">
        <h3>Identity Verification</h3>
        <p className="badge">Biometric identity confirmation required.</p>
        <div
          className={`fp-pad ${captured ? 'captured' : ''}`}
          aria-label="Thumbprint pad"
          role="button"
          tabIndex={0}
          onClick={handleCapture}
          onKeyDown={handleKey}
          aria-pressed={captured ? 'true' : 'false'}
        >
          {!captured && <span className="text-muted">Tap to verify identity</span>}
        </div>
        <div className="row row-justify-end">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}
