import { useEffect, useState } from 'react'
import { initial, labs, names, solve, duration, same, required, fmt } from './model.js'
import Scene from './Scene.jsx'
import { TrialTable } from './TrialTable.jsx'

export default function PhysicsLab({lab}) {
  const {experiment, prediction, setProgress, setSummary, tutor} = lab
  const id = experiment.id || experiment._id
  const config = labs[id]
  const [x,setX] = useState(() => initial(id))
  const [rows,setRows] = useState(() => lab.draft?.rows ?? [])
  const [conclusion,setConclusion] = useState(() => lab.draft?.conclusion ?? '')
  const [weight,setWeight] = useState(false)
  const [normal,setNormal] = useState(0)
  const [time,setTime] = useState(0)
  const [playing,setPlaying] = useState(false)
  const end = duration(id,x)
  const m = solve(id,x,time)
  const diagram = id==='force-diagram'
  const motion = !diagram && id!=='resistor-network'
  const balanced = weight && Math.abs(normal-m.support)<=0.051
  const stage = Math.min(rows.length,3)
  const completed = stage===3 && conclusion.trim() ? 4 : stage
  const target = required(id,stage)
  const match = stage>=2 || same(target,x)
  const duplicate = rows.some(row=>same(x,row))
  const message = rows.length>=24 ? 'Notebook full. Undo the last reading to edit.' :
    !match ? experiment.steps[stage].instruction :
    diagram && !balanced ? !weight ? 'Add weight, then adjust support.' :
      normal<m.support ? 'Increase support until the vertical forces balance.' : 'Reduce support until the vertical forces balance.' :
    duplicate ? 'Change one control for another reading.' : 'Ready to record.'

  useEffect(()=>{
    setProgress({completed,total:4})
    setSummary({investigation:{rows,prediction,conclusion}})
  },[completed, rows, prediction, conclusion, setProgress, setSummary])

  const running = playing && time<end
  useEffect(()=>{
    if (!running) return
    let frame
    let previous = performance.now()
    function tick(now) {
      const dt = Math.min(0.05,(now-previous)/1000)
      previous = now
      setTime(t=>Math.min(end,t+dt))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[running,end])

  function configure(next) {
    setX(next)
    setPlaying(false)
    setTime(0)
  }
  function record() {
    const row = diagram ? {...x,normal} : x
    setRows([...rows,row])
    tutor.notifyGoal('reading-'+rows.length, experiment.title+' trial '+(rows.length+1)+' '+JSON.stringify(row)+' '+config.output+' '+fmt(m.value)+' '+config.outUnit)
  }

  return <section className="phys-lab">
    <header>
      <strong>{config.formula}</strong>
      <p>{config.prompt}</p>
    </header>
    <Scene {...{x,id,m,weight,normal}} t={time}/>
    {motion && <div className="phys-actions">
      <button type="button" onClick={()=>{
        if (time>=end) setTime(0)
        setPlaying(time>=end || !playing)
      }}>{time>=end?'Replay':playing?'Pause':'Play'}</button>
      <input aria-label="Simulation time" type="range" min="0" max={end} step="any" value={time}
        onChange={e=>{setPlaying(false);setTime(+e.target.value)}}/>
      <output>{time.toFixed(2)} s</output>
    </div>}
    <div className="phys-meters">
      {Object.entries({[config.output+' ('+config.outUnit+')']:m.value,...m.metrics}).map(([key,value])=>
        <div key={key}>{key}<strong>{fmt(value)}</strong></div>)}
    </div>
    <div className="phys-inputs">
      {Object.entries(config.fields).map(([k,[,min,max]]) => k==='parallel' ?
        <label key={k}>Wiring
          <select aria-label="Wiring" value={x.parallel} onChange={e=>configure({...x,parallel:+e.target.value})}>
            <option value="0">Series</option><option value="1">Parallel</option>
          </select>
        </label> :
        <label key={k}>{names[k]} <b>{x[k]}</b>
          <input aria-label={names[k]} type="range" min={min} max={max} step="1" value={x[k]}
            onChange={e=>configure({...x,[k]:+e.target.value})}/>
        </label>)}
      {diagram && <>
        <label><input type="checkbox" checked={weight} onChange={e=>setWeight(e.target.checked)}/> Add downward weight</label>
        <label>Upward support (N) <b>{normal}</b>
          <input aria-label="Support" type="range" min="0" max="50" step="0.1" value={normal} onChange={e=>setNormal(+e.target.value)}/>
        </label>
        <p>Vertical sum with drawn forces {fmt(normal+m.fy-(weight?m.weight:0))} N. Balance to the nearest 0.1 N.</p>
      </>}
    </div>
    <p role="status">{message}</p>
    <div className="phys-actions">
      <button type="button" disabled={!match || duplicate || rows.length>=24 || (diagram && !balanced)} onClick={record}>Record trial</button>
      <button type="button" onClick={()=>configure(initial(id))}>Restore baseline</button>
      {rows.length>0 && <button type="button" onClick={()=>{setRows(rows.slice(0,-1));setConclusion('')}}>Undo last</button>}
    </div>
    <TrialTable id={id} book={{rows,prediction}}/>
    {stage===3 && <label>Use two readings to explain your prediction. What did you change in your third trial?
      <textarea rows="4" maxLength={2000} value={conclusion} onChange={e=>setConclusion(e.target.value)}/>
    </label>}
  </section>
}
