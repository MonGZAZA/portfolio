const bayer = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];

function smoothstep(start, end, value) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function latticeValue(x, y) {
  let value = Math.imul(x, 0x1f123bb5) ^ Math.imul(y, 0x5f356495);
  value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
  return ((value ^ (value >>> 16)) >>> 0) / 0x100000000;
}

function cloudNoise(x, y) {
  const column = Math.floor(x);
  const row = Math.floor(y);
  const sx = smoothstep(0, 1, x - column);
  const sy = smoothstep(0, 1, y - row);
  const top = latticeValue(column, row) * (1 - sx) + latticeValue(column + 1, row) * sx;
  const bottom = latticeValue(column, row + 1) * (1 - sx) + latticeValue(column + 1, row + 1) * sx;
  return top * (1 - sy) + bottom * sy;
}

function cloudDensity(u, v, time, phase, morph) {
  const warpInput = v * 1.6 - time * 0.045 + 31;
  const bend = cloudNoise(u * 2.3 + phase * 31, warpInput);
  const nextBend = cloudNoise(u * 2.3 + (phase + 1) * 31, warpInput);
  const warp = bend * (1 - morph) + nextBend * morph - 0.5;
  const body = cloudNoise(u * 4.3 + warp * 2 - time * 0.075, v * 3.3 + warp * 0.65 + time * 0.018);
  const wisps = cloudNoise(u * 12.8 + warp * 3 - time * 0.12 + 42, v * 9.8 + time * 0.027);
  return smoothstep(0.39, 0.83, body * 0.72 + wisps * 0.28);
}

export function initHomeCloud() {
  if (!('ResizeObserver' in window)) return;

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;
  canvas.className = 'home-cloud';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const isVisible = () => document.documentElement.dataset.theme === 'dark' && !forcedColors.matches;
  let cells = [];
  let step;
  let sampleStep;
  let sampleColumns;
  let scrollPaintInterval;
  let samples;
  let frame;
  let scrollFrame;
  let lastPaint;
  let paintedScrollY;
  let time = 0;

  function draw() {
    const scrollY = Math.max(0, Math.round(window.scrollY));
    const firstRow = Math.floor(scrollY / step);
    const offset = scrollY % step;
    paintedScrollY = scrollY;
    context.clearRect(0, 0, canvas.width, canvas.height);
    const formation = time * 0.09;
    const phase = Math.floor(formation);
    const morph = smoothstep(0, 1, formation - phase);
    // Compute the moving field on a coarser lattice, aligned to document coordinates.
    const firstSampleY = Math.floor(firstRow * step / sampleStep) * sampleStep;
    for (let index = 0; index < samples.length; index++) {
      const u = (index % sampleColumns) * sampleStep / canvas.width;
      const v = (firstSampleY + Math.floor(index / sampleColumns) * sampleStep) / canvas.height;
      samples[index] = cloudDensity(u, v, time, phase, morph);
    }
    context.fillStyle = '#929292';
    const levels = Array.from({ length: 6 }, () => new Path2D());
    for (const { x, y, sampleX, envelope, column } of cells) {
      const row = firstRow + y / step;
      const v = row * step / canvas.height;
      const threshold = (bayer[(row & 3) * 4 + column] + 0.5) / 16;
      const sampleY = (row * step - firstSampleY) / sampleStep;
      const index = Math.floor(sampleY) * sampleColumns + Math.floor(sampleX);
      const fx = sampleX % 1;
      const fy = sampleY % 1;
      const top = samples[index] * (1 - fx) + samples[index + 1] * fx;
      const bottom = samples[index + sampleColumns] * (1 - fx) + samples[index + sampleColumns + 1] * fx;
      const density = envelope * smoothstep(0.04, 0.19, v) * (top * (1 - fy) + bottom * fy);
      const strength = smoothstep(threshold, threshold + 0.18, density);
      const level = Math.round(strength * levels.length);
      if (level) levels[level - 1].rect(x, y - offset, 2, 2);
    }
    levels.forEach((path, index) => {
      context.globalAlpha = (index + 1) / levels.length;
      context.fill(path);
    });
  }

  function resize() {
    if (!isVisible()) return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    canvas.width = Math.round(bounds.width);
    canvas.height = Math.round(bounds.height);
    const compact = canvas.width < 620;
    step = 6;
    sampleStep = step * (compact ? 4 : 3);
    scrollPaintInterval = compact ? 1000 / 30 : 0;
    sampleColumns = Math.ceil(canvas.width / sampleStep) + 1;
    samples = new Float32Array(sampleColumns * (Math.ceil(canvas.height / sampleStep) + 3));
    cells = [];

    for (let y = 0; y < canvas.height + step; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        const u = x / canvas.width;
        const envelope = smoothstep(0.06, 0.30, u) * (1 - smoothstep(0.91, 1, u));
        if (envelope <= 0) continue;
        cells.push({ x, y, sampleX: x / sampleStep, envelope, column: (x / step) % 4 });
      }
    }
    draw();
  }

  function tick(now) {
    frame = undefined;
    if (document.hidden || motion.matches || !isVisible()) return;
    const scrolling = paintedScrollY !== Math.max(0, Math.round(window.scrollY));
    const paintInterval = scrolling ? scrollPaintInterval : 1000 / 24;
    if (lastPaint === undefined || now - lastPaint >= paintInterval) {
      time = (performance.timeOrigin + now) / 1000;
      lastPaint = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    if (document.hidden || motion.matches || !isVisible()) {
      cancelAnimationFrame(frame);
      frame = lastPaint = undefined;
    } else if (frame === undefined) {
      frame = requestAnimationFrame(tick);
    }
  }

  if (!motion.matches) time = (performance.timeOrigin + performance.now()) / 1000;
  resize();
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  window.addEventListener('scroll', () => {
    if (!motion.matches || !isVisible() || document.hidden || scrollFrame !== undefined) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = undefined;
      if (!document.hidden && isVisible()) draw();
    });
  }, { passive: true });
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  forcedColors.addEventListener('change', () => { resize(); syncMotion(); });
  new MutationObserver(() => { resize(); syncMotion(); }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  syncMotion();
}
