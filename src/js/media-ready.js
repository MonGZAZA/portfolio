export function waitForImages(images, timeout = 6500) {
  if (!images.length) return Promise.resolve();
  let timer;
  const decoded = Promise.allSettled(Array.from(images, image => {
    if (image.loading === 'lazy') image.loading = 'eager';
    return image.decode();
  }));
  const deadline = new Promise(resolve => { timer = setTimeout(resolve, timeout); });
  return Promise.race([decoded, deadline]).finally(() => clearTimeout(timer));
}

export function firstScreenImages(main) {
  const images = new Set();
  for (const image of main.querySelectorAll('img')) {
    const { width, height, top, bottom } = image.getBoundingClientRect();
    if (!width || !height || bottom <= 0 || top >= innerHeight) continue;
    const group = image.closest('[data-image-reveal-group]');
    if (group) group.querySelectorAll('img').forEach(member => images.add(member));
    else images.add(image);
  }
  return [...images];
}
