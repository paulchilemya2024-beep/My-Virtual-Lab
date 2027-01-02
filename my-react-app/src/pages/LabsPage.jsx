import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { selectLabs, paths, levelFor } from '../guide/paths.js'
import { readDraft } from '../guide/drafts.js'
import { useAuth } from '../context/AuthContext.jsx'
import { experimentsApi } from '../api/index.js'

const subjects = ['All', 'Chemistry', 'Physics', 'Biology', 'Mathematics']
const SUBJECT_EMOJI = { chemistry: '🧪', physics: '⚡', biology: '🧬', mathematics: '📐' }

const capitalize = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s)

export default function LabsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { user, isAuthenticated, loading: checkingAccount } = useAuth()
  const filter = subjects.find(s => s.toLowerCase() === searchParams.get('subject')?.toLowerCase()) || 'All'
  const query = searchParams.get('q') || ''
  const level = searchParams.get('level') || ''
  const path = paths[filter.toLowerCase()]
  function update(key, value) {
    const params = new URLSearchParams(searchParams)
    if (value) params.set(key, value)
    else params.delete(key)
    setSearchParams(params, { replace: true })
  }

  const [labs, setLabs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await experimentsApi.list()
        if (!cancelled) setLabs(data)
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
  }, [])

  const visible = selectLabs(labs, filter, query, level)

  return (
    <div className="page labs-page container">
      <div className="page-header" data-reveal>
        <div>
          <p className="eyebrow">All labs</p>
          <h1 className="page-title-accent">Choose a science experiment</h1>
          <p className="text-muted">{isAuthenticated ? 'Choose a subject to follow its learning path.' : 'Try any lab without an account. Sign in before you start to save scores to your dashboard.'}</p>
        </div>
      </div>

      <div className="subject-filters" data-reveal data-reveal-delay="100">
        {subjects.map((subjectName) => (
          <button
            key={subjectName}
            type="button"
            className={`pill ${filter === subjectName ? 'pill-active' : ''}`}
            aria-pressed={filter === subjectName}
            onClick={() => update('subject', subjectName === 'All' ? '' : subjectName)}
          >
            {subjectName}
          </button>
        ))}
      </div>

      <div className="guide-search">
        <label>Search experiments
          <input type="search" placeholder="Try motion, cells or algebra" value={query}
            onChange={e => update('q', e.target.value)} />
        </label>
        <label>Difficulty
          <select value={level} onChange={e => update('level', e.target.value)}>
            <option value="">All levels</option>
            {['Beginner', 'Intermediate', 'Advanced'].map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      {!loading && !error && <p role="status" className="guide-count">
        {path ? filter + ' learning path · ' : ''}{visible.length} {visible.length === 1 ? 'lab' : 'labs'}
        {path && ' · Follow the numbers or choose your own starting point.'}
      </p>}

      {loading && <p className="text-muted">Loading labs…</p>}
      {error && <p className="form-error">{error}</p>}
      {!loading && !error && visible.length === 0 && (
        <button className="btn btn-outline" onClick={() => setSearchParams({})}>No matches. Clear all filters</button>
      )}

      <div className="labs-grid">
        {visible.map((lab) => (
          <article
            key={lab.id}
            className="lab-card card"
          >
            <div>
              <p className={`tag subj-${lab.subject}`}>{capitalize(lab.subject)}{path && path.includes(lab.id) && ` · Step ${path.indexOf(lab.id) + 1} of ${path.length}`}</p>
              <h3>
                <span className="lab-card-icon" aria-hidden="true">{lab.icon || SUBJECT_EMOJI[lab.subject] || '🔬'}</span>
                {lab.title}
              </h3>
              <p className="text-muted text-sm">{lab.description}</p>
            </div>
            <div className="lab-footer">
              <span>{lab.estimatedTime} min</span>
              <span>{levelFor(lab.difficulty)}</span>
            </div>
            <Link to={`/labs/${lab.id}`} state={{ catalog: `/labs?${searchParams}` }} className="btn btn-outline btn-sm">
              {!checkingAccount && readDraft(user?.id, lab.id) ? 'Resume notebook' : 'Open lab'}
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
