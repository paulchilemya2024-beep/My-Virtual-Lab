import test from 'node:test'
import assert from 'node:assert/strict'
import { comparisons, periodFor, displacement, sample, csv } from '../../my-react-app/src/lab/pendulum/model.js'
import server from '../src/utils/pendulum.js'
const { readNotebook } = server
const T = periodFor(1,9.81)
const trial = (mass,length) => {
  const period = periodFor(length,9.81)
  return { mass, length, angle:10, g:9.81, period, stop:2*period, osc:2 }
}
const rows = [trial(1,1),trial(5,1),trial(1,2)]
const book = { prediction:'longer', conclusion:'The data changed my mind.', rows }

test('Earth benchmark and square root scaling', () => {
  assert.ok(Math.abs(T-2.00607)<0.00001)
  assert.equal(periodFor(2,9.81), 2*periodFor(0.5,9.81))
  assert.ok(periodFor(1,1.62) > T)
  assert.throws(() => periodFor(1,0))
})
test('trace starts at release and returns after one cycle', () => {
  assert.equal(displacement(10,T/2,T),-10)
  assert.equal(displacement(10,T,T),10)
})
test('partial swings cannot inflate recorded period', () => {
  const timing = sample(2.93*T,T)
  assert.equal(timing.osc,2)
  assert.equal(timing.stop/timing.osc,T)
})
test('accept an incorrect prediction with valid evidence', () => {
  assert.deepEqual(readNotebook(book),book)
  assert.equal(comparisons(rows).massTrial.period,T)
  assert.equal(comparisons([]).base,undefined)
})
test('reject uncontrolled trials, impossible measurements and empty conclusions', () => {
  for (const change of [{ angle:11 },{ g:1.62 },{ stop:3 },{ osc:1 },{ period:0 },{mass:1}]) {
    const changed = [rows[0],{...rows[1],...change},rows[2]]
    assert.equal(readNotebook({...book,rows:changed}),null)
  }
  assert.equal(readNotebook({...book,conclusion:' '}),null)
  assert.equal(readNotebook(null),null)
})
test('export includes units and all trials', () => {
  assert.match(csv(rows),/Period \(s\)/)
  assert.equal(csv(rows).split('\n').length,4)
})
