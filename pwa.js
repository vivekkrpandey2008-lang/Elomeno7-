(() => {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(err => console.warn('PWA worker:', err)));
  }
  let installPrompt;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault(); installPrompt = event;
    const button = document.getElementById('install-app');
    if (button) button.hidden = false;
  });
  window.elomenoInstall = async () => {
    if (!installPrompt) return false;
    installPrompt.prompt();
    const result = await installPrompt.userChoice;
    installPrompt = null;
    return result.outcome === 'accepted';
  };
})();
