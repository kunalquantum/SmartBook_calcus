// Exercise types: 'mcq' | 'input'
// MCQ: { id, type:'mcq', topic, chapter, difficulty, question, latex?, options[], answer }
// Input: { id, type:'input', topic, chapter, difficulty, question, latex?, answer, acceptedAnswers?, hint?, solution }

export const EXERCISES = [
  // ── DIFFERENTIATION ────────────────────────────────────
  // Basic Rules – MCQ
  {
    id: 'q-d-basic-1', type: 'mcq',
    topic: 'differentiation', chapter: 'basic-rules', difficulty: 1,
    question: 'What is the derivative of x⁷?',
    latex: '\\frac{d}{dx}\\left[x^7\\right] = ?',
    options: ['6x⁶', '7x⁶', '7x⁷', 'x⁶'],
    answer: '7x⁶',
    hint: 'Use the power rule: bring down the exponent, reduce by 1.',
    solution: '\\frac{d}{dx}[x^7] = 7x^{7-1} = 7x^6',
  },
  {
    id: 'q-d-basic-2', type: 'mcq',
    topic: 'differentiation', chapter: 'basic-rules', difficulty: 1,
    question: "What is d/dx[5x³ − 2x + 8]?",
    latex: '\\frac{d}{dx}\\left[5x^3 - 2x + 8\\right]',
    options: ['15x² − 2', '5x² − 2', '15x² + 8', '15x² − 2x'],
    answer: '15x² − 2',
    hint: 'Differentiate each term separately.',
    solution: '15x^2 - 2 + 0 = 15x^2 - 2',
  },
  {
    id: 'q-d-basic-3', type: 'input',
    topic: 'differentiation', chapter: 'basic-rules', difficulty: 2,
    question: 'Find the derivative.',
    latex: '\\frac{d}{dx}\\left[4x^{1/2}\\right]',
    answer: '2x^{-1/2}',
    acceptedAnswers: ['2x^(-1/2)', '2/sqrt(x)', '2x^{-0.5}'],
    hint: 'n = 1/2, so nx^{n−1} = (1/2)·4·x^{-1/2}',
    solution: '4 \\cdot \\tfrac{1}{2} x^{-1/2} = 2x^{-1/2}',
  },
  // Product Rule
  {
    id: 'q-d-prod-1', type: 'mcq',
    topic: 'differentiation', chapter: 'product-rule', difficulty: 2,
    question: 'Apply the Product Rule.',
    latex: '\\frac{d}{dx}\\left[x^2 \\ln x\\right]',
    options: ['2x ln x + x', '2x ln x + 1', 'x + ln x', '2 ln x'],
    answer: '2x ln x + x',
    hint: 'f = x², g = ln x; f\' = 2x, g\' = 1/x',
    solution: '2x \\ln x + x^2 \\cdot \\frac{1}{x} = 2x\\ln x + x',
  },
  {
    id: 'q-d-prod-2', type: 'mcq',
    topic: 'differentiation', chapter: 'product-rule', difficulty: 3,
    question: 'Differentiate using the Product Rule.',
    latex: '\\frac{d}{dx}\\left[e^x \\sin x\\right]',
    options: ['eˣ sin x + eˣ cos x', 'eˣ cos x', 'eˣ sin x − eˣ cos x', 'eˣ'],
    answer: 'eˣ sin x + eˣ cos x',
    hint: "f = eˣ (f' = eˣ), g = sin x (g' = cos x)",
    solution: 'e^x \\sin x + e^x \\cos x = e^x(\\sin x + \\cos x)',
  },
  // Quotient Rule
  {
    id: 'q-d-quot-1', type: 'mcq',
    topic: 'differentiation', chapter: 'quotient-rule', difficulty: 2,
    question: 'Use the Quotient Rule.',
    latex: '\\frac{d}{dx}\\left[\\frac{x^2}{x+1}\\right]',
    options: ['(x² + 2x)/(x+1)²', '2x/(x+1)', '(x²+2x+2)/(x+1)²', '2x/(x+1)²'],
    answer: '(x² + 2x)/(x+1)²',
    hint: 'f = x², g = x+1; f\'g − fg\' = 2x(x+1) − x²',
    solution: '\\frac{2x(x+1) - x^2}{(x+1)^2} = \\frac{x^2+2x}{(x+1)^2}',
  },
  // Chain Rule
  {
    id: 'q-d-chain-1', type: 'mcq',
    topic: 'differentiation', chapter: 'chain-rule', difficulty: 2,
    question: 'Apply the Chain Rule.',
    latex: '\\frac{d}{dx}\\left[(3x+1)^4\\right]',
    options: ['4(3x+1)³', '12(3x+1)³', '4(3x+1)⁴', '12(3x)³'],
    answer: '12(3x+1)³',
    hint: 'Outer: u⁴ → 4u³; inner: 3x+1 → 3',
    solution: '4(3x+1)^3 \\cdot 3 = 12(3x+1)^3',
  },
  {
    id: 'q-d-chain-2', type: 'mcq',
    topic: 'differentiation', chapter: 'chain-rule', difficulty: 3,
    question: 'Find the derivative.',
    latex: '\\frac{d}{dx}\\left[\\ln(\\sin x)\\right]',
    options: ['cot x', 'tan x', '−cot x', '1/sin x'],
    answer: 'cot x',
    hint: 'Outer: ln u → 1/u; inner: sin x → cos x',
    solution: '\\frac{1}{\\sin x} \\cdot \\cos x = \\cot x',
  },
  // Trig
  {
    id: 'q-d-trig-1', type: 'mcq',
    topic: 'differentiation', chapter: 'trig-derivatives', difficulty: 1,
    question: 'What is the derivative of tan x?',
    options: ['sec x', 'sec²x', '−csc²x', 'cot x'],
    answer: 'sec²x',
    solution: '\\frac{d}{dx}[\\tan x] = \\sec^2 x',
  },
  {
    id: 'q-d-trig-2', type: 'mcq',
    topic: 'differentiation', chapter: 'trig-derivatives', difficulty: 2,
    question: 'Find the derivative.',
    latex: '\\frac{d}{dx}[\\sin^2 x]',
    options: ['2 sin x', 'cos²x', 'sin 2x', '2 cos x'],
    answer: 'sin 2x',
    hint: 'Use the Chain Rule: outer = u², inner = sin x',
    solution: '2\\sin x \\cdot \\cos x = \\sin 2x',
  },
  // Exp & Log
  {
    id: 'q-d-exp-1', type: 'mcq',
    topic: 'differentiation', chapter: 'exp-log', difficulty: 1,
    question: 'What is the derivative of e^(3x)?',
    options: ['e^(3x)', '3e^(3x)', 'e^(3x)/3', '3xe^(3x)'],
    answer: '3e^(3x)',
    hint: 'Chain rule: outer eˣ, inner 3x → 3',
    solution: 'e^{3x} \\cdot 3 = 3e^{3x}',
  },
  {
    id: 'q-d-exp-2', type: 'input',
    topic: 'differentiation', chapter: 'exp-log', difficulty: 2,
    question: 'Find the derivative.',
    latex: '\\frac{d}{dx}[\\ln(x^2 + 4)]',
    answer: '2x/(x^2+4)',
    hint: 'Chain rule: outer ln u → 1/u, inner x²+4 → 2x',
    solution: '\\frac{1}{x^2+4} \\cdot 2x = \\frac{2x}{x^2+4}',
  },

  // ── INTEGRATION ────────────────────────────────────────
  // Basic
  {
    id: 'q-i-basic-1', type: 'mcq',
    topic: 'integration', chapter: 'basic-integrals', difficulty: 1,
    question: 'Evaluate the integral.',
    latex: '\\int x^5\\,dx',
    options: ['x⁶/6 + C', '5x⁴ + C', 'x⁶ + C', '6x⁶ + C'],
    answer: 'x⁶/6 + C',
    solution: '\\frac{x^{5+1}}{5+1} + C = \\frac{x^6}{6} + C',
  },
  {
    id: 'q-i-basic-2', type: 'mcq',
    topic: 'integration', chapter: 'basic-integrals', difficulty: 1,
    question: 'Evaluate.',
    latex: '\\int \\frac{1}{x}\\,dx',
    options: ['1/x² + C', 'ln x + C', 'ln|x| + C', '−1/x + C'],
    answer: 'ln|x| + C',
    solution: '\\int \\frac{1}{x}\\,dx = \\ln|x| + C',
  },
  {
    id: 'q-i-basic-3', type: 'input',
    topic: 'integration', chapter: 'basic-integrals', difficulty: 2,
    question: 'Evaluate the integral.',
    latex: '\\int (6x^2 + 4x - 1)\\,dx',
    answer: '2x^3+2x^2-x+C',
    hint: 'Integrate term by term using the power rule.',
    solution: '2x^3 + 2x^2 - x + C',
  },
  // u-sub
  {
    id: 'q-i-usub-1', type: 'mcq',
    topic: 'integration', chapter: 'substitution', difficulty: 2,
    question: 'Use u-substitution.',
    latex: '\\int 4x(x^2+1)^3\\,dx',
    options: ['(x²+1)⁴ + C', '(x²+1)⁴/2 + C', '4x(x²+1)⁴ + C', '(x²+1)⁴/4 + C'],
    answer: '(x²+1)⁴/2 + C',
    hint: 'Let u = x²+1, du = 2x dx; so 4x dx = 2 du',
    solution: '\\int 4x(x^2+1)^3 dx \\xrightarrow{u=x^2+1} 2\\int u^3 du = \\frac{u^4}{2} + C = \\frac{(x^2+1)^4}{2}+C',
  },
  {
    id: 'q-i-usub-2', type: 'mcq',
    topic: 'integration', chapter: 'substitution', difficulty: 3,
    question: 'Evaluate.',
    latex: '\\int \\frac{\\ln x}{x}\\,dx',
    options: ['(ln x)² + C', '(ln x)²/2 + C', '1/x + C', 'ln x + C'],
    answer: '(ln x)²/2 + C',
    hint: 'Let u = ln x, du = 1/x dx',
    solution: '\\int u\\,du = \\frac{u^2}{2}+C = \\frac{(\\ln x)^2}{2}+C',
  },
  // By Parts
  {
    id: 'q-i-byparts-1', type: 'mcq',
    topic: 'integration', chapter: 'by-parts', difficulty: 3,
    question: 'Use integration by parts.',
    latex: '\\int x \\cos x\\,dx',
    options: ['sin x − x cos x + C', 'x sin x + cos x + C', 'x sin x − cos x + C', 'sin x + C'],
    answer: 'x sin x + cos x + C',
    hint: 'u = x (du = dx), dv = cos x dx (v = sin x)',
    solution: 'x\\sin x - \\int \\sin x\\,dx = x\\sin x + \\cos x + C',
  },
  // Trig integrals
  {
    id: 'q-i-trig-1', type: 'mcq',
    topic: 'integration', chapter: 'trig-integrals', difficulty: 1,
    question: 'Evaluate.',
    latex: '\\int \\sec^2 x\\,dx',
    options: ['sec x tan x + C', 'tan x + C', '−cot x + C', '2 sec x + C'],
    answer: 'tan x + C',
    solution: '\\int \\sec^2 x\\,dx = \\tan x + C',
  },
  // Definite
  {
    id: 'q-i-def-1', type: 'mcq',
    topic: 'integration', chapter: 'definite', difficulty: 2,
    question: 'Evaluate the definite integral.',
    latex: '\\int_0^2 3x^2\\,dx',
    options: ['6', '8', '12', '4'],
    answer: '8',
    hint: 'Antiderivative is x³; evaluate at 2 and 0.',
    solution: '[x^3]_0^2 = 8 - 0 = 8',
  },
  {
    id: 'q-i-def-2', type: 'input',
    topic: 'integration', chapter: 'definite', difficulty: 3,
    question: 'Find the exact value.',
    latex: '\\int_1^e \\frac{1}{x}\\,dx',
    answer: '1',
    hint: 'Antiderivative of 1/x is ln|x|; evaluate ln(e) − ln(1).',
    solution: '[\\ln x]_1^e = \\ln e - \\ln 1 = 1 - 0 = 1',
  },
  // Improper
  {
    id: 'q-i-imp-1', type: 'mcq',
    topic: 'integration', chapter: 'improper', difficulty: 3,
    question: 'Does this integral converge? If yes, find its value.',
    latex: '\\int_1^\\infty \\frac{1}{x^2}\\,dx',
    options: ['Diverges', '1', '2', '0'],
    answer: '1',
    hint: 'Antiderivative is −1/x; take the limit as t → ∞.',
    solution: '[-1/x]_1^\\infty = 0 - (-1) = 1',
  },
];

export function getExercises(topic, chapter, difficulty) {
  return EXERCISES.filter(e =>
    e.topic === topic &&
    (!chapter || e.chapter === chapter) &&
    (!difficulty || e.difficulty === difficulty)
  );
}

export function getExercise(id) {
  return EXERCISES.find(e => e.id === id);
}
