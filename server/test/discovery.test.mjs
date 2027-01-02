import test from 'node:test'
import assert from 'node:assert/strict'
import server from '../src/utils/discovery.js'
import { plans, accepts } from '../../my-react-app/src/lab/discovery/plans.js'
import { discoveries } from '../../my-react-app/src/lab/discovery/topics.js'
import { elements, directions, molecules, counts, pressure, heat, yieldOf, sides, sample, reading, triangle } from '../../my-react-app/src/lab/discovery/model.js'

const extra = {
  periodic:[18],molecules:[2],'gas-laws':[20,350],calorimetry:[100,200,25,80],stoichiometry:[6,2],
  'unit-circle':[150],vectors:[3,0,-3,0],probability:[200,50,2],matrices:[-1,0,0,1],geometry:[8,4,6],
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' versus '+b)

test('the standalone API and client agree on all twelve plans',()=>{
  assert.deepEqual(server.plans,plans)
  assert.equal(Object.keys(discoveries).length,12)
  assert.deepEqual(Object.keys(discoveries),Object.keys(plans))
})

for (const [id,[fields,first,second,third]] of Object.entries(plans)) {
  test(id+' validates the three readings and rejects missing or invalid evidence',()=>{
    const rows=[first,second,third||extra[id]]
    const book={prediction:'Increases',rows,conclusion:'My comparison'}
    for (const [i,row] of rows.entries()) {
      assert.ok(accepts(id,rows.slice(0,i),row))
      assert.deepEqual(Object.keys(reading(id,row)),Object.keys(reading(id,first)))
      assert.ok(Object.values(reading(id,row)).every(n=>typeof n==='string' || Number.isFinite(n)))
    }
    assert.deepEqual(server.readDiscovery(id,book),book)
    for (const bad of [[],[first,second],[second,first,rows[2]],[first,second,second],[first,second,fields.map(f=>f[2]+1)],[first,second,null]])
      assert.equal(server.readDiscovery(id,{...book,rows:bad}),null)
    assert.equal(server.readDiscovery(id,{...book,conclusion:'  '}),null)
  })
}

test('118 elements occupy distinct cells, sodium and potassium share group 1',()=>{
  assert.equal(elements.length,118)
  assert.equal(new Set(elements.map(e=>e.symbol)).size,118)
  assert.equal(new Set(elements.map(e=>e.column+':'+e.row)).size,118)
  assert.equal(elements[1].group,18)
  assert.equal(elements[10].group,1)
  assert.equal(elements[18].group,1)
  assert.equal(elements[117].symbol,'Og')
})
test('3D bond directions reproduce each reference angle within 0.01 degrees',()=>{
  molecules.forEach((m,i)=>{
    const vs=directions(i)
    assert.equal(vs.length,m[6])
    vs.forEach((v,j)=>{
      close(Math.hypot(...v),1)
      for(const other of vs.slice(j+1)){
        const dot=v.reduce((sum,x,k)=>sum+x*other[k],0)
        assert.ok(Math.abs(Math.acos(dot)*180/Math.PI-m[3])<0.01)
      }
    })
  })
})
test('three balanced equations use the smallest coefficients',()=>{
  for(const row of plans.balancing.slice(1)) {
    for(const [,left,right] of counts(row)) assert.equal(left,right)
    assert.ok(![2,3,5].some(k=>row.slice(1).every(n=>n%k===0)))
  }
  assert.equal(accepts('balancing',[],[0,4,2,4]),false)
})
test('gas law, thermal energy conservation and mole conservation',()=>{
  close(pressure(10,300),2*pressure(20,300))
  close(pressure(10,300),pressure(20,600))
  const {final,q}=heat([100,200,20,80])
  close(final,60)
  close(q,200*4.184*(80-final))
  for(let h=1;h<=12;h++) for(let o=1;o<=6;o++){
    const r=yieldOf([h,o])
    close(h,r.water+r.h)
    close(2*o,r.water+2*r.o)
    assert.equal(r.o*r.h,0)
  }
})
test('all three algebra stages preserve the same unique solution',()=>{
  for(let stage=0;stage<=2;stage++) for(let x=-5;x<=10;x++){
    const [l,r]=sides([stage,x])
    assert.equal(l===r,x===4)
  }
})
test('unit circle, vector cancellation, determinant and triangle invariants',()=>{
  for (let n=0;n<=360;n++){
    const {Cosine,Sine}=reading('unit-circle',[n])
    assert.ok(Math.abs(Cosine**2+Sine**2-1)<.0002)
  }
  close(reading('vectors',[3,0,0,4]).Length,5)
  close(reading('vectors',[3,1,-3,-1]).Length,0)
  close(reading('matrices',[0,-1,1,0]).Area,1)
  close(reading('matrices',[1,2,1,2]).Area,0)
  close(reading('matrices',[-1,0,0,1]).Determinant,-1)
  close(triangle([6,4,-2]).area,triangle([6,4,9]).area)
})
test('sample replay, prefix consistency and probability extremes',()=>{
  assert.deepEqual(sample([20,50,1]).trail,sample([200,50,1]).trail.slice(0,20))
  assert.equal(sample([1000,0,1]).heads,0)
  assert.equal(sample([1000,100,1]).heads,1000)
  assert.equal(sample([200,50,1]).expected,100)
  assert.notDeepEqual(sample([20,50,1]).trail,sample([20,50,2]).trail)
})
