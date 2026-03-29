import FormulaCard from './FormulaCard';
import styles from './FormulaGrid.module.css';

export default function FormulaGrid({ formulas, topic }) {
  if (!formulas.length) return (
    <p style={{ color: 'var(--text2)', textAlign: 'center', padding: '40px 0' }}>
      No formulas found.
    </p>
  );
  return (
    <div className={`${styles.grid} stagger-children`}>
      {formulas.map(f => (
        <FormulaCard key={f.id} formula={f} topic={topic} />
      ))}
    </div>
  );
}
