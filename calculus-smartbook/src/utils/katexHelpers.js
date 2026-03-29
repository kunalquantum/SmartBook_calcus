import katex from 'katex';

export function renderLatex(expr, displayMode = false) {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      trust: false,
    });
  } catch {
    return expr;
  }
}

export function inlineLatex(expr) {
  return renderLatex(expr, false);
}

export function displayLatex(expr) {
  return renderLatex(expr, true);
}
