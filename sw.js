/* Lưu toàn bộ app vào máy để mở được khi không có mạng.
   Đổi VERSION mỗi lần cập nhật nội dung. */
var VERSION = 'hoian-v1';
var FILES = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'route.js', 'photos.js', 'poses.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
var PHOTOS = ['anhoi', 'ansang', 'bamu', 'baotang', 'cafe', 'chodem', 'chuacau', 'chuacau2', 'denlong', 'faifo', 'h-bamu1', 'h-bamu2', 'h-bamu3', 'h-cau1', 'h-cau2', 'h-cau3', 'h-cau4', 'h-cau5', 'h-cau6', 'h-cho1', 'h-cho2', 'h-cho3', 'h-cho4', 'h-cho5', 'h-hem1', 'h-hem2', 'h-hem3', 'h-hem4', 'h-hem5', 'h-mai1', 'h-mai2', 'h-mai3', 'h-mo1', 'h-mo2', 'h-mua1', 'h-mua2', 'h-mua3', 'h-pk2', 'h-song1', 'h-song2', 'h-song3', 'h-thuyen1', 'hem', 'mot', 'phuckien', 'thuyen', 'trua'].map(function (f) { return 'photos/' + f + '.webp'; });

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(FILES.concat(PHOTOS).map(function (f) { return new Request(f, { cache: 'reload' }); }));   // luôn lấy bản mới từ mạng
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('hoian-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Chỉ lấy từ máy (mọi file cùng một phiên bản). Không có trong máy mới hỏi mạng.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); });
  }));
});
