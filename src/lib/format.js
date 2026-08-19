/** Bengali digits, in order, indexable by the Latin digit's value. */
const BN = '০১২৩৪৫৬৭৮৯'

export const TAKA = '৳'

/** Bangladeshi digit grouping: 851100 -> 8,51,100 */
export function groupBD(n) {
  let v = Math.round(n)
  const neg = v < 0
  v = Math.abs(v)
  const s = String(v)
  if (s.length <= 3) return (neg ? '-' : '') + s
  const last3 = s.slice(-3)
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',')
  return (neg ? '-' : '') + rest + ',' + last3
}

/** Swap Latin digits for Bengali ones when the sheet is set to ০১২৩. */
export function toBengaliDigits(str) {
  return String(str).replace(/[0-9]/g, (d) => BN[+d])
}

export function digits(str, bengali) {
  return bengali ? toBengaliDigits(str) : String(str)
}

/** Land area and the like, where 12.5 শতাংশ must not round to 13. */
export function decimal(n, bengali, places = 2) {
  const v = Number(n)
  if (!isFinite(v)) return digits('0', bengali)
  const [whole, frac] = v.toFixed(places).replace(/\.?0+$/, '').split('.')
  return digits(groupBD(Number(whole)) + (frac ? `.${frac}` : ''), bengali)
}

/** A grouped amount in the chosen numeral system, e.g. 8,51,055 / ৮,৫১,০৫৫ */
export function amount(n, bengali) {
  return digits(groupBD(n), bengali)
}

/** The same, with the taka sign in front. */
export function money(n, bengali) {
  return TAKA + amount(n, bengali)
}
