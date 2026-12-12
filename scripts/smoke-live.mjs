const base = (process.env.BASE_URL ?? process.argv[2] ?? '').replace(/\/$/, '');

if (!base) {
  process.stderr.write('usage: BASE_URL=https://... node scripts/smoke-live.mjs\n');
  process.exit(1);
}

const checks = [
  ['/api/health', 200],
  ['/', 200],
  ['/manifest.webmanifest', 200],
  ['/src/main.js', 200],
  ['/styles.css', 200],
  ['/api/leaderboard?period=weekly&limit=5', 200]
];

let failed = false;
for (const [route, expected] of checks) {
  const response = await fetch(`${base}${route}`);
  const ok = response.status === expected;
  if (!ok) failed = true;
  process.stdout.write(`${ok ? 'ok' : 'fail'} ${response.status} ${route}\n`);
  if (route === '/api/health' && ok) {
    const body = await response.json();
    if (body.ok !== true) {
      failed = true;
      process.stdout.write('fail health payload not ok\n');
    }
  }
  if (route === '/' && ok) {
    const html = await response.text();
    if (!html.includes('Math Racer')) {
      failed = true;
      process.stdout.write('fail index missing game title\n');
    }
  }
}

process.exit(failed ? 1 : 0);
