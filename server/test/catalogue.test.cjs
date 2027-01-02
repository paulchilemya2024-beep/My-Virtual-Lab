const { test } = require('node:test');
const assert = require('node:assert/strict');
const addMissingLabs = require('../src/utils/addMissingLabs');
const labs = require('../src/data/experiments.json');
const original = 'titration circuit osmosis indicators precipitation catalysis-peroxide metal-acid projectile incline pendulum derivatives riemann derivative-rules limits'.split(' ');

function memoryStore(ids) {
  const records = new Map(ids.map(id => [id, { _id: id, title: 'Teacher copy' }]));
  let writes = 0;
  return {
    records,
    writes: () => writes,
    async distinct(key) {
      assert.equal(key, '_id');
      return [...records.keys()];
    },
    async bulkWrite(ops) {
      writes++;
      let upsertedCount = 0;
      for (const { updateOne } of ops) {
        const { filter, update, timestamps, upsert } = updateOne;
        assert.deepEqual(Object.keys(update), ['$setOnInsert']);
        assert.equal(timestamps, false);
        assert.equal(upsert, true);
        if (records.has(filter._id)) continue;
        records.set(filter._id, { ...filter, ...update.$setOnInsert });
        upsertedCount++;
      }
      return { upsertedCount };
    },
  };
}

test('upgrade the original 14 without changing existing or custom labs', async () => {
  const db = memoryStore([...original, 'custom']);
  assert.equal(await addMissingLabs(db), labs.length - original.length);
  assert.equal(db.records.size, labs.length + 1);
  assert.equal(db.records.get('custom').title, 'Teacher copy');
  assert.equal(db.records.get('pendulum').title, 'Teacher copy');
  assert.deepEqual(db.records.get('microscope').steps, labs.find(lab => lab._id === 'microscope').steps);
  assert.equal(await addMissingLabs(db), 0);
  assert.equal(db.writes(), 1);
});

test('fresh database and simultaneous starts add each ID once', async () => {
  const db = memoryStore([]);
  const counts = await Promise.all([addMissingLabs(db), addMissingLabs(db)]);
  assert.equal(counts[0] + counts[1], labs.length);
  assert.equal(db.records.size, labs.length);
});
