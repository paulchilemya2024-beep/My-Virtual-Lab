import { Link } from 'react-router-dom'

const subjects = [
  { name: 'Chemistry', emoji: '🧪', labs: 11, color: 'subj-chemistry' },
  { name: 'Physics', emoji: '⚡', labs: 9, color: 'subj-physics' },
  { name: 'Biology', emoji: '🧬', labs: 7, color: 'subj-biology' },
  { name: 'Mathematics', emoji: '📐', labs: 10, color: 'subj-mathematics' },
]

const features = [
  {
    title: 'Virtual hands-on experiments',
    description:
      'Simulated lab activities let students explore real reactions, circuits, motion and living cells without physical equipment.',
    icon: '🔬',
  },
  {
    title: 'Notes → Experiment → Questions',
    description:
      'Every lab starts with illustrated notes you can listen to, runs a real interactive simulation, then checks understanding with a short quiz.',
    icon: '📚',
  },
]

export default function HomePage() {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow hero-item">Virtual STEM Laboratory</span>
          <h1 className="hero-headline hero-item">
            Real science.<br />
            <em>Zero equipment.</em>
          </h1>
          <p className="hero-subtitle hero-item">
            Beautiful, hands-on experiments that feel as close to the real thing as
            your phone or laptop can get.
          </p>
          <div className="hero-cta hero-item">
            <Link to="/register" className="btn btn-primary btn-lg">
              Start your first experiment
            </Link>
            <Link to="/labs" className="btn btn-outline btn-lg">
              Browse labs
            </Link>
          </div>
          <div className="hero-stats hero-item">
            <div>
              <strong>{subjects.reduce((total, s) => total + s.labs, 0)}</strong>
              <p>Experiments</p>
            </div>
            <div>
              <strong>12</strong>
              <p>Countries</p>
            </div>
            <div>
              <strong>$0</strong>
              <p>Cost to use</p>
            </div>
          </div>
        </div>

        <div className="hero-visual hero-item">
          <div className="hero-beaker-wrap">
            <div className="hero-beaker-bg" />
            <div className="floating-tag tag-ph">
              <span>pH</span>
              <strong>6.8</strong>
            </div>
            <div className="floating-tag tag-xp">
              <span>+50 XP</span>
            </div>
            <div className="floating-tag tag-ai">
              <span className="dot-live" />
              Live simulation
            </div>
            <div className="beaker-mock" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header" data-reveal>
          <div>
            <h2>Explore subjects</h2>
            <p>Choose a learning path and launch a lab instantly.</p>
          </div>
        </div>
        <div className="subjects-grid">
          {subjects.map((subject, i) => (
            <Link
              key={subject.name}
              to={`/labs?subject=${subject.name}`}
              className="subject-card"
              data-reveal
              data-reveal-delay={i * 100}
            >
              <div className={`subject-icon ${subject.color}`}>{subject.emoji}</div>
              <h3>{subject.name}</h3>
              <p className="subject-count">{subject.labs} {subject.labs === 1 ? 'lab' : 'labs'} available</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section how-section">
        <div className="section-header" data-reveal>
          <div>
            <p className="eyebrow">How it works</p>
            <h2>Learn by doing with safe digital experiments.</h2>
          </div>
        </div>
        <div className="how-steps">
          {[
            { num: 1, title: 'Choose a lab', body: 'Select a science experiment and follow the instructions step-by-step.' },
            { num: 2, title: 'Run the simulation', body: 'Adjust controls, add reagents, and observe live feedback from the system.' },
            { num: 3, title: 'Review results', body: 'Collect scores, insights, and explanations to deepen understanding.' },
          ].map((step, i) => (
            <div key={step.num} className="how-step" data-reveal data-reveal-delay={i * 150}>
              <span className="how-step-num">{step.num}</span>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section features-grid">
        {features.map((feature, i) => (
          <div
            key={feature.title}
            className="feature-card"
            data-reveal
            data-reveal-delay={i * 120}
          >
            <div className="feature-icon">{feature.icon}</div>
            <div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="section cta-banner" data-reveal>
        <div>
          <h2>Ready to start your first experiment?</h2>
          <p>Bring your science classroom online with guided labs and instant feedback.</p>
        </div>
        <Link to="/register" className="btn btn-primary btn-lg">
          Create free account →
        </Link>
      </section>
    </div>
  )
}
