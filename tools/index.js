import { initialLanguage as lang, syncLinks } from './shared/language.js';

document.documentElement.lang = lang;
document.title = document.querySelector('h1 [lang="' + lang + '"]').textContent + ' | Veridata Pro';
document.querySelector('nav a[href="?lang=' + lang + '"]').setAttribute('aria-current', 'page');
document.querySelectorAll('[data-app]').forEach(link => link.search = 'lang=' + lang);
syncLinks(lang);
