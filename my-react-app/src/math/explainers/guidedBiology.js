import { diameter, offspring, parents, population, rate } from '../../lab/biology/model.js'
import { lesson, aqua, gold, ink, dim, mint, violet, ramp } from './scene.js'

const microscope = lesson('microscope', 'Why does a stronger lens show fewer cells?', [
  ['Find the leaf', 'Start with the four times objective. A wide view makes it easier to locate your target. Follow the marked cell as the stage moves it to the centre. Focus before increasing power.', '10× eyepiece × 4× lens = 40×'],
  ['Increase magnification', 'Switch from the four times objective to forty times. The same cell looks ten times wider. The width of the visible field shrinks by that same factor. Did the actual cell grow?', 'Field width  4500 → 450 µm'],
  ['Measure with a scale bar', 'The gold bar stands for one hundred micrometres. Compare it with the width of the marked cell in this illustration. Now find a cell on your own slide and estimate its width.', 'Compare lengths at the same zoom'],
], ({ dot, box, label }, s, t) => {
  const zoom = s === 0 ? 1 : s === 1 ? 1 + 9 * t : 10
  const d = 5 * zoom
  const shift = s === 0 ? 40 * (1 - t) : 0
  dot(170, 120, 81, mint)
  dot(170, 120, 78, ink)
  const count = Math.ceil(120 / d)
  for (let i = -count; i <= count; i++) {
    for (let j = -count; j <= count; j++) {
      const x = i * d + shift, y = j * d * 0.6
      if (Math.hypot(Math.abs(x) + d / 2, Math.abs(y) + 0.3 * d) > 77) continue
      const marked = !i && !j
      box(170 + x - d * 0.45, 120 + y - d * 0.26, d * 0.9, d * 0.52, marked ? gold : '#327369')
      dot(170 + x, 120 + y, d * 0.12, marked ? ink : mint)
    }
  }
  if (!s) dot(170 + shift, 120, 5, gold)
  if (s === 2) {
    box(153, 163, 156 * 100 / diameter(40) * t, 4, gold)
    label(170, 181, '100 µm', gold, 15)
  }
})

const cells = lesson('cell-atlas', 'Which structures do these cells share?', [
  ['Compare the outlines', 'Look at the flexible boundary of the animal cell and the rigid outer wall of the leaf cell. Both have a membrane that regulates what moves in and out. Which one has extra support?', 'Leaf cell  ·  Animal cell'],
  ['Locate the nucleus', 'Follow the purple markers. Each model contains a nucleus, which holds most of the cell’s DNA. Different shapes can hide structures that carry out the same job.', 'Both models have a nucleus'],
  ['Look for chloroplasts', 'The green structures in the leaf cell capture light energy. These are chloroplasts. Rotate the leaf model and count them. Then switch to the animal cell and check what disappears.', 'Chloroplasts capture light'],
], ({ box, dot, label, arrow }, s, t) => {
  const left = 85, right = 255
  box(18, 58, 134, 124, mint)
  box(24, 64, 122, 112, ink)
  box(28, 68, 114, 104, aqua)
  box(31, 71, 108, 98, '#18415a')
  dot(right, 120, 64, aqua)
  dot(right, 120, 61, '#18415a')
  for (const x of [left, right]) {
    dot(x, 120, 19, violet)
    dot(x + 4, 117, 7, ink)
    if (s === 1) arrow(x, 45, x, 45 + 52 * t, violet)
  }
  for (let i = 0; i < 4; i++) {
    const x = left + (i % 2 ? 36 : -36), y = i < 2 ? 91 : 149
    dot(x, y, s === 2 ? 5 + 7 * ramp(t * 4 - i) : 8, mint)
    box(x - 4, y - 1, 8, 2, ink)
  }
  if (!s) arrow(40, 41, 40, 41 + 16 * t, gold)
  label(left, 203, 'Leaf', mint)
  label(right, 203, 'Animal', aqua)
})

const photosynthesis = lesson('photosynthesis', 'When does more light stop helping as much?', [
  ['Light supplies energy', 'Keep the carbon dioxide setting at eighty. Trace the curve to twenty units of light. Read the height of the dot. This is a relative rate in our model, not a direct measurement of oxygen.', 'Hold carbon supply constant'],
  ['Follow the curve', 'Increase light to eighty. The rate rises, but notice how the curve flattens. Equal increases in light now give smaller gains. What other resource does the leaf need to make sugars?', 'More light gives smaller gains'],
  ['Reduce carbon supply', 'Keep the light high and lower the carbon dioxide supply. The curve drops because the plant needs carbon to build sugars. Change one setting at a time to test which resource is limiting.', 'Same light, less carbon dioxide'],
], ({ path, label, dot }, s, t) => {
  const c = s === 2 ? 80 - 60 * t : 80
  const light = s === 0 ? 20 * t : s === 1 ? 20 + 60 * t : 80
  const point = (l, carbon) => [34 + 2.7 * l, 181 - 1.85 * rate(l, carbon)]
  path([[34, 57], [34, 181], [312, 181]])
  for (const supply of s === 2 ? [80, c] : [c]) {
    path(Array.from({ length: 101 }, (_, i) => point(i, supply)), supply === c ? mint : dim, 3)
  }
  const [x, y] = point(light, c)
  path([[x, 181], [x, y]], gold)
  dot(x, y, 6, gold)
  label(170, 48, 'Rate index  ' + rate(light, c).toFixed(1), mint)
  label(170, 203, 'Light ' + Math.round(light) + '   ·   Carbon ' + Math.round(c), gold)
})

const inheritance = lesson('punnett', 'Reading a Punnett square', [
  ['One allele from each parent', 'Each parent has one capital A and one lowercase a. Take one letter from the top and one from the side. Follow the highlighted square as each possible pair forms.', 'Four equally likely combinations'],
  ['Count the matches', 'Look for two lowercase letters together. Only one square matches out of four. This is a probability for each offspring. Four offspring need not include exactly one match.', '1 out of 4 = 25%'],
  ['Change one parent', 'Replace the second parent with one carrying two lowercase alleles. Both rows now contribute a lowercase letter. Count the gold squares. Can you find a pairing with no gold squares?', '2 out of 4 = 50%'],
], ({ label, box }, s, t) => {
  const second = s === 2 ? 2 : 1
  const outcomes = offspring({ first: 1, second })
  for (let i = 0; i < 2; i++) {
    label(150 + 73 * i, 53, parents[1][i], aqua, 22)
    label(89, 103 + i * 69, parents[second][i], mint, 22)
  }
  outcomes.forEach((pair, i) => {
    const x = 150 + 73 * (i % 2), y = 103 + 69 * Math.floor(i / 2)
    const shown = i <= Math.floor(t * 4)
    box(x - 34, y - 32, 68, 64, shown ? (s && pair === 'aa' ? gold : aqua) : dim)
    if (shown) label(x, y, pair, ink, 23)
  })
})

const division = lesson('division', 'Count chromosomes per cell', [
  ['Copy the DNA', 'Start with one pair of chromosomes. Each makes a copy. The two sister chromatids stay joined, so we still count two chromosomes. Watch each single rod become a joined pair.', '2 chromosomes  ·  4 chromatids'],
  ['Mitosis separates sisters', 'In mitosis, sister chromatids separate. Each new cell receives one copy of each colour. Count the chromosomes inside one circle and compare with the original cell.', '2 cells  ·  2 chromosomes each'],
  ['Meiosis divides twice', 'First the matching chromosomes separate, with sisters still joined. Then the sisters separate. In this simplified example, four cells each finish with just one chromosome. Pause between divisions to compare.', '4 cells  ·  1 chromosome each'],
], ({ dot, path }, s, t) => {
  const rod = (x, y, color, tilt) => path([[x - tilt, y - 14], [x + tilt, y + 14]], color, 5)
  const split = ramp(t, 0, s === 2 ? 0.43 : 1)
  const split2 = ramp(t, 0.55)
  const groups = !s ? [[170, 126]] : s === 1 ? [-1, 1].map(d => [170 + d * 77 * split, 126])
    : [-1, 1].flatMap(d => [-1, 1].map(e => [170 + d * 77 * split, 126 + e * 45 * split2]))
  const radius = s === 2 ? 40 : 53
  for (const [x, y] of groups) {
    dot(x, y, radius, dim)
    dot(x, y, radius - 3, ink)
  }
  for (const d of [-1, 1]) {
    const color = d < 0 ? aqua : gold
    for (const e of [-1, 1]) {
      if (!s) rod(170 + d * 18, 126, color, e * 8 * t)
      if (s === 1) rod(170 + d * 18 + e * 77 * split, 126, color, e * 8 * (1 - split))
      if (s === 2) rod(170 + d * (15 + 62 * split), 126 + e * 45 * split2, color, e * 8 * (1 - split2))
    }
  }
})

const ecosystem = lesson('ecosystem', 'What changes a rabbit population?', [
  ['Start with forty rabbits', 'Set the habitat capacity to one hundred. With no foxes, the model adds nine point six rabbits in the first season. A fraction represents an expected population, not part of an animal.', 'Season 1  ·  49.6 expected'],
  ['Introduce six foxes', 'Restart with the same forty rabbits. Six foxes reduce the expected gain by seven point two. The rabbit population still grows in the first season, but more slowly.', '49.6 − 7.2 = 42.4'],
  ['Follow twelve seasons', 'Compare the two paths. Growth slows as space becomes scarce. With foxes, losses balance growth at a lower population. Now change habitat capacity and predict which curve will shift.', 'Change capacity and compare'],
], ({ path, label, dot }, s, t) => {
  const end = s === 2 ? 12 : 1
  const y = n => 185 - (n - 35) * (s === 2 ? 1.9 : 8)
  path([[38, 48], [38, 185], [304, 185]])
  for (const f of s ? [0, 6] : [0]) {
    const values = population({ capacity: 100, foxes: f })
    const c = f ? gold : mint
    const u = s === 1 && !f ? 1 : t
    const p = u * end, i = Math.min(end - 1, Math.floor(p))
    const n = values[i] + (values[i + 1] - values[i]) * (p - i)
    const points = values.slice(0, i + 1).map((v, j) => [38 + j * 246 / end, y(v)])
    points.push([38 + u * 246, y(n)])
    path(points, c, 3)
    dot(...points.at(-1), 5, c)
    label(f ? 247 : 93, 44, f + ' foxes · ' + n.toFixed(1), c, 15)
  }
  label(170, 204, 'Seasons  0 to ' + end)
})

export const biologyLessons = [microscope, cells, photosynthesis, inheritance, division, ecosystem]
