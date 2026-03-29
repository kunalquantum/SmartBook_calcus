import { useState } from 'react';
import MathRenderer from '@components/formula/MathRenderer';
import styles from './InputQuestion.module.css';

export default function InputQuestion({ question, onSubmit, answered, correct }) {
  const [val, setVal] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = () => {
    if (!val.trim()) return;
    const ok = onSubmit(val.trim());
    if (!ok) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className={styles.wrap}>
      {question.latex && (
        <div className={styles.latex}>
          <MathRenderer latex={question.latex} display />
        </div>
      )}
      <p className={styles.text}>{question.question}</p>

      <div className={`${styles.inputRow} ${shake ? styles.shake : ''}`}>
        <input
          className={`${styles.input} ${answered ? (correct ? styles.ok : styles.err) : ''}`}
          type="text"
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !answered && handleSubmit()}
          placeholder="Type your answer…"
          disabled={answered}
          aria-label="Answer input"
        />
        {!answered && (
          <button className="btn btn-primary" onClick={handleSubmit}>
            Check
          </button>
        )}
      </div>

      {answered && (
        <div className={`${styles.verdict} ${correct ? styles.verdictOk : styles.verdictErr}`}>
          {correct ? '✓ Correct!' : '✗ Incorrect'}
        </div>
      )}
    </div>
  );
}
