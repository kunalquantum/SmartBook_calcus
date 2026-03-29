// Every formula object:
// { id, topic, chapter, name, latex, description, example?, note? }

export const FORMULAS = [
  // ── DIFFERENTIATION ─────────────────────────────────────────
  // Basic Rules
  {
    id: 'd-const',    topic: 'differentiation', chapter: 'basic-rules',
    name: 'Constant Rule',
    latex: '\\frac{d}{dx}[c] = 0',
    description: 'The derivative of any constant is zero.',
    example: '\\frac{d}{dx}[7] = 0',
  },
  {
    id: 'd-power',    topic: 'differentiation', chapter: 'basic-rules',
    name: 'Power Rule',
    latex: '\\frac{d}{dx}[x^n] = nx^{n-1}',
    description: 'Multiply by the exponent, reduce the power by 1.',
    example: '\\frac{d}{dx}[x^5] = 5x^4',
  },
  {
    id: 'd-sum',      topic: 'differentiation', chapter: 'basic-rules',
    name: 'Sum / Difference Rule',
    latex: '\\frac{d}{dx}[f \\pm g] = f\'\\pm g\'',
    description: 'Derivatives distribute over addition and subtraction.',
  },
  {
    id: 'd-scalar',   topic: 'differentiation', chapter: 'basic-rules',
    name: 'Constant Multiple Rule',
    latex: '\\frac{d}{dx}[c \\cdot f] = c \\cdot f\'',
    description: 'Constants factor out of derivatives.',
    example: '\\frac{d}{dx}[5x^3] = 15x^2',
  },
  // Product Rule
  {
    id: 'd-product',  topic: 'differentiation', chapter: 'product-rule',
    name: 'Product Rule',
    latex: '\\frac{d}{dx}[fg] = f\'g + fg\'',
    description: 'Differentiate one factor at a time while holding the other constant.',
    example: '\\frac{d}{dx}[x^2 \\sin x] = 2x\\sin x + x^2 \\cos x',
    note: 'Mnemonic: "first d-second + second d-first"',
  },
  // Quotient Rule
  {
    id: 'd-quotient', topic: 'differentiation', chapter: 'quotient-rule',
    name: 'Quotient Rule',
    latex: '\\frac{d}{dx}\\!\\left[\\frac{f}{g}\\right] = \\frac{f\'g - fg\'}{g^2}',
    description: 'For a ratio of two functions.',
    example: '\\frac{d}{dx}\\!\\left[\\frac{x^2}{\\cos x}\\right] = \\frac{2x\\cos x + x^2\\sin x}{\\cos^2 x}',
    note: 'Mnemonic: "lo d-hi minus hi d-lo, over lo-squared"',
  },
  // Chain Rule
  {
    id: 'd-chain',    topic: 'differentiation', chapter: 'chain-rule',
    name: 'Chain Rule',
    latex: '\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)',
    description: 'Differentiate the outer function, then multiply by the derivative of the inner.',
    example: '\\frac{d}{dx}[\\sin(x^2)] = \\cos(x^2) \\cdot 2x',
  },
  {
    id: 'd-chain-leibniz', topic: 'differentiation', chapter: 'chain-rule',
    name: 'Chain Rule (Leibniz)',
    latex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}',
    description: 'Leibniz notation: the differentials "cancel".',
  },
  // Trig Derivatives
  {
    id: 'd-sin',  topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of sin',
    latex: '\\frac{d}{dx}[\\sin x] = \\cos x',
  },
  {
    id: 'd-cos',  topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of cos',
    latex: '\\frac{d}{dx}[\\cos x] = -\\sin x',
  },
  {
    id: 'd-tan',  topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of tan',
    latex: '\\frac{d}{dx}[\\tan x] = \\sec^2 x',
  },
  {
    id: 'd-csc',  topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of csc',
    latex: '\\frac{d}{dx}[\\csc x] = -\\csc x \\cot x',
  },
  {
    id: 'd-sec',  topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of sec',
    latex: '\\frac{d}{dx}[\\sec x] = \\sec x \\tan x',
  },
  {
    id: 'd-cot',  topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of cot',
    latex: '\\frac{d}{dx}[\\cot x] = -\\csc^2 x',
  },
  // Inverse trig
  {
    id: 'd-arcsin', topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of arcsin',
    latex: '\\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1-x^2}}',
  },
  {
    id: 'd-arccos', topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of arccos',
    latex: '\\frac{d}{dx}[\\arccos x] = -\\frac{1}{\\sqrt{1-x^2}}',
  },
  {
    id: 'd-arctan', topic: 'differentiation', chapter: 'trig-derivatives',
    name: 'Derivative of arctan',
    latex: '\\frac{d}{dx}[\\arctan x] = \\frac{1}{1+x^2}',
  },
  // Exp & Log
  {
    id: 'd-ex',   topic: 'differentiation', chapter: 'exp-log',
    name: 'Derivative of eˣ',
    latex: '\\frac{d}{dx}[e^x] = e^x',
    description: 'The exponential function is its own derivative.',
  },
  {
    id: 'd-ax',   topic: 'differentiation', chapter: 'exp-log',
    name: 'Derivative of aˣ',
    latex: '\\frac{d}{dx}[a^x] = a^x \\ln a',
  },
  {
    id: 'd-ln',   topic: 'differentiation', chapter: 'exp-log',
    name: 'Derivative of ln x',
    latex: '\\frac{d}{dx}[\\ln x] = \\frac{1}{x}',
  },
  {
    id: 'd-log',  topic: 'differentiation', chapter: 'exp-log',
    name: 'Derivative of logₐ x',
    latex: '\\frac{d}{dx}[\\log_a x] = \\frac{1}{x \\ln a}',
  },
  // Implicit
  {
    id: 'd-implicit', topic: 'differentiation', chapter: 'implicit',
    name: 'Implicit Differentiation',
    latex: '\\frac{d}{dx}[y^n] = n y^{n-1} \\frac{dy}{dx}',
    description: 'Differentiate both sides w.r.t. x; treat y as a function of x.',
    example: 'x^2 + y^2 = 1 \\implies 2x + 2y\\tfrac{dy}{dx} = 0',
  },
  // Higher-Order
  {
    id: 'd-higher', topic: 'differentiation', chapter: 'higher-order',
    name: 'Higher-Order Notation',
    latex: 'f^{(n)}(x) = \\frac{d^n f}{dx^n}',
    description: 'The nth derivative — apply differentiation n times.',
  },
  {
    id: 'd-leibniz-ho', topic: 'differentiation', chapter: 'higher-order',
    name: "Leibniz's Rule (nth Product)",
    latex: '(fg)^{(n)} = \\sum_{k=0}^{n} \\binom{n}{k} f^{(k)} g^{(n-k)}',
  },

  // ── INTEGRATION ─────────────────────────────────────────────
  // Basic
  {
    id: 'i-const',  topic: 'integration', chapter: 'basic-integrals',
    name: 'Constant Rule',
    latex: '\\int c\\,dx = cx + C',
  },
  {
    id: 'i-power',  topic: 'integration', chapter: 'basic-integrals',
    name: 'Power Rule',
    latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\neq -1',
    description: 'Add 1 to the exponent, divide by the new exponent.',
    example: '\\int x^4\\,dx = \\frac{x^5}{5} + C',
  },
  {
    id: 'i-recip',  topic: 'integration', chapter: 'basic-integrals',
    name: 'Reciprocal Rule',
    latex: '\\int \\frac{1}{x}\\,dx = \\ln|x| + C',
  },
  {
    id: 'i-ex',     topic: 'integration', chapter: 'basic-integrals',
    name: 'Exponential',
    latex: '\\int e^x\\,dx = e^x + C',
  },
  {
    id: 'i-ax',     topic: 'integration', chapter: 'basic-integrals',
    name: 'General Exponential',
    latex: '\\int a^x\\,dx = \\frac{a^x}{\\ln a} + C',
  },
  // Trig integrals
  {
    id: 'i-sin',    topic: 'integration', chapter: 'trig-integrals',
    name: '∫ sin x dx',
    latex: '\\int \\sin x\\,dx = -\\cos x + C',
  },
  {
    id: 'i-cos',    topic: 'integration', chapter: 'trig-integrals',
    name: '∫ cos x dx',
    latex: '\\int \\cos x\\,dx = \\sin x + C',
  },
  {
    id: 'i-tan',    topic: 'integration', chapter: 'trig-integrals',
    name: '∫ tan x dx',
    latex: '\\int \\tan x\\,dx = \\ln|\\sec x| + C',
  },
  {
    id: 'i-sec2',   topic: 'integration', chapter: 'trig-integrals',
    name: '∫ sec² x dx',
    latex: '\\int \\sec^2 x\\,dx = \\tan x + C',
  },
  {
    id: 'i-csc2',   topic: 'integration', chapter: 'trig-integrals',
    name: '∫ csc² x dx',
    latex: '\\int \\csc^2 x\\,dx = -\\cot x + C',
  },
  {
    id: 'i-sin2',   topic: 'integration', chapter: 'trig-integrals',
    name: 'sin² reduction',
    latex: '\\int \\sin^2 x\\,dx = \\frac{x}{2} - \\frac{\\sin 2x}{4} + C',
  },
  {
    id: 'i-cos2',   topic: 'integration', chapter: 'trig-integrals',
    name: 'cos² reduction',
    latex: '\\int \\cos^2 x\\,dx = \\frac{x}{2} + \\frac{\\sin 2x}{4} + C',
  },
  // Substitution
  {
    id: 'i-usub',   topic: 'integration', chapter: 'substitution',
    name: 'u-Substitution',
    latex: '\\int f(g(x))g\'(x)\\,dx = \\int f(u)\\,du',
    description: 'Set u = g(x), then du = g\'(x) dx.',
    example: '\\int 2x\\cos(x^2)\\,dx \\xrightarrow{u=x^2} \\int \\cos u\\,du = \\sin(x^2)+C',
  },
  // By Parts
  {
    id: 'i-byparts', topic: 'integration', chapter: 'by-parts',
    name: 'Integration by Parts',
    latex: '\\int u\\,dv = uv - \\int v\\,du',
    description: 'Choose u and dv using the LIATE priority.',
    note: 'LIATE: Logarithmic → Inverse trig → Algebraic → Trig → Exponential',
    example: '\\int x e^x\\,dx = xe^x - e^x + C',
  },
  // Partial Fractions
  {
    id: 'i-pf',     topic: 'integration', chapter: 'partial-fractions',
    name: 'Partial Fractions (distinct linear)',
    latex: '\\frac{P(x)}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}',
    description: 'Decompose a rational function into simpler fractions before integrating.',
  },
  {
    id: 'i-pf-rep', topic: 'integration', chapter: 'partial-fractions',
    name: 'Partial Fractions (repeated)',
    latex: '\\frac{P(x)}{(x-a)^2} = \\frac{A}{x-a} + \\frac{B}{(x-a)^2}',
  },
  // Definite
  {
    id: 'i-ftc1',   topic: 'integration', chapter: 'definite',
    name: 'Fundamental Theorem (Part 1)',
    latex: '\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)',
    description: 'Differentiation and integration are inverse operations.',
  },
  {
    id: 'i-ftc2',   topic: 'integration', chapter: 'definite',
    name: 'Fundamental Theorem (Part 2)',
    latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
    description: 'Evaluate a definite integral by finding an antiderivative.',
    example: '\\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = 9',
  },
  {
    id: 'i-props',  topic: 'integration', chapter: 'definite',
    name: 'Linearity of Integration',
    latex: '\\int_a^b [cf + g]\\,dx = c\\int_a^b f\\,dx + \\int_a^b g\\,dx',
  },
  // Improper
  {
    id: 'i-imp1',   topic: 'integration', chapter: 'improper',
    name: 'Improper (∞ upper limit)',
    latex: '\\int_a^\\infty f(x)\\,dx = \\lim_{t\\to\\infty}\\int_a^t f(x)\\,dx',
  },
  {
    id: 'i-imp2',   topic: 'integration', chapter: 'improper',
    name: 'Improper (discontinuity)',
    latex: '\\int_a^b f(x)\\,dx = \\lim_{t\\to c^-}\\int_a^t f\\,dx + \\lim_{t\\to c^+}\\int_t^b f\\,dx',
  },
];

export function getFormulas(topic, chapter) {
  return FORMULAS.filter(
    f => f.topic === topic && (!chapter || f.chapter === chapter)
  );
}

export function getFormula(id) {
  return FORMULAS.find(f => f.id === id);
}
