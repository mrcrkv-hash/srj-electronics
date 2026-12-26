const menu = document.querySelector('.menu');
const toggle = menu.querySelector('summary');

// Native details keeps the links available even when JavaScript is disabled.
document.addEventListener('keydown', event => {
  if (menu.open && event.key === 'Escape') {
    menu.open = false;
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('.menu-links a')) {
    menu.open = false;
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
window.addEventListener('pagehide', () => { menu.open = false; });
