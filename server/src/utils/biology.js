// Validate only the inputs needed to reproduce the three observations.
const targets = {
  microscope: [{slide:0, objective:4},{slide:0, objective:40},{}],
  'cell-atlas': [{plant:0, part:0},{plant:1, part:0},{plant:1, part:3}],
  photosynthesis: [{light:20, carbon:80},{light:80, carbon:80},{}],
  punnett: [{first:1,second:1},{first:1,second:2},{}],
  division: [{meiosis:0,step:2},{meiosis:1,step:3},{meiosis:1,step:2}],
  ecosystem: [{capacity:100,foxes:0},{capacity:100,foxes:6},{}],
}

function meetsGoal(id, rows, x) {
  if (id==='microscope' && Math.abs(x.focus - (x.slide ? 65 : 45)) > 3) return false
  if (rows.length===2 && id==='photosynthesis' && x.carbon===80) return false
  if (rows.length===2 && id==='ecosystem' && x.capacity===100) return false
  const keys = Object.keys(targets[id][0])
  if (rows.some(r=>keys.every(k=>x[k]===r[k]))) return false
  return Object.entries(targets[id][rows.length]).every(([k,value])=>x[k]===value)
}

const fields = {
  microscope: {slide:[0,1], objective:[4,10,40], focus:[0,100]},
  'cell-atlas': {plant:[0,1], part:[0,5]},
  photosynthesis: {light:[0,100], carbon:[0,100]},
  punnett: {first:[0,2],second:[0,2]},
  division: {meiosis:[0,1],step:[0,3]},
  ecosystem: {capacity:[50,200],foxes:[0,10]},
}

const isBiologyLab = id => Object.hasOwn(fields,id)
function readBiology(id, book) {
  if (!isBiologyLab(id) || !['Increases','Decreases','Stays the same'].includes(book?.prediction) ||
      typeof book.conclusion !== 'string' || !book.conclusion.trim() || book.conclusion.length > 2000 ||
      !Array.isArray(book.rows) || book.rows.length!==3) return null
  const rows = []
  for (const raw of book.rows) {
    const row = {}
    for (const [key,range] of Object.entries(fields[id])) {
      const n = raw?.[key]
      if (!Number.isInteger(n) || (range.length===3 ? !range.includes(n) : n<range[0] || n>range[1])) return null
      row[key]=n
    }
    if (!meetsGoal(id,rows,row)) return null
    rows.push(row)
  }
  return {prediction:book.prediction, conclusion:book.conclusion.trim(), rows}
}
module.exports = { readBiology, isBiologyLab }
