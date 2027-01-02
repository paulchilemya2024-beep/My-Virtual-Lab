import { useState } from 'react'
import { counts, directions, elements, equations, heat, molecules, pressure, rad, round, yieldOf } from './model.js'

function Periodic({v,set}) {
  const e=elements[v[0]-1]
  return <>
    <label>Find an element
      <select value={e.z} onChange={event=>set([+event.target.value])}>
        {elements.map(el=><option key={el.z} value={el.z}>{el.z} · {el.name} ({el.symbol})</option>)}
      </select>
    </label>
    <div className="dis-scroll" tabIndex={0} aria-label="Scrollable periodic table">
      <div className="dis-elements">
        {elements.map(el=><button key={el.z} type="button" title={el.name} aria-label={el.name}
          aria-pressed={e.z===el.z} data-column={e.group!==null && el.group===e.group}
          style={{gridColumn:el.column,gridRow:el.row}} onClick={()=>set([el.z])}>
          <small>{el.z}</small>{el.symbol}
        </button>)}
      </div>
    </div>
    <p>{e.name} has {e.z} protons and {e.z} electrons when neutral. {e.group?'The pale green column shows group '+e.group+'.':'This detached row belongs to period '+e.period+'.'}</p>
  </>
}

function Molecule({v,set}) {
  const [yaw,turn]=useState(12)
  const [pitch,tilt]=useState(-16)
  const [i]=v
  const [name,formula,shape,angle,centre,outer]=molecules[i]
  const cos=Math.cos, sin=Math.sin, a=rad(yaw), b=rad(pitch)
  const atoms=directions(i).map(([x,y,z],index)=>{
    const u=x*cos(a)+z*sin(a), w=z*cos(a)-x*sin(a)
    const depth=y*sin(b)+w*cos(b)
    const scale=98/(1-depth*.18)
    return {x:240+scale*u,y:147+scale*(y*cos(b)-w*sin(b)),depth,symbol:outer,index}
  })
  const palette={H:'#e9f4fa',O:'#fc8878',C:'#91acbf',N:'#7bafff'}
  const all=[...atoms,{x:240,y:147,depth:0,symbol:centre,index:-1}].sort((p,q)=>p.depth-q.depth)
  return <>
    <div className="dis-tools">{molecules.map(([label],k)=>
      <button key={label} aria-pressed={k===i} onClick={()=>set([k])}>{label}</button>)}</div>
    <svg className="dis-view" viewBox="0 0 480 310" role="img" aria-label={name+' '+shape+' model, '+angle+' degrees'}>
      {atoms.map(o=><g key={o.index}>
        <line x1="240" y1="147" x2={o.x} y2={o.y} stroke="#c1d5df" strokeWidth={i===1?10:6}/>
        {i===1 && <line x1="240" y1="147" x2={o.x} y2={o.y} stroke="#163445" strokeWidth="3"/>}
      </g>)}
      {all.map(o=><g key={o.index} transform={`translate(${o.x} ${o.y}) scale(${1+.18*o.depth})`}>
        <circle r={o.symbol==='H'?17:26} fill={palette[o.symbol]} stroke="#0f2739" strokeWidth="2"/>
        <ellipse cx="-6" cy="-9" rx="8" ry="4" opacity=".32" fill="white"/>
        <text y="6" fill="#102336" fontWeight="bold">{o.symbol}</text>
      </g>)}
      <text x="240" y="297">{formula} · {shape} · {angle}°</text>
    </svg>
    <div className="dis-controls">{[['Rotate',yaw,turn],['Tilt',pitch,tilt]].map(([label,n,fn])=>
      <label key={label}>{label} · {n}°<input type="range" min="-180" max="180" value={n} onChange={e=>fn(+e.target.value)}/></label>)}</div>
    <p>Turn the model to separate overlapping atoms. Bond lengths and atom sizes are illustrative.</p>
  </>
}

function Balance({v,set}) {
  const [i,a,b,c]=v
  const [x,y,z]=equations[i]
  const matched=counts(v).every(([,l,r])=>l===r)
  const simple=![2,3,5].some(k=>[a,b,c].every(n=>n%k===0))
  return <>
    <div className="dis-tools">{equations.map((eq,k)=>
      <button key={k} aria-pressed={k===i} onClick={()=>set([k,1,1,1])}>{eq[2]}</button>)}</div>
    <svg className="dis-view" viewBox="0 0 480 208" role="img" aria-label="Reactant and product atom counts">
      <text x="240" y="34" fontSize="23">{a} {x} + {b} {y} → {c} {z}</text>
      <text x="112" y="69">Reactants</text><text x="368" y="69">Products</text>
      {counts(v).map(([s,l,r],j)=><g key={s} transform={'translate(0 '+(103+j*48)+')'}>
        <rect x={208-8*l} width={l*8} height="16" rx="4" fill="#64d5be"/>
        <rect x="272" width={r*8} height="16" rx="4" fill="#ffc879"/>
        <text x="240" y="14">{s}</text>
        <text x={190-8*l} y="14">{l}</text><text x={290+8*r} y="14">{r}</text>
      </g>)}
      <text x="240" y="195">{!matched?'Match both rows':simple?'Balanced in simplest terms':'Reduce all coefficients by a common factor'}</text>
    </svg>
  </>
}

export default function Chemistry({id,v,set}) {
  if(id==='periodic') return <Periodic v={v} set={set}/>
  if(id==='molecules') return <Molecule v={v} set={set}/>
  if(id==='balancing') return <Balance v={v} set={set}/>
  const [a,b,c,d]=v
  if(id==='gas-laws') {
    const y=n=>216-172*pressure(n,b)/850
    return <svg className="dis-view" viewBox="0 0 480 272" role="img" aria-label="Piston volume and pressure versus volume">
      <rect x="30" y={216-4*a} width="104" height={4*a} fill="#294c61"/>
      {Array.from({length:24},(_,i)=><circle key={i} cx={42+16*(i%6)} cy={216-a*(.5+Math.floor(i/6))} r="2.4" fill="#7ae7d0"/>)}
      <path d="M30 46V216H134V46" stroke="#cee1e6" fill="none" strokeWidth="3"/>
      <rect x="27" y={206-4*a} width="110" height="10" fill="#ffbf75"/>
      <text x="82" y="240">{a} L</text>
      <text x="324" y="24">Pressure (kPa)</text>
      <path d="M210 44V216H450" stroke="#849eae" fill="none"/>
      <text x="185" y="49">850</text><text x="193" y="220">0</text>
      <polyline points={Array.from({length:141},(_,i)=>[210+i*240/140,y(5+i/4)].join(',')).join(' ')} fill="none" stroke="#77dbc5" strokeWidth="3"/>
      <circle cx={210+(a-5)*240/35} cy={y(a)} r="6" fill="#ffbf75"/>
      <text x="210" y="239">5</text><text x="450" y="239">40</text><text x="330" y="259">Volume (L)</text>
    </svg>
  }
  if(id==='calorimetry') {
    const {final,q}=heat(v)
    return <svg className="dis-view" viewBox="0 0 480 250" role="img" aria-label="Water portions and thermal equilibrium">
      {[[a,c,'Cool'],[b,d,'Warm'],[a+b,final,'Mixed']].map(([mass,temp,name],i)=>
        <g key={name} transform={'translate('+(82+158*i)+' 0)'}>
          <text y="28">{name} · {mass} g</text>
          <rect x="-48" width="96" y={175-mass*.16} height={mass*.16} fill={`hsl(${220-temp*2.15},75%,68%)`}/>
          <path d="M-48 42V175H48V42" stroke="#d6e4ea" fill="none" strokeWidth="3"/>
          <text y="201">{round(temp)} °C</text>
        </g>)}
      <text x="240" y="235">{round(q/1000)} kJ transferred from warm to cool</text>
    </svg>
  }
  const r=yieldOf(v)
  return <svg className="dis-view" viewBox="0 0 480 226" role="img" aria-label="Mole accounting, used and leftover amounts">
    <text x="240" y="31" fontSize="20">2 H₂ + O₂ → 2 H₂O</text>
    {[[a,r.h,'H₂'],[b,r.o,'O₂'],[r.water,0,'H₂O']].map(([n,left,name],i)=>
      <g key={name} transform={'translate(0 '+(58+i*46)+')'}>
        <text x="40" y="17">{name}</text>
        {Array.from({length:Math.ceil(n*2)},(_,j)=><rect key={j} x={76+j*14} width="12" height="23" rx="3" fill={j<(n-left)*2?'#77dbc5':'#ffc779'}/>)}
        <text x="442" y="17">{n} mol</text>
      </g>)}
    <text x="240" y="211">Each block = 0.5 mol · gold is excess</text>
  </svg>
}
