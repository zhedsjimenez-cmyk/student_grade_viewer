import { useEffect } from 'react'

export default function Notification({ message, type = 'info', onClose }) {
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => {
      onClose?.()
    }, 3400)
    return () => window.clearTimeout(timer)
  }, [message, onClose])

  if (!message) return null

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span className="toast-icon" aria-hidden>
        {type === 'success' ? '✅' : type === 'error' ? '⚠️' : 'ℹ️'}
      </span>
      <span className="toast-content">{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss notification">
        ✕
      </button>
    </div>
  )
}
