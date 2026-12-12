import { CAR_ASPECT, getCarSprite } from './cars.js';
import { getWorld } from './worlds.js';
import { levelSpeed, QuestionDeck } from './math.js';
import { computeScore } from './score.js';
import { clamp } from './util.js';

const VIEW = 1000;
const HIT_P = 0.965;
const RUN_MS = 60000;
const COUNTDOWN_MS = 3000;
const LANE_LIMIT = 1.28;
const STEP_MS = 1000 / 60;

const COLORS = {
  ink: '#1f2547',
  coral: '#ff5f57',
  coralDark: '#d93535',
  gold: '#ffd447',
  goldDark: '#d99a00',
  teal: '#22c9a5',
  purple: '#7c5cff',
  sky: '#8fe0ff'
};

function curveAt(t) {
  return 0.09 * Math.sin(t * 0.0024) + 0.05 * Math.sin(t * 0.0011 + 1.7) + 0.02 * Math.sin(t * 0.0048 + 0.9);
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function pick(values) {
  return values[Math.floor(Math.random() * values.length)];
}

function shuffle(values) {
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

let asphaltTileCache = null;

function hash01(value) {
  const result = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return result - Math.floor(result);
}

function asphaltTile() {
  if (asphaltTileCache) return asphaltTileCache;
  const size = 160;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 3200; i += 1) {
    const light = Math.random() < 0.42;
    const alpha = light ? 0.03 + Math.random() * 0.05 : 0.04 + Math.random() * 0.1;
    ctx.fillStyle = light ? `rgba(230, 238, 250, ${alpha})` : `rgba(8, 12, 20, ${alpha})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  for (let i = 0; i < 26; i += 1) {
    ctx.strokeStyle = `rgba(10, 14, 22, ${0.06 + Math.random() * 0.1})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    ctx.moveTo(x, y);
    for (let j = 0; j < 4; j += 1) {
      x += (Math.random() - 0.5) * 26;
      y += 5 + Math.random() * 18;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  asphaltTileCache = canvas;
  return canvas;
}

function ctxFillFlower(ctx, x, y, radius, color) {
  for (let i = 0; i < 4; i += 1) {
    const angle = (Math.PI / 2) * i + 0.4;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffd447';
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.45, 0, Math.PI * 2);
  ctx.fill();
}

let grassTileCache = null;

function grassTile() {
  if (grassTileCache) return grassTileCache;
  const size = 140;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 2200; i += 1) {
    const light = Math.random() < 0.5;
    const alpha = 0.04 + Math.random() * 0.08;
    ctx.fillStyle = light ? `rgba(220, 255, 170, ${alpha})` : `rgba(24, 92, 30, ${alpha})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1, 1 + Math.random() * 2);
  }
  for (let i = 0; i < 300; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.strokeStyle = Math.random() < 0.5 ? 'rgba(210, 255, 160, 0.1)' : 'rgba(20, 84, 28, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 3, y - 2 - Math.random() * 4);
    ctx.stroke();
  }
  grassTileCache = canvas;
  return canvas;
}

let cobbleTileCache = null;
let snowTileCache = null;
let sandTileCache = null;

function cobbleTile() {
  if (cobbleTileCache) return cobbleTileCache;
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  for (let y = 0; y < size; y += 16) {
    for (let x = (y / 16) % 2 === 0 ? 0 : 8; x < size; x += 16) {
      ctx.fillStyle = `rgba(${70 + Math.random() * 30}, ${60 + Math.random() * 24}, ${50 + Math.random() * 20}, 0.5)`;
      ctx.beginPath();
      ctx.ellipse(x + 8, y + 8, 7, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(20, 16, 12, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
  cobbleTileCache = canvas;
  return canvas;
}

function snowTile() {
  if (snowTileCache) return snowTileCache;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 900; i += 1) {
    const light = Math.random() < 0.7;
    ctx.fillStyle = light
      ? `rgba(255, 255, 255, ${0.08 + Math.random() * 0.14})`
      : `rgba(120, 150, 180, ${0.05 + Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1);
  }
  snowTileCache = canvas;
  return canvas;
}

function sandTile() {
  if (sandTileCache) return sandTileCache;
  const size = 120;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 2200; i += 1) {
    const light = Math.random() < 0.5;
    ctx.fillStyle = light
      ? `rgba(255, 235, 195, ${0.05 + Math.random() * 0.1})`
      : `rgba(90, 65, 35, ${0.05 + Math.random() * 0.1})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1);
  }
  sandTileCache = canvas;
  return canvas;
}

function pathRoundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function fillRoundRect(ctx, x, y, width, height, radius, color) {
  pathRoundRect(ctx, x, y, width, height, radius);
  ctx.fillStyle = color;
  ctx.fill();
}

export class MathRacer {
  constructor(canvas, hooks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.hooks = hooks;
    this.phase = 'idle';
    this.options = { tables: 8, mathEnabled: true, calmMotion: false, carId: 'bugatti', worldId: 'christmas', christmas: true, fontFamily: '"Trebuchet MS", "Segoe UI", sans-serif' };
    this.running = false;
    this.frameId = 0;
    this.resizeFrame = 0;
    this.lastFrame = 0;
    this.accumulator = 0;
    this.hudAccumulator = 0;
    this.calm = false;
    this.W = 0;
    this.H = 0;
    this.dpr = 1;
    this.objects = [];
    this.particles = [];
    this.floaters = [];
    this.travel = 0;
    this.prevTravel = 0;
    this.timeLeftMs = RUN_MS;
    this.countdownMs = COUNTDOWN_MS;
    this.lastCountdownNumber = 4;
    this.speed = 0;
    this.coins = 0;
    this.correct = 0;
    this.wrong = 0;
    this.jumps = 0;
    this.drift = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.shield = false;
    this.magnetLeft = 0;
    this.boostLeft = 0;
    this.airborne = 0;
    this.slowTimer = 0;
    this.shake = 0;
    this.flash = 0;
    this.goFlash = 0;
    this.car = { u: 0, lateral: 0 };
    this.controls = { steer: 0, throttle: 0 };
    this.throttleLevel = 0;
    this.world = getWorld('christmas');
    this.festive = true;
    this.weatherType = null;
    this.weatherParticles = [];
    this.nearMiss = 0;
    this.gifts = 0;
    this.goldenCorrect = 0;
    this.topSpeed = 0;
    this.speedMilestone = 0;
    this.driftChain = 0;
    this.hornTimer = 0;
    this.boundFrame = (now) => this.frame(now);

    window.addEventListener('resize', () => this.scheduleResize());
    window.addEventListener('orientationchange', () => this.scheduleResize());
    window.visualViewport?.addEventListener('resize', () => this.scheduleResize());
  }

  setControls(input = {}) {
    this.controls.steer = clamp(Number(input.steer) || 0, -1, 1);
    this.controls.throttle = clamp(Number(input.throttle) || 0, -1, 1);
  }

  initWeather() {
    this.weatherType = this.world.weather;
    this.weatherParticles = [];
    if (!this.weatherType) return;
    const base = this.weatherType === 'rain' ? 46 : this.weatherType === 'snow' ? 64 : 30;
    const count = this.calm ? Math.round(base * 0.35) : base;
    for (let i = 0; i < count; i += 1) {
      this.weatherParticles.push({
        x: Math.random() * (this.W || 390),
        y: Math.random() * (this.H || 844),
        vx: this.weatherType === 'rain' ? -55 : Math.random() * 22 - 11,
        vy: this.weatherType === 'rain' ? 520 + Math.random() * 220 : 24 + Math.random() * 48,
        size: this.weatherType === 'rain' ? 1.4 : 1.2 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  updateWeather(dt, now) {
    if (!this.weatherType || this.weatherParticles.length === 0) return;
    const W = this.W || 390;
    const H = this.H || 844;
    for (const particle of this.weatherParticles) {
      particle.x += (particle.vx + Math.sin(now * 1.4 + particle.phase) * 14) * dt;
      particle.y += particle.vy * dt;
      if (particle.y > H + 8) {
        particle.y = -8;
        particle.x = Math.random() * W;
      }
      if (particle.x < -8) particle.x = W + 8;
      else if (particle.x > W + 8) particle.x = -8;
    }
  }

  horn() {
    this.hornTimer = 0.55;
    const pt = this.project(this.travel, this.car.u);
    this.floatAt(pt.x, this.CAR_Y - 76, 'BEEP BEEP!', COLORS.gold, 22);
    this.emit('horn');
  }

  isActive() {
    return this.phase === 'countdown' || this.phase === 'racing';
  }

  scheduleResize() {
    if (this.resizeFrame) return;
    this.resizeFrame = requestAnimationFrame(() => {
      this.resizeFrame = 0;
      this.resize();
    });
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width || window.innerWidth));
    const height = Math.max(1, Math.round(rect.height || window.innerHeight));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = width;
    this.H = height;
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.HORIZON = height * 0.2;
    this.CAR_Y = height * 0.72;
    this.asphaltPattern = this.ctx.createPattern(asphaltTile(), 'repeat');
    this.grassPattern = this.ctx.createPattern(grassTile(), 'repeat');
    this.snowGroundPattern = this.ctx.createPattern(snowTile(), 'repeat');
    this.sandGroundPattern = this.ctx.createPattern(sandTile(), 'repeat');
    this.roadPatterns = {
      asphalt: this.asphaltPattern,
      wet: this.asphaltPattern,
      snow: this.ctx.createPattern(snowTile(), 'repeat'),
      sand: this.ctx.createPattern(sandTile(), 'repeat'),
      cobble: this.ctx.createPattern(cobbleTile(), 'repeat')
    };
    const vignette = this.ctx.createRadialGradient(
      width / 2,
      height * 0.55,
      Math.min(width, height) * 0.3,
      width / 2,
      height * 0.55,
      Math.max(width, height) * 0.9
    );
    vignette.addColorStop(0, 'rgba(8, 16, 34, 0)');
    vignette.addColorStop(1, 'rgba(8, 16, 34, 0.3)');
    this.vignetteGradient = vignette;
  }

  start(options = {}) {
    this.stop();
    this.options = {
      tables: [8, 10, 12].includes(options.tables) ? options.tables : 8,
      mathEnabled: options.mathEnabled !== false,
      calmMotion: options.calmMotion === true,
      carId: typeof options.carId === 'string' ? options.carId : 'bugatti',
      customization: options.customization ?? null,
      fontFamily: typeof options.fontFamily === 'string' ? options.fontFamily : '"Trebuchet MS", "Segoe UI", sans-serif',
      worldId: getWorld(options.worldId).id,
      christmas: options.christmas !== false
    };
    this.world = getWorld(this.options.worldId);
    this.festive = this.options.christmas;
    this.fontFamily = this.options.fontFamily;
    this.calm = this.options.calmMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.deck = new QuestionDeck(this.options.tables);
    this.objects = [];
    this.particles = [];
    this.floaters = [];
    this.travel = 0;
    this.prevTravel = 0;
    this.timeLeftMs = RUN_MS;
    this.countdownMs = COUNTDOWN_MS;
    this.lastCountdownNumber = 4;
    this.speed = 0;
    this.coins = 0;
    this.correct = 0;
    this.wrong = 0;
    this.jumps = 0;
    this.drift = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.shield = false;
    this.magnetLeft = 0;
    this.boostLeft = 0;
    this.airborne = 0;
    this.slowTimer = 0;
    this.shake = 0;
    this.flash = 0;
    this.goFlash = 0;
    this.car = { u: 0, lateral: 0 };
    this.controls.steer = 0;
    this.controls.throttle = 0;
    this.throttleLevel = 0;
    this.nearMiss = 0;
    this.gifts = 0;
    this.goldenCorrect = 0;
    this.topSpeed = 0;
    this.speedMilestone = 0;
    this.driftChain = 0;
    this.hornTimer = 0;
    this.initWeather();
    this.nextEventT = VIEW + 480;
    this.lastGateT = -800;
    this.phase = 'countdown';
    this.accumulator = 0;
    this.hudAccumulator = 0;
    this.running = true;
    this.resize();
    this.lastFrame = performance.now();
    this.frameId = requestAnimationFrame(this.boundFrame);
    this.emitState();
  }

  stop() {
    this.running = false;
    if (this.frameId) cancelAnimationFrame(this.frameId);
    this.frameId = 0;
    this.phase = 'idle';
    this.controls.steer = 0;
    this.controls.throttle = 0;
  }

  pause() {
    if (!this.isActive()) return;
    this.pausedFrom = this.phase;
    this.phase = 'paused';
    this.controls.steer = 0;
    this.controls.throttle = 0;
    this.emitState();
  }

  resume() {
    if (this.phase !== 'paused') return;
    this.phase = this.pausedFrom ?? 'racing';
    this.lastFrame = performance.now();
    this.emitState();
  }

  frame(now) {
    if (!this.running) return;
    const delta = Math.max(0, Math.min(250, now - this.lastFrame));
    this.lastFrame = now;
    if (this.phase !== 'paused') {
      this.accumulator += delta;
      let steps = 0;
      while (this.accumulator >= STEP_MS && steps < 16) {
        this.step(STEP_MS / 1000);
        this.accumulator -= STEP_MS;
        steps += 1;
      }
      if (steps === 16) this.accumulator = 0;
    }
    this.render(now / 1000);
    this.hudAccumulator += delta;
    if (this.hudAccumulator >= 90) {
      this.hudAccumulator = 0;
      this.emitState();
    }
    if (this.running) this.frameId = requestAnimationFrame(this.boundFrame);
  }

  step(dt) {
    this.prevTravel = this.travel;

    if (this.phase === 'countdown') {
      this.travel += 85 * dt;
      this.countdownMs -= dt * 1000;
      const number = Math.ceil(this.countdownMs / 1000);
      if (number !== this.lastCountdownNumber) {
        this.lastCountdownNumber = number;
        if (number >= 1 && number <= 3) this.emit('countdown', number);
      }
      this.updateCar(dt);
      this.updateWeather(dt, this.travel / 100);
      this.updateParticles(dt);
      this.updateFloaters(dt);
      if (this.countdownMs <= 0) {
        this.phase = 'racing';
        this.timeLeftMs = RUN_MS;
        this.nextEventT = this.travel + VIEW + 480;
        this.goFlash = 0.7;
        if (this.controls.throttle > 0) {
          this.boostLeft = Math.max(this.boostLeft, 1.4);
          this.floatAtCar('TURBO START!', COLORS.gold);
          this.burst(this.W / 2, this.CAR_Y - 40, [COLORS.gold, '#fff3b0', COLORS.teal], 16, 220, 280, 5, 0.8);
          this.emit('turbostart');
        }
        this.emit('go');
        this.emitState();
      }
      return;
    }

    if (this.phase !== 'racing') return;

    if (this.goFlash > 0) this.goFlash = Math.max(0, this.goFlash - dt);
    this.timeLeftMs -= dt * 1000;
    if (this.timeLeftMs <= 0) {
      this.timeLeftMs = 0;
      this.finish();
      return;
    }

    const progress = 1 - this.timeLeftMs / RUN_MS;
    if (this.boostLeft > 0) this.boostLeft = Math.max(0, this.boostLeft - dt);
    if (this.magnetLeft > 0) this.magnetLeft = Math.max(0, this.magnetLeft - dt);
    const wasAirborne = this.airborne > 0;
    if (this.airborne > 0) this.airborne = Math.max(0, this.airborne - dt);
    if (wasAirborne && this.airborne === 0) {
      this.drift += 25;
      this.floatAtCar('SMOOTH LANDING!', COLORS.teal);
      this.emit('landing');
    }
    if (this.slowTimer > 0) this.slowTimer = Math.max(0, this.slowTimer - dt);
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt);
    if (this.hornTimer > 0) this.hornTimer = Math.max(0, this.hornTimer - dt);

    this.throttleLevel += clamp(this.controls.throttle - this.throttleLevel, -2.6 * dt, 2.6 * dt);
    const throttleFactor = 1 + 0.35 * this.throttleLevel;
    const baseSpeed = 160 + 200 * progress;
    const boostFactor = this.boostLeft > 0 ? 1.5 : 1;
    const slowFactor = this.slowTimer > 0 ? 0.55 : 1;
    this.speed = baseSpeed * levelSpeed(this.options.tables) * boostFactor * slowFactor * throttleFactor;
    this.travel += this.speed * dt;
    this.updateWeather(dt, this.travel / 100);

    const speedKph = Math.round(this.speed * 0.7);
    this.topSpeed = Math.max(this.topSpeed, speedKph);
    const milestones = [140, 170, 200, 230];
    while (this.speedMilestone < milestones.length && speedKph >= milestones[this.speedMilestone]) {
      this.speedMilestone += 1;
      this.coins += 1;
      this.floatAtCar(`SPEED ${speedKph}! +1`, COLORS.gold);
      this.emit('speed', speedKph);
      this.burst(this.W / 2, this.CAR_Y - 30, [COLORS.gold, '#ffffff', COLORS.teal], 12, 180, 200, 4, 0.6);
    }

    this.updateCar(dt);
    this.spawnAhead();
    this.updateObjects();
    this.updateParticles(dt);
    this.updateFloaters(dt);

    if (this.boostLeft > 0 && Math.random() < dt * 25) this.spawnBoostParticle();
  }

  updateCar(dt) {
    const previous = this.car.u;
    this.car.u += this.controls.steer * 3.1 * dt;
    this.car.u = clamp(this.car.u, -LANE_LIMIT, LANE_LIMIT);
    this.car.lateral = (this.car.u - previous) / Math.max(dt, 0.001);

    if (
      this.phase === 'racing' &&
      Math.abs(this.car.lateral) > 1.15 &&
      this.speed > 240 &&
      this.airborne <= 0
    ) {
      this.drift += 24 * dt;
      this.driftChain += dt;
      if (this.driftChain >= 1.5) {
        this.driftChain = 0;
        this.coins += 1;
        this.floatAtCar('DRIFT +1', COLORS.gold);
        this.emit('drift');
      }
      if (Math.random() < dt * 45) this.spawnDriftSpark();
    } else {
      this.driftChain = Math.max(0, this.driftChain - dt * 2);
    }
  }

  spawnAhead() {
    let count = 0;
    while (this.nextEventT <= this.travel + VIEW && count < 5) {
      this.spawnEvent(this.nextEventT);
      count += 1;
    }
  }

  spawnEvent(startT) {
    const progress = 1 - this.timeLeftMs / RUN_MS;
    const lane = pick([-1, 0, 1]);
    let kind;

    if (!this.options.mathEnabled) {
      kind = pick(['coins', 'coins', 'obstacle', 'puddle', 'ramp', 'powerup']);
    } else {
      const sinceGate = startT - this.lastGateT;
      if (sinceGate > 1400) {
        kind = 'gate';
      } else {
        const roll = Math.random();
        if (roll < 0.12 && sinceGate > 780) kind = 'gate';
        else if (roll < 0.42) kind = 'obstacle';
        else if (roll < 0.7) kind = 'coins';
        else if (roll < 0.83) kind = 'puddle';
        else if (roll < 0.93) kind = 'ramp';
        else kind = 'powerup';
      }
    }

    let t = startT;
    if (kind !== 'gate' && Math.abs(t - this.lastGateT) < 280) t += 320;

    if (kind === 'gate') {
      const question = this.deck.next();
      const values = shuffle([...question.options]);
      this.objects.push({
        kind: 'gate',
        t,
        done: false,
        golden: Math.random() < 0.14,
        questionText: question.text,
        options: values.map((value, index) => ({
          lane: index - 1,
          value,
          correct: value === question.answer
        }))
      });
      this.lastGateT = t;
      this.nextEventT = t + rand(980, 1240);
      return;
    }

    if (kind === 'coins') {
      const diamondIndex = Math.random() < 0.12 ? Math.floor(Math.random() * 4) : -1;
      for (let i = 0; i < 4; i += 1) {
        this.objects.push({
          kind: i === diamondIndex ? 'diamond' : 'coin',
          t: t + i * 72,
          lane,
          done: false
        });
      }
      if (Math.random() < 0.28) {
        this.objects.push({
          kind: 'speedpad',
          t: t + 300,
          lane: pick([-1, 0, 1]),
          done: false
        });
      }
      this.nextEventT = t + rand(360, 520);
      return;
    }

    if (kind === 'ramp') {
      this.objects.push({ kind: 'ramp', t, lane, done: false });
      this.objects.push({ kind: 'coin', t: t + 260, lane, done: false });
      this.nextEventT = t + rand(540, 720);
      return;
    }

    if (kind === 'powerup') {
      const gift = Math.random() < 0.38;
      this.objects.push({
        kind: 'powerup',
        t,
        lane,
        done: false,
        gift,
        power: gift ? 'mystery' : pick(['shield', 'magnet', 'boost'])
      });
      this.nextEventT = t + rand(620, 860);
      return;
    }

    if (kind === 'puddle') {
      this.objects.push({ kind: 'puddle', t, lane, done: false });
      if (progress > 0.55 && Math.random() < 0.3) {
        const other = pick([-1, 0, 1].filter((value) => value !== lane));
        this.objects.push({ kind: 'puddle', t, lane: other, done: false });
      }
      this.nextEventT = t + rand(440, 620);
      return;
    }

    this.objects.push({ kind: 'cone', t, lane, done: false });
    if (progress > 0.6 && Math.random() < 0.22) {
      const other = pick([-1, 0, 1].filter((value) => value !== lane));
      this.objects.push({ kind: 'cone', t: t + 60, lane: other, done: false });
    }
    this.nextEventT = t + rand(400, 580);
  }

  updateObjects() {
    const remaining = [];
    for (const object of this.objects) {
      const p = 1 - (object.t - this.travel) / VIEW;
      const previousP = 1 - (object.t - this.prevTravel) / VIEW;
      if (!object.done && previousP < HIT_P && p >= HIT_P) {
        if (object.kind === 'gate') this.resolveGate(object);
        else this.resolvePickup(object);
      }
      if (p < 1.3) remaining.push(object);
    }
    this.objects = remaining;
  }

  resolvePickup(object) {
    const gap = Math.abs(this.car.u - object.lane);

    if (object.kind === 'coin' || object.kind === 'diamond') {
      const reach = this.magnetLeft > 0 ? 1.25 : 0.55;
      if (gap <= reach) {
        object.done = true;
        if (object.kind === 'diamond') {
          this.coins += 5;
          this.emit('diamond');
          const pt = this.project(object.t, object.lane);
          this.burst(pt.x, pt.y - pt.halfW * 0.1, ['#6ee7ff', '#ffffff', '#22c9a5'], 12, 190, 220, 4, 0.6);
          this.floatAt(pt.x, pt.y, '+5 GEM!', '#22c9a5', 18);
        } else {
          const gain = this.festive ? 2 : 1;
          this.coins += gain;
          this.emit('coin');
          const pt = this.project(object.t, object.lane);
          this.burst(pt.x, pt.y - pt.halfW * 0.1, [COLORS.gold, '#fff3b0'], 6, 140, 240, 3, 0.5);
          this.floatAt(pt.x, pt.y, `+${gain}`, COLORS.goldDark, 16);
        }
      }
      return;
    }

    if (object.kind === 'speedpad') {
      if (gap > 0.5) return;
      object.done = true;
      this.boostLeft = Math.max(this.boostLeft, 1.6);
      this.emit('boostpad');
      const pt = this.project(object.t, object.lane);
      this.floatAt(pt.x, pt.y, 'BOOST PAD!', COLORS.teal, 18);
      this.burst(pt.x, pt.y, [COLORS.teal, '#c6fff3', '#ffffff'], 10, 170, 220, 4, 0.5);
      return;
    }

    if (object.kind === 'puddle') {
      object.done = true;
      if (gap > 0.55) {
        if (gap <= 0.82 && this.airborne <= 0) this.registerNearMiss(object);
        return;
      }
      if (this.airborne > 0) return;
      if (this.shield) {
        this.popShield();
        return;
      }
      this.slowTimer = Math.max(this.slowTimer, 1);
      this.emit('splash');
      const pt = this.project(object.t, object.lane);
      this.burst(pt.x, pt.y, ['#8fd8ff', '#c9f0ff', '#56b7ff'], 14, 170, 320, 4, 0.6);
      this.floatAt(pt.x, pt.y - pt.halfW * 0.1, 'Splash!', '#2f9bff', 18);
      return;
    }

    if (object.kind === 'cone') {
      if (gap > 0.42) {
        if (gap <= 0.7 && this.airborne <= 0) this.registerNearMiss(object);
        return;
      }
      object.done = true;
      if (this.airborne > 0) return;
      this.hitObstacle(object);
      return;
    }

    if (object.kind === 'ramp') {
      if (gap > 0.5) return;
      object.done = true;
      if (this.airborne > 0) return;
      this.airborne = 0.95;
      this.jumps += 1;
      this.emit('jump');
      const pt = this.project(object.t, object.lane);
      this.floatAt(pt.x, pt.y, 'JUMP!', COLORS.teal, 20);
      this.burst(pt.x, pt.y, [COLORS.teal, '#c6fff3', '#ffffff'], 10, 160, 260, 4, 0.5);
      return;
    }

    if (object.kind === 'powerup') {
      if (gap > 0.55) return;
      object.done = true;
      if (object.gift) {
        this.gifts += 1;
        this.applyPower('mystery');
        this.emit('gift');
        const pt = this.project(object.t, object.lane);
        this.floatAt(pt.x, pt.y, 'GIFT!', COLORS.gold, 22);
        this.burst(pt.x, pt.y, [COLORS.coral, COLORS.gold, '#ffffff', COLORS.teal], 18, 200, 240, 4, 0.7);
        this.confettiBurst(pt.x, pt.y);
        return;
      }
      this.applyPower(object.power);
      this.emit('powerup');
      const pt = this.project(object.t, object.lane);
      const label = object.power === 'boost' ? 'BOOST!' : object.power === 'shield' ? 'SHIELD!' : 'MAGNET!';
      this.floatAt(pt.x, pt.y, label, COLORS.purple, 20);
      this.burst(pt.x, pt.y, [COLORS.purple, '#c9bcff', '#ffffff'], 14, 180, 220, 4, 0.6);
    }
  }

  registerNearMiss(object) {
    this.nearMiss += 1;
    this.drift += 12;
    const pt = this.project(object.t, object.lane);
    this.floatAt(pt.x, pt.y - pt.halfW * 0.1, 'CLOSE!', COLORS.gold, 18);
    this.emit('near');
  }

  resolveGate(gate) {
    gate.done = true;
    let hit = null;
    for (const option of gate.options) {
      if (Math.abs(this.car.u - option.lane) <= 0.56) hit = option;
    }

    if (!hit) {
      this.combo = 0;
      this.emit('wrong');
      this.floatAtCar('Missed!', '#ff9f1c');
      return;
    }

    if (hit.correct) {
      this.correct += 1;
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      this.boostLeft = Math.max(this.boostLeft, 1.1);
      if (gate.golden) {
        this.goldenCorrect += 1;
        this.coins += 3;
        this.floatAtCar('GOLDEN GATE +3 COINS!', COLORS.gold);
        this.emit('golden');
      }
      if (this.combo % 3 === 0) {
        this.shield = true;
        this.boostLeft = Math.max(this.boostLeft, 1.3);
        this.coins += 2;
        this.floatAtCar(`HAT-TRICK x${this.combo}! SHIELD`, COLORS.teal);
        this.emit('hattrick', this.combo);
      }
      if (this.combo === 5 || this.combo === 8 || this.combo === 12) {
        this.coins += 3;
        this.floatAtCar(`COMBO x${this.combo}! +3`, COLORS.gold);
        this.emit('combo', this.combo);
      }
      this.emit('correct');
      const pt = this.project(gate.t, hit.lane);
      this.floatAt(pt.x, pt.y - pt.halfW * 0.15, '+100', COLORS.teal, 24);
      this.confettiBurst(pt.x, pt.y);
      return;
    }

    this.wrong += 1;
    this.combo = 0;
    this.emit('wrong');
    this.floatAtCar('Oops!', COLORS.coral);
    if (this.shield) {
      this.popShield();
      return;
    }
    this.slowTimer = Math.max(this.slowTimer, 1.1);
    this.shake = this.calm ? 0.1 : 0.4;
    this.flash = 0.4;
  }

  hitObstacle(object) {
    if (this.shield) {
      this.popShield();
      return;
    }
    this.combo = 0;
    this.slowTimer = Math.max(this.slowTimer, 1.1);
    this.shake = this.calm ? 0.1 : 0.45;
    this.flash = 0.45;
    this.emit('crash');
    const pt = this.project(object.t, object.lane);
    this.burst(pt.x, pt.y, [COLORS.coral, '#ffb3ae', '#ffffff'], 14, 190, 300, 4, 0.6);
    this.floatAt(pt.x, pt.y, 'Bonk!', COLORS.coralDark, 20);
  }

  popShield() {
    this.shield = false;
    this.emit('shieldPop');
    const pt = this.project(this.travel, this.car.u);
    this.floatAt(pt.x, this.CAR_Y - 40, 'Shield saved you!', '#2f9bff', 18);
    this.burst(pt.x, this.CAR_Y - 20, ['#8fd8ff', '#ffffff', '#2f9bff'], 16, 200, 160, 4, 0.6);
  }

  applyPower(power) {
    if (power === 'shield') this.shield = true;
    else if (power === 'magnet') this.magnetLeft = 8;
    else if (power === 'mystery') {
      const roll = Math.random();
      if (roll < 0.3) {
        this.coins += 4;
        this.emit('giftCoins');
      } else if (roll < 0.6) this.shield = true;
      else if (roll < 0.82) this.magnetLeft = 8;
      else this.boostLeft = Math.max(this.boostLeft, 2.4);
    } else this.boostLeft = Math.max(this.boostLeft, 2.4);
  }

  finish() {
    this.phase = 'finished';
    this.running = false;
    const perfectRun = this.options.mathEnabled && this.wrong === 0 && this.correct >= 4;
    if (perfectRun) this.coins += 10;
    const result = {
      tables: this.options.tables,
      perfectRun,
      mathEnabled: this.options.mathEnabled,
      carId: this.options.carId,
      distance: Math.floor(this.travel),
      coins: this.coins,
      correct: this.correct,
      wrong: this.wrong,
      jumps: this.jumps,
      drift: Math.floor(this.drift),
      bestCombo: this.bestCombo,
      nearMiss: this.nearMiss,
      gifts: this.gifts,
      goldenCorrect: this.goldenCorrect,
      topSpeed: this.topSpeed,
      worldId: this.options.worldId,
      festive: this.festive,
      durationMs: RUN_MS,
      score: this.scoreNow()
    };
    this.emitState();
    this.hooks.onFinish?.(result);
  }

  scoreNow() {
    return computeScore({
      distance: this.travel,
      coins: this.coins,
      correct: this.correct,
      jumps: this.jumps,
      drift: this.drift
    });
  }

  currentQuestion() {
    if (!this.options.mathEnabled) return null;
    let nearest = null;
    for (const object of this.objects) {
      if (object.kind !== 'gate' || object.done) continue;
      const p = 1 - (object.t - this.travel) / VIEW;
      if (p > 0.02 && p < HIT_P && (!nearest || object.t < nearest.t)) nearest = object;
    }
    if (!nearest) return null;
    return {
      text: nearest.questionText,
      progress: clamp(1 - (nearest.t - this.travel) / VIEW, 0, 1)
    };
  }

  emitState() {
    this.hooks.onState?.({
      phase: this.phase,
      timeLeftMs: this.timeLeftMs,
      score: this.scoreNow(),
      combo: this.combo,
      shield: this.shield,
      magnet: this.magnetLeft > 0,
      boost: this.boostLeft > 0,
      tables: this.options.tables,
      speedKph: Math.round(this.speed * 0.7),
      topSpeed: this.topSpeed,
      coins: this.coins,
      correct: this.correct,
      jumps: this.jumps,
      drift: Math.floor(this.drift),
      nearMiss: this.nearMiss,
      gifts: this.gifts,
      goldenCorrect: this.goldenCorrect,
      worldId: this.options.worldId,
      festive: this.festive,
      question: this.currentQuestion()
    });
  }

  emit(name, payload) {
    this.hooks.onEvent?.(name, payload);
  }

  project(t, u) {
    const W = this.W;
    const H = this.H;
    const rawP = 1 - (t - this.travel) / VIEW;
    const p = Math.max(0, rawP);
    let y;
    if (rawP <= 1) {
      y = this.HORIZON + (this.CAR_Y - this.HORIZON) * p ** 1.9;
    } else {
      y = this.CAR_Y + (H - this.CAR_Y) * Math.min((rawP - 1) / 0.3, 1);
    }
    const halfW = (W / 2) * (0.32 + 0.36 * Math.min(p, 1) ** 0.9);
    const cx = W / 2 + curveAt(t) * W * (0.25 + 0.75 * Math.min(p, 1));
    const x = cx + (u / 1.5) * halfW;
    const scale = 0.22 + 0.78 * Math.min(p, 1) ** 1.15;
    return { p: rawP, x, y, scale, halfW, cx };
  }

  burst(x, y, colors, count, speed, gravity, size, life) {
    if (this.calm) count = Math.ceil(count * 0.4);
    for (let i = 0; i < count; i += 1) {
      const angle = rand(0, Math.PI * 2);
      const velocity = rand(speed * 0.3, speed);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - speed * 0.35,
        gravity,
        size: rand(size * 0.6, size * 1.4),
        color: pick(colors),
        life: rand(life * 0.6, life),
        maxLife: life,
        shape: Math.random() < 0.5 ? 'rect' : 'circle',
        rot: rand(0, Math.PI),
        vr: rand(-6, 6)
      });
    }
    if (this.particles.length > 280) this.particles.splice(0, this.particles.length - 280);
  }

  confettiBurst(x, y) {
    this.burst(x, y, ['#ff5f57', '#ffd447', '#22c9a5', '#7c5cff', '#8fe0ff'], 26, 260, 380, 6, 0.9);
  }

  spawnDriftSpark() {
    const pt = this.project(this.travel, this.car.u);
    this.particles.push({
      x: pt.x + rand(-14, 14),
      y: this.CAR_Y + rand(10, 26),
      vx: rand(-60, 60) - this.car.lateral * 40,
      vy: rand(60, 140),
      gravity: 220,
      size: rand(2, 4),
      color: pick(['#ffd447', '#ff9f1c', '#ffffff']),
      life: rand(0.25, 0.5),
      maxLife: 0.5,
      shape: 'circle',
      rot: 0,
      vr: 0
    });
  }

  spawnBoostParticle() {
    const pt = this.project(this.travel, this.car.u);
    this.particles.push({
      x: pt.x + rand(-10, 10),
      y: this.CAR_Y + rand(20, 34),
      vx: rand(-30, 30),
      vy: rand(120, 240),
      gravity: 0,
      size: rand(4, 8),
      color: pick(['#ffd447', '#ff9f1c', '#ff5f57']),
      life: rand(0.2, 0.4),
      maxLife: 0.4,
      shape: 'circle',
      rot: 0,
      vr: 0
    });
  }

  updateParticles(dt) {
    for (const particle of this.particles) {
      particle.life -= dt;
      particle.vy += particle.gravity * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.rot += particle.vr * dt;
    }
    this.particles = this.particles.filter((particle) => particle.life > 0);
  }

  floatAt(x, y, text, color, size = 18) {
    this.floaters.push({ x, y, text, color, size, life: 1.1, maxLife: 1.1 });
  }

  floatAtCar(text, color) {
    const pt = this.project(this.travel, this.car.u);
    this.floatAt(pt.x, this.CAR_Y - 54, text, color, 20);
  }

  updateFloaters(dt) {
    for (const floater of this.floaters) {
      floater.life -= dt;
      floater.y -= 55 * dt;
    }
    this.floaters = this.floaters.filter((floater) => floater.life > 0);
  }

  render(now) {
    const ctx = this.ctx;
    if (!this.W || !this.H) return;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);

    const shake = this.shake > 0 && !this.calm ? this.shake : 0;
    ctx.save();
    if (shake) ctx.translate(Math.sin(now * 90) * shake * 9, Math.cos(now * 70) * shake * 6);

    this.drawSky(now);
    this.drawBackdrop(now);
    this.drawRoad();
    this.drawGuardrails(now);
    this.drawScenery(now);
    this.drawObjects(now);
    this.drawHaze();
    this.drawCar(now);
    this.drawParticles();
    this.drawFloaters();
    this.drawSpeedLines(now);
    ctx.restore();

    this.drawWeather();
    this.drawVignette();

    if (this.flash > 0) {
      ctx.fillStyle = `rgba(255, 70, 70, ${this.flash * 0.45})`;
      ctx.fillRect(0, 0, this.W, this.H);
    }

    if (this.phase === 'countdown' || this.goFlash > 0) this.drawCountdown(now);
  }

  drawSky(now) {
    const ctx = this.ctx;
    const { W, H, HORIZON } = this;
    const world = this.world;
    const sky = ctx.createLinearGradient(0, 0, 0, HORIZON + 40);
    sky.addColorStop(0, world.sky[0]);
    sky.addColorStop(0.34, world.sky[1]);
    sky.addColorStop(0.7, world.sky[2]);
    sky.addColorStop(1, world.sky[3]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, HORIZON + 4);

    if (world.stars) {
      for (let i = 0; i < 60; i += 1) {
        const x = hash01(i * 2.3) * W;
        const y = hash01(i * 5.7) * HORIZON * 0.9;
        const twinkle = 0.35 + 0.4 * Math.abs(Math.sin(now * 0.7 + i));
        ctx.fillStyle = `rgba(255, 255, 240, ${twinkle})`;
        ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1.2, i % 5 === 0 ? 2 : 1.2);
      }
    }

    const ground = ctx.createLinearGradient(0, HORIZON, 0, H);
    ground.addColorStop(0, world.ground[0]);
    ground.addColorStop(0.45, world.ground[1]);
    ground.addColorStop(1, world.ground[2]);
    ctx.fillStyle = ground;
    ctx.fillRect(0, HORIZON, W, H - HORIZON);

    if (world.road.style === 'snow' && this.snowGroundPattern) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = this.snowGroundPattern;
      ctx.fillRect(0, HORIZON, W, H - HORIZON);
      ctx.restore();
    } else if (world.road.style === 'sand' && this.sandGroundPattern) {
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = this.sandGroundPattern;
      ctx.fillRect(0, HORIZON, W, H - HORIZON);
      ctx.restore();
    } else if (this.grassPattern && world.backdrop !== 'city') {
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = this.grassPattern;
      ctx.fillRect(0, HORIZON, W, H - HORIZON);
      ctx.restore();
    }

    const horizonGlow = ctx.createRadialGradient(W * 0.8, HORIZON, 4, W * 0.8, HORIZON, W * 0.6);
    horizonGlow.addColorStop(0, world.celestial === 'moon' ? 'rgba(200, 225, 255, 0.28)' : 'rgba(255, 238, 190, 0.5)');
    horizonGlow.addColorStop(1, 'rgba(255, 238, 190, 0)');
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, HORIZON - H * 0.16, W, H * 0.2);

    const celestialX = W * 0.84;
    const celestialY = H * 0.1;
    const radius = Math.min(W, H) * (world.celestial === 'moon' ? 0.045 : 0.055);

    if (world.celestial === 'moon') {
      const glow = ctx.createRadialGradient(celestialX, celestialY, radius * 0.3, celestialX, celestialY, radius * 4);
      glow.addColorStop(0, 'rgba(235, 245, 255, 0.6)');
      glow.addColorStop(0.45, 'rgba(200, 225, 255, 0.18)');
      glow.addColorStop(1, 'rgba(200, 225, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(celestialX - radius * 4, celestialY - radius * 4, radius * 8, radius * 8);
      ctx.fillStyle = '#fff8e0';
      ctx.beginPath();
      ctx.arc(celestialX, celestialY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(195, 205, 220, 0.5)';
      ctx.beginPath();
      ctx.arc(celestialX + radius * 0.3, celestialY - radius * 0.22, radius * 0.18, 0, Math.PI * 2);
      ctx.arc(celestialX - radius * 0.28, celestialY + radius * 0.28, radius * 0.13, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.save();
      ctx.translate(celestialX, celestialY);
      ctx.rotate(now * 0.02);
      ctx.strokeStyle = 'rgba(255, 242, 190, 0.12)';
      ctx.lineWidth = Math.max(2, radius * 0.12);
      for (let i = 0; i < 12; i += 1) {
        ctx.rotate(Math.PI / 6);
        ctx.beginPath();
        ctx.moveTo(radius * 1.3, 0);
        ctx.lineTo(radius * 3.4, 0);
        ctx.stroke();
      }
      ctx.restore();
      const glow = ctx.createRadialGradient(celestialX, celestialY, radius * 0.2, celestialX, celestialY, radius * 4.2);
      glow.addColorStop(0, 'rgba(255, 240, 160, 0.95)');
      glow.addColorStop(0.4, 'rgba(255, 226, 120, 0.35)');
      glow.addColorStop(1, 'rgba(255, 226, 120, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(celestialX - radius * 4.2, celestialY - radius * 4.2, radius * 8.4, radius * 8.4);
      const core = ctx.createRadialGradient(
        celestialX - radius * 0.2,
        celestialY - radius * 0.2,
        1,
        celestialX,
        celestialY,
        radius
      );
      core.addColorStop(0, '#fffbe0');
      core.addColorStop(0.7, '#ffe066');
      core.addColorStop(1, '#ffc233');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(celestialX, celestialY, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 4; i += 1) {
      const speed = 6 + i * 4;
      const span = W + 320;
      const cloudX = ((now * speed + i * 216) % span) - 160;
      const cloudY = H * (0.055 + i * 0.04);
      this.drawCloud(cloudX, cloudY, 0.6 + i * 0.16, world.night ? 0.3 : 0.72 - i * 0.08);
    }
  }

  drawBackdrop(now) {
    const backdrop = this.world.backdrop;
    if (backdrop === 'ocean') {
      this.drawOceanBackdrop(now);
      return;
    }
    if (backdrop === 'city') {
      this.drawCityBackdrop(now);
      return;
    }
    if (backdrop === 'mesas') {
      this.drawMesaBackdrop(now);
      return;
    }
    if (backdrop === 'hills') {
      this.drawTuscanBackdrop(now);
      return;
    }
    if (backdrop === 'village') {
      this.drawVillageBackdrop(now);
      return;
    }
    this.drawMountains(now);
    this.drawHills(now);
  }

  drawOceanBackdrop(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const c = this.world.backdropColors;
    const sea = ctx.createLinearGradient(0, HORIZON - 14, 0, HORIZON + 20);
    sea.addColorStop(0, c.sea);
    sea.addColorStop(1, c.seaDeep);
    ctx.fillStyle = sea;
    ctx.fillRect(0, HORIZON - 12, W, 32);
    ctx.fillStyle = c.island;
    ctx.beginPath();
    ctx.ellipse(W * 0.2, HORIZON - 12, W * 0.08, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(W * 0.82, HORIZON - 15, W * 0.05, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    const glint = ctx.createLinearGradient(W * 0.7, HORIZON - 10, W * 0.86, HORIZON + 16);
    glint.addColorStop(0, 'rgba(255, 250, 220, 0)');
    glint.addColorStop(0.5, c.glint);
    glint.addColorStop(1, 'rgba(255, 250, 220, 0)');
    ctx.fillStyle = glint;
    ctx.fillRect(W * 0.62, HORIZON - 12, W * 0.3, 30);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i += 1) {
      const y = HORIZON + 2 + i * 5;
      ctx.beginPath();
      ctx.moveTo(W * (0.56 + i * 0.02), y);
      ctx.lineTo(W * (0.8 + i * 0.02), y);
      ctx.stroke();
    }
  }

  drawCityBackdrop(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const c = this.world.backdropColors;
    for (let i = 0; i < 14; i += 1) {
      const hash = hash01(i * 3.7);
      const bw = W * (0.055 + hash * 0.055);
      const bh = HORIZON * (0.22 + hash01(i * 7.1) * 0.4);
      const x = (i / 14) * W - bw * 0.2;
      ctx.fillStyle = c.far;
      ctx.fillRect(x, HORIZON - bh, bw, bh);
      ctx.fillStyle = c.near;
      ctx.fillRect(x + bw * 0.15, HORIZON - bh * 0.85, bw * 0.7, bh * 0.85);
      for (let wy = HORIZON - bh + 8; wy < HORIZON - 6; wy += 11) {
        for (let wx = x + 5; wx < x + bw - 4; wx += 9) {
          if (hash01(wx * 0.13 + wy * 0.71) > 0.55) {
            ctx.fillStyle = c.window;
            ctx.fillRect(wx, wy, 3, 3);
          }
        }
      }
    }
    const flash = 0.5 + 0.5 * Math.sin(now * 2.2);
    ctx.fillStyle = c.neonA;
    ctx.fillRect(W * 0.16, HORIZON - 74, 46, 10);
    ctx.fillStyle = c.neonB;
    ctx.fillRect(W * 0.72, HORIZON - 60, 58, 7);
    ctx.globalAlpha = 0.4 + flash * 0.3;
    ctx.fillStyle = c.neonA;
    ctx.fillRect(W * 0.16 + 8, HORIZON - 70, 26, 3);
    ctx.fillStyle = c.neonB;
    ctx.fillRect(W * 0.72 + 8, HORIZON - 57, 34, 2);
    ctx.globalAlpha = 1;
    const haze = ctx.createLinearGradient(0, HORIZON - 80, 0, HORIZON + 10);
    haze.addColorStop(0, 'rgba(120, 90, 220, 0)');
    haze.addColorStop(0.7, 'rgba(120, 90, 220, 0.14)');
    haze.addColorStop(1, 'rgba(120, 90, 220, 0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, HORIZON - 80, W, 100);
  }

  drawMesaBackdrop(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const c = this.world.backdropColors;
    ctx.fillStyle = c.far;
    ctx.beginPath();
    ctx.moveTo(-10, HORIZON + 4);
    for (let i = 0; i <= 5; i += 1) {
      const x = (i / 5) * (W + 20) - 10;
      const top = HORIZON - 20 - hash01(i * 9.3) * 40;
      ctx.lineTo(x, top);
      ctx.lineTo(x + W * 0.06, top);
      ctx.lineTo(x + W * 0.06, HORIZON + 4);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.near;
    ctx.beginPath();
    ctx.moveTo(W * 0.55, HORIZON + 4);
    ctx.lineTo(W * 0.6, HORIZON - 34);
    ctx.lineTo(W * 0.78, HORIZON - 34);
    ctx.lineTo(W * 0.82, HORIZON + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.cap;
    ctx.fillRect(W * 0.6, HORIZON - 36, W * 0.18, 5);
    const haze = ctx.createLinearGradient(0, HORIZON - 50, 0, HORIZON + 16);
    haze.addColorStop(0, 'rgba(255, 220, 170, 0)');
    haze.addColorStop(0.8, 'rgba(255, 220, 170, 0.22)');
    haze.addColorStop(1, 'rgba(255, 220, 170, 0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, HORIZON - 50, W, 68);
  }

  drawTuscanBackdrop(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const c = this.world.backdropColors;
    for (let layer = 0; layer < 2; layer += 1) {
      ctx.fillStyle = layer === 0 ? c.far : c.near;
      ctx.beginPath();
      ctx.moveTo(0, HORIZON + 6);
      for (let x = 0; x <= W + 24; x += 24) {
        const wave =
          Math.sin((x + this.travel * 0.02 + layer * 80) * 0.011) * (16 - layer * 4) +
          Math.sin((x + this.travel * 0.02) * 0.005 + layer) * 8;
        ctx.lineTo(x, HORIZON - 6 - layer * 5 + wave);
      }
      ctx.lineTo(W, HORIZON + 6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = c.cypress;
    for (let i = 0; i < 9; i += 1) {
      const x = ((i * 127 + this.travel * 0.04) % (W + 40)) - 20;
      const y = HORIZON + 2 + Math.sin(i * 1.7) * 4;
      ctx.beginPath();
      ctx.ellipse(x, y - 14, 3, 15, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = c.wall;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0, HORIZON + 2, W, 3);
    ctx.globalAlpha = 1;
  }

  drawVillageBackdrop(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const c = this.world.backdropColors;
    ctx.fillStyle = c.far;
    ctx.beginPath();
    ctx.ellipse(W * 0.25, HORIZON + 8, W * 0.4, 34, 0, 0, Math.PI * 2);
    ctx.ellipse(W * 0.8, HORIZON + 10, W * 0.36, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = c.near;
    ctx.beginPath();
    ctx.ellipse(W * 0.6, HORIZON + 14, W * 0.5, 26, 0, 0, Math.PI * 2);
    ctx.fill();

    for (const [hx, hw, hh] of [
      [W * 0.14, 46, 34],
      [W * 0.42, 54, 28],
      [W * 0.66, 40, 38],
      [W * 0.88, 50, 26]
    ]) {
      ctx.fillStyle = c.house;
      ctx.fillRect(hx - hw / 2, HORIZON - hh, hw, hh);
      ctx.beginPath();
      ctx.moveTo(hx - hw / 2 - 6, HORIZON - hh);
      ctx.lineTo(hx, HORIZON - hh - 16);
      ctx.lineTo(hx + hw / 2 + 6, HORIZON - hh);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.window;
      ctx.fillRect(hx - 5, HORIZON - hh * 0.55, 10, 9);
      ctx.fillStyle = 'rgba(255, 240, 200, 0.16)';
      ctx.beginPath();
      ctx.arc(hx, HORIZON - hh * 0.55, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 4; i += 1) {
      const x = W * (0.08 + i * 0.26);
      const y = HORIZON + 16 + Math.sin(now * 0.5 + i) * 1.5;
      ctx.fillStyle = c.tree;
      for (let layer = 0; layer < 3; layer += 1) {
        ctx.beginPath();
        ctx.moveTo(x, y - 26 - layer * 6);
        ctx.lineTo(x + 10 - layer * 2, y - 12 - layer * 6);
        ctx.lineTo(x - 10 + layer * 2, y - 12 - layer * 6);
        ctx.closePath();
        ctx.fill();
      }
      if (this.festive) {
        for (let j = 0; j < 3; j += 1) {
          ctx.fillStyle = ['#ff5f57', '#ffd447', '#6ee7ff'][j];
          ctx.beginPath();
          ctx.arc(x - 6 + j * 6, y - 16 - (j % 2) * 7, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  drawCloud(x, y, scale, alpha) {
    const ctx = this.ctx;
    const base = Math.min(this.W, this.H) * 0.055 * scale;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(120, 152, 192, 0.22)';
    ctx.beginPath();
    ctx.ellipse(x, y + base * 0.5, base * 1.9, base * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [dx, dy, radius] of [
      [0, 0, 1],
      [base * 1.05, base * 0.16, 0.76],
      [-base * 1.05, base * 0.2, 0.7],
      [base * 0.18, -base * 0.42, 0.62],
      [-base * 0.45, -base * 0.22, 0.52]
    ]) {
      const puff = ctx.createRadialGradient(
        x + dx - base * 0.2 * radius,
        y + dy - base * 0.25 * radius,
        base * 0.08,
        x + dx,
        y + dy,
        base * radius
      );
      puff.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      puff.addColorStop(0.7, 'rgba(250, 253, 255, 0.85)');
      puff.addColorStop(1, 'rgba(232, 243, 252, 0)');
      ctx.fillStyle = puff;
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, base * radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawMountains(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const colors = this.world.backdropColors;
    const layers = [
      { base: HORIZON + 8, amp: 30, color: colors.far, speed: 0.008, freq: 0.008, phase: now * 0.3 },
      { base: HORIZON + 14, amp: 22, color: colors.near, speed: 0.016, freq: 0.012, phase: now * 0.6 }
    ];
    for (const layer of layers) {
      const offset = this.travel * layer.speed + layer.phase;
      ctx.beginPath();
      ctx.moveTo(-10, HORIZON + 6);
      for (let x = -10; x <= W + 20; x += 26) {
        const wave =
          Math.abs(Math.sin((x + offset) * layer.freq)) * layer.amp +
          Math.sin((x + offset) * layer.freq * 2.7 + 1.2) * layer.amp * 0.32;
        ctx.lineTo(x, layer.base - wave);
      }
      ctx.lineTo(W + 20, HORIZON + 6);
      ctx.closePath();
      ctx.fillStyle = layer.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  drawHills(now) {
    const ctx = this.ctx;
    const { W, HORIZON } = this;
    const offset = this.travel * 0.045 + now * 5;
    const makeRidge = (baseY, amp, freq, phase, topColor, bottomColor) => {
      ctx.beginPath();
      ctx.moveTo(-20, HORIZON + 10);
      for (let x = -20; x <= W + 20; x += 20) {
        const y =
          baseY +
          Math.sin((x + offset) * freq + phase) * amp +
          Math.sin((x + offset) * freq * 2.3 + phase * 1.7) * amp * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 20, HORIZON + 10);
      ctx.closePath();
      const gradient = ctx.createLinearGradient(0, baseY - amp, 0, HORIZON + 16);
      gradient.addColorStop(0, topColor);
      gradient.addColorStop(1, bottomColor);
      ctx.fillStyle = gradient;
      ctx.fill();
    };
    const snow = this.world.road.style === 'snow' || this.world.backdrop === 'village';
    makeRidge(HORIZON + 2, 8, 0.014, 0.5, snow ? '#f8fcff' : '#b9ec9e', snow ? '#dcebf6' : '#8edc76');
    makeRidge(HORIZON + 11, 10, 0.009, 1.3, snow ? '#eef7ff' : '#86d76d', snow ? '#c9deee' : '#5fbd55');
    for (let i = 0; i < 22; i += 1) {
      const x = ((i * 173 + this.travel * 0.06) % (W + 40)) - 20;
      const y = HORIZON + 4 + Math.sin((x + offset) * 0.012) * 7;
      const size = 2.5 + hash01(i * 3.1) * 3;
      ctx.fillStyle = snow ? 'rgba(38, 92, 70, 0.5)' : 'rgba(46, 118, 58, 0.5)';
      ctx.beginPath();
      ctx.moveTo(x, y - size * 2.4);
      ctx.lineTo(x + size, y);
      ctx.lineTo(x - size, y);
      ctx.closePath();
      ctx.fill();
    }
  }

  roadQuad(u1, u2, t1, t2, color) {
    const ctx = this.ctx;
    const a = this.project(t1, u1);
    const b = this.project(t1, u2);
    const c = this.project(t2, u2);
    const d = this.project(t2, u1);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(c.x, c.y);
    ctx.lineTo(d.x, d.y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  roadRibbon(u1, u2, color, slices = 26) {
    const ctx = this.ctx;
    const topT = this.travel + VIEW;
    const bottomT = this.travel - 0.32 * VIEW;
    const timeAt = (index) => topT + (bottomT - topT) * (index / slices);
    ctx.beginPath();
    for (let i = 0; i <= slices; i += 1) {
      const pt = this.project(timeAt(i), u1);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    for (let i = slices; i >= 0; i -= 1) {
      const pt = this.project(timeAt(i), u2);
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  drawRoad() {
    const ctx = this.ctx;
    const { W, H, HORIZON } = this;
    const road = this.world.road;
    const topT = this.travel + VIEW;
    const bottomT = this.travel - 0.32 * VIEW;
    const slices = 34;
    const timeAt = (index) => topT + (bottomT - topT) * (index / slices);

    const roadPath = new Path2D();
    for (let i = 0; i <= slices; i += 1) {
      const pt = this.project(timeAt(i), -1.52);
      if (i === 0) roadPath.moveTo(pt.x, pt.y);
      else roadPath.lineTo(pt.x, pt.y);
    }
    for (let i = slices; i >= 0; i -= 1) {
      const pt = this.project(timeAt(i), 1.52);
      roadPath.lineTo(pt.x, pt.y);
    }
    roadPath.closePath();

    if (road.style === 'snow') {
      const bank = this.world.ground[0];
      this.roadRibbon(-2.05, -1.62, bank, slices);
      this.roadRibbon(1.62, 2.05, bank, slices);
    }

    const asphalt = ctx.createLinearGradient(0, HORIZON, 0, H);
    asphalt.addColorStop(0, road.gradient[0]);
    asphalt.addColorStop(0.3, road.gradient[1]);
    asphalt.addColorStop(0.72, road.gradient[2]);
    asphalt.addColorStop(1, road.gradient[2]);
    ctx.fillStyle = asphalt;
    ctx.fill(roadPath);

    const pattern = this.roadPatterns?.[road.style] ?? this.asphaltPattern;
    if (pattern) {
      ctx.save();
      ctx.globalAlpha = road.style === 'cobble' ? 0.75 : 0.55;
      ctx.fillStyle = pattern;
      ctx.fill(roadPath);
      ctx.restore();
    }

    if (road.style === 'wet') {
      this.roadRibbon(-1.15, -0.98, 'rgba(255, 79, 163, 0.09)', 20);
      this.roadRibbon(-0.45, -0.28, 'rgba(34, 211, 238, 0.07)', 20);
      this.roadRibbon(0.35, 0.52, 'rgba(255, 79, 163, 0.07)', 20);
      this.roadRibbon(0.95, 1.12, 'rgba(34, 211, 238, 0.09)', 20);
    }

    this.roadRibbon(-0.58, 0.58, road.style === 'snow' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.035)', 22);
    const wear = road.style === 'snow' ? 'rgba(90, 110, 135, 0.14)' : 'rgba(16, 20, 28, 0.12)';
    for (const u of [-0.86, -0.32, 0.32, 0.86]) {
      this.roadRibbon(u - 0.065, u + 0.065, wear, 22);
    }

    for (let k = Math.floor(bottomT / 460); k <= Math.ceil(topT / 460); k += 1) {
      const t = k * 460;
      if (t <= bottomT || t >= topT) continue;
      this.roadQuad(-1.52, 1.52, t, t + 5, 'rgba(8, 12, 20, 0.05)');
    }

    const stripeColors = road.rumble;
    this.roadRibbon(-1.62, -1.52, 'rgba(20, 24, 34, 0.85)', slices);
    this.roadRibbon(1.52, 1.62, 'rgba(20, 24, 34, 0.85)', slices);
    for (let i = 0; i < slices; i += 1) {
      const t1 = timeAt(i);
      const t2 = timeAt(i + 1);
      const color = stripeColors[Math.floor(t1 / (VIEW / 17)) % stripeColors.length];
      this.roadQuad(-1.52, -1.36, t1, t2, color);
      this.roadQuad(1.36, 1.52, t1, t2, color);
    }
    this.roadRibbon(-1.37, -1.35, 'rgba(255, 255, 255, 0.35)', slices);
    this.roadRibbon(1.35, 1.37, 'rgba(255, 255, 255, 0.35)', slices);

    this.roadRibbon(-1.36, -1.2, 'rgba(10, 14, 22, 0.16)', slices);
    this.roadRibbon(1.2, 1.36, 'rgba(10, 14, 22, 0.16)', slices);
    this.roadRibbon(-1.31, -1.23, road.edge, slices);
    this.roadRibbon(1.23, 1.31, road.edge, slices);

    for (const divider of [-0.5, 0.5]) {
      const start = Math.floor(bottomT / 150);
      const end = Math.ceil(topT / 150);
      for (let k = start; k <= end; k += 1) {
        let t1 = k * 150;
        let t2 = t1 + 70;
        if (t2 <= bottomT || t1 >= topT) continue;
        t1 = Math.max(t1, bottomT);
        t2 = Math.min(t2, topT);
        this.roadQuad(divider - 0.045, divider + 0.045, t1, t2, 'rgba(10, 14, 22, 0.18)');
        this.roadQuad(divider - 0.038, divider + 0.038, t1, t2, road.lane);
      }
    }
  }

  drawGuardrails(now) {
    const ctx = this.ctx;
    const topT = this.travel + VIEW;
    const bottomT = this.travel - 0.28 * VIEW;
    for (const side of [-1, 1]) {
      const u = side * 1.7;
      const start = Math.floor(bottomT / 120);
      const end = Math.ceil(topT / 120);
      for (let k = start; k <= end; k += 1) {
        const t = k * 120;
        const p = 1 - (t - this.travel) / VIEW;
        if (p < 0.04 || p > 1.12) continue;
        const pt = this.project(t, u);
        const scale = pt.scale;
        ctx.fillStyle = 'rgba(58, 66, 80, 0.85)';
        ctx.fillRect(pt.x - 1.6 * scale, pt.y - 4 * scale, 3.2 * scale, 9 * scale);
        ctx.fillStyle = 'rgba(210, 218, 230, 0.8)';
        ctx.fillRect(pt.x - 1.6 * scale, pt.y - 4 * scale, 3.2 * scale, 2 * scale);
        if (this.festive || this.world.id === 'christmas') {
          ctx.fillStyle = ['#ff5f57', '#ffd447', '#22c9a5', '#6ee7ff'][Math.abs(k) % 4];
          ctx.beginPath();
          ctx.arc(pt.x, pt.y - 5 * scale, Math.max(1, 1.9 * scale), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const points = [];
      for (let i = 0; i <= 26; i += 1) {
        const t = bottomT + ((topT - bottomT) * i) / 26;
        const pt = this.project(t, u);
        points.push({ x: pt.x, y: pt.y - 7 * pt.scale, scale: pt.scale });
      }
      for (const [offsetY, color, width] of [
        [2, 'rgba(24, 30, 42, 0.4)', 3],
        [0, 'rgba(198, 208, 220, 0.9)', 2.4],
        [-1, 'rgba(255, 255, 255, 0.55)', 1]
      ]) {
        ctx.beginPath();
        points.forEach((pt, index) => {
          if (index === 0) ctx.moveTo(pt.x, pt.y + offsetY);
          else ctx.lineTo(pt.x, pt.y + offsetY);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      }
      ctx.save();
      ctx.globalAlpha = 0.25;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      for (const pt of points) {
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + side * 2, pt.y - 4 * pt.scale);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawScenery(now) {
    const spacing = 190;
    const start = Math.floor((this.travel - 0.3 * VIEW) / spacing);
    const end = Math.ceil((this.travel + VIEW) / spacing);
    const props = this.world.props;
    for (let k = start; k <= end; k += 1) {
      for (const side of [-1, 1]) {
        const hash = hash01(k * 1.37 + side * 3.11);
        if (hash < 0.14) continue;
        const t = k * spacing + hash * 84;
        const p = 1 - (t - this.travel) / VIEW;
        if (p < 0.02 || p > 1.2) continue;
        if (hash < 0.2) {
          this.drawBillboard(t, side * (2.42 + hash * 0.2), hash);
          continue;
        }
        const u = side * (1.86 + hash * 0.5);
        const pt = this.project(t, u);
        const prop = props[Math.floor(hash * 977) % props.length];
        const festive = this.festive && (this.world.id === 'christmas' || prop === 'pine' || prop === 'pine-decor');
        if (prop === 'palm') this.drawPalm(pt, hash, now);
        else if (prop === 'pine' || prop === 'pine-decor') this.drawTree(pt, hash, now, festive);
        else if (prop === 'cactus') this.drawCactus(pt, hash);
        else if (prop === 'rock') this.drawRock(pt, hash);
        else if (prop === 'cypress') this.drawCypress(pt, hash, now);
        else if (prop === 'vine') this.drawVine(pt, hash);
        else if (prop === 'lamp') this.drawLamp(pt, hash, now);
        else if (prop === 'neon') this.drawNeonSign(pt, hash, now);
        else if (prop === 'snowman') this.drawSnowman(pt, hash);
        else if (prop === 'gifts') this.drawGiftStack(pt, hash);
        else if (prop === 'candycane') this.drawCandyCane(pt, hash);
        else this.drawBush(pt, hash);
        if (this.world.backdrop === 'ocean' || this.world.id === 'tuscany') {
          if (hash > 0.9) {
            for (let i = 0; i < 3; i += 1) {
              const fx = pt.x + (hash01(k + i * 7.7) - 0.5) * pt.halfW * 0.16;
              const fy = pt.y + (hash01(k + i * 3.3) - 0.5) * pt.halfW * 0.08;
              ctxFillFlower(this.ctx, fx, fy, 2 + hash01(k + i) * 2.4, ['#ff5f57', '#ffd447', '#ffffff'][i % 3]);
            }
          }
        }
      }
    }
  }

  drawTree(pt, hash, now, decorated = false) {
    const ctx = this.ctx;
    const base = Math.min(this.W, this.H) / 760;
    const scale = pt.scale * base * (1.15 + hash * 0.9);
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    const sway = Math.sin(now * 1.2 + hash * 9) * 1.6 * scale;

    ctx.fillStyle = 'rgba(20, 40, 24, 0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2 * scale, 14 * scale, 4.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    if (hash < 0.42) {
      const trunk = ctx.createLinearGradient(x - 2 * scale, 0, x + 2 * scale, 0);
      trunk.addColorStop(0, '#5f3d24');
      trunk.addColorStop(1, '#8d5f3c');
      ctx.fillStyle = trunk;
      ctx.fillRect(x - 2.2 * scale, y - 18 * scale, 4.4 * scale, 18 * scale);
      for (let layer = 0; layer < 3; layer += 1) {
        const layerY = y - (12 + layer * 8) * scale;
        const half = (10 - layer * 2.4) * scale;
        const gradient = ctx.createLinearGradient(x - half, layerY, x + half, layerY);
        gradient.addColorStop(0, '#1f6d3c');
        gradient.addColorStop(0.5, '#2f9a4e');
        gradient.addColorStop(1, '#1b5f34');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(x + sway * (layer * 0.4), layerY - 12 * scale);
        ctx.lineTo(x + half, layerY);
        ctx.lineTo(x - half, layerY);
        ctx.closePath();
        ctx.fill();
      }
      return;
    }

    const trunk = ctx.createLinearGradient(x - 2.5 * scale, 0, x + 2.5 * scale, 0);
    trunk.addColorStop(0, '#5d3b22');
    trunk.addColorStop(0.6, '#8a5c39');
    trunk.addColorStop(1, '#4d3019');
    ctx.fillStyle = trunk;
    ctx.fillRect(x - 2.6 * scale, y - 16 * scale, 5.2 * scale, 16 * scale);

    const canopy = [
      [0, -27, 12.5],
      [-8.5, -21, 9],
      [8.5, -21, 9.5],
      [0, -18, 10]
    ];
    for (const [dx, dy, radius] of canopy) {
      const gradient = ctx.createRadialGradient(
        x + dx * scale - radius * 0.35 * scale,
        y + dy * scale - radius * 0.35 * scale,
        1,
        x + dx * scale,
        y + dy * scale,
        radius * scale
      );
      gradient.addColorStop(0, '#78d874');
      gradient.addColorStop(0.55, '#43ad51');
      gradient.addColorStop(1, '#2b7f3c');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x + dx * scale + sway, y + dy * scale, radius * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.beginPath();
    ctx.ellipse(x - 4 * scale + sway, y - 30 * scale, 5 * scale, 2.4 * scale, -0.4, 0, Math.PI * 2);
    ctx.fill();

    if (decorated) {
      const colors = ['#ff5f57', '#ffd447', '#6ee7ff', '#ffffff'];
      for (let i = 0; i < 6; i += 1) {
        const ox = (hash01(hash * 51 + i * 3.3) - 0.5) * 18 * scale;
        const oy = -14 - hash01(hash * 71 + i * 5.1) * 22;
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.arc(x + ox + sway, y + oy * scale, Math.max(1.2, 1.7 * scale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(x + sway, y - 40 * scale, Math.max(1.4, 2 * scale), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawBush(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * (1 + hash * 0.8);
    if (scale < 0.12) return;
    ctx.fillStyle = 'rgba(20, 40, 24, 0.18)';
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y + 1.5 * scale, 9 * scale, 3 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [dx, dy, radius, color] of [
      [0, -5, 7, '#3fae57'],
      [-6, -3, 5, '#2f9549'],
      [6, -3, 5.5, '#4fbe64'],
      [1, -8, 5, '#5fcc70']
    ]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pt.x + dx * scale, pt.y + dy * scale, radius * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawPalm(pt, hash, now) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * 1.15;
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    const sway = Math.sin(now * 1.1 + hash * 8) * 1.5 * scale;
    ctx.fillStyle = 'rgba(20, 40, 30, 0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2 * scale, 16 * scale, 4 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a44';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 5 * scale, y - 22 * scale, x + 2 * scale + sway, y - 42 * scale);
    ctx.stroke();
    ctx.fillStyle = '#2f8f4e';
    for (let i = 0; i < 6; i += 1) {
      const angle = -Math.PI * 0.95 + i * 0.38;
      ctx.beginPath();
      ctx.ellipse(
        x + 2 * scale + sway + Math.cos(angle) * 16 * scale,
        y - 44 * scale + Math.sin(angle) * 9 * scale,
        17 * scale,
        5 * scale,
        angle,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.fillStyle = '#43b45a';
    ctx.beginPath();
    ctx.arc(x + 2 * scale + sway, y - 44 * scale, 5 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  drawCactus(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * (1.1 + hash * 0.6);
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(30, 30, 24, 0.18)';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 9 * scale, 3 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    const cactus = ctx.createLinearGradient(x - 4 * scale, 0, x + 4 * scale, 0);
    cactus.addColorStop(0, '#2f7f4c');
    cactus.addColorStop(0.5, '#58b96c');
    cactus.addColorStop(1, '#2a6f43');
    fillRoundRect(ctx, x - 4 * scale, y - 26 * scale, 8 * scale, 26 * scale, 4 * scale, cactus);
    fillRoundRect(ctx, x - 15 * scale, y - 20 * scale, 7 * scale, 14 * scale, 3 * scale, cactus);
    fillRoundRect(ctx, x - 15 * scale, y - 20 * scale, 14 * scale, 5 * scale, 2.5 * scale, cactus);
    fillRoundRect(ctx, x + 8 * scale, y - 14 * scale, 7 * scale, 10 * scale, 3 * scale, cactus);
    fillRoundRect(ctx, x + 1 * scale, y - 14 * scale, 14 * scale, 4.5 * scale, 2.5 * scale, cactus);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 1 * scale, y - 24 * scale);
    ctx.lineTo(x - 1 * scale, y - 3 * scale);
    ctx.stroke();
  }

  drawRock(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * (0.8 + hash * 0.7);
    if (scale < 0.1) return;
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(40, 34, 28, 0.18)';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 10 * scale, 3 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    const rock = ctx.createLinearGradient(x - 8 * scale, y - 10 * scale, x + 8 * scale, y);
    rock.addColorStop(0, this.world.id === 'desert' ? '#c98a5e' : '#9aa3ae');
    rock.addColorStop(1, this.world.id === 'desert' ? '#7a4d33' : '#5a636f');
    ctx.fillStyle = rock;
    ctx.beginPath();
    ctx.moveTo(x - 9 * scale, y);
    ctx.lineTo(x - 5 * scale, y - 8 * scale);
    ctx.lineTo(x + 2 * scale, y - 11 * scale);
    ctx.lineTo(x + 9 * scale, y - 4 * scale);
    ctx.lineTo(x + 6 * scale, y);
    ctx.closePath();
    ctx.fill();
  }

  drawCypress(pt, hash, now) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * (1 + hash * 0.5);
    if (scale < 0.1) return;
    const x = pt.x;
    const y = pt.y;
    const sway = Math.sin(now * 0.9 + hash * 7) * 0.8 * scale;
    ctx.fillStyle = 'rgba(20, 40, 24, 0.18)';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 5 * scale, 2 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    const tree = ctx.createLinearGradient(x - 4 * scale, 0, x + 4 * scale, 0);
    tree.addColorStop(0, '#1f4029');
    tree.addColorStop(0.5, '#3f6f42');
    tree.addColorStop(1, '#182f20');
    ctx.fillStyle = tree;
    ctx.beginPath();
    ctx.ellipse(x + sway, y - 16 * scale, 5 * scale, 17 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawVine(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * 0.9;
    if (scale < 0.1) return;
    const x = pt.x;
    const y = pt.y;
    ctx.strokeStyle = '#6b5a3a';
    ctx.lineWidth = 1.6 * scale;
    ctx.beginPath();
    ctx.moveTo(x - 14 * scale, y);
    ctx.lineTo(x - 14 * scale, y - 8 * scale);
    ctx.moveTo(x + 14 * scale, y);
    ctx.lineTo(x + 14 * scale, y - 8 * scale);
    ctx.stroke();
    ctx.fillStyle = '#4a8f3e';
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.arc(x - 14 * scale + i * 7 * scale, y - 9 * scale, 4 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawLamp(pt, hash, now) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * 1.2;
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    ctx.strokeStyle = '#77839a';
    ctx.lineWidth = 2.4 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 44 * scale);
    ctx.stroke();
    ctx.strokeStyle = '#9aa6ba';
    ctx.beginPath();
    ctx.moveTo(x, y - 44 * scale);
    ctx.quadraticCurveTo(x + 12 * scale, y - 46 * scale, x + 14 * scale, y - 38 * scale);
    ctx.stroke();
    const glow = ctx.createRadialGradient(x + 14 * scale, y - 38 * scale, 1, x + 14 * scale, y - 38 * scale, 16 * scale);
    glow.addColorStop(0, 'rgba(255, 235, 160, 0.5)');
    glow.addColorStop(1, 'rgba(255, 235, 160, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x + 14 * scale - 16 * scale, y - 38 * scale - 16 * scale, 32 * scale, 32 * scale);
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(x + 14 * scale, y - 38 * scale, 3.2 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  drawNeonSign(pt, hash, now) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * 1.2;
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    const pulse = 0.65 + 0.35 * Math.abs(Math.sin(now * 2 + hash * 9));
    ctx.strokeStyle = '#3b4558';
    ctx.lineWidth = 2.4 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 36 * scale);
    ctx.stroke();
    ctx.globalAlpha = pulse;
    ctx.fillStyle = hash > 0.5 ? '#ff4fa3' : '#22d3ee';
    ctx.fillRect(x - 13 * scale, y - 52 * scale, 26 * scale, 16 * scale);
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(x - 8 * scale, y - 47 * scale, 16 * scale, 2.5 * scale);
    ctx.fillRect(x - 8 * scale, y - 42 * scale, 10 * scale, 2.5 * scale);
  }

  drawSnowman(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * 1.2;
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(40, 70, 100, 0.16)';
    ctx.beginPath();
    ctx.ellipse(x, y, 12 * scale, 4 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fcff';
    ctx.beginPath();
    ctx.arc(x, y - 8 * scale, 9 * scale, 0, Math.PI * 2);
    ctx.arc(x, y - 20 * scale, 7 * scale, 0, Math.PI * 2);
    ctx.arc(x, y - 30 * scale, 5 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d2433';
    ctx.beginPath();
    ctx.moveTo(x - 5 * scale, y - 35 * scale);
    ctx.lineTo(x + 5 * scale, y - 35 * scale);
    ctx.lineTo(x + 5 * scale, y - 31 * scale);
    ctx.lineTo(x - 5 * scale, y - 31 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff8a3d';
    ctx.beginPath();
    ctx.moveTo(x, y - 30 * scale);
    ctx.lineTo(x + 5 * scale, y - 29 * scale);
    ctx.lineTo(x, y - 28 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1d2433';
    ctx.beginPath();
    ctx.arc(x - 2 * scale, y - 32 * scale, 0.9 * scale, 0, Math.PI * 2);
    ctx.arc(x + 2 * scale, y - 32 * scale, 0.9 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  drawGiftStack(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * (1 + hash * 0.4);
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(40, 70, 100, 0.16)';
    ctx.beginPath();
    ctx.ellipse(x, y, 13 * scale, 4 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    fillRoundRect(ctx, x - 11 * scale, y - 15 * scale, 22 * scale, 15 * scale, 2 * scale, '#ff5f57');
    ctx.fillStyle = '#ffd447';
    ctx.fillRect(x - 2.5 * scale, y - 15 * scale, 5 * scale, 15 * scale);
    ctx.fillRect(x - 11 * scale, y - 10 * scale, 22 * scale, 3 * scale);
    fillRoundRect(ctx, x + 1 * scale, y - 25 * scale, 12 * scale, 11 * scale, 2 * scale, '#22c9a5');
    ctx.fillStyle = '#fff3e0';
    ctx.fillRect(x + 6 * scale, y - 25 * scale, 2.5 * scale, 11 * scale);
    ctx.fillRect(x + 1 * scale, y - 21 * scale, 12 * scale, 2.5 * scale);
  }

  drawCandyCane(pt, hash) {
    const ctx = this.ctx;
    const scale = pt.scale * (Math.min(this.W, this.H) / 760) * 1.2;
    if (scale < 0.12) return;
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(40, 70, 100, 0.14)';
    ctx.beginPath();
    ctx.ellipse(x, y, 5 * scale, 2 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 20 * scale);
    ctx.quadraticCurveTo(x, y - 27 * scale, x + 7 * scale, y - 27 * scale);
    ctx.stroke();
    ctx.strokeStyle = '#ff5f57';
    ctx.lineWidth = 4 * scale;
    ctx.setLineDash([3 * scale, 4 * scale]);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 20 * scale);
    ctx.quadraticCurveTo(x, y - 27 * scale, x + 7 * scale, y - 27 * scale);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineCap = 'butt';
  }

  drawBillboard(t, u, hash) {
    const ctx = this.ctx;
    const pt = this.project(t, u);
    if (pt.p < 0.03 || pt.p > 1.15) return;
    const boardW = pt.halfW * 0.88;
    const boardH = boardW * 0.6;
    if (boardW < 18) return;
    const x = pt.x;
    const y = pt.y - boardH * 1.25;
    const frames = ['#ff5f57', '#22c9a5', '#7c5cff', '#ffd447'];
    const frame = frames[Math.floor(hash * frames.length) % frames.length];
    const messages = ['8 × 7', '12 × 9', '6 × 8', '9 × 9', '7 × 6', '144', 'MATH!'];
    const text = messages[Math.floor(hash * 977) % messages.length];

    ctx.fillStyle = 'rgba(15, 24, 40, 0.18)';
    ctx.beginPath();
    ctx.ellipse(x, pt.y, boardW * 0.4, boardW * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(46, 54, 70, 0.9)';
    ctx.lineWidth = Math.max(2, boardW * 0.035);
    ctx.beginPath();
    ctx.moveTo(x - boardW * 0.28, pt.y);
    ctx.lineTo(x - boardW * 0.24, y + boardH);
    ctx.moveTo(x + boardW * 0.28, pt.y);
    ctx.lineTo(x + boardW * 0.24, y + boardH);
    ctx.stroke();

    ctx.fillStyle = 'rgba(18, 24, 36, 0.28)';
    ctx.fillRect(x - boardW / 2 + 2, y + 3, boardW, boardH);
    ctx.fillStyle = frame;
    ctx.fillRect(x - boardW / 2, y, boardW, boardH);
    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(x - boardW / 2 + boardW * 0.06, y + boardW * 0.05, boardW * 0.88, boardH - boardW * 0.1);
    ctx.fillStyle = '#1f2547';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${Math.max(7, boardH * 0.42)}px ${this.fontFamily}`;
    ctx.fillText(text, x, y + boardH * 0.52);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - boardW / 2 + 1, y + 1, boardW - 2, boardH - 2);
  }

  drawObjects(now) {
    const sorted = [...this.objects].sort((a, b) => b.t - a.t);
    for (const object of sorted) {
      const p = 1 - (object.t - this.travel) / VIEW;
      if (p < -0.02 || p > 1.28) continue;
      const pt = this.project(object.t, object.kind === 'gate' ? 0 : object.lane);
      const laneW = (pt.halfW * 2) / 3;
      const fade = p < 0.1 ? clamp(p / 0.1, 0.2, 1) : 1;
      this.ctx.save();
      this.ctx.globalAlpha = fade;
      if (object.kind === 'coin') this.drawCoin(pt, laneW, now, object);
      else if (object.kind === 'diamond') this.drawDiamond(pt, laneW, now, object);
      else if (object.kind === 'speedpad') this.drawSpeedPad(pt, laneW, now);
      else if (object.kind === 'cone') this.drawCone(pt, laneW);
      else if (object.kind === 'puddle') this.drawPuddle(pt, laneW, now, object);
      else if (object.kind === 'ramp') this.drawRamp(pt, laneW);
      else if (object.kind === 'powerup') this.drawPowerup(pt, laneW, now, object);
      else if (object.kind === 'gate') this.drawGate(object, now);
      this.ctx.restore();
    }
  }

  drawCoin(pt, laneW, now, object) {
    if (object.done) return;
    const ctx = this.ctx;
    const radius = Math.max(3.5, laneW * 0.21);
    const spin = Math.abs(Math.sin(now * 3.1 + object.t * 0.013));
    const rx = radius * (0.24 + 0.76 * spin);
    const bob = Math.sin(now * 3.4 + object.t * 0.01) * radius * 0.16;
    const x = pt.x;
    const y = pt.y - laneW * 0.17 + bob;

    ctx.fillStyle = 'rgba(20, 30, 20, 0.16)';
    ctx.beginPath();
    ctx.ellipse(x, pt.y, radius * 0.8, radius * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    const glow = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius * 2.1);
    glow.addColorStop(0, 'rgba(255, 216, 90, 0.35)');
    glow.addColorStop(1, 'rgba(255, 216, 90, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius * 2.1, y - radius * 2.1, radius * 4.2, radius * 4.2);

    const face = ctx.createLinearGradient(x, y - radius, x, y + radius);
    face.addColorStop(0, '#fff3ae');
    face.addColorStop(0.5, '#ffd447');
    face.addColorStop(1, '#d99a00');
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1.5, rx), radius, 0, 0, Math.PI * 2);
    ctx.fillStyle = face;
    ctx.fill();
    ctx.lineWidth = Math.max(1, radius * 0.16);
    ctx.strokeStyle = '#b97b00';
    ctx.stroke();

    if (spin > 0.32) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y, Math.max(1.5, rx), radius, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = Math.max(1, radius * 0.12);
      ctx.beginPath();
      for (let i = 0; i < 5; i += 1) {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        const angle2 = angle + Math.PI / 5;
        const starR = radius * 0.48;
        const px = x + Math.cos(angle) * starR * spin;
        const py = y + Math.sin(angle) * starR;
        const px2 = x + Math.cos(angle2) * starR * 0.45 * spin;
        const py2 = y + Math.sin(angle2) * starR * 0.45;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        ctx.lineTo(px2, py2);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath();
      ctx.ellipse(x - rx * 0.3, y - radius * 0.35, rx * 0.22, radius * 0.16, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawDiamond(pt, laneW, now, object) {
    if (object.done) return;
    const ctx = this.ctx;
    const radius = Math.max(4, laneW * 0.23);
    const bob = Math.sin(now * 3.5 + object.t * 0.01) * radius * 0.18;
    const x = pt.x;
    const y = pt.y - laneW * 0.2 + bob;
    const glow = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius * 2);
    glow.addColorStop(0, 'rgba(110, 231, 255, 0.5)');
    glow.addColorStop(1, 'rgba(110, 231, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius * 2, y - radius * 2, radius * 4, radius * 4);
    ctx.beginPath();
    ctx.moveTo(x, y - radius);
    ctx.lineTo(x + radius, y);
    ctx.lineTo(x, y + radius);
    ctx.lineTo(x - radius, y);
    ctx.closePath();
    const gem = ctx.createLinearGradient(x - radius, y - radius, x + radius, y + radius);
    gem.addColorStop(0, '#e8ffff');
    gem.addColorStop(0.5, '#6ee7ff');
    gem.addColorStop(1, '#1f8fbf');
    ctx.fillStyle = gem;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.moveTo(x - radius * 0.2, y - radius * 0.6);
    ctx.lineTo(x + radius * 0.3, y - radius * 0.15);
    ctx.lineTo(x - radius * 0.15, y + radius * 0.2);
    ctx.closePath();
    ctx.fill();
  }

  drawSpeedPad(pt, laneW, now) {
    const ctx = this.ctx;
    const width = laneW * 0.66;
    const height = laneW * 0.34;
    const x = pt.x;
    const y = pt.y;
    ctx.save();
    ctx.globalAlpha = 0.88;
    fillRoundRect(ctx, x - width / 2, y - height, width, height, height * 0.3, 'rgba(34, 201, 165, 0.26)');
    ctx.strokeStyle = COLORS.teal;
    ctx.lineWidth = Math.max(1.5, width * 0.05);
    ctx.strokeRect(x - width / 2, y - height, width, height);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = Math.max(1.5, width * 0.06);
    const pulse = 0.6 + 0.4 * Math.sin(now * 5 + pt.p * 4);
    ctx.globalAlpha = pulse;
    for (let i = 0; i < 2; i += 1) {
      const yo = y - height * (0.45 + i * 0.32);
      ctx.beginPath();
      ctx.moveTo(x - width * 0.2, yo);
      ctx.lineTo(x, yo - height * 0.22);
      ctx.lineTo(x + width * 0.2, yo);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawCone(pt, laneW) {
    const ctx = this.ctx;
    const height = Math.max(9, laneW * 0.58);
    const width = Math.max(8, laneW * 0.44);
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(24, 20, 16, 0.22)';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, width * 0.72, width * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#24262c';
    fillRoundRect(ctx, x - width * 0.62, y - height * 0.08, width * 1.24, height * 0.16, height * 0.06, '#24262c');

    const cone = ctx.createLinearGradient(x - width / 2, y, x + width / 2, y);
    cone.addColorStop(0, '#d95610');
    cone.addColorStop(0.4, '#ff8a3d');
    cone.addColorStop(0.62, '#ffab63');
    cone.addColorStop(1, '#c74f12');
    ctx.beginPath();
    ctx.moveTo(x, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.lineTo(x - width / 2, y);
    ctx.closePath();
    ctx.fillStyle = cone;
    ctx.fill();
    ctx.lineWidth = Math.max(1, width * 0.06);
    ctx.strokeStyle = 'rgba(120, 45, 10, 0.7)';
    ctx.stroke();

    const bandY = y - height * 0.56;
    const bandH = height * 0.18;
    const bandW = width * 0.58;
    const band = ctx.createLinearGradient(x - bandW, 0, x + bandW, 0);
    band.addColorStop(0, '#f3efe2');
    band.addColorStop(0.5, '#ffffff');
    band.addColorStop(1, '#ddd6c4');
    ctx.fillStyle = band;
    ctx.beginPath();
    ctx.moveTo(x - bandW / 2, bandY);
    ctx.lineTo(x + bandW / 2, bandY);
    ctx.lineTo(x + bandW * 0.42, bandY + bandH);
    ctx.lineTo(x - bandW * 0.42, bandY + bandH);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fillRect(x - width * 0.16, y - height * 0.94, width * 0.06, height * 0.2);
  }

  drawPuddle(pt, laneW, now, object) {
    const ctx = this.ctx;
    const rx = Math.max(6, laneW * 0.44);
    const ry = Math.max(2, laneW * 0.17);
    const rippleSeed = now * 0.7 + (object?.t ?? 0) * 0.01;

    const water = ctx.createRadialGradient(
      pt.x - rx * 0.25,
      pt.y - ry * 0.4,
      rx * 0.1,
      pt.x,
      pt.y,
      rx
    );
    water.addColorStop(0, 'rgba(190, 236, 255, 0.95)');
    water.addColorStop(0.55, 'rgba(96, 190, 250, 0.92)');
    water.addColorStop(1, 'rgba(30, 100, 180, 0.92)');
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = water;
    ctx.fill();
    ctx.lineWidth = Math.max(1, ry * 0.16);
    ctx.strokeStyle = 'rgba(20, 70, 130, 0.5)';
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 2; i += 1) {
      const phase = (rippleSeed + i * 0.5) % 1;
      ctx.strokeStyle = `rgba(235, 250, 255, ${(1 - phase) * 0.4})`;
      ctx.lineWidth = Math.max(1, ry * 0.1);
      ctx.beginPath();
      ctx.ellipse(pt.x, pt.y, rx * (0.25 + phase * 0.65), ry * (0.25 + phase * 0.65), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    const shine = ctx.createLinearGradient(pt.x - rx, pt.y - ry, pt.x + rx, pt.y + ry);
    shine.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
    shine.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
    shine.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = shine;
    ctx.fillRect(pt.x - rx, pt.y - ry, rx * 2, ry * 2);
    ctx.restore();
  }

  drawRamp(pt, laneW) {
    const ctx = this.ctx;
    const width = Math.max(10, laneW * 0.7);
    const height = Math.max(6, laneW * 0.36);
    const x = pt.x;
    const y = pt.y;
    ctx.fillStyle = 'rgba(12, 22, 30, 0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y + 1, width * 0.62, height * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x - width / 2, y);
    ctx.lineTo(x - width * 0.28, y - height);
    ctx.lineTo(x + width * 0.28, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.closePath();
    const face = ctx.createLinearGradient(0, y - height, 0, y);
    face.addColorStop(0, '#3a4252');
    face.addColorStop(1, '#151a22');
    ctx.fillStyle = face;
    ctx.fill();
    ctx.strokeStyle = COLORS.teal;
    ctx.lineWidth = Math.max(1.5, width * 0.035);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - width / 2, y);
    ctx.lineTo(x - width * 0.28, y - height);
    ctx.lineTo(x + width * 0.28, y - height);
    ctx.lineTo(x + width / 2, y);
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = 'rgba(34, 201, 165, 0.85)';
    ctx.lineWidth = Math.max(1.4, width * 0.045);
    for (let i = 0; i < 2; i += 1) {
      const yOff = y - height * (0.28 + i * 0.3);
      ctx.beginPath();
      ctx.moveTo(x - width * 0.2, yOff);
      ctx.lineTo(x, yOff - height * 0.16);
      ctx.lineTo(x + width * 0.2, yOff);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(x - width / 2, y - height, width, height * 0.18);
    ctx.restore();
  }

  drawPowerup(pt, laneW, now, object) {
    if (object.done) return;
    const ctx = this.ctx;
    const size = Math.max(10, laneW * 0.44);
    const x = pt.x;
    const y = pt.y - laneW * 0.36 + Math.sin(now * 2.6 + object.t * 0.01) * size * 0.09;
    const colors =
      object.power === 'shield' ? '#2f9bff' : object.power === 'magnet' ? COLORS.coral : COLORS.gold;

    if (object.gift) {
      const box = this.festive ? '#ff5f57' : COLORS.purple;
      const ribbon = this.festive ? COLORS.gold : '#ffffff';
      const glowGift = ctx.createRadialGradient(x, y, size * 0.2, x, y, size * 1.7);
      glowGift.addColorStop(0, 'rgba(255, 215, 90, 0.65)');
      glowGift.addColorStop(1, 'rgba(255, 215, 90, 0)');
      ctx.fillStyle = glowGift;
      ctx.fillRect(x - size * 1.7, y - size * 1.7, size * 3.4, size * 3.4);
      const s = size * 0.9;
      ctx.fillStyle = 'rgba(8, 14, 26, 0.2)';
      ctx.beginPath();
      ctx.ellipse(x, y + s * 0.9, s * 0.9, s * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
      fillRoundRect(ctx, x - s * 0.75, y - s * 0.45, s * 1.5, s * 1.3, s * 0.16, box);
      ctx.fillStyle = ribbon;
      ctx.fillRect(x - s * 0.12, y - s * 0.45, s * 0.24, s * 1.3);
      ctx.fillRect(x - s * 0.75, y + s * 0.12, s * 1.5, s * 0.22);
      ctx.beginPath();
      ctx.ellipse(x - s * 0.22, y - s * 0.52, s * 0.24, s * 0.16, -0.5, 0, Math.PI * 2);
      ctx.ellipse(x + s * 0.22, y - s * 0.52, s * 0.24, s * 0.16, 0.5, 0, Math.PI * 2);
      ctx.fillStyle = ribbon;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x - s * 0.75, y - s * 0.45, s * 1.5, s * 1.3);
      return;
    }

    const glow = ctx.createRadialGradient(x, y, size * 0.2, x, y, size * 1.6);
    glow.addColorStop(0, `${colors}66`);
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - size * 1.6, y - size * 1.6, size * 3.2, size * 3.2);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(now * 0.4 + object.t * 0.001);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, size * 1.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const shell = ctx.createLinearGradient(x, y - size * 0.8, x, y + size * 0.8);
    shell.addColorStop(0, '#ffffff');
    shell.addColorStop(0.5, '#eef8ff');
    shell.addColorStop(1, '#d5e6f5');
    fillRoundRect(ctx, x - size * 0.78, y - size * 0.78, size * 1.56, size * 1.56, size * 0.42, shell);
    ctx.strokeStyle = colors;
    ctx.lineWidth = Math.max(2, size * 0.13);
    pathRoundRect(ctx, x - size * 0.78, y - size * 0.78, size * 1.56, size * 1.56, size * 0.42);
    ctx.stroke();

    ctx.fillStyle = colors;
    ctx.strokeStyle = colors;
    if (object.power === 'shield') {
      ctx.beginPath();
      ctx.moveTo(x, y - size * 0.44);
      ctx.lineTo(x + size * 0.42, y - size * 0.24);
      ctx.lineTo(x + size * 0.34, y + size * 0.16);
      ctx.lineTo(x, y + size * 0.46);
      ctx.lineTo(x - size * 0.34, y + size * 0.16);
      ctx.lineTo(x - size * 0.42, y - size * 0.24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath();
      ctx.moveTo(x, y - size * 0.3);
      ctx.lineTo(x + size * 0.22, y - size * 0.16);
      ctx.lineTo(x, y + size * 0.2);
      ctx.lineTo(x - size * 0.22, y - size * 0.16);
      ctx.closePath();
      ctx.fill();
    } else if (object.power === 'magnet') {
      ctx.lineWidth = size * 0.26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(x, y - size * 0.04, size * 0.32, Math.PI, 0);
      ctx.moveTo(x - size * 0.32, y - size * 0.04);
      ctx.lineTo(x - size * 0.32, y + size * 0.32);
      ctx.moveTo(x + size * 0.32, y - size * 0.04);
      ctx.lineTo(x + size * 0.32, y + size * 0.32);
      ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - size * 0.44, y + size * 0.26, size * 0.26, size * 0.16);
      ctx.fillRect(x + size * 0.18, y + size * 0.26, size * 0.26, size * 0.16);
    } else {
      ctx.beginPath();
      ctx.moveTo(x + size * 0.1, y - size * 0.5);
      ctx.lineTo(x - size * 0.28, y + size * 0.08);
      ctx.lineTo(x - size * 0.02, y + size * 0.08);
      ctx.lineTo(x - size * 0.12, y + size * 0.5);
      ctx.lineTo(x + size * 0.3, y - size * 0.12);
      ctx.lineTo(x + size * 0.02, y - size * 0.12);
      ctx.closePath();
      ctx.fill();
    }
  }

  drawStar(x, y, radius) {
    const ctx = this.ctx;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? radius : radius * 0.45;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  drawGate(gate, now) {
    const ctx = this.ctx;
    const left = this.project(gate.t, -1.62);
    const right = this.project(gate.t, 1.62);
    const center = this.project(gate.t, 0);
    if (center.p < -0.02) return;
    if (gate.done && center.p > 0.995) return;
    const laneW = (center.halfW * 2) / 3;
    const postHeight = laneW * 1.18;
    const beamHeight = Math.max(4, laneW * 0.14);
    const topY = center.y - postHeight;
    const alpha = gate.done ? 0.45 : 1;
    const golden = Boolean(gate.golden);

    ctx.save();
    ctx.globalAlpha = alpha;

    ctx.fillStyle = 'rgba(8, 16, 30, 0.18)';
    ctx.beginPath();
    ctx.ellipse(center.x, center.y, center.halfW * 1.05, laneW * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    for (const post of [left, right]) {
      const postW = Math.max(3, laneW * 0.1);
      const metal = ctx.createLinearGradient(post.x - postW, 0, post.x + postW, 0);
      metal.addColorStop(0, '#252b38');
      metal.addColorStop(0.4, '#c8d2e0');
      metal.addColorStop(0.6, '#8b97a8');
      metal.addColorStop(1, '#1c222d');
      ctx.fillStyle = metal;
      ctx.fillRect(post.x - postW / 2, topY, postW, center.y - topY);
      ctx.fillStyle = '#161b25';
      ctx.fillRect(post.x - postW, center.y - 2, postW * 2, Math.max(2, laneW * 0.06));
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(post.x, topY + beamHeight * 0.6, Math.max(1.4, laneW * 0.035), 0, Math.PI * 2);
      ctx.fill();
    }

    const beam = ctx.createLinearGradient(0, topY, 0, topY + beamHeight);
    beam.addColorStop(0, '#f0f4fa');
    beam.addColorStop(0.35, '#9daabb');
    beam.addColorStop(0.7, '#4b5566');
    beam.addColorStop(1, '#202632');
    fillRoundRect(ctx, left.x, topY, right.x - left.x, beamHeight, beamHeight * 0.35, beam);
    ctx.strokeStyle = 'rgba(10, 14, 22, 0.5)';
    ctx.lineWidth = 1;
    pathRoundRect(ctx, left.x, topY, right.x - left.x, beamHeight, beamHeight * 0.35);
    ctx.stroke();

    const squares = 14;
    const square = (right.x - left.x) / squares;
    ctx.fillStyle = 'rgba(24, 30, 42, 0.85)';
    for (let i = 0; i < squares; i += 2) {
      ctx.fillRect(left.x + i * square, topY + beamHeight * 0.55, square, beamHeight * 0.45);
    }
    for (let i = 0; i <= squares; i += 4) {
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(left.x + i * square, topY + beamHeight * 0.28, Math.max(1.2, laneW * 0.028), 0, Math.PI * 2);
      ctx.fill();
    }

    if (this.festive || this.world.id === 'christmas') {
      const bulbs = Math.max(8, Math.floor((right.x - left.x) / Math.max(8, laneW * 0.35)));
      for (let i = 0; i <= bulbs; i += 1) {
        const x = left.x + ((right.x - left.x) * i) / bulbs;
        const y = topY + beamHeight + Math.sin((i / bulbs) * Math.PI) * laneW * 0.12 + 2;
        const color = ['#ff5f57', '#ffd447', '#22c9a5', '#6ee7ff'][i % 4];
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha * (0.7 + 0.3 * Math.sin(now * 3 + i));
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1.2, laneW * 0.035), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = alpha;
      const wreathX = (left.x + right.x) / 2;
      const wreathY = topY + beamHeight * 0.2;
      ctx.strokeStyle = '#2f8f4e';
      ctx.lineWidth = Math.max(2, laneW * 0.08);
      ctx.beginPath();
      ctx.arc(wreathX, wreathY, laneW * 0.16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ff5f57';
      for (let i = 0; i < 4; i += 1) {
        const angle = (i * Math.PI) / 2 + 0.4;
        ctx.beginPath();
        ctx.arc(
          wreathX + Math.cos(angle) * laneW * 0.16,
          wreathY + Math.sin(angle) * laneW * 0.16,
          Math.max(1, laneW * 0.03),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }

    for (const option of gate.options) {
      const lanePt = this.project(gate.t, option.lane);
      const boardW = laneW * 0.74;
      const boardH = boardW * 0.82;
      const cx = lanePt.x;
      const cy = topY + beamHeight + boardH * 0.62 + laneW * 0.05;
      const border = gate.done
        ? option.correct
          ? COLORS.teal
          : COLORS.coral
        : golden
          ? '#d9a400'
          : '#1f2547';
      const numberColor = gate.done ? (option.correct ? '#0f7a5f' : '#b5322c') : golden ? '#7a4d00' : COLORS.ink;

      ctx.strokeStyle = 'rgba(24, 30, 42, 0.75)';
      ctx.lineWidth = Math.max(1.5, laneW * 0.025);
      ctx.beginPath();
      ctx.moveTo(lanePt.x - boardW * 0.26, topY + beamHeight);
      ctx.lineTo(lanePt.x - boardW * 0.2, cy - boardH / 2);
      ctx.moveTo(lanePt.x + boardW * 0.26, topY + beamHeight);
      ctx.lineTo(lanePt.x + boardW * 0.2, cy - boardH / 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(10, 16, 28, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx, center.y, boardW * 0.5, laneW * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.shadowColor = gate.done
        ? 'rgba(0, 0, 0, 0.25)'
        : golden
          ? 'rgba(255, 210, 60, 0.95)'
          : 'rgba(255, 220, 120, 0.55)';
      ctx.shadowBlur = gate.done ? 1 : laneW * (golden ? 0.4 : 0.28);
      fillRoundRect(
        ctx,
        cx - boardW / 2,
        cy - boardH / 2,
        boardW,
        boardH,
        boardW * 0.14,
        golden && !gate.done ? '#fff7d6' : '#ffffff'
      );
      ctx.restore();
      ctx.strokeStyle = border;
      ctx.lineWidth = Math.max(2, laneW * 0.05);
      pathRoundRect(ctx, cx - boardW / 2, cy - boardH / 2, boardW, boardH, boardW * 0.14);
      ctx.stroke();
      ctx.fillStyle = gate.done
        ? option.correct
          ? 'rgba(34, 201, 165, 0.22)'
          : 'rgba(255, 95, 87, 0.16)'
        : golden
          ? 'rgba(255, 196, 0, 0.38)'
          : 'rgba(255, 207, 77, 0.28)';
      fillRoundRect(
        ctx,
        cx - boardW / 2 + boardW * 0.08,
        cy - boardH / 2 + boardH * 0.09,
        boardW * 0.84,
        boardH * 0.14,
        boardW * 0.05,
        ctx.fillStyle
      );

      ctx.fillStyle = numberColor;
      ctx.font = `900 ${Math.max(10, Math.round(boardH * 0.52))}px ${this.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(option.value), cx, cy + boardH * 0.06);

      if (golden && !gate.done) {
        ctx.fillStyle = '#ffd447';
        this.drawStar(cx + boardW * 0.36, cy - boardH * 0.36, boardW * 0.08);
      }

      const barWidth = laneW * 0.9;
      const barHeight = Math.max(5, laneW * 0.12);
      const barY = center.y - laneW * 0.24;
      fillRoundRect(ctx, lanePt.x - barWidth / 2, barY, barWidth, barHeight, barHeight / 2, COLORS.coral);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (let i = 0; i < 3; i += 1) {
        const stripeX = lanePt.x - barWidth / 2 + (barWidth / 3) * (i + 0.5);
        ctx.fillRect(stripeX - barWidth * 0.035, barY + barHeight * 0.15, barWidth * 0.07, barHeight * 0.7);
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(lanePt.x - barWidth / 2, barY, barWidth, Math.max(1, barHeight * 0.18));
    }

    if (!gate.done) {
      const pulse = 0.5 + 0.5 * Math.sin(now * 5);
      ctx.globalAlpha = alpha * (0.3 + pulse * 0.25);
      ctx.strokeStyle = '#ffe38a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(left.x, topY + beamHeight * 0.1);
      ctx.lineTo(right.x, topY + beamHeight * 0.1);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawHaze() {
    const ctx = this.ctx;
    const { W, H, HORIZON } = this;
    const haze = ctx.createLinearGradient(0, HORIZON - H * 0.03, 0, HORIZON + H * 0.085);
    haze.addColorStop(0, 'rgba(255, 255, 255, 0)');
    haze.addColorStop(0.42, this.world.haze);
    haze.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, HORIZON - H * 0.03, W, H * 0.115);
  }

  drawWeather() {
    if (!this.weatherType || this.weatherParticles.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    if (this.weatherType === 'snow') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (const particle of this.weatherParticles) {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (this.weatherType === 'rain') {
      ctx.strokeStyle = 'rgba(190, 220, 255, 0.42)';
      ctx.lineWidth = 1.4;
      for (const particle of this.weatherParticles) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.x - particle.size * 3, particle.y + particle.size * 12);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = 'rgba(255, 226, 170, 0.4)';
      for (const particle of this.weatherParticles) {
        ctx.fillRect(particle.x, particle.y, particle.size * 2, 1.4);
      }
    }
    ctx.restore();
  }

  drawSpeedLines(now) {
    if (this.boostLeft <= 0) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i += 1) {
      const seed = hash01(i * 4.7);
      const x = seed * this.W;
      const length = 30 + seed * 90;
      const y = (now * 900 + i * 137) % (this.H * 0.85);
      ctx.globalAlpha = 0.12 + seed * 0.2;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5 + seed * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + length);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawVignette() {
    if (!this.vignetteGradient) return;
    this.ctx.fillStyle = this.vignetteGradient;
    this.ctx.fillRect(0, 0, this.W, this.H);
  }

  drawCar(now) {
    const ctx = this.ctx;
    const x = this.project(this.travel, this.car.u).x;
    const width = Math.max(84, Math.min(176, this.W * 0.29, this.H * 0.3));
    const height = width * CAR_ASPECT;
    const airLift =
      this.airborne > 0 ? Math.sin((1 - this.airborne / 0.95) * Math.PI) * height * 0.5 : 0;
    const bounce = Math.sin(now * 18) * (this.speed / 420) * (this.calm ? 0.5 : 1.2);
    const y = this.CAR_Y - airLift + bounce;

    const shadow = ctx.createRadialGradient(x, this.CAR_Y + height * 0.3, 2, x, this.CAR_Y + height * 0.3, width * 0.8);
    shadow.addColorStop(0, this.airborne > 0 ? 'rgba(15, 24, 48, 0.16)' : 'rgba(15, 24, 48, 0.42)');
    shadow.addColorStop(1, 'rgba(15, 24, 48, 0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(x, this.CAR_Y + height * 0.3, width * 0.72, width * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    if (this.magnetLeft > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(124, 92, 255, 0.6)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 9]);
      ctx.lineDashOffset = -now * 40;
      ctx.beginPath();
      ctx.arc(x, y, width * 0.95, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (this.boostLeft > 0) {
      const flame = width * (0.32 + Math.sin(now * 32) * 0.07);
      const flameLeft = this.car.u + 0.16;
      const flameRight = this.car.u - 0.16;
      const fx = this.project(this.travel, flameLeft).x;
      const fx2 = this.project(this.travel, flameRight).x;
      const baseY = y + height * 0.45;
      for (const [fxx, scale] of [[fx, 1], [fx2, 0.85]]) {
        const grad = ctx.createLinearGradient(0, baseY, 0, baseY + flame * scale);
        grad.addColorStop(0, 'rgba(255, 240, 150, 0.95)');
        grad.addColorStop(0.45, 'rgba(255, 160, 40, 0.85)');
        grad.addColorStop(1, 'rgba(255, 60, 30, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(fxx - width * 0.08, baseY);
        ctx.quadraticCurveTo(fxx, baseY + flame * scale, fxx + width * 0.08, baseY);
        ctx.closePath();
        ctx.fill();
      }
    }

    const curvature = curveAt(this.travel + 40) - curveAt(this.travel);
    const hornWiggle = this.hornTimer > 0 ? Math.sin(now * 60) * 0.075 : 0;
    const tilt = clamp(this.car.lateral * 0.05 + curvature * 0.32 + hornWiggle, -0.3, 0.3);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.drawImage(getCarSprite(this.options.carId, this.options.customization), -width / 2, -height / 2, width, height);
    if (this.festive) {
      const hatW = width * 0.56;
      const hatH = height * 0.17;
      const hatY = -height * 0.49;
      ctx.fillStyle = '#e33b3b';
      ctx.beginPath();
      ctx.moveTo(-hatW * 0.46, hatY);
      ctx.quadraticCurveTo(-hatW * 0.12, hatY - hatH * 0.5, hatW * 0.1, hatY - hatH);
      ctx.quadraticCurveTo(hatW * 0.22, hatY - hatH * 0.7, hatW * 0.46, hatY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(120, 20, 20, 0.4)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      fillRoundRect(ctx, -hatW * 0.5, hatY - hatH * 0.1, hatW, hatH * 0.24, hatH * 0.12, '#ffffff');
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(hatW * 0.1, hatY - hatH, hatH * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (this.shield) {
      ctx.save();
      const bubble = ctx.createRadialGradient(x, y, width * 0.5, x, y, width * 0.92);
      bubble.addColorStop(0, 'rgba(99, 210, 255, 0.04)');
      bubble.addColorStop(0.72, 'rgba(99, 210, 255, 0.12)');
      bubble.addColorStop(1, 'rgba(47, 155, 255, 0.34)');
      ctx.fillStyle = bubble;
      ctx.strokeStyle = 'rgba(120, 220, 255, 0.9)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = now * 24;
      ctx.beginPath();
      ctx.arc(x, y, width * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  drawParticles() {
    const ctx = this.ctx;
    for (const particle of this.particles) {
      const alpha = clamp(particle.life / particle.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      if (particle.shape === 'rect') {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rot);
        ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
      } else {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  drawFloaters() {
    const ctx = this.ctx;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const floater of this.floaters) {
      const alpha = clamp(floater.life / floater.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${floater.size}px ${this.fontFamily}`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(31, 37, 71, 0.85)';
      ctx.strokeText(floater.text, floater.x, floater.y);
      ctx.fillStyle = floater.color;
      ctx.fillText(floater.text, floater.x, floater.y);
      ctx.restore();
    }
  }

  drawCountdown(now) {
    const ctx = this.ctx;
    const isCountdown = this.phase === 'countdown';
    const remaining = Math.ceil(this.countdownMs / 1000);
    const text = isCountdown ? String(Math.max(1, Math.min(3, remaining))) : 'GO!';
    const fraction = isCountdown ? (this.countdownMs % 1000) / 1000 : this.goFlash / 0.7;
    const pop = 1 + 0.18 * Math.sin(Math.min(1, fraction) * Math.PI);
    const size = Math.min(this.W, this.H) * (isCountdown ? 0.16 : 0.14) * pop;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${size}px ${this.fontFamily}`;
    ctx.lineWidth = Math.max(6, size * 0.09);
    ctx.strokeStyle = COLORS.ink;
    ctx.strokeText(text, this.W / 2, this.H * 0.4);
    ctx.fillStyle = isCountdown ? '#ffffff' : COLORS.gold;
    ctx.fillText(text, this.W / 2, this.H * 0.4);
    ctx.restore();

    if (isCountdown) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(31, 37, 71, 0.8)';
      ctx.font = `700 ${Math.min(this.W, this.H) * 0.032}px ${this.fontFamily}`;
      ctx.fillText('Get ready to race…', this.W / 2, this.H * 0.4 + size * 0.72);
      ctx.restore();
    }
  }

  destroy() {
    this.stop();
  }
}
