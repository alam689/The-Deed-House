/** The registration arithmetic, in one place — the sheet, the file and the reports all read from here. */

export const DEFAULT_RATES = { local: 2, stamp: 1.5, reg: 1 }
export const DEFAULT_CHARGES = { copy: 3000, office: 5000, package: 25000 }

/**
 * A chamber's own charges are a list it writes itself — the landing sheet still
 * uses the three defaults above, so both shapes are accepted.
 */
export function sumCharges(charges) {
  if (Array.isArray(charges)) return charges.reduce((sum, c) => sum + (Number(c.amount) || 0), 0)
  if (charges && typeof charges === 'object') {
    return (charges.copy || 0) + (charges.office || 0) + (charges.package || 0)
  }
  return 0
}

/** 1 শতাংশ = 100 অযুতাংশ */
export const OYU_PER_SHOTANGSHO = 100

/**
 * @param shotangsho land area
 * @param mouzaRate  taka per অযুতাংশ, from the mouza table
 * @param srcRate    §125 source tax, taka per শতাংশ, from the thana slab
 */
export function computeSheet({
  shotangsho = 0,
  mouzaRate = 0,
  srcRate = 0,
  rates = DEFAULT_RATES,
  charges = DEFAULT_CHARGES,
} = {}) {
  const oyu = shotangsho * OYU_PER_SHOTANGSHO
  const value = oyu * mouzaRate

  const src = shotangsho * srcRate
  const local = (value * rates.local) / 100
  const stamp = (value * rates.stamp) / 100
  const reg = (value * rates.reg) / 100

  const govt = src + local + stamp + reg
  const ours = sumCharges(charges)

  return { oyu, value, src, local, stamp, reg, govt, ours, total: govt + ours }
}

/** Whole days between a date and today — how ageing alerts are decided. */
export function daysSince(iso) {
  if (!iso) return null
  const then = new Date(iso).getTime()
  if (!isFinite(then)) return null
  return Math.floor((Date.now() - then) / 86400000)
}

/** A file is stalled when its current stage has run past what that stage should take. */
export const STAGE_SLA = { 1: 7, 2: 3, 3: 60, 4: 30 }

export function isStalled(file) {
  const age = daysSince(file.stageSince || file.createdAt)
  return age !== null && age > (STAGE_SLA[file.stage] || 30)
}
