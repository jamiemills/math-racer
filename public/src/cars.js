import { shade, wheelStyle } from './customize.js';

const SPRITE_W = 600;
const SPRITE_H = 810;
const CX = SPRITE_W / 2;

export const CAR_ASPECT = 0.95;

export const CARS = [
  { id: 'bugatti', name: 'Bugatti Chiron', shortName: 'Chiron', country: 'France', type: 'road', unlock: 0, accent: '#2f6bff' },
  { id: 'koenigsegg', name: 'Koenigsegg Jesko', shortName: 'Jesko', country: 'Sweden', type: 'road', unlock: 0, accent: '#8fb7ff' },
  { id: 'mclaren', name: 'McLaren 720S', shortName: '720S', country: 'United Kingdom', type: 'road', unlock: 0, accent: '#ff7a00' },
  { id: 'lamborghini', name: 'Lamborghini Aventador', shortName: 'Aventador', country: 'Italy', type: 'road', unlock: 0, accent: '#9be000' },
  { id: 'zonda', name: 'Pagani Zonda', shortName: 'Zonda', country: 'Italy', type: 'road', unlock: 0, accent: '#d8c690' },
  { id: 'golf', name: 'Volkswagen Golf', shortName: 'Golf', country: 'Germany', type: 'road', unlock: 0, accent: '#e8edf2' },
  { id: 'byd-u9', name: 'BYD Yangwang U9 Xtreme', shortName: 'U9 Xtreme', country: 'China', type: 'road', unlock: 2000, accent: '#d9ff3d' },
  { id: 'mclaren-speedtail', name: 'McLaren Speedtail', shortName: 'Speedtail', country: 'United Kingdom', type: 'road', unlock: 3500, accent: '#d7c9a6' },
  { id: 'mclaren-artura', name: 'McLaren Artura', shortName: 'Artura', country: 'United Kingdom', type: 'road', unlock: 5000, accent: '#ff7a00' },
  { id: 'mclaren-w1', name: 'McLaren W1', shortName: 'W1', country: 'United Kingdom', type: 'road', unlock: 6500, accent: '#ff5f00' },
  { id: 'ferrari-sf90', name: 'Ferrari SF90 Stradale', shortName: 'SF90', country: 'Italy', type: 'road', unlock: 8000, accent: '#e11d2e' },
  { id: 'maserati-mc20', name: 'Maserati MC20', shortName: 'MC20', country: 'Italy', type: 'road', unlock: 10000, accent: '#1f6fe8' },
  { id: 'lamborghini-revuelto', name: 'Lamborghini Revuelto', shortName: 'Revuelto', country: 'Italy', type: 'road', unlock: 12000, accent: '#9be000' },
  { id: 'pagani-huayra', name: 'Pagani Huayra', shortName: 'Huayra', country: 'Italy', type: 'road', unlock: 14000, accent: '#b8c4d4' },
  { id: 'porsche-911-gt3', name: 'Porsche 911 GT3 RS', shortName: '911 GT3', country: 'Germany', type: 'road', unlock: 16000, accent: '#f4f7fa' },
  { id: 'mercedes-amg-gt', name: 'Mercedes-AMG GT Black Series', shortName: 'AMG GT', country: 'Germany', type: 'road', unlock: 18000, accent: '#1c1f24' },
  { id: 'audi-r8', name: 'Audi R8 V10 GT', shortName: 'R8 GT', country: 'Germany', type: 'road', unlock: 20000, accent: '#b9c4d0' },
  { id: 'corvette-z06', name: 'Chevrolet Corvette Z06', shortName: 'Corvette', country: 'USA', type: 'road', unlock: 22000, accent: '#ffd23f' },
  { id: 'ford-gt', name: 'Ford GT', shortName: 'Ford GT', country: 'USA', type: 'road', unlock: 24000, accent: '#1f4fd6' },
  { id: 'dodge-viper', name: 'Dodge Viper ACR', shortName: 'Viper', country: 'USA', type: 'road', unlock: 26000, accent: '#d91f2b' },
  { id: 'nissan-gtr', name: 'Nissan GT-R Nismo', shortName: 'GT-R', country: 'Japan', type: 'road', unlock: 28000, accent: '#6b7280' },
  { id: 'toyota-supra', name: 'Toyota GR Supra', shortName: 'Supra', country: 'Japan', type: 'road', unlock: 30000, accent: '#f4f7fa' },
  { id: 'honda-nsx', name: 'Honda NSX Type S', shortName: 'NSX', country: 'Japan', type: 'road', unlock: 32000, accent: '#e11d2e' },
  { id: 'rimac-nevera', name: 'Rimac Nevera', shortName: 'Nevera', country: 'Croatia', type: 'road', unlock: 34000, accent: '#24d3ee' },
  { id: 'aston-valkyrie', name: 'Aston Martin Valkyrie', shortName: 'Valkyrie', country: 'United Kingdom', type: 'road', unlock: 36000, accent: '#2f8f5b' },
  { id: 'lotus-emira', name: 'Lotus Emira', shortName: 'Emira', country: 'United Kingdom', type: 'road', unlock: 38000, accent: '#ffd23f' },
  { id: 'f1-apex', name: 'Apex Formula 1', shortName: 'Apex F1', country: 'Formula 1', type: 'f1', unlock: 45000, accent: '#22c9a5' },
  { id: 'f1-rosso', name: 'Scuderia Rosso F1', shortName: 'Rosso F1', country: 'Formula 1', type: 'f1', unlock: 52000, accent: '#d91f2b' },
  { id: 'f1-silver', name: 'Silver Arrow F1', shortName: 'Silver F1', country: 'Formula 1', type: 'f1', unlock: 60000, accent: '#c7ced8' },
  { id: 'f1-papaya', name: 'Papaya Formula 1', shortName: 'Papaya F1', country: 'Formula 1', type: 'f1', unlock: 70000, accent: '#ff7a00' }
];

export const CAR_IDS = CARS.map((car) => car.id);

const SPECS = {
  bugatti: {
    paint: ['#5a92ea', '#1f52c4', '#0d2d85', '#06184a'],
    roof: ['#1d2740', '#080b16'],
    shape: 'bugatti',
    roofHalf: 186,
    shoulderHalf: 252,
    hipHalf: 296,
    bottomHalf: 262,
    glassTopHalf: 108,
    glassBottomHalf: 172,
    glassStyle: 'round',
    wing: 'active',
    wingWidth: 510,
    wingY: 448,
    lights: 'bar',
    exhausts: 'quad',
    badge: 'BUGATTI',
    badgeY: 538,
    accent: '#d7b56d',
    twoTone: true,
    cLine: true,
    vents: true
  },
  koenigsegg: {
    paint: ['#647084', '#343b47', '#1a1e26', '#0a0c11'],
    roof: ['#181d26', '#07090d'],
    shape: 'koenigsegg',
    roofHalf: 166,
    shoulderHalf: 248,
    hipHalf: 302,
    bottomHalf: 266,
    glassTopHalf: 100,
    glassBottomHalf: 160,
    glassStyle: 'sculpted',
    wing: 'swan',
    wingWidth: 486,
    wingY: 444,
    lights: 'round',
    exhausts: 'center',
    badge: 'KOENIGSEGG',
    badgeY: 534,
    accent: '#9fc2ff',
    twoTone: false,
    cLine: false,
    vents: true
  },
  mclaren: {
    paint: ['#ffb15c', '#ff7d0a', '#cf5500', '#7c2f00'],
    roof: ['#23262d', '#0b0c0f'],
    shape: 'mclaren',
    roofHalf: 158,
    shoulderHalf: 244,
    hipHalf: 292,
    bottomHalf: 256,
    glassTopHalf: 104,
    glassBottomHalf: 162,
    glassStyle: 'sculpted',
    wing: 'lip',
    wingWidth: 448,
    wingY: 504,
    lights: 'slim',
    exhausts: 'high',
    badge: 'McLaren',
    badgeY: 542,
    accent: '#ffc58a',
    twoTone: false,
    cLine: false,
    vents: true
  },
  lamborghini: {
    paint: ['#d4fb6c', '#9ade12', '#5c9800', '#2b4d00'],
    roof: ['#1c2410', '#080b04'],
    shape: 'lamborghini',
    roofHalf: 176,
    shoulderHalf: 256,
    hipHalf: 300,
    bottomHalf: 272,
    glassTopHalf: 100,
    glassBottomHalf: 162,
    glassStyle: 'angular',
    wing: 'big',
    wingWidth: 552,
    wingY: 434,
    lights: 'y',
    exhausts: 'hex',
    badge: 'LAMBORGHINI',
    badgeY: 532,
    accent: '#ff5f57',
    twoTone: false,
    cLine: false,
    vents: true
  },
  zonda: {
    paint: ['#f2f5f8', '#c7d1db', '#87939f', '#55606b'],
    roof: ['#20242b', '#0b0d11'],
    shape: 'zonda',
    roofHalf: 180,
    shoulderHalf: 250,
    hipHalf: 300,
    bottomHalf: 256,
    glassTopHalf: 120,
    glassBottomHalf: 190,
    glassStyle: 'oval',
    wing: 'zonda',
    wingWidth: 540,
    wingY: 442,
    lights: 'zonda',
    exhausts: 'zonda',
    badge: 'PAGANI',
    badgeY: 534,
    accent: '#d8c690',
    twoTone: false,
    cLine: false,
    vents: true
  }
};

const SHAPE_GEOMETRY = {
  bugatti: { roofHalf: 186, shoulderHalf: 252, hipHalf: 296, bottomHalf: 262, glassTopHalf: 108, glassBottomHalf: 172, glassStyle: 'round' },
  koenigsegg: { roofHalf: 166, shoulderHalf: 248, hipHalf: 302, bottomHalf: 266, glassTopHalf: 100, glassBottomHalf: 160, glassStyle: 'sculpted' },
  mclaren: { roofHalf: 158, shoulderHalf: 244, hipHalf: 292, bottomHalf: 256, glassTopHalf: 104, glassBottomHalf: 162, glassStyle: 'sculpted' },
  lamborghini: { roofHalf: 176, shoulderHalf: 256, hipHalf: 300, bottomHalf: 272, glassTopHalf: 100, glassBottomHalf: 162, glassStyle: 'angular' },
  zonda: { roofHalf: 180, shoulderHalf: 250, hipHalf: 300, bottomHalf: 256, glassTopHalf: 120, glassBottomHalf: 190, glassStyle: 'oval' },
  speedtail: { roofHalf: 142, shoulderHalf: 246, hipHalf: 302, bottomHalf: 258, glassTopHalf: 96, glassBottomHalf: 150, glassStyle: 'sculpted' },
  track: { roofHalf: 164, shoulderHalf: 262, hipHalf: 304, bottomHalf: 274, glassTopHalf: 100, glassBottomHalf: 158, glassStyle: 'sculpted' }
};

function newSpec(shape, base, options = {}) {
  const geometry = SHAPE_GEOMETRY[shape] ?? SHAPE_GEOMETRY.mclaren;
  return {
    paint: [shade(base, 0.4), shade(base, 0.12), shade(base, -0.24), shade(base, -0.52)],
    roof: [shade(base, -0.62), shade(base, -0.82)],
    shape,
    ...geometry,
    wing: options.wing ?? 'lip',
    wingWidth: options.wingWidth ?? 470,
    wingY: options.wingY ?? 470,
    lights: options.lights ?? 'slim',
    exhausts: options.exhausts ?? 'quad',
    badge: options.badge ?? 'MATH',
    badgeY: options.badgeY ?? 534,
    accent: options.accent ?? shade(base, 0.35),
    twoTone: false,
    cLine: false,
    vents: true
  };
}

Object.assign(SPECS, {
  'byd-u9': newSpec('track', '#e8ff2f', { wing: 'big', wingWidth: 552, wingY: 432, lights: 'bar', exhausts: 'center', badge: 'BYD', accent: '#22d3ee' }),
  'mclaren-speedtail': newSpec('speedtail', '#d7c9a6', { wing: 'lip', wingWidth: 400, wingY: 488, lights: 'slim', exhausts: 'high', badge: 'SPEEDTAIL' }),
  'mclaren-artura': newSpec('mclaren', '#ff7a00', { wing: 'lip', wingY: 496, lights: 'slim', exhausts: 'high', badge: 'ARTURA' }),
  'mclaren-w1': newSpec('track', '#ff5f00', { wing: 'big', wingWidth: 540, wingY: 428, lights: 'slim', exhausts: 'center', badge: 'W1' }),
  'ferrari-sf90': newSpec('lamborghini', '#e11d2e', { wing: 'lip', wingWidth: 460, wingY: 500, lights: 'round', exhausts: 'quad', badge: 'FERRARI' }),
  'maserati-mc20': newSpec('mclaren', '#1f6fe8', { wing: 'lip', wingY: 496, lights: 'slim', exhausts: 'high', badge: 'MASERATI' }),
  'lamborghini-revuelto': newSpec('lamborghini', '#9be000', { wing: 'big', wingWidth: 548, wingY: 430, lights: 'y', exhausts: 'hex', badge: 'REVUELTO' }),
  'pagani-huayra': newSpec('zonda', '#b8c4d4', { wing: 'zonda', wingWidth: 528, wingY: 440, lights: 'zonda', exhausts: 'zonda', badge: 'HUAYRA' }),
  'porsche-911-gt3': newSpec('koenigsegg', '#f4f7fa', { wing: 'big', wingWidth: 520, wingY: 430, lights: 'bar', exhausts: 'center', badge: 'PORSCHE' }),
  'mercedes-amg-gt': newSpec('track', '#1c1f24', { wing: 'big', wingWidth: 548, wingY: 424, lights: 'slim', exhausts: 'quad', badge: 'AMG' }),
  'audi-r8': newSpec('mclaren', '#b9c4d0', { wing: 'lip', wingY: 500, lights: 'slim', exhausts: 'quad', badge: 'AUDI' }),
  'corvette-z06': newSpec('lamborghini', '#ffd23f', { wing: 'lip', wingWidth: 460, wingY: 500, lights: 'slim', exhausts: 'quad', badge: 'CORVETTE' }),
  'ford-gt': newSpec('speedtail', '#1f4fd6', { wing: 'lip', wingWidth: 430, wingY: 492, lights: 'round', exhausts: 'center', badge: 'FORD GT', accent: '#ff8a3d' }),
  'dodge-viper': newSpec('track', '#d91f2b', { wing: 'big', wingWidth: 560, wingY: 422, lights: 'slim', exhausts: 'zonda', badge: 'VIPER' }),
  'nissan-gtr': newSpec('mclaren', '#6b7280', { wing: 'big', wingWidth: 500, wingY: 440, lights: 'round', exhausts: 'quad', badge: 'GT-R' }),
  'toyota-supra': newSpec('mclaren', '#f4f7fa', { wing: 'big', wingWidth: 510, wingY: 436, lights: 'slim', exhausts: 'quad', badge: 'SUPRA', accent: '#e11d2e' }),
  'honda-nsx': newSpec('mclaren', '#e11d2e', { wing: 'lip', wingY: 498, lights: 'slim', exhausts: 'high', badge: 'NSX' }),
  'rimac-nevera': newSpec('koenigsegg', '#24d3ee', { wing: 'lip', wingWidth: 470, wingY: 498, lights: 'slim', exhausts: 'center', badge: 'RIMAC' }),
  'aston-valkyrie': newSpec('track', '#2f8f5b', { wing: 'big', wingWidth: 560, wingY: 420, lights: 'slim', exhausts: 'center', badge: 'ASTON', accent: '#d7c9a6' }),
  'lotus-emira': newSpec('mclaren', '#ffd23f', { wing: 'lip', wingY: 498, lights: 'slim', exhausts: 'quad', badge: 'LOTUS' })
});

const F1_SPECS = {
  'f1-apex': { paint: ['#5ff0d0', '#22c9a5', '#0e8f78', '#06483d'], accent: '#ffd447', badge: 'APEX', number: '07' },
  'f1-rosso': { paint: ['#ff6b6b', '#d91f2b', '#8f0c18', '#45040a'], accent: '#ffd447', badge: 'ROSSO', number: '16' },
  'f1-silver': { paint: ['#f6f9fc', '#c7ced8', '#7f8a97', '#39424d'], accent: '#22c9a5', badge: 'SILVER', number: '44' },
  'f1-papaya': { paint: ['#ffb15c', '#ff7a00', '#b34b00', '#552200'], accent: '#24d3ee', badge: 'PAPAYA', number: '04' }
};

function newSpriteCache() {
  return new Map();
}

let spriteCache = newSpriteCache();
let carbonTile = null;

const SPRITE_CACHE_LIMIT = 14;

function carMeta(id) {
  return CARS.find((car) => car.id === id);
}

export function effectivePaint(spec, custom) {
  if (!custom || !custom.paint || custom.paint === 'stock') return spec.paint;
  return [shade(custom.paint, 0.45), shade(custom.paint, 0.12), shade(custom.paint, -0.24), shade(custom.paint, -0.55)];
}

function sprite(id, custom) {
  const config = custom ?? { paint: 'stock', interior: '#141923', wheels: 'sport', convertible: false };
  const key = `${id}|${config.paint}|${config.interior}|${config.wheels}|${config.convertible ? 1 : 0}|${config.koala ? 1 : 0}`;
  if (spriteCache.has(key)) {
    const cached = spriteCache.get(key);
    spriteCache.delete(key);
    spriteCache.set(key, cached);
    return cached;
  }
  const canvas = document.createElement('canvas');
  canvas.width = SPRITE_W;
  canvas.height = SPRITE_H;
  const ctx = canvas.getContext('2d');
  const meta = carMeta(id);
  if (meta?.type === 'f1') drawF1(ctx, F1_SPECS[id] ?? F1_SPECS['f1-apex'], config);
  else if (id === 'golf') drawGolf(ctx, config);
  else drawSports(ctx, SPECS[id] ?? SPECS.bugatti, config);
  spriteCache.set(key, canvas);
  if (spriteCache.size > SPRITE_CACHE_LIMIT) {
    spriteCache.delete(spriteCache.keys().next().value);
  }
  return canvas;
}

export function getCarSprite(id, custom) {
  return sprite(CAR_IDS.includes(id) ? id : 'bugatti', custom);
}

export function drawCarThumb(canvas, id, custom, modern = false) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (modern) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0c1728');
    bg.addColorStop(0.6, '#0a1220');
    bg.addColorStop(1, '#050a13');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.38, 4, w * 0.5, h * 0.55, Math.max(w, h) * 0.62);
    glow.addColorStop(0, 'rgba(70, 160, 255, 0.22)');
    glow.addColorStop(1, 'rgba(70, 160, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    const floor = ctx.createRadialGradient(w * 0.5, h * 0.9, 2, w * 0.5, h * 0.9, w * 0.32);
    floor.addColorStop(0, 'rgba(120, 200, 255, 0.22)');
    floor.addColorStop(1, 'rgba(120, 200, 255, 0)');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, w, h);
  } else {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.3, 4, w * 0.5, h * 0.55, Math.max(w, h) * 0.7);
    bg.addColorStop(0, '#f4f9ff');
    bg.addColorStop(0.62, '#e5f0ff');
    bg.addColorStop(1, '#d2e5ff');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const floor = ctx.createRadialGradient(w * 0.5, h * 0.9, 2, w * 0.5, h * 0.9, w * 0.3);
    floor.addColorStop(0, 'rgba(20, 34, 64, 0.22)');
    floor.addColorStop(1, 'rgba(20, 34, 64, 0)');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, w, h);
  }

  const image = getCarSprite(id, custom);
  const carHeight = h * 0.94;
  const carWidth = carHeight / CAR_ASPECT;
  ctx.drawImage(image, w * 0.5 - carWidth / 2, h * 0.95 - carHeight, carWidth, carHeight);
}

export function drawShowroom(canvas, id, custom) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const back = ctx.createLinearGradient(0, 0, 0, h);
  back.addColorStop(0, '#070d1d');
  back.addColorStop(0.52, '#0f1c3f');
  back.addColorStop(1, '#050810');
  ctx.fillStyle = back;
  ctx.fillRect(0, 0, w, h);

  const spotlight = ctx.createRadialGradient(w * 0.5, h * 0.12, 8, w * 0.5, h * 0.4, h * 1.05);
  spotlight.addColorStop(0, 'rgba(135, 205, 255, 0.4)');
  spotlight.addColorStop(0.45, 'rgba(70, 125, 225, 0.16)');
  spotlight.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = spotlight;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(120, 190, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 10; i += 1) {
    const y = h * 0.7 + (h * 0.3 * i * i) / 100;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let i = -9; i <= 9; i += 1) {
    ctx.beginPath();
    ctx.moveTo(w / 2 + i * w * 0.026, h * 0.7);
    ctx.lineTo(w / 2 + i * w * 0.15, h);
    ctx.stroke();
  }

  const floorGlow = ctx.createRadialGradient(w / 2, h * 0.84, 10, w / 2, h * 0.84, w * 0.4);
  floorGlow.addColorStop(0, 'rgba(110, 190, 255, 0.28)');
  floorGlow.addColorStop(1, 'rgba(110, 190, 255, 0)');
  ctx.fillStyle = floorGlow;
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.84, w * 0.34, h * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();

  const image = getCarSprite(id, custom);
  const carHeight = h * 0.8;
  const carWidth = carHeight / CAR_ASPECT;
  const carX = w / 2 - carWidth / 2;
  const floorY = h * 0.88;
  const carY = floorY - carHeight;

  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.translate(w / 2, floorY);
  ctx.scale(1, -1);
  ctx.drawImage(image, -carWidth / 2, -carHeight, carWidth, carHeight);
  ctx.restore();

  const fade = ctx.createLinearGradient(0, floorY, 0, floorY + carHeight * 0.4);
  fade.addColorStop(0, 'rgba(5, 8, 16, 0)');
  fade.addColorStop(1, '#050810');
  ctx.fillStyle = fade;
  ctx.fillRect(0, floorY, w, h - floorY);

  ctx.save();
  ctx.shadowColor = 'rgba(95, 175, 255, 0.5)';
  ctx.shadowBlur = 46;
  ctx.drawImage(image, carX, carY, carWidth, carHeight);
  ctx.restore();

  const vignette = ctx.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, h * 1.05);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
}

function rrPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fillRound(ctx, x, y, w, h, r, fill) {
  rrPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function carbonPattern(ctx) {
  if (!carbonTile) {
    carbonTile = document.createElement('canvas');
    carbonTile.width = 16;
    carbonTile.height = 16;
    const tctx = carbonTile.getContext('2d');
    tctx.fillStyle = '#0c0e12';
    tctx.fillRect(0, 0, 16, 16);
    tctx.fillStyle = '#22262e';
    tctx.fillRect(0, 0, 8, 8);
    tctx.fillRect(8, 8, 8, 8);
    tctx.fillStyle = '#343a45';
    tctx.fillRect(2, 2, 4, 4);
    tctx.fillRect(10, 10, 4, 4);
    tctx.fillStyle = '#07080b';
    tctx.fillRect(10, 2, 4, 4);
    tctx.fillRect(2, 10, 4, 4);
  }
  return ctx.createPattern(carbonTile, 'repeat');
}

function fillCarbon(ctx, x, y, w, h, alpha = 0.9) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = carbonPattern(ctx);
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

function buildBodyPath(spec) {
  const p = new Path2D();
  switch (spec.shape) {
    case 'bugatti':
      p.moveTo(CX - 186, 78);
      p.bezierCurveTo(CX - 216, 100, CX - 242, 220, CX - 252, 340);
      p.bezierCurveTo(CX - 264, 432, CX - 292, 520, CX - 296, 618);
      p.bezierCurveTo(CX - 296, 684, CX - 284, 730, CX - 262, 754);
      p.lineTo(CX + 262, 754);
      p.bezierCurveTo(CX + 284, 730, CX + 296, 684, CX + 296, 618);
      p.bezierCurveTo(CX + 292, 520, CX + 264, 432, CX + 252, 340);
      p.bezierCurveTo(CX + 242, 220, CX + 216, 100, CX + 186, 78);
      p.bezierCurveTo(CX + 122, 46, CX - 122, 46, CX - 186, 78);
      break;
    case 'koenigsegg':
      p.moveTo(CX - 166, 96);
      p.bezierCurveTo(CX - 208, 152, CX - 244, 252, CX - 248, 344);
      p.bezierCurveTo(CX - 250, 400, CX - 230, 448, CX - 226, 488);
      p.bezierCurveTo(CX - 238, 540, CX - 300, 582, CX - 302, 642);
      p.bezierCurveTo(CX - 302, 700, CX - 288, 734, CX - 266, 754);
      p.lineTo(CX + 266, 754);
      p.bezierCurveTo(CX + 288, 734, CX + 302, 700, CX + 302, 642);
      p.bezierCurveTo(CX + 300, 582, CX + 238, 540, CX + 226, 488);
      p.bezierCurveTo(CX + 230, 448, CX + 250, 400, CX + 248, 344);
      p.bezierCurveTo(CX + 244, 252, CX + 208, 152, CX + 166, 96);
      p.bezierCurveTo(CX + 108, 62, CX - 108, 62, CX - 166, 96);
      break;
    case 'mclaren':
      p.moveTo(CX - 158, 92);
      p.bezierCurveTo(CX - 206, 150, CX - 236, 258, CX - 244, 352);
      p.bezierCurveTo(CX - 246, 418, CX - 234, 458, CX - 232, 500);
      p.bezierCurveTo(CX - 244, 556, CX - 292, 588, CX - 292, 642);
      p.bezierCurveTo(CX - 292, 700, CX - 278, 732, CX - 256, 752);
      p.lineTo(CX + 256, 752);
      p.bezierCurveTo(CX + 278, 732, CX + 292, 700, CX + 292, 642);
      p.bezierCurveTo(CX + 292, 588, CX + 244, 556, CX + 232, 500);
      p.bezierCurveTo(CX + 234, 458, CX + 246, 418, CX + 244, 352);
      p.bezierCurveTo(CX + 236, 258, CX + 206, 150, CX + 158, 92);
      p.bezierCurveTo(CX + 110, 58, CX - 110, 58, CX - 158, 92);
      break;
    case 'lamborghini':
      p.moveTo(CX - 176, 86);
      p.lineTo(CX - 168, 150);
      p.lineTo(CX - 256, 326);
      p.lineTo(CX - 286, 516);
      p.lineTo(CX - 300, 626);
      p.lineTo(CX - 272, 748);
      p.lineTo(CX + 272, 748);
      p.lineTo(CX + 300, 626);
      p.lineTo(CX + 286, 516);
      p.lineTo(CX + 256, 326);
      p.lineTo(CX + 168, 150);
      p.lineTo(CX + 176, 86);
      p.bezierCurveTo(CX + 118, 50, CX - 118, 50, CX - 176, 86);
      break;
    case 'zonda':
      p.moveTo(CX - 180, 84);
      p.bezierCurveTo(CX - 224, 128, CX - 248, 240, CX - 252, 336);
      p.bezierCurveTo(CX - 272, 430, CX - 302, 520, CX - 300, 610);
      p.bezierCurveTo(CX - 300, 678, CX - 282, 726, CX - 256, 752);
      p.lineTo(CX + 256, 752);
      p.bezierCurveTo(CX + 282, 726, CX + 300, 678, CX + 300, 610);
      p.bezierCurveTo(CX + 302, 520, CX + 272, 430, CX + 252, 336);
      p.bezierCurveTo(CX + 248, 240, CX + 224, 128, CX + 180, 84);
      p.bezierCurveTo(CX + 120, 48, CX - 120, 48, CX - 180, 84);
      break;
    case 'speedtail':
      p.moveTo(CX - 140, 102);
      p.bezierCurveTo(CX - 192, 160, CX - 232, 268, CX - 244, 360);
      p.bezierCurveTo(CX - 254, 436, CX - 240, 484, CX - 236, 520);
      p.bezierCurveTo(CX - 252, 574, CX - 300, 604, CX - 302, 654);
      p.bezierCurveTo(CX - 302, 706, CX - 286, 736, CX - 258, 754);
      p.lineTo(CX + 258, 754);
      p.bezierCurveTo(CX + 286, 736, CX + 302, 706, CX + 302, 654);
      p.bezierCurveTo(CX + 300, 604, CX + 252, 574, CX + 236, 520);
      p.bezierCurveTo(CX + 240, 484, CX + 254, 436, CX + 244, 360);
      p.bezierCurveTo(CX + 232, 268, CX + 192, 160, CX + 140, 102);
      p.bezierCurveTo(CX + 96, 72, CX - 96, 72, CX - 140, 102);
      break;
    case 'track':
      p.moveTo(CX - 164, 88);
      p.bezierCurveTo(CX - 214, 144, CX - 252, 250, CX - 262, 344);
      p.bezierCurveTo(CX - 270, 420, CX - 250, 470, CX - 246, 506);
      p.bezierCurveTo(CX - 256, 562, CX - 304, 596, CX - 304, 648);
      p.bezierCurveTo(CX - 304, 702, CX - 290, 734, CX - 266, 752);
      p.lineTo(CX + 266, 752);
      p.bezierCurveTo(CX + 290, 734, CX + 304, 702, CX + 304, 648);
      p.bezierCurveTo(CX + 304, 596, CX + 256, 562, CX + 246, 506);
      p.bezierCurveTo(CX + 250, 470, CX + 270, 420, CX + 262, 344);
      p.bezierCurveTo(CX + 252, 250, CX + 214, 144, CX + 164, 88);
      p.bezierCurveTo(CX + 114, 58, CX - 114, 58, CX - 164, 88);
      break;
    case 'golf':
      p.moveTo(CX - 196, 92);
      p.lineTo(CX - 252, 186);
      p.lineTo(CX - 262, 380);
      p.lineTo(CX - 276, 636);
      p.lineTo(CX - 258, 752);
      p.lineTo(CX + 258, 752);
      p.lineTo(CX + 276, 636);
      p.lineTo(CX + 262, 380);
      p.lineTo(CX + 252, 186);
      p.lineTo(CX + 196, 92);
      p.bezierCurveTo(CX + 130, 62, CX - 130, 62, CX - 196, 92);
      break;
    default:
      p.moveTo(CX - 176, 80);
      p.bezierCurveTo(CX - 226, 140, CX - 250, 250, CX - 256, 348);
      p.bezierCurveTo(CX - 268, 440, CX - 292, 530, CX - 292, 622);
      p.bezierCurveTo(CX - 292, 686, CX - 280, 730, CX - 258, 754);
      p.lineTo(CX + 258, 754);
      p.bezierCurveTo(CX + 280, 730, CX + 292, 686, CX + 292, 622);
      p.bezierCurveTo(CX + 292, 530, CX + 268, 440, CX + 256, 348);
      p.bezierCurveTo(CX + 250, 250, CX + 226, 140, CX + 176, 80);
      p.bezierCurveTo(CX + 118, 52, CX - 118, 52, CX - 176, 80);
  }
  p.closePath();
  return p;
}

function drawVisibleRearWheels(ctx, spec, custom) {
  const style = wheelStyle(custom?.wheels);
  const half = spec.bottomHalf ?? 260;
  for (const side of [-1, 1]) {
    const x = CX + side * (half - 26);
    const y = 744;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 626, SPRITE_W, 184);
    ctx.clip();
    const tyre = ctx.createRadialGradient(x - side * 10, y - 24, 8, x, y, 90);
    tyre.addColorStop(0, '#22252c');
    tyre.addColorStop(0.55, '#0f1116');
    tyre.addColorStop(1, '#050608');
    ctx.fillStyle = tyre;
    ctx.beginPath();
    ctx.ellipse(x, y, 58, 84, side * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.arc(x, y - 36 + i * 18, 43, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
    const rim = ctx.createLinearGradient(x - 30, y - 34, x + 30, y + 36);
    rim.addColorStop(0, shade(style.rim, 0.2));
    rim.addColorStop(0.55, style.rim);
    rim.addColorStop(1, shade(style.rim, -0.5));
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.ellipse(x - side * 6, y - 10, 30, 47, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = shade(style.rim, -0.72);
    ctx.beginPath();
    ctx.ellipse(x - side * 6, y - 10, 16, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = style.caliper;
    ctx.fillRect(x - 11, y + 4, 22, 18);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y - 4, 54, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.restore();
  }
}

function paintGradient(ctx, spec, custom) {
  const paint = effectivePaint(spec, custom);
  const g = ctx.createLinearGradient(0, 56, 0, 768);
  g.addColorStop(0, paint[0]);
  g.addColorStop(0.26, paint[1]);
  g.addColorStop(0.62, paint[2]);
  g.addColorStop(1, paint[3]);
  return g;
}

function drawWheels(ctx, spec, custom) {
  for (const side of [-1, 1]) {
    const x = side < 0 ? -12 : SPRITE_W - 106;
    const y = 574;
    const w = 118;
    const h = 224;
    const tire = ctx.createLinearGradient(x, 0, x + w, 0);
    tire.addColorStop(0, side < 0 ? '#040507' : '#0a0b0e');
    tire.addColorStop(0.45, '#202329');
    tire.addColorStop(0.75, '#13151a');
    tire.addColorStop(1, side < 0 ? '#0a0b0e' : '#040507');
    fillRound(ctx, x, y, w, h, 44, tire);

    ctx.save();
    rrPath(ctx, x, y, w, h, 44);
    ctx.clip();
    ctx.strokeStyle = 'rgba(210, 220, 235, 0.06)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 9; i += 1) {
      const ty = y + 26 + i * 22;
      ctx.beginPath();
      ctx.moveTo(x, ty);
      ctx.quadraticCurveTo(x + w / 2, ty + 8, x + w, ty);
      ctx.stroke();
    }
    const style = wheelStyle(custom?.wheels);
    const rimX = side < 0 ? x + w - 34 : x + 12;
    const rim = ctx.createLinearGradient(rimX, 0, rimX + 22, 0);
    rim.addColorStop(0, shade(style.rim, 0.2));
    rim.addColorStop(0.45, style.rim);
    rim.addColorStop(1, shade(style.rim, -0.55));
    ctx.fillStyle = rim;
    ctx.fillRect(rimX, y + 30, 22, h - 60);
    ctx.fillStyle = shade(style.rim, -0.65);
    ctx.fillRect(rimX + (side < 0 ? 14 : 0), y + 58, 8, h - 116);
    ctx.fillStyle = style.caliper;
    ctx.fillRect(rimX + (side < 0 ? 2 : 10), y + h * 0.52, 9, 46);
    ctx.strokeStyle = 'rgba(220, 228, 240, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(side < 0 ? x + w - 4 : x + 4, y + h - 58, 34, -Math.PI * 0.7, Math.PI * 0.7, side > 0);
    ctx.stroke();
    ctx.restore();
  }
}

function drawKoala(ctx, x, y, scale, open = false) {
  const s = scale;
  ctx.save();
  ctx.globalAlpha = open ? 1 : 0.9;

  ctx.fillStyle = 'rgba(8, 12, 20, 0.28)';
  ctx.beginPath();
  ctx.ellipse(x, y + 58 * s, 54 * s, 18 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  const body = ctx.createLinearGradient(x - 40 * s, y + 20 * s, x + 40 * s, y + 80 * s);
  body.addColorStop(0, '#9aa19d');
  body.addColorStop(0.55, '#7b827e');
  body.addColorStop(1, '#5f6562');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y + 58 * s, 55 * s, 46 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(48, 54, 52, 0.65)';
  ctx.lineWidth = 1.4 * s;
  for (let i = 0; i < 9; i += 1) {
    const angle = -Math.PI * 0.85 + i * 0.22;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * 30 * s, y + 48 * s + Math.sin(angle) * 12 * s);
    ctx.quadraticCurveTo(
      x + Math.cos(angle) * 48 * s,
      y + 64 * s + Math.sin(angle) * 16 * s,
      x + Math.cos(angle) * 54 * s,
      y + 80 * s
    );
    ctx.stroke();
  }

  const drawEar = (side) => {
    const ex = x + side * 43 * s;
    const ey = y - 19 * s;
    ctx.fillStyle = '#787f7b';
    for (let i = 0; i < 10; i += 1) {
      const angle = (Math.PI * 2 * i) / 10;
      ctx.beginPath();
      ctx.arc(ex + Math.cos(angle) * 25 * s, ey + Math.sin(angle) * 24 * s, 15 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(ex, ey, 27 * s, 0, Math.PI * 2);
    ctx.fill();
    const inner = ctx.createRadialGradient(ex - 4 * s, ey - 4 * s, 2 * s, ex, ey, 20 * s);
    inner.addColorStop(0, '#f4ede1');
    inner.addColorStop(0.7, '#ded4c5');
    inner.addColorStop(1, '#bfb3a3');
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.arc(ex, ey, 18 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(112, 94, 88, 0.42)';
    ctx.beginPath();
    ctx.arc(ex + side * 2 * s, ey + 1 * s, 9 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 236, 228, 0.5)';
    ctx.lineWidth = 1.2 * s;
    for (let i = 0; i < 6; i += 1) {
      const angle = Math.PI * 1.05 + (i / 6) * Math.PI * 0.9;
      ctx.beginPath();
      ctx.moveTo(ex + Math.cos(angle) * 20 * s, ey + Math.sin(angle) * 20 * s);
      ctx.lineTo(ex + Math.cos(angle) * 30 * s, ey + Math.sin(angle) * 30 * s);
      ctx.stroke();
    }
  };
  drawEar(-1);
  drawEar(1);

  const head = ctx.createRadialGradient(x - 12 * s, y - 20 * s, 4 * s, x, y, 50 * s);
  head.addColorStop(0, '#b7bdb8');
  head.addColorStop(0.45, '#8f9691');
  head.addColorStop(0.8, '#6f7672');
  head.addColorStop(1, '#58605c');
  ctx.fillStyle = head;
  ctx.beginPath();
  ctx.ellipse(x, y, 44 * s, 48 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(232, 236, 230, 0.55)';
  ctx.lineWidth = 1.1 * s;
  for (let i = 0; i < 14; i += 1) {
    const angle = -Math.PI * 0.9 + i * 0.16;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * 35 * s, y + Math.sin(angle) * 38 * s);
    ctx.lineTo(x + Math.cos(angle) * 45 * s, y + Math.sin(angle) * 49 * s);
    ctx.stroke();
  }

  ctx.fillStyle = '#e7e0d3';
  ctx.beginPath();
  ctx.ellipse(x - 25 * s, y + 17 * s, 25 * s, 18 * s, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(196, 184, 168, 0.5)';
  ctx.beginPath();
  ctx.ellipse(x - 10 * s, y + 22 * s, 14 * s, 10 * s, 0.1, 0, Math.PI * 2);
  ctx.fill();

  const nose = ctx.createRadialGradient(x - 46 * s, y + 5 * s, 1, x - 42 * s, y + 9 * s, 12 * s);
  nose.addColorStop(0, '#5b514c');
  nose.addColorStop(0.45, '#2e2927');
  nose.addColorStop(1, '#141110');
  ctx.fillStyle = nose;
  ctx.beginPath();
  ctx.ellipse(x - 43 * s, y + 9 * s, 11 * s, 8 * s, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x - 46 * s, y + 5 * s, 3 * s, 1.8 * s, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3b3431';
  ctx.lineWidth = 1.4 * s;
  ctx.beginPath();
  ctx.moveTo(x - 38 * s, y + 14 * s);
  ctx.lineTo(x - 30 * s, y + 17 * s);
  ctx.moveTo(x - 38 * s, y + 17 * s);
  ctx.lineTo(x - 30 * s, y + 22 * s);
  ctx.stroke();

  const eye = (ex, ey, size, openEye = true) => {
    ctx.fillStyle = '#1c1714';
    ctx.beginPath();
    ctx.ellipse(ex, ey, size, openEye ? size * 1.25 : size * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.beginPath();
    ctx.arc(ex - size * 0.3, ey - size * 0.4, size * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(80, 62, 52, 0.5)';
    ctx.beginPath();
    ctx.arc(ex, ey, size * 1.7, 0, Math.PI * 2);
    ctx.fill();
  };
  eye(x - 16 * s, y - 6 * s, 4.2 * s);
  eye(x + 23 * s, y - 7 * s, 3.4 * s);

  ctx.strokeStyle = 'rgba(60, 54, 50, 0.5)';
  ctx.lineWidth = 1.1 * s;
  ctx.beginPath();
  ctx.moveTo(x - 24 * s, y - 18 * s);
  ctx.quadraticCurveTo(x - 16 * s, y - 22 * s, x - 8 * s, y - 17 * s);
  ctx.moveTo(x + 16 * s, y - 18 * s);
  ctx.quadraticCurveTo(x + 24 * s, y - 21 * s, x + 31 * s, y - 16 * s);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.beginPath();
  ctx.ellipse(x - 18 * s, y - 27 * s, 18 * s, 10 * s, -0.4, 0, Math.PI * 2);
  ctx.fill();

  if (!open) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.ellipse(x - 10 * s, y - 8 * s, 40 * s, 52 * s, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGlass(ctx, spec, custom) {
  const glass = new Path2D();
  const topY = 212;
  const bottomY = 424;
  const interior = custom?.interior ?? '#141923';
  if (spec.glassStyle === 'oval') {
    glass.ellipse(CX, 318, spec.glassBottomHalf, 112, 0, 0, Math.PI * 2);
  } else if (spec.glassStyle === 'angular') {
    glass.moveTo(CX - spec.glassTopHalf, topY);
    glass.lineTo(CX - spec.glassBottomHalf, bottomY - 12);
    glass.lineTo(CX - spec.glassBottomHalf + 30, bottomY);
    glass.lineTo(CX + spec.glassBottomHalf - 30, bottomY);
    glass.lineTo(CX + spec.glassBottomHalf, bottomY - 12);
    glass.lineTo(CX + spec.glassTopHalf, topY);
  } else {
    glass.moveTo(CX - spec.glassTopHalf, topY);
    glass.bezierCurveTo(CX - 154, 264, CX - 196, 352, CX - spec.glassBottomHalf, bottomY);
    glass.lineTo(CX + spec.glassBottomHalf, bottomY);
    glass.bezierCurveTo(CX + 196, 352, CX + 154, 264, CX + spec.glassTopHalf, topY);
  }
  glass.closePath();

  if (custom?.convertible) {
    const open = new Path2D();
    open.moveTo(CX - spec.roofHalf * 0.62, 96);
    open.bezierCurveTo(CX - spec.roofHalf * 0.8, 200, CX - spec.glassBottomHalf * 1.05, 320, CX - spec.glassBottomHalf, 438);
    open.lineTo(CX + spec.glassBottomHalf, 438);
    open.bezierCurveTo(CX + spec.glassBottomHalf * 1.05, 320, CX + spec.roofHalf * 0.8, 200, CX + spec.roofHalf * 0.62, 96);
    open.bezierCurveTo(CX + 80, 78, CX - 80, 78, CX - spec.roofHalf * 0.62, 96);
    open.closePath();
    const cabin = ctx.createLinearGradient(0, 90, 0, 440);
    cabin.addColorStop(0, shade(interior, 0.22));
    cabin.addColorStop(0.55, interior);
    cabin.addColorStop(1, shade(interior, -0.48));
    ctx.save();
    ctx.fillStyle = cabin;
    ctx.fill(open);
    ctx.save();
    ctx.clip(open);
    fillRound(ctx, CX - 92, 176, 64, 56, 16, shade(interior, 0.28));
    fillRound(ctx, CX + 28, 176, 64, 56, 16, shade(interior, 0.28));
    fillRound(ctx, CX - 84, 214, 48, 62, 12, shade(interior, -0.16));
    fillRound(ctx, CX + 36, 214, 48, 62, 12, shade(interior, -0.16));
    ctx.strokeStyle = shade(interior, 0.6);
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(CX - 60, 306, 48, Math.PI, 0);
    ctx.arc(CX + 60, 306, 48, Math.PI, 0);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CX - spec.roofHalf * 0.5, 150);
    ctx.lineTo(CX + spec.roofHalf * 0.5, 150);
    ctx.stroke();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.ellipse(CX, 430, spec.glassBottomHalf * 0.6, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    if (custom?.koala) drawKoala(ctx, CX - 54, 252, 1.05, true);
    ctx.restore();
    ctx.strokeStyle = 'rgba(4, 7, 12, 0.95)';
    ctx.lineWidth = 8;
    ctx.stroke(open);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2;
    ctx.stroke(open);
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.fillStyle = '#05080d';
  ctx.fill(glass);

  const reflect = ctx.createLinearGradient(0, topY, 0, bottomY);
  reflect.addColorStop(0, '#7fa9c4');
  reflect.addColorStop(0.24, '#4f7898');
  reflect.addColorStop(0.52, '#264157');
  reflect.addColorStop(0.82, '#0f1d2a');
  reflect.addColorStop(1, '#070d14');
  ctx.fillStyle = reflect;
  ctx.fill(glass);

  ctx.clip(glass);
  const skyBand = ctx.createLinearGradient(0, topY, 0, topY + 78);
  skyBand.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
  skyBand.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = skyBand;
  ctx.fillRect(CX - 260, topY, 520, 92);
  const shine = ctx.createLinearGradient(CX - 190, topY, CX + 110, bottomY);
  shine.addColorStop(0, 'rgba(255, 255, 255, 0)');
  shine.addColorStop(0.42, 'rgba(255, 255, 255, 0.26)');
  shine.addColorStop(0.54, 'rgba(255, 255, 255, 0.05)');
  shine.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = shine;
  ctx.fillRect(CX - 230, topY, 460, bottomY - topY);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  ctx.ellipse(CX - 96, topY + 60, 82, 24, -0.24, 0, Math.PI * 2);
  ctx.ellipse(CX + 58, topY + 96, 50, 16, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(225, 240, 255, 0.1)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 5; i += 1) {
    const y = topY + 42 + i * 40;
    ctx.beginPath();
    ctx.moveTo(CX - 180, y);
    ctx.quadraticCurveTo(CX, y + 7, CX + 180, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.32;
  fillRound(ctx, CX - 74, 300, 50, 76, 14, shade(interior, 0.12));
  fillRound(ctx, CX + 24, 300, 50, 76, 14, shade(interior, 0.12));
  ctx.globalAlpha = 1;
  if (custom?.koala) drawKoala(ctx, CX - 50, 300, 0.95, false);
  ctx.restore();

  ctx.strokeStyle = 'rgba(4, 7, 12, 0.95)';
  ctx.lineWidth = 8;
  ctx.stroke(glass);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.stroke(glass);

  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(CX - spec.glassTopHalf + 8, topY + 2);
  ctx.quadraticCurveTo(CX, topY - 6, CX + spec.glassTopHalf - 8, topY + 2);
  ctx.stroke();
  ctx.restore();
}

function drawRoof(ctx, spec, custom) {
  if (custom?.convertible) return;
  ctx.save();
  const roof = ctx.createLinearGradient(0, 52, 0, 206);
  roof.addColorStop(0, spec.roof[0]);
  roof.addColorStop(1, spec.roof[1]);
  ctx.globalAlpha = spec.twoTone ? 0.94 : 0.16;
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(CX - spec.roofHalf - 4, 62);
  ctx.quadraticCurveTo(CX, 44, CX + spec.roofHalf + 4, 62);
  ctx.lineTo(CX + spec.glassTopHalf + 24, 204);
  ctx.lineTo(CX - spec.glassTopHalf - 24, 204);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  const sheen = ctx.createLinearGradient(CX - 180, 60, CX + 120, 204);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
  sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.05)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.moveTo(CX - spec.roofHalf + 6, 66);
  ctx.quadraticCurveTo(CX, 52, CX + spec.roofHalf - 6, 66);
  ctx.lineTo(CX + spec.glassTopHalf + 12, 198);
  ctx.lineTo(CX - spec.glassTopHalf - 12, 198);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(CX - spec.glassTopHalf - 22, 204);
  ctx.quadraticCurveTo(CX, 192, CX + spec.glassTopHalf + 22, 204);
  ctx.stroke();
  ctx.restore();
}

function drawMirrors(ctx, spec) {
  for (const side of [-1, 1]) {
    const x = CX + side * (spec.shoulderHalf - 112);
    ctx.save();
    ctx.translate(x, 300);
    ctx.rotate(side * 0.12);
    fillRound(ctx, -22, -14, 44, 30, 12, 'rgba(7, 9, 14, 0.94)');
    fillRound(ctx, -18, -11, 36, 20, 9, spec.paint[1]);
    fillRound(ctx, -13, -8, 18, 9, 4, 'rgba(170, 222, 250, 0.9)');
    ctx.restore();
  }
}

function drawWing(ctx, spec) {
  if (!spec.wing) return;
  const width = spec.wingWidth;
  const y = spec.wingY;

  ctx.save();
  ctx.fillStyle = 'rgba(4, 7, 13, 0.42)';
  ctx.beginPath();
  ctx.ellipse(CX, y + 76, width * 0.46, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (spec.wing === 'active') {
    for (const offset of [-92, 70]) {
      const pylon = ctx.createLinearGradient(0, y + 10, 0, y + 104);
      pylon.addColorStop(0, '#7a8698');
      pylon.addColorStop(0.45, '#2a303b');
      pylon.addColorStop(1, '#0a0c11');
      fillRound(ctx, CX + offset, y + 18, 20, 96, 8, pylon);
    }
    const blade = ctx.createLinearGradient(CX - width / 2, y, CX + width / 2, y);
    blade.addColorStop(0, '#081026');
    blade.addColorStop(0.2, spec.paint[1]);
    blade.addColorStop(0.5, '#5b8ce6');
    blade.addColorStop(0.8, spec.paint[2]);
    blade.addColorStop(1, '#081026');
    fillRound(ctx, CX - width / 2, y, width, 38, 15, blade);
    ctx.fillStyle = 'rgba(4, 7, 13, 0.68)';
    ctx.fillRect(CX - width / 2 + 8, y + 30, width - 16, 8);
    ctx.strokeStyle = 'rgba(226, 236, 255, 0.7)';
    ctx.lineWidth = 1.8;
    rrPath(ctx, CX - width / 2, y, width, 38, 15);
    ctx.stroke();
    ctx.fillStyle = '#0b0f16';
    ctx.fillRect(CX - width / 2 - 14, y - 14, 16, 64);
    ctx.fillRect(CX + width / 2 - 2, y - 14, 16, 64);
    ctx.fillStyle = 'rgba(255, 60, 50, 0.95)';
    ctx.fillRect(CX - 52, y + 32, 104, 5);
    return;
  }

  if (spec.wing === 'swan') {
    for (const side of [-1, 1]) {
      ctx.strokeStyle = '#14181f';
      ctx.lineWidth = 20;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(CX + side * 112, y + 120);
      ctx.bezierCurveTo(CX + side * 144, y + 66, CX + side * 164, y + 34, CX + side * 186, y + 8);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(185, 205, 235, 0.32)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.save();
    ctx.shadowColor = 'rgba(130, 170, 255, 0.4)';
    ctx.shadowBlur = 16;
    fillRound(ctx, CX - width / 2, y, width, 28, 11, '#171c25');
    ctx.restore();
    fillCarbon(ctx, CX - width / 2, y, width, 28, 0.8);
    ctx.strokeStyle = 'rgba(175, 205, 255, 0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CX - width / 2 + 10, y + 4);
    ctx.lineTo(CX + width / 2 - 10, y + 4);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 65, 55, 0.95)';
    ctx.fillRect(CX - 66, y + 28, 132, 6);
    return;
  }

  if (spec.wing === 'lip') {
    const lip = ctx.createLinearGradient(0, y, 0, y + 32);
    lip.addColorStop(0, spec.paint[0]);
    lip.addColorStop(0.45, spec.paint[1]);
    lip.addColorStop(1, '#301300');
    fillRound(ctx, CX - width / 2, y, width, 28, 10, lip);
    ctx.fillStyle = 'rgba(4, 7, 13, 0.55)';
    ctx.fillRect(CX - width / 2 + 10, y + 22, width - 20, 8);
    ctx.strokeStyle = 'rgba(255, 224, 190, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(CX - width / 2 + 10, y + 3);
    ctx.lineTo(CX + width / 2 - 10, y + 3);
    ctx.stroke();
    return;
  }

  if (spec.wing === 'zonda') {
    for (const side of [-1, 1]) {
      ctx.strokeStyle = '#252a31';
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(CX + side * 64, y + 112);
      ctx.bezierCurveTo(CX + side * 72, y + 76, CX + side * 74, y + 48, CX + side * 76, y + 24);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(190, 205, 225, 0.35)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.moveTo(CX - width / 2, y + 20);
    ctx.quadraticCurveTo(CX, y - 8, CX + width / 2, y + 20);
    ctx.quadraticCurveTo(CX, y + 44, CX - width / 2, y + 20);
    ctx.closePath();
    ctx.fillStyle = '#171b22';
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(CX - width / 2, y + 20);
    ctx.quadraticCurveTo(CX, y - 8, CX + width / 2, y + 20);
    ctx.quadraticCurveTo(CX, y + 44, CX - width / 2, y + 20);
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = carbonPattern(ctx);
    ctx.fillRect(CX - width / 2, y - 12, width, 62);
    ctx.restore();
    ctx.strokeStyle = 'rgba(225, 235, 248, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CX - width / 2 + 12, y + 18);
    ctx.quadraticCurveTo(CX, y - 6, CX + width / 2 - 12, y + 18);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 60, 50, 0.95)';
    ctx.fillRect(CX - 56, y + 30, 112, 5);
    ctx.fillStyle = '#13161c';
    ctx.beginPath();
    ctx.moveTo(CX - width / 2 - 16, y - 12);
    ctx.lineTo(CX - width / 2 + 8, y - 8);
    ctx.lineTo(CX - width / 2 + 8, y + 48);
    ctx.lineTo(CX - width / 2 - 16, y + 40);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(CX + width / 2 + 16, y - 12);
    ctx.lineTo(CX + width / 2 - 8, y - 8);
    ctx.lineTo(CX + width / 2 - 8, y + 48);
    ctx.lineTo(CX + width / 2 + 16, y + 40);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (spec.wing === 'big') {
    for (const offset of [-132, 114]) {
      const pylon = ctx.createLinearGradient(0, y + 20, 0, y + 128);
      pylon.addColorStop(0, '#565c66');
      pylon.addColorStop(1, '#0a0b0f');
      fillRound(ctx, CX + offset, y + 28, 18, 108, 6, pylon);
    }
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 24;
    fillRound(ctx, CX - width / 2, y, width, 40, 9, '#171a20');
    ctx.restore();
    fillCarbon(ctx, CX - width / 2, y, width, 40, 0.5);
    ctx.fillStyle = 'rgba(165, 230, 0, 0.75)';
    ctx.fillRect(CX - width / 2 + 8, y + 35, width - 16, 3);
    ctx.fillStyle = '#16191f';
    ctx.beginPath();
    ctx.moveTo(CX - width / 2 - 18, y - 22);
    ctx.lineTo(CX - width / 2 + 4, y - 22);
    ctx.lineTo(CX - width / 2 + 4, y + 66);
    ctx.lineTo(CX - width / 2 - 18, y + 58);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(CX + width / 2 + 18, y - 22);
    ctx.lineTo(CX + width / 2 - 4, y - 22);
    ctx.lineTo(CX + width / 2 - 4, y + 66);
    ctx.lineTo(CX + width / 2 + 18, y + 58);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(205, 225, 235, 0.38)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(CX - width / 2 + 12, y + 3);
    ctx.lineTo(CX + width / 2 - 12, y + 3);
    ctx.stroke();
  }
}

function drawFascia(ctx, spec) {
  ctx.save();
  const panel = ctx.createLinearGradient(0, 478, 0, 706);
  panel.addColorStop(0, 'rgba(8, 11, 17, 0.16)');
  panel.addColorStop(0.42, 'rgba(5, 7, 12, 0.36)');
  panel.addColorStop(1, 'rgba(2, 3, 6, 0.66)');
  ctx.fillStyle = panel;
  ctx.beginPath();
  ctx.moveTo(CX - 212, 486);
  ctx.quadraticCurveTo(CX, 514, CX + 212, 486);
  ctx.lineTo(CX + 244, 704);
  ctx.quadraticCurveTo(CX, 730, CX - 244, 704);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(CX - 212, 486);
  ctx.quadraticCurveTo(CX, 514, CX + 212, 486);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(CX + side * (spec.shoulderHalf - 24), 402);
    ctx.lineTo(CX + side * (spec.hipHalf - 12), 590);
    ctx.lineTo(CX + side * (spec.bottomHalf - 6), 700);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.beginPath();
  ctx.ellipse(CX, 532, 210, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function lightGlow(ctx, x, y, radius, color) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, color);
  glow.addColorStop(1, 'rgba(255, 40, 40, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function drawLights(ctx, spec) {
  ctx.save();
  if (spec.lights === 'bar') {
    lightGlow(ctx, CX, 590, 274, 'rgba(255, 45, 45, 0.36)');
    const bar = ctx.createLinearGradient(CX - 220, 0, CX + 220, 0);
    bar.addColorStop(0, '#4d0606');
    bar.addColorStop(0.12, '#ff2020');
    bar.addColorStop(0.5, '#ffa0a0');
    bar.addColorStop(0.88, '#ff2020');
    bar.addColorStop(1, '#4d0606');
    fillRound(ctx, CX - 222, 578, 444, 24, 12, bar);
    ctx.fillStyle = 'rgba(255, 246, 246, 0.95)';
    for (let x = CX - 200; x <= CX + 194; x += 27) ctx.fillRect(x, 583, 13, 5);
    for (const side of [-1, 1]) {
      ctx.strokeStyle = 'rgba(255, 55, 55, 0.9)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(CX + side * 228, 608, 28, Math.PI * 0.15, Math.PI * 0.85, side < 0);
      ctx.stroke();
    }
  } else if (spec.lights === 'round') {
    for (const side of [-1, 1]) {
      const x = CX + side * 170;
      lightGlow(ctx, x, 598, 90, 'rgba(255, 60, 40, 0.4)');
      ctx.beginPath();
      ctx.arc(x, 598, 40, 0, Math.PI * 2);
      ctx.fillStyle = '#160805';
      ctx.fill();
      ctx.strokeStyle = '#ff5236';
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, 598, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe4d8';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, 598, 32, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 130, 100, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (spec.lights === 'slim') {
    for (const side of [-1, 1]) {
      const x = CX + side * 176;
      lightGlow(ctx, x, 592, 96, 'rgba(255, 80, 40, 0.32)');
      ctx.save();
      ctx.translate(x, 592);
      ctx.rotate(side * 0.045);
      const strip = ctx.createLinearGradient(-88, 0, 88, 0);
      strip.addColorStop(0, 'rgba(58, 8, 0, 0.95)');
      strip.addColorStop(0.32, '#ff5a20');
      strip.addColorStop(0.5, '#fff2e6');
      strip.addColorStop(0.68, '#ff4810');
      strip.addColorStop(1, 'rgba(58, 8, 0, 0.95)');
      fillRound(ctx, -88, -11, 176, 22, 11, strip);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(-72, -3, 62, 4);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255, 70, 50, 0.95)';
    ctx.fillRect(CX - 44, 614, 88, 7);
  } else if (spec.lights === 'zonda') {
    for (const side of [-1, 1]) {
      const x = CX + side * 176;
      lightGlow(ctx, x, 598, 104, 'rgba(255, 55, 40, 0.36)');
      ctx.beginPath();
      ctx.ellipse(x, 598, 72, 34, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1c0a08';
      ctx.fill();
      ctx.strokeStyle = '#d6dde7';
      ctx.lineWidth = 4;
      ctx.stroke();
      for (const offset of [-26, 26]) {
        ctx.beginPath();
        ctx.arc(x + offset, 598, 17, 0, Math.PI * 2);
        ctx.fillStyle = '#ff5a3c';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + offset, 598, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#ffe6db';
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, 598, 60, 24, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (spec.lights === 'y') {
    for (const side of [-1, 1]) {
      const x = CX + side * 184;
      lightGlow(ctx, x, 596, 110, 'rgba(255, 40, 30, 0.38)');
      ctx.strokeStyle = '#ff3a2c';
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - side * 38, 546);
      ctx.lineTo(x, 592);
      ctx.lineTo(x - side * 38, 640);
      ctx.moveTo(x, 592);
      ctx.lineTo(x + side * 44, 630);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 244, 240, 0.95)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.strokeStyle = 'rgba(255, 120, 100, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x - 66, 562);
      ctx.lineTo(x + 58, 562);
      ctx.moveTo(x - 66, 626);
      ctx.lineTo(x + 58, 626);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function exhaustTip(ctx, x, y, r) {
  const ring = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  ring.addColorStop(0, '#eef3f9');
  ring.addColorStop(0.3, '#7c8490');
  ring.addColorStop(0.58, '#252930');
  ring.addColorStop(0.84, '#c2c9d3');
  ring.addColorStop(1, '#4a505a');
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = ring;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
  ctx.fillStyle = '#06070a';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 180, 120, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function hexPath(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawExhausts(ctx, spec) {
  if (spec.exhausts === 'quad') {
    for (const x of [CX - 50, CX + 50]) {
      exhaustTip(ctx, x, 724, 28);
      exhaustTip(ctx, x, 762, 19);
    }
  } else if (spec.exhausts === 'center') {
    const ring = ctx.createRadialGradient(CX, 732, 8, CX, 732, 58);
    ring.addColorStop(0, '#06070a');
    ring.addColorStop(0.64, '#1d2026');
    ring.addColorStop(0.86, '#cfd4dc');
    ring.addColorStop(1, '#565c66');
    ctx.beginPath();
    ctx.arc(CX, 732, 58, 0, Math.PI * 2);
    ctx.fillStyle = ring;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(CX, 732, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#05060a';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 150, 90, 0.42)';
    ctx.lineWidth = 3;
    ctx.stroke();
  } else if (spec.exhausts === 'high') {
    for (const x of [CX - 44, CX + 44]) {
      exhaustTip(ctx, x, 664, 23);
    }
  } else if (spec.exhausts === 'zonda') {
    const housing = ctx.createRadialGradient(CX, 724, 8, CX, 724, 66);
    housing.addColorStop(0, '#20242b');
    housing.addColorStop(0.7, '#0d1014');
    housing.addColorStop(0.92, '#a7afb9');
    housing.addColorStop(1, '#3b414a');
    ctx.beginPath();
    ctx.arc(CX, 724, 66, 0, Math.PI * 2);
    ctx.fillStyle = housing;
    ctx.fill();
    ctx.strokeStyle = 'rgba(220, 228, 238, 0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (const [dx, dy] of [
      [-23, -22],
      [23, -22],
      [-23, 22],
      [23, 22]
    ]) {
      exhaustTip(ctx, CX + dx, 724 + dy, 14);
    }
  } else if (spec.exhausts === 'hex') {
    const ring = ctx.createLinearGradient(CX - 50, 700, CX + 50, 766);
    ring.addColorStop(0, '#eef3f9');
    ring.addColorStop(0.4, '#6c7480');
    ring.addColorStop(0.72, '#1d2026');
    ring.addColorStop(1, '#c2c9d3');
    hexPath(ctx, CX, 734, 52);
    ctx.fillStyle = ring;
    ctx.fill();
    hexPath(ctx, CX, 734, 38);
    ctx.fillStyle = '#05060a';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 120, 70, 0.38)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

function drawDiffuser(ctx) {
  ctx.save();
  const startY = 712;
  const width = 408;
  const diffuser = ctx.createLinearGradient(0, startY, 0, 784);
  diffuser.addColorStop(0, '#1b1f27');
  diffuser.addColorStop(1, '#07080c');
  ctx.beginPath();
  ctx.moveTo(CX - width / 2, startY);
  ctx.lineTo(CX + width / 2, startY);
  ctx.lineTo(CX + width / 2 + 26, 780);
  ctx.lineTo(CX - width / 2 - 26, 780);
  ctx.closePath();
  ctx.fillStyle = diffuser;
  ctx.fill();
  ctx.clip();
  ctx.globalAlpha = 0.78;
  ctx.fillStyle = carbonPattern(ctx);
  ctx.fillRect(CX - width / 2, startY, width, 76);
  ctx.globalAlpha = 1;
  for (let i = -3; i <= 3; i += 1) {
    const x = CX + i * 56;
    const fin = ctx.createLinearGradient(x, startY, x, 780);
    fin.addColorStop(0, '#3f4550');
    fin.addColorStop(1, '#0a0c10');
    ctx.fillStyle = fin;
    ctx.fillRect(x - 6, startY + 6, 12, 66);
  }
  ctx.restore();

  const mesh = ctx.createLinearGradient(0, startY, 0, startY + 26);
  mesh.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
  mesh.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = mesh;
  ctx.fillRect(CX - 252, startY, 504, 26);
}

function drawBadge(ctx, spec) {
  const isScript = spec.badge === 'McLaren';
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const gradient = ctx.createLinearGradient(CX - 120, 0, CX + 120, 0);
  gradient.addColorStop(0, 'rgba(180, 188, 200, 0.75)');
  gradient.addColorStop(0.5, '#ffffff');
  gradient.addColorStop(1, 'rgba(180, 188, 200, 0.75)');
  ctx.fillStyle = gradient;
  ctx.font = `${isScript ? '700 italic' : '900'} ${isScript ? 27 : 18}px "Trebuchet MS", sans-serif`;
  if (typeof ctx.letterSpacing === 'string') ctx.letterSpacing = isScript ? '0px' : '8px';
  ctx.fillText(spec.badge, CX, spec.badgeY);
  ctx.restore();
}

function drawSports(ctx, spec, custom) {
  const paint = effectivePaint(spec, custom);
  if (paint !== spec.paint) {
    spec = { ...spec, paint, roof: [shade(custom.paint, -0.62), shade(custom.paint, -0.84)] };
  }
  const body = buildBodyPath(spec);
  drawWheels(ctx, spec, custom);

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = paintGradient(ctx, spec, custom);
  ctx.fill(body);
  ctx.restore();

  ctx.save();
  ctx.clip(body);
  const horizontal = ctx.createLinearGradient(44, 0, 556, 0);
  horizontal.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
  horizontal.addColorStop(0.13, 'rgba(0, 0, 0, 0.1)');
  horizontal.addColorStop(0.34, 'rgba(255, 255, 255, 0.2)');
  horizontal.addColorStop(0.48, 'rgba(255, 255, 255, 0.06)');
  horizontal.addColorStop(0.76, 'rgba(0, 0, 0, 0.18)');
  horizontal.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
  ctx.fillStyle = horizontal;
  ctx.fillRect(0, 0, SPRITE_W, SPRITE_H);

  const clearcoat = ctx.createRadialGradient(CX - 140, 300, 10, CX - 140, 300, 380);
  clearcoat.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
  clearcoat.addColorStop(0.5, 'rgba(255, 255, 255, 0.06)');
  clearcoat.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = clearcoat;
  ctx.fillRect(0, 0, SPRITE_W, SPRITE_H);

  for (const side of [-1, 1]) {
    const haunch = ctx.createRadialGradient(
      CX + side * (spec.hipHalf - 66),
      580,
      6,
      CX + side * (spec.hipHalf - 66),
      580,
      150
    );
    haunch.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
    haunch.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = haunch;
    ctx.fillRect(0, 420, SPRITE_W, 300);
  }

  const lower = ctx.createLinearGradient(0, 620, 0, 780);
  lower.addColorStop(0, 'rgba(0, 0, 0, 0)');
  lower.addColorStop(1, 'rgba(0, 0, 0, 0.52)');
  ctx.fillStyle = lower;
  ctx.fillRect(0, 620, SPRITE_W, 190);

  const sheen = ctx.createLinearGradient(CX - 270, 700, CX + 270, 450);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
  sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, SPRITE_W, SPRITE_H);

  const shoulderLight = ctx.createLinearGradient(0, 330, 0, 380);
  shoulderLight.addColorStop(0, 'rgba(255, 255, 255, 0)');
  shoulderLight.addColorStop(0.5, 'rgba(255, 255, 255, 0.22)');
  shoulderLight.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = shoulderLight;
  ctx.fillRect(0, 330, SPRITE_W, 50);

  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.strokeStyle = '#04060a';
  ctx.lineWidth = 5;
  for (let i = 0; i < 4; i += 1) {
    const y = 430 + i * 12;
    ctx.beginPath();
    ctx.moveTo(CX - 132, y);
    ctx.quadraticCurveTo(CX, y + 8, CX + 132, y);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 4; i += 1) {
    const y = 428 + i * 12;
    ctx.beginPath();
    ctx.moveTo(CX - 130, y);
    ctx.quadraticCurveTo(CX, y + 7, CX + 130, y);
    ctx.stroke();
  }
  ctx.restore();

  const stripe = ctx.createLinearGradient(0, 60, 0, 760);
  stripe.addColorStop(0, 'rgba(255, 255, 255, 0)');
  stripe.addColorStop(0.16, 'rgba(255, 255, 255, 0.24)');
  stripe.addColorStop(0.76, 'rgba(255, 255, 255, 0.16)');
  stripe.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = stripe;
  ctx.beginPath();
  ctx.moveTo(CX - 26, 60);
  ctx.lineTo(CX + 26, 60);
  ctx.lineTo(CX + 18, 760);
  ctx.lineTo(CX - 18, 760);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.lineWidth = 2.6;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(CX + side * (spec.shoulderHalf - 16), 376);
    ctx.bezierCurveTo(
      CX + side * (spec.shoulderHalf + 16),
      450,
      CX + side * (spec.hipHalf - 4),
      520,
      CX + side * (spec.hipHalf - 20),
      614
    );
    ctx.stroke();
  }

  if (spec.vents) {
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = '#05070b';
    for (let i = 0; i < 5; i += 1) {
      ctx.fillRect(CX - 264, 600 + i * 14, 58, 6);
      ctx.fillRect(CX + 206, 600 + i * 14, 58, 6);
    }
    ctx.globalAlpha = 1;
  }

  for (const side of [-1, 1]) {
    const arch = ctx.createRadialGradient(
      CX + side * (spec.hipHalf - 32),
      728,
      8,
      CX + side * (spec.hipHalf - 32),
      728,
      92
    );
    arch.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    arch.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = arch;
    ctx.fillRect(CX + side * (spec.hipHalf - 32) - 92, 636, 184, 150);
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(5, 8, 14, 0.82)';
  ctx.lineWidth = 3;
  ctx.stroke(body);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 1.4;
  ctx.stroke(body);

  for (const side of [-1, 1]) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(CX + side * (spec.hipHalf - 40), 754, 58, Math.PI * 1.08, Math.PI * 1.62);
    ctx.stroke();
  }

  drawRoof(ctx, spec, custom);
  drawMirrors(ctx, spec);
  drawGlass(ctx, spec, custom);
  drawWing(ctx, spec);
  drawFascia(ctx, spec);
  drawLights(ctx, spec);
  drawExhausts(ctx, spec);
  drawDiffuser(ctx);
  drawBadge(ctx, spec);

  ctx.save();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CX - 252, 686);
  ctx.quadraticCurveTo(CX, 710, CX + 252, 686);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.moveTo(CX - 252, 683);
  ctx.quadraticCurveTo(CX, 707, CX + 252, 683);
  ctx.stroke();
  ctx.restore();

  if (spec.lights === 'y') {
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = '#05070b';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(CX - 276, 634 + i * 14);
      ctx.lineTo(CX - 220, 642 + i * 14);
      ctx.moveTo(CX + 220, 642 + i * 14);
      ctx.lineTo(CX + 276, 634 + i * 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(CX - 150, 128, 78, 12, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawVisibleRearWheels(ctx, spec, custom);
}

function drawF1(ctx, spec, custom) {
  const paint = effectivePaint(spec, custom);
  const base = paint[1];
  const style = wheelStyle(custom?.wheels);
  const interior = custom?.interior ?? '#141923';

  for (const side of [-1, 1]) {
    const x = side < 0 ? -18 : SPRITE_W - 132;
    const tire = ctx.createLinearGradient(x, 0, x + 150, 0);
    tire.addColorStop(0, '#050608');
    tire.addColorStop(0.5, '#1f2229');
    tire.addColorStop(1, '#050608');
    fillRound(ctx, x, 514, 150, 288, 52, tire);
    ctx.save();
    rrPath(ctx, x, 514, 150, 288, 52);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 10; i += 1) {
      const ty = 540 + i * 24;
      ctx.beginPath();
      ctx.moveTo(x, ty);
      ctx.quadraticCurveTo(x + 75, ty + 8, x + 150, ty);
      ctx.stroke();
    }
    ctx.fillStyle = style.rim;
    ctx.beginPath();
    ctx.ellipse(side < 0 ? x + 150 : x, 742, 16, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = style.caliper;
    ctx.fillRect(side < 0 ? x + 126 : x + 8, 706, 16, 42);
    ctx.restore();
  }

  for (const side of [-1, 1]) {
    ctx.strokeStyle = '#aeb7c4';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(CX + side * 72, 590);
    ctx.lineTo(CX + side * 164, 618);
    ctx.moveTo(CX + side * 72, 640);
    ctx.lineTo(CX + side * 164, 664);
    ctx.stroke();
  }

  ctx.fillStyle = '#0b0d12';
  ctx.fillRect(CX - 20, 220, 40, 86);

  const body = new Path2D();
  body.moveTo(CX - 58, 246);
  body.bezierCurveTo(CX - 96, 320, CX - 110, 440, CX - 106, 560);
  body.bezierCurveTo(CX - 104, 650, CX - 96, 700, CX - 76, 730);
  body.lineTo(CX + 76, 730);
  body.bezierCurveTo(CX + 96, 700, CX + 104, 650, CX + 106, 560);
  body.bezierCurveTo(CX + 110, 440, CX + 96, 320, CX + 58, 246);
  body.closePath();
  const bodyPaint = ctx.createLinearGradient(0, 246, 0, 740);
  bodyPaint.addColorStop(0, paint[0]);
  bodyPaint.addColorStop(0.45, paint[1]);
  bodyPaint.addColorStop(1, paint[3]);
  ctx.fillStyle = bodyPaint;
  ctx.fill(body);
  ctx.strokeStyle = 'rgba(5, 8, 14, 0.8)';
  ctx.lineWidth = 3;
  ctx.stroke(body);

  ctx.fillStyle = '#090b10';
  fillRound(ctx, CX - 44, 212, 88, 62, 18, '#090b10');
  ctx.fillStyle = paint[0];
  fillRound(ctx, CX - 34, 224, 68, 18, 8, paint[0]);
  ctx.fillStyle = '#11141a';
  fillRound(ctx, CX - 24, 250, 48, 32, 12, '#11141a');
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  fillRound(ctx, CX - 18, 256, 36, 5, 2.5, 'rgba(255, 255, 255, 0.2)');

  if (custom?.koala) {
    drawKoala(ctx, CX, 300, 0.92, true);
  } else {
    ctx.fillStyle = interior;
    ctx.beginPath();
    ctx.arc(CX, 320, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = paint[0];
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CX - 38, 330);
  ctx.bezierCurveTo(CX - 24, 302, CX + 24, 302, CX + 38, 330);
  ctx.stroke();

  const wingGradient = ctx.createLinearGradient(0, 152, 0, 196);
  wingGradient.addColorStop(0, paint[0]);
  wingGradient.addColorStop(0.6, paint[1]);
  wingGradient.addColorStop(1, paint[3]);
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = wingGradient;
  ctx.beginPath();
  ctx.moveTo(CX - 292, 158);
  ctx.lineTo(CX + 292, 158);
  ctx.lineTo(CX + 280, 196);
  ctx.lineTo(CX - 280, 196);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CX - 272, 166);
  ctx.lineTo(CX + 272, 166);
  ctx.stroke();
  ctx.fillStyle = spec.accent;
  ctx.fillRect(CX - 250, 184, 500, 5);

  for (const side of [-1, 1]) {
    ctx.fillStyle = '#171b22';
    ctx.beginPath();
    ctx.moveTo(CX + side * 292, 120);
    ctx.lineTo(CX + side * 312, 120);
    ctx.lineTo(CX + side * 300, 252);
    ctx.lineTo(CX + side * 282, 244);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = spec.accent;
    ctx.fillRect(CX + side * 288 - 10, 134, 20, 6);
  }

  ctx.fillStyle = '#20252d';
  fillRound(ctx, CX - 96, 676, 192, 16, 8, '#20252d');
  ctx.fillStyle = '#0a0c10';
  ctx.beginPath();
  ctx.moveTo(CX - 128, 700);
  ctx.lineTo(CX + 128, 700);
  ctx.lineTo(CX + 152, 764);
  ctx.lineTo(CX - 152, 764);
  ctx.closePath();
  ctx.fill();
  for (let i = -2; i <= 2; i += 1) {
    ctx.fillStyle = '#272d36';
    ctx.fillRect(CX + i * 48 - 5, 706, 10, 54);
  }
  ctx.strokeStyle = 'rgba(255, 90, 70, 0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(CX - 24, 654);
  ctx.lineTo(CX + 24, 654);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(CX, 730, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#0a0c10';
  ctx.fill();
  ctx.strokeStyle = '#b9c2cd';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '900 18px "Trebuchet MS", sans-serif';
  ctx.letterSpacing = '6px';
  ctx.fillText(spec.badge, CX, 214);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = 'rgba(10, 14, 20, 0.55)';
  fillRound(ctx, CX - 22, 356, 44, 22, 6, 'rgba(10, 14, 20, 0.55)');
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.number, CX, 367);
  ctx.restore();
}

function drawGolf(ctx, custom) {
  const spec = {
    shape: 'golf',
    roofHalf: 198,
    shoulderHalf: 262,
    hipHalf: 282,
    bottomHalf: 264
  };
  const body = buildBodyPath(spec);

  for (const side of [-1, 1]) {
    const x = side < 0 ? -10 : SPRITE_W - 102;
    const tire = ctx.createLinearGradient(x, 0, x + 112, 0);
    tire.addColorStop(0, '#070809');
    tire.addColorStop(0.5, '#1f2127');
    tire.addColorStop(1, '#070809');
    fillRound(ctx, x, 598, 112, 206, 38, tire);
    ctx.save();
    rrPath(ctx, x, 598, 112, 206, 38);
    ctx.clip();
    const style = wheelStyle(custom?.wheels);
    ctx.fillStyle = style.rim;
    ctx.fillRect(side < 0 ? x + 82 : x + 12, 630, 18, 142);
    ctx.fillStyle = style.caliper;
    ctx.fillRect(side < 0 ? x + 84 : x + 14, 688, 14, 34);
    ctx.restore();
  }

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.46)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  const customPaint = custom?.paint && custom.paint !== 'stock' ? custom.paint : null;
  const paint = ctx.createLinearGradient(0, 58, 0, 766);
  paint.addColorStop(0, customPaint ? shade(customPaint, 0.45) : '#ffffff');
  paint.addColorStop(0.3, customPaint ? shade(customPaint, 0.18) : '#f4f7fa');
  paint.addColorStop(0.62, customPaint ? shade(customPaint, -0.2) : '#dee6ed');
  paint.addColorStop(1, customPaint ? shade(customPaint, -0.5) : '#a8b4c0');
  ctx.fillStyle = paint;
  ctx.fill(body);
  ctx.restore();

  ctx.save();
  ctx.clip(body);
  const shade = ctx.createLinearGradient(44, 0, 556, 0);
  shade.addColorStop(0, 'rgba(18, 28, 44, 0.38)');
  shade.addColorStop(0.14, 'rgba(18, 28, 44, 0.03)');
  shade.addColorStop(0.4, 'rgba(255, 255, 255, 0.42)');
  shade.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
  shade.addColorStop(0.85, 'rgba(18, 28, 44, 0.12)');
  shade.addColorStop(1, 'rgba(18, 28, 44, 0.42)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, SPRITE_W, SPRITE_H);
  const lower = ctx.createLinearGradient(0, 610, 0, 766);
  lower.addColorStop(0, 'rgba(18, 28, 44, 0)');
  lower.addColorStop(1, 'rgba(18, 28, 44, 0.36)');
  ctx.fillStyle = lower;
  ctx.fillRect(0, 610, SPRITE_W, 170);
  const gloss = ctx.createRadialGradient(CX - 140, 340, 10, CX - 140, 340, 330);
  gloss.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
  gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gloss;
  ctx.fillRect(0, 0, SPRITE_W, SPRITE_H);
  ctx.restore();

  ctx.strokeStyle = 'rgba(10, 18, 30, 0.5)';
  ctx.lineWidth = 3;
  ctx.stroke(body);

  const spoiler = ctx.createLinearGradient(0, 98, 0, 156);
  spoiler.addColorStop(0, '#313842');
  spoiler.addColorStop(0.5, '#171b22');
  spoiler.addColorStop(1, '#0b0e13');
  ctx.fillStyle = spoiler;
  ctx.beginPath();
  ctx.moveTo(CX - 186, 104);
  ctx.quadraticCurveTo(CX, 82, CX + 186, 104);
  ctx.lineTo(CX + 198, 156);
  ctx.quadraticCurveTo(CX, 176, CX - 198, 156);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(CX - 184, 106);
  ctx.quadraticCurveTo(CX, 84, CX + 184, 106);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(18, 28, 44, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = 'rgba(18, 28, 44, 0.25)';
  ctx.fillRect(CX - 176, 148, 352, 6);

  const glass = new Path2D();
  glass.moveTo(CX - 156, 176);
  glass.bezierCurveTo(CX - 188, 252, CX - 196, 356, CX - 198, 440);
  glass.lineTo(CX + 198, 440);
  glass.bezierCurveTo(CX + 196, 356, CX + 188, 252, CX + 156, 176);
  glass.closePath();
  const glassGradient = ctx.createLinearGradient(0, 176, 0, 440);
  glassGradient.addColorStop(0, '#c2e0f2');
  glassGradient.addColorStop(0.35, '#6f9ab8');
  glassGradient.addColorStop(0.7, '#2c475f');
  glassGradient.addColorStop(1, '#101d29');
  ctx.fillStyle = glassGradient;
  ctx.fill(glass);
  ctx.save();
  ctx.clip(glass);
  const shine = ctx.createLinearGradient(CX - 160, 178, CX + 70, 440);
  shine.addColorStop(0, 'rgba(255, 255, 255, 0)');
  shine.addColorStop(0.45, 'rgba(255, 255, 255, 0.3)');
  shine.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = shine;
  ctx.fillRect(CX - 210, 168, 420, 290);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.beginPath();
  ctx.ellipse(CX - 76, 240, 92, 27, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 26, 38, 0.4)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(CX - 2, 180);
  ctx.lineTo(CX - 8, 308);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.moveTo(CX - 8, 308);
  ctx.lineTo(CX + 74, 292);
  ctx.stroke();
  if (custom?.koala) drawKoala(ctx, CX - 52, 300, 0.96, false);
  ctx.restore();
  ctx.strokeStyle = 'rgba(12, 20, 30, 0.55)';
  ctx.lineWidth = 5;
  ctx.stroke(glass);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.stroke(glass);

  for (const side of [-1, 1]) {
    const x = CX + side * 198;
    const lamp = ctx.createLinearGradient(x - 64, 0, x + 64, 0);
    lamp.addColorStop(0, '#4d0a0a');
    lamp.addColorStop(0.35, '#d62828');
    lamp.addColorStop(0.6, '#ff8a7a');
    lamp.addColorStop(1, '#6c1010');
    fillRound(ctx, x - 64, 508, 128, 92, 17, lamp);
    ctx.fillStyle = 'rgba(255, 232, 224, 0.82)';
    ctx.fillRect(x - 54, 556, 108, 13);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.fillRect(x - 54, 518, 108, 6);
    ctx.strokeStyle = 'rgba(18, 8, 8, 0.55)';
    ctx.lineWidth = 2.5;
    rrPath(ctx, x - 64, 508, 128, 92, 17);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 246, 240, 0.9)';
    ctx.fillRect(x - 42, 530, 32, 6);
  }

  ctx.beginPath();
  ctx.arc(CX, 554, 37, 0, Math.PI * 2);
  const chrome = ctx.createLinearGradient(CX - 37, 517, CX + 37, 591);
  chrome.addColorStop(0, '#f3f7fa');
  chrome.addColorStop(0.5, '#bcc7d2');
  chrome.addColorStop(1, '#8b97a4');
  ctx.fillStyle = chrome;
  ctx.fill();
  ctx.strokeStyle = '#6c7987';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#39434f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(CX - 16, 537);
  ctx.lineTo(CX - 5, 560);
  ctx.lineTo(CX + 5, 537);
  ctx.moveTo(CX - 13, 570);
  ctx.lineTo(CX, 545);
  ctx.lineTo(CX + 13, 570);
  ctx.stroke();

  ctx.fillStyle = '#46525f';
  ctx.font = '900 22px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '7px';
  ctx.fillText('GOLF', CX, 626);
  ctx.letterSpacing = '0px';

  const bumper = ctx.createLinearGradient(0, 634, 0, 768);
  bumper.addColorStop(0, '#e7edf2');
  bumper.addColorStop(0.5, '#bec8d2');
  bumper.addColorStop(1, '#87949f');
  ctx.fillStyle = bumper;
  ctx.beginPath();
  ctx.moveTo(CX - 254, 638);
  ctx.quadraticCurveTo(CX, 668, CX + 254, 638);
  ctx.lineTo(CX + 254, 726);
  ctx.quadraticCurveTo(CX, 760, CX - 254, 726);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#12151b';
  ctx.beginPath();
  ctx.moveTo(CX - 240, 724);
  ctx.quadraticCurveTo(CX, 752, CX + 240, 724);
  ctx.lineTo(CX + 240, 762);
  ctx.lineTo(CX - 240, 762);
  ctx.closePath();
  ctx.fill();

  for (const x of [CX + 74, CX + 118]) {
    ctx.beginPath();
    ctx.arc(x, 736, 20, 0, Math.PI * 2);
    ctx.fillStyle = '#c8ced6';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 736, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#08090c';
    ctx.fill();
  }

  fillRound(ctx, CX - 48, 682, 96, 33, 6, '#f4f6f8');
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 2;
  rrPath(ctx, CX - 48, 682, 96, 33, 6);
  ctx.stroke();
  ctx.fillStyle = '#17203a';
  ctx.font = '900 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GOLF', CX, 699);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 2.5;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(CX + side * 244, 460);
    ctx.bezierCurveTo(CX + side * 266, 530, CX + side * 272, 606, CX + side * 254, 664);
    ctx.stroke();
  }

  for (const side of [-1, 1]) {
    const arch = ctx.createRadialGradient(
      CX + side * 244,
      742,
      8,
      CX + side * 244,
      742,
      90
    );
    arch.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
    arch.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = arch;
    ctx.fillRect(CX + side * 244 - 90, 660, 180, 150);
  }

  drawVisibleRearWheels(ctx, { bottomHalf: 258 }, custom);
}
