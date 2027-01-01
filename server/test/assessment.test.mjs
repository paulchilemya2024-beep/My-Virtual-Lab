import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { EXPERIMENT_CONTENT } from '../../my-react-app/src/lab/experimentContent.js'
const require = createRequire(import.meta.url)
const experiments = require('../src/data/experiments.json')
const { gradeAttempt } = require('../src/utils/assessment.js')

for (const exp of experiments) {
  test(exp._id + ' grades the current curriculum and rejects incomplete submissions', () => {
    const questions = EXPERIMENT_CONTENT[exp._id].questions
    const answers = questions.map(q => q.type === 'short' ? 'Explanation' :
      q.type === 'tf' ? q.answer : q.options.findIndex(o => o.correct))
    const total = questions.filter(q => q.type !== 'short').length
    const n = exp._id === 'circuit' ? 6 : exp.steps.length
    const body = { answers, stepsCompleted: n, totalSteps: n, completedAt: new Date() }
    assert.deepEqual(gradeAttempt(exp, body), { answers, correct: total, total })
    assert.equal(gradeAttempt(exp, { ...body, stepsCompleted: n-1 }), null)
    assert.equal(gradeAttempt(exp, { ...body, totalSteps: 1, stepsCompleted: 1 }), null)
    assert.equal(gradeAttempt(exp, { ...body, answers: [] }), null)
    const i = answers.indexOf('Explanation')
    answers[i] = ' '
    assert.equal(gradeAttempt(exp, body), null)
    answers[i] = 'Evidence'
    answers[0] = (answers[0]+1)%4
    assert.equal(gradeAttempt(exp, body).correct, total-1)
    answers[0] = 99
    assert.equal(gradeAttempt(exp, body), null)
  })
}
