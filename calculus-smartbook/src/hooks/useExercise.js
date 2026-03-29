import { useState, useCallback } from 'react';
import { answersMatch } from '@utils/mathUtils';

export function useExercise(questions) {
  const [index, setIndex]       = useState(0);
  const [answers, setAnswers]   = useState({});   // questionId → chosen answer
  const [results, setResults]   = useState({});   // questionId → bool
  const [hintShown, setHint]    = useState({});
  const [solShown, setSol]      = useState({});
  const [submitted, setSubmitted] = useState(false);

  const current = questions[index] || null;

  const submit = useCallback((questionId, answer) => {
    const q = questions.find(q => q.id === questionId);
    if (!q) return;
    const correct = q.type === 'mcq'
      ? answer === q.answer
      : answersMatch(answer, q.acceptedAnswers ?? q.answer);
    setAnswers(a => ({ ...a, [questionId]: answer }));
    setResults(r => ({ ...r, [questionId]: correct }));
    return correct;
  }, [questions]);

  const showHint = useCallback((id) => setHint(h => ({ ...h, [id]: true })), []);
  const showSol  = useCallback((id) => setSol(s => ({ ...s, [id]: true })), []);

  const next = useCallback(() => setIndex(i => Math.min(i + 1, questions.length - 1)), [questions]);
  const prev = useCallback(() => setIndex(i => Math.max(i - 1, 0)), [questions]);
  const goTo = useCallback((i) => setIndex(Math.max(0, Math.min(i, questions.length - 1))), [questions]);

  const reset = useCallback(() => {
    setIndex(0); setAnswers({}); setResults({});
    setHint({}); setSol({}); setSubmitted(false);
  }, []);

  const finishAll = useCallback(() => setSubmitted(true), []);

  const score = Object.values(results).filter(Boolean).length;
  const total = questions.length;
  const answered = Object.keys(results).length;

  return {
    index, current, answers, results, hintShown, solShown, submitted,
    score, total, answered,
    isFirst: index === 0, isLast: index === questions.length - 1,
    isAnswered: (id) => id in results,
    isCorrect:  (id) => results[id] === true,
    getAnswer:  (id) => answers[id],
    submit, showHint, showSol, next, prev, goTo, reset, finishAll,
  };
}
