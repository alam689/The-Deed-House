import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Field from '../../components/app/Field'
import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { daysSince, isStalled } from '../../lib/calc'
import { amount, money } from '../../lib/format'

const PURPOSES = ['src', 'local', 'stamp', 'reg', 'other']

export default function Registration() {
  const { t, isBn } = useLanguage()
  const { files, settings, updateFile, setStage, addPayOrder, removePayOrder, clientById, sheetFor } = useData()

  const [params, setParams] = useSearchParams()
  const selectedId = params.get('file')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return files
      .filter((f) => f.stage >= 2)
      .filter((f) => {
        if (!q) return true
        const client = clientById(f.clientId)?.name || ''
        return [f.code, client, f.land?.mouza, f.registration?.deedNo]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(q))
      })
  }, [files, query, clientById])

  const selected = files.find((f) => f.id === selectedId && f.stage >= 2) || null

  useEffect(() => {
    if (!selectedId && list.length) {
      params.set('file', list[0].id)
      setParams(params, { replace: true })
    }
  }, [selectedId, list, params, setParams])

  const select = (id) => {
    params.set('file', id)
    setParams(params, { replace: true })
  }

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">{t.app.nav.section}</p>
          <h1>{t.app.reg.title}</h1>
          <p className="page-sub">{t.app.reg.sub}</p>
        </div>
        <div className="head-actions">
          <input
            className="search"
            type="search"
            value={query}
            placeholder={t.app.common.searchFiles}
            aria-label={t.app.common.search}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="split">
        <div className="panel">
          <div className="files">
            {list.map((f) => (
              <button
                type="button"
                className={`file as-btn${f.id === selectedId ? ' on' : ''}`}
                key={f.id}
                onClick={() => select(f.id)}
              >
                <p className="name">
                  {f.code} · <span className="bn">{clientById(f.clientId)?.name || t.app.common.none}</span>
                </p>
                <span className={`pill stage-${f.stage}`}>{t.app.stages[f.stage - 1]}</span>
                <p className="meta">
                  {f.registration?.deedNo ? `${t.app.reg.deedNo} ${f.registration.deedNo}` : f.registration?.office}
                  {isStalled(f) && (
                    <>
                      {' · '}
                      <span className="warn">
                        {t.app.common.stalled} {amount(daysSince(f.stageSince), isBn)} {t.app.common.days}
                      </span>
                    </>
                  )}
                </p>
                <p className="amt">{money(sheetFor(f).total, isBn)}</p>
              </button>
            ))}
          </div>
          {!list.length && <p className="panel-empty">{t.app.reg.empty}</p>}
        </div>

        {selected && (
          <RegistrationDetail
            file={selected}
            settings={settings}
            sheet={sheetFor(selected)}
            client={clientById(selected.clientId)}
            onChange={(patch) => updateFile(selected.id, patch)}
            onAdvance={() => setStage(selected.id, selected.stage + 1)}
            onAddPo={(po) => addPayOrder(selected.id, po)}
            onRemovePo={(id) => removePayOrder(selected.id, id)}
          />
        )}
      </div>
    </>
  )
}

const EMPTY_PO = { bank: '', branch: '', no: '', amount: '', purpose: 'src' }

function RegistrationDetail({ file, settings, sheet, client, onChange, onAdvance, onAddPo, onRemovePo }) {
  const { t, isBn } = useLanguage()
  const [po, setPo] = useState({ ...EMPTY_PO, bank: settings.banks[0] })

  const orders = file.registration?.payOrders || []
  const issued = orders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0)
  const due = Math.max(0, sheet.govt - issued)

  const reg = (patch) => onChange({ registration: { ...file.registration, ...patch } })
  const mut = (patch) => onChange({ mutation: { ...file.mutation, ...patch } })
  const copy = (patch) => onChange({ copy: { ...file.copy, ...patch } })

  const submitPo = () => {
    if (!po.no.trim() || !Number(po.amount)) return
    onAddPo({ ...po, amount: Number(po.amount) })
    setPo({ ...EMPTY_PO, bank: po.bank, branch: po.branch })
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>
          {file.code} · {client?.name}
        </h2>
        <span className={`pill stage-${file.stage}`}>{t.app.stages[file.stage - 1]}</span>
      </div>

      {/* ---- execution ---- */}
      <h3 className="panel-sub">{t.app.reg.execution}</h3>
      <div className="panel-pad">
        <div className="form-grid">
          <Field
            label={t.app.reg.office}
            options={settings.offices.map((o) => ({ value: o, label: o }))}
            value={file.registration?.office}
            onChange={(v) => reg({ office: v })}
          />
          <Field
            label={t.app.reg.executedOn}
            type="date"
            value={file.registration?.executedOn}
            onChange={(v) => reg({ executedOn: v })}
          />
          <Field
            label={t.app.reg.deedNo}
            value={file.registration?.deedNo}
            onChange={(v) => reg({ deedNo: v })}
          />
        </div>
      </div>

      {/* ---- pay-order register ---- */}
      <h3 className="panel-sub">
        {t.app.reg.payOrders}
        <b className={due ? 'warn' : 'ok'}>
          {t.app.reg.poTotal} {money(issued, isBn)} · {due ? `${t.app.reg.poDue} ${money(due, isBn)}` : t.app.reg.poSettled}
        </b>
      </h3>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>{t.app.reg.bank}</th>
              <th>{t.app.reg.branch}</th>
              <th>{t.app.reg.poNo}</th>
              <th>{t.app.reg.purpose}</th>
              <th className="num-col">{t.app.reg.amount}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.bank}</td>
                <td>{o.branch}</td>
                <td className="mono">{o.no}</td>
                <td>{t.app.reg.purposes[o.purpose] || o.purpose}</td>
                <td className="num-col mono">{money(o.amount, isBn)}</td>
                <td className="row-actions">
                  <button type="button" className="link-btn danger" onClick={() => onRemovePo(o.id)}>
                    {t.app.common.remove}
                  </button>
                </td>
              </tr>
            ))}
            <tr className="add-row">
              <td>
                <select value={po.bank} onChange={(e) => setPo({ ...po, bank: e.target.value })} aria-label={t.app.reg.bank}>
                  {settings.banks.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <input
                  value={po.branch}
                  onChange={(e) => setPo({ ...po, branch: e.target.value })}
                  aria-label={t.app.reg.branch}
                />
              </td>
              <td>
                <input value={po.no} onChange={(e) => setPo({ ...po, no: e.target.value })} aria-label={t.app.reg.poNo} />
              </td>
              <td>
                <select
                  value={po.purpose}
                  onChange={(e) => setPo({ ...po, purpose: e.target.value })}
                  aria-label={t.app.reg.purpose}
                >
                  {PURPOSES.map((p) => (
                    <option key={p} value={p}>
                      {t.app.reg.purposes[p]}
                    </option>
                  ))}
                </select>
              </td>
              <td className="num-col">
                <input
                  type="number"
                  className="mono"
                  value={po.amount}
                  onChange={(e) => setPo({ ...po, amount: e.target.value })}
                  aria-label={t.app.reg.amount}
                />
              </td>
              <td className="row-actions">
                <button type="button" className="link-btn" onClick={submitPo}>
                  {t.app.reg.addPo}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ---- mutation ---- */}
      <h3 className="panel-sub">{t.app.reg.mutation}</h3>
      <div className="panel-pad">
        <div className="form-grid">
          <Field
            label={t.app.reg.lodgedOn}
            type="date"
            value={file.mutation?.lodgedOn}
            onChange={(v) => mut({ lodgedOn: v })}
          />
          <Field label={t.app.reg.caseNo} value={file.mutation?.caseNo} onChange={(v) => mut({ caseNo: v })} />
          <Field
            label={t.app.reg.khatianNo}
            value={file.mutation?.khatianNo}
            onChange={(v) => mut({ khatianNo: v })}
          />
          <Field
            label={t.app.reg.completedOn}
            type="date"
            value={file.mutation?.completedOn}
            onChange={(v) => mut({ completedOn: v })}
          />
        </div>
      </div>

      {/* ---- certified copy ---- */}
      <h3 className="panel-sub">{t.app.reg.copy}</h3>
      <div className="panel-pad">
        <div className="form-grid">
          <Field
            label={t.app.reg.collectedOn}
            type="date"
            value={file.copy?.collectedOn}
            onChange={(v) => copy({ collectedOn: v })}
          />
          <Field
            label={t.app.reg.handedOn}
            type="date"
            value={file.copy?.handedOn}
            onChange={(v) => copy({ handedOn: v })}
          />
        </div>
        {file.stage < 4 ? (
          <button type="button" className="btn small" onClick={onAdvance}>
            {t.app.reg.advance} → {t.app.stages[file.stage]}
          </button>
        ) : (
          <p className={`status ${file.copy?.handedOn ? 'ok' : 'warn'}`}>
            {file.copy?.handedOn ? t.app.reg.done : t.app.reg.copy}
          </p>
        )}
      </div>
    </div>
  )
}
