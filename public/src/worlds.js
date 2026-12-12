export const WORLDS = [
  {
    id: 'christmas',
    name: 'Christmas Village',
    blurb: 'Snow, lights and candy canes',
    night: true,
    stars: true,
    celestial: 'moon',
    sky: ['#061326', '#0e2a52', '#2b5587', '#f0c6b3'],
    ground: ['#f4fbff', '#d7e8f5', '#b3cfe3'],
    haze: 'rgba(225, 240, 255, 0.5)',
    backdrop: 'village',
    backdropColors: {
      far: 'rgba(140, 172, 204, 0.55)',
      near: 'rgba(214, 232, 246, 0.8)',
      house: '#2c3554',
      window: '#ffd27a',
      tree: '#1f4d3a'
    },
    road: {
      style: 'snow',
      gradient: ['#8b95a5', '#5c6675', '#303744'],
      rumble: ['#ff5f57', '#fff3e0'],
      lane: '#fffaf0',
      edge: '#fff3e0',
      shoulder: '#f4fbff'
    },
    props: ['pine-decor', 'snowman', 'gifts', 'billboard', 'candycane'],
    weather: 'snow'
  },
  {
    id: 'aussie',
    name: 'Aussie Coast',
    blurb: 'Beach skies and palm trees',
    night: false,
    stars: false,
    celestial: 'sun',
    sky: ['#1f7ad4', '#53b3f7', '#a5e3ff', '#ffe9c6'],
    ground: ['#f5e6ad', '#a6e587', '#5cb54f'],
    haze: 'rgba(255, 240, 210, 0.32)',
    backdrop: 'ocean',
    backdropColors: {
      sea: '#2f9bd4',
      seaDeep: '#1c6fa8',
      island: 'rgba(70, 120, 90, 0.55)',
      glint: 'rgba(255, 245, 200, 0.8)'
    },
    road: {
      style: 'asphalt',
      gradient: ['#737b8c', '#565d6d', '#2b303b'],
      rumble: ['#ff8a3d', '#fff3e0'],
      lane: '#faf7ee',
      edge: '#fff3e0',
      shoulder: '#f5e6ad'
    },
    props: ['palm', 'palm', 'bush', 'billboard', 'rock'],
    weather: null
  },
  {
    id: 'tokyo',
    name: 'Tokyo Neon',
    blurb: 'Night rain and neon signs',
    night: true,
    stars: true,
    celestial: 'moon',
    sky: ['#050716', '#11183a', '#2c2a5e', '#ff6c9c'],
    ground: ['#252c3f', '#1a2030', '#0d1119'],
    haze: 'rgba(130, 170, 255, 0.26)',
    backdrop: 'city',
    backdropColors: {
      far: 'rgba(30, 36, 62, 0.9)',
      near: 'rgba(16, 22, 40, 0.95)',
      window: '#ffd36e',
      neonA: '#ff4fa3',
      neonB: '#22d3ee'
    },
    road: {
      style: 'wet',
      gradient: ['#5d6474', '#363b48', '#141822'],
      rumble: ['#ff4fa3', '#22d3ee'],
      lane: '#f6f7ff',
      edge: '#22d3ee',
      shoulder: '#1a2030'
    },
    props: ['lamp', 'neon', 'lamp', 'billboard'],
    weather: 'rain'
  },
  {
    id: 'alpine',
    name: 'Alpine Pass',
    blurb: 'Snowy peaks and pine forests',
    night: false,
    stars: false,
    celestial: 'sun',
    sky: ['#1a5fb4', '#4d9fe0', '#a8d8f0', '#f2f8ff'],
    ground: ['#f7fbff', '#dcebf4', '#b5d2e0'],
    haze: 'rgba(235, 248, 255, 0.42)',
    backdrop: 'mountains',
    backdropColors: {
      far: 'rgba(138, 168, 200, 0.6)',
      near: 'rgba(104, 140, 176, 0.75)',
      snow: '#ffffff',
      tree: '#2c6b4f'
    },
    road: {
      style: 'asphalt',
      gradient: ['#707a8b', '#505866', '#2a303b'],
      rumble: ['#ff6b57', '#fff3e0'],
      lane: '#fdfaf2',
      edge: '#fff3e0',
      shoulder: '#f7fbff'
    },
    props: ['pine', 'pine', 'rock', 'billboard'],
    weather: 'snow'
  },
  {
    id: 'desert',
    name: 'Desert Dunes',
    blurb: 'Mesas, cacti and warm dust',
    night: false,
    stars: false,
    celestial: 'sun',
    sky: ['#f59a3c', '#ffbd6b', '#ffe3b0', '#fff3d6'],
    ground: ['#f3d79a', '#e7bd75', '#c99046'],
    haze: 'rgba(255, 220, 160, 0.34)',
    backdrop: 'mesas',
    backdropColors: {
      far: 'rgba(196, 118, 78, 0.55)',
      near: 'rgba(164, 92, 58, 0.72)',
      cap: '#d98b5b'
    },
    road: {
      style: 'sand',
      gradient: ['#b29774', '#91795a', '#5f4a34'],
      rumble: ['#d97706', '#fff3d6'],
      lane: '#fff3d6',
      edge: '#fff3d6',
      shoulder: '#f3d79a'
    },
    props: ['cactus', 'cactus', 'rock', 'billboard'],
    weather: 'dust'
  },
  {
    id: 'tuscany',
    name: 'Tuscan Hills',
    blurb: 'Sunset vineyards and cobblestones',
    night: false,
    stars: false,
    celestial: 'sun',
    sky: ['#ff9a6b', '#ffc28a', '#ffe6c7', '#f7edcf'],
    ground: ['#c6d98a', '#93b75e', '#5f7f3e'],
    haze: 'rgba(255, 230, 190, 0.32)',
    backdrop: 'hills',
    backdropColors: {
      far: 'rgba(146, 174, 96, 0.6)',
      near: 'rgba(106, 138, 66, 0.8)',
      cypress: '#33502f',
      wall: '#c6a67a'
    },
    road: {
      style: 'cobble',
      gradient: ['#b0a193', '#877a6b', '#5a4f43'],
      rumble: ['#b08d57', '#f1e3c8'],
      lane: '#f6ecd9',
      edge: '#f1e3c8',
      shoulder: '#c6d98a'
    },
    props: ['cypress', 'vine', 'cypress', 'billboard'],
    weather: null
  }
];

export const WORLD_IDS = WORLDS.map((world) => world.id);

export function getWorld(id) {
  return WORLDS.find((world) => world.id === id) ?? WORLDS[0];
}

function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function previewProp(ctx, type, x, y, scale, colors) {
  if (type === 'pine' || type === 'pine-decor') {
    ctx.fillStyle = '#3a2a1c';
    ctx.fillRect(x - scale * 1.4, y - scale * 5, scale * 2.8, scale * 5);
    ctx.fillStyle = colors.tree ?? '#2c6b4f';
    for (let layer = 0; layer < 3; layer += 1) {
      ctx.beginPath();
      ctx.moveTo(x, y - scale * (10 + layer * 3));
      ctx.lineTo(x + scale * (4.5 - layer), y - scale * (5 + layer * 3));
      ctx.lineTo(x - scale * (4.5 - layer), y - scale * (5 + layer * 3));
      ctx.closePath();
      ctx.fill();
    }
    if (type === 'pine-decor') {
      for (let i = 0; i < 4; i += 1) {
        ctx.fillStyle = ['#ff5f57', '#ffd447', '#6ee7ff'][i % 3];
        ctx.beginPath();
        ctx.arc(x + (i - 1.5) * scale * 1.8, y - scale * (6 + (i % 3) * 2.5), scale * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return;
  }
  if (type === 'palm') {
    ctx.strokeStyle = '#7a5c3a';
    ctx.lineWidth = scale * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + scale * 2, y - scale * 7, x + scale, y - scale * 12);
    ctx.stroke();
    ctx.fillStyle = '#3f9c5a';
    for (let i = 0; i < 5; i += 1) {
      const angle = -Math.PI * 0.9 + i * 0.45;
      ctx.beginPath();
      ctx.ellipse(
        x + scale + Math.cos(angle) * scale * 4,
        y - scale * 12 + Math.sin(angle) * scale * 2.2,
        scale * 4,
        scale * 1.2,
        angle,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    return;
  }
  if (type === 'cactus') {
    ctx.fillStyle = '#3f8b56';
    ctx.fillRect(x - scale, y - scale * 10, scale * 2, scale * 10);
    ctx.fillRect(x - scale * 4, y - scale * 7, scale * 3, scale * 2);
    ctx.fillRect(x - scale * 4, y - scale * 7, scale * 2, scale * 5);
    ctx.fillRect(x + scale, y - scale * 5, scale * 3, scale * 2);
    return;
  }
  if (type === 'cypress') {
    ctx.fillStyle = colors.cypress ?? '#33502f';
    ctx.beginPath();
    ctx.ellipse(x, y - scale * 8, scale * 2.2, scale * 8, 0, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (type === 'snowman') {
    ctx.fillStyle = '#f8fcff';
    ctx.beginPath();
    ctx.arc(x, y - scale * 3, scale * 2.6, 0, Math.PI * 2);
    ctx.arc(x, y - scale * 7, scale * 2, 0, Math.PI * 2);
    ctx.arc(x, y - scale * 10, scale * 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff8a3d';
    ctx.beginPath();
    ctx.moveTo(x, y - scale * 10);
    ctx.lineTo(x + scale * 2.5, y - scale * 9.4);
    ctx.lineTo(x, y - scale * 9);
    ctx.closePath();
    ctx.fill();
    return;
  }
  if (type === 'gifts') {
    ctx.fillStyle = '#ff5f57';
    ctx.fillRect(x - scale * 3, y - scale * 5, scale * 6, scale * 5);
    ctx.fillStyle = '#ffd447';
    ctx.fillRect(x - scale * 0.7, y - scale * 5, scale * 1.4, scale * 5);
    ctx.fillRect(x - scale * 3, y - scale * 3.4, scale * 6, scale * 1);
    return;
  }
  if (type === 'candycane') {
    line(ctx, x, y, x, y - scale * 8, '#ff5f57', scale * 1.8);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = scale * 0.5;
    for (let i = 0; i < 3; i += 1) line(ctx, x, y - i * scale * 2.2, x, y - scale * (1.2 + i * 2.2), '#ffffff', scale * 0.5);
    return;
  }
  if (type === 'lamp' || type === 'neon') {
    line(ctx, x, y, x, y - scale * 11, '#77839a', scale * 1.2);
    ctx.fillStyle = type === 'neon' ? colors.neonA ?? '#ff4fa3' : '#ffe9a8';
    ctx.fillRect(x - scale * 0.8, y - scale * 12.5, scale * 3.2, scale * 1.8);
    return;
  }
  ctx.fillStyle = '#9aa3b0';
  ctx.beginPath();
  ctx.ellipse(x, y - scale * 1.6, scale * 3.2, scale * 1.8, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawWorldPreview(canvas, id) {
  const world = getWorld(id);
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const horizon = h * 0.46;
  ctx.clearRect(0, 0, w, h);

  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 8);
  sky.addColorStop(0, world.sky[0]);
  sky.addColorStop(0.45, world.sky[1]);
  sky.addColorStop(0.78, world.sky[2]);
  sky.addColorStop(1, world.sky[3]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon + 10);

  if (world.stars) {
    for (let i = 0; i < 26; i += 1) {
      const x = (i * 97) % w;
      const y = (i * 53) % (horizon * 0.65);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + (i % 4) * 0.16})`;
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  const celestialX = w * 0.8;
  const celestialY = h * 0.16;
  const glow = ctx.createRadialGradient(celestialX, celestialY, 2, celestialX, celestialY, 34);
  glow.addColorStop(0, world.celestial === 'moon' ? 'rgba(255, 248, 220, 0.9)' : 'rgba(255, 235, 160, 0.9)');
  glow.addColorStop(1, 'rgba(255, 235, 160, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(celestialX - 40, celestialY - 40, 80, 80);
  ctx.fillStyle = world.celestial === 'moon' ? '#fff8e0' : '#ffe066';
  ctx.beginPath();
  ctx.arc(celestialX, celestialY, 13, 0, Math.PI * 2);
  ctx.fill();
  if (world.celestial === 'moon') {
    ctx.fillStyle = 'rgba(200, 210, 230, 0.5)';
    ctx.beginPath();
    ctx.arc(celestialX + 4, celestialY - 3, 4, 0, Math.PI * 2);
    ctx.arc(celestialX - 4, celestialY + 4, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  const c = world.backdropColors;
  if (world.backdrop === 'ocean') {
    ctx.fillStyle = c.sea;
    ctx.fillRect(0, horizon - 8, w, 16);
    ctx.fillStyle = c.seaDeep;
    ctx.fillRect(0, horizon + 4, w, 10);
    ctx.fillStyle = c.island;
    ctx.beginPath();
    ctx.ellipse(w * 0.2, horizon - 7, 26, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.82, horizon - 9, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (world.backdrop === 'city') {
    for (let i = 0; i < 9; i += 1) {
      const bw = w * (0.06 + ((i * 7) % 5) * 0.014);
      const bh = horizon * (0.25 + ((i * 11) % 7) * 0.06);
      const x = (i / 9) * w;
      ctx.fillStyle = i % 2 === 0 ? c.far : c.near;
      ctx.fillRect(x, horizon - bh, bw, bh);
      ctx.fillStyle = c.window;
      for (let wy = horizon - bh + 6; wy < horizon - 5; wy += 9) {
        for (let wx = x + 4; wx < x + bw - 3; wx += 8) {
          if ((wx + wy) % 3 === 0) ctx.fillRect(wx, wy, 2.5, 2.5);
        }
      }
    }
    ctx.fillStyle = c.neonA;
    ctx.fillRect(w * 0.64, horizon - 26, 24, 5);
    ctx.fillStyle = c.neonB;
    ctx.fillRect(w * 0.1, horizon - 18, 18, 4);
  } else if (world.backdrop === 'mesas') {
    ctx.fillStyle = c.far;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    for (let i = 0; i <= 6; i += 1) {
      const x = (i / 6) * w;
      const top = horizon - 10 - ((i * 13) % 4) * 7;
      ctx.lineTo(x, top);
      ctx.lineTo(x + 12, top);
      ctx.lineTo(x + 12, horizon);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.near;
    ctx.fillRect(w * 0.7, horizon - 20, 34, 20);
  } else if (world.backdrop === 'hills') {
    ctx.fillStyle = c.far;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.quadraticCurveTo(w * 0.25, horizon - 22, w * 0.5, horizon - 6);
    ctx.quadraticCurveTo(w * 0.75, horizon - 26, w, horizon - 4);
    ctx.lineTo(w, horizon);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.cypress;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.ellipse(w * (0.14 + i * 0.17), horizon - 12 - (i % 2) * 4, 3.2, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (world.backdrop === 'village') {
    ctx.fillStyle = c.near;
    ctx.beginPath();
    ctx.ellipse(w * 0.35, horizon + 2, w * 0.4, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.8, horizon + 4, w * 0.3, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [hx, hw] of [
      [w * 0.18, 22],
      [w * 0.5, 30],
      [w * 0.82, 20]
    ]) {
      ctx.fillStyle = c.house;
      ctx.fillRect(hx - hw / 2, horizon - 18, hw, 18);
      ctx.beginPath();
      ctx.moveTo(hx - hw / 2 - 4, horizon - 18);
      ctx.lineTo(hx, horizon - 30);
      ctx.lineTo(hx + hw / 2 + 4, horizon - 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.window;
      ctx.fillRect(hx - 4, horizon - 12, 8, 7);
    }
    previewProp(ctx, 'pine-decor', w * 0.08, horizon + 4, 1.4, c);
    previewProp(ctx, 'pine-decor', w * 0.94, horizon + 4, 1.5, c);
  } else {
    ctx.fillStyle = c.far;
    ctx.beginPath();
    ctx.moveTo(-20, horizon);
    ctx.lineTo(w * 0.18, horizon - 42);
    ctx.lineTo(w * 0.36, horizon - 14);
    ctx.lineTo(w * 0.55, horizon - 48);
    ctx.lineTo(w * 0.74, horizon - 20);
    ctx.lineTo(w, horizon - 34);
    ctx.lineTo(w + 20, horizon);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.snow;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, horizon - 42);
    ctx.lineTo(w * 0.23, horizon - 30);
    ctx.lineTo(w * 0.13, horizon - 30);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w * 0.55, horizon - 48);
    ctx.lineTo(w * 0.61, horizon - 33);
    ctx.lineTo(w * 0.49, horizon - 33);
    ctx.closePath();
    ctx.fill();
  }

  const ground = ctx.createLinearGradient(0, horizon, 0, h);
  ground.addColorStop(0, world.ground[0]);
  ground.addColorStop(0.5, world.ground[1]);
  ground.addColorStop(1, world.ground[2]);
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, w, h - horizon);

  const roadTopHalf = w * 0.13;
  const roadBottomHalf = w * 0.32;
  ctx.beginPath();
  ctx.moveTo(w / 2 - roadTopHalf, horizon);
  ctx.lineTo(w / 2 + roadTopHalf, horizon);
  ctx.lineTo(w / 2 + roadBottomHalf, h);
  ctx.lineTo(w / 2 - roadBottomHalf, h);
  ctx.closePath();
  const road = ctx.createLinearGradient(0, horizon, 0, h);
  road.addColorStop(0, world.road.gradient[0]);
  road.addColorStop(0.55, world.road.gradient[1]);
  road.addColorStop(1, world.road.gradient[2]);
  ctx.fillStyle = road;
  ctx.fill();

  for (const side of [-1, 1]) {
    ctx.strokeStyle = world.road.rumble[0];
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w / 2 + side * roadTopHalf * 0.94, horizon);
    ctx.lineTo(w / 2 + side * roadBottomHalf * 0.94, h);
    ctx.stroke();
  }
  ctx.strokeStyle = world.road.lane;
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const t = i / 5;
    const y = horizon + (h - horizon) * t;
    const half = roadTopHalf + (roadBottomHalf - roadTopHalf) * t;
    ctx.beginPath();
    ctx.moveTo(w / 2, y);
    ctx.lineTo(w / 2, y + (h - horizon) * 0.055);
    ctx.stroke();
    ctx.strokeStyle = world.road.lane;
    void half;
  }

  const props = world.props;
  previewProp(ctx, props[0], w * 0.1, horizon + 26, 1.6, c);
  previewProp(ctx, props[1 % props.length], w * 0.9, horizon + 30, 1.7, c);

  if (world.weather === 'snow') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    for (let i = 0; i < 40; i += 1) {
      const x = (i * 83 + 17) % w;
      const y = (i * 47 + 11) % h;
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + (i % 3) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (world.weather === 'rain') {
    ctx.strokeStyle = 'rgba(190, 220, 255, 0.4)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 24; i += 1) {
      const x = (i * 59 + 9) % w;
      const y = (i * 37 + 5) % h;
      line(ctx, x, y, x - 3, y + 10, 'rgba(190, 220, 255, 0.35)', 1);
    }
  } else if (world.weather === 'dust') {
    ctx.fillStyle = 'rgba(255, 226, 170, 0.4)';
    for (let i = 0; i < 26; i += 1) {
      const x = (i * 71 + 13) % w;
      const y = (i * 41 + 7) % h;
      ctx.fillRect(x, y, 2, 1);
    }
  }
}
