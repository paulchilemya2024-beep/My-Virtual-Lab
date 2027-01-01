// Each entry holds the controls, followed by required observations.
// Controls contain label, minimum, maximum, initial value and optional step.
const plans = {
  'periodic': [[["Atomic number",1,118,11]],[11],[19]],
  'molecules': [[["Molecule",0,3,0]],[0],[1]],
  'balancing': [[["Equation",0,2,0],["First coefficient",1,6,1],["Second coefficient",1,6,1],["Product coefficient",1,6,1]],[0,2,1,2],[1,1,3,2],[2,4,3,2]],
  'gas-laws': [[["Volume (L)",5,40,10],["Temperature (K)",200,500,300,10]],[10,300],[20,300]],
  'calorimetry': [[["Cool mass (g)",50,400,100,10],["Warm mass (g)",50,400,100,10],["Cool (°C)",5,40,20],["Warm (°C)",45,95,80]],[100,100,20,80],[100,200,20,80]],
  'stoichiometry': [[["H₂ (mol)",1,12,2],["O₂ (mol)",1,6,2]],[2,2],[4,2]],
  'algebra': [[["Operation",0,2,0],["Test value of x",-5,10,1]],[0,4],[1,4],[2,4]],
  'unit-circle': [[["Angle (°)",0,360,30]],[30],[90]],
  'vectors': [[["A horizontal",-5,5,3],["A vertical",-5,5,0],["B horizontal",-5,5,0],["B vertical",-5,5,4]],[3,0,0,4],[3,0,4,0]],
  'probability': [[["Tosses",10,1000,20,10],["Heads chance (%)",0,100,50,5],["Sample",1,1000,1]],[20,50,1],[200,50,1]],
  'matrices': [[["a",-3,3,1],["b",-3,3,0],["c",-3,3,0],["d",-3,3,1]],[1,0,0,1],[2,0,0,1]],
  'geometry': [[["Base",1,10,6],["Height",1,8,4],["Apex position",-2,12,3]],[6,4,3],[6,4,6]],
}

function accepts(id, rows, values) {
  if (!Object.hasOwn(plans,id) || rows.length>=3 || !Array.isArray(values)) return false
  const [fields,...required]=plans[id]
  if (values.length!==fields.length || !fields.every(([,min,max,,step=1],i)=>
    Number.isInteger(values[i]) && values[i]>=min && values[i]<=max && (values[i]-min)%step===0)) return false
  const same=sample=>sample.every((n,i)=>n===values[i])
  if (rows.some(same)) return false
  if (required[rows.length]) return same(required[rows.length])
  if (id==='gas-laws') return values[1]!==300
  if (id==='calorimetry') return values[2]!==20 || values[3]!==80
  if (id==='probability') return values[1]!==50 || values[2]!==1
  if (id==='geometry') return values[0]!==6 || values[1]!==4
  return true
}

const isDiscovery = id=>Object.hasOwn(plans,id)
function readDiscovery(id, book) {
  if (!isDiscovery(id) || !['Decreases','Stays the same','Increases'].includes(book?.prediction) ||
      typeof book.conclusion!=='string' || !book.conclusion.trim() || book.conclusion.length>2000 ||
      !Array.isArray(book.rows) || book.rows.length!==3) return null
  const rows=[]
  for (const values of book.rows) {
    if (!accepts(id,rows,values)) return null
    rows.push([...values])
  }
  return {prediction:book.prediction,rows,conclusion:book.conclusion.trim()}
}
module.exports={isDiscovery,readDiscovery,plans}
