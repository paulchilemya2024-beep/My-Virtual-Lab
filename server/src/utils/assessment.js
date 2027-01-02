const keys = require('../data/quizKeys.json');

// The circuit simulator counts materials tested, independently of the four instructions.
function gradeAttempt(experiment, body) {
  const expected = experiment._id === 'circuit' ? 6 : experiment.steps?.length;
  const { stepsCompleted, totalSteps, answers } = body;
  const key = keys[experiment._id];
  if (!expected || stepsCompleted !== expected || totalSteps !== expected ||
      !Array.isArray(key) || !Array.isArray(answers) || answers.length !== key.length) return null;

  let correct = 0;
  let total = 0;
  for (const [i, item] of key.entries()) {
    const value = answers[i];
    if (item === null) {
      if (typeof value !== 'string' || !value.trim() || value.length > 2000) return null;
      continue; // written reflections are self-assessed
    }
    if (Array.isArray(item)) {
      if (!Number.isInteger(value) || value < 0 || value >= item[1]) return null;
      if (value === item[0]) correct++;
    } else {
      if (typeof value !== 'boolean') return null;
      if (value === item) correct++;
    }
    total++;
  }
  return total ? { answers, correct, total } : null;
}

module.exports = { gradeAttempt };
