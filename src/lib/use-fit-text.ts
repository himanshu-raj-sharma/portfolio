'use client';

import { useCallback, useEffect, useState, type RefObject } from 'react';

/**
 * useFitText — size a block of display type so its longest line exactly
 * fills the container it lives in.
 *
 * Why this exists: the footer masthead used to size its display type with
 * `vw` units. `vw` knows nothing about how long the rendered text is and
 * nothing about the width of the box it has to fit inside — the card is
 * capped at `max-w-[1320px]` while `vw` keeps growing with the viewport.
 * A longer name therefore wrapped onto extra lines and spilled straight
 * out of the glass card.
 *
 * This hook measures the real advance width of every line marked with
 * `data-fit-line` and solves for the font size that makes the widest line
 * span the container exactly. The result is a masthead that cannot
 * overflow, whatever the name is and whatever the viewport is.
 *
 * Measured elements must:
 *   - live inside `containerRef`
 *   - carry the `data-fit-line` attribute
 *   - be rendered with `white-space: nowrap`, so the browser reports the
 *     natural text width instead of a box clamped to the container
 *
 * Returns the fitted font size in pixels, or `null` until the first
 * measurement lands — callers should keep a CSS fallback for that case.
 */
export function useFitText(containerRef: RefObject<HTMLElement | null>): number | null {
  const [fontSize, setFontSize] = useState<number | null>(null);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const available = container.clientWidth;
    if (!available) return;

    const lines = Array.from(container.querySelectorAll<HTMLElement>('[data-fit-line]'));
    if (!lines.length) return;

    // Advance widths scale linearly with the font size, so the ratio between
    // the painted width and the font size is a constant of the typeface —
    // one measurement pass is enough to solve for the fitted size.
    let widestEm = 0;
    for (const line of lines) {
      const current = parseFloat(getComputedStyle(line).fontSize);
      if (!current) continue;

      const range = document.createRange();
      range.selectNodeContents(line);
      const painted = range.getBoundingClientRect().width;
      if (!painted) continue;

      widestEm = Math.max(widestEm, painted / current);
    }
    if (!widestEm) return;

    const fitted = available / widestEm;
    if (fitted <= 0) return;

    setFontSize((prev) =>
      prev !== null && Math.abs(prev - fitted) < 0.5 ? prev : Math.floor(fitted),
    );
  }, [containerRef]);

  useEffect(() => {
    measure();

    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);

    // Web fonts land after the first paint and change every advance width,
    // so the fit has to be recomputed once they are ready.
    document.fonts.ready.then(() => measure()).catch(() => {});
    document.fonts.addEventListener('loadingdone', measure);

    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, [measure, containerRef]);

  return fontSize;
}
