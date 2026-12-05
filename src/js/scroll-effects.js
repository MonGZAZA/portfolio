export function initScrollEffects() {
  const hasObserver = 'IntersectionObserver' in window;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsViewTimeline = CSS.supports(
    '(animation-timeline: view()) and (animation-range: entry)'
  );
  const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');

  if (hasObserver && !reducedMotion) {
    const itemObserver = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('has-entered');
        itemObserver.unobserve(target);
      }
    }, { rootMargin: '0px 0px -36px 0px', threshold: 0.08 });

    document.querySelectorAll('[data-reveal-first], [data-sequence] > *')
      .forEach(item => itemObserver.observe(item));
  }

  // Fallback for scroll-reveal when CSS view() timeline is unavailable
  if (hasObserver && !supportsViewTimeline && !reducedMotion) {
    const revealTargets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  // Fallback for reading progress bar + ambient parallax when scroll() timeline is unavailable
  if (!supportsScrollTimeline && !reducedMotion) {
    const progressEl = document.querySelector('.scroll-progress');
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    let ticking = false;

    const updateOnScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      if (progressEl) {
        progressEl.style.transform = `scaleX(${ratio})`;
      }

      parallaxEls.forEach((el) => {
        const speed = Number.parseFloat(el.dataset.parallax || '0');
        el.style.transform = `translate3d(0, ${window.scrollY * speed}px, 0)`;
      });

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();
  }

  return initJourneyProgress();
}

function initJourneyProgress() {
  const timeline = document.querySelector('.timeline');
  const yearLabel = document.querySelector('[data-active-year]');
  if (!timeline || !yearLabel) return () => {};

  const chapters = [...timeline.querySelectorAll('[data-year]')];
  const yearLinks = [...document.querySelectorAll('[data-jump-year]')];
  let activeChapter;
  let frame = 0;

  const refresh = () => {
    const readingLine = window.innerHeight * 0.43;
    const positions = chapters.map(chapter => chapter.getBoundingClientRect().top);
    let activeIndex = 0;
    for (let i = 1; i < positions.length; i++) {
      if (positions[i] > readingLine) break;
      activeIndex = i;
    }
    const nextChapter = chapters[activeIndex];
    if (nextChapter && nextChapter !== activeChapter) {
      activeChapter?.classList.remove('is-current');
      nextChapter.classList.add('is-current');
      const year = nextChapter.dataset.year;
      yearLabel.textContent = year;
      for (const link of yearLinks) {
        if (link.dataset.jumpYear === year) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
      activeChapter = nextChapter;
    }
    const distance = Math.max(0, Math.min(readingLine, positions[positions.length - 1]) - positions[0]);
    timeline.style.setProperty('--journey-progress', (distance || 0) + 'px');
  };

  const scheduleRefresh = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      refresh();
    });
  };
  window.addEventListener('scroll', scheduleRefresh, { passive: true });
  window.addEventListener('resize', scheduleRefresh);
  timeline.addEventListener('toggle', scheduleRefresh, true);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleRefresh).observe(timeline);
  return refresh;
}
