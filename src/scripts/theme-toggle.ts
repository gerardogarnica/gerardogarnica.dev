// Selector de modo: cambia data-theme en <html> y guarda la preferencia.
// El modo oscuro es el predeterminado, así que solo se guarda "light".
const STORAGE_KEY = 'theme';
const root = document.documentElement;

function isLight(): boolean {
  return root.dataset.theme === 'light';
}

function save(light: boolean): void {
  try {
    if (light) localStorage.setItem(STORAGE_KEY, 'light');
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sin acceso a localStorage (modo privado estricto): el cambio vale solo para esta página.
  }
}

for (const button of document.querySelectorAll<HTMLButtonElement>(
  '[data-theme-toggle]',
)) {
  const sync = () => button.setAttribute('aria-pressed', String(isLight()));

  sync();
  button.hidden = false;
  button.addEventListener('click', () => {
    const light = !isLight();
    root.dataset.theme = light ? 'light' : 'dark';
    save(light);
    sync();
  });
}
