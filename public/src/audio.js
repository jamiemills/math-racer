const midi = (note) => 440 * 2 ** ((note - 69) / 12);

export class Sound {
  constructor({ enabled = true } = {}) {
    this.enabled = enabled;
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.sfx = null;
    this.music = null;
    this.musicTimer = null;
    this.musicNext = 0;
    this.musicStep = 0;
    this.engine = null;
    this.noiseBuffer = null;
    this.festive = false;
  }

  ensure() {
    if (!this.enabled) return null;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    try {
      this.ctx = new Ctor();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -18;
      this.compressor.knee.value = 8;
      this.compressor.ratio.value = 8;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.24;

      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      this.sfx = this.ctx.createGain();
      this.sfx.gain.value = 0.8;
      this.music = this.ctx.createGain();
      this.music.gain.value = 0.16;

      this.sfx.connect(this.compressor);
      this.music.connect(this.compressor);
      this.compressor.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.setEnabled(this.enabled);
      return this.ctx;
    } catch {
      this.ctx = null;
      return null;
    }
  }

  unlock() {
    const ctx = this.ensure();
    if (!ctx) return;
    const buffer = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    try {
      source.start(0);
    } catch {
      void 0;
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(enabled ? 0.9 : 0.0001, now, 0.04);
    if (!enabled) {
      this.stopEngine();
      this.stopMusic();
    }
  }

  tone({ freq, endFreq, type = 'sine', gain = 0.12, duration = 0.18, when = 0, bus = 'sfx' }) {
    const ctx = this.ensure();
    if (!ctx) return;
    const start = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), start);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), start + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(amp).connect(bus === 'music' ? this.music : this.sfx);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  noise({ gain = 0.1, duration = 0.2, cutoff = 900, when = 0 }) {
    const ctx = this.ensure();
    if (!ctx) return;
    if (!this.noiseBuffer) {
      const length = Math.floor((ctx.sampleRate || 44100) * 0.4);
      this.noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate || 44100);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    }
    const start = ctx.currentTime + when;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(Math.max(0.0002, gain), start);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(amp).connect(this.sfx);
    source.start(start);
    source.stop(start + duration + 0.02);
  }

  setFestive(enabled) {
    this.festive = Boolean(enabled);
  }

  coin() {
    this.tone({ freq: 980, endFreq: 1380, type: 'sine', gain: 0.09, duration: 0.09 });
    this.tone({ freq: 1300, endFreq: 1700, type: 'sine', gain: 0.06, duration: 0.1, when: 0.05 });
    if (this.festive) this.tone({ freq: 2100, type: 'triangle', gain: 0.035, duration: 0.12, when: 0.08 });
  }

  bell() {
    this.tone({ freq: 1560, endFreq: 2100, type: 'triangle', gain: 0.06, duration: 0.16 });
    this.tone({ freq: 2340, type: 'sine', gain: 0.03, duration: 0.12, when: 0.04 });
  }

  horn() {
    this.tone({ freq: 310, type: 'square', gain: 0.07, duration: 0.16 });
    this.tone({ freq: 370, type: 'square', gain: 0.05, duration: 0.16 });
    this.tone({ freq: 310, type: 'square', gain: 0.07, duration: 0.16, when: 0.22 });
    this.tone({ freq: 370, type: 'square', gain: 0.05, duration: 0.16, when: 0.22 });
  }

  cheer() {
    [523, 659, 784, 1047, 1319].forEach((freq, index) => {
      this.tone({ freq, type: 'triangle', gain: 0.07, duration: 0.18, when: index * 0.055 });
    });
  }

  correct() {
    [523, 659, 784, 1047].forEach((freq, index) => {
      this.tone({ freq, type: 'triangle', gain: 0.11, duration: 0.16, when: index * 0.075 });
    });
  }

  wrong() {
    this.tone({ freq: 240, endFreq: 120, type: 'square', gain: 0.08, duration: 0.28 });
  }

  crash() {
    this.noise({ gain: 0.16, duration: 0.32, cutoff: 700 });
    this.tone({ freq: 120, endFreq: 55, type: 'sawtooth', gain: 0.12, duration: 0.3 });
  }

  splash() {
    this.noise({ gain: 0.12, duration: 0.24, cutoff: 1400 });
  }

  jump() {
    this.tone({ freq: 320, endFreq: 780, type: 'sine', gain: 0.1, duration: 0.24 });
  }

  powerup() {
    this.tone({ freq: 620, endFreq: 1240, type: 'triangle', gain: 0.1, duration: 0.18 });
    this.tone({ freq: 930, endFreq: 1560, type: 'sine', gain: 0.08, duration: 0.16, when: 0.1 });
  }

  shieldPop() {
    this.tone({ freq: 520, endFreq: 180, type: 'triangle', gain: 0.1, duration: 0.22 });
  }

  countdown(final = false) {
    this.tone({ freq: final ? 880 : 520, type: 'square', gain: 0.08, duration: final ? 0.3 : 0.12 });
  }

  go() {
    this.tone({ freq: 660, endFreq: 990, type: 'square', gain: 0.09, duration: 0.28 });
  }

  finish() {
    [523, 659, 784, 1047, 784, 1047].forEach((freq, index) => {
      this.tone({ freq, type: 'triangle', gain: 0.1, duration: 0.24, when: index * 0.13 });
    });
  }

  click() {
    this.tone({ freq: 640, type: 'sine', gain: 0.05, duration: 0.06 });
  }

  startEngine() {
    const ctx = this.ensure();
    if (!ctx || this.engine) return;
    try {
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const amp = ctx.createGain();
      osc.type = 'sawtooth';
      sub.type = 'square';
      osc.frequency.value = 70;
      sub.frequency.value = 35;
      filter.type = 'lowpass';
      filter.frequency.value = 380;
      amp.gain.value = 0.0001;
      osc.connect(filter);
      sub.connect(filter);
      filter.connect(amp).connect(this.sfx);
      osc.start();
      sub.start();
      amp.gain.setTargetAtTime(0.035, ctx.currentTime, 0.2);
      this.engine = { osc, sub, filter, amp };
    } catch {
      this.engine = null;
    }
  }

  setEngineSpeed(value) {
    if (!this.engine || !this.ctx) return;
    const speed = Math.max(0, Math.min(1, value));
    const now = this.ctx.currentTime;
    this.engine.osc.frequency.setTargetAtTime(65 + speed * 85, now, 0.08);
    this.engine.sub.frequency.setTargetAtTime(32 + speed * 42, now, 0.08);
    this.engine.filter.frequency.setTargetAtTime(300 + speed * 700, now, 0.1);
  }

  stopEngine() {
    if (!this.engine || !this.ctx) return;
    const { osc, sub, amp } = this.engine;
    const now = this.ctx.currentTime;
    try {
      amp.gain.cancelScheduledValues(now);
      amp.gain.setTargetAtTime(0.0001, now, 0.05);
      osc.stop(now + 0.25);
      sub.stop(now + 0.25);
    } catch {
      void 0;
    }
    this.engine = null;
  }

  startMusic() {
    const ctx = this.ensure();
    if (!ctx || this.musicTimer) return;
    this.musicNext = ctx.currentTime + 0.1;
    this.musicStep = 0;
    this.musicTimer = setInterval(() => this.scheduleMusic(), 60);
  }

  scheduleMusic() {
    if (!this.ctx || !this.musicTimer) return;
    if (this.ctx.state !== 'running') return;
    while (this.musicNext < this.ctx.currentTime + 0.25) {
      this.playMusicStep(this.musicStep, this.musicNext - this.ctx.currentTime);
      this.musicStep += 1;
      this.musicNext += 0.14;
    }
  }

  playMusicStep(step, when) {
    if (this.festive) {
      this.playHolidayStep(step, when);
      return;
    }
    const roots = [48, 43, 45, 41];
    const bar = Math.floor(step / 16) % roots.length;
    const root = roots[bar];
    if (step % 4 === 0) {
      this.tone({ freq: midi(root - 12), type: 'triangle', gain: 0.045, duration: 0.3, when, bus: 'music' });
    }
    if (step % 2 === 0) {
      this.tone({
        freq: midi(root + (step % 8 === 0 ? 7 : 12)),
        type: 'square',
        gain: 0.012,
        duration: 0.08,
        when,
        bus: 'music'
      });
    }
    const melody = [0, 4, 7, 4, 9, 7, 4, 2];
    if (step % 2 === 0) {
      const note = root + 12 + melody[(step / 2) % melody.length];
      this.tone({ freq: midi(note), type: 'triangle', gain: 0.018, duration: 0.13, when, bus: 'music' });
    }
  }

  playHolidayStep(step, when) {
    const bar = Math.floor(step / 16) % 4;
    const roots = [52, 52, 47, 45];
    const root = roots[bar];
    const melody = [76, 76, 76, 0, 76, 76, 76, 0, 76, 79, 72, 74, 76, 0, 0, 0];
    const note = melody[step % 16];
    if (step % 4 === 0) {
      this.tone({ freq: midi(root - 12), type: 'triangle', gain: 0.05, duration: 0.3, when, bus: 'music' });
    }
    if (step % 2 === 0) {
      this.tone({ freq: midi(root + 12), type: 'square', gain: 0.012, duration: 0.08, when, bus: 'music' });
    }
    if (note) {
      this.tone({ freq: midi(note), type: 'triangle', gain: 0.022, duration: 0.16, when, bus: 'music' });
    }
    if (step % 4 === 2) {
      this.tone({ freq: 2200, type: 'sine', gain: 0.014, duration: 0.08, when, bus: 'music' });
    }
  }

  stopMusic() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    this.musicTimer = null;
  }

  suspend() {
    this.stopMusic();
    this.stopEngine();
    if (this.ctx?.state === 'running') void this.ctx.suspend().catch(() => {});
  }

  resume() {
    if (this.ctx?.state === 'suspended') void this.ctx.resume().catch(() => {});
  }
}
