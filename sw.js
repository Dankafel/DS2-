// Service worker mínimo: muestra notificaciones y permite abrir la página al tocarlas.
// Nota: las notificaciones "push" desde el servidor (Web Push con claves VAPID) quedan como mejora futura;
// hoy el aviso se genera cuando la página detecta un cambio de estado.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.titulo || 'Los Pits', { body: d.texto || 'Hay novedades en tu pedido.', icon: 'img/logoautomotriz.png' }));
});
self.addEventListener('notificationclick', function (e) { e.notification.close(); e.waitUntil(self.clients.openWindow('pedido.html')); });
