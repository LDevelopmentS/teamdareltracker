const THEME_KEY = 'nsl-theme';

const readTheme = () => {
  try { return localStorage.getItem(THEME_KEY); } catch { return null; }
};
const saveTheme = (value) => {
  try { localStorage.setItem(THEME_KEY, value); } catch {}
};
const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches;
const currentTheme = () => document.documentElement.dataset.theme ?? (systemDark() ? 'dark' : 'light');

function initTheme() {
  const saved = readTheme();
  if (saved) document.documentElement.dataset.theme = saved;
  document.getElementById('theme-btn')?.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    saveTheme(next);
  });
}
