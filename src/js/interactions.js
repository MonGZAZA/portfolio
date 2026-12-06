export function initInteractions() {
  const portrait = document.querySelector('#hero-root > .hero-portrait');
  if (portrait) initPortraitZoom(portrait, portrait.closest('.hero'));
  document.querySelectorAll('.rice-image').forEach(image => initPortraitZoom(image, image));
  initCertificatePreview();
  initProjectPageDetails();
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
  initRiceEventGallery();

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

function initRiceEventGallery() {
  const section = document.querySelector('[data-rice-events]');
  if (!section) return;
  const gallery = section.querySelector('#rice-event-gallery');
  const title = gallery.querySelector('h3');
  const titles = [...title.querySelectorAll('[data-gallery-title]')];
  const reset = gallery.querySelector('[data-event-gallery-reset]');
  const groups = [...gallery.querySelectorAll('[data-project-tabs]')];
  let current;
  const select = link => {
    current?.removeAttribute('aria-current');
    current = link;
    current?.setAttribute('aria-current', 'true');
    const id = `rice-gallery-${link?.dataset.eventGallery || 'all'}`;
    for (const group of groups) group.hidden = group.id !== id;
    for (const label of titles) label.hidden = label.dataset.galleryTitle !== id;
    reset.hidden = !link;
    if (link) document.getElementById(id).querySelector('[role="tab"]').click();
  };
  for (const link of section.querySelectorAll('[data-event-gallery]')) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(link);
      if (matchMedia('(max-width: 760px)').matches) {
        title.focus({ preventScroll: true });
        title.scrollIntoView({ block: 'start' });
      }
    });
  }
  reset.addEventListener('click', () => {
    const previous = current;
    select();
    previous?.focus();
  });
}

function initProjectPageDetails() {
  const study = document.querySelector('.rice-study, .vision-study');
  if (!study) return;
  const flip = study.querySelector('.rice-brochure-flip');
  if (flip) {
    const faces = flip.querySelectorAll('.rice-brochure-face');
    const labels = flip.querySelectorAll('.rice-brochure-action > span');
    flip.addEventListener('click', () => {
      const reversed = flip.classList.toggle('is-flipped');
      faces[0].setAttribute('aria-hidden', String(reversed));
      faces[1].setAttribute('aria-hidden', String(!reversed));
      labels[0].hidden = reversed;
      labels[1].hidden = !reversed;
    });
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const rules = study.querySelectorAll('.rice-citation, .rice-section, .rice-results, .rice-results > div, .rice-event + .rice-event, .rice-footer');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('rice-rule-drawn');
      observer.unobserve(target);
    }
  });
  for (const rule of rules) {
    rule.classList.add('rice-rule-pending');
    observer.observe(rule);
  }
}

function initCertificatePreview() {
  const dialog = document.querySelector('.rice-certificate-preview');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const body = dialog.querySelector('.rice-preview-body');
  const original = dialog.querySelector('.rice-preview-original');
  let trigger;

  document.querySelectorAll('.rice-certificate').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      original.href = link.href;
      const name = new URL(link.href).pathname.split('/').at(-1);
      const preview = document.createElement('img');
      preview.alt = document.getElementById(link.getAttribute('aria-labelledby').split(' ')[0]).textContent.trim();
      preview.src = link.dataset.certificatePreview || (name.endsWith('.pdf')
        ? `/media/rice-events/previews/${name.replace(/\.pdf$/, '.webp')}`
        : link.href);
      preview.addEventListener('load', () => preview.classList.add('rice-preview-loaded'), { once: true });
      preview.addEventListener('error', () => preview.remove(), { once: true });
      body.replaceChildren(preview);
      dialog.showModal();
    });
  });
  dialog.addEventListener('close', () => {
    body.replaceChildren();
    trigger?.focus({ preventScroll: true });
  });
}

function initPortraitZoom(portrait, hoverArea) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reset = () => {
    portrait.classList.remove('is-portrait-near');
    portrait.style.removeProperty('--portrait-tilt-x');
    portrait.style.removeProperty('--portrait-tilt-y');
  };
  hoverArea.addEventListener('pointermove', event => {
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
  hoverArea.addEventListener('pointerleave', reset);
  motion.addEventListener('change', reset);
}
