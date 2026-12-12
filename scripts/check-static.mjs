import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

const manifest = JSON.parse(read('public/manifest.webmanifest'));
check(typeof manifest.name === 'string' && manifest.name.length > 0, 'manifest: name missing');
check(typeof manifest.short_name === 'string', 'manifest: short_name missing');
check(manifest.start_url === './', 'manifest: start_url should be ./');
check(manifest.scope === './', 'manifest: scope should be ./');
check(manifest.display === 'standalone', 'manifest: display should be standalone');
check(manifest.orientation === 'any', 'manifest: orientation should be any');
check(/^#[0-9a-f]{6}$/i.test(manifest.theme_color ?? ''), 'manifest: theme_color invalid');
check(/^#[0-9a-f]{6}$/i.test(manifest.background_color ?? ''), 'manifest: background_color invalid');

const iconSizes = new Set((manifest.icons ?? []).map((icon) => icon.sizes));
check(iconSizes.has('192x192'), 'manifest: 192 icon missing');
check(iconSizes.has('512x512'), 'manifest: 512 icon missing');
check((manifest.icons ?? []).some((icon) => (icon.purpose ?? '').includes('maskable')), 'manifest: maskable icon missing');
for (const icon of manifest.icons ?? []) {
  check(exists(path.join('public', icon.src)), `manifest: missing icon file ${icon.src}`);
}

const html = read('public/index.html');
check(html.includes('viewport-fit=cover'), 'index: viewport-fit=cover missing');
check(!html.includes('user-scalable=no'), 'index: zoom lock is not allowed');
check(html.includes('apple-touch-icon'), 'index: apple-touch-icon missing');
check(html.includes('manifest.webmanifest'), 'index: manifest link missing');
check(html.includes('src="./src/main.js"'), 'index: main module missing');
check(!/\son[a-z]+=/.test(html), 'index: inline event handlers are not allowed');

for (const match of html.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) {
  const clean = match[1].replace(/^\.\//, '').split('?')[0];
  if (clean.endsWith('/')) continue;
  check(exists(path.join('public', clean)), `index: missing referenced file ${clean}`);
}

const jsFiles = fs
  .readdirSync(path.join(publicDir, 'src'))
  .filter((file) => file.endsWith('.js'))
  .map((file) => path.join('public/src', file));
for (const file of jsFiles) {
  const source = read(file);
  check(!source.includes('console.log('), `${file}: console.log left in client code`);
  check(!source.includes('debugger'), `${file}: debugger statement found`);
}

for (const file of fs.readdirSync(path.join(root, 'test'))) {
  if (!file.endsWith('.js')) continue;
  check(!read(path.join('test', file)).includes('.only('), `test/${file}: focused test found`);
}

for (const file of ['server/server.js', 'server/store.js', 'server/validate.js', 'server/static.js']) {
  check(exists(file), `missing ${file}`);
}

const photoSource = read('public/src/car-photos.js');
const photoFiles = [...photoSource.matchAll(/file:\s*'([^']+)'/g)].map((match) => match[1]);
check(photoFiles.length >= 30, 'car photos: expected at least 30 photo entries');
for (const file of photoFiles) {
  check(exists(path.join('public', file.replace(/^\.\//, ''))), `car photos: missing ${file}`);
}
check(exists('public/fonts/manrope-latin.woff2'), 'modern font missing');
check(exists('public/fonts/OFL.txt'), 'font licence missing');
check(exists('public/src/carstories.js'), 'car stories missing');

check(exists('public/service-worker.js'), 'service worker missing');
const swSource = read('public/service-worker.js');
for (const match of swSource.matchAll(/'(\.\/[^']+)'/g)) {
  const target = match[1].replace(/^\.\//, '');
  if (target === '') continue;
  check(exists(path.join('public', target)), `service worker: missing cached file ${target}`);
}
check(exists('public/src/carinfo.js'), 'car info data missing');
check(exists('.agents/docs/car-photo-credits.md'), 'car photo credits missing');

const pkg = JSON.parse(read('package.json'));
check(pkg.scripts?.verify, 'package.json: verify script missing');
check(pkg.scripts?.start, 'package.json: start script missing');

if (failures.length > 0) {
  process.stderr.write(`static checks failed:\n${failures.map((line) => `  - ${line}`).join('\n')}\n`);
  process.exit(1);
}

process.stdout.write('static checks passed\n');
