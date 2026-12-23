/* Lưu toàn bộ app vào máy để mở được khi không có mạng.
   Đổi VERSION mỗi lần cập nhật nội dung. */
var VERSION = 'hoian-v4';
var FILES = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'route.js', 'photos.js', 'poses.js', 'album.js', 'dang.js', 'map.js', 'phong.css', 'nhac/hoi-an.mp3',
  'phong/bevn400-latin.woff2', 'phong/bevn400-vietnamese.woff2', 'phong/bevn600-latin.woff2', 'phong/bevn600-vietnamese.woff2', 'phong/yeseva-latin.woff2', 'phong/yeseva-vietnamese.woff2', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
var PHOTOS = ['c-anhoi', 'c-ansang', 'c-bamu', 'c-baotang', 'c-cafe', 'c-chodem', 'c-chuacau', 'c-chuacau2', 'c-denlong', 'c-faifo', 'c-hem', 'c-mot', 'c-phuckien', 'c-quangtrieu', 'c-tanky', 'c-thuyen', 'c-trua', 'c-ve1', 'c-ve2', 'c-xe1', 'c-xe2'].map(function (f) { return 'photos/' + f + '.webp'; });

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(FILES.concat(PHOTOS).map(function (f) { return new Request(f, { cache: 'reload' }); }));   // luôn lấy bản mới từ mạng
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('hoian-') === 0 && k !== VERSION && k !== 'hoian-album'; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Chỉ lấy từ máy (mọi file cùng một phiên bản). Không có trong máy mới hỏi mạng.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  if (/\/album\/.*\.bin$/.test(new URL(e.request.url).pathname)) return;      // album do app.js tự cất ở hoian-album
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); });
  }));
});
