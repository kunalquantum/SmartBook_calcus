const KEY = 'csb-progress';

const DEFAULT = { completed: {}, scores: {} };

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : { ...DEFAULT };
  } catch {
    return { ...DEFAULT };
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Storage write failed', e);
  }
}

export function clearProgress() {
  localStorage.removeItem(KEY);
}
