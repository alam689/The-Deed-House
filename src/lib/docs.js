import { DEED_TYPES } from '../data/seed'

/** The paper list a deed type implies, per side. */
export function deedTemplate(key) {
  return DEED_TYPES.find((d) => d.key === key) || DEED_TYPES[0]
}

/**
 * Every paper a file needs, keyed by side — the ক্রেতা's NID is chased
 * separately from the দাতা's, so they are separate rows.
 */
export function requiredDocs(file) {
  const tpl = deedTemplate(file?.deedType)
  return [
    ...tpl.buyer.map((key) => ({ side: 'buyer', key, id: `buyer.${key}` })),
    ...tpl.seller.map((key) => ({ side: 'seller', key, id: `seller.${key}` })),
  ]
}

export function docStats(file) {
  const req = requiredDocs(file)
  const have = req.filter((d) => file?.docs?.[d.id]).length
  return {
    req,
    have,
    total: req.length,
    missing: req.length - have,
    complete: req.length > 0 && have === req.length,
  }
}
