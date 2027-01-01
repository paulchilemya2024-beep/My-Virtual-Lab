import { division, offspring, parents, population, rate } from './model.js'

export function Square({x,change}) {
  const squares=offspring(x)
  return <>
    <div className="bio-grid">
      {['first','second'].map(k=><label key={k}>{k==='first'?'First':'Second'} flower
        <select value={x[k]} onChange={e=>change({[k]:+e.target.value})}>
          {parents.map((name,i)=><option value={i} key={name}>{name}</option>)}
        </select>
      </label>)}
    </div>
    <table className="bio-square">
      <caption>Four equally likely combinations</caption>
      <thead><tr><th>×</th>{[...parents[x.second]].map((v,i)=><th key={i}>{v}</th>)}</tr></thead>
      <tbody>{[...parents[x.first]].map((a,i)=><tr key={i}><th>{a}</th>
        {squares.slice(i*2,i*2+2).map((v,j)=><td key={j} className={v==='aa'?'cream':'violet'}>
          <strong>{v}</strong>{v==='aa'?'Cream':'Violet'} · 25%</td>)}</tr>)}</tbody>
    </table>
    <p>{parents.map(k=>k+' '+squares.filter(v=>v===k).length*25+'%').join('  ·  ')}</p>
  </>
}

export function Division({x,change}) {
  const d=division(x)
  return <>
    <div className="bio-buttons">
      {['Mitosis','Meiosis'].map((name,i)=><button key={name} aria-pressed={x.meiosis===i} onClick={()=>change({meiosis:i,step:0})}>{name}</button>)}
    </div>
    <svg className="bio-view" viewBox="0 0 480 216" role="img" aria-label={d.name+', '+d.cells+' cells with '+d.chromosomes+' chromosomes per cell'}>
      <text x="240" y="30">{d.name}</text>
      {Array.from({length:d.cells},(_,i)=><g key={i} transform={`translate(${240+(i-(d.cells-1)/2)*114} 111)`}>
        <circle r="51" fill="#22475a" stroke="#98cdbc" strokeWidth="2"/>
        {Array.from({length:d.chromosomes},(_,j)=>{
          const n=d.chromosomes===2?j:Math.floor(i/(d.cells/2))
          return <g key={j} transform={`translate(${d.chromosomes===2?j*40-20:0} 0)`}>
            <path d={d.doubled?'M-10 -20L10 20M10 -20L-10 20':'M0 -20V20'} stroke={n?'#f5bc69':'#77e7dd'} strokeWidth="7" strokeLinecap="round"/>
            <text y="39">{n?'B':'A'}</text>
          </g>
        })}
      </g>)}
      <text x="240" y="192">A and B identify the homologues</text>
    </svg>
    <div className="bio-buttons">
      {Array.from({length:x.meiosis?4:3},(_,step)=><button key={step} aria-pressed={x.step===step}
        onClick={()=>change({step})}>{division({...x,step}).name}</button>)}
    </div>
    <p>{d.doubled?'Each X is one chromosome with two sister chromatids.':'Each bar is a chromosome with one chromatid.'}</p>
  </>
}

export function Curve({id,x,change}) {
  const leaf=id==='photosynthesis'
  const ns=leaf?Array.from({length:101},(_,i)=>rate(i,x.carbon)):population(x)
  const max=leaf?100:200
  const cursor=leaf?x.light:12
  const px=i=>54+i*400/(ns.length-1)
  const py=n=>232-178*n/max
  const controls=leaf?[['light','Light',0,100],['carbon','Carbon supply',0,100]]:
    [['capacity','Habitat capacity',50,200],['foxes','Foxes',0,10]]
  return <>
    <svg className="bio-view" viewBox="0 0 496 292" role="img" aria-label={leaf?'Photosynthesis index as light increases':'Expected rabbits over twelve seasons'}>
      <text x="245" y="27">{leaf?'Gross rate index':'Expected rabbit population'}</text>
      {[0,.25,.5,.75,1].map(f=><g key={f}>
        <text x="28" y={py(f*max)+5}>{f*max}</text>
        <path d={'M54 '+py(f*max)+'h400'} stroke="#496374"/>
        <text x={54+400*f} y="253">{(ns.length-1)*f}</text>
      </g>)}
      {!leaf && <path d={'M54 '+py(x.capacity)+'h400'} stroke="#ffbe69" strokeDasharray="5 5" strokeWidth="2"/>}
      <polyline points={ns.map((n,i)=>px(i)+','+py(n)).join(' ')} stroke="#71e4cb" strokeWidth="3" fill="none"/>
      {!leaf && ns.map((n,i)=><circle key={i} cx={px(i)} cy={py(n)} r="3.5" fill="#71e4cb"/>)}
      <path d={'M'+px(cursor)+' 232V'+py(ns[cursor])} stroke="#ffe5a8" strokeDasharray="3 3"/>
      <circle cx={px(cursor)} cy={py(ns[cursor])} r="6" fill="#ffbe69"/>
      <text x="248" y="281">{leaf?'Light (relative units)':'Season'}</text>
    </svg>
    <p>{leaf?'The gold dot shows the selected light level. Change carbon supply to shift the whole curve.':'Start with 40 rabbits. The dashed line marks habitat capacity. Fox numbers stay fixed.'}</p>
    <div className="bio-grid">
      {controls.map(([key,name,min,max])=><label key={key}>{name} · {x[key]}
        <input type="range" min={min} max={max} value={x[key]} onChange={e=>change({[key]:+e.target.value})}/></label>)}
    </div>
  </>
}
