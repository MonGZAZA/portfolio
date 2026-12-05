import { prepareImagePixels } from './image-reveal-pixels.js';

self.addEventListener('message', ({ data: { id, bitmap } }) => {
  try {
    const pixels = prepareImagePixels(bitmap, (width, height) => new OffscreenCanvas(width, height));
    self.postMessage({ id, pixels }, [
      pixels.photo.data.buffer,
      pixels.mosaic.data.buffer,
      pixels.mosaicAlpha.buffer,
      pixels.revealTimes.buffer,
    ]);
  } catch {
    self.postMessage({ id });
  } finally {
    bitmap.close();
  }
});
