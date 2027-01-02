const catalogue = require('../data/experiments.json');

// Insert only. Keep existing descriptions, teacher additions and timestamps.
// Use the ID filter plus $setOnInsert so concurrent starts never replace a lab.
module.exports = async function addMissingLabs(Experiment) {
  const available = new Set(await Experiment.distinct('_id'));
  const missing = catalogue.filter(lab => !available.has(lab._id));
  if (!missing.length) return 0;
  const now = new Date();
  const result = await Experiment.bulkWrite(missing.map(({ _id, ...fields }) => ({
    updateOne: {
      filter: { _id },
      update: { $setOnInsert: { ...fields, createdAt: now, updatedAt: now } },
      upsert: true,
      timestamps: false,
    },
  })), { ordered: false });
  return result.upsertedCount;
};
