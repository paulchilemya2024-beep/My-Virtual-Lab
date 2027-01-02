import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { EXPLAINERS, explainerFor } from '../../my-react-app/src/math/explainers/index.js'
import { physicsLessons } from '../../my-react-app/src/math/explainers/guidedPhysics.js'
import { biologyLessons } from '../../my-react-app/src/math/explainers/guidedBiology.js'
import { chemistryLessons } from '../../my-react-app/src/math/explainers/guidedChemistry.js'
import { mathLessons } from '../../my-react-app/src/math/explainers/guidedMath.js'

const catalogue = JSON.parse(readFileSync(new URL('../src/data/experiments.json', import.meta.url), 'utf8'))

test('every catalogue entry has narrated chapters in the player', () => {
  const ids = catalogue.map(lab => lab._id)
  assert.deepEqual(Object.keys(EXPLAINERS).sort(), ids.sort())
  for (const id of ids) {
    const lesson = explainerFor(id)
    assert.equal(lesson.id, id)
    assert.ok(lesson.title && lesson.scenes.length, id)
    const unique = new Set()
    for (const scene of lesson.scenes) {
      assert.ok(scene.id && !unique.has(scene.id), id + ' chapter ' + scene.id)
      unique.add(scene.id)
      assert.ok(scene.title && scene.narration.trim() && scene.duration > 0, id)
      assert.equal(typeof scene.draw, 'function')
    }
  }
})

const guided = [...physicsLessons, ...biologyLessons, ...chemistryLessons, ...mathLessons]
for (const lesson of guided) {
  test(lesson.id + ' draws from any chapter on mobile and desktop', () => {
    assert.equal(explainerFor(lesson.id), lesson)
    assert.ok(lesson.scenes.length >= 3)
    for (const scene of lesson.scenes) {
      for (const width of [280, 900]) {
        const stage = { width, height: width === 280 ? 300 : 520 }
        function frame(t) {
          let depth = 0
          const commands = []
          const ctx = {
            save() { depth++ },
            restore() { depth-- },
            measureText(value) { return { width: value.length * 10 } },
          }
          for (const key of ['translate', 'scale', 'arc', 'moveTo', 'lineTo', 'fillRect', 'fillText', 'beginPath', 'closePath', 'fill', 'stroke']) {
            ctx[key] = (...args) => {
              const values = key === 'fillText' ? args.slice(1) : args
              assert.ok(values.every(Number.isFinite), scene.id + ' ' + key)
              if (key === 'arc') assert.ok(args[2] >= 0)
              commands.push([key, ...args])
            }
          }
          scene.draw(ctx, stage, t)
          assert.equal(depth, 0)
          return commands
        }
        const end = frame(1)
        assert.notDeepEqual(frame(0), frame(0.5), scene.id)
        frame(0.25)
        frame(0.75)
        assert.deepEqual(frame(1), end)
      }
    }
  })
}
