export const KEYS = {
  complaints: 'vob_complaints',
  posts: 'vob_posts',
  polls: 'vob_polls',
  votedPolls: 'vob_voted_polls',
  upvoted: 'vob_upvoted',
  language: 'vob_language',
};

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch (e) {
    console.warn('LocalStorage read failed', e);
  }
  return typeof fallback === 'function' ? fallback() : fallback;
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('LocalStorage write failed', e);
  }
}

export function clearAll() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}
