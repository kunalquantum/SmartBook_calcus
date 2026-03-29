import { pct, grade } from '@utils/scoreUtils';
import styles from './ScoreSummary.module.css';

export default function ScoreSummary({ score, total, onRetry }) {
  const p = pct(score, total);
  const g = grade(score, total);

  return (
    <div className={styles.wrap}>
      <div className={styles.ring}>
        <svg viewBox="0 0 100 100" className={styles.svg}>
          <circle cx="50" cy="50" r="42" className={styles.track} />
          <circle
            cx="50" cy="50" r="42"
            className={styles.fill}
            style={{
              strokeDasharray: `${2 * Math.PI * 42}`,
              strokeDashoffset: `${2 * Math.PI * 42 * (1 - p / 100)}`,
              stroke: g.color,
            }}
          />
        </svg>
        <div className={styles.center}>
          <span className={styles.pct}>{p}%</span>
          <span className={styles.frac}>{score}/{total}</span>
        </div>
      </div>

      <div className={styles.grade} style={{ color: g.color }}>
        {g.label}
      </div>

      <div className={styles.breakdown}>
        <div className={styles.stat}>
          <span className={styles.statVal} style={{ color: 'var(--teal2)' }}>{score}</span>
          <span className={styles.statLabel}>Correct</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statVal} style={{ color: 'var(--red)' }}>{total - score}</span>
          <span className={styles.statLabel}>Wrong</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statVal}>{total}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
      </div>

      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          ↺ Try Again
        </button>
      )}
    </div>
  );
}
