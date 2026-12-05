import { e, links, projectUrl } from './render.js';

export const projectFromPath = (path, projects) =>
  projects.find(project => projectUrl(project.id) === path.replace(/\/?$/, '/'));
export const caseStudyTitle = project => project.research?.title || project.displayName || project.title;

const highlights = {
  'strabismus-platform': [['Gold medal', 'Thailand I-New Gen Award · Health and Medicine']],
  'nectec-tv-ai': [['0.91', 'EasyOCR IoU'], ['88.5%', 'BERT accuracy'], ['93%', 'YOLOv11 precision']],
  'more-innovations': [['Winner', 'KMITL AI Mystery Box'], ['Top 20', 'Samsung Solve for Tomorrow'], ['Finalist', 'micro:bit']],
};

const dimensions = {
  '/media/visionalign-poster.webp': [1058, 1500],
  '/media/rice-poster.webp': [953, 1500],
  '/media/wyiia-presentation.webp': [1500, 690],
  '/media/rice-events/rice-poster-session.webp': [1200, 802],
  '/media/rice-events/rice-symposium-award.webp': [1200, 800],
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

const githubIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.7c.6.1.8-.2.8-.5v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.4-2.6-.3-5.3-1.3-5.3-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3 0 0 .9-.3 3.1 1.1a10.6 10.6 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.5.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.7 5.2-5.3 5.5.4.4.8 1.1.8 2.2v3.1c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z"/></svg>`;

function ricePhone(screen, loading = 'eager') {
  return `<div class="rice-image"><div class="portrait-plane rice-phone"><div class="image-reveal-frame">
    <img src="${e(screen.src)}" alt="${e(screen.alt)}" width="592" height="1280" loading="${loading}" decoding="async">
  </div></div></div>`;
}

const riceEvents = [
  { date: '26 Sep 2024', from: '2024-09-26', logo: 'nstda', certificate: '/media/rice-events/ysc-certificate.pdf', title: '27th Young Scientist Competition (YSC 2025)', result: 'Passed the Western Region proposal review' },
  { date: '26 Jan 2025', from: '2025-01-26', logo: 'bgu-pcshs', certificate: '/media/rice-events/bgu-pcshs-certificate.pdf', title: '14th BGU–PCSHS Phetchaburi Projects Fair', result: 'First runner-up · Mathematics oral presentation', award: true },
  { date: '8 Aug 2025', from: '2025-08-08', logo: 'nsru', certificate: '/media/rice-events/nsru-certificate.pdf', title: 'AI Innovation Project Competition', result: 'Honorable Mention (Gold Medal Level)', detail: 'Nakhon Sawan Rajabhat University · Upper secondary', award: true },
  { date: '27 Aug 2025', from: '2025-08-27', logo: 'silpakorn', certificate: '/media/rice-events/silpakorn-certificate.pdf', title: 'Silpakorn University Science Week', result: 'Third place · Applied mathematics presentation', award: true },
  { date: '1 Oct 2025', from: '2025-10-01', logo: 'pcshs', certificate: '/media/rice-events/pcshs-certificate.pdf', title: '5th PCSHS Science Symposium', result: 'Gold medal and second runner-up', detail: 'English oral presentation · Computer Science', award: true },
  { date: '7–10 Oct 2025', from: '2025-10-07', logo: 'wyiia', certificate: '/media/rice-events/wyiia-certificate.jpg', title: 'World Youth Invention & Innovation Award 2025', result: 'Gold medal · Technology', detail: 'Online competition hosted from Surabaya, Indonesia', award: true },
  { date: '12–14 Nov 2025', from: '2025-11-12', logo: 'ieee', certificate: '/media/rice-events/isai-nlp-certificate.pdf', title: 'iSAI-NLP 2025', result: 'Presented the rice-moisture paper' },
  { date: '16–20 Dec 2025', from: '2025-12-16', logo: 'tjs', certificate: '/media/rice-events/tjs-certificate.pdf', title: 'Thailand–Japan Student Science Fair 2025', result: 'Participated with the rice-moisture project', detail: 'Princess Chulabhorn Science High School Pathum Thani' },
  { date: '9 Jan 2026', from: '2026-01-09', logo: 'nrct', title: 'Thailand I-New Gen Award 2026', result: 'Gold medal · Agriculture', award: true, certificate: '/media/moisturemate-gold.pdf' },
];

const certificateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-3M7 8h10M7 11h3m0 6v4l2-1.5 2 1.5v-4"/><circle cx="12" cy="15" r="2.5"/></svg>`;

function riceEventList(events, panel) {
  return `<ol class="rice-event-list">${events.map(event => `
    <li class="rice-event" data-scroll-waveform>
      <span class="rice-event-mark"><img class="rice-event-logo" src="${event.logo === 'pcshs' ? '/media/pcshs-phetchaburi-emblem.webp' : `/media/rice-events/${event.logo}.webp`}" width="44" height="44" alt="" loading="lazy"></span>
      <div class="rice-event-copy">
        <div class="rice-event-meta">
          <time datetime="${event.from}" data-waveform-text data-reveal-subtitle="follow-up">${e(event.date)}</time>
          ${event.certificate ? `<a class="rice-certificate" href="${e(event.certificate)}" target="_blank" rel="noreferrer" data-waveform-actions
            aria-labelledby="rice-${panel}-${event.logo}-title rice-${panel}-${event.logo}-certificate">
            ${certificateIcon}<span id="rice-${panel}-${event.logo}-certificate" class="rice-certificate-label">View certificate</span>
          </a>` : ''}
        </div>
        <h3 id="rice-${panel}-${event.logo}-title" data-reveal-subtitle="follow-up">${e(event.title)}</h3>
        <p class="rice-event-result" data-reveal-subtitle="follow-up">${e(event.result)}</p>
        ${event.detail ? `<p data-reveal-subtitle="follow-up">${e(event.detail)}</p>` : ''}
      </div>
    </li>`).join('')}</ol>`;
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
          <p class="rice-authors" data-reveal-subtitle="follow-up">Kirati Pothidang, Ritchanon Bunseng, Waiyawat Suansawan</p>
          <div class="rice-citation">
            <cite lang="en" data-reveal-subtitle="follow-up">${e(caseStudyTitle(project))}</cite>
            <div class="rice-source-links" data-waveform-actions>
              <a class="rice-ieee-link" href="${ieeeUrl}" target="_blank" rel="noreferrer">IEEE Xplore</a>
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
            ${ricePhone(resultScreen)}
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
        <div data-scroll-waveform><h2 id="rice-adaptation">MoistureMate</h2></div>
        <div class="rice-app">
          <div data-scroll-waveform>
            <p data-reveal-subtitle="follow-up">We adapted this research into MoistureMate, a Flutter app that estimates rice paddy moisture from a photo.</p>
            <div class="rice-source-links rice-app-source" data-waveform-actions>
              <a href="${appUrl}" target="_blank" rel="noreferrer" aria-label="App GitHub repository (private)" title="App GitHub repository (private)">${githubIcon}</a>
            </div>
          </div>
          <div class="rice-app-screens rice-image-group">
              ${appScreens.map(screen => `<figure class="case-figure">
                ${ricePhone(screen, 'lazy')}
                <figcaption data-scroll-waveform><span data-waveform-text>${e(screen.caption)}</span></figcaption>
              </figure>`).join('')}
          </div>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="rice-materials" data-project-tabs>
        <div data-scroll-waveform><h2 id="rice-materials">Events and awards</h2>
          <div class="rice-tabs" data-waveform-actions role="tablist" aria-labelledby="rice-materials" hidden>
            <button type="button" role="tab" id="rice-events-tab" aria-controls="rice-events" aria-selected="true">Events</button>
            <button type="button" role="tab" id="rice-awards-tab" aria-controls="rice-awards" aria-selected="false" tabindex="-1">Awards</button>
          </div>
        </div>
        <div id="rice-events" role="tabpanel" aria-labelledby="rice-events-tab" tabindex="0">
          <div class="rice-events-layout">
            ${riceEventList(riceEvents, 'events')}
            <div class="rice-evidence rice-image-group">
              <div>
                ${[...chapter.media, posterSession].map(item => evidenceFigure(item, false, true)).join('')}
              </div>
              <div>
                ${project.media.map(item => evidenceFigure(item, false, true)).join('')}
                ${evidenceFigure(symposium, false, true)}
              </div>
            </div>
          </div>
          <section class="rice-brochure" aria-labelledby="rice-brochure-title">
            <div data-scroll-waveform><h3 id="rice-brochure-title">MoistureMate brochure</h3></div>
            <div class="rice-brochure-pages rice-image-group">
              ${['MoistureMate brochure · Front and workflow', 'MoistureMate brochure · App screens and features'].map((label, index) => `
                <div class="rice-image"><div class="portrait-plane">
                  <img src="/media/rice-events/previews/moisturemate-brochure-${index + 1}.webp" width="1600" height="1132" alt="${e(label)}" loading="lazy" decoding="async">
                </div></div>`).join('')}
            </div>
          </section>
        </div>
        <div id="rice-awards" role="tabpanel" aria-labelledby="rice-awards-tab" tabindex="0" hidden>
          ${riceEventList(riceEvents.filter(event => event.award).reverse(), 'awards')}
        </div>
        <dialog class="rice-certificate-preview" aria-labelledby="rice-certificate-preview-title">
          <div class="rice-preview-header">
            <h3 id="rice-certificate-preview-title">Certificate preview</h3>
            <form method="dialog"><button type="submit" autofocus>Close</button></form>
          </div>
          <div class="rice-preview-body"></div>
          <a class="rice-preview-original" target="_blank" rel="noreferrer">Open original certificate</a>
        </dialog>
      </section>
      <nav class="rice-footer" data-scroll-waveform aria-label="Related pages">
        <a href="/journey/#chapter-${project.chapter}"><span data-waveform-text>Related timeline entry</span> <span data-waveform-actions aria-hidden="true">→</span></a>
      </nav>
    </article>`;
}

export function projectMarkup(project, data) {
  const chapter = data.journey[project.chapter - 1];
  if (project.id === 'rice-moisture-ieee') return riceResearchPage(project, chapter);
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
