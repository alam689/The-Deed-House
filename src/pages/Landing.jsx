import CostSheet from '../components/CostSheet'
import ParcelCanvas from '../components/ParcelCanvas'
import Reveal from '../components/Reveal'
import { useLanguage } from '../context/LanguageContext'
import { digits, money } from '../lib/format'

export default function Landing() {
  const { t, lang, isBn } = useLanguage()

  return (
    <main id="top">
      {/* ============ HERO ============ */}
      <section className="hero">
        <ParcelCanvas />
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">
                {t.hero.eyebrow}
                <span className={lang === 'en' ? 'bn' : undefined}>{t.brand.bn}</span>
              </p>
              <h1>
                {t.hero.titleA}
                <em>{t.hero.titleEm}</em>
                {t.hero.titleB}
              </h1>
              <p className="hero-lede">{t.hero.lede}</p>
              <div className="hero-cta">
                <a className="btn" href="#demo">
                  {t.hero.ctaPrimary}
                </a>
                <a className="btn ghost" href="#modules">
                  {t.hero.ctaSecondary}
                </a>
              </div>
              <p className="hero-note">{t.hero.note}</p>
            </div>

            <CostSheet />
          </div>
        </div>
      </section>

      {/* ============ PROBLEM ============ */}
      <section id="problem" className="band">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{t.problem.eyebrow}</p>
            <h2>{t.problem.title}</h2>
            <p>{t.problem.lede}</p>
          </div>

          <div className="problems">
            {t.problem.items.map((item, i) => (
              <Reveal className="prob" key={item.tag} delay={(i % 4) * 70}>
                <span className="tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className="fig">
                  {item.fig ? (
                    item.fig
                  ) : (
                    <>
                      <s>{money(24000, isBn)}</s> → {money(23600, isBn)} · <s>{money(18000, isBn)}</s> →{' '}
                      {money(17700, isBn)}
                    </>
                  )}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MODULES ============ */}
      <section id="modules">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{t.modules.eyebrow}</p>
            <h2>{t.modules.title}</h2>
            <p>{t.modules.lede}</p>
          </div>

          <div className="mods">
            {t.modules.items.map((m, i) => (
              <Reveal className="mod" key={m.title} delay={(i % 4) * 70}>
                <span className="bnttl">{m.bn}</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <ul>
                  {m.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PIPELINE ============ */}
      <section id="pipeline" className="band">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{t.pipeline.eyebrow}</p>
            <h2>{t.pipeline.title}</h2>
            <p>{t.pipeline.lede}</p>
          </div>

          <div className="stages">
            {t.pipeline.stages.map((s, i) => (
              <Reveal className="stage" key={s.en} delay={(i % 4) * 70}>
                <span className="idx">{digits(String(i + 1).padStart(2, '0'), isBn)}</span>
                <h3>{s.bn}</h3>
                <p className="en">{s.en}</p>
                <p>{s.body}</p>
                <p className="meta">{s.meta}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="pricing">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{t.pricing.eyebrow}</p>
            <h2>{t.pricing.title}</h2>
            <p>{t.pricing.lede}</p>
          </div>

          <div className="plans">
            {t.pricing.plans.map((plan) => (
              <div className={`plan${plan.feature ? ' feature' : ''}`} key={plan.name}>
                <div className="pname">
                  {plan.name} <span className="bn">{plan.bn}</span>
                </div>
                <div className="price">
                  {plan.price === null ? (
                    t.pricing.custom
                  ) : (
                    <>
                      {money(plan.price, isBn)}
                      <small>{t.pricing.perMonth}</small>
                    </>
                  )}
                </div>
                <p className="who">{plan.who}</p>
                <ul>
                  {plan.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <a className={`btn${plan.feature ? '' : ' ghost'}`} href="#demo">
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CLOSE ============ */}
      <section id="demo" className="close band">
        <div className="wrap">
          <p className="eyebrow">{t.close.eyebrow}</p>
          <h2>{t.close.title}</h2>
          <p>{t.close.body}</p>
          <div className="hero-cta">
            <a className="btn" href="mailto:hello@thedeedhouse.com.bd">
              {t.close.ctaPrimary}
            </a>
            <a className="btn ghost" href="tel:+880">
              {t.close.ctaSecondary}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
