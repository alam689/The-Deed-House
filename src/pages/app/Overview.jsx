import { Link } from 'react-router-dom'
import { nameOf, useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useLanguage } from '../../context/LanguageContext'
import { daysSince, isStalled, STAGE_SLA } from '../../lib/calc'
import { docStats } from '../../lib/docs'
import { amount, money } from '../../lib/format'

export default function Overview() {
  const { user } = useAuth()
  const { t, lang, isBn } = useLanguage()
  const { files, clients, sheetFor, clientById } = useData()

  const open = files.filter((f) => f.stage < 4 || !f.copy?.handedOn)
  const totals = open.reduce(
    (acc, f) => {
      const s = sheetFor(f)
      acc.govt += s.govt
      acc.ours += s.ours
      return acc
    },
    { govt: 0, ours: 0 }
  )
  const papersDue = files
    .filter((f) => f.stage === 1)
    .reduce((sum, f) => sum + docStats(f).missing, 0)

  const byStage = [1, 2, 3, 4].map((stage) => ({
    stage,
    list: files.filter((f) => f.stage === stage),
  }))

  const alerts = files
    .map((f) => {
      const stalled = isStalled(f)
      const missing = f.stage === 1 ? docStats(f).missing : 0
      if (!stalled && !missing) return null
      return { file: f, stalled, missing, age: daysSince(f.stageSince || f.createdAt) }
    })
    .filter(Boolean)
    .sort((a, b) => (b.age || 0) - (a.age || 0))

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">{t.app.overview.eyebrow}</p>
          <h1>
            {t.app.overview.greet}
            {nameOf(user, lang)}
          </h1>
          <p className="page-sub">{t.app.overview.sub}</p>
        </div>
        <div className="head-actions">
          <Link className="btn ghost small" to="/app/clients">
            {t.app.overview.newClient}
          </Link>
          <Link className="btn small" to="/app/files">
            {t.app.overview.newFile}
          </Link>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <p className="k">{t.app.overview.stats.files.k}</p>
          <p className="v">{amount(open.length, isBn)}</p>
          <p className="d">
            {amount(clients.length, isBn)} {t.app.nav.clients} · {t.app.overview.stats.files.d}
          </p>
        </div>
        <div className="stat">
          <p className="k">{t.app.overview.stats.papers.k}</p>
          <p className="v">{amount(papersDue, isBn)}</p>
          <p className="d">{t.app.overview.stats.papers.d}</p>
        </div>
        <div className="stat">
          <p className="k">{t.app.overview.stats.govt.k}</p>
          <p className="v">{money(totals.govt, isBn)}</p>
          <p className="d">{t.app.overview.stats.govt.d}</p>
        </div>
        <div className="stat">
          <p className="k">{t.app.overview.stats.ours.k}</p>
          <p className="v">{money(totals.ours, isBn)}</p>
          <p className="d">{t.app.overview.stats.ours.d}</p>
        </div>
      </div>

      <div className="dash-grid">
        <section className="panel">
          <h2>{t.app.overview.board}</h2>
          <div className="board">
            {byStage.map(({ stage, list }) => (
              <div className="board-col" key={stage}>
                <p className={`board-head stage-${stage}`}>
                  {t.app.stages[stage - 1]}
                  <b>{amount(list.length, isBn)}</b>
                </p>
                {list.map((f) => (
                  <Link
                    className="board-card"
                    key={f.id}
                    to={stage === 1 ? `/app/files?file=${f.id}` : `/app/registration?file=${f.id}`}
                  >
                    <b>{f.code}</b>
                    <span>{clientById(f.clientId)?.name || t.app.common.none}</span>
                    <i>{money(sheetFor(f).total, isBn)}</i>
                  </Link>
                ))}
                {!list.length && <p className="board-empty">{t.app.common.empty}</p>}
              </div>
            ))}
          </div>
          <p className="panel-foot">
            {t.app.stages[0]} ≤ {amount(STAGE_SLA[1], isBn)} {t.app.common.days} · {t.app.stages[2]} ≤{' '}
            {amount(STAGE_SLA[3], isBn)} {t.app.common.days}
          </p>
        </section>

        <section className="panel">
          <h2>{t.app.overview.alerts}</h2>
          {alerts.length ? (
            <div className="files">
              {alerts.map(({ file, stalled, missing, age }) => (
                <Link
                  className="file"
                  key={file.id}
                  to={file.stage === 1 ? `/app/files?file=${file.id}` : `/app/registration?file=${file.id}`}
                >
                  <p className="name">
                    {file.code} · <span className="bn">{clientById(file.clientId)?.name}</span>
                  </p>
                  <span className={`pill stage-${file.stage}`}>{t.app.stages[file.stage - 1]}</span>
                  <p className="meta">
                    {stalled && (
                      <>
                        {t.app.overview.alertStalled} {amount(age, isBn)} {t.app.common.days}
                      </>
                    )}
                    {stalled && missing > 0 && ' · '}
                    {missing > 0 && (
                      <>
                        {amount(missing, isBn)} {t.app.overview.alertPapers}
                      </>
                    )}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="panel-empty">{t.app.overview.noAlerts}</p>
          )}
          <p className="panel-foot">{t.app.common.demoData}</p>
        </section>
      </div>
    </>
  )
}
