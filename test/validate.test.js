import test from 'node:test';
import assert from 'node:assert/strict';
import { computeScore, sanitizeName, validateScorePayload } from '../server/validate.js';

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

test('names are normalised and cleaned', () => {
  const result = sanitizeName('  Spee\u200Bdy   Sam  ');
  assert.equal(result.ok, true);
  assert.equal(result.value, 'Speedy Sam');
});

test('names reject links, emails and unsafe words', () => {
  assert.equal(sanitizeName('https://evil.example').ok, false);
  assert.equal(sanitizeName('sam@example.com').ok, false);
  assert.equal(sanitizeName('www.example.com').ok, false);
  assert.equal(sanitizeName('fuckface').ok, false);
});

test('names must be grapheme bounded', () => {
  assert.equal(sanitizeName('A').ok, false);
  assert.equal(sanitizeName('A'.repeat(17)).ok, false);
  assert.equal(sanitizeName('Zoë').ok, true);
});

test('score is recomputed from components', () => {
  const result = validateScorePayload(payload({ score: 999999 }));
  assert.equal(result.ok, true);
  assert.equal(result.value.score, Math.floor(1234 / 10) + 10 * 25 + 5 * 100 + 2 * 40 + 60);
  assert.equal(result.value.score, computeScore(result.value));
});

test('ranked submissions require math enabled and carried components', () => {
  assert.equal(validateScorePayload(payload({ mathEnabled: false })).ok, false);
  assert.equal(validateScorePayload(payload({ tables: 7 })).ok, false);
  assert.equal(validateScorePayload(payload({ durationMs: 1000 })).ok, false);
  assert.equal(validateScorePayload(payload({ coins: -1 })).ok, false);
  assert.equal(validateScorePayload(payload({ correct: 1.5 })).ok, false);
  assert.equal(validateScorePayload(payload({ bestCombo: 9 })).ok, false);
  assert.equal(validateScorePayload(payload({ clientId: 'x' })).ok, false);
  assert.equal(validateScorePayload(null).ok, false);
});

test('floating components are floored before scoring', () => {
  const result = validateScorePayload(payload({ distance: 1000.9, drift: 12.7 }));
  assert.equal(result.ok, true);
  assert.equal(result.value.distance, 1000);
  assert.equal(result.value.drift, 12);
});
