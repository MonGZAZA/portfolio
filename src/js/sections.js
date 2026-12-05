export const sections = [
  { id: 'top', path: '/', en: 'Home', th: 'หน้าแรก' },
  { id: 'about', path: '/about/', en: 'About', th: 'เกี่ยวกับผม' },
  { id: 'projects', path: '/work/', en: 'Work', th: 'ผลงาน' },
  { id: 'journey', path: '/journey/', en: 'Journey', th: 'เส้นทางของผม' },
  { id: 'awards', path: '/awards/', en: 'Awards', th: 'รางวัล' },
  { id: 'skills', path: '/skills/', en: 'Skills', th: 'ทักษะ' },
];

export const sectionFromPath = path => sections.find(section => section.path === path.replace(/\/?$/, '/'));

const pathsById = new Map(sections.map(section => [section.id, section.path]));

export function legacySectionUrl(hash) {
  const id = hash.slice(1);
  if (/^chapter-\d+$/.test(id)) return '/journey/' + hash;
  return pathsById.get(id);
}

export function renderSectionPage(html, section, siteTitle) {
  return html
    .replace(/(<main id="main">)([\s\S]*?)(<\/main>)/, (_, start, content, end) => {
      const keep = new RegExp(`<section id="${section.id}"[^>]*>[\\s\\S]*?<\\/section>`).exec(content);
      if (!keep) throw new Error('Missing section ' + section.id);
      if (section.id === 'top') return start + keep[0] + end;
      const markup = keep[0].replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/, (_, attributes, text) => {
        const classes = attributes.includes('class=')
          ? attributes.replace('class="', 'class="section-page-title ')
          : attributes + ' class="section-page-title"';
        return `<h1${classes}>${text}</h1>`;
      });
      return start + markup + end;
    })
    .replace(/<title>.*?<\/title>/, `<title>${section.id === 'top' ? siteTitle : section.en + ' | Kirati Pothidang'}</title>`);
}

export function connectSectionLinks(html, currentSection, current = 'page') {
  return html
    .replace(/href="\/?#([^"]+)"/g, (link, id) => {
      if (currentSection?.id === 'journey' && /^chapter-\d+$/.test(id)) return link;
      const path = legacySectionUrl('#' + id);
      return path ? 'href="' + path + '"' : link;
    })
    .replace(/(<a class="nav-link" href=")([^"]+)">/g, (_, start, path) => {
      const active = path === currentSection?.path ? ` aria-current="${current}"` : '';
      return start + path + '"' + active + '>';
    });
}
