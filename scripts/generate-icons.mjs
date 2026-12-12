import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const iconsDir = path.join(root, 'public', 'icons');
fs.mkdirSync(iconsDir, { recursive: true });

const CRC_TABLE = new Int32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c;
}

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function encodePng(size, pixels) {
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  const pixelBuffer = Buffer.from(pixels.buffer, pixels.byteOffset, pixels.byteLength);
  for (let y = 0; y < size; y += 1) {
    raw[y * stride] = 0;
    pixelBuffer.copy(raw, y * stride + 1, y * size * 4, (y + 1) * size * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function createPixels(size) {
  return new Uint8ClampedArray(size * size * 4);
}

function blend(pixels, size, x, y, color) {
  if (x < 0 || y < 0 || x >= size || y >= size) return;
  const i = (y * size + x) * 4;
  const alpha = (color[3] ?? 255) / 255;
  const destAlpha = pixels[i + 3] / 255;
  const outAlpha = alpha + destAlpha * (1 - alpha);
  if (outAlpha <= 0) return;
  pixels[i] = (color[0] * alpha + pixels[i] * destAlpha * (1 - alpha)) / outAlpha;
  pixels[i + 1] = (color[1] * alpha + pixels[i + 1] * destAlpha * (1 - alpha)) / outAlpha;
  pixels[i + 2] = (color[2] * alpha + pixels[i + 2] * destAlpha * (1 - alpha)) / outAlpha;
  pixels[i + 3] = outAlpha * 255;
}

function insideRounded(px, py, x, y, w, h, r) {
  if (px < x || py < y || px > x + w || py > y + h) return false;
  const cx = Math.min(Math.max(px, x + r), x + w - r);
  const cy = Math.min(Math.max(py, y + r), y + h - r);
  return (px - cx) ** 2 + (py - cy) ** 2 <= r * r;
}

function roundedRect(pixels, size, x, y, w, h, r, color) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const right = Math.ceil(x + w);
  const bottom = Math.ceil(y + h);
  for (let py = top; py <= bottom; py += 1) {
    for (let px = left; px <= right; px += 1) {
      if (insideRounded(px + 0.5, py + 0.5, x, y, w, h, r)) blend(pixels, size, px, py, color);
    }
  }
}

function circle(pixels, size, cx, cy, radius, color) {
  const left = Math.floor(cx - radius);
  const right = Math.ceil(cx + radius);
  const top = Math.floor(cy - radius);
  const bottom = Math.ceil(cy + radius);
  for (let py = top; py <= bottom; py += 1) {
    for (let px = left; px <= right; px += 1) {
      if ((px + 0.5 - cx) ** 2 + (py + 0.5 - cy) ** 2 <= radius * radius) blend(pixels, size, px, py, color);
    }
  }
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSquared = dx * dx + dy * dy;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lengthSquared));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function drawIcon(size, contentScale) {
  const pixels = createPixels(size);
  const sx = (value) => (0.5 + (value - 0.5) * contentScale) * size;
  const sw = (value) => value * contentScale * size;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const t = y / size;
      let r = Math.round(7 + (4 - 7) * t);
      let g = Math.round(16 + (9 - 16) * t);
      let b = Math.round(35 + (18 - 35) * t);
      const dx = (x - size * 0.5) / size;
      const dy = (y - size * 0.24) / size;
      const glow = Math.max(0, 1 - Math.hypot(dx, dy) * 2.4) ** 2;
      r += Math.round(30 * glow);
      g += Math.round(78 * glow);
      b += Math.round(110 * glow);
      const i = (y * size + x) * 4;
      pixels[i] = Math.min(255, r);
      pixels[i + 1] = Math.min(255, g);
      pixels[i + 2] = Math.min(255, b);
      pixels[i + 3] = 255;
    }
  }

  const cx = size * 0.5;
  const ringRadius = sw(0.33);
  const ringY = sx(0.64);
  for (let y = Math.floor(ringY - ringRadius - 2); y <= ringY + ringRadius + 2; y += 1) {
    for (let x = Math.floor(cx - ringRadius - 2); x <= cx + ringRadius + 2; x += 1) {
      const d = Math.abs(Math.hypot(x - cx, y - ringY) - ringRadius);
      if (d < Math.max(1, size * 0.0035)) blend(pixels, size, x, y, [94, 234, 212, 42]);
    }
  }

  const roadTop = sx(0.35);
  const roadBottom = size * 1.06;
  const centerX = cx;
  for (let y = Math.floor(roadTop); y < roadBottom; y += 1) {
    const t = Math.min(1, (y - roadTop) / (size - roadTop));
    const half = sw(0.1 + (0.39 - 0.1) * t);
    for (let x = Math.floor(centerX - half); x <= Math.ceil(centerX + half); x += 1) {
      if (x < 0 || x >= size) continue;
      const offset = Math.abs(x + 0.5 - centerX);
      if (offset <= half) blend(pixels, size, x, y, [11, 21, 37, 255]);
      if (Math.abs(offset - half) < size * 0.006)
        blend(pixels, size, x, y, [94, 234, 212, 210]);
      else if (Math.abs(offset - half * 0.92) < size * 0.003)
        blend(pixels, size, x, y, [125, 211, 252, 55]);
    }
  }

  for (let i = 0; i < 4; i += 1) {
    const t = 0.48 + i * 0.14;
    const y = sx(t);
    const w = sw(0.01 + i * 0.006);
    const h = sw(0.055 + i * 0.02);
    roundedRect(pixels, size, centerX - w / 2, y, w, h, w / 2, [125, 211, 252, 110]);
  }

  const badgeX = cx;
  const badgeY = sx(0.15);
  const badgeR = sw(0.075);
  for (let y = Math.floor(badgeY - badgeR); y <= badgeY + badgeR; y += 1) {
    for (let x = Math.floor(badgeX - badgeR); x <= badgeX + badgeR; x += 1) {
      const d = Math.abs(Math.hypot(x - badgeX, y - badgeY) - badgeR);
      if (d < Math.max(1, size * 0.004)) blend(pixels, size, x, y, [125, 211, 252, 190]);
    }
  }
  const inset = badgeR * 0.42;
  for (let y = Math.floor(badgeY - badgeR); y <= badgeY + badgeR; y += 1) {
    for (let x = Math.floor(badgeX - badgeR); x <= badgeX + badgeR; x += 1) {
      const d1 = distanceToSegment(x, y, badgeX - inset, badgeY - inset, badgeX + inset, badgeY + inset);
      const d2 = distanceToSegment(x, y, badgeX + inset, badgeY - inset, badgeX - inset, badgeY + inset);
      if (d1 < Math.max(1, size * 0.006) || d2 < Math.max(1, size * 0.006))
        blend(pixels, size, x, y, [255, 255, 255, 235]);
    }
  }

  const carW = sw(0.31);
  const carH = sw(0.2);
  const carX = cx - carW / 2;
  const carY = sx(0.7);
  const shadow = carH * 0.18;
  blend(
    pixels,
    size,
    Math.round(cx),
    Math.round(carY + carH + shadow),
    [0, 0, 0, 0]
  );
  for (let y = Math.floor(carY + carH); y < carY + carH + shadow * 2; y += 1) {
    for (let x = Math.floor(carX - carW * 0.08); x < carX + carW * 1.08; x += 1) {
      const t = (y - (carY + carH)) / (shadow * 2);
      if (Math.abs(x - cx) < carW * (0.54 - 0.3 * t))
        blend(pixels, size, x, y, [4, 8, 16, Math.round(70 * (1 - t))]);
    }
  }

  roundedRect(pixels, size, carX - sw(0.035), carY + carH * 0.02, carW + sw(0.07), carH * 0.96, sw(0.045), [5, 8, 13, 235]);
  for (const side of [-1, 1]) {
    roundedRect(
      pixels,
      size,
      side < 0 ? carX - sw(0.055) : carX + carW + sw(0.005),
      carY + carH * 0.18,
      sw(0.052),
      carH * 0.36,
      sw(0.018),
      [6, 8, 12, 255]
    );
    roundedRect(
      pixels,
      size,
      side < 0 ? carX - sw(0.055) : carX + carW + sw(0.005),
      carY + carH * 0.62,
      sw(0.052),
      carH * 0.34,
      sw(0.018),
      [6, 8, 12, 255]
    );
  }
  roundedRect(pixels, size, carX, carY, carW, carH, sw(0.05), [173, 188, 207, 255]);
  roundedRect(pixels, size, carX + carW * 0.06, carY + carH * 0.06, carW * 0.88, carH * 0.22, sw(0.03), [215, 226, 238, 255]);
  roundedRect(pixels, size, carX + carW * 0.18, carY + carH * 0.28, carW * 0.64, carH * 0.3, sw(0.025), [10, 20, 34, 255]);
  roundedRect(pixels, size, carX + carW * 0.06, carY + carH * 0.68, carW * 0.88, sw(0.032), sw(0.016), [255, 90, 78, 255]);
  roundedRect(pixels, size, carX + carW * 0.2, carY + carH * 0.84, carW * 0.6, carH * 0.08, sw(0.02), [12, 16, 23, 255]);

  return encodePng(size, pixels);
}

const targets = [
  [192, 1, 'icon-192.png'],
  [512, 1, 'icon-512.png'],
  [512, 0.82, 'icon-maskable-512.png'],
  [180, 1, 'apple-touch-icon.png']
];

for (const [size, scale, name] of targets) {
  fs.writeFileSync(path.join(iconsDir, name), drawIcon(size, scale));
}

process.stdout.write(`icons written to ${iconsDir}\n`);
