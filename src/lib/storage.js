/** Storage that never throws — private mode and locked-down browsers included. */

export function read(store, key) {
  try {
    return store.getItem(key)
  } catch {
    return null
  }
}

export function write(store, key, value) {
  try {
    store.setItem(key, value)
  } catch {
    /* ignore */
  }
}

export function remove(store, key) {
  try {
    store.removeItem(key)
  } catch {
    /* ignore */
  }
}

export function readJSON(store, key) {
  const raw = read(store, key)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}
