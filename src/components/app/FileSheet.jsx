import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { amount, decimal, digits, money, TAKA } from '../../lib/format'

function Row({ label, rate, value, kind = 'gov' }) {
  return (
    <div className={`row ${kind}`}>
      <span className="lbl">{label}</span>
      {rate && <span className="rate">{rate}</span>}
      <span className="leader" />
      <span className="amt">{value}</span>
    </div>
  )
}

/**
 * The cost sheet as it stands for one file — priced from the mouza rate and
 * thana slab in Setup, not from anything typed here. This is what prints.
 */
export default function FileSheet({ file }) {
  const { t, isBn } = useLanguage()
  const { sheetFor, settings, mouzaByName, slabFor, clientById } = useData()

  const s = sheetFor(file)
  const mouza = mouzaByName(file.land?.mouza)
  const slab = slabFor(file.land?.thana, file.land?.klass)
  const client = clientById(file.clientId)
  const n = (v) => amount(v, isBn)

  return (
    <div className="sheet flat" id="print-area">
      <div className="print-head">
        <b>{isBn ? settings.chamber.nameBn : settings.chamber.name}</b>
        <span>
          {file.code} · {client?.name} · {t.app.deeds[file.deedType]}
        </span>
        <span>
          {file.land?.mouza} · {t.app.fields.khatian} {file.land?.khatian} · {t.app.fields.dag} {file.land?.dag} ·{' '}
          {decimal(file.land?.shotangsho, isBn)} {t.sheet.fields.landUnit}
        </span>
      </div>

      {!mouza && <p className="warn-line">{t.app.prep.missingRate}</p>}

      <div className="lines">
        <p className="subhead">{t.sheet.groups.value}</p>
        <Row
          label={t.sheet.rows.value}
          rate={`${n(s.oyu)} × ${n(mouza?.rate || 0)}`}
          value={n(s.value)}
        />

        <p className="subhead">{t.sheet.groups.govt}</p>
        <Row
          label={t.sheet.rows.src}
          rate={`${TAKA}${n(slab?.rate || 0)}${t.sheet.rateLabels.perShotangsho}`}
          value={n(s.src)}
        />
        <Row label={t.sheet.rows.loc} rate={digits(`${settings.rates.local}%`, isBn)} value={n(s.local)} />
        <Row label={t.sheet.rows.stamp} rate={digits(`${settings.rates.stamp}%`, isBn)} value={n(s.stamp)} />
        <Row label={t.sheet.rows.reg} rate={digits(`${settings.rates.reg}%`, isBn)} value={n(s.reg)} />

        <p className="subhead">{t.sheet.groups.ours}</p>
        {(settings.charges || []).map((c) => (
          <Row key={c.id} kind="ours" label={c.name} rate={c.note} value={n(c.amount)} />
        ))}

        <div className="total">
          <span className="lbl">{t.sheet.total}</span>
          <span className="leader" />
          <span className="amt">{money(s.total, isBn)}</span>
        </div>
      </div>

      <div className="sheet-foot">
        <b>{s.total ? digits(((s.govt / s.total) * 100).toFixed(1), isBn) : digits('0.0', isBn)}%</b>
        {t.sheet.footA}
        <b>{money(s.ours, isBn)}</b>
        {t.sheet.footB}
      </div>
    </div>
  )
}
