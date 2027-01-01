import { useState } from 'react'
import { parts } from './model.js'

const colours = ['#c6a0fa','#72d7ec','#ffaa69','#9fe979','#75baff','#cdda81']
const plant = [[0,-88,28,-13,26],[4,12,0,0,63],[2,98,-48,14,14],
  [3,-97,-60,41,13],[3,101,58,-18,13],[3,20,69,54,13],[3,-28,-69,-48,13]]
const animal = [[0,-31,-8,-6,46],[2,52,34,-34,20],[2,-45,55,44,17],[2,51,-43,23,18]]

// Rotate the specimen in three dimensions, then project onto the viewing plane.
function camera(yaw,pitch) {
  const a=yaw*Math.PI/180, b=pitch*Math.PI/180
  return (x,y,z)=>{
    const u=x*Math.cos(a)+z*Math.sin(a), v=z*Math.cos(a)-x*Math.sin(a)
    const depth=v*Math.cos(b)+y*Math.sin(b)
    const scale=600/(600-depth)
    return {x:240+u*scale,y:182+(y*Math.cos(b)-v*Math.sin(b))*scale,depth,scale}
  }
}
function Shell({project,box,size,colour,active}) {
  const lines=[]
  if (box) {
    for (const i of [-1,1]) for (const j of [-1,1]) {
      lines.push([-1,1].map(k=>project(k*size,i*size*.71,j*size*.66)),
        [-1,1].map(k=>project(i*size,k*size*.71,j*size*.66)),
        [-1,1].map(k=>project(i*size,j*size*.71,k*size*.66)))
    }
  } else {
    for (let i=0;i<8;i++) lines.push(Array.from({length:65},(_,j)=>{
      const t=j*Math.PI/32, p=i*Math.PI/8
      return project(size*Math.cos(t)*Math.cos(p),size*Math.sin(t),size*Math.cos(t)*Math.sin(p))
    }))
  }
  return <g stroke={colour} fill="none" strokeWidth={active?3:1.3} opacity={active ? .95:.45}>
    {lines.map((line,i)=><polyline key={i} points={line.map(p=>p.x+','+p.y).join(' ')}/>)}
  </g>
}

export default function Cell({x,change}) {
  const [yaw,turn]=useState(18)
  const [pitch,tilt]=useState(-10)
  const project=camera(yaw,pitch)
  const objects=(x.plant?plant:animal).map(([part,u,v,w,r],key)=>({part,key,r,...project(u,v,w)}))
    .sort((a,b)=>a.depth-b.depth)
  return <>
    <div className="bio-buttons">{['Animal cell','Leaf cell'].map((name,i)=>
      <button key={name} aria-pressed={x.plant===i} onClick={()=>change({plant:i,part:1})}>{name}</button>)}</div>
    <svg className="bio-view" viewBox="-14 -22 508 412" aria-label="Rotatable transparent cell model">
      <Shell project={project} box={x.plant} size={115} colour={colours[1]} active={x.part===1}/>
      {x.plant===1 && <Shell project={project} box size={124} colour={colours[5]} active={x.part===5}/>}
      {objects.map(o=><g key={o.key} transform={`translate(${o.x} ${o.y}) scale(${o.r*o.scale})`}
        style={{cursor:'pointer'}} onClick={()=>change({part:o.part})}>
        <title>{parts[o.part][0]}</title>
        <ellipse rx={o.part===3?1.35:1} ry={[2,3].includes(o.part) ? .68:1} fill={colours[o.part]} fillOpacity={o.part===4 ? .52:.96}
          stroke={x.part===o.part?'white':'#123b44'} strokeWidth={x.part===o.part ? .13:.04}/>
        {o.part===0 && <circle r=".39" fill="#704c9e"/>}
        {o.part===2 && <path d="M-.74 0q.2 -1 .5 0t.5 0t.5 0" stroke="#93371b" strokeWidth=".12" fill="none"/>}
        {o.part===3 && <path d="M-.65 -.32v.64M0 -.32v.64M.65 -.32v.64" stroke="#25674e" strokeWidth=".24"/>}
        <ellipse cx="-.34" cy="-.38" rx=".27" ry=".12" fill="#fff" opacity=".42"/>
      </g>)}
    </svg>
    <div className="bio-grid">
      <label>Rotation · {yaw}°<input type="range" min="-180" max="180" value={yaw} onChange={e=>turn(+e.target.value)}/></label>
      <label>Tilt · {pitch}°<input type="range" min="-70" max="70" value={pitch} onChange={e=>tilt(+e.target.value)}/></label>
    </div>
    <div className="bio-buttons">{parts.slice(0,x.plant?6:3).map(([name],i)=>
      <button key={name} aria-pressed={i===x.part} onClick={()=>change({part:i})}>
        <i style={{backgroundColor:colours[i]}}/>{name}</button>)}</div>
    <p>Rotate to reveal overlapping structures. A white outline marks the selected organelle. The cell boundary brightens when selected.</p>
    <p><strong>{parts[x.part][0]} </strong>{parts[x.part][1]}</p>
  </>
}
