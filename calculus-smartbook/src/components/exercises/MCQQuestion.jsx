import MathRenderer from '@components/formula/MathRenderer';
import styles from './MCQQuestion.module.css';

export default function MCQQuestion({ question, onSubmit, answered, correct, chosen }) {
  return (
    <div className={styles.wrap}>
      {question.latex && (
        <div className={styles.latex}>
          <MathRenderer latex={question.latex} display />
        </div>
      )}
      <p className={styles.text}>{question.question}</p>

      <div className={styles.options}>
        {question.options.map((opt) => {
          let cls = styles.option;
          if (answered) {
            if (opt === question.answer)    cls += ` ${styles.correct}`;
            else if (opt === chosen)        cls += ` ${styles.wrong}`;
            else                           cls += ` ${styles.dimmed}`;
          }
          return (
            <button
              key={opt}
              className={cls}
              onClick={() => !answered && onSubmit(opt)}
              disabled={answered}
              aria-pressed={chosen === opt}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`${styles.verdict} ${correct ? styles.verdictOk : styles.verdictErr}`}>
          {correct
            ? '✓ Correct!'
            : `✗ Incorrect — correct answer: ${question.answer}`
          }
        </div>
      )}
    </div>
  );
}
