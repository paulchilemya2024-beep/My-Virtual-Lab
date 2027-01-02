import { lesson, aqua, gold, ink, dim, mint, turn, ramp } from './scene.js'

const newton = lesson('newton', 'Why a full cart takes longer to speed up', [
  ['Same push, different loads', 'Imagine two shopping carts starting from rest. Push each with eight newtons of net force for one second. Which will travel farther, the two kilogram cart or the four kilogram cart?', 'Both start from rest'],
  ['Divide force by mass', 'Acceleration is net force divided by mass. Eight divided by two gives four metres per second squared. Double the mass and the acceleration halves. Watch the gap grow as the carts speed up.', 'a = net force / mass'],
  ['Balance the pushes', 'Now push equally from opposite sides. The forces cancel, so neither cart accelerates. They stay still because they started at rest. What would happen if the carts were already moving?', '8 N − 8 N = 0 N'],
], ({ box, dot, label, arrow, path }, s, t) => {
  for (const i of [0, 1]) {
    const y = 86 + 94 * i
    const x = 78 + (s === 2 ? 90 : 184 * t * t / (i + 1))
    const c = i ? gold : aqua
    path([[16, y + 24], [324, y + 24]])
    box(x - 29, y - 15, 58, 30, c)
    label(x, y, (2 + 2 * i) + ' kg', ink)
    for (const dx of [-19, 19]) dot(x + dx, y + 19, 5, c)
    arrow(x - 33 - 39 * (s === 2 ? t : 1), y, x - 33, y, mint)
    if (s === 2) arrow(x + 33 + 39 * t, y, x + 33, y, gold)
    label(170, y - 33, s === 1 ? '8 ÷ ' + (2 + i * 2) + ' = ' + (4 / (i + 1)) + ' m/s²' : s === 2 ? '8 N each way' : '8 N forward', c)
  }
})

const forces = lesson('force-diagram', 'What does a tilted pull change?', [
  ['Isolate the crate', 'Draw only the forces acting on the crate. Its weight points down. On a level floor with no other vertical forces, the floor pushes up just as strongly.', '20 N up balances 20 N down'],
  ['Tilt the rope', 'Pull with ten newtons. As you tilt the rope to sixty degrees, less of the pull points forward. The two short sides show the horizontal and vertical parts of the same pull.', 'Forward 5 N  ·  Up 8.7 N'],
  ['Let the floor adjust', 'The rope now helps lift the crate. Subtract its upward component from the weight. The floor only needs to supply about eleven point three newtons. Try a vertical pull and check the horizontal motion.', '20 − 8.7 ≈ 11.3 N'],
], ({ box, label, arrow, path }, s, t) => {
  const angle = s === 0 ? 0 : Math.PI / 3 * t
  const x = 145 + 35 * Math.cos(angle), y = 125 - 35 * Math.sin(angle)
  box(136, 116, 18, 18, dim)
  arrow(145, 125, 145, 125 + 70 * (s ? 1 : t), gold)
  label(90, 188, '20 N', gold)
  if (s !== 1) {
    arrow(145, 125, 145, 125 - 70 * (s ? 1 - 0.5 * Math.sin(angle) : t))
    label(85, 65, s ? (20 - 10 * Math.sin(angle)).toFixed(1) + ' N' : '20 N', aqua)
  }
  if (s) {
    path([[145, 125], [x, 125], [x, y]], dim)
    arrow(145, 125, x, y, mint)
    label(x + 56, y - 6, '10 N', mint)
  }
})

const resistors = lesson('resistor-network', 'One route or two?', [
  ['One path in series', 'Connect two six ohm resistors end to end. The same current passes through both. Add their resistances, then divide the six volt supply by twelve ohms.', '6 V ÷ 12 Ω = 0.5 A'],
  ['Two paths in parallel', 'Give each resistor its own path across the battery. Each branch gets the full six volts. Six volts divided by six ohms gives one amp in each path.', '1 A + 1 A = 2 A'],
  ['Change one branch', 'Double only the lower resistance to twelve ohms. Its current halves while the upper current stays at one amp. Try this in the lab and compare the total with your prediction.', '1 A + 0.5 A = 1.5 A'],
], ({ path, box, label, dot }, s, t) => {
  path([[30, 119], [30, 62], [310, 62], [310, 198], [30, 198], [30, 137]])
  box(17, 117, 26, 4, gold)
  box(23, 134, 14, 4, gold)
  label(66, 127, '6 V', gold)
  if (s) path([[30, 166], [310, 166]])
  for (const i of [0, 1]) {
    const x = s ? 170 : 104 + i * 132, y = s && i ? 166 : 62
    const high = s === 2 && i
    const c = i ? gold : aqua
    box(x - 35, y - 14, 70, 28, c)
    label(x, y, high ? '12 Ω' : '6 Ω', ink)
    if (s) label(x, y - 29 * (i ? 1 : -1), high ? '0.5 A' : '1 A', c)
    if (s || !i) for (let k = 0; k < 4; k++) {
      const u = 30 + 280 * ((k / 4 + t * (high || !s ? 1 : 2)) % 1)
      if (s ? Math.abs(u - x) > 39 : Math.min(Math.abs(u - 104), Math.abs(u - 236)) > 39) dot(u, y, 4, mint)
    }
  }
})

const collisions = lesson('collisions', 'Where does motion go in a collision?', [
  ['Before contact', 'A two kilogram cart rolls at three metres per second toward an identical stationary cart. Multiply mass by velocity. Together the carts carry six kilogram metres per second of momentum.', 'p = 2 × 3 + 2 × 0 = 6 kg·m/s'],
  ['Stick together', 'If the carts latch together, four kilograms now share that momentum. Divide six by four. They move together at one point five metres per second. Some kinetic energy becomes other forms of energy.', 'Kinetic energy  9 J → 4.5 J'],
  ['Bounce apart', 'Replay the impact with a perfectly elastic collision. The first cart stops and the second takes its speed. Momentum is unchanged in both cases. Which collision kept all the kinetic energy?', 'Kinetic energy  9 J → 9 J'],
], ({ label, dot, box, path }, s, t) => {
  const after = s ? ramp(t, 0.5) : 0
  const dx = after * (s === 1 ? 56 : 112)
  const a = 34 + 112 * (s ? Math.min(1, t * 2) : t) + (s === 1 ? dx : 0)
  path([[6, 151], [334, 151]])
  for (const [x, c] of [[a, aqua], [194 + dx, gold]]) {
    box(x - 24, 104, 48, 35, c)
    label(x, 122, '2 kg', ink, 15)
    for (const d of [-15, 15]) dot(x + d, 145, 6, c)
  }
  label(170, 69, after ? (s === 1 ? 'Together at 1.5 m/s' : 'Speed transferred') : 'Approach at 3 m/s')
  label(170, 187, 'Total momentum  6 kg·m/s', mint)
})

const springs = lesson('springs', 'What sets the rhythm of a spring?', [
  ['Release a stretched spring', 'Pull a one kilogram mass to the right and let go. The spring pulls back toward the centre. At the centre the force vanishes, but the mass keeps moving. Watch it overshoot.', 'Restoring force  F = −kx'],
  ['Compare two stiffnesses', 'Make the second spring four times as stiff. The period scales with the square root of mass divided by stiffness. Count two cycles below for every cycle above.', 'T = 2π√(m/k)'],
  ['Double the stretch', 'Keep stiffness fixed. Give the lower spring twice the starting stretch. It travels farther in the same time. Since stored energy depends on stretch squared, how much more energy did it start with?', '½k(2x)² = 4 × ½kx²'],
], ({ box, label, path, arrow }, s, t) => {
  for (const i of s ? [0, 1] : [0]) {
    const y = s ? 86 + i * 90 : 138
    const stiff = s === 1 && i
    const x = 196 + (s === 2 && i ? 90 : 45) * Math.cos(turn * t * (stiff ? 4 : 2))
    const c = i ? gold : aqua
    label(170, y - 35, (stiff ? '40' : '10') + ' N/m  ·  ' + (stiff ? '0.99' : '1.99') + ' s', c)
    box(28, y - 21, 6, 42, dim)
    box(195, y - 22, 2, 44, dim)
    path(Array.from({ length: 25 }, (_, j) => [34 + (x - 52) * j / 24, y + (j % 2 ? 10 : -10)]), c, stiff ? 4 : 2)
    box(x - 18, y - 18, 36, 36, c)
    if (!s) arrow(x, y + 32, 196, y + 32, gold)
  }
})

export const physicsLessons = [newton, forces, resistors, collisions, springs]
