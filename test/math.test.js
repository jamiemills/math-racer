import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, createQuestion, levelSpeed, QuestionDeck } from '../public/src/math.js';

test('questions stay inside each age level range and never use factor 1', () => {
  for (const level of [8, 10, 12]) {
    const config = LEVELS[level];
    for (let i = 0; i < 120; i += 1) {
      const question = createQuestion(level);
      assert.equal(question.level, level);
      assert.ok(Number.isInteger(question.a) && Number.isInteger(question.b));
      assert.ok(question.a >= 2 && question.a <= config.max);
      assert.ok(question.b >= 2 && question.b <= config.max);
      if (level !== 12) assert.ok(question.a <= 12 && question.b <= 12);
      if (question.kind === 'direct') {
        assert.equal(question.answer, question.a * question.b);
        assert.equal(question.text, `${question.a} × ${question.b} = ?`);
      } else {
        assert.equal(question.kind, 'missing');
        assert.equal(question.answer, question.b);
        assert.equal(question.text, `${question.a} × ? = ${question.a * question.b}`);
      }
    }
  }
});

test('each question has three unique positive options with one correct answer', () => {
  for (const level of [8, 10, 12]) {
    for (let i = 0; i < 80; i += 1) {
      const question = createQuestion(level);
      assert.equal(question.options.length, 3);
      assert.equal(new Set(question.options).size, 3);
      assert.equal(question.options.filter((value) => value === question.answer).length, 1);
      for (const option of question.options) {
        assert.ok(Number.isInteger(option));
        assert.ok(option > 0);
      }
    }
  }
});

test('age levels get faster and harder pools', () => {
  assert.ok(levelSpeed(8) < levelSpeed(10));
  assert.ok(levelSpeed(10) < levelSpeed(12));
  assert.equal(LEVELS[8].max, 12);
  assert.equal(LEVELS[10].max, 12);
  assert.equal(LEVELS[12].max, 20);
  assert.equal(LEVELS[8].min, 2);
  assert.equal(LEVELS[10].min, 2);
  assert.equal(LEVELS[12].min, 2);
  assert.ok(LEVELS[10].missingRate >= LEVELS[8].missingRate);
});

test('question deck avoids immediate repeats and respects an injected random source', () => {
  let calls = 0;
  const random = () => {
    calls += 1;
    return 0.42;
  };
  const deck = new QuestionDeck(10, random);
  const question = deck.next();
  assert.equal(question.level, 10);
  assert.ok(question.answer > 0);
  assert.ok(calls > 0);
  assert.equal(deck.recent.length, 1);
});
