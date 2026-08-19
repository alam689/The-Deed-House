import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Field from '../../components/app/Field'
import Modal from '../../components/app/Modal'
import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { amount, money } from '../../lib/format'

const EMPTY = { name: '', phone: '', nid: '', tin: '', address: '', role: 'buyer', note: '' }

export default function Clients() {
  const { t, isBn } = useLanguage()
  const { clients, filesOf, addClient, updateClient, removeClient, sheetFor } = useData()

  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState(null) /* null = closed, {} = new, {id} = edit */
  const [error, setError] = useState(false)
  const [openId, setOpenId] = useState(null)

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return clients
    return clients.filter((c) =>
      [c.name, c.phone, c.nid, c.address].filter(Boolean).some((v) => v.toLowerCase().includes(q))
    )
  }, [clients, query])

  const save = () => {
    if (!draft.name?.trim() || !draft.phone?.trim()) return setError(true)
    if (draft.id) updateClient(draft.id, draft)
    else addClient(draft)
    setDraft(null)
    setError(false)
  }

  const del = (id) => {
    if (window.confirm(`${t.app.clients.deleteWarn}\n\n${t.app.common.confirm}`)) {
      removeClient(id)
      setOpenId(null)
    }
  }

  const roleOptions = ['buyer', 'seller', 'both'].map((r) => ({ value: r, label: t.app.roles[r] }))

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">{t.app.nav.section}</p>
          <h1>{t.app.clients.title}</h1>
          <p className="page-sub">{t.app.clients.sub}</p>
        </div>
        <div className="head-actions">
          <input
            className="search"
            type="search"
            value={query}
            placeholder={t.app.common.searchClients}
            aria-label={t.app.common.search}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="btn small" onClick={() => setDraft({ ...EMPTY })}>
            {t.app.clients.add}
          </button>
        </div>
      </div>

      <div className="panel">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t.app.fields.name}</th>
                <th>{t.app.fields.phone}</th>
                <th>{t.app.fields.role}</th>
                <th className="num-col">{t.app.fields.files}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {shown.map((c) => {
                const files = filesOf(c.id)
                const isOpen = openId === c.id
                return [
                  <tr key={c.id} className={isOpen ? 'on' : undefined}>
                    <td>
                      <button type="button" className="link-btn" onClick={() => setOpenId(isOpen ? null : c.id)}>
                        {c.name}
                      </button>
                      <span className="sub">{c.address}</span>
                    </td>
                    <td className="mono">{c.phone}</td>
                    <td>{t.app.roles[c.role] || c.role}</td>
                    <td className="num-col mono">{amount(files.length, isBn)}</td>
                    <td className="row-actions">
                      <button type="button" className="link-btn" onClick={() => setDraft({ ...c })}>
                        {t.app.common.edit}
                      </button>
                      <button type="button" className="link-btn danger" onClick={() => del(c.id)}>
                        {t.app.common.delete}
                      </button>
                    </td>
                  </tr>,
                  isOpen && (
                    <tr key={`${c.id}-detail`} className="detail-row">
                      <td colSpan={5}>
                        <div className="detail">
                          <dl>
                            <div>
                              <dt>{t.app.fields.nid}</dt>
                              <dd className="mono">{c.nid || t.app.common.none}</dd>
                            </div>
                            <div>
                              <dt>{t.app.fields.tin}</dt>
                              <dd className="mono">{c.tin || t.app.common.none}</dd>
                            </div>
                            <div>
                              <dt>{t.app.fields.created}</dt>
                              <dd className="mono">{c.createdAt}</dd>
                            </div>
                            <div>
                              <dt>{t.app.fields.note}</dt>
                              <dd>{c.note || t.app.common.none}</dd>
                            </div>
                          </dl>

                          <p className="detail-h">{t.app.clients.filesOf}</p>
                          {files.length ? (
                            <ul className="mini-files">
                              {files.map((f) => (
                                <li key={f.id}>
                                  <Link
                                    to={f.stage === 1 ? `/app/files?file=${f.id}` : `/app/registration?file=${f.id}`}
                                  >
                                    <b>{f.code}</b>
                                    <span className={`pill stage-${f.stage}`}>{t.app.stages[f.stage - 1]}</span>
                                    <i className="mono">{money(sheetFor(f).total, isBn)}</i>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="panel-empty">{t.app.clients.noFiles}</p>
                          )}
                        </div>
                      </td>
                    </tr>
                  ),
                ]
              })}
            </tbody>
          </table>
        </div>
        {!shown.length && <p className="panel-empty">{t.app.clients.empty}</p>}
        <p className="panel-foot">
          {t.app.common.showing} {amount(shown.length, isBn)} {t.app.common.of} {amount(clients.length, isBn)}
        </p>
      </div>

      {draft && (
        <Modal
          title={draft.id ? t.app.clients.edit : t.app.clients.add}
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
          <div className="form-grid">
            <Field
              label={t.app.fields.name}
              required
              value={draft.name}
              onChange={(v) => setDraft({ ...draft, name: v })}
            />
            <Field
              label={t.app.fields.phone}
              required
              value={draft.phone}
              onChange={(v) => setDraft({ ...draft, phone: v })}
            />
            <Field label={t.app.fields.nid} value={draft.nid} onChange={(v) => setDraft({ ...draft, nid: v })} />
            <Field label={t.app.fields.tin} value={draft.tin} onChange={(v) => setDraft({ ...draft, tin: v })} />
            <Field
              label={t.app.fields.role}
              options={roleOptions}
              value={draft.role}
              onChange={(v) => setDraft({ ...draft, role: v })}
            />
            <Field
              label={t.app.fields.address}
              className="span2"
              value={draft.address}
              onChange={(v) => setDraft({ ...draft, address: v })}
            />
            <Field
              label={t.app.fields.note}
              type="textarea"
              className="span2"
              value={draft.note}
              onChange={(v) => setDraft({ ...draft, note: v })}
            />
          </div>
        </Modal>
      )}
    </>
  )
}
