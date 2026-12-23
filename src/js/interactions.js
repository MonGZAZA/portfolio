import { waitForImages } from './media-ready.js';
import { riceTestPredictions } from '../data/rice-test-predictions.js';

const panelForTab = tab => document.getElementById(tab.getAttribute('aria-controls'));

export function initInteractions() {
  const portrait = document.querySelector('#hero-root > .hero-portrait');
  if (portrait) initPortraitZoom(portrait, portrait.closest('.hero'));
  document.querySelectorAll('.rice-image').forEach(image => initPortraitZoom(image, image));
  initVisionStory();
  initVisionExerciseDemo();
  initProjectPageDetails();
  document.querySelectorAll('[data-project-tabs]').forEach(section => {
    const tablist = section.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    let selection = 0;
    const select = async active => {
      const request = ++selection;
      const panel = panelForTab(active);
      const images = [...panel.querySelectorAll('img')];
      if (images.some(image => !image.complete || image.loading === 'lazy')) {
        section.setAttribute('aria-busy', 'true');
        await waitForImages(images);
      }
      if (request !== selection) return;
      tabs.forEach(tab => {
        const selected = tab === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panelForTab(tab).querySelectorAll('video').forEach(video => {
          if (selected) video.play().catch(() => {});
          else video.pause();
        });
        panelForTab(tab).hidden = !selected;
      });
      section.removeAttribute('aria-busy');
    };

    tablist.hidden = false;
    const initialPanel = panelForTab(tabs[0]);
    if (!section.hidden && 'IntersectionObserver' in window) {
      initialPanel.setAttribute('data-pending-tab-image', '');
      const observer = new IntersectionObserver(async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        await waitForImages(initialPanel.querySelectorAll('img'));
        initialPanel.removeAttribute('data-pending-tab-image');
      });
      observer.observe(initialPanel);
    }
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

function initVisionExerciseDemo() {
  const video = document.querySelector('.vision-exercise-demo video');
  if (!video) return;
  const frame = video.parentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => frame.classList.toggle('is-playing', !video.paused && !video.ended && !video.error && !motion.matches);
  video.addEventListener('playing', sync);
  video.addEventListener('pause', sync);
  video.addEventListener('error', sync);
  if (motion.matches) { video.pause(); sync(); return; }
  const start = () => video.play().catch(sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else video.pause();
    }, { threshold: .1 }).observe(frame);
  } else start();
  sync();
}

function initVisionStory() {
  const story = document.querySelector('[data-vision-story]');
  if (!story) return;
  const steps = [...story.querySelectorAll('.vision-patient-flow > li')];
  const preview = story.querySelector('.vision-story-preview');
  let queued = false;
  const update = () => {
    queued = false;
    const line = Math.min(innerHeight * .45, preview.getBoundingClientRect().top + preview.offsetHeight / 2);
    let selected = 0;
    steps.forEach((step, index) => { if (step.getBoundingClientRect().top <= line) selected = index; });
    preview.dataset.step = String(selected);
    steps.forEach((step, index) => step.classList.toggle('is-current', index === selected));
    story.style.setProperty('--story-progress', `${selected / Math.max(1, steps.length - 1) * 100}%`);
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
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
    const id = `rice-gallery-${link?.dataset.eventGallery || 'all'}`;
    const group = document.getElementById(id);
    const tab = group.querySelector(link ? '[role="tab"]' : '[role="tab"][aria-selected="true"]');
    current?.removeAttribute('aria-current');
    current = link;
    current?.setAttribute('aria-current', 'true');
    for (const panel of groups) {
      if (panel !== group) panel.querySelectorAll('video').forEach(video => video.pause());
      panel.hidden = panel !== group;
    }
    for (const label of titles) label.hidden = label.dataset.galleryTitle !== id;
    reset.hidden = !link;
    const panel = panelForTab(tab);
    panel.querySelectorAll('video').forEach(video => video.play().catch(() => {}));
    waitForImages(panel.querySelectorAll('img')).then(() => panel.removeAttribute('data-pending-tab-image'));
    if (link) tab.click();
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
  initRicePredictionTooltip(study);
  for (const flip of study.querySelectorAll('.rice-brochure-flip')) {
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
  for (const chart of study.querySelectorAll('.rice-stratified-chart, .rice-prediction-chart')) {
    chart.classList.add('rice-chart-pending');
    const chartObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      chart.classList.replace('rice-chart-pending', 'rice-chart-playing');
      chartObserver.disconnect();
    }, { threshold: 0.15 });
    chartObserver.observe(chart);
  }
  const rules = study.querySelectorAll('.rice-citation, .rice-section, .rice-method-row:not(.rice-method-sampling), .rice-results, .rice-results > div, .rice-result-analysis, .rice-dataset, .rice-segmentation-details dl:not(.rice-training-split-counts) > div, .rice-event + .rice-event, .rice-footer');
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

function initRicePredictionTooltip(study) {
  const chart = study.querySelector('.rice-prediction-chart');
  const plot = chart?.querySelector('.rice-chart-plot');
  const tooltip = chart?.querySelector('.rice-chart-tooltip');
  if (!plot || !tooltip) return;
  const hover = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const hide = () => { tooltip.hidden = true; };
  plot.addEventListener('pointermove', event => {
    const hit = event.target.closest?.('.rice-chart-hit');
    if (event.pointerType !== 'mouse' || !hover.matches || !hit || chart.classList.contains('rice-chart-pending')) return hide();
    const index = Number(hit.dataset.sampleIndex);
    const sample = riceTestPredictions[index];
    if (!sample) return hide();
    const [measured, predicted] = sample;
    tooltip.querySelector('[data-tooltip-value="measured"]').textContent = `${measured.toFixed(2)}%`;
    tooltip.querySelector('[data-tooltip-value="predicted"]').textContent = `${predicted.toFixed(2)}%`;
    tooltip.querySelector('[data-tooltip-value="error"]').textContent = `${Math.abs(predicted - measured).toFixed(2)}%`;
    tooltip.hidden = false;
    const chartRect = chart.getBoundingClientRect();
    const x = event.clientX - chartRect.left;
    const y = event.clientY - chartRect.top;
    const right = x + 14;
    const left = right + tooltip.offsetWidth <= chartRect.width ? right : Math.max(0, x - tooltip.offsetWidth - 14);
    const top = event.clientY + tooltip.offsetHeight + 14 <= innerHeight ? y + 14 : y - tooltip.offsetHeight - 14;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  });
  plot.addEventListener('pointerleave', hide);
  hover.addEventListener('change', hide);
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
    const onHeadshot = portrait.querySelector('.home-headshot')?.contains(event.target);
    if (!onHeadshot && (x < -0.15 || x > 1.15 || y < -0.2 || y > 1.2)) {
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
