import MathRenderer from '@components/formula/MathRenderer';
import styles from './StepCard.module.css';

export default function StepCard({ step, index, isActive, isRevealed }) {
  if (!isRevealed) return null;

  return (
    <div
      className={`${styles.card} ${isActive ? styles.active : ''} ${step.highlight ? styles.highlight : ''}`}
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <div className={styles.indexBadge}>{index + 1}</div>

      <div className={styles.body}>
        <div className={styles.title}>{step.title}</div>

        <div className={styles.latexBox}>
          <MathRenderer latex={step.latex} display />
        </div>

        {step.explanation && (
          <p className={styles.explanation}>{step.explanation}</p>
        )}
      </div>
    </div>
  );
}
