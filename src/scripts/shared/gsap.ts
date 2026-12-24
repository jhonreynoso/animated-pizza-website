import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Showing or hiding the address bar on a phone must not restart the pinned scenes.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Pinned scenes push everything below them, so ScrollTrigger must measure them from top to bottom.
 * Higher numbers are measured first.
 */
export const REFRESH_PRIORITY = {
  heroExit: 7,
  menu: 6,
  slice: 5,
  process: 3,
  closingEntrance: 1,
  closingRing: 0,
  reveal: -5,
} as const;

export { gsap, ScrollTrigger };
