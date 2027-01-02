import test from 'node:test'
import assert from 'node:assert/strict'
import server from '../src/utils/biology.js'
import { topics, meetsGoal, reading, diameter, rate, offspring, division, population } from '../../my-react-app/src/lab/biology/model.js'

const trials = {
  microscope:[{slide:0,objective:4,focus:45},{slide:0,objective:40,focus:46},{slide:1,objective:40,focus:65}],
  'cell-atlas':[{plant:0,part:0},{plant:1,part:0},{plant:1,part:3}],
  photosynthesis:[{light:20,carbon:80},{light:80,carbon:80},{light:80,carbon:10}],
  punnett:[{first:1,second:1},{first:1,second:2},{first:0,second:0}],
  division:[{meiosis:0,step:2},{meiosis:1,step:3},{meiosis:1,step:2}],
  ecosystem:[{capacity:100,foxes:0},{capacity:100,foxes:6},{capacity:60,foxes:6}]
}

for (const id of Object.keys(topics)) {
  test(id+' requires three appropriate observations and a reflection',()=>{
    const rows=trials[id]
    const book={prediction:'Decreases',rows,conclusion:'I revised my answer.'}
    assert.deepEqual(server.readBiology(id,book),book)
    for(const [i,row] of rows.entries()){
      assert.ok(meetsGoal(id,rows.slice(0,i),row))
      assert.ok(Object.values(reading(id,row)).every(v=>typeof v==='string'||Number.isFinite(v)))
    }
    assert.equal(server.readBiology(id,{...book,conclusion:' '}),null)
    assert.equal(server.readBiology(id,{...book,rows:rows.slice(0,2)}),null)
    assert.equal(server.readBiology(id,{...book,rows:[rows[0],rows[1],rows[1]]}),null)
    assert.equal(server.readBiology(id,{...book,rows:[rows[1],rows[0],rows[2]]}),null)
    assert.equal(server.readBiology(id,{...book,rows:[rows[0],rows[1],{}]}),null)
  })
}
test('field diameter scales inversely and a blurred observation is rejected',()=>{
  assert.equal(diameter(4),4500)
  assert.equal(diameter(40),450)
  assert.equal(meetsGoal('microscope',[],{slide:0,objective:4,focus:10}),false)
  const rows=trials.microscope.map(r=>({...r,focus:0}))
  assert.equal(server.readBiology('microscope',{rows,prediction:'Increases',conclusion:'Test'}),null)
})
test('light and carbon responses are bounded and saturating',()=>{
  assert.equal(rate(0,90),0)
  assert.equal(rate(75,0),0)
  assert.ok(rate(80,80)>rate(20,80))
  assert.ok(rate(100,80)-rate(80,80)<rate(20,80))
})
test('all nine flower crosses give four equally weighted outcomes',()=>{
  for(let first=0;first<=2;first++) for(let second=0;second<=2;second++){
    const genotypes=offspring({first,second})
    assert.equal(genotypes.length,4)
    assert.equal(genotypes.filter(g=>g==='aa').length,first*second)
    assert.deepEqual(genotypes.sort(),offspring({first:second,second:first}).sort())
  }
})
test('chromatids are conserved after copying through both divisions',()=>{
  for(const meiosis of [0,1]) for(let step=1;step<=2+meiosis;step++){
    const d=division({meiosis,step})
    assert.equal(d.chromatids*d.cells,4)
  }
  assert.equal(division({meiosis:1,step:3}).chromosomes,1)
})
test('foxes reduce first season growth and counts stay bounded',()=>{
  assert.equal(population(trials.ecosystem[0])[1],49.6)
  assert.ok(Math.abs(population(trials.ecosystem[1])[1]-42.4)<1e-9)
  for(let capacity=50;capacity<=200;capacity++) for(let foxes=0;foxes<=10;foxes++)
    assert.ok(population({capacity,foxes}).every(n=>n>=0 && n<=capacity))
})
