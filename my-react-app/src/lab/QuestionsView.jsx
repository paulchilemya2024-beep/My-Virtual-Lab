import { Link } from 'react-router-dom'
import { nextLab } from '../guide/paths.js'
import { useState } from 'react'
import Whiteboard from '../board/Whiteboard.jsx'

// Part C — shown after the experiment. 4–6 hardcoded, curriculum-aligned
// questions (never AI-generated) mixing multiple choice, true/false and short
// answer. Submitting reveals correct/wrong with explanations and a final score.
export default function QuestionsView({ guest, onComplete, experiment, content, onFinish, saving, saveError }) {
  const questions = content?.questions || []
  const [answers, setAnswers] = useState(() => questions.map(() => null))
  const [submitted, setSubmitted] = useState(false)
  // Scratch board for working a question out by hand. Each experiment keeps its
  // own board so notes from the titration questions don't bleed into osmosis.
  const [scratchOpen, setScratchOpen] = useState(false)
  const experimentId = experiment._id || experiment.id

  const next = nextLab(experiment.subject, experimentId)
  function setAnswer(i, value) {
    if (submitted) return
    setAnswers((prev) => {
      const next = [...prev]
      next[i] = value
      return next
    })
  }

  const answerableCount = questions.filter((q) => q.type !== 'short').length
  const correctCount = questions.filter((q, i) => {
    if (q.type === 'mc') return answers[i] != null && q.options[answers[i]]?.correct
    if (q.type === 'tf') return answers[i] === q.answer
    return false
  }).length

  const ready = answers.every(value => value != null && String(value).trim() !== '')

  function submit() {
    if (guest) onComplete()
    setSubmitted(true)
  }

  return (
    <div className="questions-view">
      <h1 className="notes-title">Check your understanding</h1>
      <p className="text-muted">{experiment.title} — answer every question, then submit to see your results.</p>

      <button
        type="button"
        className={`btn btn-outline btn-sm scratch-toggle ${scratchOpen ? 'is-open' : ''}`}
        onClick={() => setScratchOpen((open) => !open)}
        aria-expanded={scratchOpen}
      >
        {scratchOpen ? '✕ Close scratch board' : '✎ Open scratch board'}
      </button>

      {scratchOpen && (
        <div className="scratch-panel">
          <Whiteboard
            storageKey={`stemlab.board.scratch.${experimentId}`}
            fileName={`${experimentId}-scratch`}
            dense
            allowFullscreen={false}
            onClose={() => setScratchOpen(false)}
          />
        </div>
      )}

      {questions.map((q, i) => (
        <div key={i} className="question-card">
          <p className="question-prompt">
            <span className="question-num">Q{i + 1}</span> {q.prompt}
          </p>

          {q.type === 'mc' && (
            <div className="question-options">
              {q.options.map((opt, oi) => {
                const chosen = answers[i] === oi
                const showState = submitted
                const isCorrect = opt.correct
                const cls = !showState
                  ? chosen
                    ? 'option-chosen'
                    : ''
                  : isCorrect
                    ? 'option-correct'
                    : chosen
                      ? 'option-wrong'
                      : ''
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`question-option ${cls}`}
                    onClick={() => setAnswer(i, oi)}
                    disabled={submitted}
                  >
                    {showState && isCorrect && '✓ '}
                    {showState && chosen && !isCorrect && '✗ '}
                    {opt.text}
                  </button>
                )
              })}
              {submitted && <div className="question-explanation">
                {!q.options[answers[i]]?.correct && <p>
                  <strong>You chose {q.options[answers[i]]?.text}. </strong>
                  {q.options[answers[i]]?.explanation}
                  {' '}Compare with {q.options.find(option => option.correct)?.text}.
                </p>}
                <p>{q.explanation}</p>
              </div>}
            </div>
          )}

          {q.type === 'tf' && (
            <div className="question-options">
              {[true, false].map((val) => {
                const chosen = answers[i] === val
                const showState = submitted
                const isCorrect = val === q.answer
                const cls = !showState ? (chosen ? 'option-chosen' : '') : isCorrect ? 'option-correct' : chosen ? 'option-wrong' : ''
                return (
                  <button key={String(val)} type="button" className={`question-option ${cls}`} onClick={() => setAnswer(i, val)} disabled={submitted}>
                    {showState && isCorrect && '✓ '}
                    {showState && chosen && !isCorrect && '✗ '}
                    {val ? 'True' : 'False'}
                  </button>
                )
              })}
              {submitted && <p className="question-explanation">
                {answers[i] !== q.answer && <strong>This statement is {String(q.answer)}. </strong>}
                {q.explanation}
              </p>}
            </div>
          )}

          {q.type === 'short' && (
            <div className="question-short">
              <textarea
                className="form-input"
                rows={2} maxLength={2000}
                placeholder="Type your observation here…"
                value={answers[i] || ''}
                onChange={(e) => setAnswer(i, e.target.value)}
                disabled={submitted}
              />
              {submitted && (
                <p className="question-explanation">
                  <strong>Model answer:</strong> {q.modelAnswer}
                </p>
              )}
            </div>
          )}
        </div>
      ))}

      {!submitted ? (
        <button type="button" className="btn btn-primary btn-full notes-start-btn" disabled={!ready} onClick={submit}>
          Check answers
        </button>
      ) : (
        <div className="question-results">
          {saveError && <p role="alert">{saveError}</p>}
          <p className="question-score">
            You got {correctCount} out of {answerableCount} correct. Compare written responses with the model answers. They are ungraded.
          </p>
          <p className="question-encourage">
            {correctCount === answerableCount
              ? 'Perfect score — you really understood this experiment!'
              : correctCount >= answerableCount / 2
                ? 'Solid work — review the explanations above for anything you missed.'
                : "Keep going — re-reading the notes and trying the experiment again will help this click."}
          </p>
          {guest && <div className="guide-check">
            <p>Practice complete. This score stays on this page. Sign in before starting another lab to track progress.</p>
            <div className="guide-options">
              {next && <Link className="btn btn-primary btn-sm" to={`/labs/${next}`}>Next in {experiment.subject} →</Link>}
              <Link className="btn btn-outline btn-sm" to="/login">Sign in</Link>
            </div>
          </div>}
          <button type="button" className="btn btn-outline btn-full" disabled={saving} onClick={() => onFinish(answers)}>
            {guest ? 'Back to experiments' : saving ? 'Saving…' : 'Save and view results'}
          </button>
        </div>
      )}
    </div>
  )
}
