import { useState, useMemo } from 'react';
import { EXERCISES } from '@data/exercises';
import { TOPICS } from '@data/topics';
import { useProgress } from '@hooks/useProgress';
import ExerciseCard from '@components/exercises/ExerciseCard';
import ScoreSummary from '@components/exercises/ScoreSummary';
import styles from './Exercises.module.css';

export default function Exercises() {
  const [topicFilter,  setTopicFilter]  = useState('all');
  const [diffFilter,   setDiffFilter]   = useState('all');
  const [showSummary,  setShowSummary]  = useState(false);
  const [results,      setResults]      = useState({});  // id → bool
  const { recordScore } = useProgress();

  const filtered = useMemo(() => EXERCISES.filter(e => {
    const topicOk = topicFilter === 'all' || e.topic === topicFilter;
    const diffOk  = diffFilter  === 'all' || e.difficulty === Number(diffFilter);
    return topicOk && diffOk;
  }), [topicFilter, diffFilter]);

  const handleResult = (id, ok) => {
    setResults(r => ({ ...r, [id]: ok }));
  };

  const answeredIds = Object.keys(results);
  const score  = Object.values(results).filter(Boolean).length;
  const total  = filtered.length;
  const answered = answeredIds.filter(id => filtered.find(e => e.id === id)).length;

  const handleFinish = () => {
    setShowSummary(true);
    recordScore(`exercises-${topicFilter}-${diffFilter}`, score, answered);
  };

  const handleRetry = () => {
    setResults({});
    setShowSummary(false);
  };

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Practice Exercises</h1>
          <p className={styles.sub}>{EXERCISES.length} problems covering differentiation & integration</p>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        {/* Topic */}
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Topic</span>
          <div className={styles.pills}>
            {['all', ...TOPICS.map(t => t.id)].map(v => (
              <button
                key={v}
                className={`${styles.pill} ${topicFilter === v ? styles.pillActive : ''}`}
                onClick={() => { setTopicFilter(v); setShowSummary(false); }}
              >
                {v === 'all' ? 'All' : TOPICS.find(t => t.id === v)?.label}
              </button>
            ))}
          </div>
        </div>
        {/* Difficulty */}
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Difficulty</span>
          <div className={styles.pills}>
            {[['all','All'],['1','Easy'],['2','Medium'],['3','Hard']].map(([v,l]) => (
              <button
                key={v}
                className={`${styles.pill} ${diffFilter === v ? styles.pillActive : ''}`}
                onClick={() => { setDiffFilter(v); setShowSummary(false); }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterStats}>
          <span>{filtered.length} questions</span>
          {answered > 0 && <span>{answered} answered · {score} correct</span>}
        </div>
      </div>

      {/* Summary */}
      {showSummary ? (
        <div className={styles.summaryWrap}>
          <ScoreSummary score={score} total={answered} onRetry={handleRetry} />
        </div>
      ) : (
        <>
          <div className={styles.exerciseList}>
            {filtered.map((q, i) => (
              <ExerciseCard
                key={`${q.id}-${topicFilter}-${diffFilter}`}
                question={q}
                number={i + 1}
                onResult={handleResult}
              />
            ))}
          </div>

          {filtered.length > 0 && answered > 0 && (
            <div className={styles.finishBar}>
              <span className={styles.finishInfo}>
                {answered}/{filtered.length} answered · {score} correct
              </span>
              <button className="btn btn-primary" onClick={handleFinish}>
                Finish & See Score
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
