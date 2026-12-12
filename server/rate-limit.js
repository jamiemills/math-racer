export function createRateLimiter({
  minIntervalMs = 5000,
  perHour = 20,
  maxKeys = 2000,
  now = Date.now
} = {}) {
  const entries = new Map();
  const WINDOW_MS = 60 * 60 * 1000;

  function prune() {
    if (entries.size < maxKeys) return;
    const cutoff = now() - WINDOW_MS;
    for (const [key, entry] of entries) {
      if (entry.last < cutoff) entries.delete(key);
    }
    while (entries.size > maxKeys) {
      const oldest = entries.keys().next().value;
      entries.delete(oldest);
    }
  }

  return function check(key) {
    const at = now();
    let entry = entries.get(key);
    if (!entry || at - entry.windowStart >= WINDOW_MS) {
      entry = { last: 0, windowStart: at, count: 0 };
    }
    if (entry.last && at - entry.last < minIntervalMs) {
      return { ok: false, retryAfterMs: minIntervalMs - (at - entry.last) };
    }
    if (entry.count >= perHour) {
      return { ok: false, retryAfterMs: entry.windowStart + WINDOW_MS - at };
    }
    entry.last = at;
    entry.count += 1;
    entries.set(key, entry);
    prune();
    return { ok: true };
  };
}
