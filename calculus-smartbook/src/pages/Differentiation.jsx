import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { getTopic } from '@data/topics';
import { getFormulas } from '@data/formulas';
import { getExamples } from '@data/steps';
import { getExercises } from '@data/exercises';
import { useProgress } from '@hooks/useProgress';
import Sidebar from '@components/common/Sidebar';
import FormulaGrid from '@components/formula/FormulaGrid';
import StepSolver from '@components/stepper/StepSolver';
import ExerciseCard from '@components/exercises/ExerciseCard';
import styles from './TopicPage.module.css';

const TOPIC_ID = 'differentiation';

export default function Differentiation() {
  const topic = getTopic(TOPIC_ID);
  return (
    <div className={styles.layout}>
      <Sidebar topic={topic} />
      <main className={styles.main}>
        <Routes>
          <Route index element={<Navigate to={topic.chapters[0].id} replace />} />
          <Route path=":chapterId" element={<ChapterView topicId={TOPIC_ID} />} />
        </Routes>
      </main>
    </div>
  );
}

function ChapterView({ topicId }) {
  const { chapterId } = useParams();
  const topic   = getTopic(topicId);
  const chapter = topic.chapters.find(c => c.id === chapterId);
  const formulas  = getFormulas(topicId, chapterId);
  const examples  = getExamples(topicId, chapterId);
  const exercises = getExercises(topicId, chapterId);
  const { markComplete, recordScore, isComplete } = useProgress();

  const done = isComplete(topicId, chapterId);

  const handleExResult = (qid, ok) => {
    // record per-chapter score attempt
  };

  if (!chapter) return <p style={{ color: 'var(--text2)', padding: '40px' }}>Chapter not found.</p>;

  return (
    <div className={`${styles.chapter} page-enter`}>
      {/* Chapter header */}
      <div className={styles.chHeader}>
        <div className={styles.chMeta}>
          <span className="tag tag-diff">Differentiation</span>
          {done && <span className="tag tag-teal">✓ Completed</span>}
        </div>
        <h1 className={styles.chTitle}>{chapter.label}</h1>
      </div>

      {/* Formulas */}
      {formulas.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionHead}>
            <span className={styles.sectionIcon}>📐</span> Formulas
          </h2>
          <FormulaGrid formulas={formulas} topic={topicId} />
        </section>
      )}

      {/* Worked Examples */}
      {examples.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionHead}>
            <span className={styles.sectionIcon}>🔍</span> Worked Examples
          </h2>
          <div className={styles.examples}>
            {examples.map(ex => (
              <div key={ex.id} className={styles.exampleWrap}>
                <div className={styles.exTitle}>{ex.title}</div>
                <StepSolver
                  example={ex}
                  onComplete={() => markComplete(topicId, chapterId)}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Practice Exercises */}
      {exercises.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionHead}>
            <span className={styles.sectionIcon}>📝</span> Practice
          </h2>
          <div className={styles.exerciseList}>
            {exercises.map((q, i) => (
              <ExerciseCard
                key={q.id}
                question={q}
                number={i + 1}
                onResult={handleExResult}
              />
            ))}
          </div>
        </section>
      )}

      {/* Mark complete */}
      {!done && (
        <button
          className={`btn btn-diff ${styles.markBtn}`}
          onClick={() => markComplete(topicId, chapterId)}
        >
          ✓ Mark Chapter Complete
        </button>
      )}
    </div>
  );
}
