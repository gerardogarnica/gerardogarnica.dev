// Mejora progresiva: muestra el botón "Copiar" de cada bloque de código solo si
// el navegador puede copiar al portapapeles.
if (navigator.clipboard) {
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    '[data-copy-code]',
  )) {
    const code = button.closest('.code-block')?.querySelector('pre code');
    if (!code) continue;

    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent ?? '');
        button.textContent = 'Copiado';
      } catch {
        button.textContent = 'No se pudo copiar';
      }
      window.setTimeout(() => (button.textContent = 'Copiar'), 2000);
    });
  }
}
