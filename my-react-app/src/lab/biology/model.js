export const topics = {
  "microscope": {
    "prompt": "With the same eyepiece, what happens to the width of the visible field as the objective goes from 4× to 40×?",
    "correct": 0
  },
  "cell-atlas": {
    "prompt": "Switch from the animal cell to a green leaf cell. How does the number of chloroplasts shown change?",
    "correct": 2
  },
  "photosynthesis": {
    "prompt": "Keep the carbon supply high and increase light from 20 to 80 units. What happens to the model’s gross photosynthesis rate?",
    "correct": 2
  },
  "punnett": {
    "prompt": "In a simple dominant trait, change Aa × Aa to Aa × aa. What happens to the chance of aa?",
    "correct": 2
  },
  "division": {
    "prompt": "Compare the final cells from mitosis and meiosis. What happens to the chromosome count per cell when switching to meiosis?",
    "correct": 0
  },
  "ecosystem": {
    "prompt": "Start with 40 rabbits and space for 100. Increase foxes from 0 to 6. What happens to the number of rabbits after one season?",
    "correct": 0
  }
}
const targets = {
  microscope: [{slide:0, objective:4},{slide:0, objective:40},{}],
  'cell-atlas': [{plant:0, part:0},{plant:1, part:0},{plant:1, part:3}],
  photosynthesis: [{light:20, carbon:80},{light:80, carbon:80},{}],
  punnett: [{first:1,second:1},{first:1,second:2},{}],
  division: [{meiosis:0,step:2},{meiosis:1,step:3},{meiosis:1,step:2}],
  ecosystem: [{capacity:100,foxes:0},{capacity:100,foxes:6},{}],
}

export function meetsGoal(id, rows, x) {
  if (rows.length>=3) return false
  if (id==='microscope' && Math.abs(x.focus - (x.slide ? 65 : 45)) > 3) return false
  if (rows.length===2 && id==='photosynthesis' && x.carbon===80) return false
  if (rows.length===2 && id==='ecosystem' && x.capacity===100) return false
  const keys = Object.keys(targets[id][0])
  if (rows.some(r=>keys.every(k=>x[k]===r[k]))) return false
  return Object.entries(targets[id][rows.length]).every(([k,value])=>x[k]===value)
}

export function initial(id) {
  if (id==='microscope') return {slide:0,objective:4,focus:26}
  if (id==='cell-atlas') return {plant:0,part:1}
  if (id==='division') return {meiosis:0,step:0}
  return {...targets[id][0]}
}

export const parts = [
  ['Nucleus','Holds most of the cell’s genetic information.'],
  ['Membrane','Regulates exchange with the surroundings.'],
  ['Mitochondrion','Helps release usable energy through respiration.'],
  ['Chloroplast','Captures light energy in this green leaf cell.'],
  ['Central vacuole','Stores water and helps keep this cell firm.'],
  ['Cell wall','A rigid layer outside the membrane that supports the plant cell.'],
]
export const slides = ['Leaf','Animal']
export const diameter = objective => 18000/objective
export const focusError = x => Math.abs(x.focus - (x.slide ? 65 : 45))
export const rate = (l,c) => 100*l/(l+25)*c/(c+30)
export const parents = ['AA','Aa','aa']
export function offspring({first,second}) {
  return [...parents[first]].flatMap(a => [...parents[second]].map(b => [a,b].sort().join('')))
}
export function population({capacity,foxes}) {
  const values=[40]
  for (let i=0;i<12;i++) {
    const n=values[i]
    values.push(n + 0.4*n*(1-n/capacity) - 0.03*foxes*n)
  }
  return values
}
export function division({meiosis,step}) {
  const names = ['Starting cell','DNA copied',meiosis?'Meiosis I complete':'Mitosis complete','Meiosis II complete']
  const cells = step<2 ? 1 : step===2 ? 2 : 4
  const chromosomes = meiosis && step>=2 ? 1 : 2
  const doubled = step===1 || (meiosis && step===2)
  return {name:names[step],cells,chromosomes,doubled,chromatids:chromosomes*(doubled?2:1)}
}
export function reading(id,x) {
  switch (id) {
    case 'microscope': return {Slide:slides[x.slide], 'Objective (×)':x.objective, 'Total (×)':10*x.objective, 'Field (µm)':diameter(x.objective)}
    case 'cell-atlas': return {Cell:x.plant?'Leaf':'Animal',Structure:parts[x.part][0],'Chloroplasts shown':x.plant?4:0}
    case 'photosynthesis': return {Light:x.light,Carbon:x.carbon,'Rate index':+rate(x.light,x.carbon).toFixed(2)}
    case 'punnett': return {First:parents[x.first],Second:parents[x.second],'Chance of aa (%)':offspring(x).filter(p=>p==='aa').length*25}
    case 'division': {
      const d=division(x)
      return {Stage:d.name,Cells:d.cells,'Chromosomes/cell':d.chromosomes,'Chromatids/cell':d.chromatids}
    }
    case 'ecosystem': {
      const ns=population(x)
      return {Capacity:x.capacity,Foxes:x.foxes,'Season 1':+ns[1].toFixed(2),'Season 12':+ns[12].toFixed(2)}
    }
    default: throw new RangeError('Unknown investigation')
  }
}
