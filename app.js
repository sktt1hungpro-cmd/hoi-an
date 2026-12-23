/* App Hội An 0.4: dải ảnh, thắp đèn lồng, bản đồ không cần mạng, nhạc, chụp một mình. Chữ nằm ở data.js */
(function () {
'use strict';
var T = window.TRIP, R = window.ROUTES, PH = window.PHOTOS, AL = window.ALBUM, PO = window.POSE, M = window.BANDO;
var $ = function (s) { return document.querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

/* ---------- biểu tượng ---------- */
var IC = {
  strip: 'M4 6v12M20 6v12M8 4h8v16H8z', map: 'M9 4L3 6.500V20l6-2.500L15 20l6-2.500V4l-6 2.500L9 4zM9 4v13.500M15 6.500V20', cam: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z', bag: 'M6 8h12l1 13H5zM9 8a3 3 0 0 1 6 0',
  check: 'M5 12l5 5L20 7', back: 'M15 5l-7 7 7 7', chev: 'M9 6l6 6-6 6', alert: 'M12 4L2.500 20h19zM12 10v4M12 17v.01', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', play: 'M7 4v16l13-8z', stop: 'M6 6h12v12H6z', dung: 'M8 5v14M16 5v14',
  pin: 'M12 21s7-6.500 7-12A7 7 0 0 0 5 9c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', nav: 'M3 11l19-9-9 19-2-8-8-2z', tip: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.5.4.5 1.100.5 1.600h6c0-.5 0-1.200.5-1.600A6 6 0 0 0 12 3z',
  phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', msg: 'M4 5h16v12H9l-5 4z', moto: 'M5.500 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18.500 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 15h5l3-6h-4M16 9l2.500 6M14 6h2l1 3M5.500 12L9 10h4',
  rain: 'M7 15a4 4 0 0 1 0-8 5 5 0 0 1 9.600-1A4.500 4.500 0 0 1 17 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3', list: 'M10 6h11M10 12h11M10 18h11M3 6l1.500 1.500L7 5M3 12l1.500 1.500L7 11M3 18l1.500 1.500L7 17', note: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', me: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
  tim: 'M12 20.500S3.500 15.500 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6.500-8.500 11.500-8.500 11.500z', anh: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500v.01',
  nguoi: 'M12 7a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM12 7v8M12 9l-5 3-1 4M12 9l5 1 2-4M12 15l-3 7M12 15l4 7', book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11', share: 'M12 15V3M8 7l4-4 4 4M5 12v8h14v-8', x: 'M6 6l12 12M18 6L6 18', home: 'M3 10.500L12 3l9 7.500V21h-6v-6H9v6H3z', cal: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4'
};
function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; }
function den(cls) { return '<svg class="den ' + (cls || '') + '" viewBox="0 0 24 34" aria-hidden="true"><path class="d0" d="M12 1v5"/><path class="d1" d="M8 6h8l5 7-5 9H8l-5-9z"/><path class="d2" d="M12 6v16M8 6c-2 5-2 11 0 16M16 6c2 5 2 11 0 16"/><path class="d0" d="M12 22v9M9.500 24v5M14.500 24v5"/></svg>'; }

/* ---------- lưu trên máy ---------- */
var KEY = T.ma + '-v1', S = { thich: {}, checks: {}, book: {}, prep: {}, tr: {}, day1: '', gps: 0, nhac: 1, bai: 0 };
try { var saved = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in saved) S[k] = saved[k]; } catch (e) {}
if (!S.day1) S.day1 = T.firstDate;
function boThu() { if (S.thu && phase().p !== 'before') { S.checks = {}; S.auto = 0; delete S.thu; save(); } }      // đèn thắp thử trước ngày đi thì tự xóa
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- thời gian. Thử: ?d=2026-12-25&t=18:40&sim=15.8772,108.3260 ---------- */
var Q = {}; location.search.replace(/[?&]([^=&]+)=([^&]*)/g, function (_, a, b) { Q[a] = decodeURIComponent(b); });
function toMin(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
function nowMin() { if (Q.t) return toMin(Q.t); var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
function hm(m) { m = Math.round(m); var x = m % 60; return Math.floor(m / 60) + 'h' + (x ? (x < 10 ? '0' : '') + x : ''); }
function r5(m) { return Math.round(m / 5) * 5; }
function met(m) { return m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1).replace('.', ',').replace(',0', '') + ' km'; }
function phut(m) { return Math.max(1, Math.round(m / 1000 / T.speedKmh * 60)) + ' phút'; }
function dt(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
function today() { if (Q.d) return dt(Q.d); var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function addD(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function diffD(a, b) { return Math.round((Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5); }
function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function dm(d) { return d.getDate() + '/' + (d.getMonth() + 1); }
function roi(d) { return hm(toMin(d.start) - T.tuNha); }

/* ---------- điểm dừng ---------- */
var STOP = {}, DAY = {};
T.days.forEach(function (d, di) {
  var legs = R[d.id].legs, t = toMin(d.start), j = 0;
  d.main = d.stops.filter(function (s) { return s.kind !== 'opt'; }); d.i = di; DAY[d.id] = d;
  d.stops.forEach(function (s, i) { s.day = d.id; s.i = i; STOP[s.id] = s; if (s.kind === 'opt') return; if (j) t += legs[j - 1] * 1000 / 1000 / T.speedKmh * 60; j++; s.plan = t; t += s.stay; });
  d.end = t; d.km = R[d.id].km * 1000;
});
function key(s) { return s.day + ':' + s.id; }
function sang(s) { return !!S.checks[key(s)]; }
function next(d) { var last = -1; d.main.forEach(function (s, i) { if (sang(s)) last = i; }); return d.main[last + 1] || null; }      // điểm chính ngay sau chiếc đèn xa nhất đã thắp
function demDen(d) { return d.stops.filter(function (s) { return den0(s) && sang(s); }).length; }
function den0(s) { return s.kind !== 'sleep' && !s.xe; }                          // bãi xe không tính là một chiếc đèn
function tongDen(d) { return d.main.filter(den0).length; }
function xong(d) { return sang(d.main[d.main.length - 1]); }
function phase() { var n = diffD(today(), dt(S.day1)); return n < 0 ? { p: 'before', left: -n, i: 0 } : n < T.days.length ? { p: 'trip', i: n } : { p: 'after', i: T.days.length - 1 }; }
function dist(a, b) { return Math.hypot((a[1] - b[1]) * 107050, (a[0] - b[0]) * 110570); }
function ten(s) { return s.short || s.name; }
function gm(s) { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(s.gq || s.ll.join(',')) + (s.xe ? '' : '&travelmode=walking'); }
function ext(h) { return 'target="_blank" rel="noopener" href="' + esc(h) + '"'; }

/* ================= NHẠC ================= */
var au = null, dangHat = false, blobUrl = '';
function moDb(cb) { try { var r = indexedDB.open(T.ma + '-nhac', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { cb(r.result); }; r.onerror = function () { cb(null); }; } catch (e) { cb(null); } }
function layBai(cb) {       // bài trong máy hay bài có sẵn. Phát từ bộ nhớ (blob) để iPhone chạy được khi mất mạng
  var co = function () { fetch(T.nhac[0].f).then(function (r) { return r.blob(); }).then(cb).catch(function () { cb(null); }); };
  if (S.bai !== 'may') return co();
  moDb(function (db) { if (!db) return co(); var q = db.transaction('f').objectStore('f').get('bai'); q.onsuccess = function () { q.result ? cb(q.result) : co(); }; q.onerror = co; });
}
function sanNhac() {        // nạp sẵn bài vào bộ nhớ để lần chạm đầu tiên phát được ngay (iPhone đòi vậy)
  if (au) return; var u = au = new Audio(); u.loop = true; u.volume = .75; u.preload = 'auto';
  layBai(function (b) { if (au !== u) return; if (!b) { au = null; dangHat = false; return veNhac(); } blobUrl = URL.createObjectURL(b); u.src = blobUrl; if (dangHat) phat(); });
}
function phat() { au.play().then(veNhac).catch(function (e) { if (e.name === 'AbortError') return; dangHat = false; veNhac(); }); }
function hat() { if (!S.nhac || dangHat) return; dangHat = true; veNhac(); if (!au) sanNhac(); if (au && au.src) phat(); }
function ngung() { dangHat = false; if (au) au.pause(); veNhac(); }
function doiBai() { ngung(); if (blobUrl) URL.revokeObjectURL(blobUrl); au = null; }
function veNhac() { var b = $('#nhac'); if (!b) return; b.className = 'tron nhac' + (dangHat ? ' on' : ''); b.setAttribute('aria-pressed', dangHat); b.setAttribute('aria-label', dangHat ? 'Tắt nhạc' : 'Bật nhạc'); }
var ac = null;
function keng(f, t0, dai, to) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); [[1, 1], [2.76, .35], [5.4, .12]].forEach(function (h) { var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (t0 || 0); o.frequency.value = f * h[0]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((to || .22) * h[1], t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + (dai || 1.2)); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + (dai || 1.2)); }); } catch (e) {} }
function nhacSheet() {
  var may = S.tenBai, h = '<div class="pad"><button class="cong ' + (S.nhac ? 'on' : '') + '" data-a="congnhac" aria-pressed="' + !!S.nhac + '"><span>Nhạc trong app</span><i></i></button><h3 class="h">Nghe được khi mất mạng</h3>';
  h += bai('bai:0', T.nhac[0].t, T.nhac[0].d, S.bai !== 'may') + (may ? bai('bai:may', may, 'Bài của bạn, chỉ nằm trong máy này', S.bai === 'may') : '');
  h += '<label class="row"><span class="ic">' + ic('note') + '</span><span><b>' + (may ? 'Đổi bài trong máy' : 'Chọn bài trong máy') + '</b><small>File nhạc bạn đã tải về</small></span><input type="file" accept="audio/*,.mp3,.m4a" id="chonbai" class="an"></label>';
  h += '<h3 class="h">Cần có mạng</h3>' + T.nhac.slice(1).map(function (b, i) { return '<button class="row" data-a="yt:' + (i + 1) + '"><span class="ic">' + ic('play') + '</span><span><b>' + esc(b.t) + '</b><small>' + esc(b.d) + '</small></span></button>'; }).join('') + '<div id="ytbox"></div><p class="k nho">Bài có mạng phát từ YouTube, rời màn hình này là dừng.</p></div>';
  return h;
}
function bai(a, t, d, on) { return '<button class="row" data-a="' + a + '" aria-pressed="' + on + '"><span class="ic' + (on ? ' ok' : '') + '">' + ic(on ? 'check' : 'note') + '</span><span><b>' + esc(t) + '</b><small>' + esc(d) + '</small></span></button>'; }

/* ================= HÀNH TRÌNH: dải ảnh ================= */
var tab = 'di', chonNgay = phase().i, tam = null;            // tam: id thẻ đang ở giữa
function mua(mm) { return mm < .2 ? 'không mưa' : mm < 1 ? 'mưa nhỏ' : mm < 3 ? 'mưa vừa' : 'mưa to'; }
function wx(date, a, b) { var W = S.wx; if (!W) return ''; var x = []; W.time.forEach(function (t, i) { var h = +t.slice(11, 13); if (t.slice(0, 10) === date && h >= a && h <= b) x.push([W.mm[i], W.c[i]]); }); return x.length ? mua(Math.max.apply(0, x.map(function (v) { return v[0]; }))) + ', ' + Math.round(x[0][1]) + ' độ' : ''; }
function getWx() {
  if (!navigator.onLine || S.wx && Date.now() - S.wx.at < 18e5) return;
  fetch('https://api.open-meteo.com/v1/forecast?latitude=' + T.thoiTiet[0] + '&longitude=' + T.thoiTiet[1] + '&hourly=temperature_2m,precipitation&timezone=Asia%2FHo_Chi_Minh&forecast_days=5').then(function (r) { return r.json(); }).then(function (j) { S.wx = { at: Date.now(), time: j.hourly.time, mm: j.hourly.precipitation, c: j.hourly.temperature_2m }; save(); if (tab === 'di') veTin(); }).catch(function () {});
}
function di() {
  var d = T.days[chonNgay], P = phase(), h = '<div class="nen" id="nen"><img alt="" src="photos/' + PH[d.anh].f + '"></div><div class="ngay">' + T.days.map(function (x, i) { return '<button data-a="ngay:' + i + '" aria-pressed="' + (i === chonNgay) + '">' + esc(x.name) + '</button>'; }).join('') + '</div><p class="tin" id="tin"></p><div class="dai" id="dai" tabindex="0" aria-label="Các điểm dừng, kéo ngang để xem">';
  h += '<article class="the bia" data-id="bia" style="--p:url(photos/' + PH[d.anh].f + ')"><div class="chu"><p class="k">' + dm(addD(dt(S.day1), chonNgay)) + '</p><h2>' + esc(d.title) + '</h2><p>Rời nhà ' + roi(d) + ', về tới nhà khoảng ' + hm(r5(d.end + T.tuNha)) + '</p><button class="nut" data-a="' + (P.p === 'after' ? 'poster' : 'tiep') + '">' + (P.p === 'after' ? 'Xem ảnh kỷ niệm' : 'Xem điểm đầu tiên') + '</button></div></article>';
  d.stops.forEach(function (s) { h += the(s, d); });
  h += '</div><div class="day" id="day" role="group" aria-label="Dây đèn lồng">' + d.stops.map(function (s) { return '<button data-a="toi:' + s.id + '" aria-label="' + esc(ten(s)) + '">' + (den0(s) ? den() : ic('moto')) + '</button>'; }).join('') + '</div><div class="lam" id="lam"></div>';
  return h;
}
function the(s) {
  return '<article class="the" data-id="' + s.id + '"><img src="photos/' + PH[s.id].f + '" alt="' + esc(PH[s.id].alt) + '"><button class="mo" data-a="stop:' + s.id + '" aria-label="Xem kỹ ' + esc(s.name) + '"></button><span class="gio">' + (s.kind === 'opt' ? 'Ghé thêm' : hm(r5(s.plan))) + '</span><span class="tt"></span><div class="chu"><p class="k vt"></p><h2>' + esc(s.name) + '</h2><p>' + esc(s.why) + '</p></div></article>';
}
function sauVe() {            // sau khi dựng dải ảnh
  var D = $('#dai'); if (!D) return; var cho = 0;
  D.addEventListener('scroll', function () { if (cho) return; cho = requestAnimationFrame(function () { cho = 0; giua(); }); }, { passive: true });
  D.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var L = [].slice.call(D.children), i = L.findIndex(function (x) { return x.dataset.id === tam; }) + (e.key === 'ArrowRight' ? 1 : -1); if (L[i]) cuon(L[i].dataset.id); } });
  var d = T.days[chonNgay], P = phase(), n = next(d), muon = tam && (tam === 'bia' || STOP[tam] && STOP[tam].day === d.id) ? tam : P.p === 'trip' && P.i === chonNgay && d.main.some(sang) && n ? n.id : 'bia';
  tam = null; cuon(muon, true); giua(); veTin();
}
function cuon(id, ngay) { var D = $('#dai'), e = D && D.querySelector('[data-id="' + id + '"]'); if (e) D.scrollTo({ left: e.offsetLeft - (D.clientWidth - e.offsetWidth) / 2, behavior: ngay || matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
function giua() {
  var D = $('#dai'); if (!D) return; var c = D.scrollLeft + D.clientWidth / 2, best = null, bd = 1e9;
  [].forEach.call(D.children, function (e) { var x = e.offsetLeft + e.offsetWidth / 2 - c, a = Math.abs(x); if (a < bd) { bd = a; best = e; } var im = e.querySelector('img'); if (im) im.style.transform = 'translateX(' + Math.max(-7, Math.min(7, x / D.clientWidth * -7)).toFixed(2) + '%) scale(1.16)'; });
  if (best && best.dataset.id !== tam) { tam = best.dataset.id; [].forEach.call(D.children, function (e) { e.classList.toggle('gan', e === best); }); var f = tam === 'bia' ? PH[T.days[chonNgay].anh].f : PH[tam].f; $('#nen img').src = 'photos/' + f; veThe(); }
}
function veThe() {            // trạng thái từng thẻ, dây đèn, nút
  var d = T.days[chonNgay], n = next(d), P = phase(), nay = P.p === 'trip' && P.i === chonNgay;
  d.stops.forEach(function (s, i) {
    var e = $('.the[data-id="' + s.id + '"]'), b = $('#day').children[i], on = sang(s), k = n && n.id === s.id; if (!e) return;
    e.classList.toggle('sang', on); e.classList.toggle('ke', !!k); b.className = (on ? 'sang ' : '') + (k ? 'ke ' : '') + (s.kind === 'opt' ? 'opt ' : '') + (s.id === tam ? 'dang' : '');
    e.querySelector('.tt').innerHTML = den0(s) ? den(on ? 'sang' : '') : '';
    var v = pos ? dist(pos, s.ll) : null, x = v !== null && v < 20000 ? (v < T.arriveM ? 'Bạn đang ở đây' : 'Cách bạn ' + met(v)) : '';
    e.querySelector('.vt').textContent = [on ? 'Đã qua' : k ? (nay ? 'Tiếp theo' : 'Điểm đầu tiên') : s.kind === 'opt' ? 'Còn giờ thì ghé' : '', x].filter(Boolean).join('. ');
  });
  var s = STOP[tam], L = $('#lam'); if (!L) return; b2 = $('#day .dang'); if (b2) { var w = $('#day'); w.scrollTo({ left: b2.offsetLeft - w.clientWidth / 2 + 22, behavior: 'smooth' }); }
  if (!s) { L.innerHTML = '<button data-a="tab:do">' + ic('bag') + 'Đồ mang theo</button><button data-a="mapngay">' + ic('map') + 'Cả buổi trên bản đồ</button>'; return; }
  var on = sang(s), so = AL[s.id] ? AL[s.id].x.length : 0;
  L.innerHTML = '<button data-a="xemmap:' + s.id + '">' + ic('map') + 'Đường đi</button>' + (so ? '<button data-a="xem:' + s.id + '">' + ic('anh') + so + ' ảnh đẹp</button>' : '') +
    '<button class="chinh' + (on ? ' roi' : '') + '" data-a="thap:' + s.id + '">' + (s.xe ? ic(on ? 'check' : 'moto') + (on ? 'Đã gửi xe' : 'Gửi xe xong') : s.kind === 'sleep' ? ic(on ? 'check' : 'moto') + (on ? 'Đã lấy xe' : 'Lấy xe, về') : den(on ? 'sang' : '') + (on ? 'Đã thắp' : 'Thắp đèn')) + '</button>';
}
var b2;
function veTin() {            // MỘT dòng quan trọng nhất
  var e = $('#tin'); if (!e) return; var P = phase(), d = T.days[chonNgay], now = nowMin(), ng = iso(addD(dt(S.day1), chonNgay)), L = d.latestLeave, nay = P.p === 'trip' && P.i === chonNgay, bat = d.main.some(sang), t = '', x = '';
  if (nay && !xong(d) && now >= toMin(L.at) - 60) { t = now >= toMin(L.at) ? L.text : L.soon; x = 'gap'; }
  else if (nay && !bat && now <= toMin(d.start) - T.tuNha) t = 'Rời nhà lúc ' + roi(d) + (wx(ng, toMin(d.start) / 60 | 0, d.end / 60) ? '. Dự báo ' + wx(ng, toMin(d.start) / 60 | 0, d.end / 60) : '');
  else if (nay) { var w = wx(ng, now / 60 | 0, (now / 60 | 0) + 2); t = 'Đã thắp ' + demDen(d) + ' trên ' + tongDen(d) + ' đèn' + (w ? '. Sắp tới ' + w : ''); }
  else if (P.p === 'before') { var q = wx(ng, toMin(d.start) / 60 | 0, d.end / 60); t = 'Còn ' + (P.left + chonNgay) + ' ngày' + (q ? '. Dự báo ' + q : ''); }
  else t = 'Đã thắp ' + demDen(d) + ' trên ' + tongDen(d) + ' đèn';
  e.textContent = t; e.className = 'tin ' + x;
}

/* ---------- thắp đèn ---------- */
function thap(id, tu) {
  var s = STOP[id], d = DAY[s.day]; if (sang(s)) return; if (phase().p === 'before') S.thu = 1; S.checks[key(s)] = Date.now(); if (tu) S.auto = (S.auto || 0) + 1; save();
  if (navigator.vibrate) try { navigator.vibrate([60, 60, 120]); } catch (e) {}
  if (s.xe) { veLai(); keng(660, 0, .6); toast('Nhớ chụp lại vé xe. Giờ đi bộ nhé.'); var n = next(d); if (n) cuon(n.id); return; }
  [587, 740, 880, 1175].forEach(function (f, i) { keng(f, i * .13, 1.8, .16); });
  var cuoi = s.kind === 'sleep', nx = next(d), bay = ''; for (var i = 0; i < 9; i++) bay += '<i style="--x:' + (6 + i * 11) + '%;--t:' + (4 + (i * 7 % 5)) + 's;--c:' + (i * .35).toFixed(2) + 's;--s:' + (.5 + (i * 5 % 4) / 5) + '">' + den('sang') + '</i>';
  $('#lop').innerHTML = '<div class="bay" aria-hidden="true">' + bay + '</div><div class="giua">' + (cuoi ? '' : '<div class="to">' + den('sang') + '</div>') + '<p class="k">' + (cuoi ? 'Xong ' + d.name.toLowerCase() : tu ? 'Bạn đã tới nơi' : 'Đèn đã sáng') + '</p><h2>' + (cuoi ? 'Bạn đã thắp ' + demDen(d) + ' chiếc đèn' : esc(s.name)) + '</h2><p class="chuyen">' + esc(cuoi ? d.evening : s.chuyen || s.why) + '</p>' +
    (cuoi ? '<button class="nut" data-a="poster">Xem ảnh kỷ niệm</button>' + (d.i === T.days.length - 1 ? '<button class="nut phu" data-a="cham">Chấm điểm app</button>' : '') : (AL[id] ? '<button class="nut" data-a="chup:' + id + '">Chụp ở đây</button>' : '') + (nx ? '<button class="nut phu" data-a="keke">Xem điểm sau: ' + esc(ten(nx)) + '</button>' : '')) + '<button class="nho" data-a="donglop">Đóng</button></div>';
  $('#lop').hidden = false; $('#lop').focus({ preventScroll: true }); veLai();
}
function dongLop() { $('#lop').hidden = true; $('#lop').innerHTML = ''; }
function veLai() { if (tab === 'di' && $('#dai')) { veThe(); veTin(); } else if (tab === 'map') { veMap(); theMap(); } }

/* ---------- tờ chi tiết một điểm ---------- */
function stopSheet(id) {
  var s = STOP[id], p = PH[id], h = '<div class="anhto"><img src="photos/' + p.f + '" alt="' + esc(p.alt) + '"></div><p class="credit">Ảnh: ' + esc(p.by) + ', ' + esc(p.lic) + (p.note ? '. ' + esc(p.note) : '') + '</p><div class="pad"><p class="big">' + esc(s.name) + '</p><p class="mid">' + esc(s.why) + '</p>';
  if (s.spot) h += sec(s.kind === 'must' ? 'cam' : 'pin', s.kind === 'must' ? 'Đứng ở đâu' : 'Ở đâu', s.spot); if (s.warn) h += sec('alert', 'Cẩn thận', s.warn, 'bad'); if (s.tip) h += sec('tip', 'Mẹo', s.tip); if (s.chuyen && sang(s)) h += sec('book', 'Chuyện ở đây', s.chuyen);
  if (s.conf === 'y') h += '<p class="k nho">Chấm trên bản đồ là gần đúng, tới nơi nhớ nhìn quanh.</p>';
  h += '<button class="nut" data-a="xemmap:' + id + '">' + ic('map') + 'Đường đi trong app</button><a class="nut phu" ' + ext(gm(s)) + '>' + ic('nav') + 'Mở Google Maps</a>' + (AL[id] ? '<button class="nut phu" data-a="xem:' + id + '">' + ic('anh') + 'Xem ' + AL[id].x.length + ' ảnh đẹp</button><button class="nut phu" data-a="chup:' + id + '">' + ic('cam') + 'Cách chụp ở đây</button>' : '');
  return h + (sang(s) ? '<button class="nho" data-a="tat:' + id + '">Bấm nhầm, chưa tới đây</button>' : '') + '</div>';
}
function sec(i, t, x, c) { return '<div class="sec ' + (c || '') + '"><h3>' + ic(i) + t + '</h3><p>' + esc(x) + '</p></div>'; }

/* ================= ALBUM: mỗi nơi một file .bin gồm nhiều ảnh nối liền ================= */
var KHO = {}, TEN = { nang: 'Nàng thơ', chang: 'Chàng thơ', dem: 'Ban đêm', thich: 'Đã thích' };
function nap(noi) {          // trả về mảng địa chỉ ảnh trong bộ nhớ. Tải một lần rồi cất vào máy
  if (KHO[noi]) return KHO[noi]; var u = 'album/' + noi + '.bin?v=' + AL[noi].size;
  return KHO[noi] = layFile(u).then(function (b) { return AL[noi].x.map(function (x) { return URL.createObjectURL(b.slice(x.a, x.a + x.n, 'image/webp')); }); }).catch(function (e) { delete KHO[noi]; throw e; });
}
function layFile(u) {
  var mang = function (c) { return fetch(u).then(function (r) { if (!r.ok) throw 0; if (c) c.put(u, r.clone()).catch(function () {}); return r.blob(); }); };
  if (!window.caches) return mang(); return caches.open('hoian-album').then(function (c) { return c.match(u).then(function (h) { return h ? h.blob() : mang(c); }); }, function () { return mang(); });
}
var NHO = null; function napNho() { return NHO = NHO || layFile('album/nho.bin?v=' + window.ALBUM_NHO).catch(function (e) { NHO = null; throw e; }); }
var NU = {}; function anhNho(p) { return napNho().then(function (b) { var m = AL[p[0]].x[p[1]].m, k = p.join('.'); return NU[k] = NU[k] || URL.createObjectURL(b.slice(m[0], m[0] + m[1], 'image/webp')); }); }
var daLuu = 0; function catHet() {      // tải sẵn mọi album khi có mạng, từng cái một, để xem được lúc mất mạng
  if (!window.caches) return; var L = Object.keys(AL), i = 0, co = function (n) { return n === 'nho' ? window.ALBUM_NHO : AL[n].size; }; L.unshift('nho'); daLuu = 0;
  caches.open('hoian-album').then(function (c) {
    c.keys().then(function (k) { var giu = L.map(function (n) { return n + '.bin?v=' + co(n); }); k.forEach(function (q) { if (!giu.some(function (g) { return q.url.slice(-g.length) === g; })) c.delete(q); }); });
    (function tiep() { if (i >= L.length) return; var n = L[i++], u = 'album/' + n + '.bin?v=' + co(n); c.match(u).then(function (h) { return h || c.add(u); }).then(function () { daLuu++; var e = $('#daluu'); if (e) e.textContent = chuLuu(); tiep(); }).catch(function () { setTimeout(tiep, 1500); }); })();
  }).catch(function () {});
}
function chuLuu() { var n = Object.keys(AL).length + 1; return daLuu >= n ? 'Ảnh đã nằm trong máy, mất mạng vẫn xem được' : 'Đang cất ảnh vào máy: ' + daLuu + ' trên ' + n + ' phần'; }
function gan(goc) {
  goc.querySelectorAll('img[data-nho]').forEach(function (im) { var p = im.dataset.nho.split('.'); im.removeAttribute('data-nho'); anhNho(p).then(function (u) { im.src = u; im.classList.add('co'); }, function () { im.classList.add('co'); }); });          // gắn ảnh vào các thẻ <img data-al="nơi.số"> khi sắp cuộn tới
  var L = [].slice.call(goc.querySelectorAll('img[data-al]')), lam = function (im) { var p = im.dataset.al.split('.'); im.removeAttribute('data-al'); nap(p[0]).then(function (u) { im.src = u[p[1]]; im.classList.add('co'); if (im.parentNode.tagName === 'SECTION') im.parentNode.style.setProperty('--b', 'url(' + u[p[1]] + ')'); }, function () { im.alt = 'Chưa tải được ảnh, cần có mạng'; im.classList.add('co'); }); };
  if (!window.IntersectionObserver) return L.forEach(lam); var o = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { o.unobserve(x.target); lam(x.target); } }); }, { root: goc.closest('.sheet,.cuon') || null, rootMargin: '700px 300px' }); L.forEach(function (im) { o.observe(im); });
}
function loc(k) {            // danh sách [nơi, số] theo kiểu
  var r = []; T.days.forEach(function (d) { d.stops.forEach(function (s) { if (!AL[s.id]) return; AL[s.id].x.forEach(function (x, i) { var kh = s.id + '.' + i; if (k === s.id || k === 'dem' && x.d || k === 'thich' && S.thich[ma(s.id, i)] || x.l === k) r.push([s.id, i]); }); }); });
  return r;
}
function ma(noi, i) { return AL[noi].x[i].p; }                       // nhớ theo trang ảnh, đổi thứ tự album vẫn đúng
function ghiAnh(noi, x) { return (x.k ? 'Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ' : ''); }
function o(L, k, het) {       // lưới ảnh nhỏ. het: ô cuối ghi còn bao nhiêu tấm
  return '<div class="nhin">' + L.map(function (p, j) { var x = AL[p[0]].x[p[1]], cuoi = het && j === L.length - 1; return '<button data-a="' + (cuoi ? 'xem:' + k : 'xemanh:' + k + '.' + j) + '" aria-label="' + esc(cuoi ? 'Xem hết ảnh' : x.t) + '"><img data-nho="' + p.join('.') + '" alt="">' + (cuoi ? '<b>+' + het + '</b>' : S.thich[x.p] ? '<i>' + ic('tim') + '</i>' : '') + '</button>'; }).join('') + '</div>';
}
function nhinSheet(id) {      // xem nhanh cả nơi
  var s = STOP[id], L = loc(id); return '<div class="pad"><p class="mid">' + L.length + ' ảnh. Bấm tấm bạn thích để xem to và chụp theo.</p></div>' + o(L, id) + '<div class="pad">' + (nguoi(id).length ? '<button class="nut" data-a="nhip:' + id + '">' + ic('play') + 'Nhắc dáng, ' + nguoi(id).length + ' dáng</button>' : '') + '<button class="nut phu" data-a="chup:' + id + '">' + ic('cam') + 'Cách chụp và quay ở đây</button></div>';
}
function xemMo(k, i) {       // lướt dọc toàn màn hình
  var L = loc(k), t = TEN[k] || ten(STOP[k]); if (!L.length) return toast('Chưa có ảnh nào. Bấm tim ở ảnh bạn thích.');
  open(t, function () { return '<div class="cuon n' + (S.net || 0) + '" id="cuon" tabindex="0">' + L.map(function (p, j) { var x = AL[p[0]].x[p[1]], th = S.thich[x.p], pd = DG[p.join('.')]; return '<section class="' + (pd ? 'cd' : '') + '" style="--r:' + x.w + '/' + x.h + '">' + (pd ? '<div class="khung">' + phac(p[0], p[1]) + '</div>' : '') + '<img data-al="' + p.join('.') + '" alt="' + esc(x.t) + '"><div class="duoi"><p class="k">' + (j + 1) + ' trên ' + L.length + (TEN[k] ? ', ' + esc(ten(STOP[p[0]])) : '') + (x.d ? '. Ảnh đêm' : '') + '</p><h3>' + esc(x.t) + '</h3>' + (x.k ? '<p class="nho">' + ghiAnh(p[0], x) + '</p>' : '') + '<p class="nho">Ảnh: <a ' + ext(x.p) + '>' + esc(x.by) + '</a>, ' + esc(x.lic) + '</p></div><div class="ben"><button data-a="thich:' + p.join('.') + '" aria-pressed="' + !!th + '" aria-label="Thích dáng này">' + ic('tim') + '</button><button data-a="chupanh:' + p.join('.') + '" aria-label="Cách chụp">' + ic('tip') + '</button>' + (pd ? '<button data-a="net" aria-label="Đổi ảnh và hình phác">' + ic('nguoi') + '</button><button class="bam" data-a="nhipanh:' + k + '.' + j + '" aria-label="Đứng theo dáng này">' + ic('play') + '</button>' : '') + '</div></section>'; }).join('') + '</div>'; }, function () { var c = $('#cuon'); if (i) c.scrollTop = c.children[i].offsetTop; var y = stack[stack.length - 1].y; if (y) c.scrollTop = y; gan(c); });
}

/* ================= HÌNH PHÁC DÁNG: khớp xương và đường viền lấy từ chính tấm ảnh ================= */
var DG = window.DANG || {};
function luuTep(f, xong) { if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function () {}); else { var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); toast(xong); } }
function phac(noi, i, cat) {           // cat: chỉ lấy quanh người cho to. Tay màu vàng, chân màu xanh, đầu có hướng nhìn
  var d = DG[noi + '.' + i]; if (!d) return ''; var x = AL[noi].x[i], fy = x.h / x.w, K = [], j; for (j = 0; j < 17; j++) K.push([d.k[j * 2], d.k[j * 2 + 1] * fy]);
  var P = [], X = 0, Y = 0; for (j = 0; j < d.v.length; j += 2) { X += d.v[j]; Y += d.v[j + 1]; P.push([X, Y * fy]); }
  var A0 = P.concat(K), x0 = Math.min.apply(0, A0.map(function (p) { return p[0]; })), x1 = Math.max.apply(0, A0.map(function (p) { return p[0]; })), y0 = Math.min.apply(0, A0.map(function (p) { return p[1]; })), y1 = Math.max.apply(0, A0.map(function (p) { return p[1]; }));
  var cao = y1 - y0, u = cao / 100, r0 = function (n) { return n.toFixed(1); }, D = function (a) { return 'M' + a.map(function (p) { return r0(p[0]) + ' ' + r0(p[1]); }).join('L'); }, giua = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  var net = function (a, w, c) { return '<path d="' + D(a) + '" fill="none" stroke="#17100C" stroke-width="' + r0((w + 1.4) * u) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + D(a) + '" fill="none" stroke="' + c + '" stroke-width="' + r0(w * u) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var co = giua(K[3], K[4]), ho = giua(K[11], K[12]), dau = giua(K[1], K[2]), rd = Math.max(3.4 * u, Math.min(7 * u, Math.hypot(co[0] - dau[0], co[1] - dau[1]) * .62)), h = '';
  var m = 6 * u, vb = cat ? [x0 - m, y0 - m, x1 - x0 + 2 * m, y1 - y0 + 2 * m] : [0, 0, 1000, 1000 * fy];
  var hien = function (n) { return d.h[n] === '1' && K[n][1] < 1000 * fy * 1.01; };
  h += '<path d="' + D(P) + 'Z" fill="rgba(255,244,224,.10)" stroke="#FFF4E0" stroke-width="' + r0(1.1 * u) + '" stroke-linejoin="round"/>';
  h += net([K[3], K[4], K[12], K[11], K[3]], 1.6, '#FFF4E0') + net([dau, co], 1.6, '#FFF4E0');
  var chan = [[11, 13, 15], [12, 14, 16]].map(function (c) { return hien(c[1]) ? c.filter(function (n, q) { return q < 2 || hien(n); }) : []; }), nghieng = Math.abs(K[3][0] - K[4][0]) < 12 * u;
  chan.forEach(function (c, q) { if (!chan[1 - q].length && !(nghieng && c.length === 3)) return; var a = c.map(function (n) { return K[n]; }); if (a.length > 1) { h += net(a, 2.6, '#7FD6C2'); if (a.length === 3) h += '<circle cx="' + r0(a[2][0]) + '" cy="' + r0(a[2][1]) + '" r="' + r0(2.2 * u) + '" fill="#7FD6C2" stroke="#17100C" stroke-width="' + r0(.7 * u) + '"/>'; } });
  [[3, 5, 7, 9], [4, 6, 8, 10]].forEach(function (c) { var a = [K[c[0]], K[c[1]], K[c[2]]]; h += net(a, 2.8, '#FFC247') + '<circle cx="' + r0((K[c[2]][0] + K[c[3]][0]) / 2) + '" cy="' + r0((K[c[2]][1] + K[c[3]][1]) / 2) + '" r="' + r0(2.7 * u) + '" fill="#D8402B" stroke="#FFF4E0" stroke-width="' + r0(.8 * u) + '"/>'; });
  h += '<circle cx="' + r0(dau[0]) + '" cy="' + r0(dau[1]) + '" r="' + r0(rd) + '" fill="#17100C" stroke="#FFF4E0" stroke-width="' + r0(1.4 * u) + '"/>';
  var dx = K[0][0] - dau[0], dy = K[0][1] - dau[1], l = Math.hypot(dx, dy); if (l > rd * .28) h += net([[dau[0] + dx / l * rd, dau[1] + dy / l * rd], [dau[0] + dx / l * rd * 1.9, dau[1] + dy / l * rd * 1.9]], 1.6, '#FFF4E0');
  return '<svg class="phac" viewBox="' + vb.map(r0).join(' ') + '" role="img" aria-label="Hình phác: ' + esc(x.t) + '">' + h + '</svg>';
}

/* ================= CHỤP MỘT MÌNH ================= */
function chupTab() {
  var k = S.kieu || 'noi', h = '<div class="pad"><p class="big">Chụp một mình</p></div><div class="loc">' + [['noi', 'Từng nơi'], ['nang', 'Nàng thơ'], ['chang', 'Chàng thơ'], ['dem', 'Ban đêm'], ['thich', 'Đã thích']].map(function (x) { return '<button data-a="kieu:' + x[0] + '" aria-pressed="' + (x[0] === k) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="pad" style="padding-top:6px">';
  if (k === 'noi') h += row('haimay', 'phone', 'Cách dùng hai điện thoại', 'iPhone chụp, máy này nhắc dáng');
  if (k !== 'noi') { var L = loc(k), ng = nguoi(k).length; return h + (L.length ? (ng && k !== 'dem' ? '<button class="nut" style="margin:4px 0 14px" data-a="nhip:' + k + '">' + ic('play') + 'Nhắc dáng, ' + ng + ' dáng</button>' : '') + o(L, k) : '<p class="mid" style="padding:40px 10px;text-align:center">Lướt ảnh, thấy dáng nào ưng thì bấm tim. Ảnh sẽ nằm ở đây để lúc chụp mở ra làm theo.</p>') + '</div>'; }
  T.days.forEach(function (d) { d.stops.forEach(function (s) { if (!AL[s.id]) return; var L = loc(s.id), du = L.length > 8; h += '<section class="nhom"><button class="dau" data-a="xem:' + s.id + '"><b>' + esc(ten(s)) + '</b><span>' + L.length + ' ảnh</span>' + ic('chev') + '</button>' + o(du ? L.slice(0, 8) : L, s.id, du ? L.length - 7 : 0) + '</section>'; }); });
  return h + '<h3 class="h">Video TikTok ở Hội An</h3>' + PO.T.map(trendRow).join('') + '<p class="k nho" id="daluu">' + chuLuu() + '</p></div>';
}
function trendRow(t) { return '<button class="row" data-a="trend:' + t.id + '"><span class="ic' + (S.tr[t.id] ? ' ok' : '') + '">' + ic(S.tr[t.id] ? 'check' : 'play') + '</span><span><b>' + esc(t.t) + '</b><small>' + esc([t.w, t.vt].filter(Boolean).join(', ')) + '</small></span><i>' + ic('chev') + '</i></button>'; }
var curSam = 0;
function giuaNguoi(noi, i) { var d = DG[noi + '.' + i]; if (!d) return ''; var X = [d.k[0], d.k[6], d.k[8], d.k[22], d.k[24]], Y = [d.k[1], d.k[23]]; return ';object-position:' + Math.round(X.reduce(function (a, b) { return a + b; }) / 50) + '% ' + Math.round((Y[0] + Y[1]) / 20) + '%'; }
function steps(a) { return '<ol class="steps">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'; }
function coDang(id) { var r = []; AL[id].x.forEach(function (x, i) { if (x.s) r.push(i); }); return r; }
function chupSheet(id) {
  var s = STOP[id], X = AL[id].x, D = coDang(id), n = curSam === null ? (D.length ? D[0] : 0) : curSam, x = X[n], pc = phac(id, n, 1), h = '<div class="mau' + (pc ? ' doi' : '') + '"><img data-al="' + id + '.' + n + '" alt="' + esc(x.t) + '" style="aspect-ratio:' + x.w + '/' + x.h + giuaNguoi(id, n) + '">' + pc + '</div>';
  var thu = D.indexOf(n) < 0 ? [n].concat(D) : D; if (thu.length > 1) h += '<div class="thumbs">' + thu.map(function (i) { return '<button data-a="sam:' + id + '.' + i + '" aria-pressed="' + (i === n) + '"><img data-al="' + id + '.' + i + '" alt=""><span>' + esc(X[i].t) + '</span></button>'; }).join('') + '</div>';
  h += '<div class="pad"><p class="big">' + esc(x.t) + '</p>' + (x.s ? steps(x.s) : '<p class="mid">Nhìn ảnh rồi làm theo, chỉnh lại cho hợp với bạn.</p>') + (x.k ? '<p class="k nho">' + ghiAnh(id, x) + '.</p>' : '');
  if (pc) h += '<p class="k nho">Hình phác: tay vàng, bàn tay đỏ, chân xanh.</p>'; if (nguoi(id).length) h += '<button class="nut" data-a="' + (pc ? 'nhipanh:' + id + '.' + n : 'nhip:' + id) + '">' + ic('play') + 'Đứng theo dáng này</button>';
  if (s.quay) h += '<h3 class="h">Quay video bằng tripod</h3>' + steps(s.quay);
  if (s.edge) h += '<p class="canh">' + ic('alert') + 'Đừng để tripod hay đứng sát mép.</p>';
  var V = PO.T.filter(function (t) { return t.at.indexOf(id) >= 0; }); if (V.length) h += '<h3 class="h">Video TikTok ở đây</h3>' + V.map(trendRow).join('');
  return h + '<p class="credit" style="margin:18px 0 0">Ảnh: ' + esc(x.by) + ', ' + esc(x.lic) + '</p></div>';
}
function nguoi(k) { return loc(k).filter(function (p) { var l = AL[p[0]].x[p[1]].l; return l === 'nang' || l === 'chang'; }); }
function trendSheet(id) {
  var t = PO.T.filter(function (x) { return x.id === id; })[0], u = 'https://www.tiktok.com/@' + t.vid, on = navigator.onLine;
  return '<div class="vid"><img src="photos/' + PH[t.img].f + '" alt="">' + (on ? '<b>Đang mở video…</b><iframe src="https://www.tiktok.com/embed/v2/' + t.vid.split('/').pop() + '" title="Video mẫu trên TikTok" allow="fullscreen; encrypted-media" allowfullscreen></iframe>' : '<b>Cần có mạng để xem video</b>') + '</div><div class="pad"><p class="big">' + esc(t.t) + '</p>' + steps(t.s) + (t.n ? '<p class="k nho">' + esc(t.n) + '</p>' : '') + '<button class="nut" data-a="quayroi:' + id + '">' + ic('check') + (S.tr[id] ? 'Bỏ đánh dấu đã quay' : 'Quay xong rồi') + '</button><a class="nut phu" ' + ext(u) + '>' + ic('play') + 'Mở trong TikTok</a></div>';
}
/* Nhắc dáng: máy này đứng cạnh iPhone, hiện dáng thật to và kêu keng; iPhone chụp */
var N = null, nhacCu = false;
function nhipSheet(k, tu) { var a = nguoi(k), i = 0; if (tu) a.forEach(function (p, j) { if (p.join('.') === tu) i = j; }); N = { a: a, g: S.giay || 10, chay: false, i: i, n: 0, dem: 0 }; return '<div id="nhip">' + nhipVe() + '</div>'; }
function nhipVe() {
  var p = N.a[N.i % N.a.length], x = AL[p[0]].x[p[1]], pc = phac(p[0], p[1], 1), sau = N.a[(N.i + 1) % N.a.length], anh = '<img data-al="' + p.join('.') + '" alt="' + esc(x.t) + '" style="aspect-ratio:' + x.w + '/' + x.h + giuaNguoi(p[0], p[1]) + '">';
  if (N.chay) return '<div id="nlon" class="' + (N.dau ? 'vaocho' : '') + '"><div class="hinh' + (pc ? ' doi' : '') + '">' + anh + pc + '</div><div class="cuoi"><b class="dem" id="dem">' + N.n + '</b><div><h3>' + (N.dau ? 'Vào vị trí' : esc(x.t)) + '</h3><p>' + esc(N.dau ? x.t : 'Dáng ' + (N.dem + 1)) + '</p></div><img class="ke2" data-nho="' + sau.join('.') + '" alt="Dáng sau"></div><div class="dk"><button data-a="nhiplui" aria-label="Dáng trước">' + ic('back') + '</button><button data-a="nhipgiu">' + ic(N.giu ? 'play' : 'dung') + (N.giu ? 'Tiếp tục' : 'Giữ dáng') + '</button><button data-a="nhipdung">' + ic('stop') + 'Dừng</button><button data-a="nhiptoi" aria-label="Dáng sau">' + ic('chev') + '</button></div></div>';
  return '<div class="mau' + (pc ? ' doi' : '') + '">' + anh + pc + '</div><div class="pad"><p class="big">' + esc(x.t) + '</p><p class="mid">Để máy này sát bên iPhone, quay màn hình về phía bạn. Nghe tiếng keng thì đổi dáng.</p><div class="seg">' + [5, 10, 15].map(function (g) { return '<button data-a="giay:' + g + '" aria-pressed="' + (g === N.g) + '">' + g + ' giây</button>'; }).join('') + '</div><button class="nut" data-a="nhipchay">' + ic('play') + 'Bắt đầu' + (N.a.length > 1 ? ', ' + N.a.length + ' dáng' : '') + '</button>' + row('haimay', 'phone', 'Cách dùng hai điện thoại', 'iPhone nên để chế độ nào') + '<p class="k nho">Có 10 giây đầu cho bạn vào chỗ. Nhạc trong app tự tắt để không lẫn vào video.</p></div>';
}
function nhipChay() { nhacCu = dangHat; ngung(); N.chay = true; N.dau = true; N.giu = false; N.dem = 0; N.n = 10; nhipSua(); N.h = setInterval(nhipTic, 1000); keng(660, 0, .3); giuSang(true); }
function nhipSua() { var e = $('#nhip'); if (!e) return; e.innerHTML = nhipVe(); $('#sheet').classList.toggle('toi', N.chay); $('#sheet').scrollTop = 0; gan(e); }
function nhipDoi(b) { N.dau = false; N.i = (N.i + b + N.a.length) % N.a.length; if (b) N.dem = Math.max(0, N.dem + (b > 0 ? 1 : -1)); N.n = N.g; keng(1175, 0, 1.1, .5); keng(1568, .12, 1.1, .4); if (navigator.vibrate) try { navigator.vibrate(80); } catch (e) {} nhipSua(); }
function nhipTic() { if (!$('#nhip')) return nhipDung(); if (N.giu) return; N.n--; if (N.n <= 0) return nhipDoi(N.dau ? 0 : 1); if (N.n <= 3) keng(660, 0, .2, .3); var d = $('#dem'); if (d) d.textContent = N.n; }
function nhipDung() { if (!N || !N.h) return; clearInterval(N.h); N.h = 0; N.chay = false; giuSang(false); nhipSua(); if (nhacCu) hat(); }
function haiMay() {
  return '<div class="pad"><p class="big">iPhone chụp, máy này nhắc dáng</p>' + steps(['iPhone gắn tripod, mở camera gốc, chỉnh khung cho đẹp.', 'Đặt máy này ngay dưới hoặc sát bên iPhone, màn hình quay về phía bạn, tăng sáng và bật to loa.', 'iPhone: bấm quay video 4K rồi để đó. Hoặc dùng remote bấm chụp từng tấm.', 'Máy này: bấm Bắt đầu, đi vào chỗ. Nghe keng thì đổi dáng theo hình.', 'Xong thì xem lại video trên iPhone, dừng ở khung đẹp nhất rồi chụp màn hình, hoặc cắt ra làm clip.']) +
    '<h3 class="h">Muốn ảnh nét nhất</h3><p class="mid">Đừng cắt từ video. Đặt hẹn giờ 10 giây trên iPhone, chọn 15 giây ở máy này, mỗi dáng chụp một lần.</p><h3 class="h">Buổi tối</h3><p class="mid">Đứng yên 2 đến 3 giây mỗi dáng, chọn chỗ có đèn rọi vào mặt. Thích làm đẹp bằng SNOW thì để về nhà chỉnh từ ảnh gốc.</p><h3 class="h">Đọc hình phác</h3><p class="mid">Nét vàng là tay, chấm đỏ là bàn tay, nét xanh là chân, vạch ở đầu là hướng nhìn.</p></div>';
}

/* ================= BẢN ĐỒ KHÔNG CẦN MẠNG ================= */
var cv = null, cx = null, V = null, lop = null, chon = null, duong = null, G = null, TT = {};
function wm(l) { return [(l[1] - M.lon) * 1e5, (l[0] - M.lat) * 1e5]; }
function dg(a, P) { var x = 0, y = 0; for (var i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; if (i) P.lineTo(x, y); else P.moveTo(x, y); } }
function dungLop() {
  if (lop) return; var gom = function (L, kin) { var P = new Path2D(); L.forEach(function (a) { dg(a, P); if (kin) P.closePath(); }); return P; };
  lop = { nuoc: gom(M.nuoc, 1), dao: gom(M.dao, 1), xanh: gom(M.xanh, 1), nha: gom(M.nha, 1), d: [0, 1, 2, 3].map(function (c) { return gom(M.duong.filter(function (x) { return x[0] === c; }).map(function (x) { return x[1]; })); }), ten: [] };
  var co = {}; M.duong.forEach(function (r) { if (!r[2]) return; var x = 0, y = 0, b = null; for (var i = 0; i < r[1].length; i += 2) { var nx = x + r[1][i], ny = y + r[1][i + 1]; if (i) { var l = Math.hypot(nx - x, ny - y); if (!b || l > b.l) b = { l: l, x: (x + nx) / 2, y: (y + ny) / 2, a: Math.atan2(-(ny - y) * 1.033, nx - x) }; } x = nx; y = ny; } b.t = r[2].replace(/^Đường /, ''); if (b.a > Math.PI / 2) b.a -= Math.PI; if (b.a < -Math.PI / 2) b.a += Math.PI; if (!co[b.t] || co[b.t].l < b.l) co[b.t] = b; });
  for (var k in co) lop.ten.push(co[k]); lop.ten.sort(function (a, b) { return b.l - a.l; });
  PATHS();
}
function PATHS() {           // mạng lối đi bộ để tự tìm đường
  G = { id: {}, p: [], e: [] }; var nut = function (x, y) { var k = x + ',' + y; if (G.id[k] === undefined) { G.id[k] = G.p.length; G.p.push([x, y]); G.e.push([]); } return G.id[k]; };
  M.duong.forEach(function (r) { var x = 0, y = 0, t = -1; for (var i = 0; i < r[1].length; i += 2) { x += r[1][i]; y += r[1][i + 1]; var n = nut(x, y); if (t >= 0 && t !== n) { var l = Math.hypot((G.p[n][0] - G.p[t][0]) * 1.0705, (G.p[n][1] - G.p[t][1]) * 1.1057); G.e[t].push([n, l]); G.e[n].push([t, l]); } t = n; } });
  var B = -1, nh = {}, dem = [], i; for (i = 0; i < G.p.length; i++) { if (nh[i] !== undefined) continue; var st = [i], c = 0; nh[i] = dem.length; while (st.length) { var u = st.pop(); c++; G.e[u].forEach(function (w) { if (nh[w[0]] === undefined) { nh[w[0]] = dem.length; st.push(w[0]); } }); } dem.push(c); }
  dem.forEach(function (c, i) { if (B < 0 || c > dem[B]) B = i; }); G.ok = function (i) { return nh[i] === B; };        // chỉ dùng mạng lớn nhất nối liền nhau
}
function ganNut(w) { var b = -1, bd = 1e9; for (var i = 0; i < G.p.length; i++) { var d = Math.hypot((G.p[i][0] - w[0]) * 1.0705, (G.p[i][1] - w[1]) * 1.1057); if (d < bd && G.ok(i)) { bd = d; b = i; } } return [b, bd]; }
function timDuong(a, b) {    // Dijkstra, vài nghìn nút nên chạy tức thì
  dungLop(); var A = ganNut(wm(a)), Z = ganNut(wm(b)), D = {}, T0 = {}, H = [[0, A[0]]], xg = {}; D[A[0]] = 0;
  while (H.length) { var m = 0; for (var i = 1; i < H.length; i++) if (H[i][0] < H[m][0]) m = i; var c = H.splice(m, 1)[0]; if (xg[c[1]]) continue; xg[c[1]] = 1; if (c[1] === Z[0]) break; G.e[c[1]].forEach(function (e) { var n = c[0] + e[1]; if (D[e[0]] === undefined || n < D[e[0]]) { D[e[0]] = n; T0[e[0]] = c[1]; H.push([n, e[0]]); } }); }
  if (D[Z[0]] === undefined) return null; var P = [wm(b)], u = Z[0]; while (u !== undefined) { P.unshift(G.p[u]); u = T0[u]; } P.unshift(wm(a)); return { p: P, m: D[Z[0]] + A[1] + Z[1] };
}
function trongPho(l) { var w = wm(l); return w[0] > -50 && w[0] < M.w + 50 && w[1] > -50 && w[1] < M.h + 50; }
function mapTab() { return '<div class="ban"><canvas id="cv" aria-label="Bản đồ phố cổ Hội An"></canvas><div class="ngay noi">' + T.days.map(function (x, i) { return '<button data-a="ngaymap:' + i + '" aria-pressed="' + (i === chonNgay) + '">' + esc(x.name) + '</button>'; }).join('') + '</div><div class="zo"><button data-a="zo:1.5" aria-label="Phóng to">+</button><button data-a="zo:0.67" aria-label="Thu nhỏ">−</button><button data-a="toi0" aria-label="Vị trí của tôi">' + ic('me') + '</button></div><p class="bq">© OpenStreetMap</p><div class="tmap" id="tmap"></div></div>'; }
function moMap() {
  dungLop(); cv = $('#cv'); cx = cv.getContext('2d'); var r = cv.parentNode.getBoundingClientRect(), dp = Math.min(3, devicePixelRatio || 1); cv.width = r.width * dp; cv.height = r.height * dp; V = V || {}; V.W = r.width; V.H = r.height; V.dp = dp;
  if (chon && chon.day !== T.days[chonNgay].id) chon = null; if (chon) veDuong(); else { duong = null; vua(T.days[chonNgay].stops.map(function (s) { return wm(s.ll); })); } theMap(); veMap(); chamMap(); if (S.gps) startGPS();
}
function vua(P) { var X = P.map(function (p) { return p[0]; }), Y = P.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, X), x1 = Math.max.apply(0, X), y0 = Math.min.apply(0, Y), y1 = Math.max.apply(0, Y); V.k = Math.min(6, Math.min((V.W - 150) / (x1 - x0 + 1), (V.H - 330) / ((y1 - y0 + 1) * 1.033))); V.x = (x0 + x1) / 2 + 24 / V.k; V.y = (y0 + y1) / 2 - 45 / V.k; }
function man(p) { return [(p[0] - V.x) * V.k + V.W / 2, V.H / 2 - (p[1] - V.y) * V.k * 1.033]; }
function veDuong() { var tu = pos && trongPho(pos) ? pos : truoc(chon).ll; duong = timDuong(tu, chon.ll); if (duong) { duong.tu = pos && trongPho(pos) ? null : truoc(chon); vua(duong.p); } }
function truoc(s) { var d = DAY[s.day], i = d.main.indexOf(s); if (i < 0) { for (var j = s.i; j >= 0; j--) if (d.stops[j].kind !== 'opt') return d.stops[j]; } return d.main[Math.max(0, i - 1)]; }
function veMap() {
  if (!cv || !document.contains(cv)) return; var x = cx, k = V.k, d = T.days[chonNgay], n = next(d); x.setTransform(V.dp, 0, 0, V.dp, 0, 0); x.fillStyle = '#1A1310'; x.fillRect(0, 0, V.W, V.H);
  x.save(); x.translate(V.W / 2, V.H / 2); x.scale(k, -k * 1.033); x.translate(-V.x, -V.y);
  x.fillStyle = '#1C3A46'; x.fill(lop.nuoc); x.fillStyle = '#1A1310'; x.fill(lop.dao); x.fillStyle = '#25382A'; x.fill(lop.xanh); x.fillStyle = k > 1.1 ? '#4A3423' : '#33261B'; x.fill(lop.nha); if (k > 2.2) { x.strokeStyle = '#6B4C31'; x.lineWidth = .7 / k; x.stroke(lop.nha); }
  x.lineJoin = x.lineCap = 'round'; [[0, 1.1, '#6E5A41'], [1, 2, '#7D674A'], [2, 3.2, '#8F774F'], [3, 4.6, '#A58A5A']].forEach(function (c) { x.strokeStyle = c[2]; x.lineWidth = Math.max(c[1] * .75, c[1] * k * .8) / k; x.stroke(lop.d[c[0]]); });
  x.restore();
  var veP = function (P) { x.beginPath(); P.forEach(function (p, i) { var q = man(p); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); };
  if (duong) { veP(duong.p); x.strokeStyle = 'rgba(0,0,0,.6)'; x.lineWidth = 10; x.stroke(); veP(duong.p); x.strokeStyle = '#FFC247'; x.lineWidth = 5.5; x.stroke(); }
  else { veP(R[d.id].line.map(wm)); x.strokeStyle = 'rgba(255,194,71,.75)'; x.lineWidth = 3.5; x.setLineDash([2, 8]); x.stroke(); x.setLineDash([]); }
  var o = []; d.stops.forEach(function (s) { var q = man(wm(s.ll)); o.push([q[0] - 18, q[1] - 40, q[0] + 18, q[1] + 6]); });
  var dung = function (b) { return o.some(function (c) { return b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]; }); };
  if (k > .75) { x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 12px "Be Vietnam Pro",sans-serif'; lop.ten.forEach(function (t) { var q = man([t.x, t.y]); if (q[0] < 0 || q[1] < 0 || q[0] > V.W || q[1] > V.H) return; var w = TT[t.t] || (TT[t.t] = x.measureText(t.t).width); if (t.l * k < w * .7) return; var a = Math.abs(Math.cos(t.a)) * w / 2 + 6, b = Math.abs(Math.sin(t.a)) * w / 2 + 8, r = [q[0] - a, q[1] - b, q[0] + a, q[1] + b]; if (dung(r)) return; o.push(r); x.save(); x.translate(q[0], q[1]); x.rotate(t.a); x.lineWidth = 3.5; x.strokeStyle = '#1A1310'; x.strokeText(t.t, 0, 0); x.fillStyle = '#E9D5B0'; x.fillText(t.t, 0, 0); x.restore(); }); }
  var ds = d.stops.slice().sort(function (a, b) { return (a === chon) - (b === chon) || (a === n) - (b === n) || b.ll[0] - a.ll[0]; }), so = 0, SO = {}; d.stops.forEach(function (s) { if (s.kind !== 'opt' && den0(s)) SO[s.id] = ++so; });
  ds.forEach(function (s) { ghim(x, man(wm(s.ll)), s, SO[s.id], s === chon || !chon && s === n); });
  if (k > 1.5 || chon) ds.slice().reverse().forEach(function (s) { if (k <= 1.5 && s !== chon) return; var q = man(wm(s.ll)); x.font = '600 13px "Be Vietnam Pro",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; var w = x.measureText(ten(s)).width / 2 + 8, r = [q[0] - w, q[1] + 7, q[0] + w, q[1] + 29]; if (s !== chon && dung(r)) return; o.push(r); x.fillStyle = 'rgba(20,14,10,.88)'; hop(x, r[0], r[1], w * 2, 22, 7); x.fill(); x.fillStyle = '#FFF4E0'; x.fillText(ten(s), q[0], q[1] + 18.5); });
  if (pos) { var u = man(wm(pos)); x.beginPath(); x.arc(u[0], u[1], 17, 0, 7); x.fillStyle = 'rgba(92,190,255,.25)'; x.fill(); x.beginPath(); x.arc(u[0], u[1], 8, 0, 7); x.fillStyle = '#5CBEFF'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#fff'; x.stroke(); }
}
function hop(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function ghim(x, q, s, so, to) {            // ghim hình đèn lồng, chân đèn chỉ đúng điểm
  var on = sang(s), z = to ? 1.3 : 1, opt = s.kind === 'opt'; x.save(); x.translate(q[0], q[1]); x.scale(z, z); if (opt && !to) x.globalAlpha = .85;
  if (on) { var g = x.createRadialGradient(0, -21, 3, 0, -21, 30); g.addColorStop(0, 'rgba(255,190,70,.75)'); g.addColorStop(1, 'rgba(255,190,70,0)'); x.fillStyle = g; x.fillRect(-30, -51, 60, 60); }
  x.strokeStyle = '#FFF4E0'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -9); x.lineTo(0, 0); x.stroke(); x.beginPath(); x.moveTo(-7, -34); x.lineTo(7, -34); x.lineTo(14, -22); x.lineTo(7, -9); x.lineTo(-7, -9); x.lineTo(-14, -22); x.closePath();
  x.fillStyle = on ? '#FFC247' : to ? '#D8402B' : opt ? '#5B4636' : '#8E2F22'; x.fill(); x.stroke(); x.fillStyle = on ? '#3A2108' : '#FFF4E0'; x.font = '600 13px "Be Vietnam Pro",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(so || (opt ? '+' : 'P'), 0, -21); x.restore();
}
function theMap() {
  var e = $('#tmap'); if (!e) return; var d = T.days[chonNgay], s = chon || next(d) || d.stops[0], b = '';
  if (chon && duong) b = (duong.tu ? 'Từ ' + ten(duong.tu) + ': ' : 'Từ chỗ bạn: ') + met(duong.m) + ', đi bộ ' + phut(duong.m); else b = (sang(s) ? 'Đã qua' : 'Tiếp theo') + (pos && dist(pos, s.ll) < 20000 ? ', cách bạn ' + met(dist(pos, s.ll)) : '');
  if (chon && s.xe && !(pos && trongPho(pos))) b = 'Chạy xe tới đây khoảng ' + T.tuNha + ' phút';
  e.innerHTML = '<img src="photos/' + PH[s.id].f + '" alt=""><div><b>' + esc(s.name) + '</b><small>' + esc(b) + '</small><p>' + (chon ? '' : '<button data-a="chonmap:' + s.id + '">Chỉ đường</button>') + (s.xe ? '<a ' + ext(gm(s)) + '>Google Maps</a>' : '<button data-a="' + (sang(s) ? 'stop:' : 'thap:') + s.id + '">' + (sang(s) ? 'Xem kỹ' : s.kind === 'sleep' ? 'Lấy xe, về' : 'Thắp đèn') + '</button>') + '</p></div>' + (chon ? '<button class="dong" data-a="bochon" aria-label="Bỏ chọn">' + ic('x') + '</button>' : '');
}
function phong(f, a, b) { a = a === undefined ? V.W / 2 : a; b = b === undefined ? V.H / 2 : b; var k = Math.max(.28, Math.min(14, V.k * f)), g = 1 / V.k - 1 / k; V.x += (a - V.W / 2) * g; V.y -= (b - V.H / 2) * g / 1.033; V.k = k; giuTrong(); }
function giuTrong() { V.x = Math.max(0, Math.min(M.w, V.x)); V.y = Math.max(0, Math.min(M.h, V.y)); }
function chamMap() {
  var P = {}, kc = 0, di0 = 0, cho = 0, ve = function () { if (!cho) cho = requestAnimationFrame(function () { cho = 0; veMap(); }); };
  cv.onpointerdown = function (e) { cv.setPointerCapture(e.pointerId); P[e.pointerId] = [e.offsetX, e.offsetY]; if (Object.keys(P).length === 1) di0 = 0; kc = 0; };
  cv.onpointermove = function (e) {
    var p = P[e.pointerId]; if (!p) return; var q = [e.offsetX, e.offsetY], I = Object.keys(P); di0 += Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]);
    V.x -= (q[0] - p[0]) / V.k / I.length; V.y += (q[1] - p[1]) / V.k / 1.033 / I.length; P[e.pointerId] = q;
    if (I.length > 1) { var a = P[I[0]], b = P[I[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (kc) phong(d / kc, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); kc = d; di0 = 99; } giuTrong(); ve();
  };
  cv.onpointercancel = function (e) { delete P[e.pointerId]; kc = 0; };
  cv.onpointerup = function (e) { delete P[e.pointerId]; kc = 0; if (di0 > 9) return; var b = null, bd = 34; T.days[chonNgay].stops.forEach(function (s) { var q = man(wm(s.ll)), d = Math.hypot(q[0] - e.offsetX, q[1] - 20 - e.offsetY); if (d < bd) { bd = d; b = s; } }); if (b) { chon = b; veDuong(); theMap(); veMap(); } };
  cv.onwheel = function (e) { e.preventDefault(); phong(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.offsetX, e.offsetY); ve(); };
}
addEventListener('resize', function () { if (tab === 'map') moMap(); else if (tab === 'di' && tam) cuon(tam, true); });

/* ================= ĐỒ ĐẠC, GHI NHỚ ================= */
function row(a, i, b, sm, c) { return '<button class="row" data-a="' + a + '"><span class="ic ' + (c || '') + '">' + ic(i) + '</span><span><b>' + b + '</b>' + (sm ? '<small>' + sm + '</small>' : '') + '</span><i>' + ic('chev') + '</i></button>'; }
function chk(at, on, t, d) { return '<label class="chk' + (on ? ' on' : '') + '"><input type="checkbox" ' + at + (on ? ' checked' : '') + '><span>' + esc(t) + (d ? '<small>' + esc(d) + '</small>' : '') + '</span></label>'; }
function doTab() {
  var h = '<div class="pad"><p class="big">Trước khi đi</p>' + T.bookings.map(function (b, i) { return chk('data-book="' + i + '"', S.book[i], b.t, b.d); }).join('');
  T.prep.forEach(function (g, i) { h += '<h3 class="h">' + esc(g.g) + '</h3>' + g.items.map(function (x, j) { return chk('data-prep="' + i + '.' + j + '"', S.prep[i + '.' + j], x); }).join(''); });
  h += '<h3 class="h">Đọc một lần</h3>' + T.docs.map(function (d, i) { return row('txt:' + i, d.icon, esc(d.t)); }).join('') + T.days.map(function (d, i) { return row('mua:' + i, 'rain', esc(d.name) + ' mưa to thì sao?'); }).join('');
  return h + '<h3 class="h">Khác</h3>' + row('nhacmo', 'note', 'Nhạc', 'Đổi bài, chọn bài trong máy') + row('poster', 'share', 'Ảnh kỷ niệm', 'Bản đồ những chiếc đèn bạn đã thắp') + row('cham', 'check', 'Chấm điểm app', 'Làm sau khi đi về') + row('about', 'list', 'Nguồn ảnh, bản đồ, nhạc') + '<p class="k nho">Phiên bản ' + esc(T.version) + '</p></div>';
}
function sosSheet() {
  var h = '<div class="pad">' + [['115', 'Bị thương, bị ốm'], ['112', 'Mắc kẹt, cần tìm cứu'], ['114', 'Cháy, cần cứu hộ'], ['113', 'Mất đồ, bị đe dọa']].map(function (x) { return '<a class="call" href="tel:' + x[0] + '"><b>' + x[0] + '</b><span>' + x[1] + '</span></a>'; }).join('') + '<button class="nut phu" data-a="sms">' + ic('msg') + 'Nhắn vị trí của tôi</button><h3 class="h">Bệnh viện</h3>', H = T.hospitals.slice(); if (pos) H.sort(function (a, b) { return dist(pos, a.ll) - dist(pos, b.ll); });
  return h + H.map(function (x) { return '<a class="row" ' + ext(gm(x)) + '><span class="ic">' + ic('nav') + '</span><span><b>' + esc(x.name) + '</b><small>' + (pos ? 'Cách ' + met(dist(pos, x.ll)) : 'Mở Google Maps') + '</small></span></a>'; }).join('') + '</div>';
}
function about() { var h = '<div class="pad"><p>Bản đồ và đường đi: © những người đóng góp <a ' + ext('https://www.openstreetmap.org/copyright') + '>OpenStreetMap</a>, giấy phép ODbL. Dự báo mưa: Open-Meteo.com. Phông chữ: Yeseva One, Be Vietnam Pro, giấy phép OFL. Bài "Đèn phố Hoài" được soạn riêng cho app này. Giá và giờ mở cửa có thể đã đổi, nhớ hỏi lại.</p><p>Ảnh đã được cắt và thu nhỏ.</p><ul class="txt">', co = {}; var AA = {}; Object.keys(AL).forEach(function (n) { AL[n].x.forEach(function (x, i) { AA[n + i] = { page: x.p, alt: x.t, by: x.by, licurl: x.ll, lic: x.lic }; }); }); [PH, AA].forEach(function (O) { Object.keys(O).forEach(function (k) { var p = O[k]; if (co[p.page]) return; co[p.page] = 1; h += '<li>' + esc(p.alt) + ': <a ' + ext(p.page) + '>' + esc(p.by) + '</a>, <a ' + ext(p.licurl) + '>' + esc(p.lic) + '</a></li>'; }); }); return h + '</ul></div>'; }
function chamBody() {
  var F = S.fb = S.fb || {};
  return '<div class="pad">' + T.chamDiem.map(function (q, i) { return '<p class="hoi">' + esc(q) + '</p><div class="seg">' + [['co', 'Có'], ['tam', 'Tạm'], ['khong', 'Không']].map(function (o) { return '<button data-a="fb:' + i + '.' + o[0] + '" aria-pressed="' + (F[i] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }).join('') + '<label class="f">Điều bực mình nhất<input type="text" id="fbt" value="' + esc(F.t || '') + '" autocomplete="off"></label><button class="nut" data-a="fbcopy">Sao chép kết quả</button><p class="k nho">Rồi dán vào cuộc trò chuyện với Claude.</p></div>';
}
function fbText() { var F = S.fb || {}, n = { co: 'Có', tam: 'Tạm', khong: 'Không' }; return 'Chấm điểm app ' + T.ten + ' ' + T.version + '\n' + T.chamDiem.map(function (q, i) { return '- ' + q + ' ' + (n[F[i]] || 'chưa trả lời'); }).join('\n') + '\n- Điều bực mình nhất: ' + (F.t || 'không ghi') + '\n- Thắp ' + T.days.map(function (d) { return demDen(d) + '/' + tongDen(d); }).join(' và ') + ' đèn, tự sáng ' + (S.auto || 0) + ' lần'; }

/* ---------- ảnh kỷ niệm: bản đồ đêm với những chiếc đèn đã thắp ---------- */
function posterSheet() { return '<div class="pad"><canvas id="pt" width="1080" height="1920" role="img" aria-label="Ảnh kỷ niệm chuyến đi Hội An"></canvas><button class="nut" data-a="luuanh">' + ic('share') + 'Lưu hoặc chia sẻ</button><p class="k nho">Khổ dọc 9:16, hợp làm ảnh bìa TikTok.</p></div>'; }
function vePoster() {
  var c = $('#pt'), x = c.getContext('2d'), P = [], X, Y; dungLop(); T.days.forEach(function (d) { d.stops.forEach(function (s) { P.push(wm(s.ll)); }); }); X = P.map(function (p) { return p[0]; }); Y = P.map(function (p) { return p[1]; });
  var k = 860 / (Math.max.apply(0, X) - Math.min.apply(0, X)), mx = (Math.max.apply(0, X) + Math.min.apply(0, X)) / 2, my = (Math.max.apply(0, Y) + Math.min.apply(0, Y)) / 2, q = function (p) { return [540 + (p[0] - mx) * k, 1010 - (p[1] - my) * k * 1.033]; };
  x.fillStyle = '#150F0C'; x.fillRect(0, 0, 1080, 1920); x.save(); x.translate(540, 1010); x.scale(k, -k * 1.033); x.translate(-mx, -my); x.fillStyle = '#1C3A46'; x.fill(lop.nuoc); x.fillStyle = '#150F0C'; x.fill(lop.dao); x.fillStyle = '#3B2A1D'; x.fill(lop.nha); x.lineCap = x.lineJoin = 'round'; lop.d.forEach(function (L, i) { x.strokeStyle = '#7A6343'; x.lineWidth = [.8, 1.4, 2, 2.6][i]; x.stroke(L); }); x.restore();
  T.days.forEach(function (d) { x.beginPath(); R[d.id].line.forEach(function (l, i) { var u = q(wm(l)); i ? x.lineTo(u[0], u[1]) : x.moveTo(u[0], u[1]); }); x.strokeStyle = 'rgba(255,194,71,.8)'; x.lineWidth = 7; x.stroke(); });
  var n = 0; T.days.forEach(function (d) { d.stops.forEach(function (s) { if (!den0(s)) return; var on = sang(s); if (on) n++; else if (s.kind === 'opt') return; x.save(); var u = q(wm(s.ll)); x.translate(u[0], u[1]); x.scale(2.1, 2.1); ghim(x, [0, 0], s, on ? ' ' : ' ', false); x.restore(); }); });
  var g = x.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, '#150F0C'); g.addColorStop(.75, 'rgba(21,15,12,.92)'); g.addColorStop(1, 'rgba(21,15,12,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 620); g = x.createLinearGradient(0, 1400, 0, 1920); g.addColorStop(0, 'rgba(21,15,12,0)'); g.addColorStop(.4, '#150F0C'); x.fillStyle = g; x.fillRect(0, 1400, 1080, 520);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#FFC247'; x.font = '190px "Yeseva One",serif'; x.fillText('Hội An', 540, 330); x.fillStyle = '#FFF4E0'; x.font = '400 46px "Be Vietnam Pro",sans-serif'; x.fillText('một mình, một tripod', 540, 420);
  x.font = '86px "Yeseva One",serif'; x.fillText(n + ' chiếc đèn đã thắp', 540, 1700); x.font = '400 40px "Be Vietnam Pro",sans-serif'; x.fillStyle = '#D9C6A5'; x.fillText(dm(dt(S.day1)) + ' và ' + dm(addD(dt(S.day1), 1)) + '/' + addD(dt(S.day1), 1).getFullYear(), 540, 1775); x.font = '400 24px "Be Vietnam Pro",sans-serif'; x.fillStyle = '#A8957A'; x.fillText('Bản đồ © OpenStreetMap', 540, 1870);
}

/* ================= GPS ================= */
var pos = null, watchId = null, wake = null;
function startGPS(hoi) {
  if (Q.sim) { pos = Q.sim.split(',').map(Number); onPos(); return; } if (!navigator.geolocation) { toast('Máy này không có định vị.'); return; }
  if (watchId !== null) { if (!hoi) return; navigator.geolocation.clearWatch(watchId); } if (hoi) toast('Đang tìm vị trí...');
  watchId = navigator.geolocation.watchPosition(function (p) { pos = [p.coords.latitude, p.coords.longitude]; if (!S.gps) { S.gps = 1; save(); } onPos(p.coords.accuracy); }, function (e) { if (e.code === 1) { S.gps = 0; save(); if (hoi) toast('Bạn chưa cho phép vị trí. Bật trong Cài đặt của điện thoại.'); } else if (hoi && !pos) toast('Chưa tìm được vị trí. Ra chỗ thoáng rồi thử lại.'); }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 });
}
var toiMap = false;
function onPos(acc) {
  var P = phase(); if (P.p === 'trip' && !(acc > 60)) { var n = next(T.days[P.i]); if (n && dist(pos, n.ll) < T.arriveM && $('#lop').hidden) { if (chonNgay !== P.i && tab === 'di') { chonNgay = P.i; tam = null; ve(); } thap(n.id, true); } }
  if (toiMap && tab === 'map') { toiMap = false; if (trongPho(pos)) { var w = wm(pos); V.x = w[0]; V.y = w[1]; V.k = Math.max(V.k, 2.5); if (chon) veDuong(); } else toast('Bạn đang ở ngoài phố cổ, cách ' + met(dist(pos, T.days[0].stops[0].ll)) + '.'); } veLai();
}
function giuSang(on) { if (!on) { if (wake) wake.release(); wake = null; return; } if (navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(function (w) { wake = w; w.addEventListener('release', function () { wake = null; }); }).catch(function () {}); }

/* ================= KHUNG ================= */
var stack = [], TABS = [['di', 'strip', 'Hành trình'], ['map', 'map', 'Bản đồ'], ['chup', 'cam', 'Chụp'], ['do', 'bag', 'Đồ đạc']];
function ve() {
  document.body.className = 't-' + tab; $('#nav').innerHTML = TABS.map(function (n) { return '<button data-a="tab:' + n[0] + '"' + (tab === n[0] ? ' class="on" aria-current="page"' : '') + '>' + ic(n[1]) + n[2] + '</button>'; }).join('');
  $('#main').innerHTML = ({ di: di, map: mapTab, chup: chupTab, do: doTab })[tab](); if (tab === 'di') sauVe(); if (tab === 'map') moMap(); if (tab === 'chup') { gan($('#main')); var lc = $('.loc'), lo = $('.loc [aria-pressed=true]'); lc.scrollLeft = lo.offsetLeft - lc.clientWidth / 2 + lo.offsetWidth / 2; } veNhac();
}
function sang2(t) { tab = t; ve(); scrollTo(0, 0); }
var toT; function toast(t) { var e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toT); toT = setTimeout(function () { e.hidden = true; }, 3800); }
function paint() { var e = $('#sheet'), c = stack[stack.length - 1]; if (N && N.h && (!c || c.t !== 'Nhắc dáng')) { nhipDung(); giuSang(false); } if (!c) { e.hidden = true; e.innerHTML = ''; document.body.style.overflow = ''; return; } e.hidden = false; document.body.style.overflow = 'hidden'; e.className = 'sheet' + (/id="(cuon|nlon)"/.test(c.html = c.f()) ? ' toi' : ''); e.innerHTML = '<div class="shead"><button data-a="close" aria-label="Quay lại">' + ic('back') + '</button><h2 id="stitle" tabindex="-1">' + esc(c.t) + '</h2></div><div class="page">' + c.html + '</div>'; e.scrollTop = c.top || 0; if (c.sau) c.sau(); else gan(e); }
function open(t, f, sau) { if (stack.length) stack[stack.length - 1].top = $('#sheet').scrollTop; stack.push({ t: t, f: f, sau: sau }); history.pushState({ s: stack.length }, ''); paint(); $('#stitle').focus({ preventScroll: true }); }
function dongHet() { var n = stack.length; if (n) { stack = []; paint(); history.go(-n); } }
addEventListener('popstate', function () { if (stack.length) { stack.pop(); paint(); veLai(); if (!stack.length && tab === 'chup' && S.kieu === 'thich') ve(); } });
var A = {
  tab: function (t) { if (t === 'map') chon = null; sang2(t); }, close: function () { history.back(); }, sos: function () { open('Gọi khẩn cấp', sosSheet); },
  vao: function () { S.vao = iso(today()); save(); $('#bia').hidden = true; if (phase().p === 'trip') startGPS(true); },
  ngay: function (i) { chonNgay = +i; tam = null; ve(); }, ngaymap: function (i) { chonNgay = +i; chon = null; V.k = 0; ve(); },
  toi: function (id) { cuon(id); }, tiep: function () { var d = T.days[chonNgay]; cuon((next(d) || d.stops[0]).id); }, keke: function () { dongLop(); if (tab !== 'di') { tam = null; sang2('di'); } var n = next(T.days[chonNgay]); if (n) cuon(n.id); },
  stop: function (id) { open(ten(STOP[id]), function () { return stopSheet(id); }); }, thap: function (id) { if (sang(STOP[id])) A.stop(id); else thap(id); }, tat: function (id) { delete S.checks[key(STOP[id])]; save(); history.back(); }, donglop: dongLop,
  chup: function (id) { dongLop(); curSam = null; open('Chụp ở ' + ten(STOP[id]), function () { return chupSheet(id); }); }, sam: function (v) { v = v.split('.'); curSam = +v[1]; var h = $('.thumbs'), x = h ? h.scrollLeft : 0; paint(); $('#sheet').scrollTop = 0; h = $('.thumbs'); if (h) h.scrollLeft = x; }, trend: function (id) { ngung(); open('Trend', function () { return trendSheet(id); }); }, quayroi: function (id) { if (S.tr[id]) delete S.tr[id]; else S.tr[id] = Date.now(); save(); history.back(); setTimeout(function () { if (tab === 'chup') ve(); }, 60); },
  xem: function (id) { dongLop(); open(ten(STOP[id]), function () { return nhinSheet(id); }); }, xemanh: function (v) { v = v.split('.'); xemMo(v[0], +v[1]); }, kieu: function (k) { S.kieu = k; save(); ve(); scrollTo(0, 0); },
  thich: function (v) { var p = v.split('.'), m = ma(p[0], +p[1]), b = $('[data-a="thich:' + v + '"]'); if (S.thich[m]) delete S.thich[m]; else { S.thich[m] = 1; keng(990, 0, .5, .12); } save(); b.setAttribute('aria-pressed', !!S.thich[m]); },
  chupanh: function (v) { var p = v.split('.'); stack[stack.length - 1].y = $('#cuon').scrollTop; curSam = +p[1]; open('Chụp ở ' + ten(STOP[p[0]]), function () { return chupSheet(p[0]); }); },
  nhip: function (k) { open('Nhắc dáng', function () { return nhipSheet(k); }); }, nhipanh: function (v) { var p = v.split('.'), q = AL[p[0]] ? v : loc(p[0])[+p[1]].join('.'); if (AL[p[0]] && $('#cuon')) q = loc(p[0])[+p[1]].join('.'); if ($('#cuon')) stack[stack.length - 1].y = $('#cuon').scrollTop; open('Nhắc dáng', function () { return nhipSheet(p[0], q); }); }, net: function () { S.net = ((S.net || 0) + 1) % 3; save(); $('#cuon').className = 'cuon n' + S.net; toast(['Ảnh gốc', 'Ảnh có nét phác', 'Chỉ hình phác'][S.net]); }, haimay: function () { open('Hai điện thoại', haiMay); },
  nhipgiu: function () { N.giu = !N.giu; nhipSua(); }, nhiptoi: function () { nhipDoi(1); }, nhiplui: function () { nhipDoi(-1); }, giay: function (g) { N.g = S.giay = +g; save(); nhipSua(); }, nhipchay: nhipChay, nhipdung: nhipDung,
  xemmap: function (id) { dongLop(); dongHet(); chon = STOP[id]; chonNgay = DAY[chon.day].i; sang2('map'); }, mapngay: function () { chon = null; sang2('map'); }, chonmap: function (id) { chon = STOP[id]; veDuong(); theMap(); veMap(); }, bochon: function () { chon = duong = null; vua(T.days[chonNgay].stops.map(function (s) { return wm(s.ll); })); theMap(); veMap(); }, zo: function (f) { phong(+f); veMap(); }, toi0: function () { toiMap = true; startGPS(true); },
  txt: function (i) { var d = T.docs[i]; open(d.t, function () { return '<div class="pad"><ul class="txt">' + d.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }); }, mua: function (i) { open('Nếu mưa to', function () { return '<div class="pad"><p class="mid">' + esc(T.days[i].planB) + '</p></div>'; }); }, about: function () { open('Nguồn', about); },
  nhac: function () { if (dangHat) { S.nhac = 0; ngung(); } else { S.nhac = 1; hat(); } save(); }, nhacmo: function () { open('Nhạc', nhacSheet); }, congnhac: function () { A.nhac(); paint(); }, bai: function (v) { S.bai = v === 'may' ? 'may' : 0; S.nhac = 1; save(); doiBai(); hat(); paint(); },
  yt: function (i) { ngung(); var b = T.nhac[i]; $('#ytbox').innerHTML = navigator.onLine ? '<iframe class="yt" src="https://www.youtube-nocookie.com/embed/' + b.y + '?autoplay=1&playsinline=1" title="' + esc(b.t) + '" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="row" ' + ext('https://www.youtube.com/watch?v=' + b.y) + '><span class="ic">' + ic('play') + '</span><span><b>Mở trong YouTube</b></span></a>' : '<p class="canh">' + ic('alert') + 'Đang mất mạng, chưa nghe được bài này.</p>'; $('#ytbox').scrollIntoView({ block: 'center' }); },
  poster: function () { dongLop(); open('Ảnh kỷ niệm', posterSheet, function () { (document.fonts ? Promise.all([document.fonts.load('190px "Yeseva One"', 'Hội An đ'), document.fonts.load('400 46px "Be Vietnam Pro"', 'một đ')]) : Promise.resolve()).then(vePoster, vePoster); }); },
  luuanh: function () { $('#pt').toBlob(function (b) { var f = new File([b], 'hoi-an-ky-niem.png', { type: 'image/png' }); luuTep(f, 'Đã lưu ảnh vào mục Tải về.'); }, 'image/png'); },
  sms: function () { if (!pos) { startGPS(true); toast('Đang tìm vị trí. Đợi vài giây rồi bấm lại.'); return; } location.href = 'sms:?&body=' + encodeURIComponent('Toi can giup. Toi dang o day: https://maps.google.com/?q=' + pos[0].toFixed(5) + ',' + pos[1].toFixed(5)); },
  cham: function () { dongLop(); open('Chấm điểm app', chamBody); }, fb: function (v) { v = v.split('.'); S.fb.t = $('#fbt').value.trim(); S.fb[v[0]] = v[1]; save(); var y = $('#sheet').scrollTop; paint(); $('#sheet').scrollTop = y; },
  fbcopy: function () { S.fb.t = $('#fbt').value.trim(); save(); var t = fbText(), ok = function () { toast('Đã sao chép. Dán vào cuộc trò chuyện với Claude nhé.'); }, cu = function () { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); var k2 = document.execCommand('copy'); a.remove(); toast(k2 ? 'Đã sao chép.' : 'Máy không cho sao chép. Chụp màn hình gửi cũng được.'); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, cu); else cu(); }
};
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-a]'); if (!t) return; var a = t.getAttribute('data-a'), i = a.indexOf(':'), n = i < 0 ? a : a.slice(0, i);
  if (n === 'vao' && S.nhac) hat(); A[n](i < 0 ? undefined : a.slice(i + 1));
});
document.addEventListener('change', function (e) {
  var t = e.target; if (t.id === 'chonbai' && t.files[0]) { var f = t.files[0]; moDb(function (db) { if (!db) return toast('Máy không cho lưu bài này.'); var x = db.transaction('f', 'readwrite'); x.objectStore('f').put(f, 'bai'); x.oncomplete = function () { S.tenBai = f.name.replace(/\.\w+$/, '').slice(0, 60); A.bai('may'); }; x.onerror = function () { toast('File lớn quá, chưa lưu được.'); }; }); return; }
  var m = t.hasAttribute('data-book') ? [S.book, 'data-book'] : t.hasAttribute('data-prep') ? [S.prep, 'data-prep'] : null; if (!m) return; var k2 = t.getAttribute(m[1]); if (t.checked) m[0][k2] = true; else delete m[0][k2]; t.closest('.chk').classList.toggle('on', t.checked); save();
});
var anTam = false; document.addEventListener('visibilitychange', function () { if (document.hidden) { anTam = dangHat; if (dangHat) ngung(); } else { if (anTam) hat(); getWx(); boThu(); veLai(); } });
setInterval(function () { if (tab === 'di') veTin(); getWx(); }, 60000);
boThu(); ve(); getWx(); setTimeout(catHet, 4000); if (S.nhac) sanNhac(); if (S.vao !== iso(today())) $('#bia').hidden = false; else if (phase().p === 'trip' && (S.gps || Q.sim)) startGPS();
if (Q.sim && S.vao === iso(today()) && phase().p !== 'trip') startGPS();
if ('serviceWorker' in navigator && location.protocol !== 'file:') { var had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', function () { if (had && !stack.length && !dangHat) location.reload(); }); navigator.serviceWorker.register('sw.js').catch(function () {}); }
})();
