export function runConfetti(canvas, { reduced = false } = {}) {
  if (reduced) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth;
  const H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#ff5f57', '#ffd447', '#22c9a5', '#7c5cff', '#8fe0ff', '#ffffff'];
  const pieces = [];
  for (let i = 0; i < 120; i += 1) {
    pieces.push({
      x: Math.random() * W,
      y: -20 - Math.random() * H * 0.5,
      vx: (Math.random() - 0.5) * 100,
      vy: 140 + Math.random() * 220,
      size: 5 + Math.random() * 7,
      color: colors[i % colors.length],
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 10
    });
  }

  let last = performance.now();
  let running = true;

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, W, H);
    let alive = false;
    for (const piece of pieces) {
      piece.vy += 120 * dt;
      piece.x += piece.vx * dt;
      piece.y += piece.vy * dt;
      piece.rot += piece.vr * dt;
      if (piece.y < H + 40) alive = true;
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rot);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size * 0.55);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(frame);
    else {
      running = false;
      ctx.clearRect(0, 0, W, H);
    }
  }

  requestAnimationFrame(frame);
}
