import { prepareImagePixels } from './image-reveal-pixels.js';
import { playWaveformLabel } from './intro-reveal.js';

const duration = Math.round(1400 / 1.3);
const maxActive = 2;

function canvasFor(width, height, className = '') {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.className = className;
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}

function prepareAwardLogoPixels(photo) {
  const side = 120;
  const tile = canvasFor(side, side);
  const context = tile.getContext('2d');
  const style = getComputedStyle(photo);
  const padding = parseFloat(style.paddingLeft) * side / photo.offsetWidth;
  const scale = (side - 2 * padding) / Math.max(photo.naturalWidth, photo.naturalHeight);
  const width = photo.naturalWidth * scale;
  const height = photo.naturalHeight * scale;

  context.fillStyle = style.backgroundColor;
  context.fillRect(0, 0, side, side);
  context.drawImage(photo, (side - width) / 2, (side - height) / 2, width, height);
  return prepareImagePixels(tile, canvasFor);
}

function playImageReveal(frame, photo, { photo: source, mosaic: pixels, mosaicAlpha, revealTimes }, onFinish, revealDuration = duration) {
  const mosaic = canvasFor(pixels.width, pixels.height, 'image-reveal-mosaic');
  const tiles = canvasFor(source.width, source.height, 'image-reveal-tiles');
  const mosaicContext = mosaic.getContext('2d');
  const tileContext = tiles.getContext('2d');
  if (!mosaicContext || !tileContext) return;

  const sourcePixels = new Uint32Array(source.data.buffer);
  const tileImage = tileContext.createImageData(tiles.width, tiles.height);
  const tilePixels = new Uint32Array(tileImage.data.buffer);

  const tileSize = Math.max(6, Math.round(Math.max(tiles.width, tiles.height) / 34));
  const order = [];
  for (let y = 0; y < tiles.height; y += tileSize) {
    for (let x = 0; x < tiles.width; x += tileSize) order.push({ x, y });
  }
  for (let index = order.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }

  const { objectFit, objectPosition, borderRadius } = getComputedStyle(photo);
  for (const canvas of [mosaic, tiles]) {
    canvas.style.objectFit = objectFit;
    canvas.style.objectPosition = objectPosition;
    canvas.style.borderRadius = borderRadius;
  }
  frame.append(mosaic, tiles);
  frame.classList.add('is-image-revealing');
  const photoFade = photo.animate([{ opacity: 0 }, { opacity: 1 }], {
    delay: revealDuration * 0.76,
    duration: revealDuration * 0.24,
    easing: 'ease-in-out',
    fill: 'both',
  });
  mosaic.animate([{ opacity: 1 }, { opacity: 0 }], {
    delay: revealDuration * 0.76,
    duration: revealDuration * 0.24,
    fill: 'both',
  });

  let request;
  let nextTile = 0;
  let mosaicComplete = false;
  let finished = false;
  let lastPaint = -Infinity;
  const start = performance.now();
  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(request);
    mosaic.remove();
    tiles.remove();
    frame.classList.remove('is-image-revealing');
    onFinish();
    photoFade.cancel();
  };
  const paint = now => {
    const progress = Math.max(0, (now - start) / revealDuration);
    if (progress >= 1) return finish();
    request = requestAnimationFrame(paint);
    // Pixel steps read well at 30 Hz, and this leaves time for scrolling and text.
    if (now - lastPaint < 32) return;
    lastPaint = now;

    if (!mosaicComplete) {
      for (let index = 0; index < revealTimes.length; index++) {
        const visibility = Math.min(1, Math.max(0, (progress - revealTimes[index]) / 0.035));
        pixels.data[index * 4 + 3] = visibility * mosaicAlpha[index];
      }
      mosaicContext.putImageData(pixels, 0, 0);
      mosaicComplete = progress >= 0.365;
    }
    const tileCount = Math.min(order.length, Math.floor((progress - 0.4) / 0.54 * order.length));
    const previousTile = nextTile;
    while (nextTile < tileCount) {
      const { x, y } = order[nextTile++];
      const width = Math.min(tileSize, tiles.width - x);
      const height = Math.min(tileSize, tiles.height - y);
      for (let row = y; row < y + height; row++) {
        const start = row * tiles.width + x;
        tilePixels.set(sourcePixels.subarray(start, start + width), start);
      }
    }
    if (nextTile > previousTile) tileContext.putImageData(tileImage, 0, 0);
  };
  request = requestAnimationFrame(paint);
  return finish;
}

function imagePixelLoader() {
  if (!window.Worker || !window.OffscreenCanvas || !window.createImageBitmap) {
    return async photo => prepareImagePixels(photo, canvasFor);
  }
  let worker;
  try {
    worker = new Worker(new URL('./image-reveal-worker.js', import.meta.url), { type: 'module' });
  } catch {
    return async photo => prepareImagePixels(photo, canvasFor);
  }
  const jobs = new Map();
  let nextId = 0;
  let failed = false;
  worker.addEventListener('message', ({ data: { id, pixels } }) => {
    jobs.get(id)?.(pixels);
    jobs.delete(id);
  });
  const stopWorker = () => {
    failed = true;
    for (const resolve of jobs.values()) resolve(undefined);
    jobs.clear();
    worker.terminate();
  };
  worker.addEventListener('error', stopWorker, { once: true });
  worker.addEventListener('messageerror', stopWorker, { once: true });
  return async photo => {
    if (failed) return;
    const bitmap = await createImageBitmap(photo);
    if (failed) {
      bitmap.close();
      return;
    }
    return new Promise(resolve => {
      const id = ++nextId;
      jobs.set(id, resolve);
      try {
        worker.postMessage({ id, bitmap }, [bitmap]);
      } catch {
        bitmap.close();
        stopWorker();
      }
    });
  };
}

function revealImageGroup(group, loadPixels, motion) {
  const title = group.hasAttribute('data-reveal-after-title')
    ? group.closest('header')?.querySelector('[data-intro-media-gate]')
    : null;
  const waitForText = () => {
    const pending = () => title?.matches('.intro-signal:not(.waveform-title-ready)');
    if (!pending()) return Promise.resolve();
    return new Promise(resolve => {
      const gate = new MutationObserver(() => {
        if (pending()) return;
        gate.disconnect();
        resolve();
      });
      gate.observe(title, { attributes: true, attributeFilter: ['class'] });
    });
  };
  const photos = [...group.querySelectorAll('img')];
  group.classList.add('is-image-pending');
  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const [pixels] = await Promise.all([
      Promise.allSettled(photos.map(async photo => {
        if (photo.loading === 'lazy') photo.loading = 'eager';
        await photo.decode();
        return loadPixels(photo);
      })),
      waitForText(),
    ]);
    requestAnimationFrame(() => {
      group.classList.remove('is-image-pending');
      if (motion.matches || document.hidden) return;
      photos.forEach((photo, index) => {
        const frame = photo.parentElement;
        const prepared = pixels[index];
        if (prepared.status !== 'fulfilled' || !prepared.value) return;
        const settle = () => frame.classList.remove('is-image-pending');
        frame.classList.add('is-image-pending');
        try {
          if (!playImageReveal(frame, photo, prepared.value, settle)) settle();
        } catch {
          settle();
        }
      });
    });
  }, { threshold: 0.08 });
  observer.observe(group);
}

function revealRiceWorkflow(group, loadPixels, motion) {
  const steps = [...group.children];
  const copy = group.closest('.rice-app-copy');
  let stopped = false;
  let finishActive;
  let deadline;
  let visible = false;
  let started = false;
  const workflowDuration = 1200;
  const imageDuration = 112;
  const labelDuration = 68;
  const arrowDuration = 32;

  const play = run => new Promise(resolve => {
    finishActive = run(resolve);
    if (!finishActive) resolve();
  }).finally(() => { finishActive = undefined; });

  const finish = () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(deadline);
    observer.disconnect();
    copyObserver.disconnect();
    finishActive?.();
    group.classList.remove('is-workflow-pending');
    document.removeEventListener('visibilitychange', stopWhenHidden);
    motion.removeEventListener('change', stopWhenReduced);
  };
  const stopWhenHidden = () => { if (document.hidden) finish(); };
  const stopWhenReduced = () => { if (motion.matches) finish(); };

  const start = async () => {
    if (started || stopped || !visible ||
        copy?.matches('.is-waveform-pending, .intro-signal:not(.waveform-text-ready)')) return;
    started = true;
    observer.disconnect();
    copyObserver.disconnect();
    try {
      const images = steps.map(step => step.querySelector('img'));
      const pixels = await Promise.allSettled(images.map(async photo => {
        photo.loading = 'eager';
        await photo.decode();
        return loadPixels(photo);
      }));
      if (stopped) return;
      deadline = setTimeout(finish, workflowDuration);
      for (const [index, step] of steps.entries()) {
        if (stopped) return;
        const photo = images[index];
        const label = step.querySelector('[data-waveform-text]');
        const arrow = step.querySelector('.rice-flow-arrow');
        step.dataset.workflowStage = 'image';
        const prepared = pixels[index];
        if (prepared.status === 'fulfilled' && prepared.value) {
          await play(done => playImageReveal(photo.parentElement, photo, prepared.value, done, imageDuration));
        }
        if (stopped) return;
        step.dataset.workflowStage = 'label';
        await play(done => playWaveformLabel(step, label, done, labelDuration));
        if (stopped) return;
        if (arrow) {
          step.dataset.workflowStage = 'arrow';
          await play(done => {
            const animation = arrow.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: arrowDuration,
              easing: 'ease-out',
              fill: 'both',
            });
            animation.finished.then(done, done);
            return () => animation.finish();
          });
        }
        step.dataset.workflowStage = 'done';
      }
    } finally {
      finish();
    }
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    void start();
  }, { threshold: 0.08 });
  const copyObserver = new MutationObserver(() => { void start(); });
  if (copy) copyObserver.observe(copy, { attributes: true, attributeFilter: ['class'] });
  group.classList.add('is-workflow-pending');
  observer.observe(group);
  document.addEventListener('visibilitychange', stopWhenHidden);
  motion.addEventListener('change', stopWhenReduced);
}

function revealProjectCovers(group, heading, loadPixels, motion) {
  const photos = [...group.querySelectorAll('.project-screen-pair img')];
  const frames = photos.map(photo => {
    const frame = document.createElement('div');
    frame.className = 'image-reveal-frame is-image-pending';
    photo.before(frame);
    frame.append(photo);
    return frame;
  });
  let visible = false;
  let ready = false;
  let started = false;
  let pixels;
  const finishers = [];
  const headingReady = () => !heading?.classList.contains('intro-signal') || heading.classList.contains('waveform-text-ready');
  const start = () => {
    if (started || !visible || !ready || !headingReady() || document.hidden) return;
    started = true;
    observer.disconnect();
    headingObserver.disconnect();
    requestAnimationFrame(() => {
      photos.forEach((photo, index) => {
        const frame = frames[index];
        const settle = () => frame.classList.remove('is-image-pending');
        if (motion.matches || document.hidden || pixels[index].status !== 'fulfilled' || !pixels[index].value) return settle();
        try {
          const finish = playImageReveal(frame, photo, pixels[index].value, settle);
          if (finish) finishers.push(finish); else settle();
        } catch { settle(); }
      });
    });
  };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, { threshold: 0.08 });
  const headingObserver = new MutationObserver(start);
  if (heading) headingObserver.observe(heading, { attributes: true, attributeFilter: ['class'] });
  observer.observe(group);
  Promise.allSettled(photos.map(async photo => {
    photo.loading = 'eager';
    await photo.decode();
    return loadPixels(photo);
  })).then(result => { pixels = result; ready = true; start(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finishers.splice(0).forEach(finish => finish());
    else start();
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    finishers.splice(0).forEach(finish => finish());
    frames.forEach(frame => frame.classList.remove('is-image-pending'));
    started = true;
    observer.disconnect();
    headingObserver.disconnect();
  });
}

export function initImageReveals() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const images = [...document.querySelectorAll('main img:not(.skill-tag-icon, .education-emblem, .rice-event-logo, .rice-gallery-thumb)')]
    .filter(photo => !photo.closest('[data-image-reveal-group], .featured-projects .project-screen-pair'));
  const groups = document.querySelectorAll('[data-image-reveal-group]');
  if (!images.length && !groups.length) return;
  const loadPixels = imagePixelLoader();
  const visible = new Set();
  const active = new Map();
  const photos = new Map();
  const homeIntro = document.querySelector('#hero-root > .home-intro');
  const projectHeading = document.querySelector('#projects-root > .section-heading[data-intro-reveal]');
  const awards = document.querySelector('#awards');
  const activeLimit = awards ? 8 : maxActive;
  let queued = false;
  let stopped = false;
  document.documentElement.style.setProperty('--image-reveal-duration', `${duration}ms`);
  groups.forEach(group => {
    if (group.matches('.rice-app-workflow')) revealRiceWorkflow(group, loadPixels, motion);
    else revealImageGroup(group, loadPixels, motion);
  });
  const projectCovers = document.querySelector('.featured-projects');
  if (projectCovers) revealProjectCovers(projectCovers, projectHeading, loadPixels, motion);

  const schedule = () => {
    if (queued || stopped || document.hidden) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (stopped || document.hidden || active.size >= activeLimit) return;
      // Start at most one image per frame, even when several load together.
      for (const frame of visible) {
        if (frame.closest('.hero-portrait') && homeIntro?.matches('.intro-signal:not(.waveform-title-ready)')) continue;
        // The project cards wait for their heading; don't spend the image
        // animation behind an invisible card while that heading is revealing.
        if (frame.closest('.featured-projects') && projectHeading?.classList.contains('intro-signal') && !projectHeading.classList.contains('waveform-text-ready')) continue;
        const emblemEntry = frame.closest('.journey-emblem')?.closest('.timeline-entry');
        if (emblemEntry && (emblemEntry.classList.contains('is-waveform-pending') || (emblemEntry.classList.contains('intro-signal') && !emblemEntry.classList.contains('waveform-title-ready')))) continue;
        const awardRow = frame.closest('.recognition-row');
        if (awardRow?.classList.contains('is-waveform-pending')) continue;
        const photo = photos.get(frame);
        if (!photo?.complete || !photo.naturalWidth || active.has(frame)) continue;
        const complete = () => {
          active.delete(frame);
          settle(frame);
          schedule();
        };
        // If the frame leaves view during decoding, let it retry on re-entry.
        const cancelPreparation = () => active.delete(frame);
        active.set(frame, cancelPreparation);
        photo.decode().then(() => {
          if (active.get(frame) !== cancelPreparation) return;
          return awardRow ? prepareAwardLogoPixels(photo) : loadPixels(photo);
        }).then(pixels => {
          requestAnimationFrame(() => {
            if (active.get(frame) !== cancelPreparation) return;
            try {
              const finish = pixels && playImageReveal(frame, photo, pixels, complete);
              if (finish) active.set(frame, finish);
              else complete();
            } catch {
              // Keep the original image available if canvas access fails.
              complete();
            }
          });
        }).catch(() => {
          if (active.get(frame) === cancelPreparation) complete();
        });
        if (active.size < activeLimit) schedule();
        break;
      }
    });
  };

  const headingObserver = new MutationObserver(() => schedule());
  for (const heading of [homeIntro, projectHeading]) {
    if (heading) headingObserver.observe(heading, { attributes: true, attributeFilter: ['class'] });
  }
  const emblemObserver = new MutationObserver(() => schedule());
  document.querySelectorAll('.timeline-entry:has(.journey-emblem), .recognition-row').forEach(entry => {
    emblemObserver.observe(entry, { attributes: true, attributeFilter: ['class'] });
  });

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else {
        visible.delete(target);
        active.get(target)?.();
      }
    }
    schedule();
  }, { threshold: 0.08 });

  const settle = frame => {
    observer.unobserve(frame);
    photos.delete(frame);
    visible.delete(frame);
    frame.classList.remove('is-image-pending');
  };
  for (const photo of images) {
    let frame = photo.closest('.hero-photo-frame, .rice-phone > .image-reveal-frame, .recognition-mark');
    if (!frame) {
      frame = document.createElement('div');
      frame.className = 'image-reveal-frame';
      photo.before(frame);
      frame.append(photo);
    }
    if (photo.complete && !photo.naturalWidth) continue;
    photos.set(frame, photo);
    frame.classList.add('is-image-pending');
    photo.addEventListener('load', schedule, { once: true });
    photo.addEventListener('error', () => settle(frame), { once: true });
    photo.closest('a')?.addEventListener('focus', () => {
      active.get(frame)?.();
      settle(frame);
    }, { once: true });
    observer.observe(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      for (const finish of active.values()) finish();
    } else schedule();
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    stopped = true;
    for (const finish of active.values()) finish();
    for (const frame of photos.keys()) settle(frame);
    observer.disconnect();
    headingObserver.disconnect();
  });
}
