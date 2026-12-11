const panels = document.querySelectorAll('main > section');
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.menu-toggle');
const footer = document.querySelector('.site-footer');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function showPage() {
  const selected = document.getElementById(location.hash.slice(1))?.closest('main > section');
  const related = ['resume', 'initiatives', 'formation'];
  const page = related.includes(selected?.id) ? 'resume' : selected?.id || 'header';
  document.body.classList.toggle('inner-page', page !== 'header');
  panels.forEach(panel => {
    panel.hidden = panel.id !== page && !(page === 'resume' && related.includes(panel.id));
  });
  footer.hidden = page === 'header';
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  setMenu(false);
  if (selected && selected.id !== page) selected.scrollIntoView();
  else window.scrollTo(0, 0);
}

document.body.classList.add('interactive');
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.addEventListener('hashchange', showPage);
showPage();
