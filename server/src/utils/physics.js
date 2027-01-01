// Mirror the UI ranges here so that a standalone server can validate submissions.
const rules = {
  "newton": {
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
};
const isPhysicsLab = id => Object.hasOwn(rules,id);

function readInvestigation(id, book) {
  if (!isPhysicsLab(id) || !['Decreases','Stays the same','Increases'].includes(book?.prediction) ||
      typeof book.conclusion !== 'string' || !book.conclusion.trim() || book.conclusion.length > 2000 ||
      !Array.isArray(book.rows) || book.rows.length < 3 || book.rows.length > 24) return null;
  const { fields, target } = rules[id];
  const rows = [];
  for (const raw of book.rows) {
    const row = {};
    for (const [key, [start,min,max]] of Object.entries(fields)) {
      const value = raw?.[key];
      if (!Number.isInteger(value) || value < min || value > max) return null;
      if (rows.length < 2 && value !== (rows.length && key === Object.keys(fields)[0] ? target : start)) return null;
      row[key] = value;
    }
    if (rows.some(saved => Object.keys(fields).every(key => saved[key] === row[key]))) return null;
    if (id === 'force-diagram') {
      const normal = row.mass*10 - row.pull*Math.sin(row.angle*Math.PI/180);
      if (!Number.isFinite(raw.normal) || Math.abs(raw.normal-normal) > 0.051) return null;
      row.normal = raw.normal;
    }
    rows.push(row);
  }
  return { prediction: book.prediction, rows, conclusion: book.conclusion.trim() };
}
module.exports = { isPhysicsLab, readInvestigation };
