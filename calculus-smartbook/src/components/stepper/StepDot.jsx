import styles from './StepDot.module.css';

export default function StepDot({ total, current, revealed, onGoTo }) {
  return (
    <div className={styles.dots} role="tablist" aria-label="Step navigation">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          className={`${styles.dot}
            ${i === current  ? styles.active   : ''}
            ${revealed.includes(i) && i !== current ? styles.done : ''}
          `}
          onClick={() => onGoTo(i)}
          role="tab"
          aria-selected={i === current}
          aria-label={`Step ${i + 1}`}
          title={`Step ${i + 1}`}
        />
      ))}
    </div>
  );
}
