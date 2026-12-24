import { getRefs } from './shared/dom';
import { prefersReducedMotion } from './shared/environment';
import { gsap, REFRESH_PRIORITY } from './shared/gsap';

const LINE_DELAY_SEC = 0.11;

/** Headlines marked with `reveal` rise line by line when they enter the screen. */
export function initHeadlines(): void {
  if (prefersReducedMotion) return;
  for (const headline of document.querySelectorAll('[data-reveal]')) {
    gsap.from(getRefs(headline, 'line'), {
      yPercent: 112,
      duration: 0.85,
      stagger: LINE_DELAY_SEC,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: headline,
        start: 'top 78%',
        refreshPriority: REFRESH_PRIORITY.reveal,
      },
    });
  }
}
