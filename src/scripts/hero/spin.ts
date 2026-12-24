import { RADIANS_PER_DEGREE } from '../../lib/math';
import { prefersReducedMotion } from '../shared/environment';
import { gsap } from '../shared/gsap';
import type { HeroElements } from './elements';

const IDLE_SPEED_DEG_PER_MS = 0.007;
/** Share of the speed kept in each frame after letting go of the pizza. */
const FRICTION = 0.96;

export interface Spin {
  /** Rotation added by the transitions, on top of the constant spin. */
  boostDeg: number;
}

/** Shortest way from one angle to another, so crossing 180 degrees does not flip the pizza. */
function getAngleDelta(fromDeg: number, toDeg: number): number {
  return ((toDeg - fromDeg + 540) % 360) - 180;
}

function getPointerAngle(event: PointerEvent, pizza: HTMLElement): number {
  const box = pizza.getBoundingClientRect();
  const x = event.clientX - box.left - box.width / 2;
  const y = event.clientY - box.top - box.height / 2;
  return Math.atan2(y, x) / RADIANS_PER_DEGREE;
}

/** Slow constant spin. Dragging the pizza turns it and leaves it with some momentum. */
export function initSpin({ pizza, disc }: HeroElements, isHeroVisible: () => boolean): Spin {
  const spin: Spin = { boostDeg: 0 };
  let angleDeg = 0;
  let speedDeg = 0;
  let grabbedAtDeg: number | null = null;

  pizza.addEventListener('pointerdown', (event) => {
    grabbedAtDeg = getPointerAngle(event, pizza);
    pizza.setPointerCapture(event.pointerId);
  });
  pizza.addEventListener('pointermove', (event) => {
    if (grabbedAtDeg === null) return;
    const pointerDeg = getPointerAngle(event, pizza);
    speedDeg = getAngleDelta(grabbedAtDeg, pointerDeg);
    angleDeg += speedDeg;
    grabbedAtDeg = pointerDeg;
  });
  const release = () => {
    grabbedAtDeg = null;
  };
  pizza.addEventListener('pointerup', release);
  pizza.addEventListener('pointercancel', release);

  const rotateDisc = gsap.quickSetter(disc, 'rotation', 'deg') as (degrees: number) => void;
  gsap.ticker.add((_time, elapsedMs) => {
    if (!isHeroVisible()) return;
    if (grabbedAtDeg === null) {
      speedDeg *= FRICTION;
      angleDeg += speedDeg + (prefersReducedMotion ? 0 : elapsedMs * IDLE_SPEED_DEG_PER_MS);
    }
    rotateDisc(angleDeg + spin.boostDeg);
  });
  return spin;
}
