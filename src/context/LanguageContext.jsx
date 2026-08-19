import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations, LANGUAGES } from '../i18n/translations'
import { read, write } from '../lib/storage'

const KEY = 'dh.lang'
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const stored = read(localStorage, KEY)
    if (stored === 'en' || stored === 'bn') return stored
    /* a Bangla browser gets a Bangla site on the first visit */
    const nav = typeof navigator !== 'undefined' ? navigator.language || '' : ''
    return nav.toLowerCase().startsWith('bn') ? 'bn' : 'en'
  })

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    write(localStorage, KEY, lang)
  }, [lang])

  const setLang = useCallback((next) => {
    if (next === 'en' || next === 'bn') setLangState(next)
  }, [])

  const value = useMemo(
    () => ({ lang, setLang, t: translations[lang], isBn: lang === 'bn', languages: LANGUAGES }),
    [lang, setLang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
