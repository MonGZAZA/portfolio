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
  '/media/moisturemate-home.webp': [592, 1280],
  '/media/moisturemate-result.webp': [592, 1280],
  '/media/kmitl-award.webp': [1500, 810],
};

function evidenceFigure(item, isLead = false) {
  const [width, height] = dimensions[item.src] || [];
  return `<figure class="case-figure${isLead ? ' case-figure--lead' : ''}" data-reveal>
    <a href="${e(item.href)}" target="_blank" rel="noreferrer">
      <img src="${e(item.src)}" alt="${e(item.alt)}" ${width ? `width="${width}" height="${height}"` : ''} loading="lazy" decoding="async">
    </a>
    <figcaption>${e(item.caption)}</figcaption>
  </figure>`;
}

function leadEvidence(item) {
  const [width, height] = dimensions[item.src] || [0, 0];
  const figure = evidenceFigure(item, true);
  return width > height ? `<div class="case-scene">${figure}</div>` : figure;
}

function riceResearchPage(project, chapter) {
  const ieeeUrl = 'https://ieeexplore.ieee.org/document/11320486';
  const appUrl = 'https://github.com/MonGZAZA/finding-rice-moisture-with-picture-a-moblie-phone-adaptation-';
  const appScreens = [
    { src: '/media/moisturemate-home.webp', alt: 'MoistureMate home screen with measurement controls and history', caption: 'Home and history' },
    { src: '/media/moisturemate-result.webp', alt: 'MoistureMate result screen with a rice photo and moisture gauge', caption: 'Moisture reading' },
  ];
  const resultScreen = appScreens[1];
  const documents = project.links.filter(link => link.href !== '/media/rice-paper.pdf');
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
      <a class="rice-back" href="/work/">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3m4-4L3 8l4 4"/></svg>
        <span>All projects</span>
      </a>
      <header class="rice-heading">
        <div data-intro-reveal>
          <h1>Estimating Rice Paddy Moisture from Color</h1>
          <p class="rice-authors" data-reveal-subtitle="follow-up">Kirati Pothidang, Ritchanon Bunseng, Waiyawat Suansawan</p>
          <div class="rice-citation">
            <cite lang="en">${e(caseStudyTitle(project))}</cite>
            <div class="rice-source-links">
              <a class="rice-ieee-link" href="${ieeeUrl}" target="_blank" rel="noreferrer">IEEE Xplore</a>
              <a href="https://github.com/MonGZAZA/Rice-Moisture-Predict-via-Color" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.7c.6.1.8-.2.8-.5v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.4-2.6-.3-5.3-1.3-5.3-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3 0 0 .9-.3 3.1 1.1a10.6 10.6 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.5.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.2-2.7 5.2-5.3 5.5.4.4.8 1.1.8 2.2v3.1c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div class="rice-hero-media" data-image-reveal-group>
          <div class="rice-sample-pair">
            ${samples.map(sample => `<figure>
              <div class="image-reveal-frame"><img src="${sample.src}" alt="Rice paddy sample" width="${sample.width}" height="${sample.height}" decoding="async"></div>
              <figcaption><strong>${sample.moisture}</strong> <span>measured moisture</span></figcaption>
            </figure>`).join('')}
          </div>
          <figure class="rice-hero-app">
            <div class="rice-phone"><div class="image-reveal-frame">
              <img src="${resultScreen.src}" alt="${e(resultScreen.alt)}" width="592" height="1280" decoding="async">
            </div></div>
            <figcaption>MoistureMate</figcaption>
          </figure>
        </div>
      </header>
      <section class="rice-section" aria-labelledby="rice-method">
        <div data-scroll-waveform><h2 id="rice-method">What I did</h2></div>
        <div class="rice-method">
          <p>I used color from rice paddy photos to estimate moisture and compared the estimates with oven-drying measurements.</p>
          <ol>
            <li>Photographed 296 rice paddy samples under controlled lighting and camera settings.</li>
            <li>Selected 38 color features for a multiple linear regression model.</li>
            <li>Trained on 85% of the samples and tested on the remaining 15%.</li>
          </ol>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="rice-results">
        <div data-scroll-waveform><h2 id="rice-results">Held-out test results</h2></div>
        <div class="rice-findings">
          <figure>
            <img src="/media/rice-predicted-vs-actual.webp" width="928" height="590" loading="lazy" decoding="async" alt="Scatter plot of measured and predicted rice paddy moisture">
            <figcaption>Measured vs. predicted moisture (Figure 6 from the paper)</figcaption>
          </figure>
          <dl class="rice-results">${results.map(([value, label]) => `<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
        </div>
        <p class="rice-result-note">${e(project.research.note)}</p>
      </section>
      <section class="rice-section rice-adaptation" aria-labelledby="rice-adaptation">
        <div data-scroll-waveform><h2 id="rice-adaptation">MoistureMate</h2></div>
        <div class="rice-app">
          <div>
            <p>We adapted this research into MoistureMate, a Flutter app that estimates rice paddy moisture from a photo.</p>
            <a href="${appUrl}" target="_blank" rel="noreferrer"><span>App GitHub repository (private)</span> <span aria-hidden="true">↗</span></a>
          </div>
          <div>
            <div class="rice-app-screens">${appScreens.map(screen => evidenceFigure({ ...screen, href: screen.src })).join('')}</div>
            <p class="rice-app-credit">Screenshots from the app demo</p>
          </div>
        </div>
      </section>
      <section class="rice-section" aria-labelledby="rice-materials" data-project-tabs>
        <div data-scroll-waveform><h2 id="rice-materials">Events and awards</h2></div>
        <div class="rice-tabs" role="tablist" aria-labelledby="rice-materials" hidden>
          <button type="button" role="tab" id="rice-events-tab" aria-controls="rice-events" aria-selected="true">Events</button>
          <button type="button" role="tab" id="rice-awards-tab" aria-controls="rice-awards" aria-selected="false" tabindex="-1">Awards</button>
        </div>
        <div id="rice-events" role="tabpanel" aria-labelledby="rice-events-tab" tabindex="0">
          <div class="rice-evidence">
            <div>
              <h3>World Youth Invention &amp; Innovation Award 2025</h3>
              ${chapter.media.map(item => evidenceFigure(item)).join('')}
              <p class="rice-conference">IEEE iSAI-NLP 2025</p>
            </div>
            <div>
              <h3>MoistureMate poster</h3>
              ${project.media.map(item => evidenceFigure(item)).join('')}
            </div>
          </div>
        </div>
        <div id="rice-awards" role="tabpanel" aria-labelledby="rice-awards-tab" tabindex="0">
          <div class="rice-award">
            <p>Gold medal · Agriculture</p>
            <h3>Thailand I-New Gen Award 2026</h3>
            <div class="rice-documents">${links(documents)}</div>
          </div>
        </div>
      </section>
      <nav class="rice-footer" aria-label="Related pages">
        <a href="/journey/#chapter-${project.chapter}"><span>Related timeline entry</span> <span aria-hidden="true">→</span></a>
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
