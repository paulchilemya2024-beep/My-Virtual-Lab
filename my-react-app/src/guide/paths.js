// Within each subject, follow the prerequisite ideas before combining them.
export const paths = {
  physics: ['newton', 'force-diagram', 'incline', 'projectile', 'collisions', 'springs', 'pendulum', 'circuit', 'resistor-network'],
  chemistry: ['periodic', 'molecules', 'balancing', 'stoichiometry', 'gas-laws', 'calorimetry', 'indicators', 'titration', 'precipitation', 'metal-acid', 'catalysis-peroxide'],
  biology: ['microscope', 'cell-atlas', 'osmosis', 'photosynthesis', 'division', 'punnett', 'ecosystem'],
  mathematics: ['algebra', 'geometry', 'unit-circle', 'vectors', 'matrices', 'probability', 'limits', 'derivatives', 'derivative-rules', 'riemann'],
}

export function selectLabs(labs, subject, query, level) {
  const words = query.toLowerCase().trim().split(/\s+/)
  const path = paths[subject.toLowerCase()]
  const visible = labs.filter(lab => {
    const haystack = [lab.title, lab.description, lab.subject, lab.id].join(' ').toLowerCase()
    return (!path || lab.subject === subject.toLowerCase()) &&
      (!level || levelFor(lab.difficulty) === level) && words.every(word => haystack.includes(word))
  })
  return path ? visible.sort((a, b) => path.indexOf(a.id) - path.indexOf(b.id)) : visible
}

export const levelFor = d => d <= 1 ? 'Beginner' : d <= 3 ? 'Intermediate' : 'Advanced'

export function nextLab(subject, id) {
  const order = paths[subject] || []
  const index = order.indexOf(id)
  return index < 0 ? null : order[index + 1] || null
}
