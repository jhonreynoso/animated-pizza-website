import { initBuilder } from './builder/builder';
import { initClosing } from './closing';
import { initCravings } from './cravings';
import { initHeader } from './header';
import { initHeadlines } from './headlines';
import { initHero } from './hero/hero';
import { initMenu } from './menu/menu';
import { initProcess } from './process/process';
import { reloadOnMotionChange } from './shared/environment';
import { ScrollTrigger } from './shared/gsap';
import { initSlice } from './slice/slice';

const header = initHeader();
const menu = initMenu();
initHero({ header, createMenuPreview: menu.createPreview });
initSlice();
initBuilder();
initProcess();
initCravings();
initClosing();
initHeadlines();
reloadOnMotionChange();

// The scenes are measured again once everything that can move them is in place.
ScrollTrigger.sort();
void document.fonts.ready.then(() => {
  ScrollTrigger.refresh();
});
