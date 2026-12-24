/** Same breakpoint as the compact layout in the styles. */
export const WIDE_QUERY = '(width >= 900px)';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const wide = window.matchMedia(WIDE_QUERY);

/** Fixed for the whole visit: see `reloadOnMotionChange`. */
export const prefersReducedMotion = reducedMotion.matches;

export const canHover = window.matchMedia('(hover: hover)').matches;

export function isCompact(): boolean {
  return !wide.matches;
}

/** The animated and the still page have different layouts, so switching starts the page again. */
export function reloadOnMotionChange(): void {
  reducedMotion.addEventListener('change', () => {
    window.location.reload();
  });
}

/** Tells whether an element is on screen, to stop work nobody can see. */
export function trackVisibility(element: Element): () => boolean {
  let isVisible = true;
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries.at(-1)?.isIntersecting ?? isVisible;
  });
  observer.observe(element);
  return () => isVisible;
}
