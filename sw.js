// Service worker minimal : seulement pour afficher les notifications (aucun cache, pour ne jamais servir une vieille version).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const r = e.notification.data && e.notification.data.r, m = e.notification.data && e.notification.data.m;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (all.length) { const c = all[0]; await c.focus(); if (r) c.postMessage({ r, m }); return; }
    await self.clients.openWindow(r ? './?r=' + encodeURIComponent(r) + (m ? '&m=' + encodeURIComponent(m) : '') : './');
  })());
});
