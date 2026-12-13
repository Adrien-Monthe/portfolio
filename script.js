const LANGS = ['en', 'fr', 'de'];
const cache = {};
const CV = {
  en: 'PKF%20Resume%20Steve%20Adrien%20Monthe.pdf',
  fr: 'Adrien%20Monthe%20CV%20FR.pdf',
  de: 'Adrien%20Monthe%20CV%20DE.pdf',
};

async function setLang(lang) {
  cache[lang] ??= await fetch(`locales/${lang}.json`).then(r => r.json());
  const t = cache[lang];
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (t[el.dataset.i18n] !== undefined) el.textContent = t[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    if (t[el.dataset.i18nAria] !== undefined) el.setAttribute('aria-label', t[el.dataset.i18nAria]);
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  document.querySelectorAll('[data-cv]').forEach(a => a.setAttribute('href', CV[lang]));
}

document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

const saved = localStorage.getItem('lang');
if (LANGS.includes(saved) && saved !== 'en') setLang(saved);
