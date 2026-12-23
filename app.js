(function () {
'use strict';
var T = window.TRIP, R = window.ROUTES, PH = window.PHOTOS || {}, PD = window.POSE_PHOTOS || {}, PO = window.POSE, IN_APP = /TravelApp/.test(navigator.userAgent), SP = window.SAMPLE_PHOTOS || {};
var FIRST = T.days[0].stops[0], LASTD = T.days[T.days.length - 1].stops, LAST = LASTD[LASTD.length - 1], LEAD = T.lead || 0, TAIL = T.tail || 0;   // LEAD: rời nhà trước ngày 1 mấy ngày · TAIL: về tới nhà sau ngày cuối mấy ngày
var $ = function (s) { return document.querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

/* ---------- biểu tượng ---------- */
var IC = {
  home: 'M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z', rain: 'M7 15a4 4 0 0 1 0-8 5 5 0 0 1 9.600-1A4.500 4.500 0 0 1 17 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3', route: 'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19h8a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h8',
  list: 'M10 6h11M10 12h11M10 18h11M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17', nav: 'M3 11l19-9-9 19-2-8-8-2z', check: 'M5 12l5 5L20 7', next: 'M5 12h14M13 6l6 6-6 6',
  bed: 'M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M7 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', moon: 'M20 14.5A8.5 8.5 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z',
  fuel: 'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 11h2a2 2 0 0 1 2 2v3.500a1.500 1.500 0 0 0 3 0V9l-3-3M7 7h4v4H7z', cam: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',
  map: 'M9 4L3 6.500V20l6-2.500L15 20l6-2.500V4l-6 2.500L9 4zM9 4v13.500M15 6.500V20', x: 'M6 6l12 12M18 6L6 18', back: 'M15 5l-7 7 7 7', chev: 'M9 6l6 6-6 6', alert: 'M12 4L2.500 20h19zM12 10v4M12 17v.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', play: 'M7 4v16l13-8z', food: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2 1-3 4-3 8h3', bag: 'M6 8h12l1 13H5zM9 8a3 3 0 0 1 6 0',
  tip: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.5.4.5 1.100.5 1.600h6c0-.5 0-1.200.5-1.600A6 6 0 0 0 12 3z', cal: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4', pin: 'M12 21s7-6.500 7-12A7 7 0 0 0 5 9c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', msg: 'M4 5h16v12H9l-5 4z', hill: 'M2 19l6-10 4 6 3-4 7 8z', moto: 'M5.500 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18.500 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 15h5l3-6h-4M16 9l2.500 6M14 6h2l1 3M5.500 12L9 10h4'
};
function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; }

/* ---------- lưu trên máy ---------- */
var KEY = T.ma + '-v1';
var S = { view: 'home', day: 'd1', checks: {}, book: {}, prep: {}, my: {}, day1: '', skip: {}, at: null, gps: 0, pm: 'doi', tr: {}, sh: 0 };
try { var saved = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in saved) S[k] = saved[k]; } catch (e) {}
if (['home', 'days', 'prep'].indexOf(S.view) < 0) S.view = 'home';
S.view = 'home';
if (!S.day1 && T.coDinh) S.day1 = T.firstDate;
var DEMO = null, REAL = null;                       // xem thử: dùng bản nháp, không đụng dữ liệu thật
function save() { if (DEMO) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- thời gian ---------- */
var Q = {}; location.search.replace(/[?&]([^=&]+)=([^&]*)/g, function (_, a, b) { Q[a] = decodeURIComponent(b); });   // thử: ?d=2027-03-06&t=12:40&sim=23.1,105.2
function nowMin() { if (DEMO) return DEMO.t; if (Q.t) return toMin(Q.t); var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
function toMin(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
function hm(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; var mm = m % 60; return Math.floor(m / 60) + 'h' + (mm ? (mm < 10 ? '0' : '') + mm : ''); }
function r5(m) { return Math.max(5, Math.round(m / 5) * 5); }
function dur(m) { m = r5(m); if (m < 60) return m + ' phút'; return Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : ''); }
function km(m) { return m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m < 9950 ? (m / 1000).toFixed(1).replace('.', ',').replace(',0', '') : Math.round(m / 1000)) + ' km'; }
function dt(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
function today() { if (Q.d) return dt(Q.d); var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function addD(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function diffD(a, b) { return Math.round((Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5); }
function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
var WD = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
function dm(d) { return d.getDate() + '/' + (d.getMonth() + 1); }
function ten(i) { return T.days[i].name || 'Ngày ' + (i + 1); }
function roi(d) { return hm(toMin(d.start) - T.tuNha); }          // giờ rời nhà
function wdOf(i) { return S.day1 ? WD[addD(dt(S.day1), i).getDay()] : T.days[i].wd; }

/* ---------- hình học ---------- */
var COS = Math.cos(FIRST.ll[0] * Math.PI / 180), MY = 110574, MX = 111320 * COS;
function xy(l) { return [l[1] * MX, l[0] * MY]; }
function dist(a, b) { var A = xy(a), B = xy(b); return Math.hypot(A[0] - B[0], A[1] - B[1]); }
function bearing(a, b) {
  var f1 = a[0] * Math.PI / 180, f2 = b[0] * Math.PI / 180, dl = (b[1] - a[1]) * Math.PI / 180;
  return (Math.atan2(Math.sin(dl) * Math.cos(f2), Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl)) * 180 / Math.PI + 360) % 360;
}
function dirName(b) { return ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'][Math.round(b / 45) % 8]; }
// chiếu lên tuyến. Có đoạn đi và về trùng đường: chỉ xét từ minCum trở đi, lấy lần gặp đầu tiên.
function project(D, l, minCum) {
  var p = xy(l), all = [], best = 1e12; minCum = minCum || 0;
  for (var i = 0; i < D.xy.length - 1; i++) {
    if (D.cum[i + 1] < minCum) continue;
    var a = D.xy[i], b = D.xy[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
    var t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
    var d = Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy), c = D.cum[i] + t * Math.sqrt(L);
    if (c < minCum) continue;
    all.push([d, c]); if (d < best) best = d;
  }
  for (i = 0; i < all.length; i++) if (all[i][0] <= best + 30) {           // trong lần đi ngang đầu tiên, lấy chỗ gần nhất
    var m = all[i]; while (i + 1 < all.length && all[i + 1][0] <= best + 30) { i++; if (all[i][0] < m[0]) m = all[i]; }
    return { d: m[0], cum: m[1] };
  }
  return { d: 1e12, cum: minCum };
}
var DAYS = {}, STOP = {};
T.days.forEach(function (day, di) {
  var line = R[day.id].line, D = { day: day, i: di, line: line, xy: line.map(xy), cum: [0] };
  for (var i = 1; i < D.xy.length; i++) D.cum.push(D.cum[i - 1] + Math.hypot(D.xy[i][0] - D.xy[i - 1][0], D.xy[i][1] - D.xy[i - 1][1]));
  D.total = D.cum[D.cum.length - 1];
  var prev = 0, t = toMin(day.start);
  day.stops.forEach(function (s) {
    var p = s.kind === 'sleep' ? { d: 0, cum: D.total } : project(D, s.ll, prev); s.cum = p.cum; s.off = p.d; s.day = day.id; STOP[s.id] = s;
    if (s.kind === 'opt') return;
    t += (s.cum - prev) / 1000 / T.speedKmh * 60; s.plan = t; t += s.stay; prev = s.cum;
  });
  D.end = t; DAYS[day.id] = D;
  D.main = day.stops.filter(function (s) { return s.kind !== 'opt'; }); D.opt = day.stops.filter(function (s) { return s.kind === 'opt'; });
  D.fuel = T.fuel.map(function (f) { var p = project(D, [f[0], f[1]]); return { ll: [f[0], f[1]], name: f[2], cum: p.cum, off: p.d }; }).filter(function (f) { return f.off < 250; }).sort(function (a, b) { return a.cum - b.cum; });
});

/* ---------- đang ở giai đoạn nào ---------- */
function phase() {
  if (DEMO) return { p: 'trip', i: DEMO.i };
  if (!S.day1) return { p: 'ask' };
  var n = diffD(today(), dt(S.day1));
  if (n < -LEAD) return { p: 'before', left: -LEAD - n };
  if (n < 0) return { p: 'leave' };
  if (n < T.days.length) return { p: 'trip', i: n };
  return { p: 'after' };
}
function key(s) { return s.day + ':' + s.id; }
function done(s) { return !!S.checks[key(s)]; }
function nextStop(D) { return D.main.filter(function (s) { return !done(s) && !S.skip[key(s)]; })[0] || null; }
function lastCum(D) { return D.main.reduce(function (m, s) { return done(s) || S.skip[key(s)] ? Math.max(m, s.cum) : m; }, 0); }

/* ---------- liên kết ---------- */
function gmDir(l, walk) { return 'https://www.google.com/maps/dir/?api=1&destination=' + (typeof l === 'string' ? encodeURIComponent(l) : l[0] + ',' + l[1]) + (walk ? '&travelmode=walking' : ''); }
function gmQ(q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }
function ext(href) { return 'target="_blank" rel="noopener" href="' + esc(href) + '"'; }
var NIGHT = {}; T.stays.forEach(function (n, i) { NIGHT[n.stop] = i; });
function dest(s) { var n = NIGHT[s.id], m = n === undefined ? null : S.my[n]; return gmDir(m && m.name ? m.name + ', ' + T.stays[n].night + ', ' + T.ten : s.gq || s.ll, !s.xe); }
function photo(id, cls) { var p = PH[id], st = STOP[id]; if (!p && st && (st.xe || st.kind === 'sleep')) p = PH[DAYS[st.day].day.anh]; return p ? '<img class="photo" src="photos/' + p.f + '" alt="' + esc(p.alt) + '">' : '<div class="photo nophoto">' + ic(kindIcon(STOP[id])) + '</div>'; }
function kindIcon(s) { return !s ? 'hill' : s.kind === 'sleep' || s.xe ? 'moto' : /Ăn |chợ/i.test(s.name) ? 'food' : /xăng/.test(s.name) ? 'fuel' : s === FIRST ? 'moto' : 'hill'; }
function strip(c, i, t) { return '<div class="strip ' + c + '">' + ic(i) + '<div>' + t + '</div></div>'; }
function row(a, i, b, small, cls) { return '<button class="row" data-a="' + a + '"><span class="ic ' + (cls || '') + '">' + ic(i) + '</span><span><b>' + b + '</b>' + (small ? '<small>' + small + '</small>' : '') + '</span><i class="chev">' + ic('chev') + '</i></button>'; }
function linkRow(h, i, b, small) { return '<a class="row" ' + ext(h) + '><span class="ic">' + ic(i) + '</span><span><b>' + b + '</b>' + (small ? '<small>' + small + '</small>' : '') + '</span><i class="chev">' + ic('chev') + '</i></a>'; }

/* ================= TẠO DÁNG và TREND ================= */
function pic(file, comp, h, mini) { return '<span class="pose" style="aspect-ratio:375/' + (h || 469) + '"><img src="photos/' + file + '" alt="" ' + (mini ? 'loading="lazy"' : '') + '>' + PO.svg(comp, h, mini) + '</span>'; }
function posePic(id, m, mini) { var p = PO.P[id]; return pic('d-' + id + '.webp', p.m[m], p.h, mini); }
function vurl(v) { return 'https://www.tiktok.com/@' + v; }
var PLAY = '<i class="play">' + ic('play') + '</i>';
function still(file, h, badge) { return '<span class="pose" style="aspect-ratio:375/' + (h || 469) + '"><img src="photos/' + file + '" alt="" loading="lazy">' + (badge ? PLAY : '') + '</span>'; }
function sceneOf(id) { return PO.P[id] ? 'd-' + id + '.webp' : PH[id] ? PH[id].f : PH[T.hero].f; }
// video thật của TikTok, phát ngay trong app. Mất mạng (hoặc bản APK không có quyền mạng) thì hiện ảnh nơi đó và nút mở TikTok.
function video(v, scene) {
  if (IN_APP || !navigator.onLine) return '<a class="novid" ' + ext(vurl(v)) + '>' + still(scene, 469, 1) + '<b>' + (IN_APP ? 'Bấm để xem trong TikTok' : 'Cần có mạng để xem video') + '</b></a>';
  return '<div class="vid">' + still(scene, 469) + '<b>Đang mở video…</b><iframe src="https://www.tiktok.com/embed/v2/' + v.split('/').pop() + '" title="Video mẫu trên TikTok" allow="fullscreen; encrypted-media" allowfullscreen></iframe></div>';
}
function trendPic(t, mini) { var f = t.h ? 'h-' + t.h + '.webp' : t.pose ? 'd-' + t.pose + '.webp' : PH[t.img] ? PH[t.img].f : PH[T.hero].f; return mini ? still(f, 469, 1) : video(t.vid, f); }
function trendsAt(id) { return PO.T.filter(function (t) { return t.at.indexOf(id) >= 0; }); }
function trend(id) { return PO.T.filter(function (t) { return t.id === id; })[0]; }
function place(id) { var s = STOP[id]; return s === FIRST ? 'Lúc xuất phát' : s.short || s.name.replace(/^(Ngủ ở|Ăn trưa ở) (.)/, function (_, a, c) { return c.toUpperCase(); }); }
function steps(a) { return '<ol class="steps">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'; }
function seg(items, cur, act) { return '<div class="seg">' + items.map(function (m) { var on = String(m[0]) === String(cur); return '<button data-a="' + act + ':' + m[0] + '" aria-pressed="' + on + '" class="' + (on ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>'; }
function card(a, p, b, small, em, cls) { return '<button class="pcard ' + (cls || '') + '" data-a="' + a + '">' + p + '<span class="x"><b>' + esc(b) + '</b>' + (small ? '<small>' + esc(small) + '</small>' : '') + (em ? '<em>' + esc(em) + '</em>' : '') + '</span><i class="chev">' + ic('chev') + '</i></button>'; }
function samPic(id) { var a = PO.S[id], m = a.filter(function (x) { return x.img; })[0]; return m ? still('h-' + m.img + '.webp', 469) : still(sceneOf(id), 469, 1); }
var KIEU = [['minh', 'Một mình'], ['doi', 'Hai người'], ['nhom', 'Nhóm'], ['canh', 'Cảnh']];
function kinds(id) { var t = KIEU.filter(function (k) { return PO.S[id].some(function (x) { return x.k === k[0]; }); }).map(function (k) { return k[1].toLowerCase(); }).join(', '); return t.charAt(0).toUpperCase() + t.slice(1); }
function poseCard(id) { return PO.S[id] ? card('pose:' + id, samPic(id), 'Ảnh mẫu để chụp theo', kinds(id)) : ''; }
// dải ảnh nhỏ để chọn mẫu
function thumbs(id, cur) { return '<div class="thumbs">' + PO.S[id].map(function (x, i) { var on = i === cur; return '<button data-a="sam:' + i + '" aria-pressed="' + on + '" class="' + (on ? 'on' : '') + '">' + (x.img ? still('h-' + x.img + '.webp', 375) : still(sceneOf(id), 375, 1)) + '<span>' + esc(x.t) + '</span></button>'; }).join('') + '</div>'; }
// kho ảnh, lọc theo kiểu
function album() {
  var k = S.kd || 'minh', h = '<div class="chips">' + KIEU.map(function (x) { return '<button data-a="kd:' + x[0] + '" aria-pressed="' + (x[0] === k) + '" class="' + (x[0] === k ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div><div class="grid">', A = ['', ''];
  T.days.forEach(function (d) { d.stops.forEach(function (s) { (PO.S[s.id] || []).forEach(function (x, i) { if (x.k === k) A[x.img ? 0 : 1] += '<button data-a="samp:' + s.id + '.' + i + '">' + (x.img ? still('h-' + x.img + '.webp', 469) : still(sceneOf(s.id), 469, 1)) + '<b>' + esc(x.t) + '</b><small>' + (/không ghi rõ|chỉ ghi/.test(x.n) ? 'Gợi ý cho ' : '') + esc(place(s.id)) + '</small></button>'; }); }); });
  return h + A.join('') + '</div>';
}
function trendRow(t) { var d = S.tr[t.id]; return card('trend:' + t.id, trendPic(t, 1), t.t, d ? 'Đã quay' : t.at.length ? t.at.slice(0, 2).map(place).join(', ') : 'Hỏi homestay đường tới', !d && (t.v || t.vt) ? t.vt || t.v + ' lượt xem' : '', d ? 'fin' : ''); }
function trendsHere(id) { var a = trendsAt(id); return a.length ? '<h3 class="h">Trend quay ở đây</h3>' + a.map(trendRow).join('') : ''; }
var curPose = '', curSam = 0;
function poseBody() {
  var a = PO.S[curPose], x = a[curSam] || a[0], src = x.img ? SP[x.img] : null;
  return (x.img ? '<span class="pose" style="aspect-ratio:375/' + x.h + '"><img src="photos/h-' + x.img + '.webp" alt="' + esc(src.alt) + '"></span>' : video(x.vid, sceneOf(curPose))) +
    '<div class="pad" style="padding-top:12px">' + (a.length > 1 ? thumbs(curPose, curSam) : '') + '<h3 class="h" style="margin-top:16px">' + (x.k === 'canh' ? 'Cách chụp cảnh này' : 'Làm theo ' + (x.img ? 'ảnh' : 'video') + ' này') + '</h3>' + steps(x.s) +
    (STOP[curPose].edge ? strip('gray', 'alert', 'Đứng trong lan can, đừng nhoài người ra ngoài.') : '') + (x.n ? '<p class="k" style="font-size:16px;margin-top:14px">' + esc(x.n) + '</p>' : '') +
    (x.vid ? '<a class="done" ' + ext(vurl(x.vid)) + '>' + ic('play') + 'Mở trong TikTok</a>' : '') +
    (PO.P[curPose] ? '<div style="margin-top:12px">' + row('sodo:' + curPose, 'list', 'Cách xếp chỗ cho ' + T.nguoi + ' người', 'Hình vẽ minh họa') + '</div>' : '') + trendsHere(curPose) +
    (src ? '<p class="credit" style="margin:18px 0 0">Ảnh: ' + esc(src.by) + ', Pexels</p>' : '') + '</div>';
}
function openPose(id, n) { curSam = n; open(place(id), function () { curPose = id; return '<div id="pbox">' + poseBody() + '</div>'; }); showThumb(); }
function showThumb() { var b = document.querySelector('.thumbs .on'); if (b) b.parentNode.scrollLeft = b.offsetLeft - 60; }
function sodoSheet(id) { var c = PO.P[id].m.doan; return posePic(id, 'doan') + '<div class="pad" style="padding-top:12px">' + steps(c.s) + strip('gray', 'tip', 'Hình vẽ để dễ xếp chỗ, chưa có ai chụp thử. Tới nơi cứ chỉnh lại cho đẹp.') + '</div>'; }
function trendSheet(id) {
  var t = trend(id);
  return trendPic(t) + '<div class="pad" style="padding-top:14px"><p class="big">' + esc(t.t) + '</p><p class="k">' + esc(t.w) + (t.v || t.vt ? '. Video mẫu có ' + (t.vt || t.v + ' lượt xem') : '') + '.' + (t.far ? ' Video này quay ở nơi khác, không phải ' + T.ten + '.' : '') + '</p>' + steps(t.s) + (t.n ? strip('gray', 'alert', esc(t.n)) : '') +
    '<a class="go" ' + ext(vurl(t.vid)) + '>' + ic('play') + 'Mở trong TikTok</a><button class="done" data-a="shot:' + id + '">' + ic('check') + (S.tr[id] ? 'Bỏ đánh dấu đã quay' : 'Đã quay xong') + '</button>' + '</div>';
}
function shootBody() {
  var h = '<div class="pad">' + seg([[0, 'Theo nơi'], [2, 'Theo kiểu'], [1, 'Trend']], S.sh, 'sh');
  if (!+S.sh) T.days.forEach(function (d, i) { var a = d.stops.filter(function (s) { return PO.S[s.id]; }); if (a.length) h += '<h3 class="h">' + ten(i) + '</h3>' + a.map(function (s) { return card('pose:' + s.id, samPic(s.id), place(s.id), kinds(s.id), PO.S[s.id].length + ' mẫu'); }).join(''); });
  else if (+S.sh === 2) h += album();
  else h += '<h3 class="h">Quay ở ' + T.ten + '</h3>' + PO.T.filter(function (t) { return !t.far; }).map(trendRow).join('') + (PO.T.some(function (t) { return t.far; }) ? '<h3 class="h">Video quay nơi khác</h3>' : '') + PO.T.filter(function (t) { return t.far; }).map(trendRow).join('') + '<p class="k" style="font-size:15px;margin-top:16px">Lượt xem của một video trên TikTok, xem ngày ' + T.trendDate + '. Trend đổi nhanh, gần ngày đi nhớ xem lại.</p>';
  return h + '</div>';
}

/* ================= HÔM NAY ================= */
function home() {
  var P = phase(); $('#title').textContent = P.p === 'trip' ? ten(P.i) : T.ten;
  return ({ ask: homeAsk, before: homeBefore, leave: homeLeave, trip: homeTrip, after: homeAfter })[P.p](P);
}
function homeAsk() {
  var f = [], d = dt(T.firstDate); for (var i = 0; i < 4; i++) f.push(addD(d, i * 7)); f = f.filter(function (x) { return x > today(); });
  return photo(T.hero) + '<div class="pad center"><p class="big">Bạn đi ngày nào?</p><p class="k">Chọn ngày cả đoàn rời ' + T.que + '</p><div class="pick">' +
    f.map(function (x) { var th = addD(x, -LEAD); return '<button data-date="' + iso(x) + '">' + dm(th) + '<small>về ' + dm(addD(x, T.days.length - 1 + TAIL)) + '</small></button>'; }).join('') + '</div>' +
    '<button class="quiet" data-a="date">Ngày khác</button><button class="quiet" data-a="demoOn" style="margin-top:0">Xem thử lúc đang đi</button></div>';
}
function todos() {
  var a = T.bookings.map(function (b, i) { return { id: 'b' + i, t: b.t, d: b.d, night: b.night, on: !!S.book[i], set: function (v) { S.book[i] = v; } }; });
  var P = phase();
  if (P.p === 'before' && P.left <= 7 || P.p === 'leave') T.prep.forEach(function (g, gi) {
    if (g.late) return; var ks = g.items.map(function (_, ii) { return gi + '.' + ii; });
    a.push({ id: 'p' + gi, t: 'Chuẩn bị: ' + g.g, d: ks.filter(function (x) { return S.prep[x]; }).length + ' trong ' + ks.length + ' món đã xong', prep: gi, on: ks.every(function (x) { return S.prep[x]; }), set: function (v) { ks.forEach(function (x) { S.prep[x] = v; }); } });
  });
  return a;
}
var later = {};
function curTodo() { var a = todos().filter(function (x) { return !x.on; }); return a.filter(function (x) { return !later[x.id]; })[0] || (later = {}, a[0]) || null; }
function todoCard() {
  var a = todos(), n = a.filter(function (x) { return x.on; }).length, t = curTodo(), h = '';
  if (!t) return strip('ok', 'check', 'Đã chuẩn bị xong hết. Chỉ còn đợi ngày đi.');
  h += '<p class="k" style="margin-top:26px">Việc cần làm bây giờ</p><p class="big" style="font-size:26px">' + esc(t.t) + '</p><p class="mid" style="font-size:18px">' + esc(t.d) + '</p>';
  if (t.prep !== undefined) h += '<button class="go" data-a="prep:' + t.prep + '">' + ic('list') + 'Mở danh sách</button>';
  else {
    if (t.night !== undefined) h += '<button class="go" data-a="stay:' + t.night + '">' + ic('bed') + 'Chọn chỗ ngủ</button>';
    h += '<button class="' + (t.night !== undefined ? 'done' : 'go') + '" data-a="todo:' + t.id + '">' + ic('check') + 'Đã xong việc này</button>';
  }
  if (a.length - n > 1) h += '<button class="quiet" data-a="later:' + t.id + '">Để sau, xem việc khác</button>';
  return h + '<p class="k" style="margin-top:14px">Đã xong ' + n + ' trong ' + a.length + ' việc</p><div class="bar"><i style="width:' + Math.round(n / a.length * 100) + '%"></i></div>';
}
function homeBefore(P) {
  return photo(T.hero) + '<div class="pad center"><p class="k">Còn</p><p class="count">' + P.left + '</p><p class="mid"><b>ngày nữa đi ' + esc(T.ten) + '</b></p><p class="k">' + WD[addD(dt(S.day1), -LEAD).getDay()] + ', ' + dm(addD(dt(S.day1), -LEAD)) + ', rời nhà lúc ' + roi(T.days[0]) + '</p>' + wxTrip() + todoCard() +
    '<div style="margin-top:20px">' + row('shoot', 'cam', 'Ảnh mẫu chụp ở ' + T.ten, 'Xem trước cho háo hức') + '</div><button class="quiet" data-a="demoOn">Xem thử lúc đang đi</button></div>';
}
function homeLeave() {
  return photo(T.hero) + '<div class="pad center"><p class="big">Hôm nay lên đường!</p><p class="mid" style="font-size:18px">' + esc(T.leaveText) + '</p>' + todoCard() + '</div>';
}
function homeAfter() { return photo(T.hero) + '<div class="pad center"><p class="big">Chuyến đi đã xong</p><p class="mid">App này có giúp được bạn không?</p><button class="go" data-a="cham">' + ic('check') + 'Chấm điểm app</button><button class="quiet" data-a="date">Đổi ngày đi</button></div>'; }

function where(D) {              // vị trí hiện tại trên tuyến
  var lc = lastCum(D), pr = pos ? project(D, pos, Math.max(0, lc - 1500)) : null, on = pr && pr.d < T.offRouteM;
  return { cum: on ? Math.max(pr.cum, 0) : lc, on: !!on, off: pr ? pr.d : null };
}
function homeTrip(P) {
  var D = DAYS[T.days[P.i].id], now = nowMin();
  if (S.at && S.at.day === D.day.id && STOP[S.at.id]) return homeAt(D, STOP[S.at.id], now);
  var nx = nextStop(D); if (!nx) return homeNight(D);
  var w = where(D), straight = pos ? dist(pos, nx.ll) : null, along = Math.max(0, nx.cum - w.cum);
  var near = straight !== null && straight < 1000, far = pos && w.off > 30000;
  var began = D.main.some(function (s) { return done(s) || S.skip[key(s)]; }), xe = !!nx.xe;
  var d = xe ? (straight || 0) : w.on ? Math.max(along, straight) : (pos && !far ? straight : along);
  var toi = xe ? (straight === null ? T.tuNha : Math.min(T.tuNha * 2, straight * 1.3 / 1000 / T.speedXe * 60)) : d / 1000 / T.speedKmh * 60;
  var remStay = D.main.reduce(function (a, s) { return a + (!done(s) && !S.skip[key(s)] ? s.stay : 0); }, 0);
  var eta = Math.max(now + toi, xe ? toMin(D.day.start) : 0) + (D.total - nx.cum) / 1000 / T.speedKmh * 60 + remStay, late = eta - toMin(D.day.arriveBy);
  var h = photo(nx.id) + '<div class="pad"><p class="k">Đi tiếp tới</p><p class="big">' + esc(nx.name) + '</p>';
  if (w.on && w.cum > nx.cum + 2000 && straight > 1500) h += '<p class="mid">Cách ' + km(straight) + ' phía sau</p>';
  else if (near) {
    var b = bearing(pos, nx.ll);
    h += '<p class="mid">' + (!xe && heading !== null ? '<svg class="arrow" id="arw" data-b="' + b.toFixed(0) + '" viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(' + (b - heading).toFixed(0) + 'deg)"><path d="M12 2l7 19-7-5-7 5z"/></svg> ' : '') + 'Còn ' + km(straight) + ', về hướng ' + dirName(b) + '</p>';
  } else if (xe && straight === null) h += '<p class="mid">Chạy xe khoảng ' + dur(T.tuNha) + ' từ nhà</p>';
  else if (d < 60) h += '<p class="mid">Ngay gần đây</p>';
  else h += '<p class="mid">' + (xe ? 'Chạy xe ' : 'Đi bộ ') + km(d) + ', khoảng ' + dur(toi) + '</p>';
  var passed = w.on && w.cum > nx.cum + 2000 && straight > 1500;      // đi ngang qua mà quên mở app
  if (passed) h += strip('gray', 'pin', 'Hình như bạn đã đi qua chỗ này rồi.') + '<button class="go" data-a="skip:' + nx.id + '">' + ic('next') + 'Đúng, xem điểm sau</button><a class="done" ' + ext(dest(nx)) + '>' + ic('nav') + 'Quay lại đó</a>';
  else h += '<a class="go" ' + ext(dest(nx)) + '>' + ic('nav') + 'Chỉ đường</a><button class="done" data-a="arrive:' + nx.id + '">' + ic('check') + 'Đã tới nơi</button>';
  // chỉ hiện MỘT thông báo, cái quan trọng nhất
  var L = D.day.latestLeave, mv = L && STOP[L.stop];
  if (passed) ;
  else if (began && pos && !w.on && !far && w.off > T.offRouteM && !near) h += strip('bad', 'alert', 'Bạn đang đi lệch đường. Dừng lại, bấm Chỉ đường để quay lại.');
  else if (L && w.cum < mv.cum + 3000 && now >= toMin(L.at) - 60) h += strip('bad', 'clock', esc(now >= toMin(L.at) ? L.text : L.soon));
  else if (!began && now < toMin(D.day.start) - T.tuNha) h += strip('ok', 'clock', 'Rời nhà lúc ' + roi(D.day) + ' là vừa.');
  else if (late > 30) h += strip('bad', 'clock', 'Đang trễ. Bỏ bớt một điểm để về nhà đúng giờ.');
  else if (nx.road && nx.warn) h += strip('gray', 'alert', esc(nx.warn));
  else if (late > 0) h += strip('gray', 'clock', 'Hơi trễ một chút. Dừng ngắn lại nhé.');
  else h += strip('ok', 'check', 'Đang kịp giờ');
  h += wxLine() + '<div style="margin-top:12px">';
  if (!began) { var pg = T.prep.filter(function (g, i) { return g.items.some(function (_, j) { return !S.prep[i + '.' + j]; }); })[0]; if (pg) h += row('prep:' + T.prep.indexOf(pg), pg.icon, 'Kiểm tra: ' + pg.g, 'Trước khi ra khỏi nhà'); }
  if (!pos && !Q.sim) h += row('gps', 'pin', 'Bật vị trí', 'Để app tự biết bạn đã tới đâu');
  if (PO.S[nx.id]) h += row('pose:' + nx.id, 'cam', 'Xem ảnh mẫu để chụp theo');
  else if (nx.spot || nx.tip) h += row('stop:' + nx.id, 'cam', nx.kind === 'must' ? 'Xem trước chỗ chụp' : 'Xem thêm');
  var nf = D.fuel.filter(function (f) { return f.cum > w.cum + 300; })[0];
  if (nf) h += linkRow(gmDir(nf.ll), 'fuel', 'Cây xăng phía trước', 'Còn ' + km(nf.cum - w.cum));
  return h + '</div>' + (passed ? '' : '<button class="quiet" data-a="skip:' + nx.id + '">Bỏ qua điểm này</button>') + '</div>';
}
function homeAt(D, s, now) {
  var left = S.at.t + s.stay - now, nx = nextStop(D), L = D.day.latestLeave;
  if (s.kind === 'sleep') return homeNight(D);
  var h = photo(s.id) + '<div class="pad"><p class="k">Bạn đang ở</p><p class="big">' + esc(s.name) + '</p>';
  var by = S.at.t + s.stay; if (L && L.stop === s.id) by = Math.min(by, toMin(L.at));
  if (L && L.stop === s.id && now >= toMin(L.at)) h += strip('bad', 'alert', esc(L.text)) + '<button class="go" data-a="planb:' + D.i + '">' + ic('bed') + 'Xem cách ngủ lại đây</button><button class="quiet" data-a="leave">Vẫn đi tiếp</button>';
  else {
    h += left > 0 && by > now ? '<p class="mid">Nên đi tiếp lúc ' + hm(by) + '</p>' : '<p class="mid" style="color:var(--now);font-weight:700">Tới giờ đi tiếp rồi</p>';
    h += '<button class="go" data-a="leave">' + ic('next') + 'Đi tiếp' + '</button>' + (nx ? '<p class="k center" style="margin-top:8px">Tiếp theo: ' + esc(nx.name) + '</p>' : '');
  }
  if (L && now >= toMin(L.at) - 60) h += strip('bad', 'clock', esc(now >= toMin(L.at) ? L.text : L.soon));
  h += poseCard(s.id);
  if (s.spot) h += '<div class="sec"><h3>' + ic(s.kind === 'must' ? 'cam' : 'pin') + (s.kind === 'must' ? 'Chụp ở đâu' : 'Ở đâu') + '</h3><p>' + esc(s.spot) + '</p></div>';
  else h += '<div class="sec"><p>' + esc(s.why) + '</p></div>';
  if (s.tip) h += '<div class="sec"><h3>' + ic('tip') + 'Mẹo</h3><p>' + esc(s.tip) + '</p></div>';
  if (s.warn) h += '<div class="sec bad"><h3>' + ic('alert') + 'Cẩn thận</h3><p>' + esc(s.warn) + '</p></div>';
  h += trendsHere(s.id);
  return h + '<button class="quiet" data-a="undo:' + s.id + '">Bấm nhầm, chưa tới</button></div>';
}
function homeNight(D) {
  var s = D.main[D.main.length - 1], n = NIGHT[s.id], m = n === undefined ? null : S.my[n], nd = T.days[D.i + 1];
  var h = photo(s.id) + '<div class="pad"><p class="big">Xong ' + ten(D.i).toLowerCase() + ' rồi!</p>' + '<div class="sec"><h3>' + ic('moto') + 'Bây giờ</h3><p>' + esc(D.day.evening) + '</p></div>';
  if (m && (m.name || m.tel)) h += '<div class="sec"><h3>' + ic('bed') + 'Chỗ ngủ</h3><p>' + esc(m.name) + '</p></div>' + (m.tel ? '<a class="done" href="tel:' + esc(m.tel.replace(/[^\d+]/g, '')) + '">' + ic('phone') + 'Gọi homestay</a>' : '');
  if (nd) h += strip('gray', 'clock', 'Sáng mai rời nhà lúc ' + roi(nd));
  if (!nd) h += row('cham', 'check', 'Chấm điểm app', T.chamDiem.length + ' câu, bấm là xong');
  return h + (done(s) ? '<button class="quiet" data-a="undo:' + s.id + '">Bấm nhầm, chưa tới</button>' : '') + '</div>';
}

/* ================= 4 NGÀY ================= */
var selDay = null;
function days() {
  $('#title').textContent = 'Lịch đi';
  var P = phase(), cur = P.p === 'trip' ? P.i : -1; if (selDay === null) selDay = cur >= 0 ? cur : 0;
  var D = DAYS[T.days[selDay].id], day = D.day, nx = cur === selDay ? nextStop(D) : null, h = '<div class="dsel">';
  T.days.forEach(function (d, i) { h += '<button data-a="day:' + i + '" aria-pressed="' + (i === selDay) + '" class="' + (i === selDay ? 'on' : i < cur ? 'ok' : '') + '"><b>' + ten(i) + '</b>' + (S.day1 ? dm(addD(dt(S.day1), i)) : d.wd) + '</button>'; });
  h += '</div><div class="pad"><p class="big" style="font-size:25px;margin-top:0">' + esc(day.title) + '</p><p class="k">Rời nhà ' + roi(day) + ', về tới nhà khoảng ' + hm(r5(D.end + T.tuNha)) + '. Đi bộ ' + km(D.total) + '.</p><ol class="tl">';
  D.main.forEach(function (s) { h += tlRow(s, nx); });
  if (day.eveningShort) h += '<li><button data-a="eve"><span class="ph">' + ic('moon') + '</span><span class="x"><b>' + esc(day.eveningShort) + '</b><small>' + esc(day.eveningWhere || 'Buổi tối') + '</small></span><i class="chev">' + ic('chev') + '</i></button></li>';
  h += '</ol>';
  if (D.opt.length) { h += '<h3 class="h">Dư giờ thì ghé thêm</h3><ol class="tl">'; D.opt.forEach(function (s) { h += tlRow(s, null); }); h += '</ol>'; }
  h += '<div style="margin-top:14px">' + (day.planB ? row('planb:' + selDay, 'alert', 'Nếu mưa to thì sao?') : '') + row('map', 'map', 'Xem đường đi trên sơ đồ') + '</div>';
  return h + '</div>';
}
function tlRow(s, nx) {
  var p = PH[s.id], fin = done(s), cur = nx && nx.id === s.id;
  return '<li><button data-a="stop:' + s.id + '" class="' + (fin ? 'fin' : cur ? 'cur' : '') + '">' + (p ? '<img src="photos/' + p.f + '" alt="" loading="lazy">' : '<span class="ph">' + ic(kindIcon(s)) + '</span>') +
    '<span class="x"><b>' + esc(s.name) + '</b><small>' + (fin ? 'Đã tới' : cur ? 'Đang đi tới' : s.kind === 'opt' ? 'Thêm khoảng ' + dur(s.stay + 2 * Math.min(s.off, 20000) / 1000 / T.speedKmh * 60) : 'Khoảng ' + hm(r5(s.plan))) + '</small></span><i class="chev">' + ic('chev') + '</i></button></li>';
}
function stopSheet(id) {
  var s = STOP[id], p = PH[id], h = photo(id) + (p ? '<p class="credit">Ảnh: ' + esc(p.by) + ', ' + esc(p.lic) + (p.note ? '. ' + esc(p.note) : '') + '</p>' : '');
  h += '<div class="pad"><p class="big">' + esc(s.name) + '</p><p class="mid" style="font-size:18px">' + esc(s.why) + '</p>';
  h += '<a class="go" ' + ext(dest(s)) + '>' + ic('nav') + 'Chỉ đường</a>' + poseCard(id);
  if (s.spot) h += '<div class="sec"><h3>' + ic(s.kind === 'must' ? 'cam' : 'pin') + (s.kind === 'must' ? 'Chụp ở đâu' : 'Ở đâu') + '</h3><p>' + esc(s.spot) + '</p></div>';
  if (s.warn) h += '<div class="sec bad"><h3>' + ic('alert') + 'Cẩn thận</h3><p>' + esc(s.warn) + '</p></div>';
  if (s.tip) h += '<div class="sec"><h3>' + ic('tip') + 'Mẹo</h3><p>' + esc(s.tip) + '</p></div>';
  if (s.conf === 'y' && s.kind === 'must') h += strip('gray', 'pin', 'Bản đồ dẫn tới gần đúng chỗ. Tới nơi nhớ nhìn quanh và so với ảnh.');
  h += trendsHere(id) + '<div style="margin-top:14px">' + '' + '</div>';
  if (s.kind !== 'opt') h += '<button class="quiet" data-a="toggle:' + id + '">' + (done(s) ? 'Bỏ đánh dấu đã tới' : 'Đánh dấu đã tới') + '</button>';
  return h + '</div>';
}

/* ================= CHUẨN BỊ ================= */
function prep() {
  $('#title').textContent = 'Chuẩn bị';
  var nb = T.bookings.filter(function (_, i) { return S.book[i]; }).length, ns = T.stays.filter(function (_, i) { return S.my[i] && S.my[i].name; }).length, h = '<div class="pad" style="padding-top:4px">';
  var full = function (a, b) { return a >= b ? 'ok' : ''; };
  h += row('books', 'cal', 'Việc làm trước khi đi', 'Xong ' + nb + ' trong ' + T.bookings.length, full(nb, T.bookings.length)) + (T.stays.length ? row('stays', 'bed', 'Chỗ ngủ ' + T.stays.length + ' đêm', ns ? 'Đã ghi ' + ns + ' trong ' + T.stays.length : 'Chưa ghi chỗ nào', full(ns, T.stays.length)) : '');
  T.prep.forEach(function (g, i) { var n = g.items.filter(function (_, j) { return S.prep[i + '.' + j]; }).length; h += row('prep:' + i, g.icon || 'bag', esc(g.g), 'Xong ' + n + ' trong ' + g.items.length, full(n, g.items.length)); });
  h += '<h3 class="h">Chụp ảnh, quay video</h3>' + row('shoot', 'cam', 'Ảnh mẫu chụp ở ' + T.ten, Object.keys(SP).length + ' ảnh, ' + PO.T.length + ' trend');
  h += '<h3 class="h">Nên đọc một lần</h3>' + T.docs.map(function (d, i) { return row('txt:' + i, d.icon, esc(d.t)); }).join('');
  h += '<h3 class="h">Khác</h3>' + row('date', 'cal', 'Ngày đi', S.day1 ? 'Từ ' + dm(dt(S.day1)) + ' tới ' + dm(addD(dt(S.day1), T.days.length - 1)) : 'Chưa chọn') + row('about', 'list', 'Nguồn ảnh và bản đồ');
  return h + '</div>';
}
function chk(attr, on, t, d) { return '<label class="chk' + (on ? ' on' : '') + '"><input type="checkbox" ' + attr + (on ? ' checked' : '') + '><span>' + esc(t) + (d ? '<small style="display:block;color:var(--mute);font-size:15px">' + esc(d) + '</small>' : '') + '</span></label>'; }
function staySheet(i) {
  var n = T.stays[i], m = S.my[i] || {}, h = '<div class="pad"><p class="k">' + esc(n.when) + ', cần ' + esc(T.phong) + '</p>';
  h += '<label class="f">Tên chỗ đã đặt<input type="text" data-my="' + i + '" data-f="name" value="' + esc(m.name || '') + '" autocomplete="off"></label><label class="f">Số điện thoại<input type="tel" data-my="' + i + '" data-f="tel" value="' + esc(m.tel || '') + '" autocomplete="off"></label>';
  h += '<button class="go" data-a="stayok:' + i + '">' + ic('check') + 'Lưu lại</button><h3 class="h">Chưa đặt? Thử mấy chỗ này</h3>';
  n.list.forEach(function (x) { h += linkRow(gmQ(x.name + ' ' + T.ten), 'bed', esc(x.name), esc(x.note)); });
  return h + '<p class="k" style="margin-top:14px;font-size:15px">Gợi ý từ trang đặt phòng, chưa ai trong đoàn ở thử. Gọi hỏi: còn ' + esc(T.phong) + ' không, giá bao nhiêu, có chỗ để xe không.</p></div>';
}
function sosSheet() {
  var h = '<div class="pad"><a class="call" href="tel:115" style="margin-top:0"><b>115</b><span>Có người bị thương, bị ốm</span></a><a class="call" href="tel:112"><b>112</b><span>Mắc kẹt, cần tìm cứu</span></a><a class="call" href="tel:114"><b>114</b><span>Cháy, cần cứu hộ</span></a><a class="call" href="tel:113"><b>113</b><span>Mất đồ, bị đe dọa</span></a>';
  h += '<button class="done" data-a="sms" style="margin-top:18px;border-color:var(--bad);color:var(--bad)">' + ic('msg') + 'Nhắn vị trí của tôi</button><p class="k center" style="font-size:15px;margin-top:8px">Gửi bằng tin nhắn thường, không cần 4G.</p><h3 class="h">Bệnh viện' + (pos ? ' gần bạn nhất' : '') + '</h3>';
  var H = T.hospitals.slice(); if (pos) H.sort(function (a, b) { return dist(pos, a.ll) - dist(pos, b.ll); });
  H.forEach(function (x) { h += linkRow(gmDir(x.ll), 'nav', esc(x.name), pos ? 'Cách khoảng ' + km(dist(pos, x.ll)) + ' đường chim bay' : 'Chỉ đường'); });
  return h + '</div>';
}
function about() {
  var h = '<div class="pad"><p style="margin-top:0">Vị trí và đường đi: © những người đóng góp OpenStreetMap, tính đường bằng OSRM. Giờ tính theo tốc độ đi bộ ' + T.speedKmh + ' km/giờ. Dự báo mưa: Open-Meteo.com. Giá và giờ mở cửa có thể đã đổi, nhớ hỏi lại trước khi đi.</p><h3 class="h">Ảnh</h3><p class="k" style="font-size:15px">Ảnh đã được cắt và thu nhỏ.</p><ul class="txt" style="font-size:15px">';
  Object.keys(PH).map(function (k) { return PH[k]; }).concat(Object.keys(PD).map(function (k) { return PD[k]; }), Object.keys(SP).map(function (k) { return SP[k]; })).forEach(function (p) { h += '<li>' + esc(p.alt) + ': <a ' + ext(p.page) + '>' + esc(p.by) + '</a>, ' + (p.licurl ? '<a ' + ext(p.licurl) + '>' + esc(p.lic) + '</a>' : esc(p.lic)) + '</li>'; });
  return h + '</ul><p class="k" style="font-size:15px">Phiên bản ' + esc(T.version) + '</p></div>';
}
function dateSheet() { return '<div class="pad"><label class="f" style="margin-top:0">Ngày rời ' + T.que + '<input type="date" id="dd" value="' + (S.day1 ? iso(addD(dt(S.day1), -LEAD)) : iso(addD(dt(T.firstDate), -LEAD))) + '"></label><p class="k" style="margin-top:12px">' + esc(T.dateNote) + '</p><button class="go" data-a="dateok">' + ic('check') + 'Chọn ngày này</button></div>'; }

/* ================= SƠ ĐỒ ================= */
var VB = null, mapEl = null;
function mx(l) { return [(l[1] - FIRST.ll[1]) * MX / 1000, -(l[0] - FIRST.ll[0]) * MY / 1000]; }
function mapSheet() { return '<div class="pad"><div id="mapwrap"><svg id="map" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ đường đi trong ngày"></svg><div class="mb"><button data-a="z:0.6" aria-label="Phóng to">+</button><button data-a="z:1.6" aria-label="Thu nhỏ">−</button></div></div><p class="k" style="margin-top:12px">Đường màu cam là đường đi trong ngày. Chấm xanh dương là bạn.</p></div>'; }
function pts(D) { return D.line.map(function (l) { var p = mx(l); return p[0].toFixed(3) + ',' + p[1].toFixed(3); }).join(' '); }
function drawMap() {
  mapEl = $('#map'); var D = DAYS[T.days[selDay].id], g = '', a = D.line.map(mx), X = a.map(function (p) { return p[0]; }), Y = a.map(function (p) { return p[1]; });
  var x0 = Math.min.apply(0, X), x1 = Math.max.apply(0, X), y0 = Math.min.apply(0, Y), y1 = Math.max.apply(0, Y), ar = mapEl.clientWidth / mapEl.clientHeight, w = (x1 - x0) * 1.35 + .1, h = (y1 - y0) * 1.35 + .1;
  if (w / h < ar) w = h * ar; else h = w / ar; VB = { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w: w, h: h };
  T.days.forEach(function (d) { if (d.id !== D.day.id) g += '<polyline points="' + pts(DAYS[d.id]) + '" fill="none" stroke="#B9C2BD" stroke-width="3" vector-effect="non-scaling-stroke"/>'; });
  g += '<polyline points="' + pts(D) + '" fill="none" stroke="#C2471A" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
  D.main.forEach(function (s, i) { var p = mx(s.ll); g += '<g data-a="stop:' + s.id + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" fill="' + (done(s) ? '#2F6B12' : '#1F2421') + '" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/><text x="' + p[0] + '" y="' + p[1] + '" text-anchor="middle" dominant-baseline="central" fill="#fff" font-weight="700">' + (i + 1) + '</text></g>'; });
  mapEl.innerHTML = g + '<g id="me"></g>'; setVB();
  var P = {}, pin = 0, moved = 0;
  mapEl.addEventListener('pointerdown', function (e) { P[e.pointerId] = [e.clientX, e.clientY]; moved = 0; });
  mapEl.addEventListener('pointermove', function (e) {
    var p = P[e.pointerId]; if (!p) return; var ids = Object.keys(P), r = mapEl.getBoundingClientRect(); moved += Math.abs(e.clientX - p[0]) + Math.abs(e.clientY - p[1]);
    if (moved > 8 && !mapEl.hasPointerCapture(e.pointerId)) mapEl.setPointerCapture(e.pointerId);
    if (ids.length === 1) { VB.x -= (e.clientX - p[0]) * VB.w / r.width; VB.y -= (e.clientY - p[1]) * VB.h / r.height; }
    P[e.pointerId] = [e.clientX, e.clientY];
    if (ids.length === 2) { var u = P[ids[0]], v = P[ids[1]], d = Math.hypot(u[0] - v[0], u[1] - v[1]); if (pin) zoom(pin / d); pin = d; }
    setVB();
  });
  var up = function (e) { delete P[e.pointerId]; pin = 0; }; mapEl.addEventListener('pointerup', up); mapEl.addEventListener('pointercancel', up);
  mapEl.addEventListener('click', function (e) { if (moved > 8) { e.stopPropagation(); moved = 0; } });
}
function zoom(f) { var w = Math.max(.1, Math.min(20, VB.w * f)), h = VB.h * w / VB.w; VB.x += (VB.w - w) / 2; VB.y += (VB.h - h) / 2; VB.w = w; VB.h = h; }
function setVB() {
  mapEl.setAttribute('viewBox', [VB.x, VB.y, VB.w, VB.h].join(' ')); var px = VB.w / mapEl.clientWidth;
  mapEl.querySelectorAll('g[data-a] circle').forEach(function (c) { c.setAttribute('r', 14 * px); }); mapEl.querySelectorAll('text').forEach(function (t) { t.setAttribute('font-size', 15 * px); });
  if (pos) { var p = mx(pos); $('#me').innerHTML = '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + 9 * px + '" fill="#1F6FEB" stroke="#fff" stroke-width="3" vector-effect="non-scaling-stroke"/>'; }
}

/* ================= GPS, la bàn, màn hình sáng ================= */
var pos = null, watchId = null, heading = null, wake = null, inited = false;
function startGPS(ask) {
  if (DEMO) { toast('Khi đi thật, app sẽ tự biết bạn đang ở đâu.'); return; }
  if (Q.sim) { pos = Q.sim.split(',').map(Number); onPos(); return; }
  if (!navigator.geolocation) { toast('Máy này không có định vị.'); return; }
  if (watchId !== null) { navigator.geolocation.clearWatch(watchId); watchId = null; }
  if (ask) { toast('Đang tìm vị trí...'); compass(); }
  watchId = navigator.geolocation.watchPosition(function (p) { pos = [p.coords.latitude, p.coords.longitude]; if (!S.gps) { S.gps = 1; save(); } onPos(p.coords.accuracy); }, function (e) {
    if (e.code === 1) { S.gps = 0; save(); if (ask) toast('Bạn chưa cho phép vị trí. Mở Cài đặt của điện thoại để bật cho app này.'); } else if (ask && !pos) toast('Chưa tìm được vị trí. Ra chỗ thoáng rồi thử lại.');
  }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 });
  if (!IN_APP && navigator.wakeLock && phase().p === 'trip') lock();
}
function lock() { navigator.wakeLock.request('screen').then(function (w) { wake = w; w.addEventListener('release', function () { wake = null; }); }).catch(function () {}); }
function onPos(acc) {
  var P = phase();
  if (P.p === 'trip' && !DEMO && !(acc > 60)) {
    var D = DAYS[T.days[P.i].id], a = S.at && S.at.day === D.day.id ? STOP[S.at.id] : null, nx = nextStop(D);
    if (a) { var d = dist(pos, a.ll); if (d < 100) S.at.seen = 1; if (a.kind !== 'sleep' && S.at.seen && (d > T.leaveM || d > T.arriveM && nx && dist(pos, nx.ll) < T.arriveM)) { S.at = null; a = null; save(); } }   // tự biết đã rời đi
    if (!a && nx && dist(pos, nx.ll) < T.arriveM) { arrive(nx.id); S.at.seen = 1; S.auto = (S.auto || 0) + 1; save(); }                                                                                       // tự biết đã tới
  }
  if (S.view === 'home') renderMain(); if (mapEl && $('#map')) setVB();
}
function compass() {
  var on = function (e) {
    var h = typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : e.absolute && typeof e.alpha === 'number' ? 360 - e.alpha : null; if (h === null) return;
    heading = h; var a = $('#arw'); if (a) a.style.transform = 'rotate(' + (a.dataset.b - h) + 'deg)';
  };
  var go = function () { if (inited) return; inited = true; addEventListener('deviceorientationabsolute', on); addEventListener('deviceorientation', on); };
  if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then(function (r) { if (r === 'granted') go(); }).catch(function () {}); else go();
}
document.addEventListener('visibilitychange', function () { if (document.visibilityState !== 'visible') return; if (watchId !== null && !wake && !IN_APP && navigator.wakeLock && phase().p === 'trip') lock(); renderMain(); });

/* ================= MƯA (Open-Meteo, chỉ gửi tọa độ phố cổ, không gửi vị trí người dùng) ================= */
function mua(mm) { return mm < 0.2 ? 'không mưa' : mm < 1 ? 'mưa nhỏ' : mm < 3 ? 'mưa vừa' : 'mưa to'; }
function wxAt(date, from, to) {          // giờ mưa nặng nhất trong khoảng
  var W = S.wx; if (!W) return null; var a = W.time.map(function (t, i) { return [t, W.mm[i], W.c[i]]; }).filter(function (x) { var h = +x[0].slice(11, 13); return x[0].slice(0, 10) === date && h >= from && h <= to; });
  return a.length ? { mm: Math.max.apply(0, a.map(function (x) { return x[1]; })), c: Math.round(a[0][2]) } : null;
}
function wxLine() { var h = Math.floor(nowMin() / 60), w = DEMO ? null : wxAt(iso(today()), h, Math.min(23, h + 2)); return w ? '<p class="wx">' + ic('rain') + '3 giờ tới ' + mua(w.mm) + ', ' + w.c + ' độ</p>' : ''; }
function wxTrip() {
  var t = T.days.map(function (d, i) { var w = wxAt(iso(addD(dt(S.day1), i)), Math.floor(toMin(d.start) / 60), Math.floor(DAYS[d.id].end / 60)); return w ? ten(i) + ' ' + mua(w.mm) : ''; }).filter(Boolean).join('. ');
  return t ? '<p class="wx">' + ic('rain') + esc(t) + '</p>' : '';
}
function getWx() {
  if (!T.thoiTiet || !navigator.onLine || S.wx && Date.now() - S.wx.at < 1800e3) return;
  fetch('https://api.open-meteo.com/v1/forecast?latitude=' + T.thoiTiet[0] + '&longitude=' + T.thoiTiet[1] + '&hourly=temperature_2m,precipitation&timezone=Asia%2FHo_Chi_Minh&forecast_days=5').then(function (r) { return r.json(); }).then(function (j) {
    if (DEMO) return; S.wx = { at: Date.now(), time: j.hourly.time, mm: j.hourly.precipitation, c: j.hourly.temperature_2m }; save(); if (S.view === 'home' && !stack.length) renderMain();
  }).catch(function () {});
}

/* ================= CHẤM ĐIỂM APP ================= */
function chamBody() {
  var F = S.fb = S.fb || {};
  return '<div class="pad">' + T.chamDiem.map(function (q, i) { return '<p class="big" style="font-size:20px;margin-top:20px">' + esc(q) + '</p><div class="seg">' + [['co', 'Có'], ['tam', 'Tạm'], ['khong', 'Không']].map(function (o) { var on = F[i] === o[0]; return '<button data-a="fb:' + i + '.' + o[0] + '" aria-pressed="' + on + '" class="' + (on ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }).join('') +
    '<label class="f">Điều bực mình nhất<input type="text" id="fbt" value="' + esc(F.t || '') + '" autocomplete="off"></label><button class="go" data-a="fbcopy">' + ic('check') + 'Sao chép kết quả</button><p class="k center" style="font-size:15px;margin-top:8px">Rồi dán vào cuộc trò chuyện với Claude.</p></div>';
}
function fbText() {
  var F = S.fb || {}, N = { co: 'Có', tam: 'Tạm', khong: 'Không' }, all = [], d = 0;
  T.days.forEach(function (x) { DAYS[x.id].main.forEach(function (s) { all.push(s); if (done(s)) d++; }); });
  return 'Chấm điểm app ' + T.ten + ' ' + T.version + '\n' + T.chamDiem.map(function (q, i) { return '- ' + q + ' ' + (N[F[i]] || 'chưa trả lời'); }).join('\n') + '\n- Điều bực mình nhất: ' + (F.t || 'không ghi') + '\n- Tới ' + d + ' trong ' + all.length + ' điểm, app tự nhận ra ' + (S.auto || 0) + ' lần';
}

/* ================= KHUNG CHUNG ================= */
function renderMain() { $('#main').innerHTML = ({ home: home, days: days, prep: prep })[S.view](); }
function render() {
  $('#demo').hidden = !DEMO;
  $('#nav').innerHTML = [['home', 'home', 'Hôm nay'], ['days', 'route', 'Lịch đi'], ['prep', 'list', 'Chuẩn bị']].map(function (n) { return '<button data-v="' + n[0] + '" class="' + (S.view === n[0] ? 'on' : '') + '"' + (S.view === n[0] ? ' aria-current="page"' : '') + '>' + ic(n[1]) + n[2] + '</button>'; }).join('');
  renderMain();
}
var toT = null; function toast(t) { var e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toT); toT = setTimeout(function () { e.hidden = true; }, 4500); }
var stack = [], lastFocus = null;
function paint() {
  var e = $('#sheet'), c = stack[stack.length - 1]; mapEl = null;
  if (!c) { e.hidden = true; e.innerHTML = ''; document.body.style.overflow = ''; if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); return; }
  e.hidden = false; document.body.style.overflow = 'hidden';
  e.innerHTML = '<div class="shead"><div class="page"><button data-a="close" aria-label="Quay lại">' + ic('back') + '</button><h2 id="stitle" tabindex="-1">' + esc(c.t) + '</h2></div></div><div class="page">' + c.f() + '</div>'; e.scrollTop = c.top || 0; if (c.after) c.after();
}
function open(t, f, after) { if (!stack.length) lastFocus = document.activeElement; else stack[stack.length - 1].top = $('#sheet').scrollTop; stack.push({ t: t, f: f, after: after }); history.pushState({ s: stack.length }, ''); paint(); $('#stitle').focus({ preventScroll: true }); }
function close() { if (stack.length) history.back(); }
addEventListener('popstate', function () { if (stack.length) { stack.pop(); paint(); renderMain(); } });
window.appBack = function () { if (stack.length) { close(); return true; } if (S.view !== 'home') { go('home'); return true; } return false; };
function go(v) { S.view = v; if (v === 'days') { var P = phase(); selDay = P.p === 'trip' ? P.i : selDay; } render(); scrollTo(0, 0); }
function arrive(id) { var s = STOP[id]; S.checks[key(s)] = Date.now(); delete S.skip[key(s)]; S.at = { day: s.day, id: id, t: nowMin() }; save(); if (navigator.vibrate) try { navigator.vibrate(120); } catch (e) {} }
function pickDate(v) { S.day1 = v; save(); selDay = null; later = {}; }

var A = {
  cham: function () { open('Chấm điểm app', chamBody); },
  fb: function (v) { v = v.split('.'); S.fb[v[0]] = v[1]; S.fb.t = $('#fbt').value.trim(); save(); var e = $('#sheet'), y = e.scrollTop; e.lastElementChild.innerHTML = chamBody(); e.scrollTop = y; },
  fbcopy: function () {
    S.fb.t = $('#fbt').value.trim(); save(); var t = fbText(), ok = function () { toast('Đã sao chép. Dán vào cuộc trò chuyện với Claude nhé.'); };
    var cu = function () { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); var k = document.execCommand('copy'); a.remove(); if (k) ok(); else toast('Máy không cho sao chép. Chụp màn hình gửi cũng được.'); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, cu); else cu();
  },
  sos: function () { open('Gọi khẩn cấp', sosSheet); if (!pos && S.gps) startGPS(); },
  close: close,
  gps: function () { startGPS(true); },
  arrive: function (id) { arrive(id); renderMain(); scrollTo(0, 0); },
  leave: function () { S.at = null; save(); renderMain(); scrollTo(0, 0); },
  undo: function (id) { delete S.checks[key(STOP[id])]; S.at = null; save(); renderMain(); scrollTo(0, 0); },
  skip: function (id) { S.skip[key(STOP[id])] = 1; save(); renderMain(); scrollTo(0, 0); toast('Đã bỏ qua ' + STOP[id].name + '.'); },
  toggle: function (id) { var k2 = key(STOP[id]); if (S.checks[k2]) delete S.checks[k2]; else S.checks[k2] = Date.now(); if (S.at && S.at.id === id) S.at = null; save(); close(); },
  stop: function (id) { open(STOP[id].name, function () { return stopSheet(id); }); },
  pose: function (id) { openPose(id, 0); },
  samp: function (v) { v = v.split('.'); openPose(v[0], +v[1]); },
  kd: function (k) { S.kd = k; save(); $('#sheet').lastElementChild.innerHTML = shootBody(); $('#sheet').scrollTop = 0; },
  sam: function (i) { curSam = +i; $('#pbox').innerHTML = poseBody(); $('#sheet').scrollTop = 0; showThumb(); },
  sodo: function (id) { open('Xếp chỗ cho ' + T.nguoi + ' người', function () { return sodoSheet(id); }); },
  trend: function (id) { open('Trend', function () { return trendSheet(id); }); },
  shot: function (id) { if (S.tr[id]) delete S.tr[id]; else { S.tr[id] = Date.now(); toast('Đã quay xong một trend!'); } save(); close(); },
  shoot: function () { open('Chụp và quay ở ' + T.ten, shootBody); },
  sh: function (i) { S.sh = +i; save(); $('#sheet').lastElementChild.innerHTML = shootBody(); $('#sheet').scrollTop = 0; },
  day: function (i) { selDay = +i; renderMain(); },
  eve: function () { var d = T.days[selDay]; open('Buổi tối', function () { return '<div class="pad"><p class="big">' + esc(d.eveningShort) + '</p><p class="mid" style="font-size:18px">' + esc(d.evening) + '</p></div>'; }); },
  planb: function (i) { var d = T.days[i]; open('Nếu mưa to', function () { return '<div class="pad"><p class="mid" style="font-size:18px">' + esc(d.planB) + '</p></div>'; }); },
  map: function () { open('Sơ đồ ' + ten(selDay).toLowerCase(), mapSheet, drawMap); },
  z: function (f) { zoom(+f); setVB(); },
  todo: function (id) { todos().filter(function (x) { return x.id === id; })[0].set(true); save(); renderMain(); toast('Tốt lắm, xong một việc!'); },
  later: function (id) { later[id] = 1; renderMain(); },
  books: function () { open('Việc làm trước khi đi', function () { return '<div class="pad">' + T.bookings.map(function (b, i) { return chk('data-book="' + i + '"', S.book[i], b.t, b.d); }).join('') + '</div>'; }); },
  stays: function () { open('Chỗ ngủ ' + T.stays.length + ' đêm', function () { return '<div class="pad">' + T.stays.map(function (n, i) { var m = S.my[i] || {}; return row('stay:' + i, 'bed', esc(n.night), esc(n.when) + ': ' + (m.name ? esc(m.name) : 'chưa ghi'), m.name ? 'ok' : ''); }).join('') + '</div>'; }); },
  stay: function (i) { open('Ngủ ở ' + T.stays[i].night, function () { return staySheet(+i); }); },
  stayok: function (i) {
    var m = S.my[i] || {}; if (!m.name) { toast('Ghi tên chỗ ngủ trước đã nhé.'); $('[data-f=name]').focus(); return; }
    T.bookings.forEach(function (b, j) { if (b.night === +i) S.book[j] = true; }); save(); toast('Đã lưu chỗ ngủ.'); close();
  },
  prep: function (i) { open(T.prep[i].g, function () { return '<div class="pad">' + T.prep[i].items.map(function (x, j) { return chk('data-prep="' + i + '.' + j + '"', S.prep[i + '.' + j], x); }).join('') + '</div>'; }); },
  txt: function (k2) { open(T.docs[k2].t, function () { return '<div class="pad"><ul class="txt">' + T.docs[k2].list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }); },
  about: function () { open('Nguồn ảnh và bản đồ', about); },
  date: function () { open('Ngày đi', dateSheet); },
  dateok: function () { var v = $('#dd').value; if (!v) { toast('Chọn một ngày đã nhé.'); return; } pickDate(iso(addD(dt(v), LEAD))); close(); if (T.bestDow !== undefined && dt(v).getDay() !== T.bestDow) toast('Đã lưu. ' + T.dowNote); },
  sms: function () {
    if (!pos) { startGPS(true); toast('Đang tìm vị trí. Đợi vài giây rồi bấm lại.'); return; }
    location.href = 'sms:?&body=' + encodeURIComponent('Toi can giup. Toi dang o day: https://maps.google.com/?q=' + pos[0].toFixed(5) + ',' + pos[1].toFixed(5));
  },
  demoOn: function () {
    REAL = S; S = JSON.parse(JSON.stringify(S)); S.checks = {}; S.skip = {}; S.at = null; S.view = 'home'; DEMO = { t: 11 * 60 + 5, i: Math.min(1, T.days.length - 1) };
    var m = DAYS[T.days[DEMO.i].id].main; m.slice(0, Math.floor(m.length / 2)).forEach(function (s) { S.checks[key(s)] = 1; }); selDay = null; render(); scrollTo(0, 0);
  },
  demoOff: function () { S = REAL; DEMO = null; REAL = null; selDay = null; S.view = 'home'; render(); scrollTo(0, 0); }
};
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-a],[data-v],[data-date]'); if (!t) return;
  if (t.hasAttribute('data-v')) return go(t.getAttribute('data-v'));
  if (t.hasAttribute('data-date')) { pickDate(t.getAttribute('data-date')); render(); scrollTo(0, 0); return; }
  var a = t.getAttribute('data-a'), i = a.indexOf(':'); A[i < 0 ? a : a.slice(0, i)](i < 0 ? undefined : a.slice(i + 1));
});
document.addEventListener('change', function (e) {
  var t = e.target, on = function (m, k2) { if (t.checked) m[k2] = true; else delete m[k2]; t.closest('.chk').classList.toggle('on', t.checked); save(); renderMain(); };
  if (t.hasAttribute('data-book')) on(S.book, t.getAttribute('data-book')); else if (t.hasAttribute('data-prep')) on(S.prep, t.getAttribute('data-prep'));
});
document.addEventListener('input', function (e) { var t = e.target; if (!t.hasAttribute('data-my')) return; var n = t.getAttribute('data-my'); S.my[n] = S.my[n] || {}; S.my[n][t.getAttribute('data-f')] = t.value.trim(); save(); });
setInterval(function () { if (S.view === 'home' && !stack.length) renderMain(); }, 60000);

render(); getWx(); setInterval(getWx, 600000);
if (phase().p === 'trip' && (S.gps || Q.sim || IN_APP)) startGPS();
if (!IN_APP && 'serviceWorker' in navigator && location.protocol !== 'file:') {
  var had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (had && !stack.length) location.reload(); });   // có bản mới thì tự đổi
  navigator.serviceWorker.register('sw.js').catch(function () {});
}
})();
