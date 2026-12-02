// Lab-page-specific side decorations. Different from the global FloatingDecor
// because these are tuned per-subject: chemistry labs get bubbling flasks and
// drifting molecules, physics labs get orbiting atoms and springs, biology
// gets a cell and a leaf cluster, math gets a sine wave and symbols. Sits in
// the empty left and right margins of the lab page (where the notes column
// used to live at 780px) and animates independently of the global decor so
// no two things on screen ever move in lock-step.
//
// Only renders on wide viewports (>= 1200px) -- on phones/tablets the content
// column occupies the whole width and there are no margins to decorate.

const stroke = '#5a7a3a'
const warm = '#c88a3a'
const rose = '#d26b7a'
const sage = '#7a9550'

const SUBJECT_SCENES = {
  chemistry: {
    left: [
      { kind: 'flask-bubbles',  top: '12%' },
      { kind: 'pink-flask',     top: '48%' },
      { kind: 'spiral-molecule', top: '80%' },
    ],
    right: [
      { kind: 'test-tube',      top: '10%' },
      { kind: 'drop-chain',     top: '42%' },
      { kind: 'molecule-ring',  top: '78%' },
    ],
  },
  physics: {
    left: [
      { kind: 'atom-wide',      top: '14%' },
      { kind: 'spring',         top: '48%' },
      { kind: 'arrow-cluster',  top: '80%' },
    ],
    right: [
      { kind: 'pendulum-mini',  top: '12%' },
      { kind: 'wave',           top: '45%' },
      { kind: 'projectile-arc', top: '78%' },
    ],
  },
  biology: {
    left: [
      { kind: 'cell',           top: '12%' },
      { kind: 'leaves-trio',    top: '46%' },
      { kind: 'dna-mini',       top: '80%' },
    ],
    right: [
      { kind: 'water-drop-trio', top: '12%' },
      { kind: 'fern-tall',      top: '45%' },
      { kind: 'flower-bud',     top: '80%' },
    ],
  },
  mathematics: {
    left: [
      { kind: 'sine-wave',      top: '14%' },
      { kind: 'integral-big',   top: '48%' },
      { kind: 'parabola',       top: '80%' },
    ],
    right: [
      { kind: 'pi-symbol',      top: '14%' },
      { kind: 'triangle-ratio', top: '46%' },
      { kind: 'sigma-sum',      top: '80%' },
    ],
  },
}

function Shape({ kind }) {
  switch (kind) {
    case 'flask-bubbles':
      return (
        <svg viewBox="0 0 120 160" width="100" height="135">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M48 15 L48 50 L28 125 Q28 140 48 140 L72 140 Q92 140 92 125 L72 50 L72 15 Z" fill="#b8e8c8" fillOpacity="0.4" />
            <line x1="44" y1="15" x2="76" y2="15" strokeWidth="3" />
            <circle cx="52" cy="110" r="3" fill={stroke} fillOpacity="0.5">
              <animate attributeName="cy" from="130" to="60" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.8;0" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="66" cy="100" r="2.5" fill={stroke} fillOpacity="0.5">
              <animate attributeName="cy" from="130" to="50" dur="4.5s" begin="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.8;0" dur="4.5s" begin="1.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="58" cy="115" r="2" fill={stroke} fillOpacity="0.5">
              <animate attributeName="cy" from="130" to="55" dur="4s" begin="2.3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.8;0" dur="4s" begin="2.3s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      )
    case 'pink-flask':
      return (
        <svg viewBox="0 0 120 150" width="95" height="120">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M48 15 L48 50 L28 125 Q28 140 48 140 L72 140 Q92 140 92 125 L72 50 L72 15 Z" fill={rose} fillOpacity="0.4" />
            <line x1="44" y1="15" x2="76" y2="15" strokeWidth="3" />
            <path d="M32 90 Q60 95 88 92" stroke={rose} strokeWidth="1.5" strokeOpacity="0.6" />
          </g>
        </svg>
      )
    case 'spiral-molecule':
      return (
        <svg viewBox="0 0 120 120" width="95" height="95">
          <g fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round">
            <path d="M60 10 Q90 40 60 60 Q30 80 60 110" />
            <circle cx="60" cy="10" r="6" fill={warm} />
            <circle cx="78" cy="38" r="5" fill={stroke} fillOpacity="0.5" />
            <circle cx="42" cy="68" r="5" fill={stroke} fillOpacity="0.5" />
            <circle cx="60" cy="110" r="6" fill={rose} />
          </g>
        </svg>
      )
    case 'test-tube':
      return (
        <svg viewBox="0 0 80 160" width="70" height="140">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M25 10 L25 130 Q25 150 40 150 Q55 150 55 130 L55 10" fill="#b8d4e8" fillOpacity="0.4" />
            <line x1="22" y1="10" x2="58" y2="10" strokeWidth="3" />
            <line x1="25" y1="40" x2="35" y2="40" />
            <line x1="25" y1="60" x2="35" y2="60" />
            <line x1="25" y1="80" x2="35" y2="80" />
            <line x1="25" y1="100" x2="35" y2="100" />
          </g>
        </svg>
      )
    case 'drop-chain':
      return (
        <svg viewBox="0 0 80 160" width="60" height="120">
          <g fill={stroke} fillOpacity="0.5" stroke={stroke} strokeWidth="1.5">
            <path d="M40 15 Q25 30 25 40 Q25 50 40 50 Q55 50 55 40 Q55 30 40 15 Z">
              <animateTransform attributeName="transform" type="translate" from="0 0" to="0 20" dur="3s" repeatCount="indefinite" />
            </path>
            <path d="M40 70 Q25 85 25 95 Q25 105 40 105 Q55 105 55 95 Q55 85 40 70 Z">
              <animateTransform attributeName="transform" type="translate" from="0 0" to="0 20" dur="3s" begin="1s" repeatCount="indefinite" />
            </path>
            <path d="M40 125 Q25 140 25 150 Q25 160 40 160 Q55 160 55 150 Q55 140 40 125 Z">
              <animateTransform attributeName="transform" type="translate" from="0 0" to="0 20" dur="3s" begin="2s" repeatCount="indefinite" />
            </path>
          </g>
        </svg>
      )
    case 'molecule-ring':
      return (
        <svg viewBox="0 0 140 140" width="110" height="110">
          <g fill="none" stroke={stroke} strokeWidth="1.8">
            {[0, 60, 120, 180, 240, 300].map((deg, i) => {
              const a = (deg * Math.PI) / 180
              const x = 70 + Math.cos(a) * 42
              const y = 70 + Math.sin(a) * 42
              const nextA = (((deg + 60) % 360) * Math.PI) / 180
              const nx = 70 + Math.cos(nextA) * 42
              const ny = 70 + Math.sin(nextA) * 42
              return (
                <g key={i}>
                  <line x1={x} y1={y} x2={nx} y2={ny} />
                  <circle cx={x} cy={y} r="8" fill={i % 2 === 0 ? warm : sage} fillOpacity="0.7" />
                </g>
              )
            })}
          </g>
        </svg>
      )
    case 'atom-wide':
      return (
        <svg viewBox="0 0 160 120" width="130" height="100">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
            <circle cx="80" cy="60" r="8" fill={warm} />
            <g style={{ transformOrigin: '80px 60px', animation: 'spin 16s linear infinite' }}>
              <ellipse cx="80" cy="60" rx="65" ry="22" />
              <ellipse cx="80" cy="60" rx="65" ry="22" transform="rotate(60 80 60)" />
              <ellipse cx="80" cy="60" rx="65" ry="22" transform="rotate(120 80 60)" />
            </g>
          </g>
        </svg>
      )
    case 'spring':
      return (
        <svg viewBox="0 0 80 160" width="70" height="140">
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
            <line x1="40" y1="10" x2="40" y2="20" />
            <path d="M40 20 L20 30 L60 45 L20 60 L60 75 L20 90 L60 105 L20 120 L60 135 L40 145 L40 155" />
            <circle cx="40" cy="155" r="10" fill={warm} fillOpacity="0.7">
              <animate attributeName="cy" values="155;145;155" dur="2.4s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      )
    case 'arrow-cluster':
      return (
        <svg viewBox="0 0 140 120" width="110" height="95">
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="20" y1="90" x2="100" y2="40" />
            <path d="M100 40 L94 46 M100 40 L95 34" />
            <line x1="20" y1="90" x2="110" y2="85" />
            <path d="M110 85 L104 90 M110 85 L104 80" />
            <line x1="20" y1="90" x2="60" y2="10" />
            <path d="M60 10 L54 16 M60 10 L66 15" />
          </g>
        </svg>
      )
    case 'pendulum-mini':
      return (
        <svg viewBox="0 0 160 160" width="120" height="120">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
            <line x1="20" y1="15" x2="140" y2="15" strokeWidth="3" />
            <g style={{ transformOrigin: '80px 15px' }}>
              <animateTransform attributeName="transform" type="rotate" values="-20;20;-20" dur="3s" repeatCount="indefinite" />
              <line x1="80" y1="15" x2="80" y2="110" />
              <circle cx="80" cy="120" r="14" fill={warm} fillOpacity="0.75" />
            </g>
          </g>
        </svg>
      )
    case 'wave':
      return (
        <svg viewBox="0 0 160 80" width="140" height="70">
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
            <path d="M5 40 Q25 10 45 40 Q65 70 85 40 Q105 10 125 40 Q145 70 155 40">
              <animate attributeName="d" values="M5 40 Q25 10 45 40 Q65 70 85 40 Q105 10 125 40 Q145 70 155 40;M5 40 Q25 70 45 40 Q65 10 85 40 Q105 70 125 40 Q145 10 155 40;M5 40 Q25 10 45 40 Q65 70 85 40 Q105 10 125 40 Q145 70 155 40" dur="4s" repeatCount="indefinite" />
            </path>
          </g>
        </svg>
      )
    case 'projectile-arc':
      return (
        <svg viewBox="0 0 160 120" width="130" height="100">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4">
            <path d="M10 100 Q80 10 150 100" />
          </g>
          <circle cx="10" cy="100" r="6" fill={warm}>
            <animateMotion dur="3s" repeatCount="indefinite" path="M0 0 Q70 -90 140 0" />
          </circle>
        </svg>
      )
    case 'cell':
      return (
        <svg viewBox="0 0 160 160" width="130" height="130">
          <g>
            <circle cx="80" cy="80" r="60" fill="#e89ca6" fillOpacity="0.5" stroke={stroke} strokeWidth="2" />
            <circle cx="80" cy="80" r="18" fill="#8a3f4f" />
            <ellipse cx="55" cy="65" rx="7" ry="4" fill={warm} fillOpacity="0.7" transform="rotate(30 55 65)" />
            <ellipse cx="105" cy="98" rx="7" ry="4" fill={warm} fillOpacity="0.7" transform="rotate(-20 105 98)" />
            <circle cx="60" cy="100" r="3" fill={stroke} />
            <circle cx="108" cy="55" r="3" fill={stroke} />
            <animate attributeName="opacity" values="0.95;1;0.95" dur="4s" repeatCount="indefinite" />
          </g>
        </svg>
      )
    case 'leaves-trio':
      return (
        <svg viewBox="0 0 140 140" width="110" height="110">
          <g fill={sage} fillOpacity="0.4" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 100 Q40 80 50 40 Q65 30 85 60 Q90 85 70 100 Z" />
            <path d="M70 100 Q100 80 90 40 Q75 30 55 60 Q50 85 70 100 Z" />
            <path d="M70 100 L70 130" strokeWidth="2" />
          </g>
        </svg>
      )
    case 'dna-mini':
      return (
        <svg viewBox="0 0 80 160" width="70" height="140">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
            <path d="M30 10 Q50 30 30 50 Q10 70 30 90 Q50 110 30 130 Q10 150 30 160" />
            <path d="M50 10 Q30 30 50 50 Q70 70 50 90 Q30 110 50 130 Q70 150 50 160" />
            <line x1="32" y1="25" x2="48" y2="25" />
            <line x1="32" y1="55" x2="48" y2="55" />
            <line x1="32" y1="85" x2="48" y2="85" />
            <line x1="32" y1="115" x2="48" y2="115" />
          </g>
        </svg>
      )
    case 'water-drop-trio':
      return (
        <svg viewBox="0 0 120 140" width="100" height="115">
          <g fill="#b8d4e8" fillOpacity="0.6" stroke={stroke} strokeWidth="1.6">
            <path d="M60 15 Q35 45 35 65 Q35 85 60 85 Q85 85 85 65 Q85 45 60 15 Z">
              <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3s" repeatCount="indefinite" />
            </path>
            <circle cx="30" cy="115" r="8">
              <animate attributeName="r" values="7;10;7" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="90" cy="115" r="6">
              <animate attributeName="r" values="5;8;5" dur="2.5s" begin="1s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      )
    case 'fern-tall':
      return (
        <svg viewBox="0 0 120 220" width="90" height="170">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
            <path d="M60 210 Q55 150 60 90 Q65 40 55 15" />
            {Array.from({ length: 9 }).map((_, i) => {
              const y = 30 + i * 20
              const len = 42 - i * 3
              return (
                <g key={i}>
                  <path d={`M60 ${y} Q${60 - len / 2} ${y - 8} ${60 - len} ${y - 4}`} fill={sage} fillOpacity="0.4" />
                  <path d={`M60 ${y + 8} Q${60 + len / 2} ${y} ${60 + len} ${y + 4}`} fill={sage} fillOpacity="0.4" />
                </g>
              )
            })}
          </g>
        </svg>
      )
    case 'flower-bud':
      return (
        <svg viewBox="0 0 120 160" width="100" height="130">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M60 40 Q35 50 40 95 Q50 115 60 115 Q70 115 80 95 Q85 50 60 40 Z" fill={rose} fillOpacity="0.55" />
            <path d="M60 115 L60 150" />
            <path d="M60 130 Q45 128 32 138 Q38 145 48 142" fill={sage} fillOpacity="0.5" />
          </g>
        </svg>
      )
    case 'sine-wave':
      return (
        <svg viewBox="0 0 160 100" width="140" height="85">
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
            <line x1="5" y1="50" x2="155" y2="50" strokeDasharray="3 4" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M5 50 Q25 10 45 50 T85 50 T125 50 T155 50" />
            <circle cx="5" cy="50" r="3.5" fill={warm}>
              <animateMotion dur="5s" repeatCount="indefinite" path="M0 0 Q20 -40 40 0 T80 0 T120 0 T150 0" />
            </circle>
          </g>
        </svg>
      )
    case 'integral-big':
      return (
        <svg viewBox="0 0 80 160" width="60" height="120">
          <text x="40" y="100" fontSize="110" fontFamily="Georgia, serif" fontStyle="italic" fill={warm} textAnchor="middle">∫</text>
          <line x1="20" y1="110" x2="60" y2="110" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <text x="40" y="135" fontSize="18" fontFamily="DM Mono, monospace" fill={stroke} textAnchor="middle">f(x) dx</text>
        </svg>
      )
    case 'parabola':
      return (
        <svg viewBox="0 0 140 120" width="110" height="95">
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
            <line x1="5" y1="100" x2="135" y2="100" strokeWidth="1" strokeOpacity="0.5" />
            <line x1="70" y1="10" x2="70" y2="110" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M20 95 Q40 10 70 10 Q100 10 120 95" />
            <circle cx="70" cy="10" r="4" fill={warm} />
          </g>
        </svg>
      )
    case 'pi-symbol':
      return (
        <svg viewBox="0 0 120 120" width="95" height="95">
          <text x="60" y="80" fontSize="78" fontFamily="Georgia, serif" fontStyle="italic" fill={stroke} textAnchor="middle">π</text>
          <text x="60" y="108" fontSize="14" fontFamily="DM Mono, monospace" fill={warm} textAnchor="middle">3.14159…</text>
        </svg>
      )
    case 'triangle-ratio':
      return (
        <svg viewBox="0 0 140 120" width="110" height="95">
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
            <path d="M20 100 L120 100 L120 25 Z" fill={sage} fillOpacity="0.2" />
            <text x="65" y="115" fontSize="13" fontFamily="DM Mono, monospace" fill={stroke} textAnchor="middle">b</text>
            <text x="128" y="65" fontSize="13" fontFamily="DM Mono, monospace" fill={stroke} textAnchor="middle">a</text>
            <text x="60" y="55" fontSize="13" fontFamily="DM Mono, monospace" fontStyle="italic" fill={warm} textAnchor="middle">c</text>
          </g>
        </svg>
      )
    case 'sigma-sum':
      return (
        <svg viewBox="0 0 120 120" width="95" height="95">
          <text x="60" y="80" fontSize="78" fontFamily="Georgia, serif" fill={stroke} textAnchor="middle">Σ</text>
          <text x="90" y="30" fontSize="16" fontFamily="DM Mono, monospace" fill={warm} textAnchor="middle">n</text>
          <text x="90" y="115" fontSize="14" fontFamily="DM Mono, monospace" fill={warm} textAnchor="middle">i=1</text>
        </svg>
      )
    default:
      return null
  }
}

export default function LabSideDecor({ subject }) {
  const scenes = SUBJECT_SCENES[subject] || SUBJECT_SCENES.chemistry
  return (
    <div className="lab-side-decor" aria-hidden="true">
      <div className="lab-side-decor-col lab-side-decor-left">
        {scenes.left.map((s, i) => (
          <div key={i} className={`lab-side-decor-item lab-side-decor-item-${i}`} style={{ top: s.top }}>
            <Shape kind={s.kind} />
          </div>
        ))}
      </div>
      <div className="lab-side-decor-col lab-side-decor-right">
        {scenes.right.map((s, i) => (
          <div key={i} className={`lab-side-decor-item lab-side-decor-item-${i}`} style={{ top: s.top }}>
            <Shape kind={s.kind} />
          </div>
        ))}
      </div>
    </div>
  )
}
