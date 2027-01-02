import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { paths, selectLabs, nextLab } from '../../my-react-app/src/guide/paths.js'
import { checks } from '../../my-react-app/src/guide/checks.js'
import { readDraft, saveDraft, forgetDraft, keyFor } from '../../my-react-app/src/guide/drafts.js'
import { explainerFor } from '../../my-react-app/src/math/explainers/index.js'
import { plans } from '../../my-react-app/src/lab/discovery/plans.js'
import { labs, initial, choices } from '../../my-react-app/src/lab/physics/model.js'
import { initial as bioInitial } from '../../my-react-app/src/lab/biology/model.js'

const catalog = JSON.parse(readFileSync(new URL('../src/data/experiments.json', import.meta.url), 'utf8'))
  .map(({ _id, ...rest }) => ({ ...rest, id: _id }))

test('paths and ungraded questions cover the catalog exactly once', () => {
  const ids = catalog.map(l => l.id).sort()
  assert.deepEqual(Object.values(paths).flat().sort(), ids)
  assert.deepEqual(Object.keys(checks).sort(), ids)
  for (const { id, subject } of catalog) {
    assert.ok(paths[subject].includes(id))
    const q = checks[id]
    assert.ok(explainerFor(id).scenes.length > 1)
    assert.equal(new Set(q.options).size, 2)
    assert.ok(q.options[q.correct] && q.prompt && q.method && q.result && q.application)
  }
  for (const [subject, path] of Object.entries(paths)) {
    assert.equal(nextLab(subject, path.at(-1)), null)
    assert.equal(nextLab(subject, path[0]), path[1])
  }
})

test('search combines subject, difficulty and words without changing catalog order', () => {
  const copy = structuredClone(catalog)
  assert.deepEqual(selectLabs(catalog, 'All', '  NEWTON  playground ', 'Beginner').map(l => l.id), ['newton'])
  assert.deepEqual(selectLabs(catalog, 'Biology', 'newton', ''), [])
  assert.deepEqual(selectLabs(catalog, 'Physics', '', '').map(l => l.id), paths.physics)
  assert.deepEqual(selectLabs(catalog, 'All', '.*[', ''), [])
  assert.equal(selectLabs(catalog, 'All', '', '').length, catalog.length)
  assert.deepEqual(copy, catalog)
})

test('guest and account drafts stay separate, survive reading, and clear independently', t => {
  const data = new Map()
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous)
    else delete globalThis.sessionStorage
  })
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: {
    setItem: (k, v) => data.set(k, v), getItem: k => data.get(k), removeItem: k => data.delete(k),
  } })
  const samples = {
    ...Object.fromEntries(Object.keys(labs).map(id => [id, initial(id)])),
    ...Object.fromEntries(Object.entries(plans).map(([id, plan]) => [id, plan[1]])),
    microscope: { slide: 0, objective: 4, focus: 45 },
    'cell-atlas': { plant: 0, part: 0 },
    division: { meiosis: 0, step: 2 },
    photosynthesis: bioInitial('photosynthesis'), ecosystem: bioInitial('ecosystem'), punnett: bioInitial('punnett'),
    pendulum: { length: 1, mass: 1, g: 9.81, angle: 10, osc: 2, stop: 4, period: 2 },
  }
  samples['force-diagram'].normal = 20
  for (const [id, row] of Object.entries(samples)) {
    const book = { rows: [row], conclusion: 'A comparison', prediction: id === 'pendulum' ? 'constant' : choices[0] }
    assert.ok(saveDraft(null, id, { ...book, history: ['private'] }), id)
    assert.deepEqual(readDraft(undefined, id), book)
    assert.equal(readDraft('student', id), null)
    assert.ok(saveDraft('student', id, book))
    forgetDraft(null, id)
    assert.equal(readDraft(null, id), null)
    assert.deepEqual(readDraft('student', id), book)
  }
  data.set(keyFor(null, 'newton'), '{')
  assert.equal(readDraft(null, 'newton'), null)
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, get() { throw Error('disabled') } })
  assert.equal(saveDraft(null, 'newton', {}), false)
  assert.equal(readDraft(null, 'newton'), null)
  forgetDraft(null, 'newton')
})
