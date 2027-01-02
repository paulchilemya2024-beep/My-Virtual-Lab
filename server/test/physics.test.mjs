import test from 'node:test'
import assert from 'node:assert/strict'
import { solve, labs, required, table, choices, initial } from '../../my-react-app/src/lab/physics/model.js'
import server from '../src/utils/physics.js'

const close = (a,b) => assert.ok(Math.abs(a-b)<1e-9, a+' != '+b)
const extra = {newton:{push:10}, 'force-diagram':{angle:90}, 'resistor-network':{volts:3},collisions:{bounce:50},springs:{mass:2}}
for (const id of Object.keys(labs)) {
  test(id+' supports a controlled pair and one independent trial',()=>{
    const rows = [initial(id),required(id,1),{...initial(id),...extra[id]}]
    if (id==='force-diagram') for (const row of rows) row.normal=Number(solve(id,row).support.toFixed(1))
    const book = { rows, prediction:choices[0], conclusion:'My prediction was a starting idea.' }
    assert.deepEqual(server.readInvestigation(id,book),book)
    assert.equal(table(id,rows).length,4)
    assert.equal(server.readInvestigation(id,{...book,rows:rows.slice(0,2)}),null)
    assert.equal(server.readInvestigation(id,{...book,rows:[rows[1],rows[0],rows[2]]}),null)
    assert.equal(server.readInvestigation(id,{...book,rows:[rows[0],rows[1],rows[1]]}),null)
    assert.equal(server.readInvestigation(id,{...book,conclusion:' '}),null)
    assert.equal(server.readInvestigation(id,{...book,rows:[rows[0],rows[1],{}]}),null)
    if (id==='force-diagram') {
      rows[1].normal=20
      assert.equal(server.readInvestigation(id,book),null)
    }
    const change = solve(id,rows[1]).value-solve(id,rows[0]).value
    assert.equal(Math.sign(change)+1,labs[id].correct)
  })
}

test('cart motion from rest and balanced pushes',()=>{
  const x = initial('newton')
  close(solve('newton',x,2).pos,8)
  close(solve('newton',{...x,opposing:8},2).velocity,0)
})
test('vertical support and projected force',()=>{
  const m=solve('force-diagram',required('force-diagram',1))
  close(m.fx,5)
  close(m.support+m.fy,20)
})
test('Kirchhoff current and voltage sums',()=>{
  const x={...initial('resistor-network'),r2:12}
  const s=solve('resistor-network',x)
  close(s.metrics['V₁ (V)']+s.metrics['V₂ (V)'],6)
  const p=solve('resistor-network',{...x,parallel:1})
  close(p.value,p.metrics['I₁ (A)']+p.metrics['I₂ (A)'])
  close(p.value,1.5)
})
test('momentum conserved, energy cannot grow and carts never cross',()=>{
  for(let m1=1;m1<=5;m1++) for(let m2=1;m2<=5;m2++) for(let bounce=0;bounce<=100;bounce++){
    const m=solve('collisions',{m1,m2,bounce,speed:5},1)
    close(m.value,5*m1)
    assert.ok(m.left<=m.right+1e-9)
    const a=m.metrics['Initial KE (J)'], b=m.metrics['Final KE (J)']
    assert.ok(b<=a+1e-9)
    if (bounce===100) close(a,b)
    if (!bounce) close(m.left,m.right)
  }
})
test('spring conserves energy and returns to equilibrium after a quarter cycle',()=>{
  const x=initial('springs'), start=solve('springs',x)
  const middle=solve('springs',x,start.value/4)
  close(middle.pos,0)
  close(start.metrics['Elastic (J)'],middle.metrics['Kinetic (J)'])
  close(start.value,2*solve('springs',required('springs',1)).value)
})

test('only the signed-in owner can access session history', async () => {
  const { default: ownHistory } = await import('../src/middleware/ownHistory.js')
  const res = { status: code => ({ json: () => code }) }
  const owner = { _id: { toString: () => 'student1' } }
  const run = (user,userId) => ownHistory({user,params:{userId}},res,()=>200)
  assert.equal(run(owner,'student1'),200)
  assert.equal(run(owner,'student2'),403)
  assert.equal(run(null,'student1'),403)
})
