import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { read, write } from '../lib/storage'

const KEY = 'dh.theme'
const ThemeContext = createContext(null)

const query = () =>
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null

export function ThemeProvider({ children }) {
  /* 'system' until the visitor picks a side — then the choice sticks. */
  const [preference, setPreference] = useState(() => {
    const stored = read(localStorage, KEY)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  })
  const [systemDark, setSystemDark] = useState(() => !!query()?.matches)

  useEffect(() => {
    const mq = query()
    if (!mq) return
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener(onChange)
    return () =>
      mq.removeEventListener ? mq.removeEventListener('change', onChange) : mq.removeListener(onChange)
  }, [])

  const theme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference

  useEffect(() => {
    const root = document.documentElement
    if (preference === 'system') {
      root.removeAttribute('data-theme')
      write(localStorage, KEY, 'system')
    } else {
      root.setAttribute('data-theme', preference)
      write(localStorage, KEY, preference)
    }
  }, [preference])

  const setTheme = useCallback((next) => setPreference(next), [])
  const toggleTheme = useCallback(
    () => setPreference(theme === 'dark' ? 'light' : 'dark'),
    [theme]
  )

  const value = useMemo(
    () => ({ theme, preference, setTheme, toggleTheme }),
    [theme, preference, setTheme, toggleTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
