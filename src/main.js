import "./styles/dark.css";
import portfolioData from './data/portfolio.json';
import { caseStudyTitle, projectFromPath } from './js/projects.js';
import { projectUrl } from './js/render.js';
import { legacySectionUrl, sectionFromPath } from './js/sections.js';
import { initScrollEffects } from './js/scroll-effects.js';
import { initInteractions } from './js/interactions.js';
import { createLanguageUpdater } from './js/thai.js';
import { initBodyReveals, initIntroReveal } from './js/intro-reveal.js';
import { initImageReveals } from './js/image-reveal.js';
import { initHomeCloud } from './js/home-cloud.js';
import { firstScreenImages, waitForImages } from './js/media-ready.js';

const root = document.documentElement;
const preferences = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} },
};
const url = new URL(location.href);
const requestedLanguage = url.searchParams.get('lang');
const savedLanguage = preferences.get('cv-language');
let language = [requestedLanguage, savedLanguage].find(value => value === 'th' || value === 'en') || 'en';
if (requestedLanguage === language) preferences.set('cv-language', language);
const englishTitle = document.title;
const project = projectFromPath(url.pathname, portfolioData.projects);
const section = sectionFromPath(url.pathname);
const languageButton = document.querySelector('[data-language]');
const updateLanguage = createLanguageUpdater(portfolioData);
let languageChange = 0;

function reflectLanguage() {
  root.lang = language;
  updateLanguage(language);

  const thaiTitle = project
    ? caseStudyTitle(project) + ' | กิรติ โพธิแดง'
    : `${section?.th || 'ผลงานและงานวิจัย'} | กิรติ โพธิแดง`;
  document.title = language === 'th' ? thaiTitle : englishTitle;
  languageButton.querySelector('[data-language-code]').textContent = language === 'th' ? 'EN' : 'TH';
  languageButton.lang = language === 'th' ? 'en' : 'th';
  languageButton.setAttribute('aria-label', language === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย');
  reflectTheme();
  refreshTimeline();
}

languageButton.addEventListener('click', () => {
  const change = ++languageChange;
  language = language === 'th' ? 'en' : 'th';
  preferences.set('cv-language', language);
  const currentUrl = new URL(location.href);
  currentUrl.searchParams.set('lang', language);
  history.replaceState(history.state, '', currentUrl);
  blendPreferenceChange(async () => {
    const { scrollY } = window;
    const scrollRoot = document.scrollingElement;
    const atEnd = scrollY > 0 && scrollRoot.scrollHeight - scrollRoot.clientHeight - scrollY <= 2;
    const readingLine = document.querySelector('.site-header').getBoundingClientRect().bottom + 16;
    let anchor;
    let anchorTop;
    let nearest = Infinity;
    if (scrollY > 0 && !atEnd) {
      const events = document.querySelector('[data-project-recognition]');
      const eventBounds = events?.getBoundingClientRect();
      if (eventBounds && eventBounds.top <= readingLine && eventBounds.bottom > readingLine) {
        anchor = events;
        anchorTop = eventBounds.top;
      }
    }
    if (scrollY > 0 && !atEnd && !anchor) {
      for (const element of document.querySelectorAll('main :is(h1, h2, h3, p, summary, figcaption, img):not([aria-hidden="true"] *)')) {
        const { top, bottom, height } = element.getBoundingClientRect();
        if (!height || bottom <= readingLine - 16 || top >= innerHeight) continue;
        const distance = Math.abs(top - readingLine);
        if (distance >= nearest) continue;
        anchor = element;
        anchorTop = top;
        nearest = distance;
      }
    }
    reflectLanguage();
    // Resolve the translated layout before restoring the reading position.
    scrollRoot.getBoundingClientRect();
    if (document.fonts.status === 'loading') {
      await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 180))]);
    }
    if (change !== languageChange) return;
    const translatedTop = anchor?.getBoundingClientRect().top;
    const top = atEnd ? scrollRoot.scrollHeight
      : anchor ? window.scrollY + translatedTop - anchorTop
      : scrollY;
    window.scrollTo({ top, behavior: 'instant' });
  }, 'language');
});

const themeButton = document.querySelector('[data-theme-toggle]');
let explicitTheme = preferences.get('cv-theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let preferenceTransition;
function reflectTheme() {
  const dark = explicitTheme ? explicitTheme === 'dark' : systemTheme.matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-label', language === 'th' ? 'โหมดมืด' : 'Dark mode');
  themeButton.setAttribute('aria-pressed', String(dark));
}
function blendPreferenceChange(applyChange, preference = 'theme') {
  preferenceTransition?.skipTransition();
  if (!document.startViewTransition || reducedMotion.matches) {
    applyChange();
    return;
  }
  root.classList.add('preference-blending');
  root.dataset.preferenceBlend = preference;
  const transition = document.startViewTransition(applyChange);
  preferenceTransition = transition;
  // A newer toggle owns the class if the previous transition was interrupted.
  const finish = () => {
    if (preferenceTransition !== transition) return;
    root.classList.remove('preference-blending');
    delete root.dataset.preferenceBlend;
    preferenceTransition = undefined;
  };
  transition.finished.then(finish, finish);
}

themeButton.addEventListener('click', () => {
  const theme = (explicitTheme ?? root.dataset.theme) === 'dark' ? 'light' : 'dark';
  explicitTheme = theme;
  preferences.set('cv-theme', theme);
  blendPreferenceChange(reflectTheme);
});
systemTheme.addEventListener('change', reflectTheme);

// Preserve links shared before each section had its own page.
const legacyProject = portfolioData.projects.find(project => location.hash === '#project-' + project.id);
const oldSection = url.pathname === '/' && location.hash !== '#top' && legacySectionUrl(location.hash);
const legacyPath = legacyProject ? (legacyProject.standalone === false ? '/work/#other-projects-heading' : projectUrl(legacyProject.id)) : oldSection;
if (legacyPath) {
  const destination = new URL(legacyPath, url);
  destination.search = url.search;
  location.replace(destination);
}

const refreshTimeline = initScrollEffects();
root.classList.add('is-enhanced');
initInteractions();
reflectLanguage();
// Load the alternate script before a visitor opens it for the first time.
if (root.lang === 'en') {
  for (const weight of [400, 650]) {
    document.fonts.load(`${weight} 1rem "Noto Sans Thai"`, 'กิรติ โปรเจกต์ ภาษาไทย').catch(() => {});
  }
} else {
  document.fonts.load('650 1rem "Roboto Condensed"', 'Kirati Projects').catch(() => {});
}
initHomeCloud();

async function startPageReveals() {
  initIntroReveal();
  const media = firstScreenImages(document.querySelector('main'));
  // Give cached images a brief head start while keeping navigation responsive.
  if (media.length) await waitForImages(media, 350);
  initImageReveals();
  initBodyReveals();
  root.removeAttribute('data-media-startup');
  const anchor = location.hash.startsWith('#chapter-')
    ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
    : null;
  if (anchor) requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start', behavior: 'instant' }));
}

startPageReveals();
