// Each problem: { id, topic, chapter, title, problem, steps[] }
// Each step: { id, title, latex, explanation, highlight? }

export const WORKED_EXAMPLES = [
  // ── Differentiation ───────────────────────────────────────
  {
    id: 'ex-power-1',
    topic: 'differentiation', chapter: 'basic-rules',
    title: 'Power Rule Example',
    problem: '\\frac{d}{dx}\\left[3x^4 - 2x^2 + 7\\right]',
    steps: [
      {
        id: 's1', title: 'Identify each term',
        latex: '3x^4 \\quad -2x^2 \\quad +7',
        explanation: 'Split the polynomial — differentiate each term independently using the Sum Rule.',
      },
      {
        id: 's2', title: 'Apply Power Rule to 3x⁴',
        latex: '\\frac{d}{dx}[3x^4] = 3 \\cdot 4x^{4-1} = 12x^3',
        explanation: 'Multiply by the exponent (4), then reduce the exponent by 1.',
        highlight: true,
      },
      {
        id: 's3', title: 'Apply Power Rule to −2x²',
        latex: '\\frac{d}{dx}[-2x^2] = -2 \\cdot 2x^{2-1} = -4x',
        explanation: 'Same rule — multiply by 2, reduce exponent.',
        highlight: true,
      },
      {
        id: 's4', title: 'Constant term vanishes',
        latex: '\\frac{d}{dx}[7] = 0',
        explanation: 'The derivative of any constant is 0.',
      },
      {
        id: 's5', title: 'Combine results',
        latex: '\\boxed{12x^3 - 4x + 0 = 12x^3 - 4x}',
        explanation: 'Add the individual derivatives to get the final answer.',
        highlight: true,
      },
    ],
  },
  {
    id: 'ex-product-1',
    topic: 'differentiation', chapter: 'product-rule',
    title: 'Product Rule Example',
    problem: '\\frac{d}{dx}\\left[x^3 \\sin x\\right]',
    steps: [
      {
        id: 's1', title: 'Identify f and g',
        latex: 'f = x^3 \\qquad g = \\sin x',
        explanation: 'Label the two factors.',
      },
      {
        id: 's2', title: "Find f' and g'",
        latex: "f' = 3x^2 \\qquad g' = \\cos x",
        explanation: 'Differentiate each factor separately.',
        highlight: true,
      },
      {
        id: 's3', title: 'Apply Product Rule',
        latex: "(fg)' = f'g + fg'",
        explanation: 'The product rule formula.',
      },
      {
        id: 's4', title: 'Substitute',
        latex: '= 3x^2 \\cdot \\sin x + x^3 \\cdot \\cos x',
        explanation: 'Plug in f, g, f\', g\'.',
        highlight: true,
      },
      {
        id: 's5', title: 'Final Answer',
        latex: '\\boxed{3x^2 \\sin x + x^3 \\cos x}',
        explanation: 'This is already fully simplified.',
      },
    ],
  },
  {
    id: 'ex-chain-1',
    topic: 'differentiation', chapter: 'chain-rule',
    title: 'Chain Rule Example',
    problem: '\\frac{d}{dx}\\left[e^{x^2+1}\\right]',
    steps: [
      {
        id: 's1', title: 'Identify outer and inner functions',
        latex: 'f(u) = e^u, \\quad u = g(x) = x^2 + 1',
        explanation: 'The outer function is eˣ, the inner is x² + 1.',
      },
      {
        id: 's2', title: "Differentiate outer: f'(u)",
        latex: "f'(u) = e^u",
        explanation: 'eˣ is its own derivative.',
        highlight: true,
      },
      {
        id: 's3', title: "Differentiate inner: g'(x)",
        latex: "g'(x) = 2x",
        explanation: 'Power rule on x² + 1.',
        highlight: true,
      },
      {
        id: 's4', title: 'Apply Chain Rule',
        latex: "\\frac{d}{dx}[e^{x^2+1}] = e^{x^2+1} \\cdot 2x",
        explanation: "Multiply f'(g(x)) by g'(x).",
      },
      {
        id: 's5', title: 'Final Answer',
        latex: '\\boxed{2x e^{x^2+1}}',
        explanation: 'Conventionally write the coefficient first.',
        highlight: true,
      },
    ],
  },
  {
    id: 'ex-quotient-1',
    topic: 'differentiation', chapter: 'quotient-rule',
    title: 'Quotient Rule Example',
    problem: '\\frac{d}{dx}\\left[\\frac{x^2+1}{\\cos x}\\right]',
    steps: [
      {
        id: 's1', title: 'Label numerator (hi) and denominator (lo)',
        latex: 'f = x^2+1 \\qquad g = \\cos x',
        explanation: '"hi" = top function, "lo" = bottom function.',
      },
      {
        id: 's2', title: "Differentiate each",
        latex: "f' = 2x \\qquad g' = -\\sin x",
        highlight: true,
      },
      {
        id: 's3', title: 'Quotient Rule formula',
        latex: "\\frac{f'g - fg'}{g^2}",
        explanation: '"lo d-hi minus hi d-lo, over lo-squared".',
      },
      {
        id: 's4', title: 'Substitute',
        latex: '\\frac{2x \\cdot \\cos x - (x^2+1)(-\\sin x)}{\\cos^2 x}',
        highlight: true,
      },
      {
        id: 's5', title: 'Simplify numerator',
        latex: '\\boxed{\\frac{2x\\cos x + (x^2+1)\\sin x}{\\cos^2 x}}',
        explanation: 'Distribute the minus sign through −(x²+1)(−sin x).',
      },
    ],
  },
  // ── Integration ────────────────────────────────────────────
  {
    id: 'ex-basic-int-1',
    topic: 'integration', chapter: 'basic-integrals',
    title: 'Power Rule Integration',
    problem: '\\int \\left(4x^3 - 6x + 2\\right) dx',
    steps: [
      {
        id: 's1', title: 'Split into three integrals',
        latex: '\\int 4x^3\\,dx - \\int 6x\\,dx + \\int 2\\,dx',
        explanation: 'Linearity: integrate term by term.',
      },
      {
        id: 's2', title: 'Integrate 4x³',
        latex: '4 \\cdot \\frac{x^{3+1}}{3+1} = \\frac{4x^4}{4} = x^4',
        highlight: true,
      },
      {
        id: 's3', title: 'Integrate −6x',
        latex: '-6 \\cdot \\frac{x^{1+1}}{1+1} = -\\frac{6x^2}{2} = -3x^2',
        highlight: true,
      },
      {
        id: 's4', title: 'Integrate 2',
        latex: '\\int 2\\,dx = 2x',
      },
      {
        id: 's5', title: 'Add constant of integration',
        latex: '\\boxed{x^4 - 3x^2 + 2x + C}',
        explanation: 'Always add +C for indefinite integrals.',
        highlight: true,
      },
    ],
  },
  {
    id: 'ex-usub-1',
    topic: 'integration', chapter: 'substitution',
    title: 'u-Substitution Example',
    problem: '\\int 3x^2 \\cos(x^3)\\,dx',
    steps: [
      {
        id: 's1', title: 'Choose substitution',
        latex: 'u = x^3',
        explanation: 'Pick the "inside" function — the argument of cos.',
      },
      {
        id: 's2', title: 'Find du',
        latex: '\\frac{du}{dx} = 3x^2 \\implies du = 3x^2\\,dx',
        explanation: 'Differentiate u to find the differential du.',
        highlight: true,
      },
      {
        id: 's3', title: 'Rewrite in terms of u',
        latex: '\\int \\cos(x^3) \\cdot 3x^2\\,dx = \\int \\cos(u)\\,du',
        explanation: 'The 3x² dx matches du exactly — substitute!',
        highlight: true,
      },
      {
        id: 's4', title: 'Integrate in u',
        latex: '\\int \\cos(u)\\,du = \\sin(u) + C',
      },
      {
        id: 's5', title: 'Back-substitute',
        latex: '\\boxed{\\sin(x^3) + C}',
        explanation: 'Replace u with x³ to express the answer in x.',
        highlight: true,
      },
    ],
  },
  {
    id: 'ex-byparts-1',
    topic: 'integration', chapter: 'by-parts',
    title: 'Integration by Parts',
    problem: '\\int x e^x\\,dx',
    steps: [
      {
        id: 's1', title: 'LIATE: choose u and dv',
        latex: 'u = x \\qquad dv = e^x\\,dx',
        explanation: 'Algebraic (x) comes before Exponential in LIATE, so u = x.',
      },
      {
        id: 's2', title: 'Find du and v',
        latex: 'du = dx \\qquad v = e^x',
        highlight: true,
      },
      {
        id: 's3', title: 'Apply formula ∫u dv = uv − ∫v du',
        latex: '= x \\cdot e^x - \\int e^x\\,dx',
        explanation: 'Plug u, v, du into the by-parts formula.',
        highlight: true,
      },
      {
        id: 's4', title: 'Evaluate remaining integral',
        latex: '= x e^x - e^x',
      },
      {
        id: 's5', title: 'Final Answer',
        latex: '\\boxed{e^x(x - 1) + C}',
        explanation: 'Factor for a clean form.',
        highlight: true,
      },
    ],
  },
  {
    id: 'ex-definite-1',
    topic: 'integration', chapter: 'definite',
    title: 'Definite Integral (FTC)',
    problem: '\\int_1^3 (2x + 1)\\,dx',
    steps: [
      {
        id: 's1', title: 'Find the antiderivative F(x)',
        latex: 'F(x) = x^2 + x',
        explanation: '∫(2x + 1)dx = x² + x (omit +C for definite integrals).',
        highlight: true,
      },
      {
        id: 's2', title: 'Apply FTC Part 2',
        latex: '\\int_1^3 (2x+1)\\,dx = F(3) - F(1)',
        explanation: 'Evaluate F at the upper limit minus the lower limit.',
      },
      {
        id: 's3', title: 'Compute F(3)',
        latex: 'F(3) = (3)^2 + 3 = 9 + 3 = 12',
        highlight: true,
      },
      {
        id: 's4', title: 'Compute F(1)',
        latex: 'F(1) = (1)^2 + 1 = 1 + 1 = 2',
        highlight: true,
      },
      {
        id: 's5', title: 'Subtract',
        latex: '\\boxed{F(3) - F(1) = 12 - 2 = 10}',
        explanation: 'The area under 2x + 1 from x = 1 to x = 3 is 10.',
      },
    ],
  },
];

export function getExamples(topic, chapter) {
  return WORKED_EXAMPLES.filter(
    e => e.topic === topic && (!chapter || e.chapter === chapter)
  );
}

export function getExample(id) {
  return WORKED_EXAMPLES.find(e => e.id === id);
}
