// Needs a local MongoDB. Uses its own database and login, and removes both afterwards.
const { test } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');
const mongoose = require('mongoose');

test('the startup log does not contain the database password or the API key', async () => {
  const name = `vantage_test_${process.pid}`;
  const db = (await mongoose.connect(`mongodb://127.0.0.1:27017/${name}`)).connection.db;
  await db.command({ createUser: 'tester', pwd: 'dummy-db-password', roles: ['readWrite'] });
  let log = '';
  const server = spawn('node', ['server.js'], {
    cwd: path.join(__dirname, '..'),
    env: {
      ...process.env,
      PORT: 8096,
      MONGODB_URI: `mongodb://tester:dummy-db-password@127.0.0.1:27017/${name}`,
      GROQ_API_KEY: 'dummykey-123456',
    },
  });
  try {
    server.stdout.on('data', (chunk) => { log += chunk; });
    server.stderr.on('data', (chunk) => { log += chunk; });
    for (let i = 0; i < 100 && !/listening|started/.test(log); i++) await new Promise((r) => setTimeout(r, 100));
    assert.match(log, /MongoDB connected/);
    assert.match(log, /listening on port 8096/);
    assert.ok(!log.includes('dummy-db-password'), 'the database password is in the log');
    assert.ok(!log.includes('dummyk'), 'part of the API key is in the log');
  } finally {
    server.kill('SIGKILL');
    await db.command({ dropUser: 'tester' });
    await db.dropDatabase();
    await mongoose.disconnect();
  }
});
