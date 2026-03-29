# 📐 Calculus Smart Book

An interactive, animated calculus learning app built with **Vite + React**.  
Covers every differentiation and integration technique with step-by-step animated proofs, formula cards, and adaptive exercises.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Animated step solver** | Click through each proof step with animated reveals |
| **Formula library** | 30+ formulas with expandable examples & notes |
| **Exercise bank** | 25+ MCQ + free-response questions with hints & solutions |
| **Progress tracking** | localStorage-backed chapter completion & score history |
| **KaTeX rendering** | Beautiful LaTeX math throughout |
| **Fully routed** | React Router v6 with per-chapter deep links |

---

## 🗂 Folder Structure

```
src/
├── pages/              # Route-level components
│   ├── Home.jsx
│   ├── Differentiation.jsx
│   ├── Integration.jsx
│   ├── Exercises.jsx
│   ├── FormulaSheet.jsx
│   └── Progress.jsx
│
├── modules/            # Topic/chapter modules
│   ├── differentiation/
│   └── integration/
│
├── components/
│   ├── common/         # Navbar, Sidebar, ProgressBar, Badge
│   ├── stepper/        # StepSolver, StepCard, StepDot
│   ├── formula/        # FormulaCard, FormulaGrid, MathRenderer
│   ├── exercises/      # ExerciseCard, MCQQuestion, InputQuestion, HintReveal, ScoreSummary
│   └── graph/          # FunctionPlot, AreaUnderCurve, TangentLine
│
├── data/               # Content (formulas, exercises, steps, topics)
├── hooks/              # useStepper, useExercise, useProgress, useTheme
├── context/            # ThemeContext, ProgressContext
├── utils/              # mathUtils, katexHelpers, storage, scoreUtils
└── styles/             # variables.css, animations.css
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## 📦 Key Dependencies

- **React 18** + **React Router v6** — UI & routing  
- **KaTeX** — LaTeX math rendering  
- **Framer Motion** — animation primitives  
- **Vite** — lightning-fast dev & build  

---

## ➕ Adding Content

### New formula
Edit `src/data/formulas.js` and add an object to the `FORMULAS` array.

### New worked example
Edit `src/data/steps.js` and add to `WORKED_EXAMPLES`.

### New exercise
Edit `src/data/exercises.js` and add to `EXERCISES`.

### New chapter
1. Add to `TOPICS` in `src/data/topics.js`
2. Add formulas/examples/exercises with the matching `chapter` id

---

## 🎨 Design System

All design tokens live in `src/styles/variables.css`.  
The app uses a dark-first palette with violet (differentiation) and pink (integration) as primary accents.
