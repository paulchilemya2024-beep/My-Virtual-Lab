import { duration, fmt, solve } from './model.js'

function Arrow({x,y,dx,dy,color,label}) {
  const length = Math.hypot(dx,dy)
  if (length < 0.01) return null
  return <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${Math.atan2(dy,dx)*180/Math.PI})`} fill={color}>
      <path d={'M0 0H'+length} stroke={color} strokeWidth="3" />
      <path d={`M${length} 0l-9 -5v10Z`} />
    </g>
    <text x={dx + (dy ? 28 : 0)} y={dy-9} fill={color}>{label}</text>
  </g>
}
function Cart({x, color, label}) {
  return <g transform={`translate(${x} 116)`}>
    <rect x="-23" y="-32" width="46" height="32" rx="6" fill={color}/>
    <text y="-11" fill="#102139">{label}</text>
    {[-14,14].map(cx => <circle key={cx} cx={cx} cy="4" r="6" fill="#bad2ea" />)}
  </g>
}

function Network({x}) {
  const resistor = (cx,cy,name,value) => <g transform={`translate(${cx} ${cy})`}>
    <rect x="-45" y="-16" width="90" height="32" rx="5" fill="#ffe1a0"/>
    <text y="5" fill="#122236">{name} {value} Ω</text>
  </g>
  return <g>
    <path d={'M65 150V48H405V150H253 M217 150H65'+(x.parallel?' M65 100H405':'')} fill="none" stroke="#76e4cd" strokeWidth="3"/>
    <path d="M217 127v46 M253 138v24" stroke="#fff" strokeWidth="4"/>
    <text x="192" y="144">+</text><text x="275" y="144">−</text>
    <text x="235" y="194">{x.volts} V</text>
    {resistor(x.parallel?235:153,48,'R₁',x.r1)}
    {resistor(x.parallel?235:318,x.parallel?100:48,'R₂',x.r2)}
    {x.parallel && [65,405].map(cx => <circle key={cx} cx={cx} cy="100" r="6" fill="#fff"/>)}
    <text x="235" y="19">{x.parallel?'Two paths':'One path'}</text>
  </g>
}

export default function Scene({id,x,m,t,weight,normal}) {
  const pos = id==='newton' ? 235 + m.pos*5 : 235 + (m.pos || 0)*450
  const motion = ['newton','springs','collisions'].includes(id)
  const end = duration(id,x)
  const chart = motion && id !== 'collisions'
  const scale = id === 'newton' ? 32 : 0.3
  const points = chart && Array.from({length:101},(_,i) =>
    (52+i*3.8)+','+(210-36*solve(id,x,end*i/100).pos/scale)).join(' ')
  return <svg className="phys-scene" viewBox={chart?'0 0 470 278':'0 0 470 224'} role="img"
    aria-label={id.replaceAll('-',' ')+' model. Numerical values are listed below.'}>
    {motion && <path d="M20 127H450" stroke="#869fb5" strokeWidth="2"/>}
    {id==='newton' && <>
      <text x="235" y="24">Left {x.opposing} N · Net {m.f} N · Right {x.push} N</text>
      <Cart x={pos} color="#64dec7" label={x.mass+' kg'}/>
      <Arrow x={235} y={56} dx={x.push*10} dy={0} color="#64dec7" label=""/>
      <Arrow x={235} y={56} dx={-x.opposing*10} dy={0} color="#ffbd70" label=""/>
    </>}
    {id==='force-diagram' && <>
      <rect x="208" y="90" width="44" height="40" rx="6" fill="#627791"/>
      <path d="M104 131H356 M230 110H400" stroke="#94a9bd" strokeDasharray="4 5"/>
      <Arrow x={230} y={110} dx={m.fx*1.9} dy={-m.fy*1.9} color="#feca75" label=""/>
      {weight && <Arrow x={230} y={110} dx={0} dy={m.weight*1.9} color="#ff9c9c" label=""/>}
      {normal>0 && <Arrow x={230} y={110} dx={0} dy={-normal*1.9} color="#63e1cb" label=""/>}
      <text x="75" y="55">{x.angle}° above</text><text x="75" y="75">horizontal</text>
      <text x="235" y="220">Gold pull · green support · red weight</text>
    </>}
    {id==='resistor-network' && <Network x={x}/>}
    {id==='collisions' && <>
      <text x="235" y="35">{t < m.hit?'Approach':'After impact'} · impact at {fmt(m.hit)} s</text>
      <Cart x={181+m.left*34} color="#67ddc9" label="A"/>
      <Cart x={227+m.right*34} color="#ffc573" label="B"/>
      <text x="235" y="158">Kinetic energy remaining</text>
      <rect x="85" y="174" width="300" height="13" fill="#475d75" rx="5"/>
      <rect x="85" y="174" width={300*(t<m.hit?1:m.metrics['Final KE (J)']/m.metrics['Initial KE (J)'])} height="13" fill="#67ddc9" rx="5"/>
    </>}
    {id==='springs' && <>
      <text x="235" y="28">Equilibrium at x = 0 · gold arrow shows force</text>
      <path d="M235 45V145" stroke="#91a9bf" strokeDasharray="4 5"/>
      <path d="M26 65V127" stroke="#91a9bf" strokeWidth="8"/>
      <polyline points={Array.from({length:27},(_,i)=>(30+(pos-53)*i/26)+','+(i===0||i===26?100:i%2?90:110)).join(' ')} stroke="#ffca70" strokeWidth="3" fill="none"/>
      <Cart x={pos} color="#64dec7" label={x.mass+' kg'}/>
      <Arrow x={pos} y={63} dx={-m.pos*280} dy={0} color="#ffca70" label=""/>
    </>}
    {chart && <>
      <text x="235" y="163">Position (m) vs time (s)</text>
      <path d="M52 172V248 M52 210H432" stroke="#849ab0"/>
      <text x="27" y="182">{scale}</text><text x="27" y="247">−{scale}</text>
      <polyline points={points} fill="none" stroke="#6be0cd" strokeWidth="2.5"/>
      <circle cx={52+380*t/end} cy={210-36*m.pos/scale} r="5" fill="#ffc56c"/>
      <text x="52" y="267">0</text><text x="430" y="267">{fmt(end)}</text>
    </>}
  </svg>
}
