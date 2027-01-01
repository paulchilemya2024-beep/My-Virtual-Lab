import { comparisons, csv, displacement } from './model.js'
import './investigation.css'

export function Trace({ angle, elapsed, period }) {
  const duration = 2 * period
  const t = elapsed % duration
  const x = time => 44 + 410 * time / duration
  const y = time => 66 - 3 * displacement(angle, time, period)
  const path = Array.from({ length: 161 }, (_,i) => {
    const time = duration * i / 160
    return x(time) + ',' + y(time)
  }).join(' ')
  return (
    <figure className="swing-plot">
      <figcaption>Angle over two cycles · {displacement(angle, t, period).toFixed(1)}° now</figcaption>
      <svg viewBox="0 0 480 154" role="img" aria-label="Angle in degrees versus time in seconds. Each peak marks a return to the release point.">
        {[15,0,-15].map(a => <g key={a}>
          <text x="36" y={70-3*a} textAnchor="end">{a}°</text>
          <path d={'M44 '+(66-3*a)+'h410'} stroke="#374865" />
        </g>)}
        {[0,period,duration].map(time => <g key={time}>
          <path d={'M'+x(time)+' 11v110'} stroke="#374865" strokeDasharray="3 3"/>
          <text x={x(time)} y="141" textAnchor="middle">{time.toFixed(2)} s</text>
        </g>)}
        <polyline points={path} stroke="#64e5d1" strokeWidth="2.5" fill="none"/>
        <circle cx={x(t)} cy={y(t)} r="5" fill="#ffc465"/>
      </svg>
      <small>Follow the gold dot. One peak to the next is one period.</small>
    </figure>
  )
}

export function Notebook({ book }) {
  const { rows, prediction, conclusion } = book
  const { base, massTrial, lengthTrial } = comparisons(rows)
  if (!base) return null
  return (
    <section className="swing-book">
      <h3>Trial notebook</h3>
      <p>Your prediction was {prediction === 'constant' ? 'an unchanged' : 'a ' + prediction} period with a heavier bob.</p>
      <div className="swing-scroll">
        <table>
          <caption>Simulated readings at the last complete cycle</caption>
          <thead><tr>{['Trial','Length (m)','Mass (kg)','°','g (m/s²)','Cycles','Time (s)','T (s)'].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r,i) => <tr key={i}>
            <th>{i+1}</th><td>{r.length}</td><td>{r.mass}</td><td>{r.angle}</td><td>{r.g}</td>
            <td>{r.osc}</td><td>{r.stop.toFixed(2)}</td><td>{r.period.toFixed(3)}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <a download="pendulum.csv" href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv(rows))}>Download measurements (CSV)</a>
      {massTrial && <p>{prediction === 'constant' ? 'Your prediction matches the trials.' : 'Revisit your prediction.'} At {base.mass} and {massTrial.mass} kg, both periods round to {base.period.toFixed(3)} s. More mass increases gravitational force and inertia together.</p>}
      {lengthTrial && <p>Length changed by a factor of {(lengthTrial.length/base.length).toFixed(2)}. The period changed by a factor of {(lengthTrial.period/base.period).toFixed(2)}. Compare this with √(L₂/L₁).</p>}
      {conclusion && <p><strong>Your explanation</strong> {conclusion}</p>}
    </section>
  )
}
