import { useState } from 'react';
import MathRenderer from './MathRenderer';
import styles from './FormulaCard.module.css';

export default function FormulaCard({ formula, topic }) {
  const [expanded, setExpanded] = useState(false);
  const accentColor = topic === 'differentiation' ? 'var(--violet)' : 'var(--pink)';
  const tagClass    = topic === 'differentiation' ? 'tag-diff' : 'tag-integ';

  return (
    <div
      className={`${styles.card} ${expanded ? styles.expanded : ''}`}
      style={{ '--accent': accentColor }}
      onClick={() => setExpanded(e => !e)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && setExpanded(v => !v)}
      aria-expanded={expanded}
    >
      <div className={styles.top}>
        <span className={`tag ${tagClass} ${styles.tag}`}>
          {topic === 'differentiation' ? 'd/dx' : '∫'}
        </span>
        <span className={styles.name}>{formula.name}</span>
        <span className={styles.chevron} aria-hidden>{expanded ? '−' : '+'}</span>
      </div>

      <div className={styles.latex}>
        <MathRenderer latex={formula.latex} display />
      </div>

      {expanded && (
        <div className={styles.details}>
          {formula.description && (
            <p className={styles.description}>{formula.description}</p>
          )}
          {formula.example && (
            <div className={styles.example}>
              <span className={styles.exLabel}>Example</span>
              <MathRenderer latex={formula.example} display />
            </div>
          )}
          {formula.note && (
            <div className={styles.note}>
              <span>💡</span> {formula.note}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
