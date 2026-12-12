import { getCarSprite } from './cars.js';

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fillRound(ctx, x, y, w, h, r, color) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

function text(ctx, value, x, y, size, color, weight = '900', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export async function buildShareCard({
  carId,
  custom,
  result,
  carName,
  levelLabel,
  worldName,
  playerName,
  stickerCount,
  newStickerNames,
  medal
}) {
  if (document.fonts?.ready) await document.fonts.ready;
  const W = 900;
  const H = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#07152f');
  sky.addColorStop(0.45, '#12326a');
  sky.addColorStop(1, '#050910');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, 370, 30, W / 2, 370, 520);
  glow.addColorStop(0, 'rgba(110, 190, 255, 0.32)');
  glow.addColorStop(1, 'rgba(110, 190, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(130, 200, 255, 0.08)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.arc(W / 2, 380, 120 + i * 52, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let i = 0; i < 80; i += 1) {
    const x = ((i * 137) % W);
    const y = ((i * 73) % 420);
    ctx.fillStyle = `rgba(255, 255, 255, ${0.15 + (i % 5) * 0.1})`;
    ctx.fillRect(x, y, i % 6 === 0 ? 3 : 1.6, i % 6 === 0 ? 3 : 1.6);
  }

  text(ctx, 'MATH RACER', W / 2, 76, 34, 'rgba(255,255,255,0.62)');
  text(ctx, playerName, W / 2, 142, 58, '#ffffff');
  text(ctx, `${levelLabel} · ${worldName}`, W / 2, 196, 24, 'rgba(190, 225, 255, 0.85)');

  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.beginPath();
  ctx.ellipse(W / 2, 748, 210, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const sprite = getCarSprite(carId, custom);
  const carHeight = 470;
  const carWidth = carHeight / 0.95;
  ctx.save();
  ctx.shadowColor = 'rgba(80, 180, 255, 0.4)';
  ctx.shadowBlur = 50;
  ctx.drawImage(sprite, W / 2 - carWidth / 2, 260, carWidth, carHeight);
  ctx.restore();

  fillRound(ctx, 80, 780, W - 160, 300, 34, 'rgba(7, 17, 39, 0.78)');
  ctx.strokeStyle = 'rgba(130, 200, 255, 0.24)';
  ctx.lineWidth = 2;
  roundRect(ctx, 80, 780, W - 160, 300, 34);
  ctx.stroke();

  text(ctx, String(Math.floor(result.score).toLocaleString('en-AU')), W / 2, 880, 96, '#ffd447');
  text(ctx, 'POINTS', W / 2, 950, 22, 'rgba(255,255,255,0.55)');
  text(ctx, carName, W / 2, 1000, 30, '#ffffff');
  if (medal) text(ctx, medal, W / 2, 1040, 22, '#9be0ff');

  const stats = [
    ['Correct', `${result.correct}`],
    ['Coins', `${result.coins}`],
    ['Top speed', `${result.topSpeed ?? 0}`],
    ['Best combo', `x${result.bestCombo}`]
  ];
  const statWidth = (W - 240) / 4;
  stats.forEach(([label, value], index) => {
    const x = 120 + statWidth * index + statWidth / 2;
    text(ctx, value, x, 1100, 30, '#ffffff');
    text(ctx, label.toUpperCase(), x, 1134, 16, 'rgba(190, 225, 255, 0.68)');
  });

  text(
    ctx,
    newStickerNames.length > 0
      ? `NEW STICKERS · ${newStickerNames.slice(0, 2).join(' · ')}`
      : `STICKERS ${stickerCount} · CAN YOU BEAT THIS?`,
    W / 2,
    1178,
    19,
    '#9be0ff'
  );

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not render share card');
  return blob;
}

export async function shareScoreImage(blob, { text: shareText, fileName = 'math-racer-score.png' }) {
  const file = new File([blob], fileName, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Math Racer', text: shareText });
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
