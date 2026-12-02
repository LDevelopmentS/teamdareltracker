const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

nav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }
});

initTheme();
new Thread().init();
initForm();
