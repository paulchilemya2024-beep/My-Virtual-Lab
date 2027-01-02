import { elements, heat, molecules, pressure, rad, yieldOf } from '../../lab/discovery/model.js'
import { lesson, aqua, gold, ink, mint, violet, dim } from './scene.js'

const periodic = lesson('periodic', 'Read the pattern in the periodic table', [
  ['Follow atomic number', 'Read from left to right across period three. Sodium starts at eleven protons. Each step adds one proton and changes the identity of the element. Where will you find chlorine?', 'Atomic number = proton count'],
  ['Travel down group one', 'Move down the first column from sodium to potassium. The proton count jumps from eleven to nineteen. Both neutral atoms have one outer electron, which helps explain their similar chemistry.', 'Na and K  ·  same group'],
  ['Compare neighbours', 'Now go across from sodium to magnesium. They share a period but belong to different groups. In the lab, find an element directly below magnesium. Which property would you expect it to share?', 'Columns are groups, rows are periods'],
], ({ box, label }, s, t) => {
  const rows = s === 1 ? [[3, 4], [11, 12], [19, 20]] : [[11, 12, 13, 14], [15, 16, 17, 18]]
  const focus = s === 1 ? (t < 0.5 ? 11 : 19) : 11 + Math.round(t * (s ? 1 : 7))
  rows.forEach((row, j) => row.forEach((z, i) => {
    const x = 170 + (i - (row.length - 1) / 2) * 75
    const y = 109 + (j - (rows.length - 1) / 2) * 49
    box(x - 34, y - 22, 68, 44, z === focus ? gold : '#244865')
    label(x, y, z + ' ' + elements[z - 1].symbol, z === focus ? ink : aqua, 17)
  }))
  label(170, 201, elements[focus - 1].name + '  ·  Group ' + elements[focus - 1].group, mint)
})

const shapes = lesson('molecules', 'Why is water bent?', [
  ['Build a water molecule', 'Oxygen forms bonds to two hydrogen atoms. Watch the two bonds grow from the central oxygen. The angle we measure is between these bonds, with oxygen at the vertex.', 'H₂O  ·  oxygen at the vertex'],
  ['Make room for lone pairs', 'Two lone pairs also occupy space around oxygen. Repulsion between electron regions helps explain why the bonds form a bent shape. The angle in water is about one hundred and four point five degrees.', 'Water  ·  bent  ·  104.5°'],
  ['Compare carbon dioxide', 'Now consider a different molecule. Carbon has two regions of bonding and no lone pairs on the central atom. The regions point in opposite directions. Rotate both models and compare their angles.', 'Carbon dioxide  ·  linear  ·  180°'],
], ({ path, dot, label }, s, t) => {
  const [, , , angle, centre, outer] = molecules[s === 2 ? 1 : 0]
  const cy = s === 2 ? 130 : 108
  const length = 50 + 60 * t
  for (const sign of [-1, 1]) {
    const x = 170 + sign * length * Math.sin(rad(angle / 2))
    const y = cy + length * Math.cos(rad(angle / 2))
    for (const offset of s === 2 ? [-4, 4] : [0]) path([[170, cy + offset], [x, y + offset]], dim, 4)
    dot(x, y, 19, aqua)
    label(x, y, outer, ink)
    if (s === 1) for (const dx of [-6, 6]) dot(170 + 34 * sign + dx, 67, 5 * t, violet)
  }
  dot(170, cy, 24, gold)
  label(170, cy, centre, ink, 22)
})

const balancing = lesson('balancing', 'Count atoms without changing molecules', [
  ['Audit both sides', 'Start with one hydrogen molecule and one oxygen molecule on the left. A single water molecule on the right accounts for both hydrogen atoms, but only one oxygen. Find the missing oxygen.', 'Oxygen counts  2 ≠ 1'],
  ['Match the oxygen', 'Put a two in front of water. That doubles every atom in the product. Oxygen now balances, but the right side has four hydrogen atoms. Which coefficient should change next?', 'Hydrogen counts  2 ≠ 4'],
  ['Match the hydrogen', 'Use two hydrogen molecules on the left. Now both sides contain four hydrogen and two oxygen atoms. Only coefficients changed. Try the same counting method with ammonia.', '2 H₂ + O₂ → 2 H₂O'],
], ({ dot, label, arrow }, s, t) => {
  label(170, 55, 'Hydrogen H     ·     Oxygen O')
  arrow(143, 125, 192, 125, mint)
  function atom(x, y, type, progress) {
    if (!progress) return
    dot(x, y, 15 * progress, type === 'H' ? aqua : gold)
    if (progress > 0.8) label(x, y, type, ink, 15)
  }
  for (const sign of [-1, 1]) {
    atom(47 + 16 * sign, 94, 'H', s === 0 ? t : 1)
    if (s === 2) atom(47 + 16 * sign, 156, 'H', t)
    atom(110, 125 + 16 * sign, 'O', 1)
  }
  for (let i = 0; i <= (s ? 1 : 0); i++) {
    const y = 98 + 66 * i, p = i && s === 1 ? t : 1
    atom(259, y, 'O', p)
    for (const sign of [-1, 1]) atom(259 + 26 * sign, y + 18, 'H', p)
  }
})

const gas = lesson('gas-laws', 'What happens when a gas expands?', [
  ['Watch the walls', 'Imagine one mole of gas at three hundred kelvin in a ten litre container. Molecules bounce off the walls. The combined effect of many tiny impacts produces pressure.', 'PV = nRT'],
  ['Give particles more space', 'Double the volume while holding temperature fixed. Particles travel farther between wall hits. With the same amount of gas, pressure drops to half its original value.', 'Double volume → half pressure'],
  ['Warm the gas', 'Hold the larger volume fixed. Heating increases average molecular speed. The walls receive stronger, more frequent impacts. Try changing temperature and volume together to keep pressure constant.', 'At fixed volume, P scales with T'],
], ({ box, dot, label }, s, t) => {
  const volume = s === 0 ? 10 : s === 1 ? 10 + 10 * t : 20
  const temp = s === 2 ? 300 + 100 * t : 300
  const w = volume * 13
  box(34, 70, w + 12, 114, aqua)
  box(39, 75, w + 2, 104, ink)
  const bounce = (v, range) => range - Math.abs(v % (range * 2) - range)
  const distance = 370 * t * (s === 2 ? 1 + t * 0.077 : 1)
  for (let i = 0; i < 18; i++) {
    dot(44 + bounce(i * 73 + distance * (1 + i % 3 / 4), w - 8),
      80 + bounce(i * 37 + distance * (0.6 + i % 5 / 5), 94), 4, gold)
  }
  label(170, 49, volume.toFixed(1) + ' L   ·   ' + Math.round(temp) + ' K', aqua)
  label(170, 204, pressure(volume, temp).toFixed(1) + ' kPa', gold)
})

const calorimetry = lesson('calorimetry', 'Predict the final temperature', [
  ['Follow energy transfer', 'Mix equal masses of water at twenty and eighty degrees Celsius. In an insulated model, the warmer portion loses the energy the cooler portion gains. The two temperature readings meet.', 'Heat lost = heat gained'],
  ['Find the midpoint', 'Since the two portions have equal masses and the same specific heat, their temperature changes are equal. Add the two starting temperatures and divide by two to get fifty degrees.', '(20 + 80) ÷ 2 = 50 °C'],
  ['Double the warm water', 'Now use twice as much warm water. Count its temperature twice in the average, then divide by three. The result shifts closer to eighty. Try reversing the two masses.', '(20 + 2 × 80) ÷ 3 = 60 °C'],
], ({ label, box, path }, s, t) => {
  const hot = s === 2 ? 200 : 100
  const { final } = heat([100, hot, 20, 80])
  path([[30, 188 - final * 1.3], [310, 188 - final * 1.3]], dim)
  for (const [x, start, mass, c] of [[90, 20, 100, aqua], [244, 80, hot, gold]]) {
    const temp = start + (final - start) * t
    box(x - mass / 4, 188 - temp * 1.3, mass / 2, temp * 1.3, c)
    label(x, 169 - temp * 1.3, temp.toFixed(0) + ' °C', c)
    label(x, 205, mass + ' g')
  }
})

const ratios = lesson('stoichiometry', 'Which ingredient runs out first?', [
  ['Read the recipe', 'Two moles of hydrogen react with one mole of oxygen to form two moles of water. Start with two moles of each reactant. Which one runs out first? Each block represents one mole.', '1 mol O₂ left over'],
  ['Use the exact ratio', 'Keep two moles of oxygen and supply four moles of hydrogen. Both reactants now run out together. Count the four blocks of water and compare with the previous yield.', '4 H₂ + 2 O₂ → 4 H₂O'],
  ['Add excess hydrogen', 'Increase hydrogen to six moles without adding oxygen. Once all the oxygen is used, any extra hydrogen remains. Predict how much more oxygen would use up the remaining hydrogen.', '4 mol H₂O  ·  2 mol H₂ left'],
], ({ label, box }, s, t) => {
  const h = 2 + 2 * s
  const result = yieldOf([h, 2])
  const made = Math.floor(t * (result.water / 2 + 1)) * 2
  const water = Math.min(made, result.water)
  label(170, 54, '2 H₂ + O₂ → 2 H₂O', mint)
  const rows = [['H₂', h - water, aqua], ['O₂', 2 - water / 2, gold], ['H₂O', water, violet]]
  rows.forEach(([name, n, c], i) => {
    const y = 94 + i * 47
    label(43, y, name, c)
    for (let j = 0; j < n; j++) box(78 + j * 31, y - 12, 26, 24, c)
    label(296, y, n + ' mol', c, 15)
  })
})

export const chemistryLessons = [periodic, shapes, balancing, gas, calorimetry, ratios]
