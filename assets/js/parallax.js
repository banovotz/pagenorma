// ============================================================================
// PARALLAX & SCROLL REVEAL (landing page)
// ============================================================================
// Elements marked with `data-parallax="speed"` translate vertically relative to
// their own section (negative speed = moves up as you scroll down). Elements
// marked with `data-reveal"` fade/slide in once they enter the viewport, with
// an optional stagger via the --reveal-delay custom property. The hero pace
// card's progress bar fills from near-empty to 100% as the hero scrolls past.
//
// The whole file bails out when the `js-effects` class is missing (JS disabled
// or prefers-reduced-motion: reduce) — in that case every element stays fully
// visible in its static position.
// ============================================================================

(function () {
  'use strict';

  if (!document.documentElement.classList.contains('js-effects')) return;

  const PARALLAX_SELECTOR = '[data-parallax]';
  const REVEAL_SELECTOR = '[data-reveal]';
  const HERO_PROGRESS_SELECTOR = '.hero-float-progress span';
  const HERO_PROGRESS_START = 0.08;
  const MOBILE_BREAKPOINT = 768;

  // --------------------------------------------------------------------------
  // Parallax & hero pace progress — rAF-throttled scroll, transform only
  // --------------------------------------------------------------------------

  let layers = [];
  let heroProgress = null;
  // Geometry is measured once per layout change, never during a scroll frame.
  let sectionMetrics = new Map();
  let frameRequested = false;
  let parallaxEnabled = window.innerWidth > MOBILE_BREAKPOINT;

  // Wait for a clean layout pass before reading geometry or observing reveal
  // targets (IntersectionObserver's initial check also needs layout). The head
  // script adds `js-effects` before this file runs; two frames guarantee that
  // the invalidation is flushed and neither operation forces a reflow.
  function scheduleMeasure(setupReveal) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        measureLayers();
        if (setupReveal) initReveal();
        requestScrollFrame();
      });
    });
  }

  // Measure each layer's position inside its section once (and on resize),
  // so the scroll handler only reads cached numbers.
  function measureLayers() {
    parallaxEnabled = window.innerWidth > MOBILE_BREAKPOINT;
    layers = Array.from(document.querySelectorAll(PARALLAX_SELECTOR)).map((el) => {
      const section = el.closest('section') || el.parentElement;
      return {
        el: el,
        speed: parseFloat(el.dataset.parallax) || 0,
        section: section
      };
    });

    // All layout reads happen here, together, before any transform writes.
    sectionMetrics = new Map();
    layers.forEach(({ section }) => {
      if (section && !sectionMetrics.has(section)) {
        sectionMetrics.set(section, {
          top: section.getBoundingClientRect().top + window.scrollY,
          height: section.offsetHeight || 1
        });
      }
    });

    // Cache the hero section's geometry for the scroll-linked pace bar.
    const heroSection = document.querySelector('.hero-section');
    const progressBar = document.querySelector(HERO_PROGRESS_SELECTOR);
    heroProgress = heroSection && progressBar ? {
      el: progressBar,
      top: heroSection.getBoundingClientRect().top + window.scrollY,
      height: heroSection.offsetHeight || window.innerHeight
    } : null;

    if (!parallaxEnabled) {
      // Mobile: drop all transforms, keep the static design.
      layers.forEach(({ el }) => { el.style.transform = ''; });
    }
  }

  function applyScrollEffects() {
    frameRequested = false;

    // Fill the pace bar from near-empty to 100% over the first 85% of the hero.
    if (heroProgress) {
      const span = Math.max(1, heroProgress.height * 0.85);
      const ratio = Math.max(0, Math.min(1, (window.scrollY - heroProgress.top) / span));
      const scale = HERO_PROGRESS_START + (1 - HERO_PROGRESS_START) * ratio;
      heroProgress.el.style.transform = 'scaleX(' + scale.toFixed(3) + ')';
    }

    if (!parallaxEnabled) return;

    const viewportHeight = window.innerHeight;
    const viewportMiddle = window.scrollY + viewportHeight / 2;

    // Write-only frame: every geometry value comes from the cached measurements.
    layers.forEach(({ el, speed, section }) => {
      const metrics = sectionMetrics.get(section);
      if (!metrics) return;
      // Distance of the section's middle from the viewport middle, normalised.
      const sectionMiddle = metrics.top + metrics.height / 2;
      const offset = (viewportMiddle - sectionMiddle) / (viewportHeight + metrics.height);
      // Clamp so layers don't fly off-screen.
      const translate = Math.max(-1, Math.min(1, offset)) * speed * viewportHeight;
      el.style.transform = 'translate3d(0,' + translate.toFixed(1) + 'px,0)';
    });
  }

  function requestScrollFrame() {
    if (!frameRequested) {
      frameRequested = true;
      requestAnimationFrame(applyScrollEffects);
    }
  }

  // --------------------------------------------------------------------------
  // Scroll reveal — IntersectionObserver, unobserve after first reveal
  // --------------------------------------------------------------------------

  function initReveal() {
    const targets = document.querySelectorAll(REVEAL_SELECTOR);
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    targets.forEach((el) => observer.observe(el));
  }

  // --------------------------------------------------------------------------
  // Init
  // --------------------------------------------------------------------------

  function init() {
    scheduleMeasure(true);

    window.addEventListener('scroll', requestScrollFrame, { passive: true });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => scheduleMeasure(false), 150);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
