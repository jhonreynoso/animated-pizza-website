import { getRef, getRefs, getSection, itemAt } from './shared/dom';
import { prefersReducedMotion } from './shared/environment';
import { gsap, REFRESH_PRIORITY } from './shared/gsap';

const PINNED_SCROLL_PX = 700;

/** Side of the screen each pizza comes from, in the order of the ring. */
const ENTRY_DIRECTIONS = [
  { x: -1, y: 0 },
  { x: -0.6, y: -1 },
  { x: 0.6, y: -1 },
  { x: 1, y: 0 },
  { x: 0.6, y: 1 },
  { x: -0.6, y: 1 },
];

/** Pizzas roll in around the headline and keep turning while the section is pinned. */
export function initClosing(): void {
  if (prefersReducedMotion) return;
  const section = getSection('closing');

  gsap
    .timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'top top',
        scrub: 0.7,
        refreshPriority: REFRESH_PRIORITY.closingEntrance,
      },
    })
    .from(getRefs(section, 'ring-item'), {
      x: (i: number) => itemAt(ENTRY_DIRECTIONS, i).x * window.innerWidth * 0.45,
      y: (i: number) => itemAt(ENTRY_DIRECTIONS, i).y * window.innerHeight * 0.5,
      rotation: (i: number) => (i % 2 === 0 ? -320 : 320),
      stagger: 0.05,
      ease: 'power2.out',
    });

  gsap.fromTo(
    getRefs(section, 'ring-photo'),
    { rotation: 0 },
    {
      rotation: (i: number) => (i % 2 === 0 ? 110 : -110),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: getRef(section, 'stage'),
        end: `+=${PINNED_SCROLL_PX}`,
        scrub: 0.7,
        refreshPriority: REFRESH_PRIORITY.closingRing,
      },
    },
  );
}
