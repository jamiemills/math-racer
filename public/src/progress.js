import { activeKey } from './profiles.js';

function profileKey() {
  return activeKey('math-racer-profile-v2');
}

export const ACHIEVEMENTS = [
  { id: 'first-answer', name: 'First Gate', desc: 'Answer a gate correctly', test: (run) => run.correct >= 1 },
  { id: 'math-star', name: 'Math Star', desc: 'Answer 5 gates correctly in one race', test: (run) => run.correct >= 5 },
  { id: 'gate-master', name: 'Gate Master', desc: 'Answer 10 gates correctly in one race', test: (run) => run.correct >= 10 },
  { id: 'combo-3', name: 'Triple Combo', desc: 'Reach a x3 combo', test: (run) => run.bestCombo >= 3 },
  { id: 'combo-5', name: 'Fire Combo', desc: 'Reach a x5 combo', test: (run) => run.bestCombo >= 5 },
  { id: 'drift-200', name: 'Drift Rookie', desc: 'Score 200 drift points', test: (run) => run.drift >= 200 },
  { id: 'drift-500', name: 'Drift Hero', desc: 'Score 500 drift points', test: (run) => run.drift >= 500 },
  { id: 'jump-3', name: 'Jump Star', desc: 'Hit 3 ramps in one race', test: (run) => run.jumps >= 3 },
  { id: 'coin-50', name: 'Coin Magnet', desc: 'Collect 50 coins in one race', test: (run) => run.coins >= 50 },
  { id: 'gift-hunter', name: 'Gift Hunter', desc: 'Open 2 gifts in one race', test: (run) => run.gifts >= 2 },
  { id: 'golden-gate', name: 'Golden Answer', desc: 'Clear a golden gate', test: (run) => run.goldenCorrect >= 1 },
  { id: 'speed-200', name: 'Speed Demon', desc: 'Reach 200 km/h', test: (run) => run.topSpeed >= 200 },
  { id: 'clean-run', name: 'Clean Racer', desc: 'Finish with every answer correct', test: (run) => run.mathEnabled && run.correct > 0 && run.wrong === 0 }
];

const MISSION_TEMPLATES = [
  { stat: 'coins', label: (target) => `Collect ${target} coins`, makeTarget: (random) => 14 + Math.floor(random() * 12) },
  { stat: 'correct', label: (target) => `Answer ${target} gates`, makeTarget: (random) => 4 + Math.floor(random() * 4) },
  { stat: 'jumps', label: (target) => `Hit ${target} ramps`, makeTarget: (random) => 2 + Math.floor(random() * 3) },
  { stat: 'drift', label: (target) => `Score ${target} drift points`, makeTarget: (random) => 250 + Math.floor(random() * 200) },
  { stat: 'nearMiss', label: (target) => `Get ${target} near misses`, makeTarget: (random) => 3 + Math.floor(random() * 4) },
  { stat: 'topSpeed', label: (target) => `Reach ${target} km/h`, makeTarget: (random) => 170 + Math.floor(random() * 3) * 10 },
  { stat: 'gifts', label: (target) => `Open ${target} gift${target === 1 ? '' : 's'}`, makeTarget: (random) => 1 + Math.floor(random() * 2) },
  { stat: 'goldenCorrect', label: () => 'Clear a golden gate', makeTarget: () => 1 }
];

export const RANKS = [
  { min: 0, title: 'Rookie' },
  { min: 150, title: 'Road Star' },
  { min: 400, title: 'Math Whiz' },
  { min: 800, title: 'Turbo Brain' },
  { min: 1400, title: 'Race Ace' },
  { min: 2200, title: 'Math Champion' },
  { min: 3200, title: 'Legend' }
];

function emptyProfile() {
  return {
    coins: 0,
    xp: 0,
    careerPoints: 0,
    bestScore: 0,
    bestByLevel: { 8: 0, 10: 0, 12: 0 },
    streakCount: 0,
    lastPlayed: '',
    lastChest: '',
    achievements: [],
    worldStamps: []
  };
}

export function loadProfile() {
  try {
    const raw = JSON.parse(localStorage.getItem(profileKey()) ?? '{}');
    const profile = emptyProfile();
    if (raw && typeof raw === 'object') {
      profile.coins = Math.max(0, Number(raw.coins) || 0);
      profile.xp = Math.max(0, Number(raw.xp) || 0);
      profile.careerPoints = Math.max(0, Number(raw.careerPoints) || 0);
      profile.bestScore = Math.max(0, Number(raw.bestScore) || 0);
      profile.bestByLevel = { 8: 0, 10: 0, 12: 0 };
      if (raw.bestByLevel && typeof raw.bestByLevel === 'object') {
        for (const level of [8, 10, 12]) {
          profile.bestByLevel[level] = Math.max(0, Number(raw.bestByLevel[level]) || 0);
        }
      }
      profile.streakCount = Math.max(0, Number(raw.streakCount) || 0);
      profile.lastPlayed = typeof raw.lastPlayed === 'string' ? raw.lastPlayed : '';
      profile.lastChest = typeof raw.lastChest === 'string' ? raw.lastChest : '';
      profile.achievements = Array.isArray(raw.achievements)
        ? raw.achievements.filter((id) => ACHIEVEMENTS.some((item) => item.id === id))
        : [];
      profile.worldStamps = Array.isArray(raw.worldStamps) ? raw.worldStamps.filter((id) => typeof id === 'string') : [];
    }
    return profile;
  } catch {
    return emptyProfile();
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(profileKey(), JSON.stringify(profile));
  } catch {
    void 0;
  }
}

function dayKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function previousDayKey(date) {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() - 1);
  return dayKey(copy);
}

export function updateStreak(now = new Date()) {
  const profile = loadProfile();
  const today = dayKey(now);
  if (profile.lastPlayed === today) {
    return { profile, isNew: false, count: profile.streakCount, reward: 0 };
  }
  const continued = profile.lastPlayed === previousDayKey(now);
  profile.streakCount = continued ? profile.streakCount + 1 : 1;
  const reward = Math.min(50, profile.streakCount * 10);
  profile.coins += reward;
  profile.lastPlayed = today;
  saveProfile(profile);
  return { profile, isNew: true, count: profile.streakCount, reward };
}

export function addCoins(amount) {
  const profile = loadProfile();
  profile.coins += Math.max(0, Math.floor(amount));
  saveProfile(profile);
  return profile;
}

export function recordBest(score, level) {
  const profile = loadProfile();
  const previousBest = profile.bestScore;
  const levelKey = [8, 10, 12].includes(level) ? level : 8;
  const previousLevelBest = profile.bestByLevel[levelKey] || 0;
  const isPB = score > previousBest;
  const isLevelPB = score > previousLevelBest;
  if (isPB) profile.bestScore = score;
  if (isLevelPB) profile.bestByLevel[levelKey] = score;
  if (isPB || isLevelPB) saveProfile(profile);
  return {
    profile,
    isPB,
    isLevelPB,
    previousBest,
    previousLevelBest,
    bestScore: Math.max(previousBest, score),
    levelBest: Math.max(previousLevelBest, score)
  };
}

export function playerRank(xp) {
  let rank = RANKS[0];
  let index = 0;
  for (let i = 0; i < RANKS.length; i += 1) {
    if (xp >= RANKS[i].min) {
      rank = RANKS[i];
      index = i;
    }
  }
  const next = RANKS[index + 1] ?? null;
  const floor = rank.min;
  const ceiling = next ? next.min : rank.min;
  const progress = next ? (xp - floor) / (ceiling - floor) : 1;
  return {
    level: index + 1,
    title: rank.title,
    xp,
    next: next?.min ?? null,
    progress: Math.max(0, Math.min(1, progress))
  };
}

export function addCareerPoints(amount) {
  const profile = loadProfile();
  profile.careerPoints += Math.max(0, Math.floor(amount));
  saveProfile(profile);
  return profile;
}

export function addXp(amount) {
  const profile = loadProfile();
  const before = playerRank(profile.xp);
  profile.xp += Math.max(0, Math.floor(amount));
  saveProfile(profile);
  const after = playerRank(profile.xp);
  return { profile, gained: Math.max(0, Math.floor(amount)), rank: after, leveledUp: after.level > before.level };
}

export function chestAvailable(now = new Date()) {
  return loadProfile().lastChest !== dayKey(now);
}

export function claimDailyChest(now = new Date(), random = Math.random) {
  const profile = loadProfile();
  const today = dayKey(now);
  if (profile.lastChest === today) return { claimed: false, profile, reward: 0 };
  const reward = 10 + Math.floor(random() * 31);
  profile.coins += reward;
  profile.lastChest = today;
  saveProfile(profile);
  return { claimed: true, profile, reward };
}

export function awardWorldStamp(worldId) {
  const profile = loadProfile();
  if (profile.worldStamps.includes(worldId)) {
    return { profile, isNew: false };
  }
  profile.worldStamps.push(worldId);
  profile.coins += 10;
  saveProfile(profile);
  return { profile, isNew: true };
}

export function medalFor(score) {
  if (score >= 3600) return { id: 'gold', label: 'Gold medal' };
  if (score >= 2400) return { id: 'silver', label: 'Silver medal' };
  if (score >= 1400) return { id: 'bronze', label: 'Bronze medal' };
  return null;
}

export function checkAchievements(run) {
  const profile = loadProfile();
  const unlocked = [];
  for (const achievement of ACHIEVEMENTS) {
    if (profile.achievements.includes(achievement.id)) continue;
    if (achievement.test(run)) {
      profile.achievements.push(achievement.id);
      unlocked.push(achievement);
    }
  }
  if (unlocked.length > 0) {
    profile.coins += unlocked.length * 15;
    saveProfile(profile);
  }
  return { profile, unlocked };
}

function shuffle(values, random) {
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

export function createMissions(random = Math.random) {
  return shuffle([...MISSION_TEMPLATES], random)
    .slice(0, 3)
    .map((template) => {
      const target = template.makeTarget(random);
      return {
        id: template.stat,
        stat: template.stat,
        target,
        label: template.label(target),
        done: false
      };
    });
}

export function missionProgress(mission, stats) {
  return Math.min(Number(stats[mission.stat]) || 0, mission.target);
}

export function evaluateMissions(missions, stats) {
  let completed = 0;
  for (const mission of missions) {
    mission.done = (Number(stats[mission.stat]) || 0) >= mission.target;
    if (mission.done) completed += 1;
  }
  const reward = completed * 20;
  if (reward > 0) addCoins(reward);
  return { completed, reward };
}
