import { plans, accepts } from '../lab/discovery/plans.js'
import { topics, meetsGoal, reading } from '../lab/biology/model.js'
import { labs, choices } from '../lab/physics/model.js'

export const keyFor = (owner, id) => 'stemlab.notebook.v1.' + (owner || 'guest') + '.' + id

function validRow(id, rows, i) {
  const row = rows[i]
  if (Object.hasOwn(plans, id)) return accepts(id, rows.slice(0, i), row)
  if (!row || Array.isArray(row) || !Object.values(row).every(Number.isFinite)) return false
  if (Object.hasOwn(topics, id)) {
    return meetsGoal(id, rows.slice(0, i), row) &&
      Object.values(reading(id, row)).every(v => typeof v === 'string' || Number.isFinite(v))
  }
  if (Object.hasOwn(labs, id)) {
    return Object.entries(labs[id].fields).every(([k, [, min, max]]) =>
      Number.isFinite(row[k]) && row[k] >= min && row[k] <= max) &&
      (id !== 'force-diagram' || Number.isFinite(row.normal))
  }
  return id === 'pendulum' && ['length', 'mass', 'g', 'angle', 'osc', 'stop', 'period']
    .every(k => Number.isFinite(row[k]) && row[k] >= 0)
}

export function readDraft(owner, id) {
  try {
    const data = JSON.parse(sessionStorage.getItem(keyFor(owner, id)))
    const options = id === 'pendulum' ? ['shorter', 'constant', 'longer'] : choices
    if (!data || !options.includes(data.prediction) || typeof data.conclusion !== 'string') return null
    const max = id === 'pendulum' ? 40 : Object.hasOwn(labs, id) ? 24 : 3
    if (!Array.isArray(data.rows) || data.rows.length > max || !data.rows.every((_, i) => validRow(id, data.rows, i))) return null
    return data
  } catch {
    return null
  }
}

export function saveDraft(owner, id, book) {
  try {
    if (!book) return false
    sessionStorage.setItem(keyFor(owner, id), JSON.stringify({
      rows: book.rows, prediction: book.prediction, conclusion: book.conclusion,
    }))
    return Boolean(readDraft(owner, id))
  } catch {
    return false
  }
}

export function forgetDraft(owner, id) {
  try {
    sessionStorage.removeItem(keyFor(owner, id))
  } catch {
    // Storage may be disabled. This must never prevent a completed submission.
  }
}
