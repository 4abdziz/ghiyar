/* غِيار — عامل الخدمة: يستقبل إشعار موعد الزيت */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil((async () => {
  let m = { title: 'حان موعد تغيير الزيت', body: 'افتح غِيار لترى التفاصيل' };
  try {
    const r = await (await caches.open('ghiyar-k')).match('k');
    if (r) {
      const k = await r.json();
      const j = await fetch(k.gas, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ a: 'pushMsg', t: k.t }) }).then(x => x.json());
      if (j && j.ok !== false && j.title) m = j;
    }
  } catch (x) {}
  await self.registration.showNotification(m.title, { body: m.body, icon: 'icon-192.png', badge: 'icon-192.png', lang: 'ar', dir: 'rtl', tag: 'ghiyar-oil' });
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    for (const c of l) if ('focus' in c) return c.focus();
    return clients.openWindow('./');
  }));
});
