export function initInteractions() {
  const portrait = document.querySelector('#hero-root > .hero-portrait');
  if (portrait) initPortraitZoom(portrait);
  document.querySelectorAll('[data-project-tabs]').forEach(section => {
    const tablist = section.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const select = active => {
      tabs.forEach(tab => {
        const selected = tab === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
      });
    };

    select(tabs[0]);
    tablist.hidden = false;
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', event => {
        const next = {
          ArrowLeft: tabs[(index + tabs.length - 1) % tabs.length],
          ArrowRight: tabs[(index + 1) % tabs.length],
          Home: tabs[0],
          End: tabs.at(-1),
        }[event.key];
        if (!next) return;
        event.preventDefault();
        select(next);
        next.focus();
      });
    });
  });

  // Pointer-tracking spotlight glow on cards
  const cards = document.querySelectorAll('.card[data-spotlight]');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--pointer-x', `${x}%`);
      card.style.setProperty('--pointer-y', `${y}%`);
    });
  });
}

function initPortraitZoom(portrait) {
  const hero = portrait.closest('.hero');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reset = () => {
    portrait.classList.remove('is-portrait-near');
    portrait.style.removeProperty('--portrait-tilt-x');
    portrait.style.removeProperty('--portrait-tilt-y');
  };
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches) return;
    const { left, top, width, height } = portrait.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    if (x < -0.15 || x > 1.15 || y < -0.2 || y > 1.2) {
      reset();
      return;
    }
    portrait.style.setProperty('--portrait-tilt-x', `${((0.5 - y) * 11.5).toFixed(2)}deg`);
    portrait.style.setProperty('--portrait-tilt-y', `${((x - 0.5) * 11.52).toFixed(2)}deg`);
    portrait.classList.add('is-portrait-near');
  }, { passive: true });
  hero.addEventListener('pointerleave', reset);
  motion.addEventListener('change', reset);
}
