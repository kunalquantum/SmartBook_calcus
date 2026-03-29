/**
 * Normalize a user-typed answer string for comparison.
 * Strips whitespace, normalises multiplication signs, etc.
 */
export function normalizeAnswer(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/\*/g, '')
    .replace(/×/g, '')
    .replace(/\^/g, '^');
}

export function answersMatch(userAnswer, correctAnswer) {
  const u = normalizeAnswer(userAnswer);
  const c = normalizeAnswer(correctAnswer);
  if (u === c) return true;
  // Check all acceptable variants
  if (Array.isArray(correctAnswer)) {
    return correctAnswer.some(a => normalizeAnswer(a) === u);
  }
  return false;
}
