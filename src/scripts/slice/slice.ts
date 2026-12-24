import cheeseStrands from '../../assets/images/cheese-strands.webp';
import { clamp01 } from '../../lib/math';
import { getSlicePose, toSliceTransform } from '../../lib/slice-geometry';
import { getCanvasContext, getRef, getSection } from '../shared/dom';
import { prefersReducedMotion } from '../shared/environment';
import { gsap, REFRESH_PRIORITY } from '../shared/gsap';
import { drawCheese } from './cheese';

const SCROLL_LENGTH_PX = 1900;
/** What the still page shows: the slice half way, with the cheese stretched. */
const STILL_PROGRESS = 0.5;
const HINT_FADE_START = 0.5;
const HINT_FADE_LENGTH = 0.25;

/** Returns a function that paints the scene at any point between 0 and 1. */
function createSliceScene(section: HTMLElement): (progress: number) => void {
  const slice = getRef(section, 'slice');
  const hint = getRef(section, 'hint');
  const context = getCanvasContext(getRef(section, 'cheese', HTMLCanvasElement));
  const strands = new Image();
  let currentProgress = 0;

  const paint = (progress: number) => {
    currentProgress = progress;
    const pose = getSlicePose(progress);
    slice.style.transform = toSliceTransform(pose);
    hint.style.setProperty('--hint-progress', String(clamp01(progress)));
    hint.style.opacity = String(1 - clamp01((progress - HINT_FADE_START) / HINT_FADE_LENGTH));

    context.resetTransform();
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    const hasGap = pose.pull >= 0.01;
    if (hasGap && strands.naturalWidth > 0) drawCheese(context, strands, pose, progress);
  };

  strands.addEventListener('load', () => {
    paint(currentProgress);
  });
  strands.src = cheeseStrands.src;
  return paint;
}

export function initSlice(): void {
  const section = getSection('slice');
  const paint = createSliceScene(section);
  if (prefersReducedMotion) {
    paint(STILL_PROGRESS);
    return;
  }
  paint(0);

  const scene = { progress: 0 };
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        pin: getRef(section, 'stage'),
        scrub: 0.5,
        end: `+=${SCROLL_LENGTH_PX}`,
        refreshPriority: REFRESH_PRIORITY.slice,
      },
    })
    .to(
      scene,
      {
        progress: 1,
        duration: 1,
        onUpdate: () => {
          paint(scene.progress);
        },
      },
      0.04,
    )
    .fromTo(getRef(section, 'pizza'), { rotation: -9 }, { rotation: 7, duration: 1.04 }, 0);
}
