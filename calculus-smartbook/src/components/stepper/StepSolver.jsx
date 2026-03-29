import { useStepper } from '@hooks/useStepper';
import StepCard from './StepCard';
import StepDot from './StepDot';
import MathRenderer from '@components/formula/MathRenderer';
import styles from './StepSolver.module.css';

export default function StepSolver({ example, onComplete }) {
  const {
    currentStep, revealed, isFirst, isLast,
    next, prev, goTo, reset, revealAll, isRevealed,
  } = useStepper(example.steps.length);

  return (
    <div className={styles.solver}>
      {/* Problem Header */}
      <div className={styles.header}>
        <div className={styles.problemLabel}>Problem</div>
        <div className={styles.problem}>
          <MathRenderer latex={example.problem} display />
        </div>
      </div>

      {/* Steps */}
      <div className={styles.steps}>
        {example.steps.map((step, i) => (
          <StepCard
            key={step.id}
            step={step}
            index={i}
            isActive={i === currentStep}
            isRevealed={isRevealed(i)}
          />
        ))}
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.dotsRow}>
          <StepDot
            total={example.steps.length}
            current={currentStep}
            revealed={revealed}
            onGoTo={goTo}
          />
          <span className={styles.counter}>
            {currentStep + 1} / {example.steps.length}
          </span>
        </div>

        <div className={styles.buttons}>
          <button className="btn btn-ghost" onClick={reset} disabled={isFirst}>
            ↺ Reset
          </button>
          <button className="btn btn-ghost" onClick={revealAll} title="Show all steps">
            Show all
          </button>
          <button className="btn btn-ghost" onClick={prev} disabled={isFirst}>
            ← Prev
          </button>
          <button
            className={`btn ${isLast ? 'btn-primary' : 'btn-diff'}`}
            onClick={isLast ? onComplete : next}
          >
            {isLast ? '✓ Done' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
