import { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { computeSheet, DEFAULT_CHARGES, DEFAULT_RATES } from '../lib/calc'
import { amount, digits, money, TAKA } from '../lib/format'

const DEFAULTS = { shot: '9', rate: '1310', src: '85000' }

/** A number the visitor may have half-deleted — fall back rather than show NaN. */
function num(value, fallback, allowZero = false) {
  const v = parseFloat(value)
  if (!isFinite(v)) return fallback
  if (v < 0) return fallback
  if (v === 0 && !allowZero) return fallback
  return v
}

/**
 * One printed line of the sheet. The amount flashes when it changes, so the
 * client watches the number move as the লেখক types.
 */
function Line({ kind = 'gov', label, rate, value }) {
  const [flash, setFlash] = useState(false)
  const prev = useRef(value)

  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    setFlash(true)
    const id = setTimeout(() => setFlash(false), 520)
    return () => clearTimeout(id)
  }, [value])

  return (
    <div className={`row ${kind}${flash ? ' flash' : ''}`}>
      <span className="lbl">{label}</span>
      {rate && <span className="rate">{rate}</span>}
      <span className="leader" />
      <span className="amt">{value}</span>
    </div>
  )
}

export default function CostSheet({ flat = false }) {
  const { t, lang } = useLanguage()
  const [fields, setFields] = useState(DEFAULTS)
  const [bengali, setBengali] = useState(lang === 'bn')

  /* Bangla page, Bangla numerals — until the reader says otherwise */
  useEffect(() => setBengali(lang === 'bn'), [lang])

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }))

  const calc = useMemo(() => {
    const shot = num(fields.shot, 9)
    const rate = num(fields.rate, 1310)
    const srcRate = num(fields.src, 85000, true)

    return {
      rate,
      srcRate,
      ...computeSheet({ shotangsho: shot, mouzaRate: rate, srcRate }),
    }
  }, [fields])

  const n = (v) => amount(v, bengali)
  /* remounting the lines on a numeral or language switch keeps them from all flashing at once */
  const k = `${bengali ? 'bn' : 'en'}-${lang}`

  return (
    <div className={`sheet${flat ? ' flat' : ''}`}>
      <div className="sheet-head">
        <div className="ttl">
          {t.sheet.title}
          {t.sheet.titleBn && <span className="bn"> {t.sheet.titleBn}</span>}
        </div>
        <div className="seg" role="group" aria-label={t.a11y.numerals}>
          <button type="button" aria-pressed={!bengali} onClick={() => setBengali(false)}>
            123
          </button>
          <button type="button" aria-pressed={bengali} className="bn" onClick={() => setBengali(true)}>
            ১২৩
          </button>
        </div>
      </div>

      <div className="inputs">
        <div className="field">
          <label htmlFor="cs-shot">
            {t.sheet.fields.land} <span className="bn">{t.sheet.fields.landUnit}</span>
          </label>
          <input
            id="cs-shot"
            type="number"
            value={fields.shot}
            min="0.5"
            max="500"
            step="0.5"
            inputMode="decimal"
            onChange={set('shot')}
          />
        </div>
        <div className="field">
          <label htmlFor="cs-rate">
            {t.sheet.fields.rate} <span className="bn">{t.sheet.fields.rateUnit}</span>
          </label>
          <input
            id="cs-rate"
            type="number"
            value={fields.rate}
            min="1"
            step="10"
            inputMode="numeric"
            onChange={set('rate')}
          />
        </div>
        <div className="field">
          <label htmlFor="cs-src">
            {t.sheet.fields.src} <span className="bn">{t.sheet.fields.srcUnit}</span>
          </label>
          <input
            id="cs-src"
            type="number"
            value={fields.src}
            min="0"
            step="1000"
            inputMode="numeric"
            onChange={set('src')}
          />
        </div>
      </div>

      <div className="lines">
        <p className="subhead">{t.sheet.groups.value}</p>
        <Line
          key={`value-${k}`}
          label={t.sheet.rows.value}
          rate={`${n(calc.oyu)} × ${n(calc.rate)}`}
          value={n(calc.value)}
        />

        <p className="subhead">{t.sheet.groups.govt}</p>
        <Line
          key={`src-${k}`}
          label={t.sheet.rows.src}
          rate={`${TAKA}${n(calc.srcRate)}${t.sheet.rateLabels.perShotangsho}`}
          value={n(calc.src)}
        />
        <Line key={`loc-${k}`} label={t.sheet.rows.loc} rate={digits(`${DEFAULT_RATES.local}%`, bengali)} value={n(calc.local)} />
        <Line
          key={`stamp-${k}`}
          label={t.sheet.rows.stamp}
          rate={digits(`${DEFAULT_RATES.stamp}%`, bengali)}
          value={n(calc.stamp)}
        />
        <Line key={`reg-${k}`} label={t.sheet.rows.reg} rate={digits(`${DEFAULT_RATES.reg}%`, bengali)} value={n(calc.reg)} />

        <p className="subhead">{t.sheet.groups.ours}</p>
        <Line
          key={`copy-${k}`}
          kind="ours"
          label={t.sheet.rows.copy}
          rate={t.sheet.rateLabels.copy}
          value={n(DEFAULT_CHARGES.copy)}
        />
        <Line key={`office-${k}`} kind="ours" label={t.sheet.rows.office} value={n(DEFAULT_CHARGES.office)} />
        <Line
          key={`pkg-${k}`}
          kind="ours"
          label={t.sheet.rows.pkg}
          rate={t.sheet.rateLabels.pkg}
          value={n(DEFAULT_CHARGES.package)}
        />

        <div className="total">
          <span className="lbl">{t.sheet.total}</span>
          <span className="leader" />
          <span className="amt">{money(calc.total, bengali)}</span>
        </div>
      </div>

      <div className="sheet-foot">
        <b>{digits(((calc.govt / calc.total) * 100).toFixed(1), bengali)}%</b>
        {t.sheet.footA}
        <b>{money(calc.ours, bengali)}</b>
        {t.sheet.footB}
      </div>
    </div>
  )
}
