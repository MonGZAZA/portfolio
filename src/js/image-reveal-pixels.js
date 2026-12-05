export function prepareImagePixels(source, makeCanvas) {
  const sourceWidth = source.naturalWidth ?? source.width;
  const sourceHeight = source.naturalHeight ?? source.height;
  const scale = Math.min(1, 560 / Math.max(sourceWidth, sourceHeight));
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  const sample = makeCanvas(width, height);
  const context = sample.getContext('2d', { willReadFrequently: true });
  context.drawImage(source, 0, 0, width, height);
  const photo = context.getImageData(0, 0, width, height);

  const mosaicScale = Math.min(1, 100 / Math.max(width, height));
  const mosaicWidth = Math.max(1, Math.round(width * mosaicScale));
  const mosaicHeight = Math.max(1, Math.round(height * mosaicScale));
  const small = makeCanvas(mosaicWidth, mosaicHeight).getContext('2d', { willReadFrequently: true });
  small.drawImage(sample, 0, 0, mosaicWidth, mosaicHeight);
  const mosaic = small.getImageData(0, 0, mosaicWidth, mosaicHeight);
  const revealTimes = new Float32Array(mosaicWidth * mosaicHeight);
  const mosaicAlpha = new Uint8Array(revealTimes.length);
  for (let index = 0; index < revealTimes.length; index++) {
    const offset = index * 4;
    mosaicAlpha[index] = mosaic.data[offset + 3];
    const noise = ((index * 173 + Math.floor(index / mosaicWidth) * 29) % 101) / 101;
    revealTimes[index] = Math.random() * 0.33;
    const luminance = (mosaic.data[offset] * 0.2126 + mosaic.data[offset + 1] * 0.7152 +
      mosaic.data[offset + 2] * 0.0722) / 255;
    const contrast = Math.max(0, Math.min(1, (luminance - 0.5) * 1.2 + 0.5));
    const intensity = contrast * 0.93 + noise * 0.07;
    mosaic.data[offset] = 8 + intensity * 75;
    mosaic.data[offset + 1] = 15 + intensity * 92;
    mosaic.data[offset + 2] = 23 + intensity * 110;
    mosaic.data[offset + 3] = 0;
  }
  return { photo, mosaic, mosaicAlpha, revealTimes };
}
