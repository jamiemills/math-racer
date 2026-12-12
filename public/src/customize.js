import { activeKey } from './profiles.js';

function storageKey() {
  return activeKey('math-racer-customisations-v1');
}

export const PAINTS = [
  { id: 'racing-red', name: 'Racing Red', hex: '#d91f2b' },
  { id: 'papaya', name: 'Papaya', hex: '#ff7a00' },
  { id: 'riviera', name: 'Riviera Blue', hex: '#1f5ed6' },
  { id: 'verde', name: 'Verde', hex: '#8fd400' },
  { id: 'midtnight', name: 'Midnight', hex: '#151a26' },
  { id: 'pearl', name: 'Pearl White', hex: '#f4f7fa' },
  { id: 'solar', name: 'Solar Yellow', hex: '#ffd23f' },
  { id: 'violet', name: 'Violet', hex: '#7c4dff' },
  { id: 'cyan', name: 'Cyan', hex: '#24d3ee' },
  { id: 'rose', name: 'Rose', hex: '#ff5fa2' }
];

export const INTERIORS = [
  { id: 'black', name: 'Black', hex: '#141923' },
  { id: 'tan', name: 'Tan', hex: '#b98b5a' },
  { id: 'red', name: 'Red', hex: '#7d2327' },
  { id: 'cream', name: 'Cream', hex: '#e8dfc8' },
  { id: 'blue', name: 'Blue', hex: '#274a78' }
];

export const WHEELS = [
  { id: 'sport', name: 'Sport', rim: '#c7ced8', caliper: '#ff5f57' },
  { id: 'black', name: 'Black', rim: '#3a404b', caliper: '#ffd447' },
  { id: 'chrome', name: 'Chrome', rim: '#eef3f9', caliper: '#22c9a5' },
  { id: 'gold', name: 'Gold', rim: '#e8c15b', caliper: '#11151f' },
  { id: 'carbon', name: 'Carbon', rim: '#22262e', caliper: '#6ee7ff' }
];

export function defaultCustomisation() {
  return { paint: 'stock', interior: INTERIORS[0].hex, wheels: 'sport', convertible: false };
}

export function loadCustomisations() {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey()) ?? '{}');
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}

function sanitise(raw) {
  const base = defaultCustomisation();
  if (!raw || typeof raw !== 'object') return base;
  const paint = raw.paint === 'stock' || /^#[0-9a-f]{6}$/i.test(raw.paint ?? '') ? raw.paint : base.paint;
  const interior = INTERIORS.some((item) => item.hex === raw.interior) ? raw.interior : base.interior;
  const wheels = WHEELS.some((item) => item.id === raw.wheels) ? raw.wheels : base.wheels;
  return { paint, interior, wheels, convertible: raw.convertible === true };
}

export function loadCustomisation(carId) {
  const all = loadCustomisations();
  return sanitise(all[carId]);
}

export function saveCustomisation(carId, config) {
  const all = loadCustomisations();
  all[carId] = sanitise(config);
  try {
    localStorage.setItem(storageKey(), JSON.stringify(all));
  } catch {
    void 0;
  }
  return all[carId];
}

export function resetCustomisation(carId) {
  return saveCustomisation(carId, defaultCustomisation());
}

export function wheelStyle(id) {
  return WHEELS.find((item) => item.id === id) ?? WHEELS[0];
}

export function shade(hex, amount) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const target = amount < 0 ? 0 : 255;
  const ratio = Math.abs(amount);
  const mix = (channel) => Math.round(channel + (target - channel) * ratio);
  return `#${[mix(r), mix(g), mix(b)].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}
