import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import ParcelCanvas from '../components/ParcelCanvas'
import { DEMO_ACCOUNT, useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const { t, lang } = useLanguage()
  const { signIn, pending, isAuthed } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState(null)

  const from = location.state?.from?.pathname || '/app'
  if (isAuthed) return <Navigate to={from} replace />

  const submit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password) return setError('required')
    if (!EMAIL_RE.test(email.trim())) return setError('email')
    if (password.length < 6) return setError('short')

    setError(null)
    const result = await signIn(email, password, remember)
    if (result.ok) navigate(from, { replace: true })
    else setError(result.error)
  }

  const fillDemo = () => {
    setEmail(DEMO_ACCOUNT.email)
    setPassword(DEMO_ACCOUNT.password)
    setError(null)
  }

  return (
    <main className="auth" id="top">
      <ParcelCanvas seed={771102} />
      <div className="wrap">
        <div className="auth-card">
          <header>
            <p className="eyebrow">{t.auth.eyebrow}</p>
            <h1>{t.auth.title}</h1>
            <p>{t.auth.sub}</p>
          </header>

          <form className="auth-body" onSubmit={submit} noValidate>
            {error && (
              <p className="auth-error" role="alert">
                {t.auth.errors[error]}
              </p>
            )}

            <div className="input-row">
              <label htmlFor="email">{t.auth.email}</label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@chamber.com.bd"
              />
            </div>

            <div className="input-row">
              <label htmlFor="password">{t.auth.password}</label>
              <div className="pw-wrap">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="pw-toggle"
                  onClick={() => setShowPw((v) => !v)}
                  aria-pressed={showPw}
                >
                  {showPw ? t.auth.hide : t.auth.show}
                </button>
              </div>
            </div>

            <label className="remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              {t.auth.remember}
            </label>

            <button className="btn block" type="submit" disabled={pending}>
              {pending ? t.auth.working : t.auth.submit}
            </button>
          </form>

          <div className="auth-foot">
            <div>
              <b>{t.auth.demoLabel}:</b> <code dir="ltr">{DEMO_ACCOUNT.email}</code> ·{' '}
              <code dir="ltr">{DEMO_ACCOUNT.password}</code>{' '}
              <button type="button" className="fill" onClick={fillDemo}>
                {t.auth.demoFill}
              </button>
            </div>
            <div>{t.auth.demoNote}</div>
          </div>
        </div>

        <p style={{ textAlign: 'center' }}>
          <Link className="auth-back" to="/" lang={lang}>
            {t.auth.back}
          </Link>
        </p>
      </div>
    </main>
  )
}
