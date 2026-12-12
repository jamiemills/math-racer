export function weekStartUtc(now = new Date()) {
  const day = (now.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - day));
}

export function nextWeekStartUtc(now = new Date()) {
  return new Date(weekStartUtc(now).getTime() + 7 * 24 * 60 * 60 * 1000);
}
