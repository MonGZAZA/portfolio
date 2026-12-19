import { e, links, projectUrl, skillTag } from './render.js';

export const projectFromPath = (path, projects) =>
  projects.find(project => project.standalone !== false && projectUrl(project.id) === path.replace(/\/?$/, '/'));
export const caseStudyTitle = project => project.research?.title || project.displayName || project.title;

const dimensions = {
  '/media/bioform-prototype.webp': [1350, 760],
  '/media/vision-study/cedt-award.webp': [1120, 1400],
  '/media/vision-study/cedt-presentation.webp': [1018, 662],
  '/media/vision-study/fine-award.webp': [1400, 933],
  '/media/vision-study/taiwan-medal.webp': [1400, 934],
  '/media/vision-study/taiwan-demo.webp': [1050, 1400],
  '/media/vision-study/taiwan-booth.webp': [1050, 1400],
  '/media/vision-study/nrct-team.webp': [1400, 1050],
  '/media/vision-study/poster-hd.webp': [2200, 3111],
  '/media/vision-study/app-overview-slide.webp': [1600, 900],
  '/media/vision-study/clinician-workflow-slide-hd.webp': [1600, 900],
  '/media/visionalign-poster.webp': [1058, 1500],
  '/media/vision-study/taiwan-ceremony.webp': [1113, 880],
  '/media/vision-study/fine-presentation.webp': [1200, 800],
  '/media/rice-poster.webp': [953, 1500],
  '/media/rice-events/rice-poster-hd.webp': [3023, 4535],
  '/media/wyiia-presentation.webp': [1500, 690],
  '/media/rice-events/rice-poster-session.webp': [1200, 802],
  '/media/rice-events/rice-symposium-award.webp': [1200, 800],
  '/media/rice-events/bgu-award-photo.webp': [1280, 858],
  '/media/rice-events/silpakorn-award-photo.webp': [1280, 853],
  '/media/rice-events/rice-lightbox.webp': [666, 500],
  '/media/rice-events/rice-lightbox-diagram.webp': [898, 631],
  '/media/rice-events/moisturemate-screen-overview.webp': [950, 452],
  '/media/rice-events/segmentation-sample-photos.webp': [1360, 765],
  '/media/rice-events/wyiia-data-collection.webp': [1360, 765],
  '/media/rice-events/wyiia-app-workflow.webp': [1360, 765],
  '/media/rice-events/nsru-presentation.webp': [976, 713],
  '/media/rice-events/pcshs-oral-presentation.webp': [1200, 800],
  '/media/rice-events/tjs-poster-session.webp': [1200, 800],
  '/media/rice-events/nrct-medal-team.webp': [900, 1200],
  '/media/moisturemate-home.webp': [592, 1280],
  '/media/moisturemate-result.webp': [592, 1280],
  '/media/kmitl-award.webp': [1500, 810],
};

function evidenceFigure(item, isLead = false, riceMedia = false) {
  const [width, height] = dimensions[item.src] || [];
  const image = `<img src="${e(item.src)}" alt="${e(item.alt)}" ${width ? `width="${width}" height="${height}"` : ''} loading="lazy" decoding="async">`;
  return `<figure class="case-figure${isLead ? ' case-figure--lead' : ''}" data-reveal>
    ${riceMedia
      ? `<div class="rice-image${item.cropGrid ? ' rice-segmentation-grid' : ''}"${item.largerHover ? ' data-larger-hover' : ''}><div class="portrait-plane">${item.largerHover ? `<a href="${e(item.src)}" target="_blank" rel="noreferrer" aria-label="Open full-size image: ${e(item.caption)}">${image}</a>` : image}</div></div>`
      : `<a href="${e(item.href)}" target="_blank" rel="noreferrer">${image}</a>`}
    <figcaption${riceMedia ? ' data-scroll-waveform' : ''}>${riceMedia ? `<span data-waveform-text>${e(item.caption)}</span>` : e(item.caption)}</figcaption>
  </figure>`;
}

function leadEvidence(item) {
  const [width, height] = dimensions[item.src] || [0, 0];
  const figure = evidenceFigure(item, true);
  return width > height ? `<div class="case-scene">${figure}</div>` : figure;
}

function projectBrochure({ source, labels, width, height, actionId = 'rice-brochure-action' }) {
  return `<div class="rice-brochure-display" data-image-reveal-group>
    <button class="rice-brochure-flip rice-image" type="button" aria-labelledby="${actionId}">
      <span class="portrait-plane">
        <span class="rice-brochure-sheet">
          ${labels.map((label, index) => `
            <span class="rice-brochure-face image-reveal-frame"${index ? ' aria-hidden="true"' : ''}>
              <img src="${source}-${index + 1}.webp" width="${width}" height="${height}" alt="${e(label)}" loading="lazy" decoding="async">
            </span>`).join('')}
        </span>
      </span>
      <span id="${actionId}" class="rice-brochure-action">
        <span>Click to show reverse side</span><span hidden>Click to show front side</span>
      </span>
    </button>
  </div>`;
}

function riceEvidenceGallery(items, key, event, inlineOnly = false) {
  const prefix = `rice-gallery-${key}`;
  return `<div id="${prefix}" data-project-tabs${event ? ' hidden' : ''}>
    <div class="rice-gallery-picker" role="tablist" aria-label="Project photos" hidden${items.length === 1 ? ' data-single-item' : ''}>
      ${items.map((item, index) => `<button type="button" id="${prefix}-tab-${index}" role="tab" aria-label="${e(item.caption)}" aria-controls="${prefix}-item-${index}" aria-selected="${index === 0}"${index ? ' tabindex="-1"' : ''}>
        <img class="rice-gallery-thumb" src="${e(item.thumb || item.src)}" alt="" width="64" height="44" loading="lazy" decoding="async">
      </button>`).join('')}
    </div>
    <div class="rice-gallery-stage rice-image-group">
      ${items.map((item, index) => `<div id="${prefix}-item-${index}" role="tabpanel" aria-labelledby="${prefix}-tab-${index}"${index ? ' hidden' : ''}>
        ${item.video ? `<figure class="rice-gallery-video"><video autoplay muted loop playsinline preload="metadata" poster="${e(item.src)}" aria-label="${e(item.caption)}"><source src="${e(item.video)}" type="video/mp4"></video><figcaption data-scroll-waveform><span data-waveform-text>${e(item.caption)}</span></figcaption></figure>` : item.brochure ? projectBrochure({
          actionId: `${prefix}-brochure-action`,
          ...item.brochure,
        }) : item.certificate ? `<figure>
          <div class="rice-image"><div class="portrait-plane">
            <img class="rice-certificate-image" src="${e(item.src)}" alt="${e(item.alt || event.title)}" loading="lazy" decoding="async">
          </div></div>
          <figcaption data-scroll-waveform>${inlineOnly
            ? `<span data-waveform-text>${e(item.caption)}</span>`
            : `<a href="${e(item.href || event.certificate)}" target="_blank" rel="noreferrer">Open original certificate</a>`}</figcaption>
        </figure>` : evidenceFigure(item, false, true)}
      </div>`).join('')}
    </div>
  </div>`;
}

const githubIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.7c.6.1.8-.2.8-.5v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.4-2.6-.3-5.3-1.3-5.3-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3 0 0 .9-.3 3.1 1.1a10.6 10.6 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.5.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.7 5.2-5.3 5.5.4.4.8 1.1.8 2.2v3.1c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z"/></svg>`;

function studyPhone(screen, loading = 'eager') {
  return `<div class="rice-image"><div class="portrait-plane rice-phone"><div class="image-reveal-frame">
    <img src="${e(screen.src)}" alt="${e(screen.alt)}" width="${screen.width || 592}" height="${screen.height || 1280}" loading="${loading}" decoding="async">
  </div></div></div>`;
}

const riceEvents = [
  { date: '26 Sep 2024', from: '2024-09-26', logo: 'nstda', certificate: '/media/rice-events/ysc-certificate.pdf', title: '27th Young Scientist Competition (YSC 2025)', result: 'Passed proposal review' },
  { date: '26 Jan 2025', from: '2025-01-26', logo: 'bgu-pcshs', certificate: '/media/rice-events/bgu-pcshs-certificate.pdf', title: 'The 14th BGU–PCSHS Phetchaburi Projects Fair', result: 'First runner-up' },
  { date: '8 Aug 2025', from: '2025-08-08', logo: 'nsru', certificate: '/media/rice-events/nsru-certificate.pdf', title: 'The Artificial Intelligence Innovation Project Competition', result: 'Honorable mention (gold medal level)' },
  { date: '27 Aug 2025', from: '2025-08-27', logo: 'silpakorn', certificate: '/media/rice-events/silpakorn-certificate.pdf', title: 'Silpakorn University Science Week', result: 'Third place' },
  { date: '1 Oct 2025', from: '2025-10-01', logo: 'pcshs', certificate: '/media/rice-events/pcshs-certificate.pdf', title: 'The 5th PCSHS Science Symposium 2025', result: 'Gold medal and second runner-up', highlight: true },
  { date: '7–10 Oct 2025', from: '2025-10-07', logo: 'wyiia', certificate: '/media/rice-events/wyiia-certificate.jpg', title: 'World Youth Invention & Innovation Award 2025', result: 'Gold medal', highlight: true },
  { date: '12–14 Nov 2025', from: '2025-11-12', logo: 'ieee', mark: '/media/rice-events/isai-nlp-logo.webp', certificate: '/media/rice-events/isai-nlp-certificate.pdf', title: '20th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP 2025)', result: 'Presented' },
  { date: '16–20 Dec 2025', from: '2025-12-16', logo: 'tjs', certificate: '/media/rice-events/tjs-certificate.pdf', title: 'Thailand–Japan Student Science Fair 2025', result: 'Participated' },
  { date: '9 Jan 2026', from: '2026-01-09', logo: 'nrct', mark: '/media/rice-events/nrct-partners.webp', title: 'Thailand I-New Gen Award 2026', result: 'Gold medal', certificate: '/media/moisturemate-gold.pdf', highlight: true },
];

function projectEventList(events, inlineOnly) {
  return `<ol class="rice-event-list">${events.map(event => `
    <li class="rice-event${event.highlight ? ' rice-event-highlight' : ''}" data-scroll-waveform>
      <span class="rice-event-mark${event.logo === 'cedt' ? ' rice-event-mark--cedt' : ''}"><img class="rice-event-logo" src="${e(event.mark || (event.logo === 'pcshs' ? '/media/pcshs-phetchaburi-emblem.webp' : `/media/rice-events/${event.logo}.webp`))}" width="44" height="44" alt="" loading="lazy"></span>
      <div class="rice-event-copy">
        <div class="rice-event-meta">
          ${event.date ? `<time datetime="${event.from}" data-reveal-speed="slow" data-waveform-text data-reveal-subtitle="follow-up">${e(event.date)}</time>` : ''}
          <${inlineOnly ? 'button type="button"' : `a href="${e(event.certificate)}" target="_blank" rel="noreferrer"`} class="rice-certificate" data-waveform-actions data-event-gallery="${event.logo}" aria-controls="rice-event-gallery"
            aria-labelledby="rice-events-${event.logo}-title rice-events-${event.logo}-certificate">
            <span class="rice-event-action-label" aria-hidden="true">View media</span><span class="rice-event-arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h9M8 4l4 4-4 4"/></svg>
            </span>
            <span id="rice-events-${event.logo}-certificate" class="rice-certificate-label">View event media</span>
          </${inlineOnly ? 'button' : 'a'}>
        </div>
        <div class="rice-event-description" data-localized-group>
          <div class="rice-event-summary">
            <h3 id="rice-events-${event.logo}-title" data-reveal-subtitle="follow-up">${e(event.title)}</h3>
            <p class="rice-event-result" data-reveal-subtitle="follow-up">${e(event.result)}</p>
          </div>
        </div>
      </div>
    </li>`).join('')}</ol>`;
}

function projectRecognition(id, events, photos, eventMedia, inlineOnly = false) {
  return `<section class="rice-section" aria-labelledby="${id}" data-rice-events data-project-recognition>
    <div data-scroll-waveform><h2 id="${id}">Presentations and Recognition</h2></div>
    <div class="rice-events-layout" id="rice-events">
      ${projectEventList(events, inlineOnly)}
      <div class="rice-evidence" id="rice-event-gallery" aria-labelledby="rice-event-gallery-title">
        <div class="rice-gallery-header">
          <h3 id="rice-event-gallery-title" tabindex="-1" aria-live="polite">
            <span data-gallery-title="rice-gallery-all">Project photos</span>
            ${events.map(event => `<span data-gallery-title="rice-gallery-${event.logo}" hidden>${e(event.title)}</span>`).join('')}
          </h3>
          <button type="button" data-event-gallery-reset hidden>Project photos</button>
        </div>
        ${riceEvidenceGallery(photos, 'all')}
        ${events.map(event => {
          const items = eventMedia[event.logo] || [];
          if (!event.certificate) return riceEvidenceGallery(items, event.logo, event);
          const filename = event.certificate.split('/').at(-1);
          const src = event.preview || (filename.endsWith('.pdf')
            ? `/media/rice-events/previews/${filename.replace(/\.pdf$/, '.webp')}`
            : event.certificate);
          return riceEvidenceGallery([{ src, caption: 'Certificate', certificate: true }, ...items], event.logo, event, inlineOnly);
        }).join('')}
      </div>
    </div>
  </section>`;
}

function riceResearchPage(project, chapter) {
  const ieeeUrl = 'https://ieeexplore.ieee.org/document/11320486';
  const appUrl = 'https://github.com/MonGZAZA/finding-rice-moisture-with-picture-a-moblie-phone-adaptation-';
  const appScreens = [
    { src: '/media/moisturemate-home.webp', alt: 'MoistureMate home screen with measurement controls and history', caption: 'Home and history' },
    { src: '/media/moisturemate-result.webp', alt: 'MoistureMate result screen with a rice photo and moisture gauge', caption: 'Moisture reading' },
  ];
  const resultScreen = appScreens[1];
  const posterSession = { src: '/media/rice-events/rice-poster-session.webp', alt: 'Kirati beside the rice-moisture research poster', caption: 'Rice-moisture poster session' };
  const symposium = { src: '/media/rice-events/rice-symposium-award.webp', alt: 'Kirati receiving the second runner-up award on the PCSHS Science Symposium stage', caption: 'PCSHS Science Symposium awards ceremony' };
  const bgu = { src: '/media/rice-events/bgu-award-photo.webp', alt: 'Kirati and his teammate holding their BGU–PCSHS project fair certificates', caption: 'BGU–PCSHS Projects Fair awards' };
  const silpakorn = { src: '/media/rice-events/silpakorn-award-photo.webp', alt: 'The team holding green certificate folders at Silpakorn University Science Week', caption: 'Silpakorn University Science Week awards' };
  const lightbox = { src: '/media/rice-events/rice-lightbox.webp', alt: 'A camera on a tripod aimed into the lightbox used to photograph rice samples', caption: 'Camera and lightbox setup' };
  const samplePhotos = { src: '/media/rice-events/segmentation-sample-photos.webp', thumb: '/media/rice-events/segmentation-input.webp', alt: 'Eight rice paddy photos taken against different backgrounds', caption: 'Sample photos for segmentation', cropGrid: true };
  const posters = project.media.map(item => item.src === '/media/rice-poster.webp'
    ? { ...item, thumb: item.src, src: '/media/rice-events/rice-poster-hd.webp', largerHover: true }
    : item);
  const brochure = { src: '/media/rice-events/previews/moisturemate-brochure-1.webp', caption: 'MoistureMate brochure', brochure: {
    source: '/media/rice-events/previews/moisturemate-brochure',
    labels: ['MoistureMate brochure · Front and workflow', 'MoistureMate brochure · App screens and features'],
    width: 1600, height: 1132,
  } };
  const projectPhotos = [
    ...posters,
    brochure,
    { src: '/media/rice-events/rice-lightbox-diagram.webp', alt: 'Diagram of the camera, lights, and rice tray inside the 20 cm lightbox', caption: 'Lightbox diagram' },
    { src: '/media/rice-events/moisturemate-screen-overview.webp', alt: 'Five MoistureMate screens showing the flow from home to measurement history', caption: 'MoistureMate screen overview' },
    lightbox,
    samplePhotos,
    { src: '/media/rice-events/regression-samples-grid.webp', thumb: '/media/rice-events/regression-samples/0179.webp', alt: 'Eight rice paddy samples from the regression research dataset', caption: 'Rice samples from the regression research dataset' },
  ];
  const eventMedia = {
    'bgu-pcshs': [bgu, posterSession],
    nsru: [{ src: '/media/rice-events/nsru-presentation.webp', alt: 'Three students presenting on stage with microphones', caption: 'Nakhon Sawan Rajabhat University presentation' }],
    silpakorn: [silpakorn],
    pcshs: [symposium, { src: '/media/rice-events/pcshs-oral-presentation.webp', alt: 'Kirati presenting MoistureMate to a judging panel', caption: 'PCSHS Science Symposium oral presentation' }],
    wyiia: [
      ...chapter.media,
      { src: '/media/rice-events/wyiia-data-collection.webp', alt: 'Slide showing the lightbox, reference moisture meter, and a photographed rice paddy sample', caption: 'MoistureMate presentation · Data collection' },
      { src: '/media/rice-events/wyiia-app-workflow.webp', alt: 'Slide showing the app from image capture to moisture reading and saved history', caption: 'MoistureMate presentation · App workflow' },
    ],
    tjs: [
      ...posters,
      { src: '/media/rice-events/tjs-poster-session.webp', alt: 'Kirati discussing the research beside the project poster', caption: 'Thailand–Japan Student Science Fair poster session' },
    ],
    nrct: [
      { src: '/media/rice-events/nrct-medal-team.webp', alt: 'The MoistureMate team holding their medal and certificates at the exhibition booth', caption: 'Thailand I-New Gen Award gold medal' },
    ],
  };
  const samples = [
    { src: '/media/rice-sample-293.webp', width: 438, height: 368, moisture: '29.3%' },
    { src: '/media/rice-sample-096.webp', width: 435, height: 365, moisture: '9.6%' },
  ];
  const results = [
    ['0.840', 'Model fit (R²)'],
    ['2.270', 'Root mean squared error'],
    ['1.703', 'Mean absolute error'],
    ['9.75%', 'Mean absolute percentage error'],
  ];
  return `
    <article class="container case-study rice-study">
      <a class="rice-back" href="/work/" data-scroll-waveform>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-waveform-actions><path d="M13 8H3m4-4L3 8l4 4"/></svg>
        <span data-waveform-text>All projects</span>
      </a>
      <header class="rice-heading">
        <div data-intro-reveal>
          <h1>Estimating Rice Paddy Moisture from Color</h1>
          <div class="rice-citation" data-waveform-rule data-reveal-speed="fast">
            <div class="rice-byline">
              <cite lang="en" data-reveal-subtitle="follow-up">${e(caseStudyTitle(project))}</cite>
              <p class="rice-authors" data-reveal-subtitle="follow-up">Kirati Pothidang, Ritchanon Bunseng, Waiyawat Suansawan</p>
              <p class="rice-author-role" data-reveal-subtitle="follow-up">First author and conference presenter</p>
            </div>
            <div class="rice-publication">
              <p class="rice-venue" data-reveal-subtitle="follow-up">iSAI-NLP · 12–14 November 2025</p>
              <p class="rice-conference-name" lang="en" data-reveal-subtitle="follow-up">20th International Joint Symposium on Artificial Intelligence and Natural Language Processing</p>
            </div>
            <div class="rice-source-links" data-waveform-actions>
              <a class="rice-ieee-link" href="${ieeeUrl}" target="_blank" rel="noreferrer" aria-label="IEEE Xplore" title="IEEE Xplore">
                <span class="rice-ieee-mark" aria-hidden="true"></span>
              </a>
              <a href="https://github.com/MonGZAZA/Rice-Moisture-Predict-via-Color" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                ${githubIcon}
              </a>
            </div>
          </div>
        </div>
        <div class="rice-hero-media rice-image-group" data-image-reveal-group>
          <div class="rice-sample-pair">
            ${samples.map(sample => `<figure>
              <div class="rice-image"><div class="portrait-plane image-reveal-frame"><img src="${sample.src}" alt="Rice paddy sample" width="${sample.width}" height="${sample.height}" decoding="async"></div></div>
              <figcaption data-scroll-waveform><div data-waveform-text><strong>${sample.moisture}</strong> <span>measured moisture</span></div></figcaption>
            </figure>`).join('')}
          </div>
          <figure class="rice-hero-app">
            ${studyPhone(resultScreen)}
            <figcaption data-scroll-waveform><span data-waveform-text>MoistureMate</span></figcaption>
          </figure>
        </div>
      </header>
      <section class="rice-section project-problem" aria-labelledby="rice-problem">
        <div data-scroll-waveform><h2 id="rice-problem">Why measure rice paddy moisture?</h2></div>
        <div data-scroll-waveform>
          <p data-reveal-subtitle="follow-up">Before storing rice paddy, you need to know whether it still needs drying. A moisture tester gives you a reading, but you might not have one at hand. I wanted to find out how much a photo could tell us.</p>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="rice-method">
        <div data-scroll-waveform><h2 id="rice-method">What I did</h2></div>
        <div class="rice-method" data-scroll-waveform>
          <p data-reveal-subtitle="follow-up">I used readings from a rice paddy moisture tester as the reference, then tested how closely the model could estimate those readings from photos.</p>
          <ol>
            <li data-waveform-text data-reveal-subtitle="follow-up">Photographed 296 rice paddy samples under controlled lighting and camera settings.</li>
            <li data-waveform-text data-reveal-subtitle="follow-up">Selected 38 color features for a multiple linear regression model.</li>
            <li data-waveform-text data-reveal-subtitle="follow-up">Trained on 85% of the samples and tested on the remaining 15%.</li>
          </ol>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="rice-results">
        <div data-scroll-waveform><h2 id="rice-results">Held-out test results</h2></div>
        <div class="rice-findings">
          <figure>
            <div class="rice-image"><div class="portrait-plane"><img src="/media/rice-predicted-vs-actual.webp" width="928" height="590" loading="lazy" decoding="async" alt="Scatter plot of measured and predicted rice paddy moisture"></div></div>
            <figcaption data-scroll-waveform><span data-waveform-text data-reveal-subtitle="follow-up">Measured vs. predicted moisture</span></figcaption>
          </figure>
          <div class="rice-results-summary">
            <dl class="rice-results">${results.map(([value, label]) => `<div data-scroll-waveform><dt data-waveform-text>${e(label)}</dt><dd data-waveform-text>${e(value)}</dd></div>`).join('')}</dl>
            <div data-scroll-waveform><p class="rice-result-note" data-reveal-subtitle="follow-up">${e(project.research.note)}</p></div>
          </div>
        </div>
      </section>
      <section class="rice-section rice-adaptation" aria-labelledby="rice-adaptation">
        <div class="rice-app-heading" data-scroll-waveform>
          <h2 id="rice-adaptation">MoistureMate</h2>
          <ul class="rice-app-stack" aria-label="Tools used in MoistureMate" data-waveform-actions>
            ${['Flutter', 'Dart', 'Xcode', 'Swift'].map(tool => `<li>${skillTag(tool)}</li>`).join('')}
          </ul>
        </div>
        <div class="rice-app">
          <div class="rice-app-copy" data-scroll-waveform data-reveal-speed="fast">
            <p data-reveal-subtitle="follow-up">Our single-channel DeepLabV3 model runs on the phone and finds the rice in the frame. MoistureMate estimates moisture from the color of those pixels.</p>
            <figure class="rice-segmentation" data-image-reveal-group>
              <div class="rice-segmentation-example">
                <div class="rice-image"><div class="portrait-plane image-reveal-frame"><img src="/media/rice-events/segmentation-input.webp" width="234" height="233" alt="Rice grains and background in a phone photo" decoding="async"></div></div>
                <span data-waveform-text data-reveal-subtitle="follow-up">Input photo</span>
              </div>
              <span class="rice-segmentation-arrow" aria-hidden="true" data-waveform-actions><svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h9M8 4l4 4-4 4"/></svg></span>
              <div class="rice-segmentation-example">
                <div class="rice-image"><div class="portrait-plane image-reveal-frame"><img src="/media/rice-events/segmentation-mask.webp" width="234" height="233" alt="Black-and-white mask isolating the rice" decoding="async"></div></div>
                <span data-waveform-text data-reveal-subtitle="follow-up">Rice mask</span>
              </div>
            </figure>
            <p class="rice-app-collection" data-reveal-subtitle="follow-up">For segmentation, we collected 74 photos and 17 videos and extracted 703 frames. The images have no pixel-level labels.</p>
            <p class="rice-app-features" data-reveal-subtitle="follow-up">The Flutter app shows the moisture estimate and an indicative price, and keeps photo readings in an offline history.</p>
            <div class="rice-source-links rice-app-source" data-waveform-actions>
              <a href="${appUrl}" target="_blank" rel="noreferrer" aria-label="MoistureMate source code on GitHub">${githubIcon}</a>
            </div>
          </div>
          <div class="rice-app-screens rice-image-group">
              ${appScreens.map(screen => `<figure class="case-figure">
                ${studyPhone(screen, 'lazy')}
                <figcaption data-scroll-waveform><span data-waveform-text>${e(screen.caption)}</span></figcaption>
              </figure>`).join('')}
          </div>
        </div>
      </section>
      ${projectRecognition('rice-materials', riceEvents, projectPhotos, eventMedia)}
      <nav class="rice-footer" data-scroll-waveform aria-label="Related pages">
        <a href="/journey/#chapter-${project.chapter}"><span data-waveform-text>Related timeline entry</span> <span data-waveform-actions aria-hidden="true">→</span></a>
      </nav>
    </article>`;
}

const visionMedia = '/media/vision-study/';
const visionEvents = [
  { logo: 'cedt', mark: visionMedia + 'cedt-summit-mark.webp', date: '11 May 2025', from: '2025-05-11', title: 'CEDT Innovation Summit 2025 Hackathon', result: 'Consolation prize · Medical track', certificate: visionMedia + 'cedt-certificate.webp' },
  { logo: 'change', date: '15 Aug 2025', from: '2025-08-15', title: 'CHANGE Innovation Awards 2025', result: 'Silver medal (qualifying round) and CEIN Standard certification', certificate: visionMedia + 'change-certificate.jpeg' },
  { logo: 'iid', mark: visionMedia + 'iid-wordmark.webp', date: '11–14 Sep 2025', from: '2025-09-11', title: '12th Indonesia Inventors Day', result: 'Gold medal', highlight: true },
  { logo: 'taiwan', date: '18 Oct 2025', from: '2025-10-18', title: 'Taiwan Innotech Expo 2025', result: 'Bronze medal' },
  { logo: 'fine', date: '12 Nov 2025', from: '2025-11-12', title: 'Future Invention of Next Gen Entrepreneur (FINE 2025)', result: 'First runner-up' },
  { logo: 'nrct', date: '9 Jan 2026', from: '2026-01-09', title: 'Thailand I-New Gen Award 2026', result: 'Gold medal', highlight: true, certificate: '/media/visionalign-gold.pdf', mark: '/media/rice-events/nrct-partners.webp' },
].map(event => ({
  ...event,
  mark: event.mark || visionMedia + event.logo + '-mark.webp',
  certificate: event.certificate || (event.preview ? undefined : visionMedia + event.logo + '-certificate.pdf'),
  preview: event.preview || (event.certificate && !event.certificate.endsWith('.pdf') ? event.certificate : visionMedia + event.logo + '-certificate.webp'),
}));

function visionAlignPage(project) {
  const home = { src: visionMedia + 'patient-home.webp', alt: 'VisionAlign patient home screen with exercises, statistics, and calibration', width: 312, height: 681 };
  const progress = { src: visionMedia + 'patient-progress.webp', alt: 'VisionAlign patient progress screen with a session history chart', width: 278, height: 621 };
  const patientScreen = { src: visionMedia + 'patient-app-flow-preview.webp', caption: 'VisionAlign patient app flow · Demo data' };
  const clinicianScreen = { src: visionMedia + 'therapy-exercises-preview.webp', video: visionMedia + 'therapy-exercises.mp4', caption: 'VisionAlign therapy exercises · Demo data' };
  const brochure = {
    src: visionMedia + 'brochure-1.webp', caption: 'VisionAlign brochure',
    brochure: {
      source: visionMedia + 'brochure',
      labels: ['VisionAlign brochure · Overview and telehealth', 'VisionAlign brochure · App features'],
      width: 1500, height: 1061,
    },
  };
  const posters = project.media.map(item => ({ ...item, thumb: item.src, src: visionMedia + 'poster-hd.webp', largerHover: true }));
  const photos = [...posters, brochure, patientScreen, clinicianScreen];
  const eventMedia = {
    cedt: [
      { src: visionMedia + 'cedt-award.webp', caption: 'CEDT Medical Track award announcement', alt: 'Medical Track consolation prize announcement with the VisionAlign team' },
      { src: visionMedia + 'cedt-presentation.webp', caption: 'VisionAlign pitch at CEDT', alt: 'The team presenting the VisionAlign business model on stage' },
    ],
    change: [{ src: visionMedia + 'cein-certificate.webp', caption: 'CEIN Standard certificate', certificate: true }],
    fine: [
      { src: visionMedia + 'fine-presentation.webp', alt: 'The VisionAlign team presenting the app at UTCC', caption: 'VisionAlign presentation at FINE 2025' },
      { src: visionMedia + 'fine-award.webp', caption: 'FINE 2025 first runner-up award', alt: 'The VisionAlign team holding the first runner-up award at UTCC' },
    ],
    taiwan: [
      { src: visionMedia + 'taiwan-medal.webp', caption: 'Taiwan Innotech Expo bronze medal', alt: 'The VisionAlign team holding the bronze medal and certificate' },
      { src: visionMedia + 'taiwan-demo.webp', caption: 'VisionAlign demonstration at Taiwan Innotech Expo', alt: 'The team demonstrating the app and clinician portal to visitors' },
      { src: visionMedia + 'taiwan-booth.webp', caption: 'VisionAlign booth at Taiwan Innotech Expo', alt: 'The team at the exhibition booth with the app, portal, poster, and brochure' },
    ],
    nrct: [
      { src: visionMedia + 'nrct-team.webp', caption: 'VisionAlign team at Thailand I-New Gen Award', alt: 'Three VisionAlign team members in front of their exhibition poster' },
      brochure,
      ...posters,
    ],
  };
  return `
    <article class="container case-study vision-study">
      <a class="rice-back" href="/work/" data-scroll-waveform>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-waveform-actions><path d="M13 8H3m4-4L3 8l4 4"/></svg>
        <span data-waveform-text>All projects</span>
      </a>
      <header class="rice-heading vision-heading">
        <div class="vision-header" data-intro-reveal>
          <h1>VisionAlign</h1>
          <p data-reveal-subtitle="follow-up">Eye-tracking exercises on the phone, with a web portal for clinicians to review progress.</p>
          <div class="rice-citation" data-waveform-rule>
            <ul class="rice-app-stack" aria-label="Tools used to build VisionAlign" data-waveform-actions>
              ${['Flutter', 'Dart', 'Xcode', 'Vite + React', 'Firebase'].map(skill => `<li>${skillTag(skill)}</li>`).join('')}
            </ul>
            <div class="rice-source-links" data-waveform-actions>
              <a href="https://github.com/MonGZAZA/Strabismus-app-therapy-with-eye-tracking" target="_blank" rel="noreferrer" aria-label="VisionAlign on GitHub (private repository)" title="VisionAlign on GitHub (private repository)">${githubIcon} GitHub</a>
            </div>
          </div>
        </div>
        <div class="vision-showcase rice-image-group" data-image-reveal-group>
        <figure class="vision-patient">
          ${studyPhone(home)}
          <figcaption data-scroll-waveform><span data-waveform-text>Patient app</span></figcaption>
        </figure>
        <figure class="vision-clinician">
          <div class="rice-image"><div class="portrait-plane vision-dashboard image-reveal-frame">
            <img src="${visionMedia}clinician-dashboard-full.webp" width="1024" height="949" alt="VisionAlign clinician dashboard with session history, progress chart, and notes" decoding="async">
          </div></div>
          <figcaption data-scroll-waveform><span data-waveform-text>Clinician portal · Demo data</span></figcaption>
        </figure>
        </div>
      </header>
      <section class="rice-section project-problem" aria-labelledby="vision-problem">
        <div data-scroll-waveform><h2 id="vision-problem">What happens between visits?</h2></div>
        <div data-scroll-waveform>
          <p data-reveal-subtitle="follow-up">A clinician can watch how a patient follows a target during an appointment. Once the patient starts practising at home, the clinician has less to go on. We built VisionAlign to guide those exercises and give clinicians a record of each attempt to review.</p>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="vision-workflow">
        <div data-scroll-waveform><h2 id="vision-workflow">From a session to follow-up</h2></div>
        <div class="vision-workflow">
          <div>
            <div data-scroll-waveform><p data-reveal-subtitle="follow-up">${e(project.contribution)}</p></div>
            <dl class="vision-steps">
              ${[
                ['Calibrate', 'A nine-point EyeDID calibration maps gaze coordinates to the screen before an exercise.'],
                ['Practice', 'Patients follow moving or jumping targets in pencil push-ups, smooth pursuit, and saccade drills. The app records gaze accuracy and keeps a local attempt history.'],
                ['Review', 'Firestore syncs exercise history to the React portal. Clinicians can check daily goals and accuracy trends, review individual attempts, and send notes back to the app.'],
              ].map(([title, body]) => `<div data-scroll-waveform><dt data-waveform-text>${e(title)}</dt><dd data-waveform-text data-reveal-subtitle="follow-up">${e(body)}</dd></div>`).join('')}
            </dl>
            <div data-scroll-waveform><p class="rice-result-note" data-reveal-subtitle="follow-up">We also built a front-camera screening prototype based on the Hirschberg test. It was designed to explore screening with a phone camera.</p></div>
          </div>
          <figure class="vision-progress">
            ${studyPhone(progress, 'lazy')}
            <figcaption data-scroll-waveform><span data-waveform-text>Patient progress · Demo data</span></figcaption>
          </figure>
        </div>
      </section>
      ${projectRecognition('vision-recognition', visionEvents, photos, eventMedia, true)}
      <nav class="rice-footer" data-scroll-waveform aria-label="Related pages">
        <a href="/journey/#chapter-${project.chapter}"><span data-waveform-text>Related timeline entry</span> <span data-waveform-actions aria-hidden="true">→</span></a>
      </nav>
    </article>`;
}

export function projectMarkup(project, data) {
  const chapter = data.journey[project.chapter - 1];
  if (project.id === 'rice-moisture-ieee') return riceResearchPage(project, chapter);
  if (project.id === 'strabismus-platform') return visionAlignPage(project);
  const [lead, ...materials] = [...(project.extraMedia || []), ...(chapter?.media || []), ...(project.media || [])];
  const title = caseStudyTitle(project);
  return `
    <article class="container case-study">
      <header class="case-header hero-stagger" data-intro-reveal>
        <a class="text-link" href="/work/">All projects</a>
        <p class="eyebrow">${e([project.category, project.year].filter(Boolean).join(' · '))}</p>
        <h1>${e(title)}</h1>
        <p class="case-description" data-reveal-subtitle>${e(project.description)}</p>
      </header>
      ${lead ? leadEvidence(lead) : ''}
      <div class="case-content" data-reveal>
        <section class="case-narrative"><h2>What I did</h2><p>${e(project.contribution)}</p></section>
        <section class="case-narrative"><h2>Results</h2><div><p>${e(project.research?.text || project.outcome)}</p>
          ${project.research ? `<p class="case-note">${e(project.research.note)}</p>` : ''}
        </div></section>
      </div>
      ${materials.length || project.links?.length ? `
        <section class="case-materials">
          <h2>Photos and documents</h2>
          <div class="project-links">${links(project.links)}</div>
          ${materials.length ? `<div class="case-gallery">${materials.map(item => evidenceFigure(item)).join('')}</div>` : ''}
        </section>` : ''}
      <nav class="case-nav" aria-label="Related pages">
        ${chapter ? `<a href="/journey/#chapter-${project.chapter}">Related timeline entry</a>` : ''}
        <a href="/#projects">All projects</a>
      </nav>
    </article>`;
}

export function renderProjectPage(html, project, data) {
  const title = e(caseStudyTitle(project));
  return html
    .replace(/<main id="main">[\s\S]*?<\/main>/, () => `<main id="main">${projectMarkup(project, data)}</main>`)
    .replace('<title>' + e(data.meta.title) + '</title>', `<title>${title} | Kirati Pothidang</title>`)
    .replace(/(<meta name="description" content=")[^"]*/g, (_, start) => start + e(project.description))
    .replace(/(<meta property="og:title" content=")[^"]*/g, (_, start) => start + title)
    .replace(/(<meta property="og:description" content=")[^"]*/g, (_, start) => start + e(project.description));
}
