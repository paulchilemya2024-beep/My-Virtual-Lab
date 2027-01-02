import { useEffect, useState } from 'react'
import { initial, meetsGoal, reading } from './model.js'
import Microscope from './Microscope.jsx'
import Cell from './Cell.jsx'
import { Curve, Square, Division } from './Investigations.jsx'
import { BiologyBook } from './BiologyBook.jsx'

const views = {microscope:Microscope, 'cell-atlas':Cell, photosynthesis:Curve, punnett:Square, division:Division, ecosystem:Curve}

export default function BiologyLab({lab}) {
  const {experiment, prediction, setProgress, setSummary, tutor} = lab
  const id=experiment.id || experiment._id
  const View=views[id]
  const [x,setX]=useState(()=>initial(id))
  const [rows,setRows] = useState(() => lab.draft?.rows ?? [])
  const [conclusion,explain] = useState(() => lab.draft?.conclusion ?? '')
  const ready=rows.length<3 && meetsGoal(id,rows,x)
  const completed=rows.length===3 && conclusion.trim()?4:rows.length
  const values=reading(id,x)
  useEffect(()=>{
    setProgress({completed,total:4})
    setSummary({investigation:{prediction,rows,conclusion}})
  },[completed,prediction,rows,conclusion,setProgress,setSummary])
  function record() {
    if (!ready) return
    setRows([...rows,x])
    tutor.notifyGoal('observation-'+rows.length,experiment.title+' '+JSON.stringify(values))
  }
  return <section className="bio-lab">
    <div className="bio-guide" role="status">
      <strong>Step {rows.length+1} of 4</strong> {experiment.steps[rows.length].instruction}
    </div>
    <View id={id} x={x} change={patch=>setX(prev=>({...prev,...patch}))}/>
    <dl className="bio-readings">
      {Object.entries(values).map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
    </dl>
    <div className="bio-buttons">
      {rows.length<3 && <button disabled={!ready} onClick={record}>Record observation</button>}
      <button onClick={()=>setX(initial(id))}>Restore starting values</button>
      {rows.length>0 && <button onClick={()=>{setRows(rows.slice(0,-1));explain('')}}>Undo last</button>}
    </div>
    <BiologyBook id={id} book={{prediction,rows}}/>
    {rows.length===3 && <label>What changed between the first two observations? Cite evidence and explain your third observation.
      <textarea rows="4" maxLength={2000} value={conclusion} onChange={e=>explain(e.target.value)}/>
    </label>}
  </section>
}
