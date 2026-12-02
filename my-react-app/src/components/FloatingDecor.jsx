// Large hand-drawn botanical + science illustrations that live behind every
// page, each with its own gentle CSS animation. Inspired by the warm, crafted
// feel of the Anthropic Fable release animations -- organic shapes that sway
// slowly in the margins so the app feels alive without being busy in the
// middle where the content lives.
export default function FloatingDecor() {
  const stroke = '#5a7a3a'
  const warm = '#c88a3a'
  const petal = '#b3732e'
  return (
    <div className="floating-decor" aria-hidden="true">
      {/* Top-left: tulip on a stem -- gentle left/right sway */}
      <svg className="decor decor-tulip" viewBox="0 0 120 180" width="130" height="190">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 40 Q35 50 40 95 Q50 115 60 115 Q70 115 80 95 Q85 50 60 40 Z" fill={petal} fillOpacity="0.55" />
          <path d="M60 40 Q50 65 55 95" />
          <path d="M60 40 Q70 65 65 95" />
          <path d="M60 115 L60 175" />
          <path d="M60 140 Q45 138 32 148 Q38 155 48 152" fill={stroke} fillOpacity="0.3" />
          <path d="M60 155 Q78 153 90 165 Q82 172 70 168" fill={stroke} fillOpacity="0.3" />
        </g>
      </svg>

      {/* Top-right: bubbling chemistry flask */}
      <svg className="decor decor-flask" viewBox="0 0 140 170" width="140" height="170">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M55 15 L55 55 L22 135 Q22 150 40 150 L100 150 Q118 150 118 135 L85 55 L85 15 Z" fill="#a6b985" fillOpacity="0.25" />
          <line x1="50" y1="15" x2="90" y2="15" strokeWidth="3" />
          <path d="M22 135 L118 135" />
          <circle cx="50" cy="118" r="4" fill={stroke} fillOpacity="0.5">
            <animate attributeName="cy" from="130" to="70" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.7;0" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="70" cy="110" r="3" fill={stroke} fillOpacity="0.5">
            <animate attributeName="cy" from="130" to="60" dur="5s" begin="1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.7;0" dur="5s" begin="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="88" cy="115" r="3.5" fill={stroke} fillOpacity="0.5">
            <animate attributeName="cy" from="130" to="65" dur="4.5s" begin="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.7;0" dur="4.5s" begin="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      {/* Middle-left: fern frond */}
      <svg className="decor decor-fern" viewBox="0 0 120 220" width="120" height="220">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 210 Q55 150 60 90 Q65 40 55 15" />
          {Array.from({ length: 9 }).map((_, i) => {
            const y = 30 + i * 20
            const len = 42 - i * 3
            return (
              <g key={i}>
                <path d={`M60 ${y} Q${60 - len / 2} ${y - 8} ${60 - len} ${y - 4}`} fill={stroke} fillOpacity="0.2" />
                <path d={`M60 ${y + 8} Q${60 + len / 2} ${y} ${60 + len} ${y + 4}`} fill={stroke} fillOpacity="0.2" />
              </g>
            )
          })}
        </g>
      </svg>

      {/* Middle-right: atom with orbiting electrons */}
      <svg className="decor decor-atom" viewBox="0 0 160 160" width="150" height="150">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <circle cx="80" cy="80" r="8" fill={warm} fillOpacity="0.7" stroke={stroke} />
          <g className="decor-atom-orbits">
            <ellipse cx="80" cy="80" rx="55" ry="22" />
            <ellipse cx="80" cy="80" rx="55" ry="22" transform="rotate(60 80 80)" />
            <ellipse cx="80" cy="80" rx="55" ry="22" transform="rotate(120 80 80)" />
          </g>
        </g>
      </svg>

      {/* Bottom-left: molecule (triangle of bonded atoms) */}
      <svg className="decor decor-molecule" viewBox="0 0 160 160" width="140" height="140">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <line x1="40" y1="110" x2="110" y2="110" />
          <line x1="110" y1="110" x2="75" y2="45" />
          <line x1="75" y1="45" x2="40" y2="110" />
          <circle cx="40" cy="110" r="14" fill={petal} fillOpacity="0.65" />
          <circle cx="110" cy="110" r="14" fill={stroke} fillOpacity="0.45" />
          <circle cx="75" cy="45" r="14" fill={warm} fillOpacity="0.65" />
        </g>
      </svg>

      {/* Bottom-right: a cluster of leaves */}
      <svg className="decor decor-leaves" viewBox="0 0 160 160" width="150" height="150">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M80 130 Q50 110 55 70 Q70 60 90 90 Q95 115 80 130 Z" fill={stroke} fillOpacity="0.28" />
          <path d="M55 70 Q78 100 80 130" />
          <path d="M80 130 Q118 115 120 75 Q105 60 85 90 Q78 115 80 130 Z" fill={stroke} fillOpacity="0.22" />
          <path d="M120 75 Q95 100 80 130" />
          <path d="M80 130 L80 155" strokeWidth="2.5" />
        </g>
      </svg>

      {/* Mid-upper-left: a small pine tree */}
      <svg className="decor decor-pine" viewBox="0 0 120 180" width="110" height="165">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 15 L35 55 L48 55 L25 95 L45 95 L15 140 L105 140 L75 95 L95 95 L72 55 L85 55 Z" fill={stroke} fillOpacity="0.32" />
          <path d="M55 140 L55 170 L65 170 L65 140" fill={petal} fillOpacity="0.6" stroke={petal} />
        </g>
      </svg>

      {/* Mid-upper-right: palm frond arching over */}
      <svg className="decor decor-palm" viewBox="0 0 160 200" width="150" height="190">
        <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M80 190 Q85 140 95 85 Q110 45 140 25" strokeWidth="2.5" />
          {[
            [95, 85, 55, 60],
            [100, 100, 60, 75],
            [105, 120, 65, 100],
            [110, 70, 150, 50],
            [115, 90, 155, 75],
            [120, 110, 158, 100],
          ].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${y1 - 20} ${x2} ${y2}`} fill={stroke} fillOpacity="0.2" />
          ))}
        </g>
      </svg>
    </div>
  )
}
