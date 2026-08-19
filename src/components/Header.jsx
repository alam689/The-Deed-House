import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import AccountMenu from './AccountMenu'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const { t, lang } = useLanguage()
  const { isAuthed } = useAuth()
  const { pathname } = useLocation()
  const onLanding = pathname === '/'

  return (
    <header className="site">
      <div className="wrap bar">
        <Link className="mark" to="/">
          <strong>{t.brand.name}</strong>
          <span className={lang === 'en' ? 'bn' : undefined}>{t.brand.bn}</span>
        </Link>

        {onLanding && (
          <nav className="main">
            <a href="#problem">{t.nav.problem}</a>
            <a href="#modules">{t.nav.modules}</a>
            <a href="#pipeline">{t.nav.pipeline}</a>
            <a href="#pricing">{t.nav.pricing}</a>
          </nav>
        )}

        <div className="bar-tools">
          <LanguageToggle />
          <ThemeToggle />
          {isAuthed ? (
            <AccountMenu />
          ) : (
            <Link className="btn ghost small" to="/login">
              {t.nav.signIn}
            </Link>
          )}
          {onLanding && (
            <a className="btn" href="#demo">
              {t.nav.demo}
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
