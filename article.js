(() => {
  const requested = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0,2);
  const language = ['en','ar','de','fr'].includes(requested) ? requested : 'en';
  const view = document.getElementById(language);
  document.querySelectorAll('.language-view').forEach(item => item.hidden = (item !== view));
  document.documentElement.lang = language;
  document.documentElement.dir = view.dir;
  document.title = 'SalahTawbah · ' + view.querySelector('h1').textContent;
  const choices = view.querySelector('.languages');
  document.addEventListener('click', event => {
    if (!choices.contains(event.target)) choices.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && choices.open) {
      choices.open = false;
      choices.querySelector('summary').focus();
    }
  });
})();
