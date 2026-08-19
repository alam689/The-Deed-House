import { useEffect, useRef } from 'react'
import { useLanguage } from '../../context/LanguageContext'

/** A dialog for the add/edit forms. Escape closes it, and the backdrop click does too. */
export default function Modal({ title, onClose, children, footer, wide = false }) {
  const { t } = useLanguage()
  const cardRef = useRef(null)

  /* parents pass a fresh arrow as onClose, so keep it in a ref rather than in a
     dependency array — an effect that re-runs on every render would fight the caret */
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  /* focus the first field once, when the dialog opens, and hand focus back on close */
  useEffect(() => {
    const opener = document.activeElement
    cardRef.current?.querySelector('input, select, textarea')?.focus()
    return () => {
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current?.()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`modal${wide ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-label={title} ref={cardRef}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.app.common.close}>
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  )
}
