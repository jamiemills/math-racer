const PROFILES_KEY = 'math-racer-profiles-v1';
const ACTIVE_KEY = 'math-racer-active-profile-v1';
const COLORS = ['#22c9a5', '#ff7a00', '#7c5cff', '#ff5f57', '#2f9bff', '#ffd23f'];

const LEGACY_KEYS = [
  'math-racer-settings-v1',
  'math-racer-name-v1',
  'math-racer-tables-v1',
  'math-racer-car-v1',
  'math-racer-client-v1',
  'math-racer-profile-v2',
  'math-racer-customisations-v1'
];

function makeId() {
  try {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 10);
  } catch {
    return `p${Date.now().toString(36)}`;
  }
}

function readProfiles() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROFILES_KEY) ?? 'null');
    if (
      raw &&
      typeof raw === 'object' &&
      Array.isArray(raw.list) &&
      raw.list.length > 0 &&
      raw.list.every((item) => item && typeof item.id === 'string' && typeof item.name === 'string')
    ) {
      return raw;
    }
  } catch {
    void 0;
  }
  return null;
}

function writeProfiles(data) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(data));
    localStorage.setItem(ACTIVE_KEY, data.activeId);
  } catch {
    void 0;
  }
}

function ensureProfiles() {
  let data = readProfiles();
  if (data) {
    const storedActive = localStorage.getItem(ACTIVE_KEY);
    if (storedActive && data.list.some((item) => item.id === storedActive)) {
      data.activeId = storedActive;
    } else if (!data.list.some((item) => item.id === data.activeId)) {
      data.activeId = data.list[0].id;
    }
    writeProfiles(data);
    return data;
  }

  let legacyName = '';
  try {
    legacyName = (localStorage.getItem('math-racer-name-v1') ?? '').trim();
  } catch {
    legacyName = '';
  }
  const profile = {
    id: 'p1',
    name: legacyName || 'Racer',
    color: COLORS[0]
  };
  data = { activeId: profile.id, list: [profile] };
  for (const legacyKey of LEGACY_KEYS) {
    try {
      const value = localStorage.getItem(legacyKey);
      if (value !== null) localStorage.setItem(`${legacyKey}:${profile.id}`, value);
    } catch {
      void 0;
    }
  }
  writeProfiles(data);
  return data;
}

const initial = ensureProfiles();
export const ACTIVE_PROFILE_ID = initial.activeId;

export function activeKey(base) {
  return `${base}:${ACTIVE_PROFILE_ID}`;
}

export function scopedKey(profileId, base) {
  return `${base}:${profileId}`;
}

export function listProfiles() {
  return ensureProfiles().list;
}

export function getActiveProfile() {
  const data = ensureProfiles();
  return data.list.find((item) => item.id === data.activeId) ?? data.list[0];
}

export function profileStats(profileId) {
  try {
    const raw = JSON.parse(localStorage.getItem(scopedKey(profileId, 'math-racer-profile-v2')) ?? '{}');
    return {
      bestScore: Math.max(0, Number(raw.bestScore) || 0),
      careerPoints: Math.max(0, Number(raw.careerPoints) || 0),
      stickers: Array.isArray(raw.achievements) ? raw.achievements.length : 0
    };
  } catch {
    return { bestScore: 0, careerPoints: 0, stickers: 0 };
  }
}

export function switchProfile(id) {
  const data = ensureProfiles();
  if (!data.list.some((item) => item.id === id)) return;
  data.activeId = id;
  writeProfiles(data);
  const url = new URL(window.location.href);
  url.searchParams.set('fresh', String(Date.now()));
  window.location.replace(url.toString());
}

export function addProfile(name) {
  const data = ensureProfiles();
  const clean = String(name ?? '').trim().slice(0, 16);
  if (!clean || data.list.length >= 6) return null;
  const profile = {
    id: makeId(),
    name: clean,
    color: COLORS[data.list.length % COLORS.length]
  };
  data.list.push(profile);
  writeProfiles(data);
  return profile;
}

export function renameProfile(id, name) {
  const data = ensureProfiles();
  const profile = data.list.find((item) => item.id === id);
  if (!profile) return false;
  const clean = String(name ?? '').trim().slice(0, 16);
  if (clean) profile.name = clean;
  writeProfiles(data);
  return true;
}

export function deleteProfile(id) {
  const data = ensureProfiles();
  if (id === data.activeId) return false;
  data.list = data.list.filter((item) => item.id !== id);
  if (data.list.length === 0) return false;
  for (const legacyKey of LEGACY_KEYS) {
    try {
      localStorage.removeItem(scopedKey(id, legacyKey));
    } catch {
      void 0;
    }
  }
  writeProfiles(data);
  return true;
}
