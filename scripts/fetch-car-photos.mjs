import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'images', 'cars');
const statePath = path.join(root, 'scripts', 'car-photo-state.json');
fs.mkdirSync(outDir, { recursive: true });

const QUERIES = {
  bugatti: ['Bugatti Chiron rear'],
  koenigsegg: ['Koenigsegg Jesko rear'],
  mclaren: ['McLaren 720S rear'],
  lamborghini: ['Lamborghini Aventador rear'],
  zonda: ['Pagani Zonda rear'],
  golf: ['Volkswagen Golf 8 rear view', 'VW Golf VIII Heck', 'Volkswagen Golf rear'],
  'byd-u9': ['Yangwang U9 rear', 'BYD Yangwang U9'],
  'mclaren-speedtail': ['McLaren Speedtail rear'],
  'mclaren-artura': ['McLaren Artura rear'],
  'mclaren-w1': ['McLaren W1', 'McLaren 750S rear'],
  'ferrari-sf90': ['Ferrari SF90 Stradale rear'],
  'maserati-mc20': ['Maserati MC20 rear'],
  'lamborghini-revuelto': ['Lamborghini Revuelto rear'],
  'pagani-huayra': ['Pagani Huayra rear'],
  'porsche-911-gt3': ['Porsche 911 GT3 RS rear'],
  'mercedes-amg-gt': ['Mercedes-AMG GT Black Series rear'],
  'audi-r8': ['Audi R8 V10 rear'],
  'corvette-z06': ['Corvette C8 Z06 rear', 'Chevrolet Corvette C8 Stingray rear', 'Corvette C8 rear view'],
  'ford-gt': ['Ford GT 2017 rear view', 'Ford GT 2018 rear', 'Ford GT Mk II rear'],
  'dodge-viper': ['Dodge Viper ACR rear'],
  'nissan-gtr': ['Nissan GT-R R35 rear'],
  'toyota-supra': ['Toyota GR Supra rear'],
  'honda-nsx': ['Honda NSX 2017 rear'],
  'rimac-nevera': ['Rimac Nevera rear'],
  'aston-valkyrie': ['Aston Martin Valkyrie rear'],
  'lotus-emira': ['Lotus Emira rear'],
  'f1-apex': ['Formula One car rear wing'],
  'f1-rosso': ['Formula One car rear wing'],
  'f1-silver': ['F1 car rear'],
  'f1-papaya': ['Formula 1 rear wing']
};

const LICENSE_OK = /^(cc0|cc by|public domain|pd|cc-by)/i;
const LICENSE_BAD = /(non[- ]?free|fair use|nc|nd|gfdl only)/i;
const TITLE_BAD = /(logo|badge|interior|engine|dashboard|front|side|wheel|seat|steering|emblem|drawing|sketch|patent|map|icon)/i;
const TITLE_GOOD = /(rear|back|heck|hinten|posterior)/i;
const REQUIRED = {
  golf: /golf/i,
  'corvette-z06': /c8/i,
  'ford-gt': /ford gt/i,
  'mclaren-w1': /w1/i
};
const MAX_CARS = Number(process.env.MAX_CARS || 8);
const WAIT_MS = Number(process.env.WAIT_MS || 10000);

let state = { credits: {}, attempts: {} };
if (fs.existsSync(statePath)) {
  try {
    state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  } catch {
    state = { credits: {}, attempts: {} };
  }
}

function saveState() {
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
  const lines = [
    'export const CAR_PHOTOS = {',
    ...Object.entries(state.credits).map(
      ([id, item]) =>
        `  '${id}': { file: '${item.file}', title: ${JSON.stringify(item.title)}, author: ${JSON.stringify(
          item.author
        )}, license: ${JSON.stringify(item.license)}, licenseUrl: ${JSON.stringify(
          item.licenseUrl
        )}, source: ${JSON.stringify(item.source)} },`
    ),
    '};',
    ''
  ];
  fs.writeFileSync(path.join(root, 'public', 'src', 'car-photos.js'), lines.join('\n'));
  const creditLines = [
    '# Car photo credits',
    '',
    'Photos are sourced from Wikimedia Commons and used under their listed free licences.',
    '',
    ...Object.entries(state.credits).map(
      ([id, item]) => `- **${id}** — ${item.title} by ${item.author} (${item.license}) — ${item.source}`
    ),
    ''
  ];
  fs.writeFileSync(path.join(root, '.agents', 'docs', 'car-photo-credits.md'), creditLines.join('\n'));
}

function stripHtml(value) {
  return String(value ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

class RateLimited extends Error {}

async function commonsSearch(query) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.search = new URLSearchParams({
    action: 'query',
    format: 'json',
    generator: 'search',
    gsrsearch: query,
    gsrnamespace: '6',
    gsrlimit: '10',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime',
    iiurlwidth: '960'
  });
  const response = await fetch(url, {
    headers: { 'user-agent': 'MathRacerPhotoFetcher/1.0 (educational browser game)' }
  });
  if (response.status === 429) throw new RateLimited();
  if (!response.ok) throw new Error(`Commons ${response.status}`);
  const data = await response.json();
  return Object.values(data.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

function pickCandidate(pages, id) {
  const ranked = [];
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info?.thumburl || !/^image\/(jpeg|png|webp)/i.test(info.mime ?? '')) continue;
    const meta = info.extmetadata ?? {};
    const license = stripHtml(meta.LicenseShortName?.value);
    const usage = stripHtml(meta.UsageTerms?.value);
    if (!license || LICENSE_BAD.test(license) || LICENSE_BAD.test(usage) || !LICENSE_OK.test(license)) continue;
    if (TITLE_BAD.test(page.title)) continue;
    if (REQUIRED[id] && !REQUIRED[id].test(page.title)) continue;
    let score = 0;
    if (TITLE_GOOD.test(page.title)) score += 4;
    ranked.push({
      title: page.title,
      url: info.thumburl,
      mime: info.mime,
      license,
      licenseUrl: stripHtml(meta.LicenseUrl?.value),
      author: stripHtml(meta.Artist?.value) || 'Unknown author',
      source: info.descriptionurl,
      score
    });
  }
  return ranked.sort((a, b) => b.score - a.score)[0] ?? null;
}

let fetched = 0;
let processed = 0;
for (const [id, queries] of Object.entries(QUERIES)) {
  if (state.credits[id]) continue;
  if ((state.attempts[id]?.count ?? 0) >= 3) continue;
  if (processed >= MAX_CARS) break;
  processed += 1;
  state.attempts[id] = { count: (state.attempts[id]?.count ?? 0) + 1 };
  console.log(`fetching ${id}...`);
  await new Promise((resolve) => setTimeout(resolve, WAIT_MS));
  try {
    let chosen = null;
    for (const query of queries) {
      const pages = await commonsSearch(query);
      chosen = pickCandidate(pages, id);
      if (chosen) break;
      await new Promise((resolve) => setTimeout(resolve, WAIT_MS));
    }
    if (!chosen) {
      console.warn(`${id}: no acceptable free photo`);
      saveState();
      continue;
    }
    const ext = chosen.mime.includes('png') ? 'png' : chosen.mime.includes('webp') ? 'webp' : 'jpg';
    const file = `${id}.${ext}`;
    const response = await fetch(chosen.url, { headers: { 'user-agent': 'MathRacerGame/1.0' } });
    if (!response.ok) throw new Error(`download ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(path.join(outDir, file), buffer);
    state.credits[id] = {
      file: `./images/cars/${file}`,
      title: chosen.title,
      author: chosen.author,
      license: chosen.license,
      licenseUrl: chosen.licenseUrl,
      source: chosen.source
    };
    saveState();
    fetched += 1;
    console.log(`ok ${id} ${file} ${(buffer.length / 1024).toFixed(0)}KB ${chosen.license}`);
    await new Promise((resolve) => setTimeout(resolve, 1500));
  } catch (error) {
    console.warn(`${id}: ${error.message}`);
    saveState();
    if (error instanceof RateLimited) {
      console.warn('Rate limited; stopping this batch. Rerun with MAX_CARS=...');
      break;
    }
  }
}

saveState();
const total = Object.keys(QUERIES).length;
console.log(`\n${Object.keys(state.credits).length}/${total} photos downloaded this session=${fetched}`);
