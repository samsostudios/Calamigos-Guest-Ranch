import formHandler from 'src/forms/formHandler';

import parallaxImages from '$components/parallaxImages';
import loadComponent from '$utils/loadComponent';
import selfbook from '$utils/selfbook';
import skipperFix from '$utils/skipperFix';
import { initSmoothScroll } from '$utils/smoothScroll';

window.Webflow ||= [];
window.Webflow.push(() => {
  console.log('🌏 Calamigos Guest Ranch 🍃');

  // const bp = breakpoints();
  // console.log('[INFO]', bp);

  // document.addEventListener('click', (e) => {
  //   console.log('clicked', e.target);
  // });

  initSmoothScroll();
  skipperFix();
  parallaxImages();
  selfbook();
  formHandler();

  loadComponent('.component_consent', () => import('$utils/cookieConsent/cookieConsent'));
  loadComponent('.component_preloader', () => import('$components/preloader'));
  loadComponent('.component_menu', () => import('$components/menu'));
  loadComponent('.component_transition', () => import('$components/pageTransition'));
  loadComponent('[data-hero-parallax]', () => import('$components/heroParallax'));
  loadComponent('.component_slider-full', () => import('$components/sliderFade'));
  loadComponent('.component_slider-bento', () => import('$components/bentoSlider'));
  loadComponent('[data-slider-mini]', () => import('$components/miniSlider'));
  loadComponent('.component_pop-form', () => import('src/forms/formPopup'));
});
