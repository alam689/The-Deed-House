import { NavLink, Outlet } from 'react-router-dom'
import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { amount } from '../../lib/format'

const ITEMS = [
  { to: '/app', end: true, key: 'overview' },
  { to: '/app/clients', key: 'clients' },
  { to: '/app/files', key: 'prep' },
  { to: '/app/registration', key: 'registration' },
  { to: '/app/setup', key: 'setup' },
]

export default function AppLayout() {
  const { t, isBn } = useLanguage()
  const { clients, files, resetDemo } = useData()

  const counts = {
    overview: null,
    clients: clients.length,
    prep: files.filter((f) => f.stage === 1).length,
    registration: files.filter((f) => f.stage >= 2).length,
    setup: null,
  }

  const onReset = () => {
    if (window.confirm(t.app.common.resetConfirm)) resetDemo()
  }

  return (
    <main className="app" id="top">
      <aside className="side">
        <p className="side-label">{t.app.nav.section}</p>
        <nav>
          {ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `side-link${isActive ? ' on' : ''}`}
            >
              <span>{t.app.nav[item.key]}</span>
              {counts[item.key] !== null && <b className="count">{amount(counts[item.key], isBn)}</b>}
            </NavLink>
          ))}
        </nav>
        <div className="side-foot">
          <p>{t.app.common.demoData}</p>
          <button type="button" className="link-btn" onClick={onReset}>
            {t.app.common.reset}
          </button>
        </div>
      </aside>

      <div className="app-main">
        <Outlet />
      </div>
    </main>
  )
}
