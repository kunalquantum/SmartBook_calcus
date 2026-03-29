import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const LINKS = [
  { to: '/',                  label: 'Home'        },
  { to: '/differentiation',   label: "d/dx"        },
  { to: '/integration',       label: '∫'           },
  { to: '/exercises',         label: 'Exercises'   },
  { to: '/formulas',          label: 'Formulas'    },
  { to: '/progress',          label: 'Progress'    },
];

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.logo}>
          <span className={styles.logoMath}>∂</span>
          <span className={styles.logoText}>CalcBook</span>
        </NavLink>

        <div className={styles.links}>
          {LINKS.slice(1).map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
