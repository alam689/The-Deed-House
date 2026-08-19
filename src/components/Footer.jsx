import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t, lang } = useLanguage()

  return (
    <footer className="site">
      <div className="wrap foot-grid">
        <div>
          <div className="mark">
            <strong>{t.brand.name}</strong>{' '}
            <span className={lang === 'en' ? 'bn' : undefined}>{t.brand.bn}</span>
          </div>
          <p style={{ marginTop: '.5rem' }}>{t.brand.city}</p>
        </div>
        <p className="disclaimer">
          <b>{t.footer.disclaimerTitle}</b> {t.footer.disclaimer}
        </p>
      </div>
    </footer>
  )
}
