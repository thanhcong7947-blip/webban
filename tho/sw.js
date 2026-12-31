// Nhận thông báo của tiệm và hiện ra điện thoại. Không lưu gì của web.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.t || 'webban', { body: d.b || 'Có việc mới, mở web để xem.', tag: d.g || undefined, renotify: Boolean(d.g), icon: '../logo-180.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const nha = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ds => {
    const c = ds.find(x => x.url.split(/[?#]/)[0] === nha);
    return c ? c.focus() : self.clients.openWindow(nha);
  }));
});