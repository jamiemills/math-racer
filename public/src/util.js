export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function formatScore(value) {
  return Math.max(0, Math.floor(value)).toLocaleString('en-AU');
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
