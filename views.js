const picker = document.querySelector('.picker [role=group]');
const buttons = [...picker.querySelectorAll('button')];
function setView() {
  const hash = location.hash.slice(1);
  const view = buttons.some(b => b.dataset.mode === hash) ? hash : 'both';
  document.body.dataset.view = view;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === view));
  }
  for (const link of document.querySelectorAll('a[href*=".html"]')) {
    link.hash = view === 'both' ? '' : view;
  }
}
for (const button of buttons) {
  button.addEventListener('click', () => {
    const url = new URL(location.href);
    url.hash = button.dataset.mode === 'both' ? '' : button.dataset.mode;
    history.replaceState(null, '', url);
    setView();
  });
}
addEventListener('hashchange', setView);
addEventListener('pageshow', setView);
setView();
picker.hidden = false;
