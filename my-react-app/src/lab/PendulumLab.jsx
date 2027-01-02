import { useEffect, useRef, useState } from 'react'

// Simple pendulum: period T = 2π·√(L/g), independent of mass and (for small
// swings) of amplitude. Energy trades between kinetic and potential as it swings.
// The student can switch gravity (Earth/Moon/Mars) and verify the period with a
// live stopwatch that counts real oscillations.

import { gravities as GRAVITIES, periodFor, sample, comparisons, displacement } from './pendulum/model.js'
import { Notebook, Trace } from './pendulum/Notebook.jsx'

export default function PendulumLab({ lab }) {
  const { experiment, setProgress, setSummary, prediction, tutor } = lab
  const totalSteps = experiment?.steps?.length || 4

  const [length, setLength] = useState(1.0) // m
  const [angle, setAngle] = useState(10) // degrees
  const [mass, setMass] = useState(1.0) // kg
  const [gravityId, setGravityId] = useState('earth')
  const [running, setRunning] = useState(true)
  const [measured, setMeasured] = useState(() => sample(0, 1))
  const [rows, setRows] = useState(() => lab.draft?.rows ?? [])
  const [conclusion, setConclusion] = useState(() => lab.draft?.conclusion ?? '')
  const { base, massTrial, lengthTrial } = comparisons(rows)
  const completed = !base ? 0 : !massTrial ? 1 : !lengthTrial ? 2 : conclusion.trim() ? 4 : 3

  const gravity = GRAVITIES.find((x) => x.id === gravityId).g
  const period = periodFor(length, gravity)

  const paramsRef = useRef({ L: length, theta0: (angle * Math.PI) / 180, g: gravity })
  const runningRef = useRef(true)
  const tRef = useRef(0)
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const massRef = useRef(mass) // latest mass for the canvas loop, without restarting it

  useEffect(() => {
    massRef.current = mass
  }, [mass])

  // Update physics params; reset the swing so motion stays coherent.
  useEffect(() => {
    paramsRef.current = { L: length, theta0: (angle * Math.PI) / 180, g: gravity }
    tRef.current = 0
    setMeasured(sample(0, 1))
  }, [length, angle, gravity, mass])

  useEffect(() => {
    runningRef.current = running
  }, [running])

  useEffect(() => {
    setProgress({ completed, total: totalSteps })
    setSummary({ notebook: { rows, prediction, conclusion } })
  }, [completed, totalSteps, setProgress, setSummary, rows, prediction, conclusion])

  function record() {
    if (measured.osc < 2 || rows.length >= 40) return
    const trial = { length, mass, g: gravity, angle, osc: measured.osc, stop: measured.stop, period: measured.stop / measured.osc }
    setRows([...rows, trial])
    tutor.notifyGoal('trial-' + rows.length,
      'Trial ' + (rows.length+1) + ': ' + length + ' m, ' + mass + ' kg, ' + angle + ' degrees, g=' + gravity + ', T=' + trial.period.toFixed(3) + ' s. Ask about controlled variables.')
  }

  function resetTimer() {
    tRef.current = 0
    setMeasured(sample(0, 1))
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    let raf = 0
    let dims = { w: 0, h: 0 }
    let lastSync = 0

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      dims = { w, h }
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    let last = performance.now()
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const { L, theta0, g } = paramsRef.current
      const cycle = periodFor(L, g)
      if (runningRef.current) tRef.current += dt
      const theta = displacement(theta0, tRef.current, cycle)
      if (now - lastSync > 50) {
        lastSync = now
        setMeasured(sample(tRef.current, cycle))
      }
      draw(theta, theta0)
      raf = requestAnimationFrame(frame)
    }

    function draw(theta, theta0) {
      const { w, h } = dims
      ctx.clearRect(0, 0, w, h)
      const bg = ctx.createLinearGradient(0, 0, 0, h)
      bg.addColorStop(0, '#0c162c'); bg.addColorStop(1, '#080f1e')
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)

      const pivotX = w * 0.42
      const pivotY = 40
      const pxPerM = Math.min((h - pivotY - 50) / 2.0, (w * 0.36) / 1.0)
      const Lpx = paramsRef.current.L * pxPerM
      const bobX = pivotX + Lpx * Math.sin(theta)
      const bobY = pivotY + Lpx * Math.cos(theta)

      // Pivot mount
      ctx.fillStyle = 'rgba(226,236,255,0.75)'
      ctx.fillRect(pivotX - 24, pivotY - 8, 48, 8)
      // Reference vertical
      ctx.strokeStyle = 'rgba(226,236,255,0.22)'
      ctx.setLineDash([3, 5])
      ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(pivotX, pivotY + Lpx + 20); ctx.stroke()
      ctx.setLineDash([])
      // Swing arc (motion trail)
      ctx.strokeStyle = 'rgba(255,204,68,0.28)'
      ctx.beginPath(); ctx.arc(pivotX, pivotY, Lpx, Math.PI / 2 - theta0, Math.PI / 2 + theta0); ctx.stroke()
      // String
      ctx.strokeStyle = 'rgba(226,236,255,0.75)'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(bobX, bobY); ctx.stroke()
      // Bob — warm glowing gold, radius grows a little with mass
      const r = 10 + Math.sqrt(massRef.current) * 8
      ctx.save()
      ctx.shadowColor = 'rgba(255,204,68,0.9)'
      ctx.shadowBlur = 18
      const grad = ctx.createRadialGradient(bobX - r * 0.3, bobY - r * 0.3, 2, bobX, bobY, r)
      grad.addColorStop(0, '#ffe9a8'); grad.addColorStop(1, '#ffcc44')
      ctx.fillStyle = grad
      ctx.beginPath(); ctx.arc(bobX, bobY, r, 0, Math.PI * 2); ctx.fill()
      ctx.restore()

      // Angle label
      ctx.fillStyle = 'rgba(226,236,255,0.7)'; ctx.font = '12px ui-monospace, monospace'
      ctx.fillText(`θ = ${(theta * 180 / Math.PI).toFixed(0)}°`, pivotX + 30, pivotY + 20)

      // ── Energy bars (KE vs PE) ── exact split from conservation of energy:
      // KE is full at the bottom (θ=0) and zero at the extremes (θ=±θ0).
      const cos0 = Math.cos(theta0)
      const keFrac = theta0 === 0 ? 0 : (Math.cos(theta) - cos0) / (1 - cos0)
      const ke = Math.max(0, Math.min(1, keFrac))
      const pe = 1 - ke
      const barX = w - 92
      const barW = 26
      const barH = h - 90
      const barY = 50
      ctx.fillStyle = 'rgba(226,236,255,0.65)'; ctx.font = 'bold 11px ui-monospace, monospace'
      ctx.fillText('Energy', barX - 4, 32)
      // KE bar
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(barX, barY, barW, barH)
      ctx.fillStyle = '#1f6feb'; ctx.fillRect(barX, barY + barH * (1 - ke), barW, barH * ke)
      ctx.fillStyle = 'rgba(226,236,255,0.65)'; ctx.fillText('KE', barX + 2, barY + barH + 16)
      // PE bar
      const barX2 = barX + barW + 14
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(barX2, barY, barW, barH)
      ctx.fillStyle = '#f0a500'; ctx.fillRect(barX2, barY + barH * (1 - pe), barW, barH * pe)
      ctx.fillStyle = 'rgba(226,236,255,0.65)'; ctx.fillText('PE', barX2 + 2, barY + barH + 16)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  const measuredPeriod = measured.osc > 0 ? measured.stop / measured.osc : 0

  return (
    <div className="sim pendulum-lab">
      <div ref={wrapRef} className="lab-canvas-wrap physics-canvas-wrap">
        <canvas ref={canvasRef} className="lab-canvas" role="img" aria-label="A swinging pendulum with a kinetic vs potential energy chart." />
      </div>

      <div className="sim-readouts">
        <div className="readout-chip">
          <span className="readout-label">Theoretical period</span>
          <strong className="readout-value">{period.toFixed(2)} s</strong>
          <span className="readout-sub">T = 2π√(L/g)</span>
        </div>
        <div className="readout-chip">
          <span className="readout-label">Simulated period</span>
          <strong className="readout-value">{measuredPeriod > 0 ? `${measuredPeriod.toFixed(2)} s` : '—'}</strong>
          <span className="readout-sub">{measured.osc} oscillations · {measured.elapsed.toFixed(1)} s</span>
        </div>
      </div>

      <Trace angle={angle} elapsed={measured.elapsed} period={period} />
      <h2>Controls</h2>
      <p>Ideal small swings without drag. Timing uses the same model as the animation. Changing a setting restarts the clock.</p>
      <div className="control-group">
        <label>String length: {length.toFixed(2)} m</label>
        <input type="range" min="0.1" max="2" step="0.05" value={length} onChange={(e) => setLength(Number(e.target.value))} aria-label="String length" />
      </div>
      <div className="control-group">
        <label>Release angle: {angle}°</label>
        <input type="range" min="5" max="15" value={angle} onChange={(e) => setAngle(Number(e.target.value))} aria-label="Release angle" />
      </div>
      <div className="control-group">
        <label>Bob mass: {mass.toFixed(1)} kg</label>
        <input type="range" min="0.5" max="5" step="0.5" value={mass} onChange={(e) => setMass(Number(e.target.value))} aria-label="Bob mass" />
        <span className="readout-sub">Watch the period — does mass change it?</span>
      </div>
      <div className="surface-tray">
        {GRAVITIES.map((x) => (
          <button
            key={x.id}
            type="button"
            className={`material-chip ${gravityId === x.id ? 'active' : ''}`}
            onClick={() => setGravityId(x.id)}
          >
            {x.name} <span className="mu-tag">g={x.g}</span>
          </button>
        ))}
      </div>
      <div className="control-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setRunning((r) => !r)}>
          {running ? '⏸ Pause' : '▶ Play'}
        </button>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={resetTimer}
        >
          ↺ Reset timer
        </button>
      </div>
      <div className="swing-action">
        <button className="btn btn-primary" type="button" disabled={measured.osc < 2 || rows.length >= 40} onClick={record}>
          {measured.osc < 2 ? 'Wait for two swings' : 'Record trial ' + (rows.length+1)}
        </button>
        {base && <button className="btn btn-outline" type="button" onClick={() => {
          setLength(base.length)
          setMass(base.mass)
          setAngle(base.angle)
          setGravityId(GRAVITIES.find(x => x.g === base.g).id)
          resetTimer()
        }}>Restore baseline</button>}
        {base && <button type="button" className="btn btn-outline" onClick={() => { setRows(rows.slice(0,-1)); setConclusion('') }}>Undo last trial</button>}
      </div>
      <p role="status">{rows.length >= 40 ? 'Notebook full. Undo a trial to record another.' :
        !base ? 'Record your starting settings.' : !massTrial ? 'Restore baseline, then move only the mass slider.' :
        !lengthTrial ? 'Restore baseline, then move only the length slider.' : 'Both comparisons are ready. Explain the result below.'}</p>
      <Notebook book={{ rows, prediction }} />
      {massTrial && lengthTrial && <label className="swing-action">
        Which change affected the period? Use two readings and explain whether your prediction held.
        <textarea className="form-input" rows={3} maxLength={2000} value={conclusion} onChange={e => setConclusion(e.target.value)} />
      </label>}
    </div>
  )
}
