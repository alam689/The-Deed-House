import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { initialsOf, nameOf, useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export default function AccountMenu() {
  const { user, signOut } = useAuth()
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!user) return null

  const handleSignOut = () => {
    setOpen(false)
    signOut()
    navigate('/')
  }

  return (
    <div className="acct" ref={wrapRef}>
      <button
        type="button"
        className="acct-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.a11y.account}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="avatar" aria-hidden="true">
          {initialsOf(user, lang)}
        </span>
        <span className="acct-name">{nameOf(user, lang)}</span>
      </button>

      {open && (
        <div className="menu" role="menu">
          <div className="who">
            <b>{nameOf(user, lang)}</b>
            <span>{user.role?.[lang] || user.role?.en}</span>
            <span>{user.email}</span>
          </div>
          <Link to="/app" role="menuitem" onClick={() => setOpen(false)}>
            {t.nav.dashboard}
          </Link>
          <Link to="/" role="menuitem" onClick={() => setOpen(false)}>
            {t.nav.backToSite}
          </Link>
          <button type="button" role="menuitem" className="danger" onClick={handleSignOut}>
            {t.nav.signOut}
          </button>
        </div>
      )}
    </div>
  )
}
