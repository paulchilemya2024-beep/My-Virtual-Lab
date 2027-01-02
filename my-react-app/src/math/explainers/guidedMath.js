import { rad, sample, stages, triangle } from '../../lab/discovery/model.js'
import { lesson, aqua, gold, ink, mint, violet, dim, ramp } from './scene.js'

const algebra = lesson('algebra', 'Keep both sides equal', [
  ['Find the unknown', 'Two identical boxes and three loose counters balance eleven counters. Each box holds the same number. Can you work out how many counters are hidden in each box?', '2x + 3 = 11'],
  ['Remove three from each side', 'Subtract three from both sides. Watch the same number of gold counters leave each side. The balance is unchanged. Two identical boxes now match eight counters.', '2x = 8'],
  ['Split into equal groups', 'Divide both sides by two. One box matches four counters. Check your answer by putting four back into the original equation. Twice four plus three is eleven.', 'x = 4'],
], ({ box, label, dot, path }, s, t) => {
  label(170, 55, stages[s && t < 0.6 ? s - 1 : s], mint, 21)
  path([[170, 77], [170, 117]], dim)
  path([[170, 157], [170, 200]], dim)
  label(170, 137, '=', mint, 24)
  for (let i = 0; i < 2; i++) {
    const size = s === 2 && i ? 1 - t : 1
    const y = 103 + i * 44
    box(75 - 29 * size, y - 18 * size, 58 * size, 36 * size, aqua)
    if (size > 0.6) label(75, y, s === 2 && t > 0.6 ? '4' : 'x', ink, 21)
    for (let j = 0; j < 4; j++) dot(211 + j * 28, y, 10 * size, aqua)
  }
  for (const x of [47, 211]) for (let j = 0; j < 3; j++) {
    dot(x + j * 28, 190, 10 * (s === 0 ? t : s === 1 ? 1 - t : 0), gold)
  }
})

const circle = lesson('unit-circle', 'Sine is a height', [
  ['Rotate thirty degrees', 'Start on the positive horizontal axis of a circle with radius one. Rotate thirty degrees. The gold vertical segment measures sine. It reaches half the radius.', 'sin 30° = 0.5'],
  ['Reach the top', 'Rotate to ninety degrees. The point is directly above the centre. Its horizontal coordinate, cosine, is zero. Its height, sine, is now one.', 'sin 90° = 1'],
  ['Cross to the left', 'Move on to one hundred and fifty degrees. Compare with the thirty degree point. Their heights match, but the horizontal coordinates have opposite signs. Try both angles in the lab.', 'sin 150° = sin 30°'],
], ({ dot, path, label }, s, t) => {
  const degrees = [0, 30, 90][s] + (s ? 60 : 30) * t
  const x = 128 + 79 * Math.cos(rad(degrees)), y = 127 - 79 * Math.sin(rad(degrees))
  dot(128, 127, 81, dim)
  dot(128, 127, 79, ink)
  path([[128, 39], [128, 215]])
  path([[38, 127], [218, 127]])
  if (s === 2) {
    path([[59.6, 87.5], [196.4, 87.5]], violet)
    dot(196.4, 87.5, 4, violet)
  }
  path([[128, 127], [x, y]], mint, 3)
  path([[128, 127], [x, 127]], aqua, 4)
  path([[x, 127], [x, y]], gold, 4)
  dot(x, y, 5, gold)
  label(274, 80, Math.round(degrees) + '°', mint)
  label(274, 122, 'sin ' + Math.sin(rad(degrees)).toFixed(2), gold, 16)
  label(274, 163, 'cos ' + Math.cos(rad(degrees)).toFixed(2), aqua, 16)
})

const vectors = lesson('vectors', 'Add a walk in two directions', [
  ['Walk east, then north', 'Walk three metres east. From that endpoint walk four metres north. Draw the second arrow starting at the tip of the first. Where do you finish relative to the start?', 'A + B = (3, 4)'],
  ['Take the shortcut', 'Join the starting point to the finish. That straight arrow represents displacement. Square three and four, add nine and sixteen, then take the square root. Your shortcut is five metres.', '√(3² + 4²) = 5 m'],
  ['Turn the second arrow', 'Keep both lengths but turn the second walk toward the east. Now both arrows point the same way. Their lengths add directly. What second arrow would return you to the start?', '3 m + 4 m = 7 m east'],
], ({ arrow, label, dot }, s, t) => {
  const angle = Math.PI / 2 * (s === 2 ? 1 - t : 1)
  const b = 128 * (s ? 1 : ramp(t, 0.4))
  const x = 142 + b * Math.cos(angle), y = 181 - b * Math.sin(angle)
  arrow(46, 181, 46 + 96 * (s ? 1 : ramp(t, 0, 0.4)), 181, aqua)
  arrow(142, 181, x, y, gold)
  dot(46, 181, 4, aqua)
  if (s === 1) arrow(46, 181, 46 + 96 * t, 181 - 128 * t, mint)
  if (s === 2) arrow(46, 181, x, y, mint)
  label(94, 202, '3 m', aqua)
  label(x + 25, y - 6, '4 m', gold)
  if (s === 1) label(62, 110, '5 m', mint)
})

const probability = lesson('probability', 'Expected does not mean guaranteed', [
  ['Toss a fair coin', 'A fair coin has a one half chance of heads on each toss. Multiply twenty by one half. We expect ten heads, but follow the line to see what this particular sample produces.', '20 × 0.5 = 10 expected heads'],
  ['Extend the same run', 'Continue the same sequence to two hundred tosses. The gold line shows the running percentage of heads. Each new toss has less influence on the percentage as the sample grows.', '200 × 0.5 = 100 expected heads'],
  ['Repeat with another sample', 'Try a different sequence at the same probability. Individual paths can differ even when their expected counts match. Compare your own run. Is it above or below the halfway line?', 'Same chance, different sample'],
], ({ path, dot, label }, s, t) => {
  const n = s ? 200 : 20
  const count = Math.round(s === 1 ? 20 + t * 180 : 1 + t * (n - 1))
  const { heads, trail } = sample([count, 50, s === 2 ? 2 : 1])
  path([[37, 70], [37, 185], [319, 185]])
  path([[37, 127.5], [319, 127.5]], mint)
  label(18, 128, '50%', mint, 13)
  const points = trail.map((value, i) => [37 + (i + 1) * 279 / n, 185 - value * 1.15])
  path(points, gold, 2)
  dot(...points.at(-1), 4, gold)
  label(170, 50, heads + ' heads in ' + count + ' tosses', gold)
  label(170, 204, 'Running percentage of heads', mint, 15)
})

const matrices = lesson('matrices', 'Watch a matrix move a unit square', [
  ['Start with the identity', 'The columns of a matrix tell us where the two unit arrows land. The identity leaves both in place. Follow the arrows to build a square with area one.', 'det = 1 × 1 − 0 × 0 = 1'],
  ['Stretch horizontally', 'Double the first column. The horizontal arrow doubles in length while the vertical one stays put. The square becomes a rectangle. Compare its area with the original.', 'Area = |det| = 2'],
  ['Reflect across the vertical', 'Move the horizontal arrow through zero and to the left. The rectangle collapses briefly to a line, then reopens with reversed orientation. A negative determinant still gives positive area.', 'det = −1  ·  Area = 1'],
], ({ path, arrow, label }, s, t) => {
  const k = s === 0 ? 1 : s === 1 ? 1 + t : 2 - 3 * t
  const x = 126 + k * 66, h = 66
  path([[38, 183], [300, 183]])
  path([[126, 94], [126, 204]])
  path([[126, 183], [x, 183], [x, 183 - h], [126, 183 - h]], violet, 2, '#352d5f')
  arrow(126, 183, s ? x : 126 + t * 66, 183, aqua)
  arrow(126, 183, 126, 183 - h * (s ? 1 : t), gold)
  label(170, 55, 'Columns  (' + k.toFixed(1) + ', 0)   (0, 1)')
  label(170, 82, 'Area  ' + Math.abs(k * h / 66).toFixed(2), mint)
})

const geometry = lesson('geometry', 'Which triangles have equal area?', [
  ['Measure perpendicular height', 'The base is six units long. Drop a perpendicular from the top vertex to the base. That distance is four units. Multiply base by height and divide by two.', '½ × 6 × 4 = 12'],
  ['Slide the top corner', 'Move the top corner sideways along the gold line. The side lengths change, but the base and perpendicular height stay fixed. Watch the perimeter while you check the area.', 'Different perimeter, same area'],
  ['Change the height', 'Keep the base at six and lower the top corner to a height of two. The height halves. What happens to the area? Try a different base and test the rule again.', '½ × 6 × 2 = 6'],
], ({ path, label, dot }, s, t) => {
  const apex = s === 0 ? 3 : s === 1 ? 3 + 3 * t : 6
  const h = s === 2 ? 4 - 2 * t : 4
  const x = 74 + 32 * apex, y = 198 - 32 * h
  const { area, perimeter } = triangle([6, h, apex])
  path([[43, y], [297, y]], gold)
  path([[74, 198], [x, y], [266, 198]], aqua, 3, '#153b50')
  path([[x, 198], [x, 198 - 32 * h * (s ? 1 : t)]], gold, 3)
  path([[x - 10, 198], [x - 10, 188], [x, 188]], gold)
  dot(x, y, 5, gold)
  label(170, 48, 'Area ' + area.toFixed(1) + '   ·   Perimeter ' + perimeter.toFixed(1), mint, 16)
  label(x + 27, (198 + y) / 2, h.toFixed(1), gold)
  label(170, 210, '6', aqua, 15)
})

export const mathLessons = [algebra, circle, vectors, probability, matrices, geometry]
