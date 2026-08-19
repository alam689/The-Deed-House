import { useEffect, useMemo, useRef, useState } from 'react'
import Field from '../../components/app/Field'
import Modal from '../../components/app/Modal'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { amount, TAKA } from '../../lib/format'

const GROUPS = ['value', 'govt', 'chamber']
const EMPTY_DRAFT = {
  kind: 'mouza',
  name: '',
  thana: '',
  klass: 'residential',
  note: '',
  rate: '',
}

export default function Setup() {
  const { t, isBn } = useLanguage()
  const { user } = useAuth()
  const { settings, updateSettings, upsertRow, removeRow, resetDemo } = useData()

  /* the সহকারী can read the rates; only the chamber owner sets them */
  const canEdit = user?.perm === 'owner'

  const [group, setGroup] = useState('all')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState(false)

  /**
   * Mouza rates, §125 slabs, statutory percentages and the chamber's own
   * charges are stored differently but read the same way — one row per cost
   * line, so Setup is a single table instead of four.
   */
  const rows = useMemo(() => {
    const list = []

    settings.mouzas.forEach((m) =>
      list.push({
        id: `mouza:${m.id}`,
        group: 'value',
        name: m.name,
        typeLabel: t.app.setup.types.mouza,
        scope: m.thana,
        basis: 'perOyu',
        unit: TAKA,
        value: m.rate,
        onChange: (v) => upsertRow('mouzas', { ...m, rate: v }),
        onRemove: () => removeRow('mouzas', m.id),
      })
    )

    settings.slabs.forEach((s) =>
      list.push({
        id: `slab:${s.id}`,
        group: 'govt',
        name: t.app.setup.srcTax,
        typeLabel: t.app.setup.types.slab,
        scope: `${s.thana} · ${t.app.klass[s.klass]}`,
        basis: 'perShotangsho',
        unit: TAKA,
        value: s.rate,
        onChange: (v) => upsertRow('slabs', { ...s, rate: v }),
        onRemove: () => removeRow('slabs', s.id),
      })
    )

    ;[
      ['local', t.app.setup.local],
      ['stamp', t.app.setup.stamp],
      ['reg', t.app.setup.reg],
    ].forEach(([key, label]) =>
      list.push({
        id: `rate:${key}`,
        group: 'govt',
        name: label,
        typeLabel: t.app.setup.types.statutory,
        scope: t.app.setup.scopeAll,
        basis: 'percent',
        unit: '%',
        step: '0.1',
        value: settings.rates[key],
        statutory: true,
        onChange: (v) => updateSettings({ rates: { ...settings.rates, [key]: v } }),
      })
    )

    ;(settings.charges || []).forEach((c) =>
      list.push({
        id: `charge:${c.id}`,
        group: 'chamber',
        name: c.name,
        typeLabel: t.app.setup.types.charge,
        scope: c.note || t.app.setup.scopeAll,
        basis: 'fixed',
        unit: TAKA,
        step: '500',
        value: c.amount,
        onChange: (v) => upsertRow('charges', { ...c, amount: v }),
        onRemove: () => removeRow('charges', c.id),
      })
    )

    return list
  }, [settings, t, upsertRow, removeRow, updateSettings])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows
      .filter((r) => (group === 'all' ? true : r.group === group))
      .filter((r) => (q ? [r.name, r.scope, r.typeLabel].join(' ').toLowerCase().includes(q) : true))
  }, [rows, group, query])

  const countIn = (g) => (g === 'all' ? rows.length : rows.filter((r) => r.group === g).length)

  const save = () => {
    const rate = Number(draft.rate)
    if (!rate) return setError(true)

    if (draft.kind === 'mouza') {
      if (!draft.name.trim() || !draft.thana.trim()) return setError(true)
      upsertRow('mouzas', { name: draft.name.trim(), thana: draft.thana.trim(), rate })
    } else if (draft.kind === 'slab') {
      if (!draft.thana.trim()) return setError(true)
      upsertRow('slabs', { thana: draft.thana.trim(), klass: draft.klass, rate })
    } else {
      if (!draft.name.trim()) return setError(true)
      upsertRow('charges', { name: draft.name.trim(), note: draft.note.trim(), amount: rate })
    }
    setDraft(null)
    setError(false)
  }

  /* group header rows are only worth printing when more than one group is on screen */
  let lastGroup = null
  const grouped = group === 'all'

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">{t.app.nav.section}</p>
          <h1>{t.app.setup.title}</h1>
          <p className="page-sub">{t.app.setup.sub}</p>
        </div>
        <div className="head-actions">
          <input
            className="search"
            type="search"
            value={query}
            placeholder={t.app.setup.search}
            aria-label={t.app.common.search}
            onChange={(e) => setQuery(e.target.value)}
          />
          {canEdit && (
            <button type="button" className="btn small" onClick={() => setDraft({ ...EMPTY_DRAFT })}>
              {t.app.setup.add}
            </button>
          )}
        </div>
      </div>

      {!canEdit && <p className="notice">{t.app.common.readOnly}</p>}

      <div className="chips" role="group" aria-label={t.app.setup.cols.kind}>
        {['all', ...GROUPS].map((g) => (
          <button
            key={g}
            type="button"
            className={`chip${group === g ? ' on' : ''}`}
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
          >
            {g === 'all' ? t.app.common.all : t.app.setup.groupsShort[g]}
            <b>{amount(countIn(g), isBn)}</b>
          </button>
        ))}
      </div>

      <div className="panel rates">
        <h2>{t.app.setup.table}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t.app.setup.cols.name}</th>
                <th>{t.app.setup.cols.kind}</th>
                <th>{t.app.setup.cols.scope}</th>
                <th>{t.app.setup.cols.basis}</th>
                <th className="num-col">{t.app.setup.cols.rate}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const head = grouped && r.group !== lastGroup ? r.group : null
                lastGroup = r.group
                return [
                  head && (
                    <tr className="group-row" key={`g-${head}`}>
                      <td colSpan={6}>
                        <span className={`tag tag-${head}`}>{t.app.setup.groups[head]}</span>
                      </td>
                    </tr>
                  ),
                  <tr key={r.id}>
                    <td>
                      <span className="cost-name">{r.name}</span>
                    </td>
                    <td>
                      <span className={`tag tag-${r.group}`}>{r.typeLabel}</span>
                    </td>
                    <td className="muted">{r.scope}</td>
                    <td className="muted">{t.app.setup.basis[r.basis]}</td>
                    <td className="num-col">
                      <span className="rate-cell">
                        <i>{r.unit === '%' ? '' : r.unit}</i>
                        <RateInput
                          value={r.value}
                          step={r.step || '1'}
                          disabled={!canEdit}
                          label={`${r.name} ${r.scope}`}
                          onCommit={r.onChange}
                        />
                        <i>{r.unit === '%' ? '%' : ''}</i>
                      </span>
                    </td>
                    <td className="row-actions">
                      {canEdit &&
                        (r.onRemove ? (
                          <button
                            type="button"
                            className="link-btn danger"
                            onClick={() => window.confirm(t.app.common.confirm) && r.onRemove()}
                          >
                            {t.app.common.remove}
                          </button>
                        ) : (
                          <span className="lock" title={t.app.setup.statutory} aria-label={t.app.setup.statutory}>
                            §
                          </span>
                        ))}
                    </td>
                  </tr>,
                ]
              })}
            </tbody>
          </table>
        </div>
        {!shown.length && <p className="panel-empty">{t.app.setup.empty}</p>}
        <p className="panel-foot">
          {amount(rows.length, isBn)} {t.app.setup.counts} · {t.app.setup.statutory}
        </p>
      </div>

      <div className="split">
        <ListPanel
          title={t.app.setup.offices}
          items={settings.offices}
          canEdit={canEdit}
          onEdit={(i, v) => {
            const next = [...settings.offices]
            next[i] = v
            updateSettings({ offices: next })
          }}
          onAdd={(v) => v.trim() && updateSettings({ offices: [...settings.offices, v.trim()] })}
          onRemove={(i) => updateSettings({ offices: settings.offices.filter((_, x) => x !== i) })}
        />
        <ListPanel
          title={t.app.setup.banks}
          items={settings.banks}
          canEdit={canEdit}
          onEdit={(i, v) => {
            const next = [...settings.banks]
            next[i] = v
            updateSettings({ banks: next })
          }}
          onAdd={(v) => v.trim() && updateSettings({ banks: [...settings.banks, v.trim()] })}
          onRemove={(i) => updateSettings({ banks: settings.banks.filter((_, x) => x !== i) })}
        />
      </div>

      <div className="panel">
        <h2>{t.app.setup.danger}</h2>
        <div className="panel-pad">
          <p className="page-sub">{t.app.common.demoData}</p>
          <button
            type="button"
            className="btn ghost small"
            onClick={() => window.confirm(t.app.common.resetConfirm) && resetDemo()}
          >
            {t.app.common.reset}
          </button>
        </div>
      </div>

      {draft && (
        <Modal
          title={t.app.setup.addTitle}
          onClose={() => setDraft(null)}
          footer={
            <>
              <button type="button" className="btn ghost small" onClick={() => setDraft(null)}>
                {t.app.common.cancel}
              </button>
              <button type="button" className="btn small" onClick={save}>
                {t.app.common.save}
              </button>
            </>
          }
        >
          {error && <p className="auth-error">{t.app.common.required}</p>}

          <Field
            label={t.app.setup.kindAsk}
            options={['mouza', 'slab', 'charge'].map((k) => ({ value: k, label: t.app.setup.kinds[k] }))}
            value={draft.kind}
            onChange={(v) => setDraft({ ...draft, kind: v })}
          />

          <div className="form-grid">
            {draft.kind === 'mouza' && (
              <>
                <Field
                  label={t.app.fields.mouza}
                  required
                  value={draft.name}
                  onChange={(v) => setDraft({ ...draft, name: v })}
                />
                <Field
                  label={t.app.fields.thana}
                  required
                  value={draft.thana}
                  onChange={(v) => setDraft({ ...draft, thana: v })}
                />
              </>
            )}

            {draft.kind === 'slab' && (
              <>
                <Field
                  label={t.app.fields.thana}
                  required
                  value={draft.thana}
                  onChange={(v) => setDraft({ ...draft, thana: v })}
                />
                <Field
                  label={t.app.fields.klass}
                  options={['commercial', 'residential', 'agri'].map((k) => ({
                    value: k,
                    label: t.app.klass[k],
                  }))}
                  value={draft.klass}
                  onChange={(v) => setDraft({ ...draft, klass: v })}
                />
              </>
            )}

            {draft.kind === 'charge' && (
              <>
                <Field
                  label={t.app.setup.chargeName}
                  required
                  className="span2"
                  value={draft.name}
                  onChange={(v) => setDraft({ ...draft, name: v })}
                />
                <Field
                  label={t.app.setup.chargeNote}
                  value={draft.note}
                  onChange={(v) => setDraft({ ...draft, note: v })}
                />
              </>
            )}

            <Field
              label={draft.kind === 'charge' ? t.app.setup.amount : t.app.fields.rate}
              type="number"
              required
              min="0"
              value={draft.rate}
              hint={t.app.setup.basis[draft.kind === 'mouza' ? 'perOyu' : draft.kind === 'slab' ? 'perShotangsho' : 'fixed']}
              onChange={(v) => setDraft({ ...draft, rate: v })}
            />
          </div>
        </Modal>
      )}
    </>
  )
}

/**
 * A rate cell that keeps whatever is being typed. Coercing the text back through
 * Number() on every keystroke would swallow the "." in 1.5 — the field would snap
 * to 1 before the 5 arrived — so the store gets the number while the cell keeps
 * the text until focus leaves.
 */
function RateInput({ value, step, disabled, label, onCommit }) {
  const [draft, setDraft] = useState(String(value ?? ''))
  const typing = useRef(false)

  useEffect(() => {
    if (!typing.current) setDraft(String(value ?? ''))
  }, [value])

  return (
    <input
      type="number"
      className="mono cell-input"
      value={draft}
      step={step}
      min="0"
      disabled={disabled}
      aria-label={label}
      onFocus={() => {
        typing.current = true
      }}
      onBlur={() => {
        typing.current = false
        setDraft(String(value ?? ''))
      }}
      onChange={(e) => {
        const next = e.target.value
        setDraft(next)
        if (next === '') return onCommit(0)
        const n = Number(next)
        if (isFinite(n)) onCommit(n)
      }}
    />
  )
}

function ListPanel({ title, items, canEdit, onEdit, onAdd, onRemove }) {
  const { t } = useLanguage()
  const [value, setValue] = useState('')

  return (
    <section className="panel">
      <h2>{title}</h2>
      <div className="panel-pad list-panel">
        {/* keyed by position, never by the value — a value key remounts the input as you type */}
        {items.map((item, i) => (
          <div className="list-row" key={i}>
            <input value={item} disabled={!canEdit} aria-label={item} onChange={(e) => onEdit(i, e.target.value)} />
            {canEdit && (
              <button type="button" className="link-btn danger" onClick={() => onRemove(i)}>
                {t.app.common.remove}
              </button>
            )}
          </div>
        ))}
        {canEdit && (
          <div className="list-row">
            <input
              value={value}
              aria-label={`${t.app.common.add} ${title}`}
              onChange={(e) => setValue(e.target.value)}
            />
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                onAdd(value)
                setValue('')
              }}
            >
              {t.app.common.add}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
