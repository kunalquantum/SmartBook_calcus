export function pct(score, total) {
  if (!total) return 0;
  return Math.round((score / total) * 100);
}

export function grade(score, total) {
  const p = pct(score, total);
  if (p >= 90) return { label: 'Excellent', color: 'var(--teal)' };
  if (p >= 75) return { label: 'Good',      color: 'var(--violet)' };
  if (p >= 50) return { label: 'Fair',       color: 'var(--amber)' };
  return          { label: 'Keep Practicing', color: 'var(--red)' };
}

export function formatScore(score, total) {
  return `${score} / ${total}`;
}
