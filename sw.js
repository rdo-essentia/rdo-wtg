// Service worker mínimo: só permite instalar o RDO WTG como app.
// Não guarda nada em cache — o site sempre carrega a versão publicada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
