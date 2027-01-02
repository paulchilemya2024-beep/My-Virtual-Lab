// Validate the submitted evidence and keep only the expected fields.
function readNotebook(book) {
  if (!['constant', 'shorter', 'longer'].includes(book?.prediction) ||
      typeof book.conclusion !== 'string' || !book.conclusion.trim() || book.conclusion.length > 2000 ||
      !Array.isArray(book.rows) || book.rows.length < 3 || book.rows.length > 40) return null;

  const rows = [];
  for (const row of book.rows) {
    const { g, length, angle, mass, osc, stop, period } = row || {};
    if (![1.62, 3.72, 9.81, 24.79].includes(g) ||
        ![length, mass, stop, period].every(Number.isFinite) ||
        length < 0.1 || length > 2 || mass < 0.5 || mass > 5 ||
        !Number.isInteger(angle) || angle < 5 || angle > 15 ||
        !Number.isSafeInteger(osc) || osc < 2 || osc > 1000000 ||
        Math.abs(period - 2 * Math.PI * Math.sqrt(length / g)) > 1e-8 ||
        Math.abs(stop - period * osc) > 1e-7) return null;
    rows.push({ g, length, angle, mass, osc, stop, period });
  }
  const base = rows[0];
  const same = rows.filter(r => r.g === base.g && r.angle === base.angle);
  if (!same.some(r => r.mass !== base.mass && r.length === base.length) ||
      !same.some(r => r.mass === base.mass && r.length !== base.length)) return null;
  return { prediction: book.prediction, conclusion: book.conclusion.trim(), rows };
}
module.exports = { readNotebook };
