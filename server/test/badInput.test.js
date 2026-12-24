// Needs a local MongoDB. Uses its own database and removes it afterwards. No AI calls are made.
const { after, before, test } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');
const mongoose = require('mongoose');

const PORT = 8094;
const url = `http://127.0.0.1:${PORT}/api`;
const MONGODB_URI = `mongodb://127.0.0.1:27017/vantage_bad_input_${process.pid}`;
const proposal = { founderName: 'Asha', email: 'a@test.local', startupName: 'Test', sector: 'Fintech', stage: 'MVP', description: 'x', fundingAskLakhs: 25, teamSize: 4 };
let server;

before(async () => {
  await mongoose.connect(MONGODB_URI);
  const env = { ...process.env, PORT, MONGODB_URI, GROQ_API_KEY: '' };
  server = spawn('node', ['server.js'], { cwd: path.join(__dirname, '..'), env, stdio: 'ignore' });
  for (let i = 0; i < 100; i++) {
    if (await fetch(`${url}/health`).then((r) => r.ok, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
});

after(async () => {
  server.kill('SIGKILL');
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

const get = async (route) => {
  const res = await fetch(url + route);
  return { status: res.status, body: await res.json() };
};
const submit = async (change) => {
  const body = JSON.stringify({ ...proposal, ...change });
  const res = await fetch(`${url}/startups`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
  return { status: res.status, body: await res.json() };
};

test('an id that cannot exist is simply not found', async () => {
  for (const route of ['/startups/abc', '/startups/abc/matches']) {
    assert.deepStrictEqual(await get(route), { status: 404, body: { error: 'Startup not found' } });
  }
});

test('a wrong value is named, without internal details, and nothing is saved', async () => {
  const wrong = { fundingAskLakhs: 'abc', teamSize: 0, sector: 'Nope', founderName: { a: 1 } };
  for (const [field, value] of Object.entries(wrong)) {
    assert.deepStrictEqual(await submit({ [field]: value }), { status: 400, body: { error: `Please correct: ${field}` } });
  }
  assert.strictEqual(await mongoose.connection.db.collection('startups').countDocuments(), 0);
});

test('a good proposal still gets a score, and its page opens', async () => {
  const { status, body } = await submit({});
  assert.strictEqual(status, 201);
  assert.strictEqual((await get(`/startups/${body.startup._id}`)).status, 200);
  assert.strictEqual((await get(`/startups/${body.startup._id}/matches`)).status, 200);
});

test('a database problem does not show its details to visitors', async () => {
  // A stored value the overview cannot average makes the database itself complain.
  await mongoose.connection.db.dropCollection('evaluations');
  await mongoose.connection.db.createCollection('evaluations', { viewOn: 'startups', pipeline: [{ $project: { x: { $divide: [1, 0] } } }] });
  const { status, body } = await get('/analytics/overview');
  assert.strictEqual(status, 500);
  assert.deepStrictEqual(body, { error: 'Failed to load analytics' });
});
