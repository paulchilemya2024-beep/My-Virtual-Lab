export const labs = {
  "newton": {
    "prompt": "A delivery cart starts at rest. Keep the push fixed and double its mass. What happens to acceleration?",
    "correct": 0,
    "label": "Mass",
    "unit": "kg",
    "output": "Acceleration",
    "outUnit": "m/s²",
    "formula": "a = (Fᵣ − Fₗ) / m",
    "fields": {
      "mass": [
        2,
        1,
        8
      ],
      "push": [
        8,
        0,
        16
      ],
      "opposing": [
        0,
        0,
        8
      ]
    },
    "target": 4
  },
  "force-diagram": {
    "prompt": "A crate is pulled right. Rotate the pull from 0° to 60° above horizontal without changing its strength. What happens to rightward acceleration?",
    "correct": 0,
    "label": "Pull angle",
    "unit": "°",
    "output": "Horizontal acceleration",
    "outUnit": "m/s²",
    "formula": "N = mg − F sin θ",
    "fields": {
      "angle": [
        0,
        0,
        90
      ],
      "pull": [
        10,
        2,
        16
      ],
      "mass": [
        2,
        2,
        5
      ]
    },
    "target": 60
  },
  "resistor-network": {
    "prompt": "Two identical resistors share one battery. Rewire them from series to parallel. What happens to the total current?",
    "correct": 2,
    "label": "Wiring",
    "unit": "",
    "output": "Supply current",
    "outUnit": "A",
    "formula": "I = V / R",
    "fields": {
      "parallel": [
        0,
        0,
        1
      ],
      "volts": [
        6,
        1,
        12
      ],
      "r1": [
        6,
        1,
        24
      ],
      "r2": [
        6,
        1,
        24
      ]
    },
    "target": 1
  },
  "collisions": {
    "prompt": "Two identical carts collide. Switch from sticking together to an elastic bounce. What happens to total momentum after impact?",
    "correct": 1,
    "label": "Restitution",
    "unit": "%",
    "output": "Final momentum",
    "outUnit": "kg·m/s",
    "formula": "p = m₁v₁ + m₂v₂",
    "fields": {
      "bounce": [
        0,
        0,
        100
      ],
      "m1": [
        2,
        1,
        5
      ],
      "m2": [
        2,
        1,
        5
      ],
      "speed": [
        3,
        1,
        6
      ]
    },
    "target": 100
  },
  "springs": {
    "prompt": "Release the same mass on a spring four times as stiff. What happens to the period of one oscillation?",
    "correct": 0,
    "label": "Stiffness",
    "unit": "N/m",
    "output": "Period",
    "outUnit": "s",
    "formula": "T = 2π√(m / k)",
    "fields": {
      "stiffness": [
        10,
        5,
        80
      ],
      "mass": [
        1,
        1,
        5
      ],
      "amplitude": [
        15,
        5,
        30
      ]
    },
    "target": 40
  }
}
export const choices = ['Decreases', 'Stays the same', 'Increases']
export const names = {
  mass: 'Mass (kg)', push: 'Right push (N)', opposing: 'Left push (N)',
  angle: 'Angle (°)', pull: 'Pull (N)', parallel: 'Wiring', volts: 'Battery (V)',
  r1: 'R₁ (Ω)', r2: 'R₂ (Ω)', bounce: 'Restitution (%)', m1: 'Mass A (kg)',
  m2: 'Mass B (kg)', speed: 'Speed A (m/s)', stiffness: 'Stiffness (N/m)', amplitude: 'Release (cm)',
}
export const fmt = n => String(Number(n.toFixed(3)))
export const initial = id => Object.fromEntries(Object.entries(labs[id].fields).map(([k,[n]]) => [k,n]))
export const same = (a,b) => Object.keys(a).every(k => a[k] === b[k])
export function required(id, index) {
  const start = initial(id)
  if (index === 1) start[Object.keys(start)[0]] = labs[id].target
  return start
}

// SI units throughout. Time is measured from release, or from the start of the cart approach.
export function solve(id, x, t = 0) {
  switch (id) {
    case 'newton': {
      const f = x.push - x.opposing
      const a = f / x.mass
      return { value:a, f, pos:a*t*t/2, velocity:a*t,
        metrics:{'Net force (N)':f, 'Velocity (m/s)':a*t, 'Position (m)':a*t*t/2} }
    }
    case 'force-diagram': {
      const rad = x.angle * Math.PI/180
      const fx = x.pull*Math.cos(rad), fy = x.pull*Math.sin(rad)
      const weight = 10*x.mass
      return { value:fx/x.mass, fx, fy, weight, support:weight-fy,
        metrics:{'Pull x (N)':fx,'Pull y (N)':fy,'Weight (N)':weight} }
    }
    case 'resistor-network': {
      const { parallel, volts, r1, r2 } = x
      const resistance = parallel ? r1*r2/(r1+r2) : r1+r2
      const i = volts/resistance
      const i1 = parallel ? volts/r1 : i, i2 = parallel ? volts/r2 : i
      return { value:i, metrics:{'Equivalent (Ω)':resistance,'I₁ (A)':i1,'I₂ (A)':i2,'V₁ (V)':i1*r1,'V₂ (V)':i2*r2} }
    }
    case 'collisions': {
      const { m1, m2, speed, bounce } = x
      const e = bounce/100
      const a = (m1-e*m2)*speed/(m1+m2), b = (1+e)*m1*speed/(m1+m2)
      const before = m1*speed**2/2, after = (m1*a*a+m2*b*b)/2
      // A starts 3 m from contact. Positions are relative to each cart's contact point.
      const hit = 3/speed, dt = t-hit
      return { value:m1*a+m2*b, hit, left:dt<0 ? dt*speed : dt*a, right:Math.max(0,dt)*b,
        metrics:{'Initial p (kg·m/s)':m1*speed,'Final A (m/s)':a,'Final B (m/s)':b,'Initial KE (J)':before,'Final KE (J)':after} }
    }
    case 'springs': {
      const w = Math.sqrt(x.stiffness/x.mass)
      const pos = x.amplitude/100*Math.cos(w*t)
      const speed = -x.amplitude/100*w*Math.sin(w*t)
      return { value:2*Math.PI/w, pos, metrics:{'Extension (m)':pos,'Force (N)':-x.stiffness*pos,
        'Elastic (J)':x.stiffness*pos**2/2, 'Kinetic (J)':x.mass*speed**2/2} }
    }
    default: throw new RangeError('Unknown lab')
  }
}

export function duration(id, x) {
  if (id === 'collisions') return 3/x.speed + 3/x.speed
  return id === 'springs' ? 2*solve(id,x).value : 2
}
export function table(id, rows) {
  const fields = Object.keys(labs[id].fields)
  const {output,outUnit} = labs[id]
  const headers = [...fields.map(k => names[k]), output+' ('+outUnit+')']
  if (id === 'force-diagram') headers.push('Support (N)')
  if (id === 'collisions') headers.push('Final KE (J)')
  return [headers,...rows.map(row => {
    const m = solve(id,row)
    const cells = fields.map(k => k==='parallel' ? (row[k] ? 'Parallel' : 'Series') : row[k])
    cells.push(fmt(m.value))
    if (id === 'force-diagram') cells.push(row.normal)
    if (id === 'collisions') cells.push(fmt(m.metrics['Final KE (J)']))
    return cells
  })]
}
