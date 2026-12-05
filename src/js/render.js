export const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const links = (items = []) => items.map(x => `<a href="${e(x.href)}" target="_blank" rel="noreferrer">${e(x.label)}</a>`).join('');
export const projectUrl = id => `/projects/${id}/`;

function projectEntry(project) {
  const url = projectUrl(project.id);
  const title = e(project.displayName || project.title);
  return `<h3><a href="${url}">${title}</a></h3>
    <p>${e(project.description)}</p>
    ${tags(project.tags)}
    <a class="text-link" href="${url}" aria-label="View project: ${title}">View project</a>`;
}

const tags = items => `<ul class="tags">${items.map(x => `<li>${e(x)}</li>`).join('')}</ul>`;
export function renderPortfolio(data, document = globalThis.document) {
 const {projects, journey, awards, skills} = data;
 document.title = data.meta.title;
 const description = document.querySelector('meta[name="description"]');
 if(description) description.setAttribute('content',data.meta.description);
 const put = (id, html) => {const el=document.getElementById(id); if(el) el.innerHTML=html;};
 const featured = [
  ['rice-moisture-ieee', 'I used color from rice photos to estimate moisture and checked the results against oven-dried samples.', '/media/wyiia-presentation.webp'],
  ['strabismus-platform', 'I worked on the Flutter app for eye-tracking exercises and the portal clinicians use to review progress.', '/media/visionalign-poster.webp'],
 ];
 put('hero-root', `<div class="intro home-intro">
  <h1 data-reveal-static>${e(data.profile.name)}</h1>
  <p class="home-affiliation" data-reveal-static>I study computer engineering at Chulalongkorn University.</p>
  <p class="intro-copy">I work on computer vision.</p>
  <div class="intro-links"><a class="button" href="#home-projects">See two projects</a><a href="#journey">Follow the journey</a></div>
 </div>
 <div class="hero-photo hero-portrait"><div class="hero-photo-frame"><img src="/media/kirati-portrait-edited.webp" alt="Portrait of Kirati Pothidang" width="780" height="975" fetchpriority="high"></div></div>
 <div id="home-projects" class="home-projects" aria-labelledby="home-projects-heading">
  <h2 id="home-projects-heading">Selected projects</h2>
  <div class="home-project-list">${featured.map(([id, contribution, image]) => {
   const project = projects.find(item => item.id === id);
   return `<article class="home-project">
    <img src="${image}" alt="" loading="lazy" width="88" height="88">
    <h3><a href="${projectUrl(id)}">${e(project.displayName)}</a></h3>
    <p data-reveal-static>${e(contribution)}</p>
   </article>`;
  }).join('')}</div>
 </div>`);
 put('about-root', `<article class="about-profile">
  <div class="about-story" data-intro-reveal>
   <h2>About me</h2>
   <p data-reveal-subtitle>I’m Kirati Pothidang. I study computer engineering at Chulalongkorn University. I started programming and doing research at Princess Chulabhorn Science High School Phetchaburi.</p>
   <p data-reveal-subtitle="follow-up">For MoistureMate, I worked on estimating rice moisture from photos. I compared those estimates with measurements from oven drying, and the research became an IEEE ISAI-NLP paper and a Flutter app.</p>
   <p data-reveal-subtitle="follow-up">I also worked on VisionAlign, an app that tracks where someone is looking during vision therapy exercises. During my internship at NECTEC, I compared ways to read text and classify frames from TV broadcasts.</p>
   <p data-reveal-subtitle="follow-up">I also joined engineering and exchange programs in Japan and the UK. My timeline has the dates, photos, and projects from those years.</p>
   <a class="text-link" href="#journey">Follow the journey</a>
  </div>
  <figure><img src="/media/project-presentation.webp" alt="A student team presenting their engineering project" width="1500" height="693" loading="lazy"><figcaption>Presenting a project with my team.</figcaption></figure>
 </article>`);
 put('projects-root', `<div class="section-heading" data-reveal-first data-intro-reveal><div><p class="eyebrow">SELECTED WORK · 2024–2026</p><h2>Things I’ve worked on.</h2></div><p data-reveal-subtitle>From a research question<br>to a working application.</p></div><div class="featured-projects" data-sequence data-follow-heading>${projects.slice(0,2).map((x,i)=>`<article class="project"><a class="project-image image-${i}" href="${projectUrl(x.id)}"><img src="${e(x.media[0].src)}" alt="${e(x.media[0].alt)}" loading="lazy" width="800" height="1000"><span>View project</span></a><div class="project-body"><p class="project-meta">${e(x.category)} · ${e(x.year)}</p>${projectEntry(x)}</div></article>`).join('')}</div><div class="other-projects" data-sequence>${projects.slice(2).map(x=>`<article><p class="project-meta">${e(x.category)} · ${e(x.year)}</p>${projectEntry(x)}</article>`).join('')}</div>`);
 put('journey-root', `<div class="journey-layout"><aside><div data-sequence data-intro-reveal><div><p class="eyebrow">THE JOURNEY SO FAR</p><h2>A few chapters<br>along the way.</h2></div><p class="journey-intro" data-reveal-subtitle>School, research, and the places<br>they’ve taken me.</p></div><p class="sticky-year" data-active-year aria-hidden="true">${e(journey[0]?.year)}</p><nav class="year-jumps" aria-label="Jump to a year">${[...new Set(journey.map(chapter => chapter.year))].sort().map(year=>`<a data-jump-year="${e(year)}" href="#chapter-${journey.findIndex(chapter=>chapter.year===year)+1}">${e(year)}</a>`).join('')}</nav></aside><ol class="timeline">${journey.map((x,i)=>`<li id="chapter-${i+1}" class="timeline-item" data-year="${x.year}"><div class="timeline-entry" data-sequence><div class="chapter-heading"><p class="project-meta">${e(x.period)} · ${e(x.category)}</p><h3>${e(x.title)}</h3><p class="organization">${e(x.org)}</p></div><p class="chapter-summary">${e(x.summary)}</p><div class="chapter-resources">${projects.filter(project => project.chapter === i + 1).map(project => `<a class="chapter-project-link" href="${projectUrl(project.id)}">View project: ${e(project.displayName)}</a>`).join("")}${x.media?`<details><summary>Photos &amp; documents</summary><div class="chapter-media" data-sequence>${x.media.map(m=>`<a href="${e(m.href)}" target="_blank" rel="noreferrer"><img src="${e(m.src)}" alt="${e(m.alt)}" loading="lazy"><span>${e(m.caption)}</span></a>`).join('')}</div></details>`:''}</div></div></li>`).join('')}</ol></div>`);
 put('awards-root', `<div class="recognition-heading" data-reveal-first data-intro-reveal><p class="eyebrow">RECOGNITION</p><h2>Some proud moments.</h2></div><div class="recognition-content" data-sequence data-follow-heading><div class="recognition-photo"><img src="/media/taiwan-invention.webp" alt="Student team holding certificates at Taiwan Innotech Expo" width="1200" height="800" loading="lazy"><p>Taiwan Innotech Expo · 2025</p></div><div><ul class="awards-list" data-sequence>${awards.slice(0,3).map(x=>`<li><h3>${e(x.title)}</h3><p>${e(x.org)}</p><div class="project-links">${links(x.links)}</div></li>`).join('')}</ul><details><summary>More awards &amp; competitions</summary><ul class="awards-list" data-sequence>${awards.slice(3).map(x=>`<li><h3>${e(x.title)}</h3><p>${e(x.org)}</p></li>`).join('')}</ul></details></div></div>`);
 put('skills-root', `<div data-reveal-first data-intro-reveal><h2 class="eyebrow">WHAT I WORK WITH</h2></div><div class="skills-grid" data-sequence data-follow-heading>${skills.map(x=>`<div><h3>${e(x.group)}</h3><p>${x.items.map(e).join(' · ')}</p></div>`).join('')}</div>`);
 put('footer-root', `<span>© ${new Date().getFullYear()} Kirati Pothidang</span>`);
}
