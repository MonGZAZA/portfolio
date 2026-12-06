import { e, links, projectUrl, skillTag } from './render.js';

export const projectFromPath = (path, projects) =>
  projects.find(project => projectUrl(project.id) === path.replace(/\/?$/, '/'));
export const caseStudyTitle = project => project.research?.title || project.displayName || project.title;

const highlights = {
  'nectec-tv-ai': [['0.91', 'EasyOCR IoU'], ['88.5%', 'BERT accuracy'], ['93%', 'YOLOv11 precision']],
  'more-innovations': [['Winner', 'KMITL AI Mystery Box'], ['Top 20', 'Samsung Solve for Tomorrow'], ['Finalist', 'micro:bit']],
};

const dimensions = {
  '/media/visionalign-poster.webp': [1058, 1500],
  '/media/vision-study/taiwan-ceremony.webp': [1113, 880],
  '/media/vision-study/fine-presentation.webp': [1200, 800],
  '/media/rice-poster.webp': [953, 1500],
  '/media/wyiia-presentation.webp': [1500, 690],
  '/media/rice-events/rice-poster-session.webp': [1200, 802],
  '/media/rice-events/rice-symposium-award.webp': [1200, 800],
  '/media/rice-events/bgu-award-photo.webp': [1280, 858],
  '/media/rice-events/silpakorn-award-photo.webp': [1280, 853],
  '/media/rice-events/rice-lightbox.webp': [666, 500],
  '/media/rice-events/segmentation-sample-photos.webp': [1360, 765],
  '/media/rice-events/wyiia-data-collection.webp': [1360, 765],
  '/media/rice-events/wyiia-app-workflow.webp': [1360, 765],
  '/media/rice-events/isai-nlp-rice-color-split.webp': [1361, 678],
  '/media/rice-events/tjs-poster-methodology.webp': [1361, 506],
  '/media/moisturemate-home.webp': [592, 1280],
  '/media/moisturemate-result.webp': [592, 1280],
  '/media/kmitl-award.webp': [1500, 810],
};

function evidenceFigure(item, isLead = false, riceMedia = false) {
  const [width, height] = dimensions[item.src] || [];
  const image = `<img src="${e(item.src)}" alt="${e(item.alt)}" ${width ? `width="${width}" height="${height}"` : ''} loading="lazy" decoding="async">`;
  return `<figure class="case-figure${isLead ? ' case-figure--lead' : ''}" data-reveal>
    ${riceMedia
      ? `<div class="rice-image"><div class="portrait-plane">${image}</div></div>`
      : `<a href="${e(item.href)}" target="_blank" rel="noreferrer">${image}</a>`}
    <figcaption${riceMedia ? ' data-scroll-waveform' : ''}>${riceMedia ? `<span data-waveform-text>${e(item.caption)}</span>` : e(item.caption)}</figcaption>
  </figure>`;
}

function leadEvidence(item) {
  const [width, height] = dimensions[item.src] || [0, 0];
  const figure = evidenceFigure(item, true);
  return width > height ? `<div class="case-scene">${figure}</div>` : figure;
}

function projectBrochure({ source, labels, width, height }) {
  return `<div class="rice-brochure-display" data-image-reveal-group>
    <button class="rice-brochure-flip rice-image" type="button" aria-labelledby="rice-brochure-action">
      <span class="portrait-plane">
        <span class="rice-brochure-sheet">
          ${labels.map((label, index) => `
            <span class="rice-brochure-face image-reveal-frame"${index ? ' aria-hidden="true"' : ''}>
              <img src="${source}-${index + 1}.webp" width="${width}" height="${height}" alt="${e(label)}" loading="lazy" decoding="async">
            </span>`).join('')}
        </span>
      </span>
      <span id="rice-brochure-action" class="rice-brochure-action">
        <span>Show reverse side</span><span hidden>Show front side</span>
      </span>
    </button>
  </div>`;
}

function riceEvidenceGallery(items, key, event) {
  const prefix = `rice-gallery-${key}`;
  return `<div id="${prefix}" data-project-tabs${event ? ' hidden' : ''}>
    <div class="rice-gallery-picker" role="tablist" aria-label="Project photos" hidden${items.length === 1 ? ' data-single-item' : ''}>
      ${items.map((item, index) => `<button type="button" id="${prefix}-tab-${index}" role="tab" aria-label="${e(item.caption)}" aria-controls="${prefix}-item-${index}" aria-selected="${index === 0}"${index ? ' tabindex="-1"' : ''}>
        <img class="rice-gallery-thumb" src="${e(item.src)}" alt="" width="64" height="44" loading="lazy" decoding="async">
      </button>`).join('')}
    </div>
    <div class="rice-gallery-stage rice-image-group">
      ${items.map((item, index) => `<div id="${prefix}-item-${index}" role="tabpanel" aria-labelledby="${prefix}-tab-${index}"${index ? ' hidden' : ''}>
        ${item.brochure ? projectBrochure({
          source: '/media/rice-events/previews/moisturemate-brochure',
          labels: ['MoistureMate brochure · Front and workflow', 'MoistureMate brochure · App screens and features'],
          width: 1600, height: 1132,
        }) : item.certificate ? `<figure>
          <div class="rice-image"><div class="portrait-plane">
            <img class="rice-certificate-image" src="${e(item.src)}" alt="${e(event.title)}" loading="lazy" decoding="async">
          </div></div>
          <figcaption><a href="${e(event.certificate)}" target="_blank" rel="noreferrer">Open original certificate</a></figcaption>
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
  { date: '8 Aug 2025', from: '2025-08-08', logo: 'nsru', certificate: '/media/rice-events/nsru-certificate.pdf', title: 'AI Innovation Project Competition', result: 'Honorable mention (gold medal level)' },
  { date: '27 Aug 2025', from: '2025-08-27', logo: 'silpakorn', certificate: '/media/rice-events/silpakorn-certificate.pdf', title: 'Silpakorn University Science Week', result: 'Third place' },
  { date: '1 Oct 2025', from: '2025-10-01', logo: 'pcshs', certificate: '/media/rice-events/pcshs-certificate.pdf', title: 'The 5th PCSHS Science Symposium', result: 'Gold medal and second runner-up', highlight: true },
  { date: '7–10 Oct 2025', from: '2025-10-07', logo: 'wyiia', certificate: '/media/rice-events/wyiia-certificate.jpg', title: 'World Youth Invention & Innovation Award 2025', result: 'Gold medal', highlight: true },
  { date: '12–14 Nov 2025', from: '2025-11-12', logo: 'ieee', mark: '/media/rice-events/isai-nlp-logo.webp', certificate: '/media/rice-events/isai-nlp-certificate.pdf', title: 'iSAI-NLP 2025', result: 'Presented' },
  { date: '16–20 Dec 2025', from: '2025-12-16', logo: 'tjs', certificate: '/media/rice-events/tjs-certificate.pdf', title: 'Thailand–Japan Student Science Fair 2025', result: 'Participated' },
  { date: '9 Jan 2026', from: '2026-01-09', logo: 'nrct', mark: '/media/rice-events/nrct-partners.webp', title: 'Thailand I-New Gen Award 2026', result: 'Gold medal', certificate: '/media/moisturemate-gold.pdf', highlight: true },
];

const certificateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-3M7 8h10M7 11h3m0 6v4l2-1.5 2 1.5v-4"/><circle cx="12" cy="15" r="2.5"/></svg>`;

function projectEventList(events, panel, inline = false) {
  return `<ol class="rice-event-list">${events.map(event => `
    <li class="rice-event${event.highlight ? ' rice-event-highlight' : ''}" data-scroll-waveform>
      <span class="rice-event-mark"><img class="rice-event-logo" src="${e(event.mark || (event.logo === 'pcshs' ? '/media/pcshs-phetchaburi-emblem.webp' : `/media/rice-events/${event.logo}.webp`))}" width="44" height="44" alt="" loading="lazy"></span>
      <div class="rice-event-copy">
        <div class="rice-event-meta">
          <time datetime="${event.from}" data-waveform-text data-reveal-subtitle="follow-up">${e(event.date)}</time>
          ${event.certificate ? `<a class="rice-certificate" href="${e(event.certificate)}" target="_blank" rel="noreferrer" data-waveform-actions${inline ? ` data-event-gallery="${event.logo}" aria-controls="rice-event-gallery"` : ''}${event.preview ? ` data-certificate-preview="${e(event.preview)}"` : ''}
            aria-labelledby="rice-${panel}-${event.logo}-title rice-${panel}-${event.logo}-certificate">
            ${inline ? `<span class="rice-event-action-label" aria-hidden="true">View media</span><span class="rice-event-arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h9M8 4l4 4-4 4"/></svg>
            </span>` : certificateIcon}
            <span id="rice-${panel}-${event.logo}-certificate" class="rice-certificate-label">${inline ? 'View event media' : 'View certificate'}</span>
          </a>` : ''}
        </div>
        <div class="rice-event-description" data-localized-group>
          <div class="rice-event-summary">
            <h3 id="rice-${panel}-${event.logo}-title" data-reveal-subtitle="follow-up">${e(event.title)}</h3>
            <p class="rice-event-result" data-reveal-subtitle="follow-up">${e(event.result)}</p>
          </div>
        </div>
      </div>
    </li>`).join('')}</ol>`;
}

function certificatePreview() {
  return `<dialog class="rice-certificate-preview" aria-labelledby="rice-certificate-preview-title">
          <div class="rice-preview-header">
            <h3 id="rice-certificate-preview-title">Certificate preview</h3>
            <form method="dialog"><button type="submit" autofocus>Close</button></form>
          </div>
          <div class="rice-preview-body"></div>
          <a class="rice-preview-original" target="_blank" rel="noreferrer">Open original certificate</a>
        </dialog>`;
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
  const samplePhotos = { src: '/media/rice-events/segmentation-sample-photos.webp', alt: 'Eight rice paddy photos taken against different backgrounds', caption: 'Sample photos for segmentation' };
  const eventMedia = {
    'bgu-pcshs': [bgu],
    silpakorn: [silpakorn],
    pcshs: [symposium],
    wyiia: [
      ...chapter.media,
      { src: '/media/rice-events/wyiia-data-collection.webp', alt: 'Slide showing the lightbox, reference moisture meter, and a photographed rice paddy sample', caption: 'MoistureMate presentation · Data collection' },
      { src: '/media/rice-events/wyiia-app-workflow.webp', alt: 'Slide showing the app from image capture to moisture reading and saved history', caption: 'MoistureMate presentation · App workflow' },
    ],
    ieee: [
      { src: '/media/rice-events/isai-nlp-rice-color-split.webp', alt: 'Figure from the paper showing the green and brown portions of a rice paddy image', caption: 'From the paper · Separating green and brown pixels' },
    ],
    tjs: [
      ...project.media,
      { src: '/media/rice-events/tjs-poster-methodology.webp', alt: 'Close-up of the fair poster showing sample capture, segmentation, color analysis, and model development', caption: 'Thailand–Japan fair poster · Methodology' },
    ],
    nrct: [{ src: '/media/rice-events/previews/moisturemate-brochure-1.webp', caption: 'MoistureMate brochure', brochure: true }],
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
      <section class="rice-section" aria-labelledby="rice-method">
        <div data-scroll-waveform><h2 id="rice-method">What I did</h2></div>
        <div class="rice-method" data-scroll-waveform>
          <p data-reveal-subtitle="follow-up">I used color from rice paddy photos to estimate moisture and compared the estimates with oven-drying measurements.</p>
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
              <span class="rice-segmentation-arrow" aria-hidden="true" data-waveform-actions>→</span>
              <div class="rice-segmentation-example">
                <div class="rice-image"><div class="portrait-plane image-reveal-frame"><img src="/media/rice-events/segmentation-mask.webp" width="234" height="233" alt="Black-and-white mask isolating the rice" decoding="async"></div></div>
                <span data-waveform-text data-reveal-subtitle="follow-up">Rice mask</span>
              </div>
            </figure>
            <p class="rice-app-collection" data-reveal-subtitle="follow-up">For segmentation, we collected 74 photos and 17 videos and extracted 703 frames. The images have no pixel-level labels.</p>
            <p class="rice-app-features" data-reveal-subtitle="follow-up">The Flutter app shows the moisture estimate and an indicative price, and keeps photo readings in an offline history.</p>
            <div class="rice-source-links rice-app-source" data-waveform-actions>
              <a href="${appUrl}" target="_blank" rel="noreferrer" aria-label="App GitHub repository (private)" title="App GitHub repository (private)">${githubIcon}</a>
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
      <section class="rice-section" aria-labelledby="rice-materials" data-rice-events data-project-recognition>
        <div data-scroll-waveform><h2 id="rice-materials">Presentations and Recognition</h2></div>
        <div id="rice-events">
          <div class="rice-events-layout">
            ${projectEventList(riceEvents, 'events', true)}
            <div class="rice-evidence" id="rice-event-gallery" aria-labelledby="rice-event-gallery-title">
              <div class="rice-gallery-header">
                <h3 id="rice-event-gallery-title" tabindex="-1" aria-live="polite">
                  <span data-gallery-title="rice-gallery-all">Project photos</span>
                  ${riceEvents.map(event => `<span data-gallery-title="rice-gallery-${event.logo}" hidden>${e(event.title)}</span>`).join('')}
                </h3>
                <button type="button" data-event-gallery-reset hidden>Project photos</button>
              </div>
              ${riceEvidenceGallery([...chapter.media, posterSession, ...project.media, symposium, bgu, silpakorn, lightbox, samplePhotos], 'all')}
              ${riceEvents.map(event => {
                const filename = event.certificate.split('/').at(-1);
                const src = filename.endsWith('.pdf')
                  ? `/media/rice-events/previews/${filename.replace(/\.pdf$/, '.webp')}`
                  : event.certificate;
                return riceEvidenceGallery([{ src, caption: 'Certificate', certificate: true }, ...(eventMedia[event.logo] || [])], event.logo, event);
              }).join('')}
            </div>
          </div>
        </div>
      </section>
      <nav class="rice-footer" data-scroll-waveform aria-label="Related pages">
        <a href="/journey/#chapter-${project.chapter}"><span data-waveform-text>Related timeline entry</span> <span data-waveform-actions aria-hidden="true">→</span></a>
      </nav>
    </article>`;
}

const visionMedia = '/media/vision-study/';
const visionEvents = [
  { logo: 'change', date: '15 Aug 2025', from: '2025-08-15', title: 'CHANGE Innovation Awards 2025', result: 'Silver medal (qualifying round)', certificate: visionMedia + 'change-certificate.jpeg' },
  { logo: 'iid', date: '11–14 Sep 2025', from: '2025-09-11', title: '12th Indonesia Inventors Day', result: 'Gold medal', highlight: true },
  { logo: 'taiwan', date: '18 Oct 2025', from: '2025-10-18', title: 'Taiwan Innotech Expo 2025', result: 'Bronze medal' },
  { logo: 'fine', date: '12 Nov 2025', from: '2025-11-12', title: 'Future Invention of Next Gen Entrepreneur (FINE 2025)', result: 'First runner-up' },
  { logo: 'nrct', date: '9 Jan 2026', from: '2026-01-09', title: 'Thailand I-New Gen Award 2026', result: 'Gold medal', highlight: true, certificate: '/media/visionalign-gold.pdf', mark: '/media/rice-events/nrct.webp' },
].map(event => ({
  ...event,
  mark: event.mark || visionMedia + event.logo + '-mark.webp',
  certificate: event.certificate || visionMedia + event.logo + '-certificate.pdf',
  preview: event.logo === 'change' ? event.certificate : visionMedia + event.logo + '-certificate.webp',
}));

function visionAlignPage(project) {
  const home = { src: visionMedia + 'patient-home.webp', alt: 'VisionAlign patient home screen with exercises, statistics, and calibration', width: 312, height: 681 };
  const progress = { src: visionMedia + 'patient-progress.webp', alt: 'VisionAlign patient progress screen with a session history chart', width: 278, height: 621 };
  const photos = [
    { src: visionMedia + 'fine-presentation.webp', alt: 'The VisionAlign team presenting the app at UTCC', caption: 'VisionAlign presentation at FINE 2025' },
    { src: visionMedia + 'taiwan-ceremony.webp', alt: 'The VisionAlign team with their award at Taiwan Innotech Expo', caption: 'Taiwan Innotech Expo awards ceremony' },
  ];
  return `
    <article class="container case-study vision-study">
      <a class="rice-back" href="/work/" data-scroll-waveform>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-waveform-actions><path d="M13 8H3m4-4L3 8l4 4"/></svg>
        <span data-waveform-text>All projects</span>
      </a>
      <header class="vision-header" data-intro-reveal>
        <h1>VisionAlign</h1>
        <p data-reveal-subtitle="follow-up">Eye-tracking exercises on the phone, with a web portal for clinicians to review progress.</p>
      </header>
      <div class="vision-showcase rice-image-group" data-image-reveal-group>
        <figure class="vision-patient">
          ${studyPhone(home)}
          <figcaption data-scroll-waveform><span data-waveform-text>Patient app</span></figcaption>
        </figure>
        <figure class="vision-clinician">
          <div class="rice-image"><div class="portrait-plane vision-dashboard image-reveal-frame">
            <img src="${visionMedia}clinician-dashboard.webp" width="1061" height="568" alt="VisionAlign clinician dashboard with session history, progress chart, and notes" decoding="async">
          </div></div>
          <figcaption data-scroll-waveform><span data-waveform-text>Clinician portal · Demo data</span></figcaption>
        </figure>
      </div>
      <section class="rice-section" aria-labelledby="vision-workflow">
        <div data-scroll-waveform><h2 id="vision-workflow">From a session to follow-up</h2></div>
        <div class="vision-workflow">
          <div>
            <div data-scroll-waveform><p data-reveal-subtitle="follow-up">${e(project.contribution)}</p></div>
            <dl class="vision-steps">
              ${[
                ['Calibrate', 'The app calibrates gaze tracking before a session.'],
                ['Practice', 'Patients follow on-screen targets in exercises such as pencil push-ups and saccades.'],
                ['Review', 'Patients see their progress in the app. Clinicians can review session history and send notes through the portal.'],
              ].map(([title, body]) => `<div data-scroll-waveform><dt data-waveform-text>${e(title)}</dt><dd data-waveform-text data-reveal-subtitle="follow-up">${e(body)}</dd></div>`).join('')}
            </dl>
            <div data-scroll-waveform><p class="vision-stack" data-reveal-subtitle="follow-up">Flutter · Computer vision · React · Firebase</p></div>
          </div>
          <figure class="vision-progress">
            ${studyPhone(progress, 'lazy')}
            <figcaption data-scroll-waveform><span data-waveform-text>Patient progress · Demo data</span></figcaption>
          </figure>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="vision-recognition" data-project-recognition>
        <div data-scroll-waveform><h2 id="vision-recognition">Presentations and Recognition</h2></div>
        <div class="vision-recognition">
          ${projectEventList(visionEvents, 'vision')}
          <div class="vision-photos rice-image-group">${photos.map(photo => evidenceFigure(photo, false, true)).join('')}</div>
        </div>
        ${certificatePreview()}
      </section>
      <section class="rice-section vision-materials" aria-labelledby="vision-materials">
        <div data-scroll-waveform><h2 id="vision-materials">Project materials</h2></div>
        <div class="vision-materials-layout">
          <div>
            <div data-scroll-waveform><h3>VisionAlign brochure</h3></div>
            ${projectBrochure({
              source: visionMedia + 'brochure',
              labels: ['VisionAlign brochure · Overview and telehealth', 'VisionAlign brochure · App features'],
              width: 1500, height: 1061,
            })}
          </div>
          ${project.media.map(item => evidenceFigure(item, false, true)).join('')}
        </div>
      </section>
      <nav class="rice-footer" data-scroll-waveform aria-label="Related pages">
        <a href="/journey/#chapter-${project.chapter}"><span data-waveform-text>Related timeline entry</span> <span data-waveform-actions aria-hidden="true">→</span></a>
      </nav>
    </article>`;
}

export function projectMarkup(project, data) {
  const chapter = data.journey[project.chapter - 1];
  if (project.id === 'rice-moisture-ieee') return riceResearchPage(project, chapter);
  if (project.id === 'strabismus-platform') return visionAlignPage(project);
  const [lead, ...materials] = [...(project.extraMedia || []), ...(chapter.media || []), ...(project.media || [])];
  const title = caseStudyTitle(project);
  const results = highlights[project.id] || [];
  return `
    <article class="container case-study">
      <header class="case-header hero-stagger" data-intro-reveal>
        <a class="text-link" href="/#projects">All projects</a>
        <p class="eyebrow">${e(project.category)} · ${e(project.year)}</p>
        <h1>${e(title)}</h1>
        <p class="case-description" data-reveal-subtitle>${e(project.description)}</p>
      </header>
      <section class="case-results" aria-labelledby="case-results-heading">
        <h2 id="case-results-heading">Key results</h2>
        <ul class="result-list" data-sequence>${results.map(([value, label]) => `
          <li><strong>${e(value)}</strong><span>${e(label)}</span></li>
        `).join('')}</ul>
      </section>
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
        <a href="/#chapter-${project.chapter}">Related timeline entry</a>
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
