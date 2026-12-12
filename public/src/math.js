export const LEVELS = {
  8: {
    min: 2,
    max: 12,
    bands: [
      [2, 4, 0.4],
      [5, 7, 0.35],
      [8, 10, 0.2],
      [11, 12, 0.05]
    ],
    missingRate: 0.1,
    speed: 1
  },
  10: {
    min: 2,
    max: 12,
    bands: [
      [2, 4, 0.15],
      [5, 7, 0.3],
      [8, 10, 0.3],
      [11, 12, 0.25]
    ],
    missingRate: 0.25,
    speed: 1.08
  },
  12: {
    min: 2,
    max: 20,
    bands: [
      [2, 6, 0.2],
      [7, 10, 0.25],
      [11, 15, 0.3],
      [16, 20, 0.25]
    ],
    missingRate: 0.25,
    speed: 1.16
  }
};

export const LEVEL_IDS = [8, 10, 12];

export function levelSpeed(level) {
  return LEVELS[level]?.speed ?? 1;
}

function pickFactor(config, random) {
  let roll = random();
  let band = config.bands[config.bands.length - 1];
  for (const candidate of config.bands) {
    roll -= candidate[2];
    if (roll <= 0) {
      band = candidate;
      break;
    }
  }
  return band[0] + Math.floor(random() * (band[1] - band[0] + 1));
}

function shuffle(values, random) {
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

function pickDistractors(answer, candidates, random) {
  const options = [];
  for (const value of shuffle([...new Set(candidates)], random)) {
    if (options.length >= 2) break;
    if (!Number.isInteger(value) || value <= 0 || value === answer) continue;
    if (!options.includes(value)) options.push(value);
  }
  let fallback = 2;
  while (options.length < 2) {
    if (fallback !== answer && !options.includes(fallback)) options.push(fallback);
    fallback += 1;
  }
  return options;
}

export function createQuestion(level, random = Math.random) {
  const config = LEVELS[level] ?? LEVELS[8];
  const a = pickFactor(config, random);
  let b = pickFactor(config, random);
  if (a === b && random() < 0.7) b = pickFactor(config, random);
  const product = a * b;
  const missing = random() < config.missingRate;

  if (missing) {
    const distractors = pickDistractors(
      b,
      [b + 1, b - 1, b + 2, b - 2, a, a + 1, Math.max(2, b - 3)],
      random
    );
    return {
      level,
      kind: 'missing',
      a,
      b,
      answer: b,
      text: `${a} × ? = ${product}`,
      options: shuffle([b, ...distractors], random)
    };
  }

  const distractors = pickDistractors(
    product,
    [
      product + a,
      product - a,
      product + b,
      product - b,
      product + 10,
      product - 10,
      (a + 1) * b,
      Math.max(2, a - 1) * b,
      a * Math.max(2, b - 1)
    ],
    random
  );
  return {
    level,
    kind: 'direct',
    a,
    b,
    answer: product,
    text: `${a} × ${b} = ?`,
    options: shuffle([product, ...distractors], random)
  };
}

export class QuestionDeck {
  constructor(level, random = Math.random) {
    this.level = LEVELS[level] ? level : 8;
    this.random = random;
    this.recent = [];
  }

  next() {
    let question = createQuestion(this.level, this.random);
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const key = `${question.a}x${question.b}`;
      if (!this.recent.includes(key)) break;
      question = createQuestion(this.level, this.random);
    }
    this.recent.push(`${question.a}x${question.b}`);
    if (this.recent.length > 12) this.recent.shift();
    return question;
  }
}
