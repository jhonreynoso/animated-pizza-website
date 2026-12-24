import { getArcDotTransform } from '../../lib/progress-arc';
import { prefersReducedMotion } from '../shared/environment';
import { gsap } from '../shared/gsap';
import type { HeroElements } from './elements';

const SECONDS_PER_PIZZA = 4;
const REFILL_DURATION_SEC = 0.7;
/** The countdown stops as soon as the visitor scrolls away, in screens. */
const TOP_ZONE = 0.12;

export function isAtHeroTop(): boolean {
  return window.scrollY < window.innerHeight * TOP_ZONE && !document.hidden;
}

export interface Autoplay {
  isOn: () => boolean;
  setOn: (isOn: boolean) => void;
  /** Starts the countdown again if autoplay is on; if not, shows the arc full. */
  restart: () => void;
  /** Leaves the arc empty while the pizza changes. */
  reset: () => void;
}

interface AutoplayOptions {
  /** False while the intro or a transition is playing. */
  canCount: () => boolean;
  onElapsed: () => void;
}

/** Countdown to the next pizza, drawn as an arc that fills over the current one. */
export function createAutoplay(
  { announcement, arc, arcDot, autoplayButton }: HeroElements,
  { canCount, onElapsed }: AutoplayOptions,
): Autoplay {
  let isOn = false;
  let refill: gsap.core.Tween | undefined;
  const clock = { progress: 0 };

  const drawArc = () => {
    arc.style.strokeDashoffset = String(1 - clock.progress);
    arcDot.setAttribute('transform', getArcDotTransform(clock.progress));
  };
  const countdown = gsap.fromTo(
    clock,
    { progress: 0 },
    {
      progress: 1,
      duration: SECONDS_PER_PIZZA,
      ease: 'none',
      paused: true,
      onUpdate: drawArc,
      onComplete: onElapsed,
    },
  );

  const setOn = (nextIsOn: boolean) => {
    isOn = nextIsOn;
    autoplayButton.dataset.playing = String(isOn);
    autoplayButton.setAttribute('aria-label', isOn ? 'Pausar el avance' : 'Reproducir el avance');
    // Announcing a new pizza every few seconds would be noise for screen readers.
    announcement.setAttribute('aria-live', isOn ? 'off' : 'polite');
    if (!isOn) countdown.pause();
  };

  autoplayButton.addEventListener('click', () => {
    setOn(!isOn);
    if (isOn && canCount() && countdown.progress() >= 1) onElapsed();
  });

  gsap.ticker.add(() => {
    if (isOn && canCount() && countdown.progress() < 1) countdown.paused(!isAtHeroTop());
  });
  setOn(!prefersReducedMotion);

  return {
    isOn: () => isOn,
    setOn,
    restart: () => {
      if (isOn) {
        countdown.restart();
        return;
      }
      refill = gsap.fromTo(
        clock,
        { progress: 0 },
        {
          progress: 1,
          duration: prefersReducedMotion ? 0 : REFILL_DURATION_SEC,
          ease: 'power2.inOut',
          onUpdate: drawArc,
        },
      );
    },
    reset: () => {
      refill?.kill();
      countdown.pause(0);
      clock.progress = 0;
      drawArc();
    },
  };
}
