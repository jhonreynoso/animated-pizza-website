import { initHeader } from './header';
import { initHeadlines } from './headlines';
import { initMenu } from './menu/menu';
import { reloadOnMotionChange } from './shared/environment';
import { ScrollTrigger } from './shared/gsap';

initHeader();
initMenu();
initHeadlines();
reloadOnMotionChange();

// The scenes are measured again once everything that can move them is in place.
ScrollTrigger.sort();
void document.fonts.ready.then(() => {
  ScrollTrigger.refresh();
});
