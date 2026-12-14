export const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const links = (items = []) => items.map(x => `<a href="${e(x.href)}" target="_blank" rel="noreferrer">${e(x.label)}</a>`).join('');
export const projectUrl = id => `/projects/${id}/`;

function projectEntry(project) {
  const url = projectUrl(project.id);
  const title = e(project.displayName || project.title);
  return `<h3><a href="${url}">${title}</a></h3>
    <p>${e(project.description)}</p>
    <div class="project-footer">${tags(project.tags)}<a class="project-action" href="${url}" aria-label="View project: ${title}">View project <span aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M4 12 12 4M5 4h7v7"/></svg></span></a></div>`;
}

const tags = items => `<ul class="tags">${items.map(x => `<li>${skillTag(x)}</li>`).join('')}</ul>`;
const skillLogos = {
 Python: ['python'], 'C++': ['cplusplus'], Dart: ['dart'], Flutter: ['flutter'],
 JavaScript: ['javascript'], 'HTML / CSS': ['html5', 'css3'], Swift: ['swift'],
 'Vite + React': ['vitejs', 'react'], Firebase: ['firebase'], 'VS Code': ['vscode'],
 Xcode: ['xcode'], 'Unreal Engine 5': ['unrealengine'], Blender: ['blender'], SPSS: ['spss'],
};

const skillSymbols = {
 'Computer Vision & Image Processing': 'M2 8s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4Z M10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
 'Data Analysis & Statistical Modeling': 'M2 14h12 M4 12V8h2v4 M7 12V4h2v8 M10 12V6h2v6',
 '3D Printing & Prototyping': 'M3 2h10v7H3z M5 2v3h6V2 M5 11h6v3H5z M8 7v3 M6 9h4',
 'Computer Vision': 'M2 8s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4Z M10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
 'Image Processing': 'M2 3h12v10H2z M2 11l4-4 3 3 2-2 3 3 M10 5h1',
 'Machine Learning': 'M3 4l5 4 5-4M3 12l5-4 5 4 M2 3h2v2H2z M12 3h2v2h-2z M2 11h2v2H2z M12 11h2v2h-2z',
 CLIP: 'M6 10l4-4 M4 7l2-2a3 3 0 0 1 4 4l-1 1 M12 9l-2 2a3 3 0 0 1-4-4l1-1',
 YOLOv11: 'M5 2H2v3m9-3h3v3M2 11v3h3m9-3v3h-3 M6 6h4v4H6z',
 OCR: 'M5 2H2v3m9-3h3v3M2 11v3h3m9-3v3h-3 M5 6h6M8 6v5',
 Regression: 'M2 2v12h12 M4 11l3-4 3 1 4-5',
 'Data Analysis': 'M2 14h12 M4 12V8h2v4 M7 12V4h2v8 M10 12V6h2v6',
 'Statistical Modeling': 'M2 13h12 M3 10l2-3 3 2 3-5 2 2 M3 10h.1 M5 7h.1 M8 9h.1 M11 4h.1',
 'Full-Stack Development': 'M2 3h12v4H2z M2 9h12v4H2z M4 5h.1 M4 11h.1 M7 5h5 M7 11h5',
 'Mobile App Development': 'M5 1.5h6a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z M7 3h2 M7 12.5h2',
 'Thai (Native)': 'M2 4h12v7H8l-3 2v-2H2z M5 7h6',
 'English (C1) · CU-TEP 86/120': 'M2 4h12v7H8l-3 2v-2H2z M5 7h6',
};

export function skillTag(skill) {
 const logos = skillLogos[skill];
 const symbol = skillSymbols[skill];
 let icon = '';
 if (logos) {
  icon = logos.map(logo => `<img class="skill-tag-icon" src="/media/skills/${logo}.svg" alt="" width="14" height="14">`).join('');
 } else if (symbol) {
  icon = `<svg class="skill-tag-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbol}"/></svg>`;
 }
 return `<span><span class="skill-tag-mark">${icon}</span><span>${e(skill)}</span></span>`;
}

function journeyMarkup(journey, projects, events) {
 const entries = journey.flatMap((chapter, index) => {
  const number = index + 1;
  const dated = events.filter(event => event.after === number && !['meteor-impact-study', 'microcontroller'].includes(event.id))
   .map((event, offset) => ({ ...event, anchor: event.id || `competition-${number}-${offset + 1}` }));
  return [...(chapter.timelineHidden ? [] : [{ ...chapter, number, anchor: `chapter-${number}` }]), ...dated];
 });
 // Keep chapter anchors stable while placing the March 2025 camp in date order.
 const campIndex = entries.findIndex(entry => entry.anchor === 'chapter-3');
 const internshipIndex = entries.findIndex(entry => entry.anchor === 'chapter-5');
 if (campIndex !== -1 && internshipIndex !== -1 && campIndex < internshipIndex) {
  const [camp] = entries.splice(campIndex, 1);
  const waterIndex = entries.findIndex(entry => entry.anchor === 'water-quality');
  if (waterIndex !== -1) {
   // The internship started on 11 March, before the 14 March forum;
   // the KOSEN certificate is dated 22 March.
   const [internship] = entries.splice(entries.findIndex(entry => entry.anchor === 'chapter-5'), 1);
   entries.splice(entries.findIndex(entry => entry.anchor === 'water-quality'), 0, internship);
   entries.splice(entries.findIndex(entry => entry.anchor === 'water-quality') + 1, 0, camp);
  } else {
   entries.splice(entries.findIndex(entry => entry.anchor === 'chapter-5'), 0, camp);
  }
 }
 const years = [...new Set(entries.map(chapter => chapter.year))];
 return `<div class="journey-introduction" data-intro-reveal>
   <h2>Journey</h2>
   <p data-reveal-subtitle>School, research, and the projects that took me from Phetchaburi to Chulalongkorn.</p>
  </div>
  <div class="journey-layout">
   <aside class="journey-index">
    <nav class="year-jumps" aria-label="Jump to a year">
     ${years.map(year => `<a data-jump-year="${e(year)}" href="#${e(entries.find(chapter => chapter.year === year).anchor)}">${e(year)}</a>`).join('')}
    </nav>
    <p class="sticky-year" data-active-year aria-hidden="true">${e(years[0])}</p>
   </aside>
   <ol class="timeline">${entries.map((chapter, index) => {
    const { number, anchor } = chapter;
    const firstInYear = chapter.year !== entries[index - 1]?.year;
    const projectLinks = number ? projects.filter(project => project.chapter === number) : [];
    const chapterMedia = number === 2 ? [] : chapter.media || [];
    const singleDisplayedDocument = chapter.photos?.length === 1 && chapter.media?.length === 1 && chapter.photos[0].src === chapter.media[0].src ? chapter.media[0] : null;
    return `<li id="${e(anchor)}" class="timeline-item${firstInYear ? ' journey-year-start' : ''}" data-year="${e(chapter.year)}">
     ${firstInYear ? `<p class="journey-year-marker" data-scroll-waveform data-reveal-speed="fast"${number === 1 ? ' data-reveal-delay="1550"' : ''} aria-hidden="true">${e(chapter.year)}</p>` : ''}
     <article class="timeline-entry${chapter.photos?.length ? ' journey-with-photos' : ''}${!number ? ' journey-competition' : ''}" data-scroll-waveform data-reveal-speed="fast"${number === 1 ? ' data-reveal-delay="1550"' : ''} aria-labelledby="${e(anchor)}-title">
      <div class="journey-entry-copy">
      <div class="chapter-heading">
       <p class="project-meta" data-reveal-subtitle="follow-up">${e(chapter.period)} · ${e(chapter.category)}</p>
       <h3 id="${e(anchor)}-title">${e(chapter.title)}</h3>
       ${chapter.org ? `<p class="organization" data-reveal-subtitle="follow-up">${e(chapter.org)}</p>` : ''}
      </div>
      <p class="chapter-summary" data-reveal-subtitle="follow-up">${e(chapter.summary)}</p>
      ${chapter.detail ? `<p class="chapter-detail" data-reveal-subtitle="follow-up">${e(chapter.detail)}</p>` : ''}
      ${projectLinks.length || (chapterMedia.length && !singleDisplayedDocument) ? `<div class="chapter-resources">
       ${projectLinks.map(project => `<a class="chapter-project-link" href="${projectUrl(project.id)}"><span data-waveform-text>View project: ${e(project.displayName)}</span><span class="chapter-link-arrow" data-waveform-actions aria-hidden="true">→</span></a>`).join('')}
       ${chapterMedia.length && !singleDisplayedDocument ? `<details>
        <summary><span data-waveform-text>Photos &amp; documents</span><svg class="chapter-summary-arrow" data-waveform-actions aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="currentColor"><path d="M3 2 8 5 3 8Z"/></svg></summary>
        <div class="chapter-media" data-sequence>${chapterMedia.map(item => `<a href="${e(item.href)}" target="_blank" rel="noreferrer">
         <img src="${e(item.src)}" alt="${e(item.alt)}" loading="lazy" decoding="async">
         <span data-scroll-waveform><span data-waveform-text>${e(item.caption)}</span></span>
        </a>`).join('')}</div>
       </details>` : ''}
      </div>` : ''}
      </div>
      ${chapter.photos?.length ? `<div class="journey-entry-photos">${chapter.photos.map(photo => `<figure${photo.emblem ? ' class="journey-emblem"' : ''}>
       ${!photo.emblem ? `<a href="${e(singleDisplayedDocument?.href || photo.src)}" target="_blank" rel="noreferrer">` : ''}<img src="${e(photo.src)}" alt="${e(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async">${!photo.emblem ? '</a>' : ''}
       ${photo.caption ? `<figcaption>${e(photo.caption)}</figcaption>` : ''}
      </figure>`).join('')}</div>` : ''}
     </article>
    </li>`;
   }).join('')}</ol>
  </div>`;
}

export function renderPortfolio(data, document = globalThis.document) {
 const {projects, journey, awards, skills} = data;
 document.title = data.meta.title;
 const description = document.querySelector('meta[name="description"]');
 if(description) description.setAttribute('content',data.meta.description);
 const put = (id, html) => {const el=document.getElementById(id); if(el) el.innerHTML=html;};
 const featured = [
  ['rice-moisture-ieee', 'I developed a regression model to estimate rice paddy moisture from photo color features, then built a mobile app to estimate moisture from a photo.', '/media/moisturemate-logo.webp'],
  ['strabismus-platform', 'I worked on the Flutter app for eye-tracking exercises and the portal clinicians use to review progress.', '/media/visionalign-logo.webp'],
 ];
 put('hero-root', `<div class="intro home-intro" data-intro-reveal>
  <h1>${e(data.profile.name)}</h1>
  <p class="home-affiliation" data-reveal-subtitle>I study computer engineering at Chulalongkorn University.</p>
  <p class="intro-copy">I like building things to solve everyday problems.</p>
  <section class="home-experience" data-waveform-rule aria-labelledby="home-experience-heading">
    <h2 id="home-experience-heading" data-reveal-subtitle="follow-up">Experience</h2>
    <div class="home-experience-entry">
      <div class="home-experience-heading"><p class="home-experience-role" data-reveal-subtitle="follow-up">Computer Vision Research Intern · True Innovation Center</p><span class="home-experience-logo"><img src="/media/true-corporation.svg" alt="" width="480" height="220"></span></div>
      <p data-reveal-subtitle="follow-up">True Alpha Co-Build · Sep 2026 — Present</p>
      <p data-reveal-subtitle="follow-up">I’m working on human detection, tracking, and recognition for a humanoid greeter and booth guide.</p>
    </div>
    <div class="home-experience-entry">
      <div class="home-experience-heading"><p class="home-experience-role" data-reveal-subtitle="follow-up">Student Research Intern at NECTEC</p><span class="home-experience-logo"><img src="/media/nectec-logo.svg" alt="" width="255" height="80"></span></div>
      <p data-reveal-subtitle="follow-up">NSTDA Summer Research Experience Program · Mar — May 2025</p>
      <p data-reveal-subtitle="follow-up">I tested ways to detect on-screen text and classify TV programs from broadcast frames.</p>
    </div>
  </section>
 </div>
 <div class="hero-photo hero-portrait"><div class="portrait-plane"><div class="hero-photo-frame"><div class="portrait-photo"><img src="/media/kirati-portrait-edited.webp" alt="Portrait of Kirati Pothidang" width="780" height="975" fetchpriority="high"></div></div></div><figure class="home-headshot"><img src="/media/kirati-headshot.jpg" alt="Kirati Pothidang in Chulalongkorn University uniform" width="591" height="709" loading="eager"></figure></div>
 <div class="home-details">
 <div class="home-details-left">
 <div id="home-projects" class="home-projects" role="region" aria-labelledby="home-projects-heading">
  <div data-scroll-waveform><h2 id="home-projects-heading">Projects</h2></div>
  <ul class="home-project-list" role="list">${featured.map(([id, contribution, image]) => {
   const project = projects.find(item => item.id === id);
   return `<li class="home-project" data-scroll-waveform>
    <img src="${image}" alt="" loading="lazy" width="88" height="88">
    <h3><a href="${projectUrl(id)}">${e(project.displayName)}</a></h3>
    <p data-reveal-subtitle>${e(contribution)}</p>
   </li>`;
  }).join('')}</ul>
 </div>
 <div class="home-education" role="region" aria-labelledby="home-education-heading">
  <div data-scroll-waveform><h2 id="home-education-heading">Education</h2></div>
  <ul role="list">
   <li data-scroll-waveform>
    <img class="education-emblem university-emblem" src="/media/chulalongkorn-emblem.webp" alt="" width="158" height="240">
    <div>
     <h3>Chulalongkorn University</h3>
     <p data-reveal-subtitle>B.Eng. Computer Engineering &amp; Digital Technology</p>
     <p>2026–2030</p>
    </div>
   </li>
   <li data-scroll-waveform>
    <img class="education-emblem" src="/media/pcshs-phetchaburi-emblem.webp" alt="" width="48" height="48">
    <div>
     <h3>Princess Chulabhorn Science High School Phetchaburi</h3>
     <p data-reveal-subtitle>Upper secondary · Science–Mathematics</p>
     <p>2023–2026 · GPAX 3.99 / 4.00</p>
    </div>
   </li>
   <li data-scroll-waveform>
    <img class="education-emblem" src="/media/sa-nguan-ying-transparent.webp" alt="" width="48" height="48">
    <div>
     <h3>Sa-nguan Ying School</h3>
     <p data-reveal-subtitle>Lower secondary · Special Science–Mathematics Program</p>
     <p>2020–2022 · GPAX 3.96 / 4.00</p>
    </div>
   </li>
  </ul>
 </div>
 </div>
 <div class="home-skills" role="region" aria-labelledby="home-skills-heading">
  <div data-scroll-waveform><h2 id="home-skills-heading">Skills</h2></div>
  <ul class="home-skills-list" role="list">${skills.map(({ group, items }) => `
   <li data-scroll-waveform>
    <h3>${e(group)}</h3>
    <p class="home-skill-tags" data-reveal-subtitle>${items.map(skillTag).join(' ')}</p>
   </li>`).join('')}</ul>
 </div>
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
  <figure><img src="/media/about-team-workshop.webp" alt="Students sitting together and discussing ideas at a workshop" width="1261" height="787" loading="lazy"><figcaption>Working through an idea together.</figcaption></figure>
 </article>`);
 const featuredImages = [
  ['/media/vision-study/clinician-dashboard-full.webp', '/media/vision-study/patient-home.webp'],
  ['/media/rice-sample-293.webp', '/media/rice-sample-096.webp', '/media/moisturemate-result.webp'],
 ];
 put('projects-root', `<div class="section-heading" data-reveal-first data-intro-reveal><h2>Projects</h2><p data-reveal-subtitle>Research, apps, and prototypes.</p></div><div class="featured-projects" data-sequence data-follow-heading>${projects.slice(0,2).map((x,i)=>`<article class="project"><a class="project-image image-${i}" href="${projectUrl(x.id)}" aria-label="View project: ${e(x.displayName)}"><div class="project-screen-pair" aria-hidden="true">${featuredImages[i].map(src => `<img src="${e(src)}" alt="" loading="lazy" decoding="async">`).join('')}</div></a><div class="project-body"><p class="project-meta">${e(x.category)} · ${e(x.year)}</p>${projectEntry(x)}</div></article>`).join('')}</div>`);
 put('journey-root', journeyMarkup(journey, projects, data.journeyEvents || []));
 const awardMarks = {
  'Thailand I-New Gen Award 2026': '/media/rice-events/nrct-partners.webp',
  'World Youth Invention & Innovation Award 2025': '/media/rice-events/wyiia.webp',
  'Indonesia Inventors Day 2025': '/media/vision-study/iid-wordmark.webp',
  'The 5th PCSHS Science Symposium 2025': '/media/pcshs-phetchaburi-emblem.webp',
  'AI Innovation Project Competition': '/media/rice-events/nsru.webp',
  'Taiwan Innotech Expo 2025': '/media/vision-study/taiwan-mark.webp',
  'The 14th BGU–PCSHS Phetchaburi Projects Fair': '/media/rice-events/bgu-pcshs.webp',
  'CEDT Innovation Summit 2025 Hackathon': '/media/vision-study/cedt-summit-mark.webp',
  'CHANGE Innovation Awards 2025': '/media/vision-study/change-mark.webp',
  'Silpakorn University Science Week': '/media/rice-events/silpakorn.webp',
  'Future Invention of Next Gen Entrepreneur (FINE 2025)': '/media/vision-study/fine-mark.webp',
  'Young Scientist Competition (YSC 2025)': '/media/rice-events/nstda.webp',
  '20th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP 2025)': '/media/rice-events/isai-nlp-logo.webp',
  'Thailand–Japan Student Science Fair 2025': '/media/rice-events/tjs.webp',
  'Science Academic Competition': '/media/award-marks/ministry-of-education-emblem.webp',
  'AI for [Mystery Box] Hackathon': '/media/award-marks/kmitl.webp',
  'Samsung Solve for Tomorrow 2025': '/media/award-marks/samsung.png',
  'Thailand Cyber Top Talent 2025': '/media/award-marks/ncsa.png',
  'Mathematical Modeling Challenge 2025': '/media/award-marks/mwit.webp',
  'KMITL Future Innovator 2025': '/media/award-marks/kmitl.webp',
  'Mega Food Competition 2024': '/media/award-marks/kasetsart.svg',
  'micro:bit Innovation Competition': '/media/award-marks/kmitl.webp',
 };
 const rankForResult = result => {
  if (/^(?:2× )?Gold Medal|^Winner$/.test(result)) return 'gold';
  if (/^(Qualifying-round Silver|First Runner-up)/.test(result)) return 'silver';
  if (/^(Bronze Medal|Second Runner-up|Third Place)/.test(result)) return 'bronze';
  if (/^(Honorable Mention|Consolation Prize)/.test(result)) return 'mention';
 };
 const awardItem = award => {
  const [result, ...eventParts] = award.title.split(' — ');
  const event = eventParts.join(' — ');
  const mark = awardMarks[event];
  return `<li class="recognition-row" data-scroll-waveform>
   <span class="recognition-mark">${mark ? `<img class="recognition-logo" src="${e(mark)}" alt="" width="40" height="40">` : ''}</span>
   <div class="recognition-entry">
    <h3>${e(event || award.title)}</h3>
    <p data-reveal-subtitle="follow-up">${e(award.org)}</p>
   </div>
   <div class="recognition-result${rankForResult(result) === 'gold' ? ' recognition-result--gold' : ''}" data-waveform-text data-reveal-subtitle="follow-up">${e(result)}</div>
  </li>`;
 };
 const activities = [
  ...(data.journeyEvents || []).filter(x => x.id !== 'microcontroller' && (['Learning', 'Extracurricular activity', 'Volunteer'].includes(x.category) || ['tractor', 'hack-hed-dee'].includes(x.id))),
  ...journey.map((x, i) => ({ ...x, id: `chapter-${i + 1}` })).filter(x => ['Engineering camp', 'Exchange'].includes(x.category)),
 ].sort((a, b) => String(a.year).localeCompare(String(b.year)));
 const presentations = awards.filter(x => /^(Research Presentation|Poster Presentation)/.test(x.title));
 const progress = awards.filter(x => /^(Advanced in Competition|Western Region Proposal Review Passed)/.test(x.title));
 const results = awards.filter(x => !presentations.includes(x) && !progress.includes(x));
 const totals = { gold: 0, silver: 0, bronze: 0, mention: 0 };
 for (const award of results) {
  const [result] = award.title.split(' — ');
  const rank = rankForResult(result);
  if (rank) totals[rank] += Number(result.match(/^(\d+)× /)?.[1] || 1);
 }
 const counts = [
  ['Gold & wins', totals.gold],
  ['Silver & first runner-up', totals.silver],
  ['Bronze & third place', totals.bronze],
  ['Honorable mentions & consolation', totals.mention],
 ];
 const awardSections = [
  ['awards-more-title', 'Awards & recognition', results],
  ['awards-progress-title', 'Competition progress', progress],
  ['awards-activities-title', 'Activities & presentations', presentations],
 ];
 const activityList = `<details class="recognition-activities">
  <summary data-scroll-waveform><span data-waveform-text>Explore activities</span><span class="recognition-activity-count" data-waveform-text aria-hidden="true">${activities.length}</span></summary>
  <ul class="recognition-activity-grid">${activities.map(x => `<li data-scroll-waveform data-reveal-speed="fast">
   <a href="/journey/#${e(x.id)}" data-waveform-text>${e(x.title)}</a>
   <p data-reveal-subtitle="follow-up">${e(x.period)} · ${e(x.category)}</p>
  </li>`).join('')}</ul>
 </details>`;
 put('awards-root', `
  <header class="recognition-hero" data-reveal-first data-intro-reveal>
   <h2 class="section-page-title">Awards</h2>
  </header>
  <div class="recognition-body">
   <aside class="recognition-sidebar">
    <div class="recognition-sidebar-content" data-scroll-waveform data-reveal-speed="fast">
    <section class="recognition-stats" aria-labelledby="awards-summary-title">
     <h2 id="awards-summary-title">At a glance</h2>
     <dl>${counts.map(([label, count]) => `<div><dt data-waveform-text>${e(label)}</dt><dd data-waveform-text>${count}</dd></div>`).join('')}</dl>
     <p>Each result counts in its highest tier. Silver includes one qualifying-round medal. Gold-medal-level honorable mention counts as an honorable mention.</p>
    </section>
    </div>
   </aside>
   <div class="recognition-records">
    ${awardSections.map(([id, title, entries]) => `<section class="recognition-section-block" aria-labelledby="${id}">
     <h2 id="${id}" data-scroll-waveform>${e(title)}</h2>
     <ul class="recognition-rows">${entries.map(awardItem).join('')}</ul>${id === 'awards-activities-title' ? activityList : ''}
    </section>`).join('')}
   </div>
  </div>`);
 put('skills-root', `<div data-reveal-first data-intro-reveal><h2 class="eyebrow">WHAT I WORK WITH</h2></div><div class="skills-grid" data-sequence data-follow-heading>${skills.map(x=>`<div><h3>${e(x.group)}</h3><p>${x.items.map(e).join(' · ')}</p></div>`).join('')}</div>`);
 put('footer-root', `<span>© ${new Date().getFullYear()} Kirati Pothidang</span>`);
}
