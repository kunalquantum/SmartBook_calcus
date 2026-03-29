import { useState } from 'react';
import MCQQuestion   from './MCQQuestion';
import InputQuestion from './InputQuestion';
import HintReveal    from './HintReveal';
import { answersMatch } from '@utils/mathUtils';
import styles from './ExerciseCard.module.css';

const DIFF_LABELS = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
const DIFF_COLORS = {
  1: 'rgba(38,198,162,0.15)',
  2: 'rgba(255,179,71,0.15)',
  3: 'rgba(255,83,112,0.15)',
};
const DIFF_TEXT = {
  1: 'var(--teal2)',
  2: 'var(--amber2)',
  3: 'var(--red)',
};

export default function ExerciseCard({ question, number, onResult }) {
  const [answered, setAnswered] = useState(false);
  const [correct,  setCorrect]  = useState(false);

  const handleSubmit = (answer) => {
    const q = question;
    let ok;
    if (q.type === 'mcq') {
      ok = answer === q.answer;
    } else {
      ok = answersMatch(answer, q.acceptedAnswers ?? q.answer);
    }
    setAnswered(true);
    setCorrect(ok);
    onResult?.(question.id, ok);
    return ok;
  };

  return (
    <div className={`${styles.card} ${answered ? (correct ? styles.correct : styles.wrong) : ''}`}>
      {/* Header row */}
      <div className={styles.header}>
        <span className={styles.num}>Q{number}</span>
        <span
          className={styles.diffBadge}
          style={{
            background: DIFF_COLORS[question.difficulty],
            color:      DIFF_TEXT[question.difficulty],
          }}
        >
          {DIFF_LABELS[question.difficulty]}
        </span>
        <span className={styles.type}>{question.type === 'mcq' ? 'Multiple Choice' : 'Free Response'}</span>
        {answered && (
          <span className={`${styles.verdict} ${correct ? styles.verdOk : styles.verdErr}`}>
            {correct ? '✓ Correct' : '✗ Wrong'}
          </span>
        )}
      </div>

      {/* Question body */}
      <div className={styles.body}>
        {question.type === 'mcq'
          ? <MCQQuestion
              question={question}
              onSubmit={handleSubmit}
              answered={answered}
              correct={correct}
              chosen={null}
            />
          : <InputQuestion
              question={question}
              onSubmit={handleSubmit}
              answered={answered}
              correct={correct}
            />
        }
      </div>

      {/* Hint / Solution */}
      <div className={styles.footer}>
        <HintReveal
          hint={question.hint}
          solution={question.solution}
        />
      </div>
    </div>
  );
}
