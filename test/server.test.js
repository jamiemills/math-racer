import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../server/server.js';
import { weekStartUtc } from '../server/time.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, '../public');

function payload(overrides = {}) {
  return {
    name: 'Speedy Sam',
    tables: 8,
    mathEnabled: true,
    durationMs: 60000,
    distance: 1234,
    coins: 10,
    correct: 5,
    jumps: 2,
    drift: 60,
    bestCombo: 3,
    clientId: 'client-test-1',
    ...overrides
  };
}

async function startApp(options = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'math-racer-'));
  const app = createApp({
    dbPath: path.join(dir, 'test.db'),
    root: publicDir,
    rateLimit: false,
    ...options
  });
  await new Promise((resolve) => app.server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  return {
    app,
    base,
    async stop() {
      await app.close();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  };
}

async function postScore(base, body) {
  return fetch(`${base}/api/score`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
}

test('health, static files and traversal protection', async () => {
  const service = await startApp();
  try {
    const health = await fetch(`${service.base}/api/health`);
    assert.equal(health.status, 200);
    assert.equal((await health.json()).ok, true);

    const index = await fetch(`${service.base}/`);
    assert.equal(index.status, 200);
    assert.match(index.headers.get('content-type'), /text\/html/);
    assert.equal(index.headers.get('x-content-type-options'), 'nosniff');
    assert.match(await index.text(), /Math Racer/);

    const traversal = await fetch(`${service.base}/..%2fserver%2fserver.js`);
    assert.equal(traversal.status, 404);

    const hidden = await fetch(`${service.base}/.env`);
    assert.equal(hidden.status, 404);

    const manifest = await fetch(`${service.base}/manifest.webmanifest`);
    assert.equal(manifest.status, 200);
    assert.match(manifest.headers.get('content-type'), /manifest\+json/);
  } finally {
    await service.stop();
  }
});

test('score submission, duplicate handling and leaderboard order', async () => {
  const service = await startApp();
  try {
    const first = await postScore(service.base, payload());
    assert.equal(first.status, 201);
    const firstBody = await first.json();
    assert.equal(firstBody.duplicate, false);
    assert.equal(firstBody.entry.score, Math.floor(1234 / 10) + 10 * 25 + 5 * 100 + 2 * 40 + 60);
    assert.equal(firstBody.rank, 1);

    const duplicate = await postScore(service.base, payload());
    assert.equal(duplicate.status, 200);
    const duplicateBody = await duplicate.json();
    assert.equal(duplicateBody.duplicate, true);
    assert.equal(duplicateBody.entry.id, firstBody.entry.id);

    const slower = await postScore(service.base, payload({ clientId: 'client-test-2', distance: 900 }));
    assert.equal(slower.status, 201);
    assert.equal((await slower.json()).rank, 2);

    const board = await fetch(`${service.base}/api/leaderboard?period=all`);
    assert.equal(board.status, 200);
    const boardBody = await board.json();
    assert.equal(boardBody.entries.length, 2);
    assert.equal(boardBody.entries[0].name, 'Speedy Sam');
    assert.equal(boardBody.entries[0].rank, 1);
    assert.equal(boardBody.entries[1].rank, 2);

    const weekly = await fetch(`${service.base}/api/leaderboard?period=weekly`);
    const weeklyBody = await weekly.json();
    assert.equal(weeklyBody.period, 'weekly');
    assert.equal(weeklyBody.entries.length, 2);
    assert.ok(weeklyBody.resetsAt);
  } finally {
    await service.stop();
  }
});

test('invalid submissions are rejected', async () => {
  const service = await startApp();
  try {
    const linkName = await postScore(service.base, payload({ name: 'http://x.example' }));
    assert.equal(linkName.status, 400);

    const noMath = await postScore(service.base, payload({ mathEnabled: false }));
    assert.equal(noMath.status, 400);

    const badJson = await fetch(`${service.base}/api/score`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{nope'
    });
    assert.equal(badJson.status, 400);

    const oversized = await fetch(`${service.base}/api/score`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ padding: 'x'.repeat(9000) })
    });
    assert.equal(oversized.status, 413);
  } finally {
    await service.stop();
  }
});

test('rate limiting returns 429 with retry information', async () => {
  const service = await startApp({ rateLimit: { minIntervalMs: 60000, perHour: 10 } });
  try {
    const first = await postScore(service.base, payload());
    assert.equal(first.status, 201);
    const second = await postScore(service.base, payload({ distance: 1300 }));
    assert.equal(second.status, 429);
    const body = await second.json();
    assert.ok(body.retryAfterMs > 0);
  } finally {
    await service.stop();
  }
});

test('read-only servers refuse writes', async () => {
  const service = await startApp({ writeEnabled: false });
  try {
    const response = await postScore(service.base, payload());
    assert.equal(response.status, 503);
  } finally {
    await service.stop();
  }
});

test('weekly boundary is Monday 00:00 UTC', () => {
  const sunday = new Date('2026-12-13T23:59:59.000Z');
  assert.equal(weekStartUtc(sunday).toISOString(), '2026-12-07T00:00:00.000Z');
  const monday = new Date('2026-12-14T00:00:00.000Z');
  assert.equal(weekStartUtc(monday).toISOString(), '2026-12-14T00:00:00.000Z');
});
