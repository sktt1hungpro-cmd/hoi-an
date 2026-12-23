/* ============================================================
   DÁNG CHỤP VẼ TRÊN ẢNH và TREND
   Khung vẽ rộng 375, cao 469 (ảnh dọc 4:5) hoặc h riêng.
   f: [dáng, x, y chân, cỡ, lật?]   line: nét đứt vàng   tag: [x, y, số]   lab: [x, y, chữ]
   s: đúng 3 câu ngắn, khớp số 1-2-3.
   Dáng do mình soạn theo nguyên tắc chụp ảnh chung, chưa chụp thử tại chỗ.
   ============================================================ */
(function () {
'use strict';
/* ---------- dáng người: khớp nối, gốc (0,0) ở chân, cao khoảng 100 ---------- */
var M = { hd: [0, -92], sh: [[-8, -78], [8, -78]], hp: [[-5, -46], [5, -46]], kn: [[-6, -23], [6, -23]], ft: [[-7, 0], [7, 0]], el: [[-13, -62], [13, -62]], ha: [[-14, -46], [14, -46]] };
var G = { g: 1, hd: [0, -86], sh: [[-7, -73], [7, -73]], hp: [[-5, -46], [5, -46]], kn: [[-4, -20], [4, -20]], ft: [[-5, 0], [5, 0]], el: [[-12, -58], [12, -58]], ha: [[-13, -44], [13, -44]] };
var SM = { hd: [0, -58], sh: [[-9, -43], [9, -43]], hp: [[-7, -9], [7, -9]], kn: [[-19, -9], [19, -9]], ft: [[-6, -1], [6, -1]], el: [[-13, -27], [13, -27]], ha: [[-15, -9], [15, -9]] };
var SG = { g: 1, sit: 1, hd: [0, -54], sh: [[-7, -40], [7, -40]], hp: [[-6, -9], [6, -9]], kn: [[-16, -8], [16, -8]], ft: [[-5, -1], [5, -1]], el: [[-11, -26], [11, -26]], ha: [[-13, -9], [13, -9]] };
function mk(b, o) { var r = {}, k; for (k in b) r[k] = b[k]; for (k in o) r[k] = o[k]; return r; }
var P = {
  m: mk(M, { over: [0, 1], el: [[-15, -63], [15, -63]], ha: [[-8, -48], [8, -48]] }), g: G,
  mHold: mk(M, { el: [[-13, -62], [14, -62]], ha: [[-9, -48], [20, -46]] }), gHold: mk(G, { el: [[-13, -59], [12, -58]], ha: [[-20, -46], [10, -44]] }),
  mPoint: mk(M, { el: [[-14, -90], [14, -62]], ha: [[-30, -101], [20, -46]] }),
  mUp: mk(M, { el: [[-18, -88], [18, -88]], ha: [[-22, -108], [22, -108]] }), gUp: mk(G, { el: [[-17, -84], [17, -84]], ha: [[-21, -103], [21, -103]] }),
  mOpen: mk(M, { el: [[-24, -78], [24, -78]], ha: [[-41, -83], [41, -83]] }), gOpen: mk(G, { el: [[-21, -73], [21, -73]], ha: [[-37, -79], [37, -79]] }),
  mLink: mk(M, { el: [[-20, -74], [20, -74]], ha: [[-34, -74], [34, -74]] }), gLink: mk(G, { el: [[-19, -71], [19, -71]], ha: [[-32, -75], [32, -75]] }),
  mWalk: mk(M, { kn: [[-11, -24], [9, -25]], ft: [[-19, -3], [15, 0]], el: [[-16, -63], [15, -62]], ha: [[-10, -49], [20, -47]] }), gWalk: mk(G, { kn: [[-9, -21], [8, -22]], ft: [[-15, -2], [13, 0]], el: [[-13, -59], [13, -58]], ha: [[-20, -46], [18, -46]] }),
  gHat: mk(G, { hat: 1, el: [[-12, -58], [18, -80]], ha: [[-9, -46], [9, -97]] }), mFold: mk(M, { over: [0, 1], el: [[-15, -62], [15, -62]], ha: [[5, -61], [-5, -58]] }), gFold: mk(G, { over: [0, 1], el: [[-13, -58], [13, -58]], ha: [[5, -58], [-5, -55]] }),
  mHeart: mk(M, { el: [[-13, -62], [17, -97]], ha: [[-10, -47], [23, -113]] }), gHeart: mk(G, { el: [[-16, -90], [12, -58]], ha: [[-22, -109], [10, -45]] }),
  mChest: mk(M, { over: [1], el: [[-13, -62], [15, -64]], ha: [[-13, -46], [-2, -69]] }), gChest: mk(G, { over: [1], el: [[-12, -58], [14, -60]], ha: [[-13, -44], [-2, -64]] }),
  mSky: mk(M, { el: [[-13, -62], [15, -93]], ha: [[-13, -46], [25, -110]] }), gSky: mk(G, { el: [[-12, -58], [14, -88]], ha: [[-13, -44], [23, -104]] }),
  gV: mk(G, { v: 1, el: [[-12, -58], [15, -88]], ha: [[-9, -46], [21, -106]] }), mFlag: mk(M, { flag: 1, el: [[-13, -62], [17, -86]], ha: [[-10, -48], [24, -100]] }),
  mJump: mk(M, { air: 16, kn: [[-13, -30], [13, -30]], ft: [[-19, -12], [19, -12]], el: [[-18, -88], [18, -88]], ha: [[-23, -108], [23, -108]] }), gJump: mk(G, { air: 16, kn: [[-11, -26], [11, -26]], ft: [[-16, -9], [16, -9]], el: [[-17, -84], [17, -84]], ha: [[-21, -103], [21, -103]] }),
  mSit: SM, gSit: SG, mSitL: mk(SM, { hd: [4, -57] }), gSitL: mk(SG, { hd: [-6, -53] }),
  mSitUp: mk(SM, { el: [[-19, -53], [19, -53]], ha: [[-23, -72], [23, -72]] }), gSitUp: mk(SG, { el: [[-17, -50], [17, -50]], ha: [[-21, -68], [21, -68]] }), gSitV: mk(SG, { v: 1, el: [[-11, -26], [15, -53]], ha: [[-13, -9], [21, -70]] }),
  mFall: mk(SM, { hd: [19, -53], sh: [[2, -43], [18, -37]], el: [[-6, -53], [27, -24]], ha: [[-14, -66], [31, -9]] }), gFall: mk(SG, { hd: [18, -49], sh: [[2, -40], [15, -35]], el: [[-5, -49], [23, -23]], ha: [[-12, -62], [27, -9]] }),
  mHelm: mk(M, { helm: 1, el: [[-18, -72], [18, -88]], ha: [[-26, -58], [24, -106]] }), gHelm: mk(G, { helm: 1, el: [[-17, -84], [16, -66]], ha: [[-23, -101], [25, -54]] })
};
var OUT = '#1F2421';
function r1(n) { return Math.round(n * 10) / 10; }
function body(p, x, y, s, fl, w, c) {
  var X = function (a) { return r1(x + (fl ? -a[0] : a[0]) * s) + ',' + r1(y + (a[1] - (p.air || 0)) * s); }, h = '';
  [[p.sh[0], p.el[0], p.ha[0], 6.4], [p.sh[1], p.el[1], p.ha[1], 6.4], [p.hp[0], p.kn[0], p.ft[0], 8], [p.hp[1], p.kn[1], p.ft[1], 8]].forEach(function (l) { h += '<polyline points="' + X(l[0]) + ' ' + X(l[1]) + ' ' + X(l[2]) + '" stroke-width="' + r1(l[3] * s + w) + '"/>'; });
  var t = p.g && !p.sit ? [p.sh[0], p.sh[1], [6, -52], [13, -26], [-13, -26], [-6, -52]] : [p.sh[0], p.sh[1], p.hp[1], p.hp[0]];
  h += '<polygon points="' + t.map(X).join(' ') + '" fill="' + c + '" stroke-width="' + r1(6 * s + w) + '"/>';
  if (p.g) h += '<polygon points="' + [[p.hd[0] - 5, p.hd[1]], [p.hd[0] - 6, p.hd[1] + 17], [p.hd[0] + 6, p.hd[1] + 17], [p.hd[0] + 5, p.hd[1]]].map(X).join(' ') + '" fill="' + c + '" stroke-width="' + r1(4 * s + w) + '"/>';
  if (p.v) h += '<path d="M' + X(p.ha[1]) + 'L' + X([p.ha[1][0] - 4, p.ha[1][1] - 11]) + 'M' + X(p.ha[1]) + 'L' + X([p.ha[1][0] + 5, p.ha[1][1] - 11]) + '" stroke-width="' + r1(3 * s + w) + '"/>';
  var e = X(p.hd).split(',');
  h += '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="' + r1(7.2 * s + w / 2) + '" fill="' + c + '" stroke="none"/>';
  if (p.hat) h += '<ellipse cx="' + e[0] + '" cy="' + r1(+e[1] - 4 * s) + '" rx="' + r1(14 * s + w / 2) + '" ry="' + r1(3.4 * s + w / 2) + '" fill="' + c + '" stroke="none"/>';
  return '<g fill="none" stroke="' + c + '" stroke-linecap="round" stroke-linejoin="round">' + h + '</g>';
}
function star(cx, cy, r) { var a = []; for (var i = 0; i < 10; i++) { var q = i % 2 ? r * .4 : r, t = -Math.PI / 2 + i * Math.PI / 5; a.push(r1(cx + q * Math.cos(t)) + ',' + r1(cy + q * Math.sin(t))); } return '<polygon points="' + a.join(' ') + '" fill="#FFD23F"/>'; }
function fig(f) {
  var n = f[0], x = f[1], y = f[2], s = f[3], fl = f[4], h = '';
  if (n === 'hug') {     // ôm từ phía sau
    h = body(P.m, x, y, s, 0, 4, OUT) + body(P.m, x, y, s, 0, 0, '#fff') + body(P.g, x + 1 * s, y + 3 * s, s * .92, 0, 4, OUT) + body(P.g, x + 1 * s, y + 3 * s, s * .92, 0, 0, '#fff');
    var arm = function (d) { return 'M' + r1(x + d * 13 * s) + ' ' + r1(y - 66 * s) + 'L' + r1(x + d * 14 * s) + ' ' + r1(y - 52 * s) + 'L' + r1(x - d * 2 * s) + ' ' + r1(y - 49 * s); }, d = arm(-1) + arm(1);
    return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' + h + '<path d="' + d + '" stroke="' + OUT + '" stroke-width="' + r1(6 * s + 4) + '"/><path d="' + d + '" stroke="#fff" stroke-width="' + r1(6 * s) + '"/></g>';
  }
  var p = P[n];
  if (p.air) h += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(16 * s) + '" ry="' + r1(3 * s) + '" fill="#000" fill-opacity=".35"/>';
  if (p.flag) { var hx = x + 24 * s, hy = y - 100 * s; h += '<path d="M' + r1(hx - 4 * s) + ' ' + r1(hy + 22 * s) + 'L' + r1(hx + 6 * s) + ' ' + r1(hy - 62 * s) + '" stroke="' + OUT + '" stroke-width="' + r1(3.4 * s) + '" stroke-linecap="round"/><path d="M' + r1(hx + 6 * s) + ' ' + r1(hy - 60 * s) + 'q' + r1(14 * s) + ' ' + r1(-7 * s) + ' ' + r1(28 * s) + ' 0t' + r1(26 * s) + ' 0l' + r1(-4 * s) + ' ' + r1(34 * s) + 'q' + r1(-14 * s) + ' ' + r1(7 * s) + ' ' + r1(-27 * s) + ' 0t' + r1(-26 * s) + ' 0z" fill="#DA251D" stroke="#fff" stroke-width="1.5"/>' + star(hx + 31 * s, hy - 43 * s, 10 * s); }
  h += body(p, x, y, s, fl, 4, OUT) + body(p, x, y, s, fl, 0, '#fff');
  if (p.over) p.over.forEach(function (i) {        // tay nằm trước ngực: vẽ lại cho nổi
    var q = [p.sh[i], p.el[i], p.ha[i]].map(function (a) { return r1(x + (fl ? -a[0] : a[0]) * s) + ' ' + r1(y + a[1] * s); }), d = 'M' + q.slice(1).join('L');
    h += '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke="' + OUT + '" stroke-width="' + r1(6 * s + 3) + '"/><path d="M' + q.join('L') + '" stroke="#fff" stroke-width="' + r1(6 * s) + '"/></g>';
  });
  if (p.helm) { var c = [x + (fl ? -p.hd[0] : p.hd[0]) * s, y + p.hd[1] * s], q = 9.5 * s; h += '<path d="M' + r1(c[0] - q) + ' ' + r1(c[1] + 1) + 'a' + r1(q) + ' ' + r1(q) + ' 0 0 1 ' + r1(2 * q) + ' 0z" fill="#C2471A" stroke="' + OUT + '" stroke-width="2"/>'; }
  return h;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function svg(c, h, mini) {
  h = h || 469; var o = '';
  if (!mini) o += '<path d="M125 0V' + h + 'M250 0V' + h + 'M0 ' + r1(h / 3) + 'H375M0 ' + r1(h * 2 / 3) + 'H375" stroke="#fff" stroke-opacity=".32"/>';
  if (c.x) o += c.x;
  if (c.line) o += '<path d="' + c.line + '" fill="none" stroke="#1F2421" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/><path d="' + c.line + '" fill="none" stroke="#FFD23F" stroke-width="4.5" stroke-dasharray="3 9" stroke-linecap="round"/>';
  (c.f || []).forEach(function (f) { o += fig(f); });
  if (c.y) o += c.y;
  if (!mini) {
    (c.lab || []).forEach(function (l) { var w = l[2].length * 7.9 + 20; o += '<rect x="' + l[0] + '" y="' + l[1] + '" width="' + r1(w) + '" height="30" rx="9" fill="#1F2421" fill-opacity=".88"/><text x="' + r1(l[0] + w / 2) + '" y="' + (l[1] + 20.5) + '" text-anchor="middle" font-size="15" font-weight="600" fill="#fff">' + esc(l[2]) + '</text>'; });
    (c.tag || []).forEach(function (t) { o += '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="15" fill="#C2471A" stroke="#fff" stroke-width="2.5"/><text x="' + t[0] + '" y="' + (t[1] + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">' + t[2] + '</text>'; });
  }
  return '<svg viewBox="0 0 375 ' + h + '" aria-hidden="true">' + o + '</svg>';
}
/* cả đoàn 8 người: nam nữ xen kẽ */
function row(a, b, xs, y, s) { return xs.map(function (x, i) { return [i % 2 ? b : a, x, typeof y === 'number' ? y : y[i], typeof s === 'number' ? s : s[i]]; }); }
var X8 = [27, 73, 119, 165, 211, 257, 303, 349], SPLIT = [26, 66, 106, 146, 238, 278, 318, 352];
var BOAT = '<path d="M20 469Q100 392 187 372Q275 392 355 469Z" fill="#6B4A2F" stroke="#1F2421" stroke-width="3"/><path d="M62 469Q120 410 187 394Q255 410 313 469Z" fill="#8A6443"/><path d="M187 394V469M130 420V469M245 420V469" stroke="#6B4A2F" stroke-width="2"/>';
var HEART = function (x, y, k) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 8C-14 -3 -9 -14 -1 -8 0 -7 0 -7 0 -6 0 -7 0 -7 1 -8 9 -14 14 -3 0 8z" fill="#E5383B" stroke="#fff" stroke-width="1.5"/>'; };

var POSES = {};   // hình vẽ xếp chỗ cho cả đoàn (không bắt buộc). Ví dụ đầy đủ: D:/HUNG/APP/ha-giang/www/poses.js

/* ---------- ẢNH và VIDEO MẪU theo từng nơi ----------
   Khóa là id điểm dừng trong data.js. Mỗi mẫu:
   { k: 'minh' | 'doi' | 'nhom' | 'canh', t: 'Tên ngắn', s: ['bước 1', 'bước 2', 'bước 3'], n: 'ghi chú, có thể để trống',
     img: 'khóa ảnh trong SAMPLE_PHOTOS', h: chiều cao khi rộng 375 }     (ảnh, xem được khi mất mạng: photos/h-<img>.webp)
     hoặc vid: 'nguoidang/video/1234567890123456789'                       (video TikTok, cần mạng)
   Ảnh chưa rõ đúng chỗ: ghi n có cụm "không ghi rõ" để app hiện "Gợi ý cho ...". */
var SAMPLES = {
'bamu': [
  {"k": "minh", "t": "Bên hồ sen", "img": "bamu1", "h": 469, "s": ["Đứng ở góc hồ, người hơi nghiêng về phía cổng.", "Hai tay chụm trước bụng, cười nhẹ.", "Người chụp lùi xa, lấy cả hồ và cổng."], "n": "Ảnh chụp ban ngày. Buổi tối cổng có đèn, nhờ thêm đèn điện thoại rọi vào mặt."},
  {"k": "doi", "t": "Chung một chiếc ô", "img": "bamu2", "h": 255, "s": ["Ngồi trên bờ hồ, vai sát vai.", "Một người cầm ô che cả hai.", "Đặt máy ngang tầm mắt, hồ và cổng nằm phía sau."], "n": "Hợp với trời mưa."},
  {"k": "minh", "t": "Ngồi trước cửa đỏ", "img": "bamu3", "h": 469, "s": ["Ngồi trên bậc thềm, người hơi nghiêng.", "Quay mặt nhìn sang bên, tay để trên gối.", "Người chụp lùi xa, để cửa đỏ ở giữa ảnh."], "n": ""}
],
'chuacau': [
  {"k": "doi", "t": "Dựa lan can", "img": "cau1", "h": 254, "s": ["Đứng cạnh lan can cầu nhỏ, quay mặt vào nhau.", "Nhìn nhau và cười.", "Lấy từ đùi lên, để Chùa Cầu ở giữa hai người."], "n": "Ảnh chụp lúc trời còn sáng."},
  {"k": "minh", "t": "Cầm nón lá", "img": "cau2", "h": 250, "s": ["Đứng trên lối đá cạnh chân cầu.", "Một tay giữ nón ngang hông.", "Người chụp đứng xa, lấy trọn mái cầu."], "n": "Ảnh chụp lúc trời còn sáng."}
],
'anhoi': [
  {"k": "minh", "t": "Giữa khung cổng cầu", "img": "song1", "h": 255, "s": ["Đứng giữa cầu, ngay dưới biểu tượng tròn.", "Giơ hai tay chạm biểu tượng.", "Người chụp ngồi thấp, để sông ở phía sau."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "doi", "t": "Ôm bên sông", "img": "song2", "h": 469, "s": ["Đứng sát mép đường, ôm từ phía sau.", "Hai người nhìn nhau.", "Lấy từ đùi lên, để dãy nhà vàng mờ phía sau."], "n": ""},
  {"k": "canh", "t": "Nhà cổ lên đèn", "img": "song3", "h": 469, "s": ["Đứng bên kia đường, giữ máy dọc.", "Chụp lúc trời còn xanh, vừa lên đèn.", "Lấy đủ hai tầng nhà và tán cây."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."}
],
'chodem': [
  {"k": "minh", "t": "Với tay chọn đèn", "img": "cho2", "h": 469, "s": ["Đứng nghiêng, một chân bước lên trước.", "Với hai tay chạm chiếc đèn trên cao, mắt nhìn theo tay.", "Lấy cả người, để đèn lấp kín phía sau."], "n": ""},
  {"k": "minh", "t": "Đứng giữa đèn lồng", "img": "cho1", "h": 250, "s": ["Đứng sát sạp, hai bên đều có đèn.", "Chắp tay trước ngực, cười.", "Giữ máy ngang, lấy từ đùi lên."], "n": ""},
  {"k": "doi", "t": "Cùng chọn đèn", "img": "cho3", "h": 469, "s": ["Một người giơ tay chỉ chiếc đèn.", "Người kia nhìn theo và cười.", "Lấy cả người, đèn lấp kín phía sau."], "n": ""},
  {"k": "doi", "t": "Khoe hai chiếc đèn", "img": "cho4", "h": 469, "s": ["Mỗi người cầm một đèn nhỏ, đưa về phía máy.", "Một người ghé má vào người kia.", "Lấy nét vào mặt, đèn phía trước hơi mờ."], "n": ""},
  {"k": "doi", "t": "Nắm tay đi dạo", "img": "cho5", "h": 257, "s": ["Đi giữa đường, tay nắm tay.", "Nhìn nhau, bước chậm.", "Người chụp đi lùi phía trước, chụp liên tục."], "n": ""}
],
'thuyen': [
  {"k": "doi", "t": "Thả hoa đăng", "img": "thuyen1", "h": 248, "s": ["Ngồi cạnh nhau ở mạn thuyền.", "Một người thả đèn, người kia nhìn theo.", "Lấy ánh đèn trên sông làm nền."], "n": "Ngồi yên, đừng nhoài người ra khỏi thuyền."},
  {"k": "doi", "t": "Hẹn hò trên thuyền", "vid": "rbedz/video/7335396763169295621", "s": ["Ngồi cạnh nhau giữa thuyền, mặc áo phao.", "Tựa đầu vào nhau.", "Nhờ người chèo thuyền cầm máy giúp."], "n": ""}
],
'chuacau2': [
  {"k": "canh", "t": "Chùa Cầu ngày mưa", "img": "cau6", "h": 281, "s": ["Đứng giữa cầu nhỏ, nhìn thẳng vào Chùa Cầu.", "Giữ máy ngang, để cầu ở chính giữa.", "Lấy cả mặt nước để có bóng soi."], "n": "Đây là ảnh chụp đúng lúc trời mưa."},
  {"k": "minh", "t": "Che ô giấy", "img": "cau3", "h": 469, "s": ["Đứng trên lối đá, vai hơi nghiêng.", "Một tay cầm ô ngang vai, một tay đặt trước bụng.", "Lấy cả người, để cầu mờ phía sau."], "n": ""},
  {"k": "doi", "t": "Đội nón cạnh nhau", "img": "cau4", "h": 469, "s": ["Đứng sát vai, người cao đứng sau một chút.", "Nắm tay trước bụng, nhìn vào máy.", "Lấy từ gối lên, cầu nằm ngang vai."], "n": ""},
  {"k": "nhom", "t": "Cả nhóm cầm nón", "img": "cau5", "h": 246, "s": ["Đứng thành hàng trên lối đá, vai sát vai.", "Mỗi người giữ nón trước bụng.", "Người chụp lùi xa, lấy cả tường đỏ."], "n": ""}
],
'hem': [
  {"k": "minh", "t": "Giữa hai bức tường", "img": "hem1", "h": 469, "s": ["Đứng giữa hẻm, một tay chạm tường.", "Tay kia giữ nón ngang hông.", "Đặt máy ngang ngực, để hai tường chụm về giữa."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "minh", "t": "Bước ngang đầu hẻm", "img": "hem2", "h": 469, "s": ["Đi ngang qua đầu hẻm, bước dài.", "Mắt nhìn thẳng phía trước.", "Người chụp đứng sâu trong hẻm, chụp liên tục."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "minh", "t": "Che ô trong suốt", "img": "mua1", "h": 469, "s": ["Đứng nghiêng giữa phố, mặt quay về máy.", "Một tay cầm ô trong suốt ngả ra sau vai.", "Lấy trọn ngôi nhà và dãy đèn lồng đỏ."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào. Hợp với trời mưa."},
  {"k": "doi", "t": "Chung ô trong mưa", "img": "hem3", "h": 469, "s": ["Đứng quay mặt vào nhau dưới một chiếc ô.", "Một người cầm ô, hai người nhìn nhau.", "Người chụp ngồi thấp để lấy bóng trên đường ướt."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào. Hợp với trời mưa."},
  {"k": "doi", "t": "Đi giữa phố ướt", "img": "hem4", "h": 242, "s": ["Nắm tay đi về phía máy.", "Bước chậm, nhìn nhau.", "Đứng xa, lấy cả hai dãy nhà."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "doi", "t": "Dọc bức tường vàng", "img": "hem5", "h": 250, "s": ["Đi sát chân tường, cùng một hướng.", "Người đi trước quay lại nhìn người sau.", "Đứng bên kia đường, để tường chiếm gần hết ảnh."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "canh", "t": "Phố ướt soi bóng", "img": "mua2", "h": 469, "s": ["Đứng sát lề, giữ máy dọc.", "Hạ máy thấp để lấy mặt đường bóng nước.", "Để dãy nhà chạy xéo vào trong ảnh."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "canh", "t": "Đèn lồng trong mưa", "img": "mua3", "h": 250, "s": ["Tìm đèn lồng treo trước nền tối.", "Đứng dưới hiên, chạm vào đèn để lấy nét.", "Bật đèn flash để thấy rõ hạt mưa."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."}
],
'phuckien': [
  {"k": "canh", "t": "Sân trong hội quán", "img": "pk2", "h": 281, "s": ["Đứng giữa sân, nhìn thẳng vào cửa chính.", "Giữ máy thật ngang.", "Để hai chậu cây cân hai bên."], "n": "Nơi thờ cúng: chụp cảnh là đẹp nhất, đừng chụp người đang khấn."}
],
'cafe': [
  {"k": "doi", "t": "Ngó ra cửa sổ", "img": "mo1", "h": 250, "s": ["Một người ngồi dưới cửa sổ, ngước lên.", "Người kia ngó đầu ra, nhìn xuống.", "Lấy cả bảng chữ và chùm đèn lồng."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "doi", "t": "Đứng hai bên bảng chữ", "img": "mo2", "h": 250, "s": ["Mỗi người đứng một bên bảng chữ.", "Nhìn nhau và cười.", "Giữ máy ngang, lấy từ đùi lên."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."}
],
'faifo': [
  {"k": "doi", "t": "Cùng nhìn mái ngói", "img": "mai1", "h": 260, "s": ["Đứng cạnh lan can, người sau đặt tay lên vai người trước.", "Một người chỉ ra xa, một người cười.", "Để mái ngói chiếm nửa ảnh."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "doi", "t": "Nắm tay trên sân thượng", "img": "mai2", "h": 250, "s": ["Đứng cạnh lan can, nắm tay nhau.", "Một người nhìn máy, một người nhìn người kia.", "Lấy từ đùi lên, mái ngói phía sau."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."},
  {"k": "doi", "t": "Ôm nhau", "img": "mai3", "h": 250, "s": ["Ôm nhau cạnh lan can.", "Nhắm mắt, chạm trán.", "Để máy hơi cao để thấy nhiều mái ngói."], "n": "Tác giả chỉ ghi Hội An, không ghi rõ đúng chỗ nào."}
]
};

/* ---------- TREND ----------
   { id, t: 'Tên', at: [id điểm dừng], w: 'Hợp với ai', v: '3,2 triệu' (lượt xem) hoặc vt: '249 nghìn lượt thích', vid, img: id điểm có ảnh lớn,
     hoặc h: 'khóa ảnh mẫu', far: 1 nếu video quay nơi khác, s: 3 bước, n: ghi chú } */
var TRENDS = [
  {"id": "mua", "t": "Hội An ngày mưa", "at": ["chuacau2", "hem", "phuckien"], "w": "Hợp với đúng thời tiết chuyến này", "vt": "2,7 nghìn lượt thích", "vid": "mimidressly/video/7500221482765765895", "img": "chuacau2", "s": ["Quay từ phía sau: hai người che ô đi trong phố.", "Chuyển cảnh nhanh theo nhạc.", "Kết bằng một ảnh cầm ô thật đẹp."], "n": ""},
  {"id": "meo", "t": "5 mẹo chụp ảnh Hội An", "at": ["hem"], "w": "Hợp với nhóm bạn", "vt": "6,8 nghìn lượt thích", "vid": "jaynitravel/video/7383645818147900688", "img": "hem", "s": ["Xem trước ở nhà, chọn một mẹo bạn thích.", "Tìm bức tường vàng có giàn hoa giấy.", "Đứng sát nhau, giơ tay chào máy."], "n": ""},
  {"id": "vlog", "t": "Vlog một ngày ở Hội An", "at": ["chuacau2", "faifo"], "w": "Hợp với quay một mình", "vt": "35,7 nghìn lượt thích", "vid": "_trinhhavi_/video/7624114985181957397", "img": "chuacau2", "s": ["Mỗi điểm quay một đoạn 3 giây.", "Xen cảnh đi, cảnh ăn và cảnh phố.", "Tối về ghép lại, thêm giọng kể."], "n": ""},
  {"id": "fromhoian", "t": "Bảng From Hoi An with love", "at": ["cafe"], "w": "Hợp với hai người", "vt": "3,4 nghìn lượt thích", "vid": "foodinsoul.vn/video/7405917237514669329", "img": "cafe", "s": ["Đứng bên kia đường, lấy cả quán.", "Đợi một chiếc xe đạp đi ngang.", "Lia máy chậm tới bảng chữ."], "n": ""},
  {"id": "tuongden", "t": "Bức tường đèn lồng", "at": ["chodem"], "w": "Hợp với quay cảnh", "vt": "1 nghìn lượt thích", "vid": "isobelslater/video/7421585588995820833", "img": "chodem", "s": ["Đứng sát sạp đèn, giữ máy dọc.", "Lia chậm từ dưới lên.", "Giữ yên 2 giây ở cuối."], "n": "Video mẫu quay ban ngày."},
  {"id": "hoadang", "t": "Đi thuyền thả hoa đăng", "at": ["thuyen"], "w": "Hợp với hai người", "vt": "5,7 nghìn lượt thích", "vid": "hachireview74/video/7500450101370817800", "img": "thuyen", "s": ["Quay từ lúc bước lên thuyền.", "Quay gần bàn tay thả đèn xuống nước.", "Kết bằng cảnh sông đầy đèn."], "n": "Mưa to hoặc có dông thì đừng đi."}
];
window.POSE = { svg: svg, P: POSES, T: TRENDS, S: SAMPLES };
})();
