import { NavLink } from 'react-router-dom';
import { useProgress } from '@hooks/useProgress';
import styles from './Sidebar.module.css';

export default function Sidebar({ topic }) {
  const { isComplete } = useProgress();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.topicLabel}>
        <span
          className={styles.topicIcon}
          style={{ color: topic.color }}
        >
          {topic.icon}
        </span>
        <span className={styles.topicName}>{topic.label}</span>
      </div>

      <nav className={styles.chapters}>
        {topic.chapters.map((ch) => {
          const done = isComplete(topic.id, ch.id);
          return (
            <NavLink
              key={ch.id}
              to={`/${topic.id}/${ch.id}`}
              className={({ isActive }) =>
                `${styles.chLink} ${isActive ? styles.active : ''} ${done ? styles.done : ''}`
              }
            >
              <span className={styles.chIcon}>{ch.icon}</span>
              <span className={styles.chLabel}>{ch.label}</span>
              {done && <span className={styles.check} aria-label="completed">✓</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
