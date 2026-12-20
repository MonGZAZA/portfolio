import { waveProfiles } from './intro-wave-profiles.js';

export const referenceFrameCount = 219;
export const referenceFrameRate = 30;
export const introPlaybackRate = 0.9;
const canvasBleed = 20;

export const introCharactersPerSecond = 32;
const startFrame = 15;
const framesPerCharacter = referenceFrameRate * introPlaybackRate / introCharactersPerSecond;
export const introSubtitleCharactersPerSecond = 100;
const subtitleFramesPerCharacter = referenceFrameRate * introPlaybackRate / introSubtitleCharactersPerSecond;
const followUpFramesPerCharacter = referenceFrameRate * introPlaybackRate / 130;
const fastFollowUpFramesPerCharacter = referenceFrameRate * introPlaybackRate / 160;
const riceTextFramesPerCharacter = fastFollowUpFramesPerCharacter * 1.2;
// Journey entries contain several paragraphs. Keep their character reveal
// legible, while avoiding the long, nearly-static pause on deep links.
const journeyFollowUpFramesPerCharacter = referenceFrameRate * introPlaybackRate / 110;
const journeyFastFollowUpFramesPerCharacter = referenceFrameRate * introPlaybackRate / 130;
const trailingCursorFrames = 15;
const textureCache = new Map();
const segmenters = new Map();

const openingProfiles = waveProfiles.map(profiles => profiles[0][0].map((_, band) =>
  Math.max(...profiles.slice(0, 4).map(profile => profile[0][band]))
));

function measureLines(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const lang = document.documentElement.lang;
  if (typeof Intl.Segmenter === 'function' && !segmenters.has(lang)) {
    segmenters.set(lang, new Intl.Segmenter(lang));
  }
  const segmenter = segmenters.get(lang);
  const range = document.createRange();
  const lines = [];
  const origin = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
  const size = parseFloat(style.fontSize);
  const lineHeight = parseFloat(style.lineHeight) || size * 1.2;
  // An empty inline box reports the actual CSS baseline, including font
  // metrics and line height. Reuse its offset for the following wrapped lines.
  const marker = document.createElement('span');
  marker.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
  let firstText;
  while (walker.nextNode()) {
    if (walker.currentNode.textContent.trim()) {
      firstText = walker.currentNode;
      break;
    }
  }
  if (!firstText) return lines;
  firstText.before(marker);
  const firstBaseline = marker.getBoundingClientRect().top - origin.top;
  marker.remove();
  walker.currentNode = element;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const segments = segmenter
      ? Array.from(segmenter.segment(node.textContent), ({ segment }) => segment)
      : Array.from(node.textContent);
    let offset = 0;
    for (const segment of segments) {
      range.setStart(node, offset);
      offset += segment.length;
      range.setEnd(node, offset);
      const rect = range.getBoundingClientRect();
      if (!rect.width || !segment.trim()) continue;

      const top = rect.top - origin.top;
      const center = top + rect.height / 2;
      let line = lines[lines.length - 1];
      // Thai and Latin runs on the same line can have different font bounds.
      if (!line || Math.abs(line.center - center) > lineHeight * 0.55) {
        line = { element, origin, font, size, top, center, height: rect.height, glyphs: [] };
        lines.push(line);
      } else {
        const bottom = Math.max(line.top + line.height, top + rect.height);
        line.top = Math.min(line.top, top);
        line.height = bottom - line.top;
      }
      line.glyphs.push({ text: segment, left: rect.left - origin.left, right: rect.right - origin.left });
    }
  }
  // Consecutive lines share a boundary so the reveal cannot expose a sliver of the next line.
  const bleed = size * (lang.startsWith('th') ? 0.5 : 0.2);
  let boundary = -bleed;
  for (const [index, line] of lines.entries()) {
    const next = lines[index + 1];
    line.baseline = firstBaseline + line.center - lines[0].center;
    line.bleed = bleed;
    line.clipTop = boundary;
    boundary = next ? (line.top + line.height + next.top) / 2 : origin.height + bleed;
    line.clipBottom = boundary;
  }
  return lines;
}

function assignTimeline(lines, gapBefore, gapFrames = 0) {
  let character = 0;
  let frame = startFrame;
  const body = lines.filter(line => line.element.matches('.intro-copy, [data-reveal-subtitle=""]'));
  const followUp = lines.filter(line => line.element.matches('[data-reveal-subtitle="follow-up"]'));
  for (const line of lines) {
    const isFollowUp = line.element.matches('[data-reveal-subtitle="follow-up"]');
    const profileLines = isFollowUp ? followUp : body;
    const bodyIndex = profileLines.indexOf(line);
    if (line === gapBefore) frame += gapFrames;
    line.firstCharacter = character;
    line.startFrame = frame;
    if (isFollowUp) {
      const isFast = line.element.closest('[data-reveal-speed="fast"]');
      const isJourney = line.element.closest('#journey');
      line.framesPerCharacter = isJourney
        ? (isFast ? journeyFastFollowUpFramesPerCharacter : journeyFollowUpFramesPerCharacter)
        : (isFast ? fastFollowUpFramesPerCharacter : followUpFramesPerCharacter);
    } else {
      line.framesPerCharacter = line.element.matches('.journey-year-marker')
        ? referenceFrameRate * introPlaybackRate / 12
        : bodyIndex >= 0 ? subtitleFramesPerCharacter : framesPerCharacter;
    }
    if (line.element.closest('.rice-study') && !line.element.matches('h1')) {
      line.framesPerCharacter = riceTextFramesPerCharacter;
    } else if (line.element.dataset.revealSpeed === 'slow') {
      line.framesPerCharacter *= 1.4;
    }
    character += line.glyphs.length;
    frame += line.glyphs.length * line.framesPerCharacter;
    line.endFrame = frame;
    line.profileIndex = bodyIndex < 0 ? 0 : 1 + Math.round(3 * bodyIndex / Math.max(1, profileLines.length - 1));
  }
  return frame;
}

function revealClipPath(line, x) {
  const width = line.clipWidth;
  const cut = Math.min(width, x);
  const bandStart = line.clipTop;
  const bandEnd = line.clipBottom;
  const bleed = line.bleed;
  const top = -bleed;
  const right = width + bleed;
  return `polygon(${-bleed}px ${top}px, ${right}px ${top}px, ${right}px ${bandStart}px,
    ${cut}px ${bandStart}px, ${cut}px ${bandEnd}px, ${-bleed}px ${bandEnd}px)`;
}

function noise(index, frame, seed) {
  const value = Math.sin(index * 91.17 + frame * 43.91 + seed * 64.81) * 6217.371;
  return value - Math.floor(value);
}

const scrambleAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?&#%+';

function drawScramble(ctx, line, x, frame, seed, power, ink) {
  const { glyphs, height, font, size, y } = line;
  const first = glyphs.findIndex(glyph => glyph.right > x + 1 && glyph.text.trim());
  if (first < 0) return;
  ctx.font = font;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.fillStyle = ink;

  for (let i = first; i < Math.min(glyphs.length, first + 2); i++) {
    const glyph = glyphs[i];
    if (!glyph.text.trim()) continue;
    const flicker = noise(i, frame, seed);
    if (i > first && flicker < .55) continue;
    const variation = Math.floor(noise(i, Math.floor(frame / 2), seed) * scrambleAlphabet.length);
    let substitute = scrambleAlphabet[variation];
    if (substitute === glyph.text.toUpperCase()) {
      substitute = scrambleAlphabet[(variation + 11) % scrambleAlphabet.length];
    }

    const width = glyph.right - glyph.left;
    const center = glyph.left + width / 2;
    const baseline = line.baselineY;
    ctx.save();
    ctx.beginPath();
    ctx.rect(glyph.left, y - height * .59, width, height * 1.18);
    ctx.clip();
    ctx.filter = 'blur(' + Math.max(.85, size * .042) + 'px)';
    ctx.globalAlpha = (.24 + flicker * .23) * power * (i === first ? 1 : .57);
    ctx.fillText(substitute, center, baseline, width * .96);
    ctx.globalAlpha *= .33;
    ctx.fillText(substitute, center + width * .13, baseline + height * .035, width * .87);
    ctx.filter = 'blur(' + Math.max(.35, size * .015) + 'px)';

    // Let a couple of torn fragments drift within the same glyph cell.
    for (let band = 0; band < 3; band++) {
      const tear = noise(i * 3 + band, frame, seed + 7);
      if (tear < .16) continue;
      const sliceY = y - height * .38 + band * height * .25;
      ctx.save();
      ctx.beginPath();
      ctx.rect(glyph.left, sliceY, width, height * (.07 + tear * .10));
      ctx.clip();
      ctx.globalAlpha = (.04 + tear * .20) * power;
      ctx.fillText(substitute, center + (tear - .5) * width * .42, baseline, width);
      ctx.restore();
    }
    ctx.restore();
  }
}

function makeWaveTexture(color, stops, softenSides = false) {
  const texture = document.createElement('canvas');
  texture.width = softenSides ? 12 : 1;
  texture.height = 48;
  const ctx = texture.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, texture.height);
  for (const [position, alpha] of stops) {
    gradient.addColorStop(position, 'rgba(' + color + ',' + alpha + ')');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, texture.width, texture.height);
  if (softenSides) {
    const edge = ctx.createLinearGradient(0, 0, texture.width, 0);
    edge.addColorStop(0, 'transparent');
    edge.addColorStop(.30, '#fff');
    edge.addColorStop(.70, '#fff');
    edge.addColorStop(1, 'transparent');
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, texture.width, texture.height);
  }
  return texture;
}

function makeWaveTextures(dark) {
  const tint = dark ? '151,155,154' : '71,86,145';
  const mistOpacity = dark ? .77 : 1;
  const flatStroke = [[0, 0], [.10, .68], [.27, .86], [.75, .79], [.91, .62], [1, 0]];
  return {
    ink: 'rgb(' + tint + ')',
    fog: makeWaveTexture(tint, [[0, 0], [.48, .76 * mistOpacity], [1, 0]]),
    bridge: makeWaveTexture(tint, [[0, 0], [.27, .29 * mistOpacity], [.49, .73 * mistOpacity], [.73, .33 * mistOpacity], [1, 0]], true),
    grain: makeWaveTexture(tint, flatStroke, true),
    tail: makeWaveTexture(tint, flatStroke, true),
    fleck: makeWaveTexture(tint, [[0, 0], [.40, .92 * mistOpacity], [.58, .75 * mistOpacity], [1, 0]], true),
    strand: makeWaveTexture(tint, [[0, 0], [.20, .23], [.43, .78], [.64, .52], [.84, .16], [1, 0]], true),
    block: makeWaveTexture(tint, flatStroke, true),
    needle: makeWaveTexture(tint, flatStroke),
    fineTip: makeWaveTexture(tint, flatStroke, true),
    heavyTip: makeWaveTexture(tint, flatStroke, true),
  };
}

function drawBurst(ctx, line, latestGlyph, progress, frame, seed, profiles, openingProfile, textures, scratch) {
  const { height, y, width } = line;
  const x = latestGlyph?.right ?? 0;
  const overlap = latestGlyph ? Math.min((x - latestGlyph.left) * .59, height * .32, 12) : 0;
  const waveStart = x - overlap;
  if (x >= width) return;
  const opening = (1 - progress) ** 1.2;
  const attack = Math.min(1, progress / .28);
  const openingGain = 1 + .23 * (1 - attack) ** 2;
  const release = Math.max(0, (progress - .06) / .94);
  const power = (1 - release * release * (3 - 2 * release)) * openingGain;
  const openingPulse = .80 * (1 - attack * attack * (3 - 2 * attack));
  ctx.save();
  ctx.filter = 'none';
  ctx.beginPath();
  ctx.rect(waveStart, y - height * 2.23, width - waveStart, height * 5.12);
  ctx.clip();

  // The envelope is anchored to the line. Within it, clusters change abruptly
  // in time and thin strokes drift out of focus instead of forming one stripe.
  // Blend measurements across adjacent frames underneath the faster flicker.
  const sample = progress * (profiles.length - 1);
  const sampleIndex = Math.floor(sample);
  const profile = profiles[sampleIndex];
  const nextProfile = profiles[Math.min(sampleIndex + 1, profiles.length - 1)];
  const phase = sample - sampleIndex;
  const { strength, extent, bias, signal, carrier } = scratch;
  const bandCount = profile[0].length;
  strength.length = extent.length = bias.length = signal.length = bandCount;
  let left = -1;
  let right = -1;
  for (let band = 0; band < bandCount; band++) {
    strength[band] = profile[0][band] + (nextProfile[0][band] - profile[0][band]) * phase;
    extent[band] = profile[1][band] + (nextProfile[1][band] - profile[1][band]) * phase;
    bias[band] = profile[2][band] + (nextProfile[2][band] - profile[2][band]) * phase;
    signal[band] = Math.max(strength[band], openingProfile[band] * openingPulse);
    if (signal[band] >= 9) {
      if (left < 0) left = band;
      right = band;
    }
  }
  // Fill only the spaces inside the active signal and taper its outside edges.
  for (let band = 0; band < bandCount; band++) {
    if (left < 0 || band < left - 1 || band > right + 1) {
      carrier[band] = 0;
      continue;
    }
    const active = band >= left && band <= right;
    const nearby = Math.max(
      signal[band] || 0,
      (signal[band - 1] || 0) * .58,
      (signal[band + 1] || 0) * .58,
      (signal[band - 2] || 0) * .34,
      (signal[band + 2] || 0) * .34
    );
    carrier[band] = (active ? Math.max(7, nearby * .49) : nearby * .20) / 100;
  }
  const clusters = strength.map((_, cell) => {
    const cadence = 1 + Math.floor(noise(cell, 0, seed + 12) * 8);
    const clock = frame + Math.floor(noise(cell, 1, seed + 7) * cadence);
    const cycle = Math.floor(clock / cadence);
    const age = (clock % cadence) / cadence;
    const burst = noise(cell, cycle, seed + 5);
    const fracture = noise(cell, frame, seed + 23);
    const packet = noise(cell + Math.floor(cell / 3), cycle, seed + 38);
    const groupGap = noise(Math.floor(cell / 2), Math.floor(frame / 2), seed + 47);
    // Share the spacing envelope across neighbouring cells so an entire
    // pocket can breathe between denser clusters.
    const spacing = noise(Math.floor((cell + Math.floor(frame / 9)) / 2), Math.floor(frame / 3), seed + 53);
    const gap = groupGap < .24 && spacing < .62;
    const dropout = gap || (groupGap < .30 && packet < .70) || (fracture < .17 && burst < .63);
    return {
      gap,
      spacing,
      gate: burst * (.43 + .57 * (1 - age) ** 2),
      fracture,
      dropout,
      packet,
      cycle,
      origin: noise(cell, cycle, seed + 19) - .5,
      reach: noise(cell, cycle, seed + 13),
      lean: noise(cell, cycle, seed + 24) - .5,
    };
  });
  const count = Math.ceil(width / .91);
  const first = Math.max(0, Math.floor(waveStart / width * count) - 2);
  const frontier = Math.min(Math.floor(x / width * signal.length), signal.length - 1);
  const frontierEnergy = Math.max(signal[frontier], (signal[frontier + 1] ?? 0) * .82) / 100;
  for (let i = first; i < count; i++) {
    const t = i / count;
    const band = t * strength.length;
    const cell = Math.min(Math.floor(band), strength.length - 1);
    const near = Math.min(cell + 1, strength.length - 1);
    const mix = band - cell;
    const measured = strength[cell] + (strength[near] - strength[cell]) * mix;
    const early = openingProfile[cell] + (openingProfile[near] - openingProfile[cell]) * mix;
    const coveredLetter = t * width < x;
    const acrossLetter = coveredLetter ? Math.max(0, (t * width - waveStart) / Math.max(overlap, 1)) : 0;
    const energies = Math.max(measured, early * openingPulse) / 100;
    const energy = coveredLetter ? Math.max(energies, frontierEnergy) * acrossLetter ** 1.15 * .82 : energies;
    const spread = (extent[cell] + (extent[near] - extent[cell]) * mix) / 100;
    const center = (bias[cell] + (bias[near] - bias[cell]) * mix) / 100;
    const fixed = noise(i, 0, seed);
    const flicker = noise(i, frame, seed);
    const { gate, reach, origin, fracture, dropout, gap, spacing, packet, cycle, lean: clusterLean } = clusters[cell];
    const drift = origin + (clusters[near].origin - origin) * mix;
    const texture = noise(i, frame - 1, seed + 8);
    const backgroundSignal = carrier[cell] + (carrier[near] - carrier[cell]) * mix;
    const bridge = coveredLetter
      ? Math.max(backgroundSignal, frontierEnergy * .63) * acrossLetter ** 1.3
      : backgroundSignal;
    if (bridge > 0 && i % 2 === 0) {
      const bridgeX = t * width;
      const bridgeY = y + height * (center * .23 - .025 + drift * .42 + (texture - .5) * (.13 + spread * .31));
      const thickness = Math.max(2.15, height * (.081 + spread * .42 + fixed * .095));
      ctx.globalAlpha = Math.min(.24, bridge * (.64 + drift * .20 + fixed * .62 + flicker * .25) * power * (gap ? .14 : .82));
      ctx.drawImage(textures.bridge, bridgeX - 1.9, bridgeY - thickness, 3.8 + fixed * 2.1, thickness * 2);
    }
    if (!coveredLetter && (gap || energy < .045) && (i + cell) % 4 === 0) {
      // Keep a broken trace in quiet pockets and let it fade at the right edge.
      const remaining = (1 - t) * width / height;
      const edgeFade = Math.min(1, remaining * 1.5);
      const traceHeight = height * (.09 + fixed * .24);
      const traceY = y + height * (center * .23 + drift * .33 + (texture - .5) * .28);
      ctx.globalAlpha = (.091 + fixed * .077) * power * edgeFade;
      ctx.drawImage(textures.needle, t * width, traceY - traceHeight * .5,
        1.1 + fixed * .55, traceHeight);
    }
    if (energy < .024) continue;
    const hasCore = !dropout && fixed + gate * .65 + flicker * .33 >= .35 + release * .31;
    // Adjacent peaks share a packet, but its smaller groups flicker independently.
    const fragment = noise(Math.floor(i / 3), cycle, seed + 32);
    const ripple = dropout ? .10 : (.32 + fragment * .68) * (.33 + packet * .97);
    const flare = packet > .75 && fracture > .41;

    const px = t * width + (flicker - .5) * 1.5;
    const py = y + height * (center * .23 - .036 + drift * .46 + (texture - .5) * (.24 + spread * .72) + (flare ? (fragment - .52) * .29 : 0));
    const intensity = Math.min(.61, energy * (.34 + gate * .62) * (.48 + flicker * .63) * power * (.48 + .52 * fixed ** 2));
    const distanceFromCursor = Math.max(0, (t * width - x) / height);
    const cursorLift = Math.max(0, 1 - distanceFromCursor / 2.4);
    const tallThreshold = (flare ? .59 : .76) - cursorLift * .23;
    const tall = fixed > tallThreshold && energy > .13 - cursorLift * .035 && reach > .36;
    const lift = tall ? height * cursorLift * (.10 + reach * .14) : 0;
    const length = height * Math.min(tall ? 1.26 : .79,
      (.055 + spread * (tall ? 4.15 : 2.14)) *
      (.30 + reach * .89) * (.41 + flicker * .92 + (flare ? fragment * .18 : 0)));
    const upper = Math.max(height * .11, length * (.22 + texture * .49)) + lift;
    const lower = Math.max(height * .17, length * (.33 + reach * .69)) + (tall ? height * .13 * texture : 0) + lift;
    const bar = .37 + fixed * 1.02;
    const lean = (clusterLean * .68 + (texture - .5) * .52) * (tall ? height * .18 : 4);

    // A soft carrier runs through each packet. Its vertical falloff keeps
    // neighbouring bars visible as texture even where their centres overlap.
    if (tall || (!hasCore && !dropout && i % 2 === 0)) {
      const cloud = Math.max(2.2, (upper + lower) * .38 + height * .085);
      ctx.globalAlpha = intensity * ripple * (hasCore ? .43 : .26) * (.64 + opening * .36);
      ctx.drawImage(textures.fog, px - bar * 2.75, py - cloud, bar * 5.5, cloud * 2);
    }
    const nearCursor = cursorLift > .38;
    const clusterStep = nearCursor ? (cursorLift > .72 ? 2 : 3) : (spacing > .60 ? 2 : spacing > .28 ? 4 : 7);
    if ((!dropout || nearCursor) && (i + Math.floor(cycle + cell * .4)) % clusterStep === 0 && packet > (nearCursor ? .13 : .35)) {
      const groupX = px + (flicker - .5) * 3;
      const groupY = py + (fragment - .52) * height * .24;
      const amplitude = Math.min(.48, intensity * (.56 + packet * .61 + cursorLift * .42));
      const stackVariation = noise(i, nearCursor ? Math.floor(frame / 2) : cycle, seed + 64);
      const stackSize = nearCursor
        ? 3 + Math.floor(stackVariation * 5)
        : 1 + Math.floor(stackVariation * (energy > .11 ? 5 : 3));
      const stackScale = stackSize > 5 ? .72 : 1;
      const firstSide = fracture < .5 ? -1 : 1;
      let top = groupY - height * .11;
      let bottom = groupY + height * .11;
      for (let member = 0; member < stackSize; member++) {
        const key = member * 4;
        const length = height * (.10 + noise(i, cycle, seed + 65 + key) * (.28 + Math.min(.20, spread * .42))) * stackScale;
        const thickness = 1.1 + noise(i, cycle, seed + 66 + key) ** 1.7 * 5.2;
        const gap = height * (.075 + noise(i, cycle, seed + 67 + key) * .18) * stackScale * (1 - cursorLift * .35);
        const above = (member % 2 === 1 ? firstSide : -firstSide) < 0;
        let start = groupY - length * (.35 + texture * .30);
        if (member === 0) {
          top = start;
          bottom = start + length;
        } else if (above) {
          start = top - gap - length;
          top = start;
        } else {
          start = bottom + gap;
          bottom = start + length;
        }
        const fringe = member / Math.max(1, stackSize - 1);
        const prominence = member === 0 ? .78 : 1.65 * (1 - cursorLift * (.20 + fringe * .34));
        ctx.globalAlpha = Math.min(.62, amplitude * prominence * (.49 + noise(i, cycle, seed + 68 + key) * .51));
        const streak = thickness > 2.4 ? textures.block : textures.needle;
        const softFringe = cursorLift > .45 && fringe > .35;
        ctx.drawImage(softFringe ? textures.strand : streak,
          groupX - thickness / 2, start, thickness, length);
      }
    }
    if (!hasCore && (dropout || fragment < .46)) continue;

    // Fine vertical detail through the packet gives the signal a focused
    // carrier, with the softer streaks extending above and below it.
    const carrierY = y + height * (center * .17 - .05 + drift * .26 + (texture - .5) * .26);
    const carrierHalf = height * (.072 + fragment * .076 + energy * .036);
    ctx.fillStyle = textures.ink;
    ctx.globalAlpha = Math.min(.46, intensity * (hasCore ? .72 + fragment * .41 : .30) + energy * (.013 + fixed * .017));
    ctx.fillRect(px, carrierY - carrierHalf * .91, .54 + fixed * .55, carrierHalf * (hasCore ? 2 : 1.48));
    if (!hasCore) continue;

    // Fading ends and a slight lean keep the thin cores from reading like ticks.
    const top = py - upper;
    const bottom = py + lower;
    if (bottom - top < .8) continue;
    const feather = tall ? bar * (1.62 + fragment * 1.45) : .92 + Math.pow(texture, 1.9) * 2.52;
    ctx.globalAlpha = intensity * (tall ? 1.24 : .84 + fragment * .15) * ripple;
    ctx.drawImage(textures.grain, px + lean * .3 - feather / 2, top, feather, bottom - top);
    if (!tall) continue;

    if ((fracture > .83 || flare) && fixed > .83) {
      const tearY = py + height * (texture - .48) * .84;
      ctx.globalAlpha = intensity * .49;
      ctx.drawImage(textures.fleck, px - bar * 2.6, tearY, bar * (2.9 + fragment * 7), 2.4);
    }

    if (gate <= .32 && reach <= .76) continue;
    const bright = reach > .70 + progress * .10 && energy > .19;
    ctx.globalAlpha = bright ? Math.min(.54, intensity * 1.17 + energy * .12) : intensity * .64;
    ctx.drawImage(textures.grain, px + lean * .24 - bar * .58,
      py - upper * .73, bar * 1.8, upper + lower * .53);
    if (bright && texture > .21) {
      const reachBelow = bottom + height * (.15 + texture * .28);
      const tailLength = reachBelow - py;
      ctx.globalAlpha = Math.min(.36, intensity * .86 + energy * .06);
      ctx.drawImage(textures.tail, px + lean * .48 - bar,
        py - upper * .12, bar * (2.75 + texture), tailLength);
    }
    if (texture > .62) {
      const offset = height * (.12 + texture * .29);
      ctx.globalAlpha = intensity * .27;
      ctx.drawImage(textures.fleck, px - lean * .55 - bar * .45,
        py - offset, bar * 1.3, length * .22);
      ctx.drawImage(textures.fleck, px - bar * 3.6, py - length * .09, bar * 3.1, 2.1);
    }
    if (bright || (flare && length > height * .29)) {
      const tipTop = top - length * (.04 + texture * .12);
      const tipBottom = bottom + length * (.08 + reach * .15);
      const heavy = bright && packet > .54 && fragment > .39;
      const tipWidth = heavy ? 2.12 + fragment * 1.38 : 1.16 + fixed * .62;
      const tip = heavy ? textures.heavyTip : textures.fineTip;
      ctx.globalAlpha = heavy
        ? Math.min(.64, intensity * 1.32 + energy * .13)
        : Math.min(.43, intensity * .89 + energy * .09);
      ctx.drawImage(tip, px + lean * .43 - tipWidth * .35, tipTop, tipWidth, tipBottom - tipTop);
      const tipHeight = tipBottom - tipTop;
      if (tipHeight > height * .62 && fragment > .38) {
        // Offset short companion marks so each one has a separate silhouette.
        const side = texture < .5 ? -1 : 1;
        const shortWidth = 1.08 + texture * .70;
        ctx.globalAlpha *= .64;
        ctx.drawImage(textures.needle, px + side * (tipWidth + 1.1 + fragment * 2),
          tipTop + tipHeight * .19, shortWidth, tipHeight * (.16 + fixed * .17));
        ctx.globalAlpha *= .76;
        ctx.drawImage(textures.block, px - side * (tipWidth + 1.6 + texture * 2),
          tipTop + tipHeight * .57, shortWidth * 1.9, tipHeight * (.15 + fragment * .19));
      }
    }
  }
  ctx.filter = 'none';
  drawScramble(ctx, line, x, frame, seed, 1 - progress ** 1.55, textures.ink);
  ctx.restore();
}

export function createIntroReveal(intro, text = [...intro.querySelectorAll('h1:not([data-reveal-static]), .intro-copy, [data-reveal-subtitle]')]) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !text.length) return;
  intro.classList.add('intro-signal');
  const bounds = intro.getBoundingClientRect();
  const lines = text.flatMap(measureLines);
  if (!lines.length) {
    intro.classList.remove('intro-signal');
    return;
  }

  const splitBar = intro.matches('.rice-training-split') ? intro.querySelector('[data-waveform-split-bar]') : null;
  const firstSplitLabel = splitBar && lines.find(line => line.element.closest('.rice-training-split-counts'));
  const splitRevealMs = 750;
  const splitRevealFrames = splitRevealMs * referenceFrameRate * introPlaybackRate / 1000;
  let splitAnimations;
  const endFrame = assignTimeline(lines, firstSplitLabel, splitRevealFrames);
  const splitStart = firstSplitLabel ? firstSplitLabel.startFrame - splitRevealFrames : undefined;
  const titleEnd = intro.matches('.home-intro, .timeline-entry, [data-intro-media-gate]')
    ? lines.filter(line => line.element.matches('h1, h3')).at(-1)?.endFrame
    : undefined;
  const experienceLogos = [...intro.querySelectorAll('.home-experience-heading')].map(heading => ({
    logo: heading.querySelector('.home-experience-logo'),
    title: heading.querySelector('.home-experience-role'),
  })).filter(item => item.logo && item.title);
  for (const item of experienceLogos) {
    const index = lines.findLastIndex(line => line.element === item.title);
    if (index < 0) continue;
    item.startFrame = lines[index].endFrame;
  }
  const hasActions = intro.querySelector('[data-waveform-actions]');
  const rule = intro.querySelector('[data-waveform-rule]');
  const ruleStart = rule && lines.find(line => rule.contains(line.element))?.startFrame;
  const characterAtFrame = frame => {
    const line = lines.find(line => frame < line.endFrame) ?? lines.at(-1);
    return line.firstCharacter + Math.max(0, frame - line.startFrame) / line.framesPerCharacter;
  };
  const actionsDelay = endFrame / (referenceFrameRate * introPlaybackRate);
  intro.style.setProperty('--intro-actions-delay', actionsDelay + 's');
  const dark = document.documentElement.dataset.theme === 'dark';
  if (!textureCache.has(dark)) textureCache.set(dark, makeWaveTextures(dark));
  const textures = textureCache.get(dark);
  const clipPaths = new Map();
  const scratch = { strength: [], extent: [], bias: [], signal: [], carrier: [] };
  let waveTop = -canvasBleed;
  let waveBottom = bounds.height + canvasBleed;
  lines.forEach((line) => {
    line.x = line.origin.left - bounds.left;
    line.width = line.glyphs[line.glyphs.length - 1].right;
    line.y = line.origin.top - bounds.top + line.top + line.height * .51;
    line.baselineY = line.origin.top - bounds.top + line.baseline;
    // Centre the cursor on the ink itself: line boxes and baselines include
    // extra space that varies with font, language, and font size.
    ctx.font = line.font;
    const ink = ctx.measureText(line.glyphs.map(glyph => glyph.text).join(''));
    const ascent = ink.actualBoundingBoxAscent || line.size * .75;
    line.cursorTop = line.baselineY - ascent;
    // Descenders such as g and y extend below the body of the line. Including
    // them shifts the entire cursor down, even though most letters sit above
    // the baseline.
    line.cursorHeight = ascent;
    line.clipWidth = line.element.clientWidth;
    waveTop = Math.min(waveTop, Math.floor(line.y - line.height * 2.23));
    waveBottom = Math.max(waveBottom, Math.ceil(line.y + line.height * 2.89));
  });

  // The decorative canvas can bleed into the page, but must not extend it.
  const pageBottom = document.documentElement.scrollHeight - window.scrollY;
  waveBottom = Math.min(waveBottom, Math.floor(pageBottom - bounds.top));

  canvas.className = 'intro-waveform';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.setProperty('--wave-top', waveTop + 'px');
  canvas.style.setProperty('--wave-height', (waveBottom - waveTop) + 'px');
  canvas.width = Math.ceil(bounds.width + canvasBleed * 2);
  canvas.height = Math.ceil(waveBottom - waveTop);
  intro.append(canvas);
  ctx.translate(canvasBleed, -waveTop);

  return {
    lastFrame: endFrame + trailingCursorFrames,
    textEndFrame: endFrame,
    textDuration: actionsDelay,
    characterAtFrame,
    render(frame, updateText = true, updateWave = true, playbackScale = 1) {
      if (frame >= endFrame && !intro.classList.contains('waveform-text-ready')) {
        intro.classList.add('waveform-text-ready');
        if (intro.matches('.journey-introduction')) intro.dispatchEvent(new Event('journey-intro-finished'));
        if (intro.matches('.recognition-hero, .recognition-sidebar-content')) {
          intro.dispatchEvent(new Event('awards-waveform-ready'));
        }
      }
      if (titleEnd != null && frame >= titleEnd) intro.classList.add('waveform-title-ready');
      for (const { logo, startFrame } of experienceLogos) {
        if (startFrame != null && frame >= startFrame) logo.classList.add('is-revealing');
      }
      if (ruleStart != null && frame >= ruleStart) rule.classList.add('rice-rule-in-sync');
      if (splitStart != null && frame >= splitStart && !splitAnimations) {
        const timing = { duration: splitRevealMs, fill: 'both' };
        const move = (element, from) => element.animate([
          { transform: 'translateX(' + from + '%)' },
          { transform: 'translateX(0)' },
        ], timing);
        // Counter-slide the color track so only the revealing edge moves.
        splitAnimations = [move(splitBar, -100), move(splitBar.firstElementChild, 100)];
        const elapsed = Math.min(splitRevealMs, (frame - splitStart) * 1000 / (referenceFrameRate * introPlaybackRate));
        for (const animation of splitAnimations) animation.currentTime = elapsed;
      }
      if (hasActions && frame >= endFrame && !intro.classList.contains('waveform-actions-ready')) {
        intro.classList.add('waveform-actions-ready');
      }
      const character = characterAtFrame(frame);
      const noiseFrame = Math.floor(frame);
      if (updateWave) {
        ctx.clearRect(-canvasBleed, waveTop, canvas.width, canvas.height);
      }
      if (updateText) {
        for (const element of text) clipPaths.set(element, 'inset(0 100% 0 0)');
      }
      for (const [index, line] of lines.entries()) {
        const total = line.glyphs.length;
        const typed = character - line.firstCharacter;
        if (typed < 0) break;
        const printed = Math.min(total, Math.floor(typed + 1e-6));
        const latestGlyph = line.glyphs[printed - 1];
        if (updateText) {
          const x = latestGlyph?.right ?? 0;
          const following = lines[index + 1];
          const path = printed === total && following?.element !== line.element
            ? 'none'
            : revealClipPath(line, x);
          clipPaths.set(line.element, path);
        }
        if (!updateWave) continue;

        if (printed < total) {
          const profile = line.profileIndex;
          ctx.translate(line.x, 0);
          drawBurst(ctx, line, latestGlyph, typed / total, noiseFrame, index, waveProfiles[profile], openingProfiles[profile], textures, scratch);
          ctx.translate(-line.x, 0);
        }
        const cursorAge = (frame - line.endFrame) / playbackScale;
        const isCursorLine = !splitBar || index === lines.length - 1;
        if (isCursorLine && ((cursorAge >= 0 && cursorAge < 5) || (cursorAge >= 10 && cursorAge < 15))) {
          ctx.fillStyle = dark ? '#edf0ef' : '#27387e';
          ctx.globalAlpha = .90;
          const width = Math.max(1.5, line.height * .043);
          const gap = Math.min(11, Math.max(7, line.height * .18 + 2));
          ctx.fillRect(line.x + line.width + gap, line.cursorTop, width, line.cursorHeight);
        }
      }
      if (updateText) {
        for (const [element, path] of clipPaths) {
          if (element.style.clipPath !== path) element.style.clipPath = path;
        }
      }
    },
    destroy() {
      splitAnimations?.forEach(animation => animation.cancel());
      intro.classList.remove('intro-signal', 'waveform-actions-ready');
      intro.style.removeProperty('--intro-actions-delay');
      for (const { logo } of experienceLogos) logo.classList.remove('is-revealing');
      for (const element of text) {
        element.style.removeProperty('clip-path');
      }
      canvas.remove();
    },
  };
}

function playReveal(player, finish, firstFrame = 0, shouldPaint = () => true, playbackScale = 1) {
  const start = performance.now();
  const hasTrailingCursor = player.lastFrame === player.textEndFrame + trailingCursorFrames;
  const lastFrame = hasTrailingCursor
    ? player.textEndFrame + trailingCursorFrames * playbackScale
    : player.lastFrame;
  let callback;
  let previousFrame = -1;
  let previousCharacter = -1;
  const tick = (now) => {
    const frame = firstFrame + (now - start) * referenceFrameRate * introPlaybackRate * playbackScale / 1000;
    if (frame > lastFrame) return finish();
    const animationFrame = Math.floor(frame);
    const character = Math.floor(player.characterAtFrame(frame));
    if (shouldPaint() && (animationFrame !== previousFrame || character !== previousCharacter)) {
      player.render(frame, character !== previousCharacter, animationFrame !== previousFrame, playbackScale);
      previousFrame = animationFrame;
      previousCharacter = character;
    }
    callback = requestAnimationFrame(tick);
  };
  callback = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(callback);
}

export function playWaveformLabel(container, label, onFinish, durationMs) {
  const player = createIntroReveal(container, [label]);
  if (!player) return;
  const finish = () => {
    cancel();
    player.destroy();
    onFinish();
  };
  player.render(startFrame);
  // The next workflow stage does not need to wait for the trailing cursor.
  const lastFrame = player.textDuration * referenceFrameRate * introPlaybackRate;
  const naturalDuration = (lastFrame - startFrame) / (referenceFrameRate * introPlaybackRate) * 1000;
  const playbackScale = durationMs > 0 ? Math.max(1, naturalDuration / durationMs) : 1;
  const cancel = playReveal({ ...player, lastFrame }, finish, startFrame, () => true, playbackScale);
  return finish;
}

export function initBodyReveals() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll(
    'main p:not(.intro-copy, [data-reveal-subtitle], .eyebrow, .project-meta, .organization, [role="status"], [aria-hidden="true"], .recognition-photo p, [data-scroll-waveform] *, [data-reveal-static], [data-reveal-static] p)'
  );
  const active = new Map();
  const pending = new Set();
  const firstScreen = new Set();
  const maxActive = 3;
  const startPending = () => {
    if (document.hidden || motion.matches) return;
    for (const target of pending) {
      if (active.size >= maxActive) break;
      pending.delete(target);
      const { top, bottom } = target.getBoundingClientRect();
      if (!firstScreen.delete(target) && top < window.innerHeight && bottom > 0) {
        // Text reached by a fast scroll is already readable.
        observer.unobserve(target);
        continue;
      }
      const text = document.createElement('span');
      text.className = 'intro-body-text';
      if (!target.matches('h3')) {
        text.dataset.revealSubtitle = target.matches('.chapter-heading > p') ? '' : 'follow-up';
      }
      text.append(...target.childNodes);
      target.append(text);
      target.classList.add('intro-body-reveal');
      const player = createIntroReveal(target, [text]);
      let cancel;
      const finish = () => {
        cancel?.();
        player?.destroy();
        text.replaceWith(...text.childNodes);
        target.classList.remove('intro-body-reveal', 'intro-body-queued');
        active.delete(target);
        observer.unobserve(target);
        queueMicrotask(startPending);
      };
      if (!player) {
        finish();
        continue;
      }
      active.set(target, finish);
      player.render(startFrame);
      target.classList.remove('intro-body-queued');
      cancel = playReveal(player, finish, startFrame);
    }
  };
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && !active.has(target)) pending.add(target);
      if (!isIntersecting) {
        pending.delete(target);
        if (firstScreen.delete(target)) target.classList.remove('intro-body-queued');
        active.get(target)?.();
      }
    }
    startPending();
  }, { root: document, rootMargin: '56px 0px', threshold: 0 });

  const finishActive = () => {
    for (const target of firstScreen) {
      pending.delete(target);
      target.classList.remove('intro-body-queued');
      observer.unobserve(target);
    }
    firstScreen.clear();
    for (const finish of active.values()) finish();
  };
  document.addEventListener('visibilitychange', finishActive);
  window.addEventListener('resize', finishActive);
  document.querySelector('[data-language]')?.addEventListener('click', finishActive, true);
  motion.addEventListener('change', () => {
    finishActive();
    if (motion.matches) observer.disconnect();
  });
  const root = document.documentElement;
  Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 650))]).then(() => {
    if (!motion.matches) {
      for (const target of targets) {
        observer.observe(target);
        const { top, bottom, height } = target.getBoundingClientRect();
        if (root.hasAttribute('data-body-reveal-startup') && height > 0 && top < window.innerHeight && bottom > 0) {
          target.classList.add('intro-body-queued');
          firstScreen.add(target);
          pending.add(target);
        }
      }
    }
    root.removeAttribute('data-body-reveal-startup');
    startPending();
  });
}

function initScrollWaveforms(motion) {
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const rows = document.querySelectorAll('[data-scroll-waveform]');
  if (!rows.length) return;
  const playing = new Map();
  const visible = new Set();
  const delayed = new Map();
  const journeyIntro = document.querySelector('#journey .journey-introduction');
  const awardsIntro = document.querySelector('#awards .recognition-hero');
  const awardsSidebar = document.querySelector('#awards .recognition-sidebar-content');
  const featureImage = document.querySelector('.rice-method-color');
  const featureText = document.querySelectorAll('.rice-method-screening [data-scroll-waveform]');
  const featureImagePending = () => featureImage && (
    document.documentElement.hasAttribute('data-media-startup') ||
    featureImage.matches('.is-image-pending') ||
    featureImage.querySelector('.is-image-pending, .is-image-revealing')
  );
  let awardsSidebarReady = false;
  const revealVisibleAwards = () => queueMicrotask(() => {
    for (const target of visible) {
      if (target.closest('#awards')) reveal(target);
    }
  });
  const releaseAwardsRows = () => {
    awardsSidebarReady = true;
    revealVisibleAwards();
  };
  const reveal = target => {
    if (!visible.has(target) || !target.classList.contains('is-waveform-pending')) return;
    if (target.matches('.rice-method-feature-results, .rice-method-color figcaption') && featureImagePending()) return;
    if (journeyIntro && target.closest('#journey') && !journeyIntro.matches('.waveform-text-ready, .intro-signal-settled')) return;
    if (awardsIntro && target.closest('#awards')) {
      const jumpingToSection = location.hash.startsWith('#awards-');
      if ((!jumpingToSection || target === awardsSidebar) &&
          !awardsIntro.matches('.waveform-text-ready, .intro-signal-settled')) return;
      if (target !== awardsSidebar && !awardsSidebarReady && !jumpingToSection &&
          awardsSidebar?.getBoundingClientRect().bottom > 0) return;
    }
    target.classList.remove('is-waveform-pending');
    const selector = ':is(h2, h3, p, [data-waveform-text]):not([data-reveal-static] *)';
    const text = [
      ...(target.matches(selector) ? [target] : []),
      ...target.querySelectorAll(selector),
    ]
      .filter(element => element.closest('[data-scroll-waveform]') === target);
    const player = createIntroReveal(target, text);
    if (!player) {
      observer.unobserve(target);
      visible.delete(target);
      if (target === awardsSidebar) releaseAwardsRows();
      return;
    }
    const finish = () => {
      cancel();
      player.destroy();
      playing.delete(target);
      observer.unobserve(target);
      visible.delete(target);
      if (target === awardsSidebar) releaseAwardsRows();
    };
    player.render(startFrame);
    const maxDuration = target.closest('.rice-study') ? 0
      : target === awardsSidebar ? 1.1
      : target.matches('.rice-segmentation-details :is(.rice-training-settings, .rice-augmentation-list, .rice-segmentation-scores)') ? 1
      : 0;
    const playbackScale = maxDuration > 0 ? Math.max(1, player.textDuration / maxDuration) : 1;
    const cancel = playReveal(player, finish, startFrame, () => visible.has(target), playbackScale);
    playing.set(target, finish);
  };
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else {
        visible.delete(target);
        const timer = delayed.get(target);
        if (timer) clearTimeout(timer);
        delayed.delete(target);
        continue;
      }
      if (!target.classList.contains('is-waveform-pending')) continue;
      const delay = Math.max(0, Number(target.dataset.revealDelay) || 0);
      if (delay && !delayed.has(target)) {
        delayed.set(target, setTimeout(() => {
          delayed.delete(target);
          reveal(target);
        }, delay));
      } else reveal(target);
    }
  // Journey rows can be taller than a mobile viewport, especially when their
  // photo galleries are open. Start on first entry instead of waiting for an
  // impossible 20% of the entire row to fit on screen.
  }, { threshold: 0, rootMargin: '0px 0px -24px' });

  for (const row of rows) {
    row.classList.add('is-waveform-pending');
    observer.observe(row);
    row.addEventListener('focusin', () => {
      observer.unobserve(row);
      row.classList.remove('is-waveform-pending');
      playing.get(row)?.();
      if (row === awardsSidebar) releaseAwardsRows();
    });
  }
  if (featureImage && featureImagePending()) {
    const imageGate = new MutationObserver(() => {
      if (featureImagePending()) return;
      imageGate.disconnect();
      featureText.forEach(reveal);
    });
    imageGate.observe(featureImage, { subtree: true, attributes: true, attributeFilter: ['class'] });
    imageGate.observe(document.documentElement, { attributes: true, attributeFilter: ['data-media-startup'] });
  }
  awardsIntro?.addEventListener('awards-waveform-ready', revealVisibleAwards);
  awardsSidebar?.addEventListener('awards-waveform-ready', releaseAwardsRows);
  if (awardsIntro) window.addEventListener('hashchange', revealVisibleAwards);
  journeyIntro?.addEventListener('journey-intro-finished', () => {
    for (const target of visible) {
      if (target.closest('#journey')) {
        clearTimeout(delayed.get(target));
        delayed.delete(target);
        reveal(target);
      }
    }
  });
  const finishPlaying = () => {
    for (const finish of playing.values()) finish();
  };
  window.addEventListener('resize', finishPlaying);
  document.addEventListener('visibilitychange', finishPlaying);
  document.querySelector('[data-language]')?.addEventListener('click', finishPlaying, true);
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    finishPlaying();
    for (const timer of delayed.values()) clearTimeout(timer);
    delayed.clear();
    observer.disconnect();
    for (const row of rows) row.classList.remove('is-waveform-pending');
  });
}

export function initIntroReveal() {
  const intro = document.querySelector('#hero-root .intro, [data-intro-reveal]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  initScrollWaveforms(motion);
  if (!intro || motion.matches) return;
  if (intro.classList.contains('intro-signal-settled')) return;
  if (document.hidden) {
    document.addEventListener('visibilitychange', () => startIntroReveal(intro, motion), { once: true });
    return;
  }
  startIntroReveal(intro, motion);
}

function startIntroReveal(intro, motion) {
  if (motion.matches || intro.matches('.intro-signal, .intro-signal-settled')) return;
  const language = document.querySelector('[data-language]');
  let ended = false;
  let player;
  let cancel;
  let revealWidth;
  const handleResize = () => {
    if (intro.clientWidth !== revealWidth) finish();
  };
  const finish = () => {
    if (ended) return;
    ended = true;
    cancel?.();
    player?.destroy();
    intro.classList.remove('intro-signal');
    intro.classList.remove('waveform-text-ready');
    intro.classList.add('intro-signal-settled');
    if (intro.matches('.journey-introduction')) intro.dispatchEvent(new Event('journey-intro-finished'));
    if (intro.matches('.recognition-hero')) intro.dispatchEvent(new Event('awards-waveform-ready'));
    intro.removeEventListener('focusin', interrupt);
    document.removeEventListener('visibilitychange', interrupt);
    window.removeEventListener('resize', handleResize);
    motion.removeEventListener('change', interrupt);
    language?.removeEventListener('click', interrupt, true);
  };
  const interrupt = () => finish();

  intro.classList.add('intro-signal');
  intro.addEventListener('focusin', interrupt);
  document.addEventListener('visibilitychange', interrupt);
  motion.addEventListener('change', interrupt);
  language?.addEventListener('click', interrupt, true);

  const fontsReady = Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 650))]);
  fontsReady.then(() => {
    if (ended) return;
    player = createIntroReveal(intro);
    if (!player) return finish();
    revealWidth = intro.clientWidth;
    window.addEventListener('resize', handleResize);
    cancel = playReveal(player, finish);
  }).catch(interrupt);
}
