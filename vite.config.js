import { defineConfig, normalizePath } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPortfolio, e } from './src/js/render.js';
import { projectFromPath, renderProjectPage } from './src/js/projects.js';
import { connectSectionLinks, renderSectionPage, sectionFromPath, sections } from './src/js/sections.js';

const index = new URL('./index.html', import.meta.url);
const pageTemplates = new Set(['projects.js', 'render.js', 'sections.js'].map(name =>
  normalizePath(fileURLToPath(new URL('./src/js/' + name, import.meta.url)))
));
const readData = () => JSON.parse(readFileSync(new URL('./src/data/portfolio.json', import.meta.url), 'utf8'));

function pageForPath(html, path, data) {
  const project = projectFromPath(path, data.projects);
  if (project) {
    return connectSectionLinks(renderProjectPage(html, project, data), sectionFromPath('/work/'), 'location');
  }
  const section = sectionFromPath(path);
  return section ? connectSectionLinks(renderSectionPage(html, section, e(data.meta.title)), section) : html;
}

export default defineConfig({
  plugins: [{
    name: 'portfolio-static-content',
    configureServer(server) {
      // Static page templates are imported by the config, outside the client HMR graph.
      server.watcher.on('change', file => {
        if (!pageTemplates.has(normalizePath(file))) return;
        void server.restart().catch(error => server.config.logger.error(error.message));
      });
      server.middlewares.use(async (request, response, next) => {
        const url = new URL(request.url, 'http://localhost');
        const data = readData();
        if (!projectFromPath(url.pathname, data.projects) && !sectionFromPath(url.pathname)) return next();
        try {
          const html = await server.transformIndexHtml(url.pathname, readFileSync(index, 'utf8'));
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml(html, context) {
      const data = readData();
      const roots = new Map();
      renderPortfolio(data, {
        querySelector: () => null,
        getElementById(id) {
          if (!roots.has(id)) roots.set(id, { innerHTML: '' });
          return roots.get(id);
        }
      });
      for (const [id, root] of roots) {
        html = html.replace(new RegExp(`(<(?:div|footer)[^>]*id="${id}"[^>]*>)(</(?:div|footer)>)`), (_, open, close) => open + root.innerHTML + close);
      }
      html = html.replace('__PORTFOLIO_EMAIL__', () => encodeURIComponent(data.profile.email));
      html = html.replace(/<title>.*?<\/title>/s, `<title>${e(data.meta.title)}</title>`);
      html = html.replace('</head>', `<meta property="og:title" content="${e(data.meta.title)}"><meta property="og:description" content="${e(data.meta.description)}"><meta property="og:image" content="https://mongzaza.github.io/social-preview-k.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="K mark for Kirati Pothidang’s portfolio"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://mongzaza.github.io/social-preview-k.jpg"></head>`);
      if (!context.server) return html;
      return pageForPath(html, context.originalUrl?.split('?')[0] || context.path, data);
    },
    writeBundle(options) {
      const data = readData();
      const html = readFileSync(resolve(options.dir, 'index.html'), 'utf8');
      const routes = [...sections.map(section => section.path), ...data.projects.filter(project => project.standalone !== false).map(project => `/projects/${project.id}/`)];
      for (const route of routes) {
        const directory = resolve(options.dir, route.slice(1));
        mkdirSync(directory, { recursive: true });
        writeFileSync(resolve(directory, 'index.html'), pageForPath(html, route, data));
      }
    },
  }],
  build: { target: 'es2020', outDir: 'dist' },
});
