import { useLanguage } from '../context/LanguageContext'

export default function LanguageToggle() {
  const { lang, setLang, t, languages } = useLanguage()

  return (
    <div className="seg" role="group" aria-label={t.a11y.language}>
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          className={l.code === 'bn' ? 'bn' : undefined}
          aria-pressed={lang === l.code}
          title={l.name}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
