// A game screen can defer the update until the child finishes their current action.
if ('serviceWorker' in navigator && window.isSecureContext) {
  let applying = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (applying) location.reload();
  });
  navigator.serviceWorker.register(new URL('./sw.js', import.meta.url), { updateViaCache:'none' })
    .then(registration => {
      function notify() {
        const waiting = registration.waiting;
        if (!waiting || !navigator.serviceWorker.controller) return;
        window.dispatchEvent(new CustomEvent('bq:update-ready', {detail:{apply() {
          applying = true;
          waiting.postMessage({type:'ACTIVATE_UPDATE'});
        }}}));
      }
      notify();
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed') notify();
        });
      });
      let lastCheck = 0;
      function check() {
        if (document.hidden || Date.now()-lastCheck < 60000) return;
        lastCheck = Date.now();
        registration.update().catch(() => {});
      }
      document.addEventListener('visibilitychange', check);
      window.addEventListener('online', check);
      check();
    }).catch(() => {});
}
