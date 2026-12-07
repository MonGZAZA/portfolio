import { prepareImagePixels } from './image-reveal-pixels.js';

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

function playImageReveal(frame, photo, { photo: source, mosaic: pixels, mosaicAlpha, revealTimes }, onFinish) {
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
    delay: duration * 0.76,
    duration: duration * 0.24,
    easing: 'ease-in-out',
    fill: 'both',
  });
  mosaic.animate([{ opacity: 1 }, { opacity: 0 }], {
    delay: duration * 0.76,
    duration: duration * 0.24,
    fill: 'both',
  });

  let request;
  let nextTile = 0;
  let mosaicComplete = false;
  let lastPaint = -Infinity;
  const start = performance.now();
  const finish = () => {
    cancelAnimationFrame(request);
    mosaic.remove();
    tiles.remove();
    frame.classList.remove('is-image-revealing');
    onFinish();
    photoFade.cancel();
  };
  const paint = now => {
    const progress = Math.max(0, (now - start) / duration);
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
  const worker = new Worker(new URL('./image-reveal-worker.js', import.meta.url), { type: 'module' });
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
  const photos = [...group.querySelectorAll('img')];
  group.classList.add('is-image-pending');
  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const pixels = await Promise.allSettled(photos.map(async photo => {
      if (photo.loading === 'lazy') photo.loading = 'eager';
      await photo.decode();
      return loadPixels(photo);
    }));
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

export function initImageReveals() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const images = [...document.querySelectorAll('main img:not(.skill-tag-icon, .education-emblem, .rice-event-logo, .rice-gallery-thumb)')]
    .filter(photo => !photo.closest('[data-image-reveal-group], .journey-emblem'));
  const groups = document.querySelectorAll('[data-image-reveal-group]');
  if (!images.length && !groups.length) return;
  const loadPixels = imagePixelLoader();
  const visible = new Set();
  const active = new Map();
  const photos = new Map();
  let queued = false;
  let stopped = false;
  document.documentElement.style.setProperty('--image-reveal-duration', `${duration}ms`);
  groups.forEach(group => revealImageGroup(group, loadPixels, motion));

  const schedule = () => {
    if (queued || stopped || document.hidden) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (stopped || document.hidden || active.size >= maxActive) return;
      // Start at most one image per frame, even when several load together.
      for (const frame of visible) {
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
          if (active.get(frame) === cancelPreparation) return loadPixels(photo);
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
        if (active.size < maxActive) schedule();
        break;
      }
    });
  };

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
    let frame = photo.closest('.hero-photo-frame, .rice-phone > .image-reveal-frame');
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
  });
}
