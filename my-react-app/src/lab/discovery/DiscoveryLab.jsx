import { useEffect, useState } from 'react'
import { plans, accepts } from './plans.js'
import { reading } from './model.js'
import { DiscoveryBook } from './DiscoveryBook.jsx'
import Chemistry from './Chemistry.jsx'
import Mathematics from './Mathematics.jsx'

const hints = {
  periodic:'Select a tile or use the element list. The detached rows fill the gaps in periods 6 and 7.',
  molecules:'The displayed angle is the angle in space. Projection onto the screen can distort it.',
  balancing:'Change coefficients, leaving each formula intact. Aim for equal counts with the smallest positive integers.',
  'gas-laws':'One mole of ideal gas. The dot follows P = 8.314 T / V. Dots in the cylinder represent a fixed amount.',
  calorimetry:'The warm portion loses the energy gained by the cool portion. Compare the final value with the mean.',
  stoichiometry:'Compare H₂ / 2 with O₂. The smaller value sets the reaction extent in this mole model.',
  algebra:'Try x values until the left and right sides agree. The buttons show cumulative operations on both sides.',
  'unit-circle':'Gold shows cosine, green shows sine. Use the arrow keys on the slider for one-degree steps.',
  vectors:'Follow A then B. The white ring marks the tip of their sum. Check the axis scale as the view expands. Collinear arrows may overlap.',
  probability:'Each sample number replays a sequence. More tosses extend it. Count SD measures the spread in the number of heads.',
  matrices:'The first column maps the horizontal unit vector. The second maps the vertical one. Area is |ad − bc|. The dashed square is one unit.',
  geometry:'The dashed gold altitude stays perpendicular to the base even outside the triangle.',
}
const skip = {periodic:1,molecules:1,balancing:1,algebra:1}

export default function DiscoveryLab({lab}) {
  const {experiment,prediction,setSummary,setProgress,tutor}=lab
  const id=experiment.id || experiment._id
  const fields=plans[id][0]
  const start=()=>fields.map(f=>f[3])
  const [v,set]=useState(start)
  const [rows,setRows] = useState(() => lab.draft?.rows ?? [])
  const [conclusion,explain] = useState(() => lab.draft?.conclusion ?? '')
  const completed=rows.length===3 && conclusion.trim()?4:rows.length
  const ready=accepts(id,rows,v)
  const values=reading(id,v)
  const View=experiment.subject==='chemistry'?Chemistry:Mathematics
  useEffect(()=>{
    setProgress({completed,total:4})
    setSummary({investigation:{prediction,rows,conclusion}})
  },[completed,prediction,rows,conclusion,setProgress,setSummary])
  function record() {
    if (!ready) return
    setRows([...rows,v])
    tutor.notifyGoal('trial-'+rows.length,experiment.title+' '+JSON.stringify(values))
  }
  return <section className="dis-lab">
    <div className="dis-guide" role="status"><strong>Step {rows.length+1} of 4 </strong>{experiment.steps[rows.length].instruction}</div>
    <View id={id} v={v} set={set}/>
    <p>{hints[id]}</p>
    <div className="dis-controls">{fields.map(([label,min,max,,step=1],i)=>i<(skip[id]||0)?null:
      <label key={label}>{label} · {v[i]}
        <input aria-label={label} type="range" min={min} max={max} step={step} value={v[i]}
          onChange={e=>set(v.map((n,j)=>i===j?+e.target.value:n))}/>
      </label>)}</div>
    <dl className="dis-metrics">
      {Object.entries(values).map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
    </dl>
    <div className="dis-tools">
      {rows.length<3 && <button className="dis-record" disabled={!ready} onClick={record}>Record trial</button>}
      <button onClick={()=>set(start())}>Reset controls</button>
      {rows.length>0 && <button onClick={()=>{setRows(rows.slice(0,-1));explain('')}}>Undo last</button>}
    </div>
    <DiscoveryBook id={id} book={{rows,prediction}}/>
    {rows.length===3 && <label>Use your readings to explain the prediction and what you learned from the third trial.
      <textarea rows="4" maxLength={2000} value={conclusion} onChange={e=>explain(e.target.value)}/>
    </label>}
  </section>
}
