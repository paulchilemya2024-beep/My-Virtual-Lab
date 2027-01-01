export const elements = `H Hydrogen He Helium Li Lithium Be Beryllium B Boron C Carbon N Nitrogen O Oxygen F Fluorine Ne Neon
Na Sodium Mg Magnesium Al Aluminium Si Silicon P Phosphorus S Sulfur Cl Chlorine Ar Argon
K Potassium Ca Calcium Sc Scandium Ti Titanium V Vanadium Cr Chromium Mn Manganese Fe Iron Co Cobalt Ni Nickel Cu Copper Zn Zinc Ga Gallium Ge Germanium As Arsenic Se Selenium Br Bromine Kr Krypton
Rb Rubidium Sr Strontium Y Yttrium Zr Zirconium Nb Niobium Mo Molybdenum Tc Technetium Ru Ruthenium Rh Rhodium Pd Palladium Ag Silver Cd Cadmium In Indium Sn Tin Sb Antimony Te Tellurium I Iodine Xe Xenon
Cs Caesium Ba Barium La Lanthanum Ce Cerium Pr Praseodymium Nd Neodymium Pm Promethium Sm Samarium Eu Europium Gd Gadolinium Tb Terbium Dy Dysprosium Ho Holmium Er Erbium Tm Thulium Yb Ytterbium Lu Lutetium
Hf Hafnium Ta Tantalum W Tungsten Re Rhenium Os Osmium Ir Iridium Pt Platinum Au Gold Hg Mercury Tl Thallium Pb Lead Bi Bismuth Po Polonium At Astatine Rn Radon
Fr Francium Ra Radium Ac Actinium Th Thorium Pa Protactinium U Uranium Np Neptunium Pu Plutonium Am Americium Cm Curium Bk Berkelium Cf Californium Es Einsteinium Fm Fermium Md Mendelevium No Nobelium Lr Lawrencium
Rf Rutherford Db Dubnium Sg Seaborgium Bh Bohrium Hs Hassium Mt Meitnerium Ds Darmstadtium Rg Roentgenium Cn Copernicium Nh Nihonium Fl Flerovium Mc Moscovium Lv Livermorium Ts Tennessine Og Oganesson`.match(/[A-Z][a-z]? [A-Za-z]+/g).map((pair,i)=>{
  const z=i+1
  const period=[2,10,18,36,54,86,118].findIndex(end=>z<=end)+1
  const col=z-[0,2,10,18,36,54,86][period-1]
  const detached=period>=6 && col>=3 && col<=17
  const group=detached?null:col<=2 && z!==2?col:col+[16,10,10,0,0,-14,-14][period-1]
  const [symbol,name]=pair.split(' ')
  return {z,symbol,name,period,group,column:group??col,row:detached?period+3:period}
})

export const molecules=[
  ['Water','H₂O','Bent',104.5,'O','H',2],
  ['Carbon dioxide','CO₂','Linear',180,'C','O',2],
  ['Methane','CH₄','Tetrahedral',109.47,'C','H',4],
  ['Ammonia','NH₃','Trigonal pyramidal',107,'N','H',3],
]
export const rad = n=>n*Math.PI/180
export function directions(i) {
  const [,,,angle,,,count]=molecules[i]
  if (count===2) return [-1,1].map(sign=>[sign*Math.sin(rad(angle/2)),Math.cos(rad(angle/2)),0])
  if (count===4) return [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>v.map(n=>n/Math.sqrt(3)))
  const y=Math.sqrt((1+2*Math.cos(rad(angle)))/3)
  const r=Math.sqrt(1-y*y)
  return [0,120,240].map(phi=>[r*Math.cos(rad(phi)),y,r*Math.sin(rad(phi))])
}

export const equations=[
  ['H₂','O₂','H₂O','H','O',2,2,2,1],
  ['N₂','H₂','NH₃','N','H',2,2,1,3],
  ['Al','O₂','Al₂O₃','Al','O',1,2,2,3],
]
export function counts([i,a,b,c]) {
  const [,,,x,y,n,m,p,q]=equations[i]
  return [[x,a*n,c*p],[y,b*m,c*q]]
}
export const round=n=>Number(n.toFixed(4))
export const pressure=(litres,kelvin)=>8.314*kelvin/litres
export function heat([cold,hot,t1,t2]) {
  const final=(cold*t1+hot*t2)/(cold+hot)
  return {final,q:cold*4.184*(final-t1)}
}
export function yieldOf([h,o]) {
  const extent=Math.min(h/2,o)
  return {water:2*extent,h:h-2*extent,o:o-extent,limit:h===2*o?'Exact ratio':h<2*o?'H₂':'O₂'}
}
export const stages=['2x + 3 = 11','2x = 8','x = 4']
export const sides=([step,x])=>[[2*x+3,11],[2*x,8],[x,4]][step]
export function triangle([b,h,x]) {
  return {area:b*h/2,perimeter:b+Math.hypot(h,x)+Math.hypot(h,b-x)}
}
// A reproducible sequence lets a saved class observation be replayed.
export function sample([n,chance,seed]) {
  let state=seed*100003, heads=0
  const trail=[]
  for(let i=1;i<=n;i++) {
    state=(Math.imul(state,1664525)+1013904223)>>>0
    if (state/4294967296<chance/100) heads++
    trail.push(100*heads/i)
  }
  return {heads,trail,expected:n*chance/100,sd:Math.sqrt(n*chance/100*(1-chance/100))}
}
export function reading(id,v) {
  const [a,b,c,d]=v
  switch(id) {
    case 'periodic': {
      const e=elements[a-1]
      return {Element:e.name,Symbol:e.symbol,Protons:a,Period:e.period,Group:e.group??(e.period===6?'Lanthanide':'Actinide')}
    }
    case 'molecules': {
      const [name,formula,shape,angle]=molecules[a]
      return {Molecule:name,Formula:formula,Shape:shape,'Angle (°)':angle}
    }
    case 'balancing': {
      const [x,y,z]=equations[a]
      return {Equation:b+' '+x+' + '+c+' '+y+' → '+d+' '+z, ...Object.fromEntries(counts(v).map(([s,l,r],i)=>['Atom '+(i+1)+' left/right',s+' '+l+' / '+r]))}
    }
    case 'gas-laws': return {'Volume (L)':a,'Temperature (K)':b,'Pressure (kPa)':round(pressure(a,b))}
    case 'calorimetry': {
      const {final,q}=heat(v)
      return {'Cool (g)':a,'Warm (g)':b,'Cool (°C)':c,'Warm (°C)':d,'Final (°C)':round(final),'Heat gained (J)':round(q)}
    }
    case 'stoichiometry': {
      const r=yieldOf(v)
      return {'H₂ mol':a,'O₂ mol':b,Limiting:r.limit,'H₂ left':r.h,'O₂ left':r.o,'H₂O mol':r.water}
    }
    case 'algebra': return {Equation:stages[a],Left:sides(v)[0],Right:sides(v)[1],x:b}
    case 'unit-circle': return {'Angle (°)':a,Radians:round(rad(a)),Cosine:round(Math.cos(rad(a))),Sine:round(Math.sin(rad(a)))}
    case 'vectors': return {Ax:a,Ay:b,Bx:c,By:d,'Sum x':a+c,'Sum y':b+d,Length:round(Math.hypot(a+c,b+d))}
    case 'probability': {
      const r=sample(v)
      return {Tosses:a,'Chance (%)':b,Sample:c,Expected:r.expected,Heads:r.heads,'Observed (%)':round(100*r.heads/a),'Count SD':round(r.sd)}
    }
    case 'matrices': return {a,b,c,d,Determinant:a*d-b*c,Area:Math.abs(a*d-b*c)}
    case 'geometry': return {Base:a,Height:b,Apex:c,Perimeter:round(triangle(v).perimeter),Area:triangle(v).area}
    default: throw new RangeError('Unknown discovery')
  }
}
