import { Link } from 'react-router-dom';
import { useProgress } from '@hooks/useProgress';
import { TOPICS } from '@data/topics';
import { EXERCISES } from '@data/exercises';
import { FORMULAS } from '@data/formulas';
import ProgressBar from '@components/common/ProgressBar';
import styles from './Home.module.css';

export default function Home() {
  const { totalCompleted, totalScored } = useProgress();
  const totalChapters = TOPICS.reduce((s, t) => s + t.chapters.length, 0);

  return (
    <div className={`${styles.page} page-enter`}>
      {/* ── Hero ─────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden />
        <span className={styles.heroTag}>Interactive Smart Book</span>

        <h1 className={styles.heroTitle}>
          Master <em>Calculus</em>
          <br />
          Step by Step
        </h1>

        <p className={styles.heroSub}>
          Animated proofs, worked examples, and adaptive exercises covering
          every differentiation and integration technique — from first principles to advanced applications.
        </p>

        <div className={styles.heroActions}>
          <Link to="/differentiation" className="btn btn-primary">
            Start Differentiation →
          </Link>
          <Link to="/integration" className="btn btn-ghost">
            Jump to Integration
          </Link>
        </div>

        {/* Stats row */}
        <div className={styles.stats}>
          {[
            { val: FORMULAS.length,   label: 'Formulas'   },
            { val: EXERCISES.length,  label: 'Exercises'  },
            { val: totalChapters,     label: 'Chapters'   },
          ].map(s => (
            <div key={s.label} className={styles.statPill}>
              <span className={styles.statNum}>{s.val}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Progress bar ─────────────────────────── */}
      {totalCompleted > 0 && (
        <section className={styles.progressSection}>
          <ProgressBar
            value={totalCompleted}
            max={totalChapters}
            label={`${totalCompleted} / ${totalChapters} chapters completed`}
            color="var(--violet)"
          />
        </section>
      )}

      {/* ── Topic cards ──────────────────────────── */}
      <section className={styles.topics}>
        {TOPICS.map(topic => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </section>

      {/* ── Quick links ──────────────────────────── */}
      <section className={styles.quickLinks}>
        <h2 className={styles.sectionHead}>Quick Access</h2>
        <div className={styles.qlGrid}>
          {[
            { to: '/exercises',     icon: '📝', title: 'Exercises',    desc: `${EXERCISES.length} practice problems` },
            { to: '/formulas',      icon: '📐', title: 'Formula Sheet',desc: `${FORMULAS.length} formulas at a glance` },
            { to: '/progress',      icon: '📊', title: 'My Progress',  desc: `${totalScored} exercises scored` },
          ].map(q => (
            <Link key={q.to} to={q.to} className={styles.qlCard}>
              <span className={styles.qlIcon}>{q.icon}</span>
              <div>
                <div className={styles.qlTitle}>{q.title}</div>
                <div className={styles.qlDesc}>{q.desc}</div>
              </div>
              <span className={styles.qlArrow}>→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function TopicCard({ topic }) {
  return (
    <div className={styles.topicCard} style={{ '--tc': topic.color, '--tcs': topic.colorSoft }}>
      <div className={styles.tcGlow} aria-hidden />
      <div className={styles.tcHead}>
        <span className={styles.tcIcon}>{topic.icon}</span>
        <div>
          <h2 className={styles.tcTitle}>{topic.label}</h2>
          <p className={styles.tcDesc}>{topic.description}</p>
        </div>
      </div>

      <div className={styles.tcChapters}>
        {topic.chapters.map(ch => (
          <Link
            key={ch.id}
            to={`/${topic.id}/${ch.id}`}
            className={styles.chChip}
          >
            <span className={styles.chChipIcon}>{ch.icon}</span>
            {ch.label}
          </Link>
        ))}
      </div>

      <Link
        to={`/${topic.id}`}
        className={`btn ${topic.id === 'differentiation' ? 'btn-diff' : 'btn-integ'} ${styles.tcBtn}`}
      >
        Open {topic.label} →
      </Link>
    </div>
  );
}
