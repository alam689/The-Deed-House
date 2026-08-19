import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { seedState } from '../data/seed'
import { computeSheet } from '../lib/calc'
import { readJSON, write, remove } from '../lib/storage'

const KEY = 'dh.data'
const VERSION = 3
const DataContext = createContext(null)

const uid = (prefix) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
const today = () => new Date().toISOString().slice(0, 10)

/**
 * The chamber's register. There is no server in this build, so every client,
 * file and setting lives in localStorage — edits survive a reload, and
 * `resetDemo()` puts the seed data back.
 */
export function DataProvider({ children }) {
  const [state, setState] = useState(() => {
    const stored = readJSON(localStorage, KEY)
    if (stored && stored.version === VERSION) return stored
    return seedState()
  })

  useEffect(() => {
    write(localStorage, KEY, JSON.stringify(state))
  }, [state])

  const patch = useCallback((fn) => setState((s) => fn(s)), [])

  /* ---------- clients ---------- */
  const addClient = useCallback(
    (draft) => {
      const client = { id: uid('c'), createdAt: today(), role: 'buyer', ...draft }
      patch((s) => ({ ...s, clients: [client, ...s.clients] }))
      return client
    },
    [patch]
  )

  const updateClient = useCallback(
    (id, draft) =>
      patch((s) => ({
        ...s,
        clients: s.clients.map((c) => (c.id === id ? { ...c, ...draft } : c)),
      })),
    [patch]
  )

  const removeClient = useCallback(
    (id) =>
      patch((s) => ({
        ...s,
        clients: s.clients.filter((c) => c.id !== id),
        files: s.files.filter((f) => f.clientId !== id),
      })),
    [patch]
  )

  /* ---------- files ---------- */
  const addFile = useCallback(
    (draft) => {
      const file = {
        id: uid('f'),
        code: `DH-${String(Math.floor(Math.random() * 9000) + 1000)}`,
        deedType: 'safkabala',
        counterparty: '',
        land: { mouza: '', thana: '', klass: 'residential', khatian: '', dag: '', shotangsho: 1 },
        docs: {},
        stage: 1,
        stageSince: today(),
        registration: { office: '', payOrders: [], executedOn: '', deedNo: '' },
        mutation: { lodgedOn: '', caseNo: '', khatianNo: '', completedOn: '' },
        copy: { collectedOn: '', handedOn: '' },
        createdAt: today(),
        ...draft,
      }
      patch((s) => ({ ...s, files: [file, ...s.files] }))
      return file
    },
    [patch]
  )

  const updateFile = useCallback(
    (id, draft) =>
      patch((s) => ({
        ...s,
        files: s.files.map((f) => (f.id === id ? { ...f, ...draft } : f)),
      })),
    [patch]
  )

  const removeFile = useCallback(
    (id) => patch((s) => ({ ...s, files: s.files.filter((f) => f.id !== id) })),
    [patch]
  )

  const toggleDoc = useCallback(
    (id, docKey) =>
      patch((s) => ({
        ...s,
        files: s.files.map((f) =>
          f.id === id ? { ...f, docs: { ...f.docs, [docKey]: !f.docs?.[docKey] } } : f
        ),
      })),
    [patch]
  )

  /** Moving a file forward re-stamps the clock the ageing alerts read. */
  const setStage = useCallback(
    (id, stage) =>
      patch((s) => ({
        ...s,
        files: s.files.map((f) =>
          f.id === id ? { ...f, stage: Math.min(4, Math.max(1, stage)), stageSince: today() } : f
        ),
      })),
    [patch]
  )

  const addPayOrder = useCallback(
    (id, order) =>
      patch((s) => ({
        ...s,
        files: s.files.map((f) =>
          f.id === id
            ? {
                ...f,
                registration: {
                  ...f.registration,
                  payOrders: [...(f.registration?.payOrders || []), { id: uid('p'), ...order }],
                },
              }
            : f
        ),
      })),
    [patch]
  )

  const removePayOrder = useCallback(
    (id, orderId) =>
      patch((s) => ({
        ...s,
        files: s.files.map((f) =>
          f.id === id
            ? {
                ...f,
                registration: {
                  ...f.registration,
                  payOrders: (f.registration?.payOrders || []).filter((p) => p.id !== orderId),
                },
              }
            : f
        ),
      })),
    [patch]
  )

  /* ---------- settings ---------- */
  const updateSettings = useCallback(
    (draft) => patch((s) => ({ ...s, settings: { ...s.settings, ...draft } })),
    [patch]
  )

  const upsertRow = useCallback(
    (collection, row) =>
      patch((s) => {
        const list = s.settings[collection] || []
        const exists = row.id && list.some((r) => r.id === row.id)
        return {
          ...s,
          settings: {
            ...s.settings,
            [collection]: exists
              ? list.map((r) => (r.id === row.id ? { ...r, ...row } : r))
              : [...list, { ...row, id: row.id || uid(collection[0]) }],
          },
        }
      }),
    [patch]
  )

  const removeRow = useCallback(
    (collection, id) =>
      patch((s) => ({
        ...s,
        settings: { ...s.settings, [collection]: (s.settings[collection] || []).filter((r) => r.id !== id) },
      })),
    [patch]
  )

  const resetDemo = useCallback(() => {
    remove(localStorage, KEY)
    setState(seedState())
  }, [])

  /* ---------- lookups ---------- */
  const value = useMemo(() => {
    const { settings, clients, files } = state

    const clientById = (id) => clients.find((c) => c.id === id) || null
    const mouzaByName = (name) => settings.mouzas.find((m) => m.name === name) || null
    const slabFor = (thana, klass) =>
      settings.slabs.find((s) => s.thana === thana && s.klass === klass) ||
      settings.slabs.find((s) => s.thana === thana) ||
      null

    /** The cost sheet a given file works out to, at today's configured rates. */
    const sheetFor = (file) => {
      if (!file) return computeSheet()
      const mouza = mouzaByName(file.land?.mouza)
      const slab = slabFor(file.land?.thana, file.land?.klass)
      return computeSheet({
        shotangsho: Number(file.land?.shotangsho) || 0,
        mouzaRate: mouza?.rate || 0,
        srcRate: slab?.rate || 0,
        rates: settings.rates,
        charges: settings.charges,
      })
    }

    return {
      settings,
      clients,
      files,
      addClient,
      updateClient,
      removeClient,
      addFile,
      updateFile,
      removeFile,
      toggleDoc,
      setStage,
      addPayOrder,
      removePayOrder,
      updateSettings,
      upsertRow,
      removeRow,
      resetDemo,
      clientById,
      mouzaByName,
      slabFor,
      sheetFor,
      filesOf: (clientId) => files.filter((f) => f.clientId === clientId),
    }
  }, [
    state,
    addClient,
    updateClient,
    removeClient,
    addFile,
    updateFile,
    removeFile,
    toggleDoc,
    setStage,
    addPayOrder,
    removePayOrder,
    updateSettings,
    upsertRow,
    removeRow,
    resetDemo,
  ])

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside <DataProvider>')
  return ctx
}
