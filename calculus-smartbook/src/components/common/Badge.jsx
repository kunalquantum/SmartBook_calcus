import styles from './Badge.module.css';

export default function Badge({ children, color = 'violet', size = 'md' }) {
  return (
    <span className={`${styles.badge} ${styles[color]} ${styles[size]}`}>
      {children}
    </span>
  );
}
