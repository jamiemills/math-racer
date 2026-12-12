import { activeKey } from './profiles.js';

const CAR_IDS = [
  'bugatti',
  'koenigsegg',
  'mclaren',
  'lamborghini',
  'zonda',
  'golf',
  'byd-u9',
  'mclaren-speedtail',
  'mclaren-artura',
  'mclaren-w1',
  'ferrari-sf90',
  'maserati-mc20',
  'lamborghini-revuelto',
  'pagani-huayra',
  'porsche-911-gt3',
  'mercedes-amg-gt',
  'audi-r8',
  'corvette-z06',
  'ford-gt',
  'dodge-viper',
  'nissan-gtr',
  'toyota-supra',
  'honda-nsx',
  'rimac-nevera',
  'aston-valkyrie',
  'lotus-emira',
  'f1-apex',
  'f1-rosso',
  'f1-silver',
  'f1-papaya'
];

export const DEFAULT_SETTINGS = {
  mathEnabled: true,
  sound: true,
  calmMotion: false,
  christmas: true,
  koala: false,
  leftHanded: false,
  largeText: false,
  readQuestions: false,
  highContrast: false,
  modernStyle: true,
  world: 'christmas'
};

export function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(activeKey('math-racer-settings-v1')) ?? '{}');
    if (!raw || typeof raw !== 'object') return { ...DEFAULT_SETTINGS };
    return {
      mathEnabled: raw.mathEnabled !== false,
      sound: raw.sound !== false,
      calmMotion: raw.calmMotion === true,
      christmas: raw.christmas !== false,
      koala: raw.koala === true,
      leftHanded: raw.leftHanded === true,
      largeText: raw.largeText === true,
      readQuestions: raw.readQuestions === true,
      highContrast: raw.highContrast === true,
      modernStyle: raw.modernStyle !== false,
      world: typeof raw.world === 'string' ? raw.world : 'christmas'
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(activeKey('math-racer-settings-v1'), JSON.stringify(settings));
  } catch {
    void 0;
  }
}

export function loadName() {
  try {
    return localStorage.getItem(activeKey('math-racer-name-v1')) ?? '';
  } catch {
    return '';
  }
}

export function saveName(name) {
  try {
    localStorage.setItem(activeKey('math-racer-name-v1'), name);
  } catch {
    void 0;
  }
}

export function loadTables() {
  try {
    const value = Number(localStorage.getItem(activeKey('math-racer-tables-v1')));
    return [8, 10, 12].includes(value) ? value : 8;
  } catch {
    return 8;
  }
}

export function saveTables(tables) {
  try {
    localStorage.setItem(activeKey('math-racer-tables-v1'), String(tables));
  } catch {
    void 0;
  }
}

export function getClientId() {
  try {
    const key = activeKey('math-racer-client-v1');
    const existing = localStorage.getItem(key);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) return existing;
    const id = crypto.randomUUID();
    localStorage.setItem(key, id);
    return id;
  } catch {
    return `guest-${Math.random().toString(36).slice(2, 12)}`;
  }
}

export function loadCar() {
  try {
    const value = localStorage.getItem(activeKey('math-racer-car-v1'));
    return CAR_IDS.includes(value) ? value : 'bugatti';
  } catch {
    return 'bugatti';
  }
}

export function saveCar(id) {
  if (!CAR_IDS.includes(id)) return;
  try {
    localStorage.setItem(activeKey('math-racer-car-v1'), id);
  } catch {
    void 0;
  }
}
