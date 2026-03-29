import { createContext, useContext, useState, useCallback } from 'react';
import { loadProgress, saveProgress } from '@utils/storage';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => loadProgress());

  const markComplete = useCallback((topicId, subId) => {
    setProgress(prev => {
      const next = {
        ...prev,
        completed: { ...prev.completed, [`${topicId}:${subId}`]: true },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const recordScore = useCallback((exerciseId, score, total) => {
    setProgress(prev => {
      const next = {
        ...prev,
        scores: {
          ...prev.scores,
          [exerciseId]: { score, total, date: Date.now() },
        },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (topicId, subId) => !!progress.completed[`${topicId}:${subId}`],
    [progress]
  );

  const getScore = useCallback(
    (exerciseId) => progress.scores[exerciseId] || null,
    [progress]
  );

  const totalCompleted = Object.keys(progress.completed).length;
  const totalScored    = Object.keys(progress.scores).length;

  return (
    <ProgressContext.Provider value={{
      progress, markComplete, recordScore, isComplete, getScore,
      totalCompleted, totalScored,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
