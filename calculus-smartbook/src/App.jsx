import { Routes, Route } from 'react-router-dom';
import { ThemeProvider }    from '@context/ThemeContext';
import { ProgressProvider } from '@context/ProgressContext';
import Navbar           from '@components/common/Navbar';
import Home             from '@pages/Home';
import Differentiation  from '@pages/Differentiation';
import Integration      from '@pages/Integration';
import Exercises        from '@pages/Exercises';
import FormulaSheet     from '@pages/FormulaSheet';
import Progress         from '@pages/Progress';
import styles from './App.module.css';

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <div className={styles.app}>
          <Navbar />
          <div className={styles.content}>
            <Routes>
              <Route path="/"                         element={<Home />} />
              <Route path="/differentiation/*"        element={<Differentiation />} />
              <Route path="/integration/*"            element={<Integration />} />
              <Route path="/exercises"                element={<Exercises />} />
              <Route path="/formulas"                 element={<FormulaSheet />} />
              <Route path="/progress"                 element={<Progress />} />
            </Routes>
          </div>
        </div>
      </ProgressProvider>
    </ThemeProvider>
  );
}
