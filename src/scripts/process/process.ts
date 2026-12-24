import { prefersReducedMotion } from '../shared/environment';
import { gsap, REFRESH_PRIORITY } from '../shared/gsap';
import { ACTS, setInitialState } from './acts';
import type { ProcessElements } from './elements';
import { getProcessElements } from './elements';
import { drawFlour } from './flour';

const SCROLL_LENGTH_PX = 4600;
const STEP_LENGTH = 2;

function showStep({ steps, marks }: ProcessElements, time: number): void {
  const activeIndex = Math.min(steps.length - 1, Math.floor(time / STEP_LENGTH));
  steps.forEach((step, i) => {
    step.classList.toggle('is-active', i === activeIndex);
    step.classList.toggle('is-past', i < activeIndex);
  });
  marks.forEach((mark, i) => {
    mark.classList.toggle('is-done', i <= activeIndex);
  });
}

/** The scroll makes a pizza from scratch. Without animations the section is a plain list. */
export function initProcess(): void {
  if (prefersReducedMotion) return;
  const elements = getProcessElements();
  drawFlour(elements.flour);
  showStep(elements, 0);
  setInitialState(elements);

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: () => {
      showStep(elements, timeline.time());
    },
    scrollTrigger: {
      trigger: elements.root,
      pin: elements.stage,
      scrub: 0.6,
      end: `+=${SCROLL_LENGTH_PX}`,
      invalidateOnRefresh: true,
      refreshPriority: REFRESH_PRIORITY.process,
    },
  });
  for (const act of ACTS) act(timeline, elements);
}
