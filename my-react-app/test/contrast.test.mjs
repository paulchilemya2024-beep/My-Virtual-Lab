import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8').trimStart()
const palettes = {}
for (const [,theme,block] of css.matchAll(/^:root(?:\[data-theme="(\w+)"\])?\s*\{([^{}]+)\}/gm)) {
  const palette = palettes[theme || 'default'] ??= {}
  for (const [,name,value] of block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)) palette[name]=value
}
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255)
    .map(v=>v<=0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4)
  return rgb[0]*0.2126 + rgb[1]*0.7152 + rgb[2]*0.0722
}
function check(a,b) {
  const [lo,hi]=[luminance(a),luminance(b)].sort((x,y)=>x-y)
  const ratio=(hi+0.05)/(lo+0.05)
  assert.ok(ratio>=4.5, a+' on '+b+' has a ratio of '+ratio.toFixed(2))
}
for(const theme of ['default','ocean','sunset','plum','midnight']) {
  test(theme+' text and button colour pairs',()=>{
    assert.ok(palettes[theme])
    const p={...palettes.default,...palettes[theme]}
    for(const ink of ['ink','muted','accent-text','accent-end','negative-text','positive-text'])
      for(const background of ['white','surface']) check(p[ink],p[background])
    for(const edge of ['action-start','action-end']) check(p['on-action'],p[edge])
  })
}
test('subject tags have contrasting text and solid backgrounds',()=>{
  const tags=[...css.matchAll(/\.lab-card \.tag\.subj-\w+, \.chip-subject\.subj-\w+ \{ background: (#[\da-f]+); color: (#[\da-f]+);/g)]
  assert.equal(tags.length,4)
  for(const [,bg,fg] of tags) check(fg,bg)
})
