import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Field from '../../components/app/Field'
import FileSheet from '../../components/app/FileSheet'
import Modal from '../../components/app/Modal'
import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { daysSince, isStalled } from '../../lib/calc'
import { docStats } from '../../lib/docs'
import { amount, decimal, money } from '../../lib/format'

const EMPTY = {
  clientId: '',
  counterparty: '',
  deedType: 'safkabala',
  /* left empty so the লেখক types the area rather than clearing a placeholder 1 */
  land: { mouza: '', thana: '', klass: 'residential', khatian: '', dag: '', shotangsho: '' },
}

export default function FilePrep() {
  const { t, isBn } = useLanguage()
  const { files, clients, settings, addFile, updateFile, removeFile, toggleDoc, setStage, clientById, sheetFor } =
    useData()

  const [params, setParams] = useSearchParams()
  const selectedId = params.get('file')
  const [query, setQuery] = useState('')
  const [stageFilter, setStageFilter] = useState('1')
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState(false)

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return files
      .filter((f) => (stageFilter === 'all' ? true : f.stage === Number(stageFilter)))
      .filter((f) => {
        if (!q) return true
        const client = clientById(f.clientId)?.name || ''
        return [f.code, client, f.land?.mouza, f.counterparty].filter(Boolean).some((v) => v.toLowerCase().includes(q))
      })
  }, [files, query, stageFilter, clientById])

  const selected = files.find((f) => f.id === selectedId) || null

  /* keep the URL honest when the selected file is filtered away or deleted */
  useEffect(() => {
    if (selectedId && !files.some((f) => f.id === selectedId)) {
      params.delete('file')
      setParams(params, { replace: true })
    }
  }, [selectedId, files, params, setParams])

  const select = (id) => {
    if (id) params.set('file', id)
    else params.delete('file')
    setParams(params, { replace: true })
  }

  const mouzaOptions = [
    { value: '', label: t.app.common.none },
    ...settings.mouzas.map((m) => ({ value: m.name, label: `${m.name} · ${m.thana}` })),
  ]
  const klassOptions = ['commercial', 'residential', 'agri'].map((k) => ({ value: k, label: t.app.klass[k] }))
  const deedOptions = ['safkabala', 'heba', 'danpatra', 'bondok'].map((k) => ({ value: k, label: t.app.deeds[k] }))
  const clientOptions = [
    { value: '', label: t.app.common.none },
    ...clients.map((c) => ({ value: c.id, label: c.name })),
  ]

  const saveDraft = () => {
    if (!draft.clientId || !draft.land.mouza || !Number(draft.land.shotangsho)) return setError(true)
    const created = addFile(draft)
    setDraft(null)
    setError(false)
    select(created.id)
  }

  /* the mouza carries its thana, so the slab lookup never needs a second answer */
  const setMouza = (target, name, apply) => {
    const m = settings.mouzas.find((x) => x.name === name)
    apply({ ...target.land, mouza: name, thana: m?.thana || '' })
  }

  const del = (id) => {
    if (window.confirm(t.app.common.confirm)) {
      removeFile(id)
      select(null)
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">{t.app.nav.section}</p>
          <h1>{t.app.prep.title}</h1>
          <p className="page-sub">{t.app.prep.sub}</p>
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
          <select
            className="search select"
            value={stageFilter}
            aria-label={t.app.prep.filter}
            onChange={(e) => setStageFilter(e.target.value)}
          >
            <option value="all">{t.app.common.all}</option>
            {t.app.stages.map((s, i) => (
              <option key={s} value={i + 1}>
                {s}
              </option>
            ))}
          </select>
          <button type="button" className="btn small" onClick={() => setDraft(structuredClone(EMPTY))}>
            {t.app.prep.add}
          </button>
        </div>
      </div>

      <div className="split">
        <div className="panel">
          <div className="files">
            {shown.map((f) => {
              const stats = docStats(f)
              return (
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
                    {f.land?.mouza} · {decimal(f.land?.shotangsho || 0, isBn)} {t.sheet.fields.landUnit} ·{' '}
                    {amount(stats.have, isBn)}/{amount(stats.total, isBn)} {t.app.fields.papers}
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
              )
            })}
          </div>
          {!shown.length && <p className="panel-empty">{t.app.common.empty}</p>}
          <p className="panel-foot">
            {t.app.common.showing} {amount(shown.length, isBn)} {t.app.common.of} {amount(files.length, isBn)}
          </p>
        </div>

        {selected ? (
          <FileDetail
            file={selected}
            onChange={(patch) => updateFile(selected.id, patch)}
            onToggleDoc={(docId) => toggleDoc(selected.id, docId)}
            onAdvance={() => setStage(selected.id, selected.stage + 1)}
            onDelete={() => del(selected.id)}
            options={{ mouzaOptions, klassOptions, deedOptions, clientOptions }}
            setMouza={setMouza}
          />
        ) : (
          <div className="panel">
            <p className="panel-empty">{t.app.common.empty}</p>
          </div>
        )}
      </div>

      {draft && (
        <Modal
          title={t.app.prep.add}
          onClose={() => setDraft(null)}
          footer={
            <>
              <button type="button" className="btn ghost small" onClick={() => setDraft(null)}>
                {t.app.common.cancel}
              </button>
              <button type="button" className="btn small" onClick={saveDraft}>
                {t.app.common.save}
              </button>
            </>
          }
        >
          {error && <p className="auth-error">{t.app.common.required}</p>}
          <div className="form-grid">
            <Field
              label={t.app.fields.client}
              required
              options={clientOptions}
              value={draft.clientId}
              onChange={(v) => setDraft({ ...draft, clientId: v })}
            />
            <Field
              label={t.app.fields.counterparty}
              value={draft.counterparty}
              onChange={(v) => setDraft({ ...draft, counterparty: v })}
            />
            <Field
              label={t.app.fields.deedType}
              options={deedOptions}
              value={draft.deedType}
              onChange={(v) => setDraft({ ...draft, deedType: v })}
            />
            <Field
              label={t.app.fields.mouza}
              required
              options={mouzaOptions}
              value={draft.land.mouza}
              onChange={(v) => setMouza(draft, v, (land) => setDraft({ ...draft, land }))}
            />
            <Field
              label={t.app.fields.klass}
              options={klassOptions}
              value={draft.land.klass}
              onChange={(v) => setDraft({ ...draft, land: { ...draft.land, klass: v } })}
            />
            <Field
              label={t.app.fields.area}
              type="number"
              min="0.25"
              step="0.25"
              required
              value={draft.land.shotangsho}
              onChange={(v) => setDraft({ ...draft, land: { ...draft.land, shotangsho: v } })}
            />
            <Field
              label={t.app.fields.khatian}
              value={draft.land.khatian}
              onChange={(v) => setDraft({ ...draft, land: { ...draft.land, khatian: v } })}
            />
            <Field
              label={t.app.fields.dag}
              value={draft.land.dag}
              onChange={(v) => setDraft({ ...draft, land: { ...draft.land, dag: v } })}
            />
          </div>
        </Modal>
      )}
    </>
  )
}

function FileDetail({ file, onChange, onToggleDoc, onAdvance, onDelete, options, setMouza }) {
  const { t, isBn } = useLanguage()
  const stats = docStats(file)
  const byBuyer = stats.req.filter((d) => d.side === 'buyer')
  const bySeller = stats.req.filter((d) => d.side === 'seller')

  const land = (patch) => onChange({ land: { ...file.land, ...patch } })

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>
          {file.code} · {t.app.prep.edit}
        </h2>
        <div className="head-actions">
          <button type="button" className="btn ghost small" onClick={() => window.print()}>
            {t.app.common.print}
          </button>
          <button type="button" className="link-btn danger" onClick={onDelete}>
            {t.app.common.delete}
          </button>
        </div>
      </div>

      <div className="panel-pad">
        <div className="form-grid">
          <Field
            label={t.app.fields.client}
            options={options.clientOptions}
            value={file.clientId}
            onChange={(v) => onChange({ clientId: v })}
          />
          <Field
            label={t.app.fields.counterparty}
            value={file.counterparty}
            onChange={(v) => onChange({ counterparty: v })}
          />
          <Field
            label={t.app.fields.deedType}
            options={options.deedOptions}
            value={file.deedType}
            onChange={(v) => onChange({ deedType: v })}
          />
          <Field
            label={t.app.fields.mouza}
            options={options.mouzaOptions}
            value={file.land?.mouza}
            onChange={(v) => setMouza(file, v, (next) => onChange({ land: next }))}
          />
          <Field
            label={t.app.fields.klass}
            options={options.klassOptions}
            value={file.land?.klass}
            onChange={(v) => land({ klass: v })}
          />
          <Field
            label={t.app.fields.area}
            type="number"
            min="0.25"
            step="0.25"
            value={file.land?.shotangsho}
            onChange={(v) => land({ shotangsho: v })}
          />
          <Field label={t.app.fields.khatian} value={file.land?.khatian} onChange={(v) => land({ khatian: v })} />
          <Field label={t.app.fields.dag} value={file.land?.dag} onChange={(v) => land({ dag: v })} />
        </div>
      </div>

      <h3 className="panel-sub">
        {t.app.prep.checklist}
        <b className={stats.complete ? 'ok' : 'warn'}>
          {amount(stats.have, isBn)}/{amount(stats.total, isBn)} {t.app.prep.progress}
        </b>
      </h3>
      <div className="panel-pad checklist">
        <div>
          <p className="detail-h">{t.app.prep.buyerDocs}</p>
          {byBuyer.map((d) => (
            <label className="check" key={d.id}>
              <input type="checkbox" checked={!!file.docs?.[d.id]} onChange={() => onToggleDoc(d.id)} />
              <span>{t.app.docs[d.key]}</span>
            </label>
          ))}
        </div>
        <div>
          <p className="detail-h">{t.app.prep.sellerDocs}</p>
          {bySeller.map((d) => (
            <label className="check" key={d.id}>
              <input type="checkbox" checked={!!file.docs?.[d.id]} onChange={() => onToggleDoc(d.id)} />
              <span>{t.app.docs[d.key]}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="panel-pad">
        <p className={`status ${stats.complete ? 'ok' : 'warn'}`}>
          {stats.complete ? t.app.prep.ready : `${t.app.prep.blocked} — ${amount(stats.missing, isBn)}`}
        </p>
        {file.stage === 1 && (
          <button type="button" className="btn small" disabled={!stats.complete} onClick={onAdvance}>
            {t.app.prep.sendOn}
          </button>
        )}
      </div>

      <h3 className="panel-sub">
        {t.app.prep.sheet}
        <b>{t.app.prep.sheetNote}</b>
      </h3>
      <FileSheet file={file} />
    </div>
  )
}
