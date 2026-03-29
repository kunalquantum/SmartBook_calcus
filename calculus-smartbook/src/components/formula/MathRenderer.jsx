import { useMemo } from 'react';
import { renderLatex } from '@utils/katexHelpers';

export default function MathRenderer({ latex, display = false, className = '' }) {
  const html = useMemo(() => renderLatex(latex, display), [latex, display]);
  return (
    <span
      className={className}
      style={{ display: display ? 'block' : 'inline' }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
