const KEY = 'nsl-theme';

const read = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
const write = (value) => {
  try { localStorage.setItem(KEY, value); } catch {}
};

const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches;
const current = () => document.documentElement.dataset.theme ?? (systemDark() ? 'dark' : 'light');

export function initTheme() {
  const saved = read();
  if (saved) document.documentElement.dataset.theme = saved;
  document.getElementById('theme-btn')?.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    write(next);
  });
}
