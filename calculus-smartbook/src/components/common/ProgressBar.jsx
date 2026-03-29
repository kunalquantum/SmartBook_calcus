import styles from './ProgressBar.module.css';

export default function ProgressBar({ value, max, color, label, showPct = true }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className={styles.wrap}>
      {(label || showPct) && (
        <div className={styles.top}>
          {label && <span className={styles.label}>{label}</span>}
          {showPct && <span className={styles.pct}>{pct}%</span>}
        </div>
      )}
      <div className={styles.track}>
        <div
          className={`${styles.fill} progress-fill`}
          style={{ width: `${pct}%`, background: color || 'var(--violet)' }}
        />
      </div>
    </div>
  );
}
