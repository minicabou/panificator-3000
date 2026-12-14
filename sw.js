// PLANIFICATOR 3000 : garde l'appli en mémoire pour qu'elle marche sans connexion.
// Change VERSION à chaque mise en ligne : c'est ce qui déclenche « Nouvelle version disponible ».
const VERSION = 'p3000-1.3.0';
const FICHIERS = ['./', './index.html', './manifest.webmanifest', './montserrat.woff',
  './icon-192.png', './icon-512.png', './maskable-512.png', './apple-touch-icon.png', './favicon.png'];

self.addEventListener('install', e => {
  // cache:'reload' : va chercher les fichiers neufs sur le serveur, pas une ancienne copie gardée par le navigateur.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then(m => m || fetch(r)));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
