import DiscoveryLab from '../lab/discovery/DiscoveryLab.jsx'
import { discoveries } from '../lab/discovery/topics.js'
import BiologyLab from '../lab/biology/BiologyLab.jsx'
import { topics } from '../lab/biology/model.js'
import PhysicsLab from '../lab/physics/PhysicsLab.jsx'
import { labs, choices } from '../lab/physics/model.js'
import { procedure } from '../lab/pendulum/model.js'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { readDraft, forgetDraft, saveDraft } from '../guide/drafts.js'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import { experimentsApi, progressApi } from '../api/index.js'
import ChemistryLab from '../lab/ChemistryLab.jsx'
import TitrationLab from '../lab/TitrationLab.jsx'
import CircuitLab from '../lab/CircuitLab.jsx'
import ProjectileLab from '../lab/ProjectileLab.jsx'
import InclineLab from '../lab/InclineLab.jsx'
import PendulumLab from '../lab/PendulumLab.jsx'
import OsmosisLab from '../lab/OsmosisLab.jsx'
import IndicatorsLab from '../lab/IndicatorsLab.jsx'
import PrecipitationLab from '../lab/PrecipitationLab.jsx'
import MetalAcidLab from '../lab/MetalAcidLab.jsx'
import PeroxideLab from '../lab/PeroxideLab.jsx'
import DerivativeLab from '../lab/DerivativeLab.jsx'
import RiemannLab from '../lab/RiemannLab.jsx'
import DerivativeRulesLab from '../lab/DerivativeRulesLab.jsx'
import LimitsLab from '../lab/LimitsLab.jsx'
import { EXPERIMENT_CONTENT } from '../lab/experimentContent.js'
import NotesView from '../lab/NotesView.jsx'
import QuestionsView from '../lab/QuestionsView.jsx'
import StepsPanel from '../lab/StepsPanel.jsx'
import { useTutor } from '../math/useTutor.js'
import TutorPanel from '../math/TutorPanel.jsx'
import LabSideDecor from '../components/LabSideDecor.jsx'

// Maps an experiment _id to the simulation component that runs it. Every
// experiment gets its OWN dedicated component so nothing silently reuses the
// generic beaker. ChemistryLab remains only as a last-resort fallback for any
// future chemical experiment that hasn't been given a bespoke sim yet.
const predictions = { ...labs, ...topics, ...discoveries }
const SIM_BY_ID = {
  ...Object.fromEntries(Object.keys(discoveries).map(id => [id, DiscoveryLab])),
  ...Object.fromEntries(Object.keys(topics).map(id => [id, BiologyLab])),
  ...Object.fromEntries(Object.keys(labs).map(id => [id, PhysicsLab])),
  titration: TitrationLab,
  circuit: CircuitLab,
  projectile: ProjectileLab,
  incline: InclineLab,
  pendulum: PendulumLab,
  osmosis: OsmosisLab,
  indicators: IndicatorsLab,
  precipitation: PrecipitationLab,
  'metal-acid': MetalAcidLab,
  'catalysis-peroxide': PeroxideLab,
  derivatives: DerivativeLab,
  riemann: RiemannLab,
  'derivative-rules': DerivativeRulesLab,
  limits: LimitsLab,
}

const PHASES = [
  { id: 'notes', label: 'Notes', icon: '📖' },
  { id: 'experiment', label: 'Experiment', icon: '⚗️' },
  { id: 'questions', label: 'Questions', icon: '❓' },
]

export default function LabPage() {
  const { labId } = useParams()
  const { user, loading } = useAuth()
  if (loading) return <div className="page container">Loading…</div>
  return <LabSession key={JSON.stringify([labId, user?.id])} labId={labId} owner={user?.id} />
}

function LabSession({ labId, owner }) {
  const guest = !owner
  const location = useLocation()
  const back = location.state?.catalog?.startsWith('/labs?') ? location.state.catalog : '/labs'
  const guided = labId === 'pendulum' || Object.hasOwn(predictions, labId)
  const [saved, setSaved] = useState(() => guided ? readDraft(owner, labId) : null)
  const [draft, setDraft] = useState(null)
  const [prediction, setPrediction] = useState('')
  const [saveError, setSaveError] = useState('')
  const navigate = useNavigate()

  const [experiment, setExperiment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [phase, setPhase] = useState('notes')

  const [mistakes, setMistakes] = useState([])
  const [progress, setProgressState] = useState({ completed: 0, total: 6 })
  const [submitting, setSubmitting] = useState(false)

  const summaryRef = useRef({ precisionAchieved: false })
  const progressRef = useRef(progress)
  const startedAt = useRef(new Date().toISOString())

  useEffect(() => {
    progressRef.current = progress
  }, [progress])

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const exp = await experimentsApi.get(labId)
        if (cancelled) return
        setExperiment(labId === 'pendulum' ? { ...exp, steps: procedure } : exp)
        setProgressState({ completed: 0, total: exp.steps?.length || 6 })
        setPhase('notes')
        document.title = `Lab • ${exp.title}`
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [labId])

  const setProgress = useCallback((next) => {
    setProgressState((prev) => ({
      completed: next.completed ?? prev.completed,
      total: next.total ?? prev.total,
    }))
  }, [])

  const addMistake = useCallback((m) => setMistakes((prev) => [...prev, m]), [])

  const setSummary = useCallback((obj) => {
    summaryRef.current = { ...summaryRef.current, ...obj }
  }, [])

  // One tutor instance per lab visit — labId is available from the route
  // immediately, before `experiment` itself has loaded, so this can sit
  // above the loading/error early-returns below like every other hook here.
  const tutor = useTutor({ experimentId: labId, allowed: !guest })

  // The API handed to every simulation component. Sims report their own
  // progress/mistakes/goals, and now also notify the tutor — they never call
  // the backend directly, only lab.tutor.notifyGoal/notifyIdle/ask.
  const lab = { draft, prediction, experiment, setProgress, addMistake, setSummary, tutor }

  function leaveWithDraft() {
    const book = summaryRef.current.investigation || summaryRef.current.notebook
    if (saveDraft(owner, labId, book)) navigate(back)
    else setSaveError('Could not save in this tab. Keep this page open to continue.')
  }

  function resume() {
    setDraft(saved)
    setPrediction(saved.prediction)
    setSaved(null)
    setPhase('experiment')
  }

  async function handleSubmit(answers) {
    if (submitting || phase !== 'questions' || progress.completed !== progress.total) return
    if (guest) {
      forgetDraft(owner, labId)
      navigate(back)
      return
    }
    setSaveError('')
    setSubmitting(true)
    try {
      const total = progressRef.current.total
      const result = await progressApi.saveSession({
        experimentId: labId,
        stepsCompleted: progressRef.current.completed,
        answers,
        investigation: summaryRef.current.investigation,
        notebook: summaryRef.current.notebook,
        totalSteps: total,
        mistakes,
        startedAt: startedAt.current,
        precisionAchieved: !!summaryRef.current.precisionAchieved,
        // The backend scores overshoot at 2 points per mL; sims that measure a
        // target volume report it through setSummary.
        volumeOvershot: summaryRef.current.volumeOvershot || 0,
        // The tutor conversation this session, if the tutor was enabled and
        // used — the backend tallies the student's own turns toward the
        // "great questions" badge and stores the rest on the session record.
        aiConversation: tutor.history,
      })
      forgetDraft(owner, labId)
      navigate('/results', {
        state: { result, experimentTitle: experiment?.title, finalPH: summaryRef.current.finalPH },
      })
    } catch (err) {
      setSaveError(err.message || 'Could not save. Please retry.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="page container">Loading lab…</div>
  if (error) return <div className="page container"><p className="form-error">{error}</p></div>

  const expId = experiment._id || experiment.id
  const SimComponent = SIM_BY_ID[expId] || ((experiment.availableChemicals || []).length > 0 ? ChemistryLab : null)
  const content = EXPERIMENT_CONTENT[expId]

  return (
    <div className="lab-page">
      <LabSideDecor subject={experiment.subject || 'chemistry'} />
      <header className="lab-navbar">
        <div className="lab-navbar-title">
          <button type="button" className="btn btn-ghost btn-sm lab-back" onClick={() => navigate(back)} aria-label="Back to labs">
            ←
          </button>
          <span className={`lab-subject-dot subj-${experiment.subject || 'science'}`} aria-hidden="true" />
          <h1 className="page-title-accent">{experiment.title}</h1>
        </div>

        <div className="phase-indicator">
          {PHASES.map((p, i) => (
            <span key={p.id} className={`phase-pip ${phase === p.id ? 'is-active' : ''} ${PHASES.findIndex((x) => x.id === phase) > i ? 'is-past' : ''}`}>
              {p.icon} {p.label}
              {i < PHASES.length - 1 && <span className="phase-arrow"> → </span>}
            </span>
          ))}
        </div>


      </header>

      <section className="lab-content">
        {saved ? (
          <section className="swing-start">
            <h2>Continue your notebook?</h2>
            <p>This tab has {saved.rows.length} recorded observations. Your prediction and written explanation are saved. Controls restart at their default settings.</p>
            <button className="btn btn-primary" type="button" onClick={resume}>Resume investigation</button>
            <button className="btn btn-outline" type="button" onClick={() => {
              forgetDraft(owner, labId)
              setSaved(null)
            }}>Discard draft and restart</button>
          </section>
        ) : phase === 'notes' && predictions[labId] && !prediction ? (
          <section className="swing-start">
            <h2>Make a prediction</h2>
            <p>{predictions[labId].prompt}</p>
            <p>This is ungraded. You’ll test your idea in the lab.</p>
            {choices.map(choice => <button type="button" className="btn btn-primary" key={choice} onClick={() => setPrediction(choice)}>{choice}</button>)}
          </section>
        ) : phase === 'notes' && labId === 'pendulum' && !prediction ? (
          <section className="swing-start">
            <h2>Which swing returns first?</h2>
            <p>Two swings have equal strings and the same small release angle. One carries a heavier mass. Predict how its period (time for a full swing) changes.</p>
            <p>Your prediction is ungraded. Test it in the lab.</p>
            {['shorter','constant','longer'].map(choice => (
              <button type="button" key={choice} className="btn btn-primary" onClick={() => setPrediction(choice)}>
                {choice === 'constant' ? 'Same time' : choice === 'shorter' ? 'Less time' : 'More time'}
              </button>
            ))}
          </section>
        ) : phase === 'notes' && (
          <NotesView experiment={experiment} content={content} onStart={() => setPhase('experiment')} />
        )}

        {phase === 'experiment' && (
          <div className="experiment-phase">
            <div className="experiment-stage">
              {SimComponent ? (
                <SimComponent lab={lab} />
              ) : (
                <div className="sim-placeholder">
                  <h2>Simulation coming soon</h2>
                  <p className="text-muted">This experiment doesn’t have an interactive simulation yet.</p>
                </div>
              )}
            </div>
            <div className="experiment-sidebar">
              <StepsPanel experiment={experiment} progress={progress} onFinish={() => setPhase('questions')} />
              {guest ? (
                <p className="guide-check">Guest practice · Your quiz is checked here. <Link to="/login">Sign in</Link> before a new lab to use account features.</p>
              ) : <TutorPanel tutor={tutor} />}
              {guided && <p className="guide-check">Save &amp; exit keeps recorded trials and your explanation in this tab only. Reopen this lab before closing the tab. Live controls reset.</p>}
            </div>
          </div>
        )}

        {phase === 'questions' && (
          <QuestionsView guest={guest} onComplete={() => forgetDraft(owner, labId)} experiment={experiment} content={content} onFinish={handleSubmit} saving={submitting} saveError={saveError} />
        )}
      </section>

      <footer className="lab-steps guide-footer">
        {guest && <strong>Guest</strong>}
        {phase === 'experiment' && guided && (
          <button className="btn btn-outline btn-sm" type="button" onClick={leaveWithDraft}>Save &amp; exit</button>
        )}
        {phase === 'experiment' && saveError ? <span role="alert">{saveError}</span> : phase === 'experiment' ? (
          <span className="lab-steps-hint">{progress.completed}/{progress.total} steps complete</span>
        ) : (
          <span className="lab-steps-hint">{PHASES.find((p) => p.id === phase)?.label} phase</span>
        )}
      </footer>
    </div>
  )
}
