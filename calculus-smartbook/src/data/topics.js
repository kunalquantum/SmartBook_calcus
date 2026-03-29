export const TOPICS = [
  {
    id: 'differentiation',
    label: 'Differentiation',
    color: 'var(--violet)',
    colorSoft: 'rgba(124,111,255,0.12)',
    tag: 'tag-diff',
    icon: "d/dx",
    description: "Rates of change, slopes, and the fundamental rules of derivatives.",
    chapters: [
      { id: 'basic-rules',      label: 'Basic Rules',           icon: '∂' },
      { id: 'product-rule',     label: 'Product Rule',          icon: '·' },
      { id: 'quotient-rule',    label: 'Quotient Rule',         icon: '÷' },
      { id: 'chain-rule',       label: 'Chain Rule',            icon: '∘' },
      { id: 'trig-derivatives', label: 'Trig Derivatives',      icon: '~' },
      { id: 'exp-log',          label: 'Exp & Log',             icon: 'e' },
      { id: 'implicit',         label: 'Implicit Diff.',        icon: 'y' },
      { id: 'higher-order',     label: 'Higher-Order Deriv.',   icon: 'n' },
      { id: 'applications',     label: 'Applications',          icon: '↗' },
    ],
  },
  {
    id: 'integration',
    label: 'Integration',
    color: 'var(--pink)',
    colorSoft: 'rgba(240,98,146,0.12)',
    tag: 'tag-integ',
    icon: "∫",
    description: "Antiderivatives, area under curves, and the Fundamental Theorem.",
    chapters: [
      { id: 'basic-integrals',   label: 'Basic Integrals',      icon: '∫' },
      { id: 'substitution',      label: 'u-Substitution',       icon: 'u' },
      { id: 'by-parts',          label: 'Integration by Parts', icon: '⊗' },
      { id: 'trig-integrals',    label: 'Trig Integrals',       icon: '~' },
      { id: 'partial-fractions', label: 'Partial Fractions',    icon: '½' },
      { id: 'definite',          label: 'Definite Integrals',   icon: '[a,b]' },
      { id: 'improper',          label: 'Improper Integrals',   icon: '∞' },
      { id: 'applications',      label: 'Applications',         icon: '▭' },
    ],
  },
];

export function getTopic(id)   { return TOPICS.find(t => t.id === id); }
export function getChapter(topicId, chapterId) {
  return getTopic(topicId)?.chapters.find(c => c.id === chapterId);
}
