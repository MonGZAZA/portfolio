import "./styles/dark.css";
import portfolioData from './data/portfolio.json';
import { projectFromPath } from './js/projects.js';
import { projectUrl } from './js/render.js';
import { legacySectionUrl, sectionFromPath } from './js/sections.js';
import { initScrollEffects } from './js/scroll-effects.js';
import { initInteractions } from './js/interactions.js';
import { localizeThai } from './js/thai.js';
import { initBodyReveals, initIntroReveal } from './js/intro-reveal.js';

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
let restoreEnglish;

function reflectLanguage() {
  restoreEnglish?.();
  root.lang = language;
  if (language === 'th') restoreEnglish = localizeThai(portfolioData);
  else restoreEnglish = undefined;

  const thaiTitle = project
    ? project.displayName + ' | กีรติ โพธิแดง'
    : `${section?.th || 'ผลงานและงานวิจัย'} | กีรติ โพธิแดง`;
  document.title = language === 'th' ? thaiTitle : englishTitle;
  languageButton.querySelector('[data-language-code]').textContent = language === 'th' ? 'EN' : 'TH';
  languageButton.lang = language === 'th' ? 'en' : 'th';
  languageButton.setAttribute('aria-label', language === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย');
  reflectTheme();
  refreshTimeline();
}

languageButton.addEventListener('click', () => {
  const scrollTop = window.scrollY;
  language = language === 'th' ? 'en' : 'th';
  preferences.set('cv-language', language);
  const currentUrl = new URL(location.href);
  currentUrl.searchParams.set('lang', language);
  history.replaceState(history.state, '', currentUrl);
  reflectLanguage();
  window.scrollTo({ top: scrollTop, behavior: 'instant' });
});

const themeButton = document.querySelector('[data-theme-toggle]');
let explicitTheme = preferences.get('cv-theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let themeTransition;
function reflectTheme() {
  const dark = explicitTheme ? explicitTheme === 'dark' : systemTheme.matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-label', language === 'th' ? 'โหมดมืด' : 'Dark mode');
  themeButton.setAttribute('aria-pressed', String(dark));
}
themeButton.addEventListener('click', () => {
  const theme = (explicitTheme ?? root.dataset.theme) === 'dark' ? 'light' : 'dark';
  explicitTheme = theme;
  preferences.set('cv-theme', theme);
  themeTransition?.skipTransition();
  if (!document.startViewTransition || reducedMotion.matches) {
    reflectTheme();
    return;
  }
  root.classList.add('theme-blending');
  const transition = document.startViewTransition(reflectTheme);
  themeTransition = transition;
  // A newer toggle owns the class if the previous transition was interrupted.
  const finish = () => {
    if (themeTransition !== transition) return;
    root.classList.remove('theme-blending');
    themeTransition = undefined;
  };
  transition.finished.then(finish, finish);
});
systemTheme.addEventListener('change', reflectTheme);

// Preserve links shared before each section had its own page.
const legacyProject = portfolioData.projects.find(project => location.hash === '#project-' + project.id);
const oldSection = url.pathname === '/' && location.hash !== '#top' && legacySectionUrl(location.hash);
const legacyPath = legacyProject ? projectUrl(legacyProject.id) : oldSection;
if (legacyPath) {
  const destination = new URL(legacyPath, url);
  destination.search = url.search;
  location.replace(destination);
}

const refreshTimeline = initScrollEffects();
root.classList.add('is-enhanced');
initInteractions();
reflectLanguage();
initIntroReveal();
initBodyReveals();
