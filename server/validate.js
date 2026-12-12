import { computeScore } from '../public/src/score.js';

export { computeScore };

const BLOCKLIST = [
  'fuck',
  'shit',
  'bitch',
  'bastard',
  'asshole',
  'dickhead',
  'cunt',
  'slut',
  'whore',
  'nazi',
  'rape',
  'porn',
  'sex',
  'penis',
  'vagina'
];

const INVISIBLE = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g;
const NAME_SHAPE = /^[\p{L}\p{M}\p{N} .'-]{2,24}$/u;
const LINKLIKE = /(https?:\/\/|www\.|@)/i;

function graphemeCount(value) {
  const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
  let count = 0;
  for (const _ of segmenter.segment(value)) count += 1;
  return count;
}

export function sanitizeName(raw) {
  if (typeof raw !== 'string') return { ok: false, error: 'Name must be text.' };
  const name = raw
    .normalize('NFKC')
    .replace(INVISIBLE, '')
    .trim()
    .replace(/\s+/g, ' ');
  if (!NAME_SHAPE.test(name)) return { ok: false, error: 'Names can use letters, numbers, spaces, dots and dashes.' };
  if (LINKLIKE.test(name)) return { ok: false, error: 'Links and email addresses are not allowed in names.' };
  const graphemes = graphemeCount(name);
  if (graphemes < 2 || graphemes > 16) return { ok: false, error: 'Names must be between 2 and 16 characters.' };
  const compact = name.toLowerCase().replace(/[\s.'-]/g, '');
  if (BLOCKLIST.some((word) => compact.includes(word))) {
    return { ok: false, error: 'Please choose a friendly racer name.' };
  }
  return { ok: true, value: name };
}

function integer(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

export function validateScorePayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'Score payload must be an object.' };
  }

  const name = sanitizeName(payload.name);
  if (!name.ok) return name;

  if (![8, 10, 12].includes(payload.tables)) {
    return { ok: false, error: 'Level must be 8, 10 or 12.' };
  }
  if (payload.mathEnabled !== true) {
    return { ok: false, error: 'Only runs with math enabled are ranked.' };
  }

  const durationMs = payload.durationMs;
  if (!integer(durationMs, 50000, 75000)) return { ok: false, error: 'Unexpected race duration.' };

  const distance = Math.floor(Number(payload.distance));
  const coins = payload.coins;
  const correct = payload.correct;
  const jumps = payload.jumps;
  const drift = Math.floor(Number(payload.drift));
  const bestCombo = payload.bestCombo;

  if (!Number.isFinite(distance) || distance < 0 || distance > 65000) return { ok: false, error: 'Distance out of range.' };
  if (!integer(coins, 0, 2000)) return { ok: false, error: 'Coins out of range.' };
  if (!integer(correct, 0, 120)) return { ok: false, error: 'Correct answers out of range.' };
  if (!integer(jumps, 0, 150)) return { ok: false, error: 'Jumps out of range.' };
  if (!Number.isFinite(drift) || drift < 0 || drift > 4000) return { ok: false, error: 'Drift points out of range.' };
  if (!integer(bestCombo, 0, 120) || bestCombo > correct) return { ok: false, error: 'Combo out of range.' };

  if (typeof payload.clientId !== 'string' || !/^[A-Za-z0-9_-]{8,64}$/.test(payload.clientId)) {
    return { ok: false, error: 'Missing client id.' };
  }

  const score = computeScore({ distance, coins, correct, jumps, drift });
  return {
    ok: true,
    value: {
      name: name.value,
      tables: payload.tables,
      score,
      distance,
      coins,
      correct,
      jumps,
      drift,
      bestCombo,
      durationMs,
      clientId: payload.clientId
    }
  };
}
