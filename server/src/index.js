const Experiment = require('./models/Experiment');
const addMissingLabs = require('./utils/addMissingLabs');
const config = require('./config/env');
const connectDB = require('./config/db');
const createApp = require('./app');

// Entry point: connect to MongoDB, then start the HTTP server.
async function start() {
  await connectDB();

  // Populate missing definitions before the first request can cache a partial list.
  // If the catalogue cannot be updated, keep existing classrooms online.
  try {
    const added = await addMissingLabs(Experiment);
    console.log(`Lab catalogue: ${added} missing experiments added.`);
  } catch (error) {
    console.error('Could not sync lab catalogue:', error.message);
  }
  const app = createApp();
  app.listen(config.port, () => {
    console.log(`🚀 STEM Lab API running on http://localhost:${config.port}`);
  });
}

start();
