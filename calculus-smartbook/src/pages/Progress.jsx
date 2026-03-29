import { useProgress } from '@hooks/useProgress';
import { TOPICS } from '@data/topics';
import { EXERCISES } from '@data/exercises';
import { clearProgress } from '@utils/storage';
import ProgressBar from '@components/common/ProgressBar';
import { pct, grade } from '@utils/scoreUtils';
import styles from './Progress.module.css';

export default function Progress() {
  const { progress, totalCompleted, totalScored, isComplete, getScore } = useProgress();

  const totalChapters = TOPICS.reduce((s, t) => s + t.chapters.length, 0);

  const handleReset = () => {
    if (window.confirm('Reset all progress? This cannot be undone.')) {
      clearProgress();
      window.location.reload();
    }
  };

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Progress</h1>
          <p className={styles.sub}>Track your calculus journey</p>
        </div>
        <button className="btn btn-ghost" onClick={handleReset} style={{ color: 'var(--red)' }}>
          Reset All
        </button>
      </div>

      {/* Overview cards */}
      <div className={styles.overviewGrid}>
        {[
          { val: totalCompleted, max: totalChapters, label: 'Chapters Complete', color: 'var(--violet)' },
          { val: totalScored,    max: EXERCISES.length, label: 'Exercises Scored',  color: 'var(--pink)' },
        ].map(s => (
          <div key={s.label} className={styles.overviewCard}>
            <div className={styles.overviewNum} style={{ color: s.color }}>
              {s.val}<span className={styles.overviewMax}>/{s.max}</span>
            </div>
            <div className={styles.overviewLabel}>{s.label}</div>
            <ProgressBar value={s.val} max={s.max} color={s.color} showPct />
          </div>
        ))}
      </div>

      {/* Per-topic chapters */}
      {TOPICS.map(topic => (
        <section key={topic.id} className={styles.topicSection}>
          <h2 className={styles.topicHead} style={{ color: topic.color }}>
            {topic.label}
          </h2>
          <div className={styles.chapterGrid}>
            {topic.chapters.map(ch => {
              const done = isComplete(topic.id, ch.id);
              return (
                <div
                  key={ch.id}
                  className={`${styles.chapterChip} ${done ? styles.chipDone : ''}`}
                >
                  <span className={styles.chipIcon} style={{ color: done ? 'var(--teal2)' : 'var(--text3)' }}>
                    {done ? '✓' : ch.icon}
                  </span>
                  <span className={styles.chipLabel}>{ch.label}</span>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {/* Exercise scores */}
      {Object.keys(progress.scores).length > 0 && (
        <section className={styles.scoresSection}>
          <h2 className={styles.scoresHead}>Exercise History</h2>
          <div className={styles.scoresList}>
            {Object.entries(progress.scores).map(([id, s]) => {
              const g = grade(s.score, s.total);
              return (
                <div key={id} className={styles.scoreRow}>
                  <span className={styles.scoreId}>{id}</span>
                  <span className={styles.scoreVal}>
                    {s.score}/{s.total}
                  </span>
                  <span className={styles.scorePct} style={{ color: g.color }}>
                    {pct(s.score, s.total)}%
                  </span>
                  <span className={styles.scoreGrade} style={{ color: g.color }}>
                    {g.label}
                  </span>
                  <span className={styles.scoreDate}>
                    {new Date(s.date).toLocaleDateString()}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {totalCompleted === 0 && totalScored === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📚</div>
          <p>No progress yet — start learning!</p>
        </div>
      )}
    </div>
  );
}
