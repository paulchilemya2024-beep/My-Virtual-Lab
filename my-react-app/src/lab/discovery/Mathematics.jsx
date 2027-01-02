import { rad, round, sample, sides, stages, triangle } from './model.js'

function Grid({size,children,label}) {
  const step=134/size
  return <svg className="dis-view" viewBox="0 0 480 346" role="img" aria-label={label}>
    <g transform="translate(240 148)">
      {Array.from({length:2*size+1},(_,i)=><path key={i}
        d={`M${(i-size)*step} -134v268 M-134 ${(i-size)*step}h268`}
        stroke={i===size?'#abc2d0':'#34546a'} fill="none"/>)}
      <text x="156" y="6">{size}</text><text x="-161" y="6">−{size}</text>
      {children(step)}
    </g>
    <text x="240" y="325">{label}</text>
  </svg>
}
function Arrow({x,y,u,v,colour}) {
  const len=Math.hypot(u,v)
  if(!len) return <circle cx={x} cy={y} r="4" fill={colour}/>
  return <g transform={`translate(${x} ${y}) rotate(${Math.atan2(v,u)*180/Math.PI})`}>
    <path d={'M0 0H'+len} strokeWidth="3" stroke={colour}/>
    <path d={`M${len} 0l-9 -5v10Z`} fill={colour}/>
  </g>
}

export default function Mathematics({id,v,set}) {
  const [a,b,c,d]=v
  if (id==='algebra') {
    const [left,right]=sides(v)
    const angle=Math.max(-14,Math.min(14,(right-left)*2))
    return <>
      <div className="dis-tools">{['Original','Subtract 3 from both sides','Then divide both by 2'].map((name,i)=>
        <button key={name} aria-pressed={a===i} onClick={()=>set([i,b])}>{name}</button>)}</div>
      <svg className="dis-view" viewBox="0 0 480 232" role="img" aria-label="Compare the left and right values on a balance">
        <text x="240" y="35" fontSize="23">{stages[a]}</text>
        <path d="M240 132l-34 53h68Z" fill="#8cacc0"/>
        <g transform={`rotate(${angle} 240 132)`}>
          <path d="M76 132H404" stroke="#e0e7e8" strokeWidth="6"/>
          {[left,right].map((n,i)=><g key={i} transform={'translate('+(110+i*260)+' 0)'}>
            <rect x="-48" y="86" width="96" height="43" rx="8" fill={i?'#ffc478':'#7de4c7'}/>
            <text y="113" fill="#0b293b">{i?'Right':'Left'} {n}</text>
          </g>)}
        </g>
        <text x="240" y="216">{left===right?'Balanced':left>right?'Left side is greater':'Right side is greater'}</text>
      </svg>
    </>
  }
  if(id==='unit-circle') {
    const x=Math.cos(rad(a)), y=Math.sin(rad(a))
    return <Grid size={1} label={'(cos θ, sin θ) = ('+round(x)+', '+round(y)+')'}>{s=><>
      <circle r={s} fill="none" stroke="#86a6b8" strokeWidth="2"/>
      <path d={`M0 0H${s*x}`} stroke="#ffbd75" strokeWidth="5"/>
      <path d={`M${s*x} 0V${-s*y}`} stroke="#71dfc4" strokeWidth="5"/>
      <path d={`M0 0L${s*x} ${-s*y}`} stroke="#fff" strokeWidth="2"/>
      <path d={`M32 0A32 32 0 ${a>180?1:0} 0 ${32*x} ${-32*y}`} stroke="#ffc779" strokeWidth="3" fill="none"/>
      <circle cx={s*x} cy={-s*y} r="6" fill="white"/>
    </>}</Grid>
  }
  if(id==='vectors') return <Grid size={Math.max(5,Math.abs(a+c),Math.abs(b+d))} label="A in gold · B in green · sum in white">{s=><>
    <Arrow x={0} y={0} u={s*(a+c)} v={-s*(b+d)} colour="#fff"/>
    <Arrow x={0} y={0} u={s*a} v={-s*b} colour="#ffbd75"/>
    <Arrow x={s*a} y={-s*b} u={s*c} v={-s*d} colour="#72dfbe"/>
    <circle cx={s*(a+c)} cy={-s*(b+d)} r="5" stroke="white" fill="none" strokeWidth="2"/>
  </>}</Grid>
  if(id==='matrices') {
    const det=a*d-b*c
    return <>
      <div className="dis-tools">{[['Identity',[1,0,0,1]],['Reflect',[-1,0,0,1]],['Shear',[1,1,0,1]],['Rotate 90°',[0,-1,1,0]],['Collapse',[1,2,1,2]]].map(([name,values])=>
        <button key={name} onClick={()=>set(values)}>{name}</button>)}</div>
      <Grid size={Math.max(3,Math.abs(a+b),Math.abs(c+d))} label={det===0?'Collapsed':det<0?'Orientation reversed':'Orientation preserved'}>{s=><>
        <rect y={-s} width={s} height={s} fill="none" stroke="#fff" strokeDasharray="3 2"/>
        <polygon points={`0,0 ${s*a},${-s*c} ${s*(a+b)},${-s*(c+d)} ${s*b},${-s*d}`} fill="#73e6ca" fillOpacity=".27" stroke="#78e2c9"/>
        <Arrow x={0} y={0} u={a*s} v={-c*s} colour="#ffc779"/>
        <Arrow x={0} y={0} u={b*s} v={-d*s} colour="#7cebd1"/>
        <text x="-189" y="-100">{a}　{b}</text><text x="-189" y="-73">{c}　{d}</text>
        <path d="M-216 -119h-5v56h5M-162 -119h5v56h-5" stroke="#d7e5e9" fill="none"/>
      </>}</Grid>
    </>
  }
  if(id==='geometry') {
    const x=96+c*28, y=260-b*28
    return <svg className="dis-view" viewBox="0 0 480 316" role="img" aria-label="Triangle with perpendicular altitude and horizontal base">
      <path d="M24 260H460" stroke="#7e9dad" strokeDasharray="4 4"/>
      <polygon points={`96,260 ${96+a*28},260 ${x},${y}`} fill="#346d70" stroke="#78e3c8" strokeWidth="3"/>
      <path d={`M${x} ${y}V260h10v-10h-10`} stroke="#ffce85" strokeWidth="2" strokeDasharray="5 2" fill="none"/>
      <circle cx={x} cy={y} r="6" fill="#ffce85"/>
      <text x={x>375?x-36:x+36} y={y+22}>h = {b}</text>
      <text x={96+14*a} y="291">Base {a} · area {triangle(v).area}</text>
    </svg>
  }
  const {trail}=sample(v)
  return <>
    <svg className="dis-view" viewBox="0 0 480 264" role="img" aria-label="Running percentage of heads against toss count">
      <text x="240" y="23">Heads · observed in green, expected in gold</text>
      {[0,25,50,75,100].map(n=><g key={n}>
        <text x="31" y={219-1.7*n}>{n}%</text><path d={'M64 '+(214-1.7*n)+'h386'} stroke="#496574"/>
      </g>)}
      <path d={'M64 '+(214-1.7*b)+'h386'} stroke="#ffc879" strokeDasharray="6 3" strokeWidth="3"/>
      <polyline points={trail.map((n,i)=>[64+386*i/(a-1),214-1.7*n].join(',')).join(' ')} stroke="#78dfc2" strokeWidth="2" fill="none"/>
      <text x="64" y="242">1</text><text x="240" y="242">Toss number</text><text x="445" y="242">{a}</text>
    </svg>
    <div className="dis-tools"><button onClick={()=>set([a,b,c%1000+1])}>Draw fresh sample</button></div>
  </>
}
