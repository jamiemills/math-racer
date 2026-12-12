async function request(url, options) {
  const response = await fetch(url, options);
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (!response.ok) {
    const error = new Error(data?.error ?? `Request failed (${response.status})`);
    error.status = response.status;
    error.retryAfterMs = data?.retryAfterMs;
    throw error;
  }
  return data;
}

export function fetchLeaderboard(period = 'weekly', limit = 20) {
  const params = new URLSearchParams({ period, limit: String(limit) });
  return request(`/api/leaderboard?${params}`);
}

export function submitScore(payload) {
  return request('/api/score', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });
}
