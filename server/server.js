import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { ScoreStore } from './store.js';
import { createRateLimiter } from './rate-limit.js';
import { createStaticHandler } from './static.js';
import { validateScorePayload } from './validate.js';
import { nextWeekStartUtc } from './time.js';

const MAX_BODY = 8192;

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'x-frame-options': 'DENY'
};

function sendJson(res, status, body) {
  res.writeHead(status, JSON_HEADERS);
  res.end(JSON.stringify(body));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let overflow = false;
    req.on('data', (chunk) => {
      if (overflow) return;
      size += chunk.length;
      if (size > MAX_BODY) {
        overflow = true;
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (overflow) {
        reject(Object.assign(new Error('Body too large.'), { status: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || 'null'));
      } catch {
        reject(Object.assign(new Error('Invalid JSON.'), { status: 400 }));
      }
    });
    req.on('error', () => reject(Object.assign(new Error('Could not read body.'), { status: 400 })));
  });
}

function socketIp(req) {
  return (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
}

function clientIp(req, trustProxy) {
  if (trustProxy) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.length > 0) {
      const first = forwarded.split(',')[0].trim();
      if (/^[0-9a-fA-F.:]{2,45}$/.test(first)) return first;
    }
  }
  return socketIp(req);
}

export function createApp({
  dbPath = ':memory:',
  root = 'public',
  writeEnabled = true,
  rateLimit = true,
  trustProxy = false,
  salt = crypto.randomBytes(16).toString('hex')
} = {}) {
  const store = new ScoreStore(dbPath);
  const serveStatic = createStaticHandler(root);
  const limiter = rateLimit ? createRateLimiter(rateLimit === true ? {} : rateLimit) : null;

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (!url.pathname.startsWith('/api/')) {
      serveStatic(req, res);
      return;
    }

    try {
      if (url.pathname === '/api/health' && req.method === 'GET') {
        sendJson(res, 200, { ok: store.health(), time: new Date().toISOString() });
        return;
      }

      if (url.pathname === '/api/leaderboard' && req.method === 'GET') {
        const period = url.searchParams.get('period') === 'weekly' ? 'weekly' : 'all';
        const limit = Math.max(1, Math.min(50, Number(url.searchParams.get('limit')) || 20));
        const entries = store.top(period, limit);
        const body = { period, entries };
        if (period === 'weekly') body.resetsAt = nextWeekStartUtc().toISOString();
        sendJson(res, 200, body);
        return;
      }

      if (url.pathname === '/api/score' && req.method === 'POST') {
        if (!writeEnabled) {
          sendJson(res, 503, { error: 'Scores are paused right now.' });
          return;
        }
        const payload = await readJsonBody(req);
        const validated = validateScorePayload(payload);
        if (!validated.ok) {
          sendJson(res, 400, { error: validated.error });
          return;
        }
        const ip = clientIp(req, trustProxy);
        if (limiter) {
          const verdict = limiter(`${ip}|${validated.value.clientId}`);
          if (!verdict.ok) {
            res.setHeader('retry-after', Math.ceil(verdict.retryAfterMs / 1000));
            sendJson(res, 429, { error: 'Give it a few seconds and try again.', retryAfterMs: verdict.retryAfterMs });
            return;
          }
        }
        const ipHash = crypto.createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 16);
        const result = store.add(validated.value, ipHash);
        sendJson(res, result.duplicate ? 200 : 201, result);
        return;
      }

      sendJson(res, 404, { error: 'Not found.' });
    } catch (error) {
      const status = error?.status ?? 500;
      if (status === 500) console.error('request failed', error);
      sendJson(res, status, { error: status === 500 ? 'Something went wrong.' : error.message });
    }
  });

  return {
    server,
    store,
    limiter,
    close() {
      return new Promise((resolve) => {
        server.close(() => {
          store.close();
          resolve();
        });
      });
    }
  };
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) continue;
    const key = arg.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      args[key] = next;
      i += 1;
    } else {
      args[key] = true;
    }
  }
  return args;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const port = Number(args.port ?? process.env.PORT ?? 4325);
  const root = path.resolve(args.root ?? 'public');
  const dbPath = path.resolve(
    args.db ?? process.env.MATH_RACER_DB ?? path.join(os.homedir(), '.local/state/math-racer/game.db')
  );
  const trustProxy = process.env.TRUST_PROXY === '1';
  const app = createApp({ dbPath, root, trustProxy });

  app.server.listen(port, '127.0.0.1', () => {
    process.stdout.write(`Math Racer listening on http://127.0.0.1:${port}\n`);
  });

  let shuttingDown = false;
  const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    void app.close().then(() => process.exit(0));
    setTimeout(() => process.exit(0), 2000).unref();
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
