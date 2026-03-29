import { useState } from 'react';
import MathRenderer from '@components/formula/MathRenderer';
import styles from './HintReveal.module.css';

export default function HintReveal({ hint, solution, solutionLatex }) {
  const [showHint, setShowHint] = useState(false);
  const [showSol,  setShowSol]  = useState(false);

  return (
    <div className={styles.wrap}>
      <div className={styles.buttons}>
        {hint && (
          <button
            className={`btn btn-ghost ${styles.hintBtn}`}
            onClick={() => setShowHint(v => !v)}
          >
            💡 {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        )}
        <button
          className={`btn btn-ghost ${styles.solBtn}`}
          onClick={() => setShowSol(v => !v)}
        >
          📐 {showSol ? 'Hide Solution' : 'Show Solution'}
        </button>
      </div>

      {showHint && hint && (
        <div className={styles.hint}>
          <span className={styles.label}>Hint</span>
          <p>{hint}</p>
        </div>
      )}

      {showSol && solution && (
        <div className={styles.solution}>
          <span className={styles.label}>Solution</span>
          <div className={styles.solLatex}>
            <MathRenderer latex={solution} display />
          </div>
        </div>
      )}
    </div>
  );
}
