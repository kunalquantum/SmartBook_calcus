import { useState, useCallback } from 'react';

export function useStepper(totalSteps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [revealed, setRevealed] = useState([0]); // indices of revealed steps

  const next = useCallback(() => {
    setCurrentStep(prev => {
      const next = Math.min(prev + 1, totalSteps - 1);
      setRevealed(r => r.includes(next) ? r : [...r, next]);
      return next;
    });
  }, [totalSteps]);

  const prev = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(idx, totalSteps - 1));
    setCurrentStep(clamped);
    setRevealed(r => r.includes(clamped) ? r : [...r, clamped]);
  }, [totalSteps]);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setRevealed([0]);
  }, []);

  const revealAll = useCallback(() => {
    setRevealed(Array.from({ length: totalSteps }, (_, i) => i));
    setCurrentStep(totalSteps - 1);
  }, [totalSteps]);

  return {
    currentStep,
    revealed,
    isFirst: currentStep === 0,
    isLast:  currentStep === totalSteps - 1,
    isRevealed: (idx) => revealed.includes(idx),
    next, prev, goTo, reset, revealAll,
  };
}
