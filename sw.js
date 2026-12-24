// Lưu toàn bộ game vào máy để chơi không cần mạng.
// Mỗi lần sửa game và đưa lên lại, tăng số phiên bản này để iPhone nhận bản mới.
const BAN = 'thu-thanh-1';
const TEP = [
  './index.html', './app.css', './manifest.webmanifest',
  './js/app.js', './js/luat.js', './js/tu-vung.js', './js/hinh.js', './js/am-thanh.js',
  './anh/icon-180.png', './anh/icon-192.png', './anh/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(BAN).then(c => c.addAll(TEP.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ds => Promise.all(ds.filter(k => k.startsWith('thu-thanh-') && k !== BAN).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'dung-ban-moi') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(BAN).then(async c =>
    (await c.match(e.request.mode === 'navigate' ? './index.html' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
