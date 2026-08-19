import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { write, remove, readJSON } from '../lib/storage'

const KEY = 'dh.session'
const AuthContext = createContext(null)

/**
 * Demo directory. There is no server in this build — sign-in is checked in the
 * browser and the session is kept in localStorage (remembered) or
 * sessionStorage (this tab only). Swap `signIn` for a real API call and the
 * rest of the app stays as it is.
 */
export const DEMO_ACCOUNT = { email: 'demo@thedeedhouse.com.bd', password: 'deed1234' }

const DIRECTORY = [
  {
    ...DEMO_ACCOUNT,
    id: 'u-1',
    perm: 'owner',
    name: { en: 'Rafiqul Islam', bn: 'রফিকুল ইসলাম' },
    role: { en: 'দলিল লেখক · Chamber owner', bn: 'দলিল লেখক · চেম্বার মালিক' },
    chamber: { en: 'Islam & Sons, Keraniganj', bn: 'ইসলাম অ্যান্ড সন্স, কেরানীগঞ্জ' },
  },
  {
    email: 'assistant@thedeedhouse.com.bd',
    password: 'deed1234',
    id: 'u-2',
    perm: 'assistant',
    name: { en: 'Nusrat Jahan', bn: 'নুসরাত জাহান' },
    role: { en: 'সহকারী · File desk', bn: 'সহকারী · ফাইল ডেস্ক' },
    chamber: { en: 'Islam & Sons, Keraniganj', bn: 'ইসলাম অ্যান্ড সন্স, কেরানীগঞ্জ' },
  },
]

const publicUser = ({ password, ...rest }) => rest

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(localStorage, KEY) || readJSON(sessionStorage, KEY))
  const [pending, setPending] = useState(false)

  /* a sign-out in one tab signs the chamber out everywhere */
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== KEY) return
      setUser(readJSON(localStorage, KEY) || readJSON(sessionStorage, KEY))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const signIn = useCallback(async (email, password, remember = true) => {
    setPending(true)
    try {
      /* stands in for the network round-trip a real endpoint would cost */
      await new Promise((r) => setTimeout(r, 420))
      const match = DIRECTORY.find(
        (u) => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password
      )
      if (!match) return { ok: false, error: 'creds' }

      const account = { ...publicUser(match), signedInAt: new Date().toISOString() }
      const store = remember ? localStorage : sessionStorage
      const other = remember ? sessionStorage : localStorage
      write(store, KEY, JSON.stringify(account))
      remove(other, KEY)
      setUser(account)
      return { ok: true, user: account }
    } finally {
      setPending(false)
    }
  }, [])

  const signOut = useCallback(() => {
    remove(localStorage, KEY)
    remove(sessionStorage, KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, isAuthed: !!user, pending, signIn, signOut }),
    [user, pending, signIn, signOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

/** Bangla or English name for whoever is signed in. */
export function nameOf(user, lang) {
  if (!user) return ''
  return user.name?.[lang] || user.name?.en || ''
}

export function initialsOf(user, lang) {
  const n = nameOf(user, lang)
  if (!n) return '?'
  const parts = n.split(/\s+/).filter(Boolean)
  return (parts[0]?.[0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')
}
