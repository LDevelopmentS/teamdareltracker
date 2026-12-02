import { site } from '../config.js';

const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--blue)"/><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="9" cy="9" r="3"/><circle cx="23" cy="12" r="3"/><circle cx="14" cy="23" r="3"/><path d="M11.6 9.6l8.6 1.6M10.2 11.6l3 8.4M21.4 14.6l-5.2 6.4"/></g></svg>`;
const moon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;
const bars = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;

const isCurrent = (path) => location.pathname.endsWith(path) ? ' aria-current="page"' : '';

export function mountChrome() {
  const root = document.body.dataset.root ?? '';
  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');

  if (header) {
    const subLinks = site.products
      .map(({ slug, label }) => `<a href="${root}products/${slug}.html"${isCurrent(`${slug}.html`)}>${label}</a>`)
      .join('');
    header.innerHTML = `
      <div class="bar">
        <a class="logo" href="${root}index.html">${logo}${site.name}</a>
        <nav class="nav" id="nav" aria-label="Main">
          <div class="nav-group"><a href="${root}index.html#build">Products</a><div class="sub">${subLinks}</div></div>
          <a href="${root}index.html#flow">How it connects</a>
          <a href="${root}about.html"${isCurrent('about.html')}>About</a>
          <a href="${root}contact.html"${isCurrent('contact.html')}>Contact</a>
        </nav>
        <div class="tools">
          <button class="icon-btn" id="theme-btn" type="button" aria-label="Switch color theme">${moon}</button>
          <a class="btn" href="${root}contact.html">Book a demo</a>
          <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${bars}</button>
        </div>
      </div>`;
  }

  if (footer) {
    footer.className = 'site-footer';
    const productLinks = site.products
      .map(({ slug, label }) => `<a href="${root}products/${slug}.html">${label}</a>`)
      .join('');
    footer.innerHTML = `
      <div class="foot">
        <div><a class="logo" href="${root}index.html">${logo}${site.name}</a><p style="margin-top:12px;max-width:34ch">${site.tagline}</p></div>
        <div><h3>Products</h3>${productLinks}</div>
        <div><h3>Company</h3><a href="${root}about.html">About</a><a href="${root}contact.html">Contact</a><a href="${root}privacy.html">Privacy</a></div>
      </div>
      <p class="legal">© ${site.year} ${site.name}. All rights reserved.</p>`;
  }

  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}
