const MAX_WHEEL = 138;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function drawSteeringWheel(canvas, accent = '#22c9a5') {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const c = size / 2;
  const r = size * 0.445;
  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.shadowColor = 'rgba(4, 10, 22, 0.5)';
  ctx.shadowBlur = size * 0.05;
  ctx.shadowOffsetY = size * 0.022;
  const rim = ctx.createRadialGradient(c - r * 0.25, c - r * 0.3, r * 0.35, c, c, r * 1.08);
  rim.addColorStop(0, '#59616f');
  rim.addColorStop(0.45, '#2b313c');
  rim.addColorStop(0.8, '#151922');
  rim.addColorStop(1, '#07090d');
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(c, c, r * 0.67, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = size * 0.012;
  ctx.beginPath();
  ctx.arc(c, c, r * 0.93, Math.PI * 1.08, Math.PI * 1.62);
  ctx.stroke();

  ctx.setLineDash([size * 0.012, size * 0.02]);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = Math.max(1.5, size * 0.007);
  ctx.beginPath();
  ctx.arc(c, c, r * 0.79, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = accent;
  ctx.lineWidth = size * 0.035;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(c, c, r * 0.985, -Math.PI * 0.57, -Math.PI * 0.43);
  ctx.stroke();
  ctx.restore();

  const spokeGradient = ctx.createLinearGradient(c - r, c, c + r, c);
  spokeGradient.addColorStop(0, '#1a1f28');
  spokeGradient.addColorStop(0.5, '#454e5c');
  spokeGradient.addColorStop(1, '#1a1f28');

  for (const angle of [0, Math.PI, Math.PI / 2]) {
    const x1 = c + Math.cos(angle) * r * 0.16;
    const y1 = c + Math.sin(angle) * r * 0.16;
    const x2 = c + Math.cos(angle) * r * 0.82;
    const y2 = c + Math.sin(angle) * r * 0.82;
    ctx.strokeStyle = spokeGradient;
    ctx.lineWidth = r * 0.17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = r * 0.025;
    ctx.beginPath();
    ctx.moveTo(x1, y1 - r * 0.05);
    ctx.lineTo(x2 - r * 0.04, y2 - r * 0.05);
    ctx.stroke();
  }

  for (const angle of [Math.PI * 0.82, Math.PI * 0.18]) {
    const x = c + Math.cos(angle) * r * 0.72;
    const y = c + Math.sin(angle) * r * 0.72;
    ctx.fillStyle = 'rgba(10, 13, 18, 0.55)';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.09, r * 0.14, angle + Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  const hub = ctx.createRadialGradient(c - r * 0.08, c - r * 0.1, r * 0.02, c, c, r * 0.26);
  hub.addColorStop(0, '#5a6270');
  hub.addColorStop(0.55, '#1c212a');
  hub.addColorStop(1, '#0a0d12');
  ctx.beginPath();
  ctx.arc(c, c, r * 0.26, 0, Math.PI * 2);
  ctx.fillStyle = hub;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = Math.max(1.5, size * 0.008);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(c, c, r * 0.11, 0, Math.PI * 2);
  ctx.strokeStyle = accent;
  ctx.lineWidth = size * 0.018;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(c, c, r * 0.045, 0, Math.PI * 2);
  ctx.fill();
}

export class DriveControls {
  constructor({ wheelCanvas, goButton, slowButton }) {
    this.canvas = wheelCanvas;
    this.goButton = goButton;
    this.slowButton = slowButton;
    this.rotation = 0;
    this.dragging = false;
    this.pointerId = null;
    this.lastAngle = 0;
    this.keyLeft = false;
    this.keyRight = false;
    this.keyUp = false;
    this.keyDown = false;
    this.goPressed = false;
    this.slowPressed = false;
    this.enabled = false;
    this.accent = '#22c9a5';

    this.onWheelDown = this.onWheelDown.bind(this);
    this.onWheelMove = this.onWheelMove.bind(this);
    this.onWheelUp = this.onWheelUp.bind(this);
    this.onGoDown = this.onGoDown.bind(this);
    this.onGoUp = this.onGoUp.bind(this);
    this.onSlowDown = this.onSlowDown.bind(this);
    this.onSlowUp = this.onSlowUp.bind(this);

    this.canvas.addEventListener('pointerdown', this.onWheelDown);
    this.canvas.addEventListener('pointermove', this.onWheelMove);
    this.canvas.addEventListener('pointerup', this.onWheelUp);
    this.canvas.addEventListener('pointercancel', this.onWheelUp);
    this.goButton.addEventListener('pointerdown', this.onGoDown);
    this.goButton.addEventListener('pointerup', this.onGoUp);
    this.goButton.addEventListener('pointercancel', this.onGoUp);
    this.slowButton.addEventListener('pointerdown', this.onSlowDown);
    this.slowButton.addEventListener('pointerup', this.onSlowUp);
    this.slowButton.addEventListener('pointercancel', this.onSlowUp);
    window.addEventListener('blur', () => this.releaseAll());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.releaseAll();
    });

    drawSteeringWheel(this.canvas, this.accent);
    this.applyRotation();
  }

  setAccent(accent) {
    if (!accent || accent === this.accent) return;
    this.accent = accent;
    drawSteeringWheel(this.canvas, accent);
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) this.releaseAll();
  }

  reset() {
    this.rotation = 0;
    this.dragging = false;
    this.pointerId = null;
    this.keyLeft = false;
    this.keyRight = false;
    this.keyUp = false;
    this.keyDown = false;
    this.goPressed = false;
    this.slowPressed = false;
    this.setPressed(this.goButton, false);
    this.setPressed(this.slowButton, false);
    this.applyRotation();
  }

  releaseAll() {
    this.reset();
  }

  setKey(key, pressed) {
    if (key === 'left') this.keyLeft = pressed;
    else if (key === 'right') this.keyRight = pressed;
    else if (key === 'up') this.keyUp = pressed;
    else if (key === 'down') this.keyDown = pressed;
  }

  setPressed(button, pressed) {
    button.classList.toggle('is-pressed', pressed);
    button.setAttribute('aria-pressed', String(pressed));
  }

  onWheelDown(event) {
    if (!this.enabled) return;
    event.preventDefault();
    const rect = this.canvas.getBoundingClientRect();
    this.lastAngle = Math.atan2(
      event.clientY - (rect.top + rect.height / 2),
      event.clientX - (rect.left + rect.width / 2)
    );
    this.dragging = true;
    this.pointerId = event.pointerId;
    this.canvas.classList.add('is-dragging');
    try {
      this.canvas.setPointerCapture(event.pointerId);
    } catch {
      void 0;
    }
  }

  onWheelMove(event) {
    if (!this.dragging || event.pointerId !== this.pointerId) return;
    const rect = this.canvas.getBoundingClientRect();
    const angle = Math.atan2(
      event.clientY - (rect.top + rect.height / 2),
      event.clientX - (rect.left + rect.width / 2)
    );
    let delta = ((angle - this.lastAngle) * 180) / Math.PI;
    delta = ((delta + 540) % 360) - 180;
    this.lastAngle = angle;
    this.rotation = clamp(this.rotation + delta, -MAX_WHEEL, MAX_WHEEL);
    this.applyRotation();
  }

  onWheelUp(event) {
    if (event.pointerId !== this.pointerId) return;
    this.dragging = false;
    this.pointerId = null;
    this.canvas.classList.remove('is-dragging');
  }

  onGoDown(event) {
    if (!this.enabled) return;
    event.preventDefault();
    this.goPressed = true;
    this.setPressed(this.goButton, true);
    try {
      this.goButton.setPointerCapture(event.pointerId);
    } catch {
      void 0;
    }
  }

  onGoUp() {
    this.goPressed = false;
    this.setPressed(this.goButton, false);
  }

  onSlowDown(event) {
    if (!this.enabled) return;
    event.preventDefault();
    this.slowPressed = true;
    this.setPressed(this.slowButton, true);
    try {
      this.slowButton.setPointerCapture(event.pointerId);
    } catch {
      void 0;
    }
  }

  onSlowUp() {
    this.slowPressed = false;
    this.setPressed(this.slowButton, false);
  }

  applyRotation() {
    this.canvas.style.transform = `rotate(${this.rotation.toFixed(2)}deg)`;
  }

  update(dt) {
    if (!this.enabled || this.dragging) return;
    const keyboardSteer = (this.keyRight ? 1 : 0) - (this.keyLeft ? 1 : 0);
    const target = keyboardSteer * MAX_WHEEL * 0.92;
    const diff = target - this.rotation;
    if (Math.abs(diff) < 0.2) {
      this.rotation = target;
    } else {
      this.rotation += clamp(diff, -560 * dt, 560 * dt);
    }
    this.applyRotation();
  }

  getInput() {
    const keyboardSteer = (this.keyRight ? 1 : 0) - (this.keyLeft ? 1 : 0);
    const steer = this.dragging
      ? this.rotation / MAX_WHEEL
      : keyboardSteer !== 0
        ? keyboardSteer
        : this.rotation / MAX_WHEEL;
    const go = this.goPressed || this.keyUp;
    const slow = this.slowPressed || this.keyDown;
    return {
      steer: clamp(steer, -1, 1),
      throttle: (go ? 1 : 0) - (slow ? 1 : 0)
    };
  }
}
