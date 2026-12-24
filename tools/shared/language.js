const requested = new URLSearchParams(location.search).get('lang') || navigator.language.split('-')[0];
export const initialLanguage = ['en', 'pt', 'es'].includes(requested) ? requested : 'en';

export function syncLinks(lang) {
  document.querySelectorAll('[data-home]').forEach(a => a.href = '/' + lang + '/');
  document.querySelectorAll('[data-contact]').forEach(a => a.href = '/' + lang + '/contact.html');
  document.querySelectorAll('[data-tools]').forEach(a => {
    a.href = '/tools/?lang=' + lang;
    a.textContent = {en:'All tools', pt:'Todas as ferramentas', es:'Todas las herramientas'}[lang];
  });
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}
