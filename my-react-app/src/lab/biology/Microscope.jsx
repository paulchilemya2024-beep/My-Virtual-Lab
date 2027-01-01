import { useId, useState } from 'react'
import { diameter, focusError, slides } from './model.js'

function Slide({animal,uid}) {
  // All dimensions inside the pattern use micrometres.
  return <pattern id={uid+'slide'} width={animal?140:200} height={animal?136:100} patternUnits="userSpaceOnUse">
    {animal ? [[34,34,10],[105,29,-15],[43,102,30],[107,98,-20]].map(([x,y,a])=>
      <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
        <path d="M-27 3Q-32 -16 -9 -22T20 -15Q35 2 18 17T-16 18Z" stroke="#7e77a5" fill="#c4c5ea" strokeWidth="1.6"/>
        <ellipse rx="7" ry="6" cx="-4" cy="1" fill="#59417d"/>
      </g>) : [[0,0],[100,0],[-50,50],[50,50],[150,50]].map(([x,y])=>
      <g key={x+'-'+y} transform={`translate(${x} ${y})`}>
        <rect width="100" height="50" rx="6" fill="#e5edb6" stroke="#66855a" strokeWidth="2"/>
        <rect x="12" y="9" width="76" height="32" rx="11" fill="#f1f1cc"/>
        {Array.from({length:16},(_,i)=><ellipse key={i} cx={8+i%8*12} cy={i<8?6:44}
          rx="3.6" ry="2.3" fill={i%3?'#43833c':'#739e39'} transform={`rotate(${i%2?22:-18} ${8+i%8*12} ${i<8?6:44})`}/>)}
        <ellipse cx="9" cy="22" rx="5" ry="7" fill="#9884b5"/>
      </g>)}
  </pattern>
}

export default function Microscope({x,change}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g,'')
  const [pan,setPan] = useState([0,0])
  const [lamp,setLamp] = useState(84)
  const field=diameter(x.objective)
  const scale=300/field
  const bar=field/4.5
  const error=focusError(x)
  return <>
    <svg className="bio-view" viewBox="0 0 500 358" role="img" aria-label={slides[x.slide]+' illustration at '+x.objective*10+' times magnification. Field diameter '+field+' micrometres.'}>
      <defs>
        <Slide animal={x.slide} uid={uid}/>
        <clipPath id={uid+'lens'}><circle cx="250" cy="170" r="150"/></clipPath>
        <filter id={uid+'blur'} filterUnits="userSpaceOnUse" x="80" y="0" width="340" height="340"><feGaussianBlur stdDeviation={Math.min(8,error*0.22)}/></filter>
        <radialGradient id={uid+'shade'}><stop offset="65%" stopColor="#172a35" stopOpacity="0"/><stop offset="100%" stopColor="#172a35" stopOpacity=".45"/></radialGradient>
      </defs>
      <circle cx="250" cy="170" r="156" fill="#658292" stroke="#a2b9be"/>
      <g clipPath={'url(#'+uid+'lens)'}>
        <rect width="500" height="350" fill={x.slide?'#eeeaf6':'#d8e4ac'}/>
        <g filter={'url(#'+uid+'blur)'}>
          <rect x="-5000" y="-5000" width="10000" height="10000" fill={'url(#'+uid+'slide)'}
            transform={`translate(250 170) scale(${scale}) translate(${-pan[0]} ${-pan[1]})`}/>
        </g>
        <circle cx="250" cy="170" r="150" fill="#07141b" opacity={(100-lamp)/110}/>
        <circle cx="250" cy="170" r="150" fill={'url(#'+uid+'shade)'}/>
        <path d="M238 170h24M250 158v24" stroke="#183349" strokeWidth="1"/>
        <rect x="200" y="262" width="100" height="43" rx="8" fill="#132d3d" opacity=".9"/>
        <path d={`M${250-bar*scale/2} 277v-5h${bar*scale}v5`} stroke="white" strokeWidth="2" fill="none"/>
        <text x="250" y="295">{Math.round(bar)} µm</text>
      </g>
      <text x="250" y="344">Illustrated slide · {10*x.objective}× total</text>
    </svg>
    <div className="bio-grid">
      <label>Slide<select value={x.slide} onChange={e=>{change({slide:+e.target.value});setPan([0,0])}}>
        {slides.map((name,i)=><option key={name} value={i}>{name}</option>)}</select></label>
      <label>Objective<select value={x.objective} onChange={e=>change({objective:+e.target.value})}>
        {[4,10,40].map(n=><option key={n} value={n}>{n}×</option>)}</select></label>
      <label>Focus · {x.focus}<input type="range" min="0" max="100" value={x.focus} onChange={e=>change({focus:+e.target.value})}/></label>
      <label>Illumination · {lamp}%<input type="range" min="30" max="100" value={lamp} onChange={e=>setLamp(+e.target.value)}/></label>
    </div>
    <div className="bio-buttons">
      {['Horizontal','Vertical'].map((title,i)=><label key={title}>{title} position (µm) · {pan[i]}
        <input type="range" min="-800" max="800" step="5" value={pan[i]} onChange={e=>setPan(pan.map((n,j)=>i===j?+e.target.value:n))}/>
      </label>)}
      <button onClick={()=>setPan([0,0])}>Centre slide</button>
    </div>
    <p>{error<=3?'In focus. Estimate cell width using the scale bar.':'Adjust focus until edges are sharp.'} Sharpness {Math.max(0,100-error*2)}%.</p>
  </>
}
