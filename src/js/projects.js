import { e, links, projectUrl } from './render.js';

export const projectFromPath = (path, projects) =>
  projects.find(project => projectUrl(project.id) === path.replace(/\/?$/, '/'));

const highlights = {
  'strabismus-platform': [['Gold medal', 'Thailand I-New Gen Award · Health and Medicine']],
  'rice-moisture-ieee': [
    ['0.840', 'Model fit (R²)'],
    ['1.703', 'Mean absolute error'],
    ['9.75%', 'Mean absolute percentage error'],
  ],
  'nectec-tv-ai': [['0.91', 'EasyOCR IoU'], ['88.5%', 'BERT accuracy'], ['93%', 'YOLOv11 precision']],
  'more-innovations': [['Winner', 'KMITL AI Mystery Box'], ['Top 20', 'Samsung Solve for Tomorrow'], ['Finalist', 'micro:bit']],
};

const dimensions = {
  '/media/visionalign-poster.webp': [1058, 1500],
  '/media/rice-poster.webp': [953, 1500],
  '/media/wyiia-presentation.webp': [1500, 690],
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

export function projectMarkup(project, data) {
  const chapter = data.journey[project.chapter - 1];
  const [lead, ...materials] = [...(project.extraMedia || []), ...(chapter.media || []), ...(project.media || [])];
  const title = project.displayName || project.title;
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
  return html
    .replace(/<main id="main">[\s\S]*?<\/main>/, () => `<main id="main">${projectMarkup(project, data)}</main>`)
    .replace('<title>' + e(data.meta.title) + '</title>', `<title>${e(project.displayName)} | Kirati Pothidang</title>`)
    .replace(/(<meta name="description" content=")[^"]*/g, (_, start) => start + e(project.description))
    .replace(/(<meta property="og:title" content=")[^"]*/g, (_, start) => start + e(project.displayName))
    .replace(/(<meta property="og:description" content=")[^"]*/g, (_, start) => start + e(project.description));
}
