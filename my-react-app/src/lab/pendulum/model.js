export const gravities = [
  { id: 'earth', name: 'Earth', g: 9.81 },
  { id: 'moon', name: 'Moon', g: 1.62 },
  { id: 'mars', name: 'Mars', g: 3.72 },
  { id: 'jupiter', name: 'Jupiter', g: 24.79 },
]

export function periodFor(length, gravity) {
  if (!(length > 0 && gravity > 0 && Number.isFinite(length + gravity))) throw new RangeError('Invalid pendulum')
  return 2 * Math.PI * Math.sqrt(length / gravity)
}

export function displacement(angle, time, period) {
  return angle * Math.cos(2 * Math.PI * time / period)
}

// Timestamp only the last completed swing. Never divide a partial swing by a whole count.
export function sample(time, period) {
  const osc = Math.floor(time / period)
  return { elapsed: time, osc, stop: osc * period }
}

export function comparisons(rows) {
  const base = rows[0]
  const controlled = rows.filter(r => r.g === base.g && r.angle === base.angle)
  const massTrial = controlled.find(r => r.mass !== base.mass && r.length === base.length)
  const lengthTrial = controlled.find(r => r.mass === base.mass && r.length !== base.length)
  return { base, massTrial, lengthTrial }
}

export const procedure = [
  { instruction: 'Record a baseline after two complete swings.' },
  { instruction: 'Change only mass and record again.', hint: 'Keep the string, angle and planet fixed.' },
  { instruction: 'Restore the original mass and change only length. Record a third trial.' },
  { instruction: 'Use your measurements to explain both comparisons.' },
]

export function csv(rows) {
  return ['Trial,Length (m),Mass (kg),Angle (deg),Gravity (m/s^2),Cycles,Time (s),Period (s)',
    ...rows.map((r,i) => [i+1,r.length,r.mass,r.angle,r.g,r.osc,r.stop.toFixed(4),r.period.toFixed(4)].join(','))
  ].join('\r\n')
}
