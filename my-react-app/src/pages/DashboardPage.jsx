import { DiscoveryBook } from '../lab/discovery/DiscoveryBook.jsx'
import { discoveries } from '../lab/discovery/topics.js'
import { BiologyBook } from '../lab/biology/BiologyBook.jsx'
import { topics } from '../lab/biology/model.js'
import { TrialTable } from '../lab/physics/TrialTable.jsx'
import { Notebook } from '../lab/pendulum/Notebook.jsx'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { progressApi } from '../api/index.js'

// Pretty display titles + subject tags for each experiment id, so recent-session
// rows don't just say "catalysis-peroxide" to a student.
const EXPERIMENT_META = {
  ...discoveries,
  'microscope': {"title":"Virtual Microscope","subject":"biology"},
  'cell-atlas': {"title":"3D Cell Explorer","subject":"biology"},
  'photosynthesis': {"title":"Photosynthesis & Light","subject":"biology"},
  'punnett': {"title":"Genetics & Punnett Squares","subject":"biology"},
  'division': {"title":"Mitosis & Meiosis","subject":"biology"},
  'ecosystem': {"title":"Ecosystem Dynamics","subject":"biology"},
  'newton': {"title":"Newton’s Laws Playground","subject":"physics"},
  'force-diagram': {"title":"Free-Body Diagram Builder","subject":"physics"},
  'resistor-network': {"title":"Series & Parallel Circuit Builder","subject":"physics"},
  'collisions': {"title":"Cart Collisions","subject":"physics"},
  'springs': {"title":"Springs & Hooke’s Law","subject":"physics"},
  titration: { title: 'Acid–Base Titration', subject: 'chemistry' },
  indicators: { title: 'Indicators & the pH Scale', subject: 'chemistry' },
  precipitation: { title: 'Precipitation Reactions', subject: 'chemistry' },
  'metal-acid': { title: 'Metals Meet Acids', subject: 'chemistry' },
  'catalysis-peroxide': { title: 'Peroxide Catalysis', subject: 'chemistry' },
  circuit: { title: 'Circuit Conductivity', subject: 'physics' },
  projectile: { title: 'Projectile Motion', subject: 'physics' },
  incline: { title: 'Incline & Friction', subject: 'physics' },
  pendulum: { title: 'Pendulum Lab', subject: 'physics' },
  osmosis: { title: 'Osmosis & Cells', subject: 'biology' },
  derivatives: { title: 'Derivatives', subject: 'mathematics' },
  'derivative-rules': { title: 'Derivative Rules', subject: 'mathematics' },
  riemann: { title: 'Riemann Sums', subject: 'mathematics' },
  limits: { title: 'Limits', subject: 'mathematics' },
}

const SUBJECT_ICON = { chemistry: '🧪', physics: '⚡', biology: '🧬', mathematics: '📐' }

const titleFor = (id) => EXPERIMENT_META[id]?.title || id
const subjectFor = (id) => EXPERIMENT_META[id]?.subject || 'science'

const timeAgo = (date) => {
  if (!date) return ''
  const mins = Math.round((Date.now() - new Date(date).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs} h ago`
  const days = Math.round(hrs / 24)
  if (days < 7) return `${days} d ago`
  return new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

// A small, hand-drawn SVG garland that frames the greeting in the dashboard
// hero. Lives inline so there's no extra network round-trip.
function HeroGarland() {
  return (
    <svg className="dash-garland" viewBox="0 0 320 220" aria-hidden="true">
      <defs>
        <radialGradient id="dgSun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5c87a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f5c87a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="235" cy="70" r="70" fill="url(#dgSun)" />
      {/* leafy stem */}
      <path d="M40 200 Q 120 140 180 160 T 300 90" stroke="#5a7a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* leaves along the stem */}
      {[
        [90, 175, -15], [135, 160, 20], [175, 165, -10], [215, 145, 30], [250, 120, -20], [285, 100, 25],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse cx="0" cy="0" rx="14" ry="6" fill="#7aa34a" />
          <ellipse cx="0" cy="0" rx="14" ry="6" fill="none" stroke="#3f5a26" strokeWidth="0.8" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#3f5a26" strokeWidth="0.6" />
          <animateTransform attributeName="transform" type="rotate"
            values={`${r};${r + 4};${r}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" additive="sum" />
        </g>
      ))}
      {/* amber berries */}
      {[[110, 190], [155, 150], [200, 158], [245, 135]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#c88a3a" stroke="#8a5a1a" strokeWidth="0.6">
          <animate attributeName="r" values="4;5;4" dur={`${2.5 + i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* tiny flask sketch in the corner */}
      <g transform="translate(60 60)">
        <path d="M-8 -14 L-8 -4 L-14 10 Q-14 18 -6 18 L6 18 Q14 18 14 10 L8 -4 L8 -14 Z"
          fill="#fdf6e3" stroke="#3f5a26" strokeWidth="1.4" />
        <line x1="-10" y1="-14" x2="10" y2="-14" stroke="#3f5a26" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M-12 10 Q0 6 12 10 L12 16 Q0 20 -12 16 Z" fill="#c88a3a" opacity="0.75" />
        <circle cx="-3" cy="12" r="1.5" fill="#fdf6e3">
          <animate attributeName="cy" values="14;6;14" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="3" cy="13" r="1.2" fill="#fdf6e3">
          <animate attributeName="cy" values="14;5;14" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  )
}

// Circular XP progress ring drawn with two SVG circles. The ring sits in a
// crafted cream disc; the sage track and amber fill match the rest of the app.
function XpRing({ pct, label, sub }) {
  const safe = Math.max(0, Math.min(100, Math.round(pct || 0)))
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="xp-ring-wrap">
      <svg viewBox="0 0 140 140" className="xp-ring">
        <circle cx="70" cy="70" r={r} fill="#fdf6e3" stroke="#e4d9b8" strokeWidth="2" />
        <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(90, 122, 58, 0.22)" strokeWidth="10" />
        <circle cx="70" cy="70" r={r} fill="none"
          stroke="#c88a3a" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (c * safe) / 100}
          transform="rotate(-90 70 70)" />
      </svg>
      <div className="xp-ring-inner">
        <strong>{label}</strong>
        <span>{sub}</span>
      </div>
    </div>
  )
}

// A single stat card with a subject-colored pictorial badge on the left.
function StatTile({ icon, label, value, accent }) {
  return (
    <div className={`stat-tile accent-${accent}`}>
      <div className="stat-tile-badge" aria-hidden="true">{icon}</div>
      <div className="stat-tile-body">
        <p className="stat-tile-label">{label}</p>
        <strong className="stat-tile-num">{value}</strong>
      </div>
    </div>
  )
}

const SUBJECT_LINKS = [
  { subject: 'Chemistry', slug: 'chemistry', emoji: '🧪', tagline: 'Fizz, flames, careful drops' },
  { subject: 'Physics', slug: 'physics', emoji: '⚡', tagline: 'Circuits, motion, swinging arcs' },
  { subject: 'Biology', slug: 'biology', emoji: '🧬', tagline: 'Cells that drink or shrivel' },
  { subject: 'Mathematics', slug: 'mathematics', emoji: '📐', tagline: 'Slopes, sums and limits' },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    progressApi
      .me()
      .then((res) => !cancelled && setData(res))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <div className="page container">Loading dashboard…</div>
  if (error) return <div className="page container"><p className="form-error">{error}</p></div>

  const { progress, recentSessions } = data
  const accuracy = recentSessions.length
    ? Math.round(recentSessions.reduce((sum, s) => sum + (s.score || 0), 0) / recentSessions.length)
    : 0
  const firstName = user?.name?.split(' ')[0] || 'friend'

  return (
    <div className="page dashboard-page container">
      {/* ---- Hero ---- */}
      <section className="dash-hero">
        <div className="dash-hero-copy">
          <p className="eyebrow">Welcome back</p>
          <h1 className="page-title-accent dash-hello">
            Hi, <em>{firstName}</em>
          </h1>
          <p className="dash-hero-sub">
            You're a <strong className="dash-rank">{progress.rank}</strong> — keep
            going and your next badge is only a lab or two away.
          </p>
          <div className="dash-hero-cta">
            <Link to="/labs" className="btn btn-primary btn-sm">Pick a lab →</Link>
            <Link to="/results" className="btn btn-ghost btn-sm">Past results</Link>
          </div>
        </div>
        <HeroGarland />
      </section>

      {/* ---- XP ring + stats ---- */}
      <section className="dash-progress">
        <div className="card xp-card">
          <div className="xp-card-head">
            <p className="eyebrow">Progress</p>
            <h3 className="xp-card-title">Rank &amp; XP</h3>
          </div>
          <XpRing
            pct={progress.percentToNext ?? (progress.next ? 0 : 100)}
            label={progress.totalXP.toLocaleString()}
            sub="XP"
          />
          <p className="xp-card-meta">
            {progress.next
              ? <>Rank <strong>{progress.rank}</strong> · {progress.percentToNext}% to <strong>{progress.next}</strong></>
              : <>Max rank: <strong>{progress.rank}</strong> 🎉</>}
          </p>
        </div>

        <div className="stat-grid">
          <StatTile icon="⚗️" label="Experiments completed" value={progress.experimentsCompleted} accent="chemistry" />
          <StatTile icon="🎯" label="Avg. recent score" value={`${accuracy}%`} accent="physics" />
          <StatTile icon="🏅" label="Badges earned" value={progress.badges.length} accent="mathematics" />
          <StatTile icon="🔥" label="Sessions logged" value={recentSessions.length} accent="biology" />
        </div>
      </section>

      {/* ---- Recent sessions + badges ---- */}
      <section className="dash-cols">
        <article className="card dash-sessions">
          <div className="section-header">
            <div>
              <p className="eyebrow">History</p>
              <h3 className="section-title-strong">Recent lab sessions</h3>
            </div>
            <Link to="/labs" className="section-link">Browse labs →</Link>
          </div>

          {recentSessions.length === 0 && (
            <div className="dash-empty">
              <span className="dash-empty-glyph" aria-hidden="true">🌱</span>
              <p>No sessions yet. Plant your first one.</p>
              <Link to="/labs" className="btn btn-primary btn-sm">Start a lab</Link>
            </div>
          )}

          <ul className="session-list-fresh">
            {recentSessions.map((s) => {
              const subj = subjectFor(s.experimentId)
              const high = (s.score || 0) >= 80
              return (
                <li className="session-row" key={s._id}>
                  <Link to={`/labs/${s.experimentId}`} className="session-row-main">
                    <span className={`session-dot subj-${subj}`} aria-hidden="true">
                      {SUBJECT_ICON[subj] || '🔬'}
                    </span>
                    <span className="session-row-body">
                      <strong className="session-row-title">{titleFor(s.experimentId)}</strong>
                      <span className="session-row-meta">
                        <span className={`chip-subject subj-${subj}`}>{subj}</span>
                        <span className="session-row-time">{timeAgo(s.completedAt || s.createdAt)}</span>
                      </span>
                    </span>
                  </Link>
                  <div className="session-row-score">
                    <span className={`score-bubble ${high ? 'score-high' : 'score-mid'}`}>
                      {s.score ?? 0}%
                    </span>
                    {s.quiz?.total > 0 && <small>Quiz {s.quiz.correct}/{s.quiz.total}</small>}
                    <span className="xp-pop">+{s.xpEarned || 0} XP</span>
                  </div>
                </li>
              )
            })}
          </ul>
          {recentSessions.filter(s => s.investigation?.rows?.length).map(s => (
            <details className="swing-review" key={s._id}>
              <summary>{titleFor(s.experimentId)} · {new Date(s.completedAt).toLocaleString()}</summary>
              {discoveries[s.experimentId] ? <DiscoveryBook id={s.experimentId} book={s.investigation} /> :
                topics[s.experimentId] ? <BiologyBook id={s.experimentId} book={s.investigation} /> :
                <TrialTable id={s.experimentId} book={s.investigation} />}
            </details>
          ))}
          {recentSessions.filter(s => s.notebook?.rows?.length).map(s => (
            <details className="swing-review" key={s._id}>
              <summary>Pendulum notebook · {new Date(s.completedAt).toLocaleString()}</summary>
              <Notebook book={s.notebook} />
            </details>
          ))}
        </article>

        <article className="card dash-badges">
          <div className="section-header">
            <div>
              <p className="eyebrow">Shelf</p>
              <h3 className="section-title-strong">Your badges</h3>
            </div>
          </div>

          {progress.badges.length === 0 ? (
            <div className="dash-empty">
              <span className="dash-empty-glyph" aria-hidden="true">🏷️</span>
              <p>Finish a lab to pin your first badge here.</p>
            </div>
          ) : (
            <ul className="badge-shelf">
              {progress.badges.map((b, i) => (
                <li key={b + i} className="badge-chip">
                  <span className="badge-chip-seal" aria-hidden="true">🏅</span>
                  <span className="badge-chip-label">{b}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="badge-hint">
            <p className="eyebrow">Next up</p>
            <p>
              Score <strong>80%+</strong> on any lab to earn the <em>Sharp Eye</em> badge.
            </p>
          </div>
        </article>
      </section>

      {/* ---- Subject quick-start ---- */}
      <section className="dash-subjects">
        <div className="section-header">
          <div>
            <p className="eyebrow">Jump back in</p>
            <h3 className="section-title-strong">Explore by subject</h3>
          </div>
        </div>
        <div className="subject-grid">
          {SUBJECT_LINKS.map((s) => (
            <Link key={s.slug} to={`/labs?subject=${s.subject}`} className={`subject-tile subj-${s.slug}`}>
              <span className="subject-tile-icon" aria-hidden="true">{s.emoji}</span>
              <div className="subject-tile-body">
                <strong>{s.subject}</strong>
                <p>{s.tagline}</p>
              </div>
              <span className="subject-tile-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
