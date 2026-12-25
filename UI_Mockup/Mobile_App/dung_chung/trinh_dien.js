/* Bộ chạy của bản dựng thử Mobile BPBĐ.
   - Đăng ký phần: mỗi tệp phan/<mã>.js gọi MB.phan({...}) một lần.
   - Trang xem: liệt kê mọi màn theo phần, lọc một phần bằng ?phan=II.04.
   - Chế độ bấm thử như ứng dụng: ?demo=<mã màn>.
   - Lớp phủ hệ thống: danh sách chọn, lịch, chọn tệp, chụp ảnh, xem tệp, quét mã, gọi điện, chia sẻ, hộp xác nhận.
   Tệp này do người phụ trách khung sửa. BA của từng phần chỉ dùng các hàm MB.* ghi trong README.md. */
'use strict';
var MB = { app: null, ds_phan: [], man: {}, tt: {}, loi: [], hen: [],
  DM: { mo: false, cur: null, ngan: [], gon: false, hot: [], toast: null, gt: {} } };

/* ---------- Khai báo ứng dụng và phần ---------- */
/* cfg = { ma: 'kh'|'cb', ten, dau (màn đầu tiên), tab: [[icon, chữ, mã màn]], thongBao (mã màn Thông báo), thuTu: [mã phần theo thứ tự], moTa } */
MB.ungDung = function (cfg) {
  MB.app = cfg; VE_APP = cfg.ma; TAB = cfg.tab.map(function (t) { return [t[0], t[1]]; });
};
/* p = { ma, ten, uc: [[mã UC, tên UC]], nguon: [chữ], ghi: [chữ], ba, them (phần bổ sung, không có UC), man: [màn] }
   màn = { ma, ten, uc, ghi: [], ve: function (tt) {...}, bam: [[vùng, chữ, đích, nhãn, ghi đích]], sau: function (scr, tt) {}, cha, an, them } */
MB.phan = function (p) {
  var tep = document.currentScript ? decodeURIComponent(document.currentScript.src.split('?')[0].split('/').slice(-3).join('/')) : '';
  p.tep = tep;
  if (!p.ma || !p.man) { MB.loi.push('Tệp ' + tep + ': thiếu mã phần hoặc danh sách màn.'); return; }
  p.man.forEach(function (m) {
    if (!m.ma || typeof m.ve !== 'function') { MB.loi.push('Phần ' + p.ma + ': màn thiếu mã hoặc hàm ve.'); return; }
    if (MB.man[m.ma]) { MB.loi.push('Mã màn ' + m.ma + ' bị trùng (' + p.ma + ' và ' + MB.man[m.ma].p.ma + ').'); return; }
    m.ghi = m.ghi || []; m.bam = m.bam || [];
    MB.man[m.ma] = { m: m, p: p };
  });
  MB.ds_phan.push(p);
};
MB.cacPhan = function () {
  var tt = (MB.app && MB.app.thuTu) || [];
  return MB.ds_phan.slice().sort(function (a, b) {
    var i = tt.indexOf(a.ma), j = tt.indexOf(b.ma);
    return (i < 0 ? 999 : i) - (j < 0 ? 999 : j);
  });
};
MB.dsMan = function () { var r = []; MB.cacPhan().forEach(function (p) { p.man.forEach(function (m) { if (!m.an && MB.man[m.ma]) r.push(m.ma); }); }); return r; };
function mbGoc() { var g = MB.app.tab.map(function (t) { return t[2]; }); g.push(MB.app.dau); return g; }

/* ---------- Tiện ích ---------- */
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function gio() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
MB.sau = function (fn, ms) { MB.hen.push(setTimeout(fn, ms)); };
MB.scr = function () { return document.getElementById('dmScr'); };
MB.$ = function (sel) { var s = MB.scr(); return s ? s.querySelector(sel) : null; };
MB.$$ = function (sel) { var s = MB.scr(); return s ? [].slice.call(s.querySelectorAll(sel)) : []; };
/* Đọc giá trị ô theo nhãn (chữ đầu của nhãn) trên màn đang mở */
MB.giaTri = function (nhan) {
  var r = '';
  MB.$$('.fl').forEach(function (fl) {
    var n = fl.querySelector('.fl-n'); if (!n || r) return;
    if (n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) {
      var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)');
      r = o ? o.value.trim() : (s ? s.textContent.trim() : '');
    }
  });
  return r;
};

/* ---------- Điều hướng ---------- */
MB.di = function (k, huong) {
  k = String(k);
  if (!MB.man[k]) { MB.bao('Chưa có màn ' + k + '.'); console.warn('Chưa có màn', k); return; }
  mbLuuGt();
  if (mbGoc().indexOf(k) >= 0) MB.DM.ngan = [k];
  else { var i = MB.DM.ngan.indexOf(k); if (i >= 0) MB.DM.ngan = MB.DM.ngan.slice(0, i + 1); else MB.DM.ngan.push(k); }
  MB.DM.cur = k; mbVe(huong === undefined ? 1 : huong);
};
MB.lui = function () {
  var D = MB.DM;
  if (D.ngan.length > 1) { D.ngan.pop(); D.cur = D.ngan[D.ngan.length - 1]; }
  else { var c = MB.man[D.cur].m.cha; if (!c || !MB.man[c]) return; D.cur = String(c); D.ngan = [D.cur]; }
  mbVe(-1);
};
MB.nhay = function (k) { k = String(k); if (!MB.man[k]) return; mbBen(false); MB.DM.ngan = [k]; MB.DM.cur = k; mbVe(0); };
MB.ve = function () { mbLuuGt(); mbVe(-2); };
MB.lamLai = function () { MB.tt = {}; MB.DM.gt = {}; MB.nhay(MB.app.dau); };
/* Vẽ một màn khác làm nền (ví dụ hộp xác nhận đè lên màn Cá nhân) */
MB.veMan = function (k, tt) { var x = MB.man[k]; if (!x) return ''; try { return x.m.ve(tt || MB.tt); } catch (e) { return ''; } };
/* Vẽ màn k nhưng thay phần thân, dùng cho trạng thái đang tải, mất kết nối: MB.thayThan('II.10-01', dangTai()) */
MB.thayThan = function (k, than) { var d = document.createElement('div'), b; d.innerHTML = MB.veMan(k); b = d.querySelector('.body'); if (b) b.innerHTML = than; return d.innerHTML; };
/* Đăng xuất: xóa trạng thái phiên, giữ thiết lập của máy (đăng nhập sinh trắc học), về màn đăng nhập */
MB.dangXuat = function () { var g = { sinhTrac: MB.tt.sinhTrac, hoiSinhTrac: MB.tt.hoiSinhTrac }; MB.tt = g; MB.DM.gt = {}; MB.DM.ngan = []; MB.di(MB.app.dau, 0); MB.bao('Đăng xuất thành công.'); };

/* Giữ giá trị đã nhập khi quay lại màn trước */
function mbOGt(scr) { return [].filter.call(scr.querySelectorAll('.body .ip, .body .ck, .body .seg, .body .chips, .body .kt-ds'), function (e) { return e.classList.contains('kt-ds') || !e.closest('.kt-ds'); }); }
/* Các tệp trong một khối tài liệu: [[tên tệp, dung lượng, tên tài liệu (khi khối có ô này)]] */
MB.docTep = function (goc) {
  return [].map.call(goc.querySelectorAll('.tep-r'), function (r) {
    var o = r.parentNode.classList.contains('tep-o') && r.parentNode.querySelector('.fl input'), t = [r.dataset.tep, r.dataset.dl];
    if (o) t.push(o.value.trim()); else if (r.dataset.ten !== undefined) t.push(r.dataset.ten);
    return t;
  });
};
function mbLuuGt() {
  var scr = MB.scr(); if (!scr || !MB.DM.cur) return;
  MB.DM.gt[MB.DM.cur] = mbOGt(scr).map(function (e) {
    if (e.classList.contains('ip')) { var o = e.querySelector('input, textarea'), s = e.querySelector(':scope > span'); return o ? ['o', o.value] : (s && !s.classList.contains('ph') ? ['s', s.textContent] : ['']); }
    if (e.classList.contains('ck')) return ['c', !!e.querySelector('.fa-square-check')];
    if (e.classList.contains('kt-ds')) return ['t', MB.docTep(e), !e.querySelector('.tep-r .fa-eye')];
    var on = [].indexOf.call(e.children, e.querySelector('.on')); return ['g', on];
  });
}
function mbTraGt(scr) {
  var l = MB.DM.gt[MB.DM.cur], ds = mbOGt(scr); if (!l || l.length !== ds.length) return;
  ds.forEach(function (e, i) {
    var v = l[i]; if (!v || !v[0]) return;
    if (v[0] === 'o') { var o = e.querySelector('input, textarea'); if (o) o.value = v[1]; else if (v[1]) mbDatChu(e, v[1]); }
    else if (v[0] === 's') mbDatChu(e, v[1]);
    else if (v[0] === 'c') { var ic = e.querySelector('i'); if (ic) ic.className = v[1] ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; }
    else if (v[0] === 't') { e.innerHTML = cacDongTep(v[1], v[2], !!e.closest('.khoi-tep[data-co-ten]')); e.style.display = v[1].length ? '' : 'none'; }
    else if (v[0] === 'g' && v[1] >= 0) { [].forEach.call(e.children, function (x, j) { mbChonDoan(e, x, j === v[1]); }); }
  });
}
MB.xoaGt = function (k) { delete MB.DM.gt[k || MB.DM.cur]; };
function mbChonDoan(cha, x, on) {
  x.classList.toggle('on', on);
  if (cha.classList.contains('seg')) { var c = x.querySelector('.sg-ck'); if (on && !c) x.insertAdjacentHTML('afterbegin', '<i class="fa-solid fa-check sg-ck"></i>'); if (!on && c) c.remove(); }
}

/* ---------- Thông báo nhỏ: chỉ dùng cho kết quả thao tác (Đã lưu, Đã gửi...), không dùng thay màn ---------- */
MB.bao = function (t) { MB.DM.toast = { t: t, het: Date.now() + 2400 }; mbVeToast(); };
function mbVeToast() {
  var scr = MB.scr(); if (!scr || !MB.DM.toast) return;
  var cu = scr.querySelector('.toast'); if (cu) cu.remove();
  var con = MB.DM.toast.het - Date.now(); if (con <= 0) { MB.DM.toast = null; return; }
  var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = MB.DM.toast.t; scr.appendChild(el);
  setTimeout(function () { if (el.parentNode) el.remove(); }, con);
}

/* ---------- Kiểm trường bắt buộc, báo ngay dưới ô [MSG-ERR-VAL-001] ---------- */
function mbBoLoi(ip) { ip.classList.remove('err'); var e = ip.parentNode.querySelector('.er'); if (e) e.remove(); }
MB.kiem = function (vung) {
  var goc = vung || MB.scr(), dau = null;
  goc.querySelectorAll('.fl').forEach(function (fl) {
    if (!fl.querySelector('.fl-n .sao-bb') || fl.offsetParent === null) return;
    var ip = fl.querySelector('.ip'); if (!ip) return;
    var o = ip.querySelector('input, textarea'), trong = o ? !o.value.trim() : !!ip.querySelector('span.ph');
    if (!trong) return;
    dau = dau || ip; ip.classList.add('err');
    if (!fl.querySelector('.er')) ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Đây là trường bắt buộc</div>');
  });
  goc.querySelectorAll('.khoi-tep[data-bb]').forEach(function (k) {
    if (k.offsetParent === null || k.querySelector('.kt-ds .row')) return;
    if (!k.querySelector('.er')) k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Đây là trường bắt buộc</div>');
    dau = dau || k;
  });
  if (dau) dau.scrollIntoView({ block: 'center', behavior: 'smooth' });
  return !dau;
};
/* Báo một câu lỗi dưới ô có nhãn cho trước; luôn trả về false để viết «return MB.baoLoi(...)» */
MB.baoLoi = function (nhan, chu, vung) {
  var goc = vung || MB.scr();
  var fl = [].filter.call(goc.querySelectorAll('.fl'), function (f) {
    var n = f.querySelector('.fl-n'); return f.offsetParent !== null && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan;
  })[0];
  var ip = fl && fl.querySelector('.ip'); if (!ip) return false;
  var cu = fl.querySelector('.er'); if (cu) cu.remove();
  ip.classList.add('err');
  ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  var o = ip.querySelector('input, textarea'); if (o) o.focus();
  ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
  return false;
};
/* Nối hai ô của oDiaBan: đổi Tỉnh thì nạp lại Phường/Xã, đổi Quốc gia thì chuyển giữa chọn danh mục và nhập tự do */
MB.noiDiaBan = function (scr, nhanQg, dm) {
  var vn = scr.querySelector('.dc-vn'), nn = scr.querySelector('.dc-nn'), ip = vn.querySelectorAll('.ip');
  function datXa(tinh) {
    ip[1].dataset.ds = JSON.stringify(dm[tinh] || []);
    var s = ip[1].querySelector(':scope > span'); s.className = 'ph'; s.textContent = tinh ? 'Chọn Phường/Xã' : 'Vui lòng chọn Tỉnh/Thành phố trước';
  }
  ip[0].addEventListener('mb-doi', function (e) { datXa(e.detail); });
  [].forEach.call(scr.querySelectorAll('.fl'), function (fl) {
    var n = fl.querySelector('.fl-n'); if (!n || n.firstChild.textContent !== nhanQg) return;
    fl.querySelector('.ip').addEventListener('mb-doi', function (e) {
      var la = e.detail === 'Việt Nam'; vn.style.display = la ? '' : 'none'; nn.style.display = la ? 'none' : '';
      var s = ip[0].querySelector(':scope > span'); if (!la) { s.className = 'ph'; s.textContent = 'Chọn Tỉnh/Thành phố'; datXa(''); }
      else [].forEach.call(nn.querySelectorAll('input'), function (o) { o.value = ''; });
    });
  });
};
/* Kiểm định dạng dùng chung: Email, Số điện thoại, độ phức tạp của mật khẩu */
/* Kiểm độ dài: ds = [[nhãn ô, số ký tự tối đa], ...]; ô vượt quá thì báo lỗi dưới ô, trả về false */
MB.kiemDai = function (ds, vung) {
  var ok = true, goc = vung || MB.scr();
  ds.slice().reverse().forEach(function (d) {
    var fl = [].filter.call(goc.querySelectorAll('.fl'), function (f) { var n = f.querySelector('.fl-n'); return f.offsetParent !== null && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === d[0]; })[0];
    var o = fl && fl.querySelector('input, textarea');
    if (o && o.value.trim().length > d[1]) ok = MB.baoLoi(d[0], d[0] + ' vượt quá độ dài cho phép.', goc);
  });
  return ok;
};
/* Kiểm năm ô của oThoiDiem(): khoảng giá trị, ngày có trong tháng, không lớn hơn ngày hiện tại (nay dạng 20261222).
   Câu lỗi đặt cả dòng dưới hàng ô vì ô hẹp; ô để trống do MB.kiem() báo */
MB.kiemThoiDiem = function (vung, nay) {
  var g = (vung || MB.scr()).querySelector('.g-td'); if (!g || g.offsetParent === null) return true;
  var ip = [].slice.call(g.querySelectorAll('.ip')), so = ip.map(function (x) { var o = x.querySelector('input'), s = x.querySelector(':scope > span:not(.ph)'); return (o ? o.value : s ? s.textContent : '').trim(); });
  var ok = true, hang = g.querySelectorAll('.td-h');
  function xoa() { [].forEach.call(g.querySelectorAll('.td-er'), function (e) { e.remove(); }); ip.forEach(function (x) { if (!x.parentNode.querySelector('.er')) x.classList.remove('err'); }); }
  function loi(ds, h, chu) {
    ds.forEach(function (i) { ip[i].classList.add('err'); }); if (ok) ip[ds[0]].scrollIntoView({ block: 'center', behavior: 'smooth' }); ok = false;
    var sau = hang[h]; while (sau.nextElementSibling && sau.nextElementSibling.classList.contains('td-er')) sau = sau.nextElementSibling;
    sau.insertAdjacentHTML('afterend', '<div class="er td-er" style="margin:-6px 0 10px"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }
  xoa();
  [[0, 0, 23, 'Giờ không hợp lệ (0-23).', 0], [1, 0, 59, 'Phút không hợp lệ (0-59).', 0], [2, 1, 31, 'Ngày không hợp lệ (1-31).', 1], [3, 1, 12, 'Tháng không hợp lệ (1-12).', 1], [4, 1900, +String(nay).slice(0, 4), 'Năm không hợp lệ.', 1]].forEach(function (k) {
    if (so[k[0]] !== '' && (!/^\d+$/.test(so[k[0]]) || +so[k[0]] < k[1] || +so[k[0]] > k[2])) loi([k[0]], k[4], k[3]);
  });
  if (ok && so[2] && so[3] && so[4]) {
    if (+so[2] > new Date(+so[4], +so[3], 0).getDate()) loi([2], 1, 'Ngày không hợp lệ với tháng, năm đã nhập.');
    else if (+so[4] * 10000 + +so[3] * 100 + +so[2] > +nay) loi([2, 3, 4], 1, 'Ngày nhập vào không được lớn hơn ngày hiện tại');
  }
  if (!ok) g.addEventListener('input', xoa, { once: true });
  return ok;
};
MB.laEmail = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s); };
MB.laSdt = function (s) { return /^(0|\+)\d{7,14}$/.test(String(s).replace(/\s/g, '')); };
MB.laMk = function (s) { return s.length >= 8 && s.length <= 20 && /[A-Z]/.test(s) && /[a-z]/.test(s) && /\d/.test(s) && /[^A-Za-z0-9]/.test(s); };

/* ---------- Lớp phủ hệ thống ---------- */
function mbPhu(html, lop) {
  var scr = MB.scr(), d = document.createElement('div'); d.className = 'lop' + (lop ? ' ' + lop : ''); d.innerHTML = html; scr.appendChild(d);
  var dim = d.querySelector('.dim'); if (dim) dim.addEventListener('click', function (e) { e.stopPropagation(); MB.dong(); });
  return d;
}
MB.dong = function () { var l = MB.$$('.lop'); if (l.length) l[l.length - 1].remove(); };
/* Vùng chạm tối thiểu: 44 × 44 trên iOS, 48 × 48 trên Android (README, quy tắc 5t). Phần tử nhỏ hơn được nới vùng chạm ra khoảng trống
   chung quanh, không chồng lên phần tử bấm được bên cạnh; hình nhìn thấy giữ nguyên. Trả danh sách vùng chạm thật để rà soát. */
function mbVungCham(scr) {
  if (!scr || !scr.offsetWidth) return [];
  var T = AND() ? 48 : 44, s = scr.getBoundingClientRect(), z = s.width / scr.offsetWidth, lop = [].slice.call(scr.querySelectorAll('.lop')).pop();
  var ds = [].filter.call((lop || scr).querySelectorAll('[data-tt]'), function (e) { return e.offsetParent; }).map(function (e) {
    var r = e.getBoundingClientRect(), o = { e: e, t: (r.top - s.top) / z, d: (r.bottom - s.top) / z, tr: (r.left - s.left) / z, p: (r.right - s.left) / z, ct: -1e4, cd: 1e4 };
    /* Khung cha cắt phần tràn (dải đầu trang, dải nút lọc) thì vùng chạm chỉ nới tới mép khung */
    for (var c = e.parentElement; c && c !== scr; c = c.parentElement) if (getComputedStyle(c).overflowY === 'hidden') { var q = c.getBoundingClientRect(); o.ct = Math.max(o.ct, (q.top - s.top) / z); o.cd = Math.min(o.cd, (q.bottom - s.top) / z); }
    return o;
  });
  function noi(o, a, b, c, d2) { /* nới cạnh a, b (đầu, cuối) theo một chiều; c, d2 là chiều vuông góc */
    var can = T - (o[b] - o[a]), dau = 1e3, cuoi = 1e3; if (can <= 0) return [0, 0];
    ds.forEach(function (k) {
      if (k === o || k.e.contains(o.e) || o.e.contains(k.e) || k[d2] <= o[c] - 1 || k[c] >= o[d2] + 1) return;
      var chia = k[b] - k[a] < T ? .5 : 1;
      if (k[b] <= o[a] + 1) dau = Math.min(dau, Math.max(0, (o[a] - k[b]) * chia)); else if (k[a] >= o[b] - 1) cuoi = Math.min(cuoi, Math.max(0, (k[a] - o[b]) * chia));
    });
    if (a === 'tr') { dau = Math.min(dau, Math.max(0, o.tr)); cuoi = Math.min(cuoi, Math.max(0, scr.offsetWidth - o.p)); }
    else { dau = Math.min(dau, Math.max(0, o.t - o.ct)); cuoi = Math.min(cuoi, Math.max(0, o.cd - o.d)); }
    var x = Math.min(can / 2, dau), y = Math.min(can - x, cuoi); return [Math.min(can - y, dau), y];
  }
  return ds.map(function (o) {
    var n = noi(o, 'tr', 'p', 't', 'd'), rong = { e: o.e, tr: o.tr - n[0], p: o.p + n[1], t: o.t, d: o.d, ct: o.ct, cd: o.cd }, dc = noi(rong, 't', 'd', 'tr', 'p');
    if (n[0] + n[1] + dc[0] + dc[1] > .5) {
      var cs = getComputedStyle(o.e); o.e.dataset.cham = '1'; if (cs.position === 'static') o.e.style.position = 'relative'; if (cs.zIndex === 'auto') o.e.style.zIndex = 1;
      [['--c-tr', n[0], cs.borderLeftWidth], ['--c-p', n[1], cs.borderRightWidth], ['--c-t', dc[0], cs.borderTopWidth], ['--c-d', dc[1], cs.borderBottomWidth]].forEach(function (v) { o.e.style.setProperty(v[0], (v[1] + parseFloat(v[2])).toFixed(1)); });
    } else if (o.e.dataset.cham) delete o.e.dataset.cham;
    return { e: o.e, rong: o.p - o.tr + n[0] + n[1], cao: o.d - o.t + dc[0] + dc[1] };
  });
}
document.addEventListener('click', function () { requestAnimationFrame(function () { mbVungCham(MB.scr()); }); });
function mbBat(el, fn) { el.dataset.tt = '1'; el.addEventListener('click', function (e) { e.stopPropagation(); if (!el.closest('.hd, .al')) MB.DM.cham = el; fn(el, e); }); }
/* Hộp xác nhận: nut = [[chữ, kiểu ('' | 'dam' | 'do'), hàm]] */
MB.hoi = function (tieuDe, loi, nut) {
  var d = mbPhu('<div class="dim"></div><div class="al"><div class="al-t">' + tieuDe + '</div><div class="al-m">' + (loi || '') + '</div><div class="al-f">' +
    nut.map(function (n) { return '<span class="' + (n[1] || '') + '">' + n[0] + '</span>'; }).join('') + '</div></div>');
  [].forEach.call(d.querySelectorAll('.al-f span'), function (s, i) { mbBat(s, function () { MB.dong(); if (nut[i][2]) nut[i][2](); }); });
  return d;
};
/* Bảng hành động: ds = [[chữ, icon, hàm, kiểu]]. iOS mở ngay cạnh chỗ vừa bấm, chạm ra ngoài để đóng; Android trượt từ đáy lên */
MB.hanhDong = function (tieuDe, ds) {
  var ios = !AND(), coIc = ds.some(function (x) { return x[1]; });
  var d = mbPhu('<div class="dim' + (ios ? ' nhat' : '') + '"></div><div class="hd' + (ios ? ' canh-nut' : '') + '"><div class="hd-k">' + (tieuDe ? '<div class="hd-t">' + tieuDe + '</div>' : '') +
    ds.map(function (x) { return '<div class="hd-n ' + (x[3] || (/^Xóa(?! (?:bộ )?lọc| đăng ký| thông báo)/.test(x[0]) ? 'do' : '')) + '">' + (coIc ? '<i class="fa-solid ' + (x[1] || '') + '"></i>' : '') + '<span>' + x[0] + '</span></div>'; }).join('') +
    '</div>' + (ios ? '' : '<div class="hd-k"><div class="hd-n dam">Hủy</div></div>') + '</div>');
  if (ios) mbCanhNut(d.querySelector('.hd'), MB.DM.cham);
  var n = d.querySelectorAll('.hd-n');
  [].forEach.call(n, function (s, i) { mbBat(s, function () { MB.dong(); if (i < ds.length && ds[i][2]) ds[i][2](); }); });
  return d;
};
/* Đặt bảng hành động cạnh phần tử g vừa bấm: ưu tiên bên dưới, thiếu chỗ thì bên trên */
function mbCanhNut(hd, g) {
  var scr = MB.scr(), s = scr.getBoundingClientRect(), z = s.width / scr.offsetWidth, r = g && scr.contains(g) ? g.getBoundingClientRect() : null;
  if (!r || !r.width) { hd.style.left = '50%'; hd.style.bottom = '40px'; hd.style.marginLeft = -hd.offsetWidth / 2 + 'px'; return; }
  var t = (r.top - s.top) / z, d = (r.bottom - s.top) / z, tr = (r.left - s.left) / z, p = (r.right - s.left) / z, w = hd.offsetWidth, h = hd.offsetHeight, W = scr.offsetWidth, H = scr.offsetHeight;
  var phai = (tr + p) / 2 > W / 2 + 1, x = Math.max(12, Math.min(W - 12 - w, phai ? p - w : tr)), duoi = d + 8 + h <= H - 30, y = duoi ? d + 8 : Math.max(56, t - 8 - h);
  hd.style.left = x + 'px'; hd.style.top = y + 'px'; hd.style.transformOrigin = (phai ? 'right' : 'left') + (duoi ? ' top' : ' bottom');
}
/* Bảng trượt tự dựng: o = { tieuDe, noiDung, duoi, bam: [...], sau: fn(el), nutPhai: chữ nút phải (iOS) } */
MB.bang = function (o) {
  var dau = AND() ? '<div class="sh-grab"></div><div class="sh-h"><i class="fa-solid fa-xmark" style="justify-self:start"></i><span class="sh-t">' + o.tieuDe + '</span><span></span></div>'
    : '<div class="sh-grab"></div><div class="sh-h"><span class="sh-l">Hủy bỏ</span><span class="sh-t">' + o.tieuDe + '</span><span></span></div>';
  var d = mbPhu('<div class="dim"></div><div class="' + lopBang(o.top) + '" style="top:' + (o.top || 'auto') + (o.top ? ';max-height:none' : '') + '">' + dau + '<div class="sh-b">' + o.noiDung + '</div>' + (o.duoi ? '<div class="sh-f">' + o.duoi + '</div>' : '') + '</div>');
  d.querySelectorAll('.sh-l, .sh-h .fa-xmark').forEach(function (e) { mbBat(e, MB.dong); });
  mbSongHoa(d, o.bam || [], true);
  if (o.sau) o.sau(d);
  return d;
};
/* Danh sách chọn cho một ô (ip có data-ds) */
MB.chonDs = function (ip, nhan) {
  var ds = JSON.parse(ip.dataset.ds || '[]'), s = ip.querySelector(':scope > span'), cu = s && !s.classList.contains('ph') ? s.textContent : '';
  var d = MB.bang({ tieuDe: nhan || 'Chọn', noiDung: ds.map(function (v) { return '<div class="sh-r' + (v === cu ? ' on' : '') + '"><span class="r-c">' + v + '</span><i class="fa-solid fa-check ck-on"></i></div>'; }).join('') ||
    '<div class="hs-p" style="padding:18px 4px;text-align:center">' + (/^Phường\/Xã/.test(nhan || '') ? 'Vui lòng chọn Tỉnh/Thành phố trước.' : 'Không có dữ liệu.') + '</div>' });
  [].forEach.call(d.querySelectorAll('.sh-r'), function (r, i) {
    mbBat(r, function () { mbDatChu(ip, ds[i]); mbBoLoi(ip); MB.dong(); ip.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: ds[i] })); });
  });
};
function mbDatChu(ip, v) { var s = ip.querySelector(':scope > span'); if (!s) { s = document.createElement('span'); ip.insertBefore(s, ip.firstChild); } s.className = ''; s.textContent = v; }
/* Lịch chọn ngày; ngày hôm nay của bản dựng thử là 22/12/2026 */
MB.chonNgay = function (ip, nhan) {
  var s = ip.querySelector(':scope > span'), cu = s && !s.classList.contains('ph') ? s.textContent : '', m = 11, y = 2026, d;
  if (/^\d\d\/\d\d\/\d{4}$/.test(cu)) { m = +cu.slice(3, 5) - 1; y = +cu.slice(6); }
  function ve() {
    var dau = new Date(y, m, 1).getDay(), so = new Date(y, m + 1, 0).getDate(), h = '';
    ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].forEach(function (t) { h += '<span class="th">' + t + '</span>'; });
    for (var i = 0; i < dau; i++) h += '<span class="ng tr">.</span>';
    for (var n = 1; n <= so; n++) {
      var c = ('0' + n).slice(-2) + '/' + ('0' + (m + 1)).slice(-2) + '/' + y;
      h += '<span class="ng' + (c === cu ? ' on' : '') + (c === '22/12/2026' ? ' nay' : '') + '" data-c="' + c + '">' + n + '</span>';
    }
    return '<div class="lich-dau"><i class="fa-solid fa-chevron-left"></i><span>Tháng ' + (m + 1) + ' năm ' + y + '</span><i class="fa-solid fa-chevron-right"></i></div><div class="lich">' + h + '</div>';
  }
  function gan() {
    var b = d.querySelector('.sh-b'); b.innerHTML = ve();
    var mt = b.querySelectorAll('.lich-dau i');
    mbBat(mt[0], function () { m--; if (m < 0) { m = 11; y--; } gan(); });
    mbBat(mt[1], function () { m++; if (m > 11) { m = 0; y++; } gan(); });
    [].forEach.call(b.querySelectorAll('.ng[data-c]'), function (n) { mbBat(n, function () { mbDatChu(ip, n.dataset.c); mbBoLoi(ip); MB.dong(); ip.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: n.dataset.c })); }); });
  }
  d = MB.bang({ tieuDe: nhan || 'Chọn ngày', noiDung: '' }); gan();
};
/* Chọn tệp: cb([tên, dung lượng]) */
var MB_TEP = { anh: ['Anh_chup_22122026_0941.jpg', '1,2 MB'], thuVien: ['IMG_2481.jpg', '2,4 MB'], tep: ['Tai_lieu_kem_theo.pdf', '860 KB'] };
MB.chonTep = function (cb, tieuDe) {
  MB.hanhDong(tieuDe || 'Thêm tài liệu', [
    ['Chụp ảnh', 'fa-camera', function () { MB.chupAnh(cb); }],
    ['Thư viện ảnh', 'fa-images', function () { cb(MB_TEP.thuVien.slice()); }],
    ['Chọn tệp', 'fa-folder-open', function () { cb(MB_TEP.tep.slice()); }]
  ]);
};
MB.chupAnh = function (cb) {
  var d = mbPhu('<div class="quet"><div class="q-dau"><span class="q-huy">Hủy</span><span>Chụp ảnh tài liệu</span><span></span></div><div class="q-khung" style="width:300px;height:380px;margin-top:70px"></div>' +
    '<div class="q-ghi">Đặt tài liệu trong khung, giữ máy thẳng</div><div class="q-chup" style="margin-top:auto;margin-bottom:60px;width:72px;height:72px;border-radius:50%;border:5px solid #fff;background:#fff;box-shadow:inset 0 0 0 3px #050608;cursor:pointer"></div></div>');
  mbBat(d.querySelector('.q-huy'), MB.dong);
  mbBat(d.querySelector('.q-chup'), function () { MB.dong(); cb(MB_TEP.anh.slice()); });
};
/* Xem tệp toàn màn: o = { tieuDe (tên văn bản trên trang), ky (có chữ ký số), trang (tổng số trang, mặc định 1) }.
   Thanh công cụ: số trang, thu nhỏ, tỷ lệ, phóng to, vừa khít màn hình, xoay trang; tải về và in nằm ở nút chia sẻ. */
MB.xemTep = function (ten, o) {
  o = o || {};
  var anh = /\.(jpe?g|png)$/i.test(ten), dong = '';
  for (var i = 0; i < 14; i++) dong += '<div class="dg' + (i % 4 === 3 ? ' ng' : '') + '"></div>';
  var giay = anh ? '<div class="xt-giay" style="height:440px;display:flex;align-items:center;justify-content:center;background:#D1D5DB;color:#4B5563;font-family:Inter"><i class="fa-solid fa-image" style="font-size:60px"></i></div>'
    : '<div class="xt-giay"><div class="qh">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM<br>Độc lập - Tự do - Hạnh phúc</div><div class="tde">' + esc(o.tieuDe || ten.replace(/\.[a-z]+$/i, '').replace(/_/g, ' ')) + '</div>' + dong +
      (o.ky === false ? '' : '<span class="ky">TRUNG TÂM ĐĂNG KÝ<br><span class="moc">ĐÃ KÝ SỐ<br>22/12/2026</span></span>') + '</div>';
  var d = mbPhu('<div class="xem-tep"><div class="xt-dau">' + sb() + nav({ tieuDe: 'Xem tệp', lui: 'Đóng', phai: nutChiaSe() }) + '<div class="xt-ten">' + esc(ten) + '</div>' +
    '<div class="xt-cu"><span class="xt-so"><input class="xt-o" inputmode="numeric" value="1" aria-label="Số trang"> / ' + (o.trang || 1) + '</span>' +
    [['nho', 'magnifying-glass-minus', 'Thu nhỏ'], ['', '', ''], ['to', 'magnifying-glass-plus', 'Phóng to'], ['khit', 'expand', 'Vừa khít màn hình'], ['xoay', 'rotate-right', 'Xoay trang']].map(function (n) {
      return n[0] ? '<i class="fa-solid fa-' + n[1] + '" data-v="' + n[0] + '" role="button" aria-label="' + n[2] + '" title="' + n[2] + '"></i>' : '<span class="xt-tl">100%</span>';
    }).join('') + '</div></div><div class="xt-trang">' + giay + '</div><div class="hi"></div></div>');
  var tl = 100, xoay = 0, g = d.querySelector('.xt-giay'), so = d.querySelector('.xt-o'), dau = g.innerHTML;
  function dat() { g.style.zoom = tl / 100; g.style.transform = xoay ? 'rotate(' + xoay + 'deg)' : ''; d.querySelector('.xt-tl').textContent = tl + '%'; }
  d.querySelectorAll('.xt-cu [data-v]').forEach(function (e) {
    mbBat(e, function () {
      var v = e.dataset.v;
      if (v === 'nho') tl = Math.max(50, tl - 25); else if (v === 'to') tl = Math.min(300, tl + 25); else if (v === 'khit') tl = 100; else xoay = (xoay + 90) % 360;
      dat();
    });
  });
  so.addEventListener('change', function () {
    var n = Math.min(o.trang || 1, Math.max(1, parseInt(so.value, 10) || 1)); so.value = n;
    if (!anh) g.innerHTML = n === 1 ? dau : dong + dong; d.querySelector('.xt-trang').scrollTop = 0;
  });
  d.querySelectorAll('.nv-l, .nv-b').forEach(function (e) { mbBat(e, MB.dong); });
  mbBat(d.querySelector('.nv-r .ni'), function () { MB.chiaSe(ten); });
};
MB.chiaSe = function (ten) {
  MB.hanhDong(ten, [
    ['Lưu về máy', 'fa-download', function () { MB.bao('Đã lưu «' + ten + '» vào thư mục Tải về.'); }],
    ['In', 'fa-print', function () { MB.bao('Đã gửi lệnh in tới máy in đang kết nối.'); }],
    ['Gửi qua ứng dụng khác', 'fa-share-nodes', function () { MB.bao('Đã gửi tệp.'); }]
  ]);
};
/* Phát video, âm thanh hướng dẫn ngay trên ứng dụng: m = [tên tệp, dung lượng, thời lượng mm:ss]. Tệp .mp3 là âm thanh, còn lại là video.
   Có phát, tạm dừng, tua (bấm vào thanh thời gian), bật tắt tiếng, xem toàn màn hình (video). */
MB.phatMedia = function (m) {
  var tieng = /\.mp3$/i.test(m[0]), p = String(m[2] || '00:30').split(':'), tong = +p[0] * 60 + +p[1], luc = 0, hen = null;
  function gio2(s) { return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }
  var thanh = '<div class="pg vd-thanh"><i style="width:0%"></i></div><div class="vd-duoi"><span class="vd-tg">00:00 / ' + gio2(tong) + '</span><span><i class="fa-solid fa-volume-high vd-am" role="button" aria-label="Âm lượng"></i>' +
    (tieng ? '' : '<i class="fa-solid fa-expand vd-full" role="button" aria-label="Toàn màn hình"></i>') + '</span></div>';
  function khung2() { return '<div class="vd' + (tieng ? ' tieng' : '') + '"><i class="fa-solid fa-circle-play vd-play" role="button" aria-label="Phát"></i></div>' + thanh; }
  function veLai() {
    MB.$$('.vd-thanh i').forEach(function (e) { e.style.width = luc / tong * 100 + '%'; });
    MB.$$('.vd-tg').forEach(function (e) { e.textContent = gio2(luc) + ' / ' + gio2(tong); });
    MB.$$('.vd-play').forEach(function (e) { e.className = 'fa-solid ' + (hen ? 'fa-circle-pause' : 'fa-circle-play') + ' vd-play'; });
  }
  function dung() { clearInterval(hen); hen = null; }
  function phat() {
    if (hen) { dung(); veLai(); return; }
    if (luc >= tong) luc = 0;
    hen = setInterval(function () { if (!MB.$('.vd-tg')) { dung(); return; } luc = Math.min(tong, luc + 1); if (luc >= tong) dung(); veLai(); }, 1000);
    MB.hen.push(hen); veLai();
  }
  function gan(d) {
    mbBat(d.querySelector('.vd-play'), phat);
    mbBat(d.querySelector('.vd-am'), function (el) { var tat = el.classList.contains('fa-volume-high'); MB.$$('.vd-am').forEach(function (e) { e.className = 'fa-solid ' + (tat ? 'fa-volume-xmark' : 'fa-volume-high') + ' vd-am'; }); });
    d.querySelector('.vd-thanh').addEventListener('click', function (e) { var r = this.getBoundingClientRect(); e.stopPropagation(); luc = Math.round((e.clientX - r.left) / r.width * tong); veLai(); });
    var f = d.querySelector('.vd-full');
    if (f) mbBat(f, function () {
      if (d.classList.contains('vd-toan')) { MB.dong(); return; }
      var t = mbPhu(khung2(), 'vd-toan'); t.querySelector('.vd-full').className = 'fa-solid fa-compress vd-full'; gan(t); veLai();
    });
  }
  gan(MB.bang({ tieuDe: tieng ? 'Âm thanh hướng dẫn' : 'Video hướng dẫn',
    noiDung: '<div class="hs-l" style="font-weight:600;margin:4px 0 2px;overflow-wrap:anywhere">' + esc(m[0]) + '</div><div class="hs-p" style="margin-bottom:10px">' + esc(m[1]) + '</div>' + khung2() }));
};
/* Bảng «Tra cứu thông tin chủ thể» dùng chung cho mọi phiếu kê khai bên.
   o = { ds: danh mục Loại chủ thể, lct: loại đang chọn ở phiếu, tim: fn(loại, giá trị) → [{ ten, so, ngs, qghc, dc, … }], chon: fn(bản ghi) }
   Loại chủ thể mặc định theo phiếu, người dùng đổi được ngay trên bảng; đổi loại thì ô tìm kiếm đổi theo và kết quả cũ được xóa.
   Dữ liệu giả lập: nhập giá trị bất kỳ đều có kết quả; giá trị kết thúc bằng 0000 là trường hợp không tìm thấy. */
var MB_O_TRA = {
  'Công dân Việt Nam': ['Số định danh cá nhân / CMND / CMQD', 'Nhập 12 chữ số', 1], 'Tổ chức có đăng ký kinh doanh trong nước': ['Mã số thuế', 'Nhập mã số thuế...', 1],
  'Người nước ngoài': ['Số hộ chiếu', 'Nhập số hộ chiếu...'], 'Tổ chức nước ngoài': ['Mã số thuế', 'Nhập mã số thuế...'],
  'Tổ chức khác': ['Tên', 'Nhập tên...'], 'Người không quốc tịch cư trú tại Việt Nam': ['Số thẻ cư trú', 'Nhập số thẻ cư trú...']
};
MB.traChuThe = function (o) {
  var loai = o.lct, d;
  function kq(h) { d.querySelector('.kq-ct').innerHTML = h; }
  function boLoiO() { var e = d.querySelector('.o-tra:not([style*="none"]) .er'); if (e) e.remove(); [].forEach.call(d.querySelectorAll('.o-tra .ip.err'), function (i) { i.classList.remove('err'); }); }
  function timKiem() {
    var ip = d.querySelector('.o-tra:not([style*="none"]) .ip'), q = ip.querySelector('input').value.trim(); boLoiO();
    if (!q) { ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Vui lòng nhập thông tin tìm kiếm.</div>'); kq(''); return; }
    var ds = /0000$/.test(q) ? [] : o.tim(loai, q);
    if (!ds.length) { kq(trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')); return; }
    kq('<div class="fl-n">Kết quả tìm kiếm phù hợp (Chọn một dòng):</div><div class="grp">' + ds.map(function (r) {
      return '<div class="row kq-r"><div class="r-c"><div class="r-n" style="font-weight:600;font-size:15px;line-height:20px">' + esc(r.ten) + '</div>' +
        [r.so, r.ngs ? 'Ngày sinh: ' + r.ngs : '', r.qghc ? 'Quốc gia cấp hộ chiếu: ' + r.qghc : '', r.dc].filter(Boolean).map(function (c) { return '<div class="r-p">' + esc(c) + '</div>'; }).join('') + '</div><span class="lk">Chọn</span></div>';
    }).join('') + '</div>');
    [].forEach.call(d.querySelectorAll('.kq-r'), function (row, i) { mbBat(row, function () { MB.dong(); o.chon(ds[i]); }); });
  }
  d = MB.bang({ tieuDe: 'Tra cứu thông tin chủ thể', duoi: btn('Đóng', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
    noiDung: truong('Loại chủ thể', loai, { bb: 1, ds: o.ds, nguon: 'Danh mục Loại chủ thể' }) +
      o.ds.map(function (l) { var t = MB_O_TRA[l]; return '<div class="o-tra" data-l="' + l + '"' + (l === loai ? '' : ' style="display:none"') + '>' + truong(t[0], '', { bb: 1, ph: t[1], so: t[2] }) + '</div>'; }).join('') + '<div class="kq-ct"></div>',
    bam: [['.sh-f .btn', 'Đóng', MB.dong], ['.sh-f .btn', 'Tìm kiếm', timKiem]] });
  d.addEventListener('mb-doi', function (e) {
    if (!e.detail || o.ds.indexOf(e.detail) < 0) return;
    boLoiO(); loai = e.detail; kq('');
    [].forEach.call(d.querySelectorAll('.o-tra'), function (n) { n.style.display = n.dataset.l === loai ? '' : 'none'; });
  });
  return d;
};
/* Quét mã bằng camera: cb(giá trị đọc được) */
MB.quet = function (cb, o) {
  o = o || {};
  var d = mbPhu('<div class="quet"><div class="q-dau"><span class="q-huy">Hủy</span><span>' + (o.tieuDe || 'Quét mã') + '</span><i class="fa-solid fa-bolt"></i></div><div class="q-khung"><div class="q-tia"></div></div>' +
    '<div class="q-ghi">' + (o.ghi || 'Đưa mã vào giữa khung, máy tự đọc') + '</div></div>');
  mbBat(d.querySelector('.q-huy'), MB.dong);
  MB.sau(function () { if (d.parentNode) { MB.dong(); cb(o.giaTri || ''); } }, 1600);
};
/* Gọi điện: so = số điện thoại, ten = tên nơi nhận (bỏ trống là đường dây nóng) */
MB.goi = function (so, ten) {
  MB.hoi(so, 'Gọi ' + (ten || 'đường dây nóng hỗ trợ khách hàng') + '?', [['Hủy'], ['Gọi', 'dam', function () {
    var d = mbPhu('<div class="goi"><i class="fa-solid fa-headset" style="font-size:58px;opacity:.9"></i><div class="g-so">' + so + '</div><div class="g-tt">Đang gọi...</div><div class="g-ket"><i class="fa-solid fa-phone"></i></div></div>');
    mbBat(d.querySelector('.g-ket'), MB.dong);
  }]]);
};
/* Xác thực sinh trắc học (Face ID, vân tay) */
MB.sinhTrac = function (cb) {
  var d = mbPhu('<div class="dim" style="background:rgba(0,0,0,.2)"></div><div class="sth"><i class="fa-solid ' + (AND() ? 'fa-fingerprint' : 'fa-faceid') + '"></i>' + (AND() ? 'Chạm cảm biến vân tay' : 'Face ID') + '</div>');
  MB.sau(function () { if (d.parentNode) { MB.dong(); cb(); } }, 1200);
};

/* ---------- Gắn thao tác cho màn ---------- */
function mbChu(el) { var n = el.querySelector('.r-n') || el.querySelector('.hs-m'); return (n ? n.textContent : el.textContent).replace(/\s+/g, ' ').trim(); }
function mbKhop(el, mau) { if (mau == null || mau === '*' || mau === '?') return true; if (mau.charAt(0) === '?') mau = mau.slice(1); var c = mbChu(el); return mau.charAt(0) === '~' ? c.indexOf(mau.slice(1)) >= 0 : c === mau; }
function mbTenMan(k) { var x = MB.man[String(k)]; return x ? x.m.ma + ' ' + x.m.ten : '(chưa có màn ' + k + ')'; }
function mbSongHoa(goc, bam, laPhu) {
  var hot = [];
  bam.forEach(function (d) {
    var els = [].filter.call(goc.querySelectorAll(d[0]), function (el) { return !el.dataset.tt && mbKhop(el, d[1]); });
    if (!els.length) { if (!laPhu && !(d[1] && d[1].charAt(0) === '?')) MB.DM.khongKhop.push(d[0] + (d[1] ? ' «' + d[1] + '»' : '')); return; }
    els.forEach(function (el, i) {
      mbBat(el, function () { if (typeof d[2] === 'function') d[2](el, i); else if (d[2] === 'lui') MB.lui(); else MB.di(d[2]); });
      if (!laPhu) el.classList.add('hot');
    });
    if (typeof d[2] === 'string' && d[2] !== 'lui' && !MB.man[d[2]]) MB.DM.dichSai.push(d[2]);
    hot.push({ nhan: d[3] || '«' + mbChu(els[0]) + '»', toi: typeof d[2] === 'function' ? (d[4] || '') : d[2] === 'lui' ? 'quay lại màn trước' : mbTenMan(d[2]), el: els[0] });
  });
  /* Các thành phần tự có thao tác */
  goc.querySelectorAll('.row').forEach(function (r) {
    var rd = r.querySelector('.rd'); if (!rd || r.dataset.tt) return;
    mbBat(r, function () { [].forEach.call(r.closest('.grp').querySelectorAll('.rd'), function (x) { var on = x === rd; x.className = (on ? 'fa-solid ' : 'fa-regular ') + (on ? (AND() ? 'fa-circle-dot' : 'fa-circle-check') : 'fa-circle') + ' rd' + (on ? ' on' : ''); }); r.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true })); });
  });
  goc.querySelectorAll('.seg, .chips').forEach(function (sg) {
    [].forEach.call(sg.children, function (sp, i) {
      if (sp.dataset.tt) return;
      mbBat(sp, function () { [].forEach.call(sg.children, function (x) { mbChonDoan(sg, x, x === sp); }); if (sg.classList.contains('chips')) mbHienChip(sg, true); sg.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: i })); });
    });
  });
  goc.querySelectorAll('.chips').forEach(function (sg) { mbHienChip(sg); requestAnimationFrame(function () { mbHienChip(sg); }); });
  goc.querySelectorAll('.ck').forEach(function (c) { if (c.dataset.tt) return; mbBat(c, function () { var i = c.querySelector('i'), bat = i.classList.contains('fa-square-check'); i.className = bat ? 'fa-regular fa-square' : 'fa-solid fa-square-check'; c.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: !bat })); }); });
  goc.querySelectorAll('.gat').forEach(function (g) { if (g.dataset.tt) return; mbBat(g, function () { var on = !g.classList.contains('on'); g.classList.toggle('on', on); g.setAttribute('aria-checked', on); g.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: on })); }); });
  goc.querySelectorAll('.sao').forEach(function (sa) { var ds = sa.querySelectorAll('i'); [].forEach.call(ds, function (x, i) { mbBat(x, function () { MB.tt.sao = i + 1; [].forEach.call(ds, function (y, j) { y.classList.toggle('chua', j > i); }); }); }); });
  goc.querySelectorAll('.ip').forEach(mbSongIp);
  goc.querySelectorAll('.search').forEach(function (s) { mbONhap(s, s.textContent.trim(), true); });
  goc.querySelectorAll('.cmp').forEach(function (s) { var kep = s.querySelector('i.fa-paperclip'); mbONhap(s, s.textContent.trim()); if (kep) mbBat(kep, function () { MB.chonTep(function (t) { MB.tt.tepCho = t; MB.bao('Đã đính kèm ' + t[0] + '.'); }); }); });
  goc.querySelectorAll('.khoi-tep').forEach(mbSongTep);
  goc.querySelectorAll('.otp').forEach(mbSongOtp);
  goc.querySelectorAll('.tep-r').forEach(function (r) {
    if (r.dataset.tt) return;
    var tr = r.querySelector('.fa-trash');
    if (tr) mbBat(tr, function () { MB.hoi('Xóa tệp?', 'Tệp «' + mbChu(r) + '» sẽ được gỡ khỏi danh sách.', [['Hủy'], ['Xóa', 'do', function () { var o = r.closest('.tep-o') || r, g = o.parentNode; o.remove(); if (g && !g.children.length) g.style.display = 'none'; }]]); });
    mbBat(r, function () { MB.xemTep(r.dataset.tep || mbChu(r)); });
  });
  goc.querySelectorAll('.nv-r .ni').forEach(function (n) { if (!n.dataset.tt && n.querySelector('.fa-bell') && MB.app.thongBao) mbBat(n, function () { MB.di(MB.app.thongBao); }); });
  goc.querySelectorAll('.tc-dau .ni').forEach(function (n) { if (!n.dataset.tt && MB.app.thongBao) mbBat(n, function () { MB.di(MB.app.thongBao); }); });
  return hot;
}
function mbONhap(c, ph, loc) {
  [].slice.call(c.childNodes).forEach(function (n) { if (n.nodeType === 3) n.remove(); });
  var o = document.createElement('input'); o.type = 'text'; o.placeholder = ph; o.setAttribute('aria-label', ph); c.appendChild(o);
  c.dataset.tt = '1'; c.addEventListener('click', function (e) { if (e.target === c) o.focus(); });
  if (!loc) return;
  /* Biểu tượng xóa từ khóa, chỉ hiện khi đã nhập */
  var x = document.createElement('i'); x.className = 'fa-solid fa-circle-xmark tim-x'; x.setAttribute('role', 'button'); x.setAttribute('aria-label', 'Xóa từ khóa'); x.style.display = 'none'; c.appendChild(x);
  mbBat(x, function () { o.value = ''; o.dispatchEvent(new Event('input', { bubbles: true })); o.focus(); });
  o.addEventListener('input', function () { x.style.display = o.value ? '' : 'none'; if (c.dataset.rieng == null) mbLoc(o.value); });
}
/* Ô tìm kiếm lọc ngay các thẻ, dòng trong thân màn. Thẻ, dòng có thuộc tính data-tim thì tìm theo nội dung đó thay cho chữ đang hiện;
   ô có thuộc tính data-rieng thì phần tự lọc qua sự kiện input (dùng MB.boDau để so khớp không phân biệt dấu) */
function mbBoDau(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
MB.boDau = mbBoDau;
function mbLoc(q) {
  var scr = MB.scr(), body = scr.querySelector('.body'); if (!body) return;
  q = mbBoDau(q.trim());
  var ds = [].slice.call(body.querySelectorAll('.card, .grp > .row')), con = 0;
  ds.forEach(function (e) { var an = q && mbBoDau(e.dataset.tim || e.textContent).indexOf(q) < 0; e.classList.toggle('an-loc', !!an); if (!an) con++; });
  /* Nhóm không còn dòng nào thì ẩn cả tiêu đề nhóm */
  [].forEach.call(body.querySelectorAll('.grp'), function (g) {
    var r = g.querySelectorAll(':scope > .row'), an = r.length > 0 && g.querySelectorAll(':scope > .row.an-loc').length === r.length, t = g.previousElementSibling;
    g.classList.toggle('an-loc', an); if (t && t.classList.contains('gh')) t.classList.toggle('an-loc', an);
  });
  var tk = body.querySelector('.trong-kq.tam'); if (tk) tk.remove();
  if (q && !con) body.insertAdjacentHTML('beforeend', '<div class="trong-kq tam"><i class="fa-solid fa-magnifying-glass"></i>Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</div>');
}
function mbSongIp(ip) {
  if (ip.dataset.tt) return;
  var ic = ip.querySelector('.ip-ic'), s = ip.querySelector(':scope > span'), fl = ip.closest('.fl'),
      nhan = (fl && fl.querySelector('.fl-n') && fl.querySelector('.fl-n').firstChild ? fl.querySelector('.fl-n').firstChild.textContent : '').replace('*', '').trim();
  ip.dataset.tt = '1';
  if (ip.dataset.chiDoc) return;
  if (ip.dataset.ds) { ip.addEventListener('click', function (e) { e.stopPropagation(); MB.chonDs(ip, nhan); }); return; }
  if (ip.dataset.ngay || (ic && /fa-calendar/.test(ic.className))) { ip.dataset.ngay = '1'; ip.addEventListener('click', function (e) { e.stopPropagation(); MB.chonNgay(ip, nhan); }); return; }
  if (!s) return;
  var trong = s.classList.contains('ph'), o = document.createElement(ip.classList.contains('cao') ? 'textarea' : 'input');
  if (o.tagName === 'INPUT') { o.type = ip.dataset.mk || /Mật khẩu/i.test(nhan) ? 'password' : 'text'; if (ip.dataset.so) o.inputMode = 'numeric'; }
  o.value = trong ? '' : s.textContent; o.placeholder = trong ? s.textContent : ip.dataset.ph || ''; o.setAttribute('aria-label', nhan || o.placeholder);
  s.replaceWith(o);
  o.addEventListener('input', function () { if (o.value.trim()) mbBoLoi(ip); });
  ip.addEventListener('click', function () { o.focus(); });
  if (ic && /fa-eye/.test(ic.className)) mbBat(ic, function () { var an = o.type === 'password'; o.type = an ? 'text' : 'password'; ic.classList.toggle('fa-eye', an); ic.classList.toggle('fa-eye-slash', !an); });
  else if (ic && /fa-camera|fa-qrcode/.test(ic.className) && !ic.dataset.tt) mbBat(ic, function () { MB.quet(function (v) { o.value = v || ip.dataset.quet || 'RLHJF1840LY123456'; mbBoLoi(ip); }, { tieuDe: 'Quét ' + (nhan || 'mã').toLowerCase() }); });
}
/* Dải nút lọc nhanh cuộn ngang: đưa nút đang chọn vào vùng nhìn thấy, cách mép 16px
   (nút đang chọn ở cuối dải từng bị che mất chữ khi màn vẽ lại). muot = cuộn mượt khi người dùng vừa chạm. */
function mbHienChip(sg, muot) {
  var on = sg.querySelector('span.on'); if (!on || sg.scrollWidth <= sg.clientWidth) return;
  var r = sg.getBoundingClientRect(), k = (r.width / sg.offsetWidth) || 1, o = on.getBoundingClientRect(), le = 16;
  var trai = (o.left - r.left) / k + sg.scrollLeft, phai = trai + o.width / k, dich = null;
  if (trai - le < sg.scrollLeft) dich = trai - le;
  else if (phai + le > sg.scrollLeft + sg.clientWidth) dich = phai + le - sg.clientWidth;
  if (dich === null) return;
  dich = Math.max(0, Math.min(dich, sg.scrollWidth - sg.clientWidth));
  if (muot && sg.scrollTo) sg.scrollTo({ left: dich, behavior: 'smooth' }); else sg.scrollLeft = dich;
}
/* Ô mã OTP dùng chung của hai ứng dụng: lần chạm đầu điền mã máy gợi ý, sau đó xóa, sửa được bằng bàn phím.
   MB.kiemOtp() báo lỗi dưới ô theo SRS Đăng nhập khách hàng MH05 (TH1 đến TH4); sai quá 3 lần thì hủy mã, phải lấy mã mới. */
var MB_OTP = '284719';
function mbLoiOtp(chu) {
  var k = MB.$('.otp'), er = k.nextElementSibling; if (er && er.classList.contains('er')) er.remove();
  k.classList.toggle('err', !!chu);
  if (chu) k.insertAdjacentHTML('afterend', '<div class="er" style="text-align:center"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
}
function mbVeOtp(k) {
  var v = k.querySelector('input').value;
  [].forEach.call(k.querySelectorAll('span'), function (s, i) { s.textContent = v.charAt(i); s.classList.toggle('on', i === Math.min(v.length, 5)); });
}
function mbSongOtp(k) {
  if (k.querySelector('input')) return;
  if (MB.tt.dem === undefined) MB.tt.otpSai = 0;
  var o = document.createElement('input'); o.type = 'text'; o.inputMode = 'numeric'; o.maxLength = 6; o.autocomplete = 'one-time-code'; o.setAttribute('aria-label', 'Mã xác thực OTP');
  o.addEventListener('input', function () { o.value = o.value.replace(/\D/g, ''); mbVeOtp(k); mbLoiOtp(''); });
  k.appendChild(o);
}
MB.dienOtp = function (k) {
  var o = k.querySelector('input'); o.focus();
  if (!o.value && !k.dataset.daGoiY) { k.dataset.daGoiY = '1'; o.value = MB_OTP; mbVeOtp(k); mbLoiOtp(''); }
};
MB.kiemOtp = function () {
  var v = MB.$('.otp input').value, chu = '';
  if (!v) chu = 'Đây là trường bắt buộc';
  else if (v.length < 6) chu = 'Mã OTP phải gồm 6 chữ số.';
  else if (!MB.tt.dem) chu = 'Mã OTP đã hết hiệu lực. Vui lòng bấm Gửi lại mã để nhận mã mới.';
  else if (v !== MB_OTP) {
    MB.tt.otpSai = (MB.tt.otpSai || 0) + 1; if (MB.tt.otpSai > 3) MB.tt.dem = 0;
    chu = 'Mã OTP không chính xác. Bạn đã nhập sai quá số lần quy định. Vui lòng thử lại sau.';
  }
  mbLoiOtp(chu); return !chu;
};
function mbSongTep(k) {
  if (k.dataset.tt) return; k.dataset.tt = '1';
  var ds = k.querySelector('.kt-ds'), nut = k.querySelectorAll('.kt-nut .btn');
  function dai() { [].forEach.call(ds.querySelectorAll('.tep-o input'), function (o) { o.maxLength = 500; }); }
  function them(t) {
    /* Khối chỉ nhận 01 tệp: tệp mới thay tệp cũ. Khối nhiều tệp: trùng tên thì thêm số thứ tự như máy điện thoại */
    if (k.dataset.mot) ds.innerHTML = '';
    var co = MB.docTep(ds).map(function (x) { return x[0]; }), ten = t[0], n = 2;
    while (co.indexOf(ten) >= 0) ten = t[0].replace(/(\.[a-z0-9]+)$/i, ' (' + n++ + ')$1');
    ds.style.display = ''; ds.insertAdjacentHTML('beforeend', cacDongTep([[ten, t[1]]], true, !!k.dataset.coTen));
    var er = k.querySelector('.fl-n + .er'); if (er) er.remove();
    mbSongHoa(ds, [], true); dai();
  }
  dai();
  if (nut[0]) mbBat(nut[0], function () { MB.chonTep(them); });
  if (nut[1]) mbBat(nut[1], function () { MB.chupAnh(them); });
}
/* Phần tử trông như bấm được mà chưa có thao tác */
var MB_BAM_DUOC = '.btn, .lk, .luoi .o, .nv-r .ni, .t-lk, .btn-de, .card.vien, .cx, .sua, .canh, .hs-nut .btn, .row, .vneid, .al-f span, .sh-l';
function mbChuaGan(scr) {
  var phu = scr.querySelector(':scope > .al, :scope > .sheet, :scope > .hd');
  return [].filter.call((phu || scr).querySelectorAll(MB_BAM_DUOC), function (el) {
    if (el.dataset.tt || el.closest('.lop') || el.closest('[data-tt]') && el.closest('[data-tt]') !== el && !el.classList.contains('btn')) return false;
    if (el.classList.contains('row') && (!el.querySelector('.chev') || el.classList.contains('kv'))) return false;
    return true;
  });
}

/* ---------- Vẽ màn trong chế độ bấm thử ---------- */
function mbVe(huong) {
  MB.hen.forEach(function (h) { clearTimeout(h); clearInterval(h); }); MB.hen = [];
  var D = MB.DM; if (!MB.man[D.cur]) { D.cur = MB.app.dau; D.ngan = [D.cur]; }
  var x = MB.man[D.cur], scr = MB.scr();
  D.khongKhop = []; D.dichSai = [];
  try { scr.innerHTML = x.m.ve(MB.tt); }
  catch (e) { scr.innerHTML = sb() + '<div class="body"><div class="trong-kq"><i class="fa-solid fa-triangle-exclamation"></i>Lỗi khi vẽ màn ' + x.m.ma + ': ' + esc(e.message) + '</div></div>'; console.error(e); D.loiVe = e.message; }
  scr.classList.remove('vao-phai', 'vao-trai'); void scr.offsetWidth;
  if (huong === 1 || huong === -1) scr.classList.add(huong > 0 ? 'vao-phai' : 'vao-trai');
  if (huong === -1 || huong === -2) mbTraGt(scr);
  D.hot = mbSongHoa(scr, x.m.bam);
  scr.querySelectorAll('.nv-l, .nv-b').forEach(function (el) { if (el.querySelector('i') && !el.dataset.tt) mbBat(el, MB.lui); });
  scr.querySelectorAll('.tb .ti').forEach(function (el, i) { if (!el.dataset.tt) mbBat(el, function () {
    if (!AND() && scr.classList.contains('thu')) { scr.classList.remove('thu'); return; } /* thanh tab đang thu gọn: bấm để mở lại */
    if (!el.classList.contains('on')) MB.di(MB.app.tab[i][2], 0);
  }); });
  mbCuon(scr); mbKeo(scr, x.m);
  if (x.m.sau) { try { x.m.sau(scr, MB.tt); } catch (e) { console.error(e); } }
  D.chua = mbChuaGan(scr);
  D.chua.forEach(function (el) { el.dataset.chua = '1'; });
  mbVeToast(); mbVeTrai(); mbVePhai(x); mbVeDieu(); mbCanKhung(); mbVungCham(MB.scr());
  try { var u = new URL(location.href); u.searchParams.set('demo', D.cur); history.replaceState(null, '', u); } catch (e) { /* file:// */ }
}
/* Cuộn xuống thì thu gọn thanh tab (iOS), nút nổi (Android); cuộn lên thì mở lại */
function mbCuon(scr) {
  var b = scr.querySelector(':scope > .body.co-tab'), truoc = 0; scr.classList.remove('thu'); if (!b) return;
  b.addEventListener('scroll', function () {
    var y = b.scrollTop; if (Math.abs(y - truoc) < 6) return;
    scr.classList.toggle('thu', y > truoc && y > 24); truoc = y;
  }, { passive: true });
}
/* Kéo xuống để làm mới ở màn danh sách (có từ 2 thẻ, không có ô nhập). Màn khai lamMoi: 1 để bật, lamMoi: 0 để tắt.
   Trên máy tính: giữ chuột ở nội dung và kéo xuống. */
function mbKeo(scr, m) {
  var b = scr.querySelector(':scope > .body'), DU = 56; if (!b) return;
  if (!(m.lamMoi !== undefined ? m.lamMoi : b.querySelectorAll('.hs, .card.vien').length > 1 && !b.querySelector('.ip, .stp') && !scr.querySelector(':scope > .sheet, :scope > .al'))) return;
  var el = document.createElement('div'), le = parseFloat(getComputedStyle(b).paddingTop), x0, y0, k = 0, dang = false, keo = false;
  b.classList.add('keo'); el.className = 'lam-moi' + (b.classList.contains('tc-body') ? ' sang' : ''); el.setAttribute('aria-hidden', 'true');
  el.innerHTML = AND() ? '<span class="lm-v"><span class="cho-m3" style="--co:30px"></span></span>' : '<i class="fa-solid fa-spinner"></i>'; scr.appendChild(el);
  function dat(v) {
    k = v; el.style.opacity = Math.min(1, v / 40);
    el.style.top = b.offsetTop + (AND() ? v - 44 : v / 2 - 12) + 'px'; el.style.setProperty('--quay', v * 4 + 'deg');
    if (!AND()) b.style.paddingTop = v ? le + v + 'px' : '';
  }
  function dau(x, y) { if (dang || b.scrollTop > 0 || scr.querySelector('.lop')) return false; x0 = x; y0 = y; keo = false; return true; }
  function di(x, y) {
    var z = scr.getBoundingClientRect().width / scr.offsetWidth, dy = (y - y0) / z, dx = Math.abs(x - x0) / z;
    if (!keo && (dy < 8 || dx > dy)) return false;
    keo = true; dat(Math.max(0, Math.min(84, (dy - 8) * .55))); return true;
  }
  function tha() {
    if (!keo) return; keo = false;
    if (k < DU) { dat(0); return; }
    dang = true; dat(DU); el.classList.add('quay'); MB.sau(function () { MB.ve(); }, 1100);
  }
  function chanBam(e) { e.stopPropagation(); e.preventDefault(); }
  b.addEventListener('mousedown', function (e) {
    if (e.button || !dau(e.clientX, e.clientY)) return;
    function mv(ev) { if (di(ev.clientX, ev.clientY)) { ev.preventDefault(); getSelection().removeAllRanges(); } }
    function up() {
      window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up);
      if (keo) { window.addEventListener('click', chanBam, true); setTimeout(function () { window.removeEventListener('click', chanBam, true); }, 60); }
      tha();
    }
    window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up);
  });
  var cham = false;
  b.addEventListener('touchstart', function (e) { cham = dau(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  b.addEventListener('touchmove', function (e) { if (cham && di(e.touches[0].clientX, e.touches[0].clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
  b.addEventListener('touchend', tha); b.addEventListener('touchcancel', tha);
}
function mbVeTrai() {
  var t = document.getElementById('dmTrai'), cuon = t.scrollTop, x = MB.man[MB.DM.cur];
  var h = '<div class="dm-dau"><h3>Bấm thử: ' + MB.app.ten + '</h3><button class="dm-dong" onclick="' + (mbDt() ? 'mbBen(false)" aria-label="Đóng danh sách màn"' : 'mbDongDemo()" aria-label="Đóng chế độ bấm thử" title="Đóng (Esc)"') + '>×</button></div>';
  MB.cacPhan().forEach(function (p) {
    var mo = p === x.p;
    h += '<details class="dm-nhom"' + (mo ? ' open' : '') + '><summary><b>' + p.ma + '</b> ' + p.ten + '</summary><ul class="dm-ds">' + p.man.filter(function (m) { return !m.an; }).map(function (m) {
      return '<li class="' + (m.ma === MB.DM.cur ? 'on' : '') + '" onclick="MB.nhay(\'' + m.ma + '\')"><b>' + m.ma.replace(p.ma + '-', '') + '</b><span>' + m.ten + '</span></li>';
    }).join('') + '</ul></details>';
  });
  h += '<h4>Hiển thị</h4><div class="sw"><button class="' + (NEN === 'ios' ? 'on' : '') + '" onclick="mbDoiNen(\'ios\')">iOS</button><button class="' + (NEN === 'and' ? 'on' : '') + '" onclick="mbDoiNen(\'and\')">Android</button></div>' +
    '<div class="sw" style="margin-top:6px"><button class="' + (CHE === 'sang' ? 'on' : '') + '" onclick="mbDoiChe(\'sang\')">Sáng</button><button class="' + (CHE === 'toi' ? 'on' : '') + '" onclick="mbDoiChe(\'toi\')">Tối</button></div>' +
    (mbDt() ? '<div class="sw" style="margin-top:16px"><button onclick="MB.lamLai()">Làm lại từ đầu</button><button onclick="mbDongDemo()">Trang xem các màn</button></div>' :
    '<h4>Cách dùng</h4><ul class="dm-hd"><li>Bấm thẳng lên điện thoại như dùng ứng dụng thật.</li><li>Ô nhập gõ được chữ; danh sách chọn, lịch, chọn tệp, chụp ảnh, quét mã đều mở như trên máy.</li><li>Ở màn danh sách, giữ chuột và kéo nội dung xuống để làm mới.</li><li>Phím mũi tên trái, phải: màn trước, màn sau. Esc: đóng.</li></ul>');
  t.innerHTML = h; t.scrollTop = cuon;
  var on = t.querySelector('.dm-ds li.on'); if (on && (on.offsetTop < t.scrollTop || on.offsetTop > t.scrollTop + t.clientHeight - 40)) on.scrollIntoView({ block: 'nearest' });
}
/* Mã quy tắc, thông báo, danh mục, UC, màn hình không được hiện trên màn điện thoại (chỉ ghi trong thuyết minh) */
var MB_MA_CAM = /\[?(?:BR|MSG|POPUP)-[A-Z0-9]+(?:-[A-Z0-9]+)*\]?|\[?DM_\d+\]?|\bUC\d{3}\b|\bMH\d{2}\b/g;
function mbMaTrenMan(scr) {
  var t = (scr && scr.textContent || '') + ' ' + [].map.call(scr ? scr.querySelectorAll('[placeholder],[title]') : [], function (e) { return (e.getAttribute('placeholder') || '') + ' ' + (e.getAttribute('title') || ''); }).join(' ');
  var ds = t.match(MB_MA_CAM) || [];
  return ds.filter(function (m, i) { return ds.indexOf(m) === i; });
}
/* Ghi chú không đưa lên màn điện thoại: nguồn dữ liệu, việc hệ thống tự làm, trạng thái tự lưu nháp, câu hướng dẫn thao tác (ghi ở thuyết minh) */
var MB_GHI_CAM = /Nguồn: |Nguồn số liệu|[Ll]ấy (?:từ|theo) [^.;<]{0,40}|tổng hợp từ dữ liệu|[Ss]ố liệu minh họa|(?:Hệ thống t|T)ự (?:chuyển|điền|động điền)[^.;<]{0,30}|theo cấu hình|theo biểu phí|tự động lưu nháp|kê khai từng (?:người|chủ thể)|(?:Chạm|Bấm|Nhấn|Vuốt) (?:để|vào) [^.;<]{0,30}/g;
function mbGhiCam(scr) {
  var ds = (scr && scr.textContent || '').match(MB_GHI_CAM) || [];
  return ds.filter(function (m, i) { return ds.indexOf(m) === i; });
}
/* Chữ bị cắt trong ô một dòng (chữ gợi ý hoặc giá trị dài hơn ô) và tiêu đề màn bị cắt */
function mbCatChu(scr) {
  var kq = [], cv = mbCatChu.cv || (mbCatChu.cv = document.createElement('canvas').getContext('2d'));
  [].forEach.call(scr.querySelectorAll('input[type=text], input[type=password], input:not([type])'), function (o) {
    if (!o.offsetParent) return;
    var chu = o.value || o.placeholder, cs = getComputedStyle(o); cv.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    if (chu && cv.measureText(chu).width > o.clientWidth + 1) kq.push(chu);
  });
  [].forEach.call(scr.querySelectorAll('.nv-t'), function (e) { if (e.scrollWidth > e.clientWidth + 1) kq.push(e.textContent); });
  return kq;
}
/* Nội dung đầu tiên sát thanh tiêu đề (dưới 6px); thân có data-sat là chủ ý phủ kín (trang web nhúng) */
function mbSatDau(scr) {
  var b = scr.querySelector('.body:not(.dn-body):not(.tc-body):not([data-sat])'); if (!b) return false;
  var c = [].filter.call(b.children, function (e) { return e.offsetHeight > 0 && getComputedStyle(e).position !== 'absolute'; })[0];
  return !!c && c.offsetTop < 6;
}
/* Nút thao tác của cả màn phải nằm ở thanh nút cuối màn (README, quy tắc 5s). Trả chữ của nút đang nằm trong nội dung cuộn.
   Bỏ qua: màn Đăng nhập, nút trong thẻ hồ sơ, thẻ nhắc việc, khối tệp và phần tử có data-tai-cho="1". */
var MB_NUT_MAN = /^(Lưu|Gửi|Tiếp tục|Quay lại|Trở về|Hủy|Đóng|Xong|Thanh toán|Xác nhận|Phê duyệt|Từ chối|Cập nhật|Hoàn thành|Trình|Ký|Nộp|Áp dụng|Tìm kiếm|Nhập lại|Đăng ký|Thực hiện lại)(?![a-zà-ỹ])/;
function mbNutNgoai(scr) {
  var kq = [].filter.call(scr.querySelectorAll('.body .btn, .sh-b .btn'), function (e) {
    return e.offsetParent && MB_NUT_MAN.test(e.textContent.trim()) && !e.closest('.dn-body, .hs-nut, .canh, .khoi-tep, [data-tai-cho]');
  }).map(function (e) { return e.textContent.trim(); });
  var nhap = [].some.call(scr.querySelectorAll('.body:not(.dn-body) .ip:not(.chi-doc)'), function (e) { return e.offsetParent && !e.closest('.sheet, [data-tai-cho]'); });
  if (nhap && !scr.querySelector('.bb')) kq.push('Màn nhập liệu chưa có thanh nút');
  return kq;
}
function mbVePhai(x) {
  var m = x.m, p = document.getElementById('dmPhai'), D = MB.DM, maCam = mbMaTrenMan(MB.scr()), ghiCam = mbGhiCam(MB.scr());
  p.innerHTML = '<h3><span class="ma-man">' + m.ma + '</span>' + m.ten + '</h3>' + (m.uc ? '<span class="dm-uc">' + m.uc + '</span>' : '') + (m.them ? ' <span class="nhan-them">Bổ sung cho mobile</span>' : '') +
    '<p class="dm-p" style="margin-top:6px">Phần ' + x.p.ma + ' ' + x.p.ten + '<br>Tệp: <code>' + x.p.tep + '</code></p>' +
    '<h4>Bấm được trên màn này</h4>' + (D.hot.length ? '<ul class="dm-hot">' + D.hot.map(function (h, i) {
      return '<li data-i="' + i + '" tabindex="0"><span>' + h.nhan + '</span>' + (h.toi ? '<em>→ ' + h.toi + '</em>' : '') + '</li>';
    }).join('') + '</ul>' : '<p class="dm-p">Màn này chủ yếu để xem; dùng thanh tab hoặc nút quay lại để đi tiếp.</p>') +
    (m.ghi.length ? '<h4>Thuyết minh</h4><ul>' + m.ghi.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul>' : '') +
    (D.chua.length || D.khongKhop.length || D.dichSai.length || maCam.length || ghiCam.length ? '<h4 class="dm-loi">Cần BA bổ sung</h4><ul class="dm-loi">' +
      ghiCam.map(function (e) { return '<li>Bỏ ghi chú nguồn dữ liệu, việc hệ thống tự làm hoặc hướng dẫn thao tác: «' + esc(e) + '» (đưa vào thuyết minh)</li>'; }).join('') +
      maCam.map(function (e) { return '<li>Không hiện mã trên màn điện thoại: ' + esc(e) + ' (thay bằng nội dung, mã ghi ở thuyết minh)</li>'; }).join('') +
      D.chua.map(function (e) { return '<li>Chưa gắn thao tác: «' + esc(mbChu(e).slice(0, 40)) + '»</li>'; }).join('') +
      D.khongKhop.map(function (e) { return '<li>Khai báo bam không khớp phần tử nào: ' + esc(e) + '</li>'; }).join('') +
      D.dichSai.map(function (e) { return '<li>Màn đích chưa có: ' + esc(e) + '</li>'; }).join('') + '</ul>' : '');
  [].forEach.call(p.querySelectorAll('.dm-hot li'), function (li) {
    var h = D.hot[+li.dataset.i];
    li.onclick = function () { if (h.el.isConnected) h.el.click(); };
    li.onkeydown = function (e) { if (e.key === 'Enter') li.onclick(); };
  });
}
function mbVeDieu() {
  var ds = MB.dsMan(), x = MB.man[MB.DM.cur], i = ds.indexOf(x.m.an ? (x.m.cha || '') : x.m.ma);
  document.getElementById('dmDieu').innerHTML =
    '<button onclick="mbBuoc(-1)"' + (i <= 0 ? ' disabled' : '') + '><i class="fa-solid fa-chevron-left"></i> Màn trước</button>' +
    '<span>' + (i + 1) + ' / ' + ds.length + '</span>' +
    '<button onclick="mbBuoc(1)"' + (i >= ds.length - 1 ? ' disabled' : '') + '>Màn sau <i class="fa-solid fa-chevron-right"></i></button>' +
    '<button onclick="MB.lamLai()" title="Xóa các thao tác đã làm, quay về màn đầu"><i class="fa-solid fa-rotate-left"></i> Làm lại</button>';
}
function mbBuoc(b) { var ds = MB.dsMan(), i = ds.indexOf(MB.DM.cur) + b; if (i >= 0 && i < ds.length) MB.nhay(ds[i]); }
/* Mở bằng điện thoại (màn hẹp, chạm tay): ứng dụng phủ kín màn hình, không vẽ khung máy. Máy tính, kể cả cửa sổ hẹp, vẫn có khung. */
function mbDt() { return window.matchMedia('(max-width: 760px) and (pointer: coarse)').matches; }
/* Danh sách màn trên điện thoại: mở bằng nút ở mép phải */
function mbBen(mo) { var t = document.getElementById('dmTrai'); if (t) t.classList.toggle('mo-dt', mo); }
function mbCanKhung() {
  var g = document.querySelector('#demo .dm-giua'), k = document.getElementById('dmKhung'); if (!g || !k) return;
  var dt = MB.DM.mo && mbDt(), vp = document.querySelector('meta[name=viewport]');
  if (document.body.classList.contains('dien-thoai') !== dt) {
    document.body.classList.toggle('dien-thoai', dt);
    if (vp) vp.content = 'width=device-width, initial-scale=1' + (dt ? ', maximum-scale=1' : ''); /* không tự phóng to khi chạm ô nhập */
  }
  if (dt) { var z = g.clientWidth / 390; k.style.transform = 'scale(' + z + ')'; k.style.setProperty('--cao', g.clientHeight / z + 'px'); return; }
  var s = Math.min((g.clientHeight - 110) / 868, (g.clientWidth - 40) / 414, 1.25);
  k.style.transform = 'scale(' + Math.max(s, 0.3) + ')';
}
function mbMoDemo(k) {
  k = String(k || MB.app.dau); if (!MB.man[k]) k = MB.app.dau;
  var d = document.getElementById('demo');
  if (!d) {
    d = document.createElement('div'); d.id = 'demo';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Bấm thử như ứng dụng');
    d.innerHTML = '<aside class="dm-ben" id="dmTrai"></aside>' +
      '<div class="dm-giua"><div class="dm-thanh"><button id="dmBtnGon" onclick="mbGon()"></button>' +
      '<button onclick="mbToanMan()"><i class="fa-solid fa-expand"></i> <span>Toàn màn hình</span></button>' +
      '<button onclick="mbDongDemo()" title="Esc"><i class="fa-solid fa-xmark"></i> <span>Đóng</span></button></div>' +
      '<div class="dm-khung" id="dmKhung"><div class="phone"><div class="scr" id="dmScr"></div></div></div>' +
      '<div class="dm-dieu" id="dmDieu"></div></div>' +
      '<aside class="dm-ben" id="dmPhai"></aside><button class="dm-mo" onclick="mbBen(true)" aria-label="Danh sách màn">☰</button>';
    document.body.appendChild(d);
    window.addEventListener('resize', mbCanKhung);
  }
  MB.DM.mo = true; MB.tt = {}; MB.DM.gt = {}; MB.DM.ngan = [k]; MB.DM.cur = k;
  d.classList.add('mo'); d.classList.toggle('gon', MB.DM.gon);
  document.body.style.overflow = 'hidden';
  mbNutGon(); mbVe(0);
}
function mbDongDemo() {
  MB.DM.mo = false;
  MB.hen.forEach(function (h) { clearTimeout(h); clearInterval(h); }); MB.hen = [];
  var d = document.getElementById('demo'); if (d) d.classList.remove('mo');
  document.body.style.overflow = '';
  mbBen(false); mbCanKhung(); if (!MB.DM.trang) mbVeTrang();
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
  try { var u = new URL(location.href); u.searchParams.delete('demo'); history.replaceState(null, '', u); } catch (e) { /* file:// */ }
}
function mbGon() { MB.DM.gon = !MB.DM.gon; document.getElementById('demo').classList.toggle('gon', MB.DM.gon); mbNutGon(); mbCanKhung(); }
function mbNutGon() {
  var b = document.getElementById('dmBtnGon');
  if (b) b.innerHTML = MB.DM.gon ? '<i class="fa-solid fa-table-columns"></i> <span>Hiện bảng bên</span>' : '<i class="fa-solid fa-mobile-screen"></i> <span>Chỉ hiện điện thoại</span>';
}
function mbToanMan() { var d = document.getElementById('demo'); if (document.fullscreenElement) document.exitFullscreen(); else if (d.requestFullscreen) d.requestFullscreen(); }
function mbDoiNen(n) { NEN = n; localStorage.setItem('mb-nen', n); mbApNen(); if (MB.DM.trang) mbVeTrang(); if (MB.DM.mo) MB.ve(); }
function mbDoiChe(c) { CHE = c; localStorage.setItem('mb-che', c); mbApNen(); if (MB.DM.trang) mbVeTrang(); if (MB.DM.mo) MB.ve(); }
function mbApNen() { document.body.classList.toggle('and', NEN === 'and'); document.body.classList.toggle('toi', CHE === 'toi'); }
function mbDoiZoom(z) { document.body.style.setProperty('--z', z); localStorage.setItem('mb-zoom', z); }
document.addEventListener('keydown', function (e) {
  if (!MB.DM.mo || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'Escape') { if (MB.$('.lop')) MB.dong(); else if (!document.fullscreenElement) mbDongDemo(); }
  else if (e.key === 'ArrowLeft') mbBuoc(-1);
  else if (e.key === 'ArrowRight') mbBuoc(1);
});
document.addEventListener('fullscreenchange', function () { setTimeout(mbCanKhung, 60); });

/* ---------- Trang xem theo phần ---------- */
function mbVeTrang() {
  var goc = document.getElementById('noiDung'); if (!goc) return;
  var loc = thamSo.get('phan'), cuu = MB.tt; MB.tt = {}; MB.DM.trang = true;
  var menu = '<h3>Các phần</h3><a href="?" class="' + (loc ? '' : 'on') + '"><b>Tất cả</b><span>Mọi phần của ứng dụng</span><em>' + MB.dsMan().length + ' màn</em></a>' +
    MB.cacPhan().map(function (p) {
      var so = p.man.filter(function (m) { return !m.an; }).length;
      return '<a href="?phan=' + encodeURIComponent(p.ma) + '" class="' + (loc === p.ma ? 'on' : '') + '"><b>' + p.ma + '</b><span>' + p.ten + '</span><em>' + so + ' màn</em></a>';
    }).join('');
  var h = MB.loi.length ? '<div class="phan-h" style="border-left-color:#B91C1C"><h2 class="dm-loi">Lỗi khai báo</h2><ul>' + MB.loi.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' : '';
  MB.cacPhan().forEach(function (p) {
    if (loc && loc !== p.ma) return;
    h += '<section class="phan" id="p-' + p.ma + '"><div class="phan-h"><h2><span>' + p.ma + '</span>' + p.ten + (p.them ? '<span class="nhan-them">Bổ sung cho mobile</span>' : '') + (p.boTruoc ? '<span class="nhan-bo">UC v4 đề xuất bỏ, dựng theo yêu cầu</span>' : '') + '</h2>' +
      '<div class="phan-m"><span>Tệp sửa: <code>' + p.tep + '</code></span>' + (p.ba ? '<span>BA phụ trách: ' + p.ba + '</span>' : '') + '<span>' + p.man.length + ' màn</span></div>' +
      (p.uc && p.uc.length ? '<table><tr><th style="width:80px">Mã UC</th><th>Tính năng</th><th style="width:240px">Màn hình</th></tr>' + p.uc.map(function (u) {
        var mh = p.man.filter(function (m) { return (m.uc || '').split(/[,\s]+/).indexOf(u[0]) >= 0; }).map(function (m) { return m.ma; });
        return '<tr><td>' + u[0] + '</td><td>' + u[1] + '</td><td>' + (mh.join(', ') || '<span class="dm-loi">Chưa có màn</span>') + '</td></tr>';
      }).join('') + '</table>' : '') +
      (p.nguon && p.nguon.length ? '<div class="phan-m" style="margin-top:8px"><span>Căn cứ: ' + p.nguon.join('; ') + '</span></div>' : '') +
      (p.ghi && p.ghi.length ? '<ul>' + p.ghi.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul>' : '') + '</div><div class="gallery">';
    p.man.forEach(function (m) {
      if (m.an) return;
      var noi; try { noi = m.ve({}); } catch (e) { noi = sb() + '<div class="body"><div class="trong-kq">Lỗi khi vẽ: ' + esc(e.message) + '</div></div>'; }
      h += '<figure id="m-' + m.ma + '"><div class="phone"><div class="scr">' + noi + '</div></div><figcaption><span class="ma-man">' + m.ma + '</span><b>' + m.ten + '</b>' + (m.uc ? '<span class="uc">' + m.uc + '</span>' : '') +
        (m.them ? '<span class="nhan-them">Bổ sung cho mobile</span>' : '') + '<button class="bam-thu" onclick="mbMoDemo(\'' + m.ma + '\')">Bấm thử</button>' +
        (m.ghi.length ? '<ul>' + m.ghi.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul>' : '') + '</figcaption></figure>';
    });
    h += '</div></section>';
  });
  document.getElementById('menuPhan').innerHTML = menu;
  goc.innerHTML = h;
  MB.tt = cuu;
}

/* ---------- Chạy ---------- */
MB.chay = function () {
  mbApNen();
  var z = localStorage.getItem('mb-zoom'), oz = document.getElementById('zoom');
  if (z && oz) { oz.value = z; mbDoiZoom(z); }
  document.querySelectorAll('[data-nen]').forEach(function (b) { b.classList.toggle('on', b.dataset.nen === NEN); });
  /* Trên điện thoại vào thẳng ứng dụng; trang xem các màn chỉ vẽ khi cần, cho nhẹ máy */
  var ma = thamSo.get('demo') || (mbDt() && !thamSo.get('phan') ? MB.app.dau : '');
  if (!ma || !mbDt()) mbVeTrang();
  if (ma) mbMoDemo(ma);
};

/* ---------- Kiểm tra cả ứng dụng (dùng khi rà soát): trả danh sách lỗi theo từng màn ---------- */
/* Số phần tử tràn ra ngoài mép trái, mép phải của màn */
function mbTran(scr) {
  var s = scr.getBoundingClientRect();
  return [].filter.call(scr.querySelectorAll('*'), function (e) { var r = e.getBoundingClientRect(); return r.width > 0 && (r.right > s.right + 1 || r.left < s.left - 1) && !e.closest('.chips, .lop, .dau-td, .dn-td, .dn-wm, .dn-tia, .dn-hero, .dau-song, .toast, svg'); }).length;
}
/* Mở tạm các khối đang ẩn (hiện theo lựa chọn) để đo tràn và chữ bị cắt, rồi ẩn lại */
function mbKhoiAn(scr) {
  var an = [].filter.call(scr.querySelectorAll('.body [style*="display"]'), function (e) { return e.style.display === 'none' && !e.classList.contains('tim-x'); });
  if (!an.length) return { tran: 0, catChu: [] };
  an.forEach(function (e) { e.style.display = ''; });
  var kq = { tran: mbTran(scr), catChu: mbCatChu(scr) };
  an.forEach(function (e) { e.style.display = 'none'; });
  return kq;
}
/* phan: mã phần cần kiểm; bỏ trống là cả ứng dụng */
MB.kiemTatCa = function (phan) {
  var kq = [], cu = MB.DM.cur, dsMa = Object.keys(MB.man).filter(function (k) { return !phan || MB.man[k].p.ma === phan; });
  if (!MB.DM.mo) mbMoDemo(MB.app.dau);
  dsMa.forEach(function (k) {
    MB.tt = {}; MB.DM.gt = {}; MB.DM.loiVe = null; MB.nhay(k);
    var scr = MB.scr(), body = scr.querySelector('.body');
    var tran = mbTran(scr), an = mbKhoiAn(scr);
    var l = { ma: k, phan: MB.man[k].p.ma, chua: MB.DM.chua.map(function (e) { return mbChu(e).slice(0, 50); }), khongKhop: MB.DM.khongKhop.slice(), dichSai: MB.DM.dichSai.slice(), tran: tran, loiVe: MB.DM.loiVe, maTrenMan: mbMaTrenMan(scr), ghiCam: mbGhiCam(scr), catChu: mbCatChu(scr), satDau: mbSatDau(scr), nutNgoai: mbNutNgoai(scr), khoiAn: an.tran || an.catChu.length ? an : null };
    if (l.chua.length || l.khongKhop.length || l.dichSai.length || l.tran || l.loiVe || l.maTrenMan.length || l.ghiCam.length || l.catChu.length || l.satDau || l.nutNgoai.length || l.khoiAn) kq.push(l);
  });
  MB.tt = {}; if (cu) MB.nhay(cu);
  return { loiKhaiBao: MB.loi, man: dsMa.length, loi: kq };
};
/* Nút «Kiểm tra» trên trang xem: kiểm phần đang mở (hoặc cả ứng dụng), hiện kết quả bằng lời để BA tự sửa */
function mbKiem() {
  var phan = thamSo.get('phan'), daMo = MB.DM.mo, r = MB.kiemTatCa(phan), goc = document.getElementById('noiDung');
  if (!daMo) mbDongDemo();
  var TEN = { chua: 'Chỗ trông bấm được nhưng chưa có thao tác', khongKhop: 'Dòng bam không tìm thấy phần tử trên màn', dichSai: 'Màn đích chưa có', maTrenMan: 'Còn mã quy tắc, mã thông báo trên màn', ghiCam: 'Ghi chú không được đưa lên màn', catChu: 'Chữ bị cắt', nutNgoai: 'Nút thao tác của cả màn chưa nằm ở thanh nút cuối màn hình' };
  function ds(a) { return a.map(function (x) { return '«' + esc(typeof x === 'string' ? x : JSON.stringify(x)) + '»'; }).join(', '); }
  var h = r.loi.map(function (l) {
    var c = Object.keys(TEN).filter(function (k) { return l[k].length; }).map(function (k) { return TEN[k] + ': ' + ds(l[k]); });
    if (l.tran) c.push('Nội dung tràn ra ngoài mép màn: ' + l.tran + ' phần tử');
    if (l.loiVe) c.push('Lỗi khi vẽ: ' + esc(String(l.loiVe)));
    if (l.satDau) c.push('Nội dung sát thanh tiêu đề');
    if (l.khoiAn) c.push('Khối chỉ hiện theo lựa chọn bị tràn hoặc cắt chữ' + (l.khoiAn.catChu.length ? ': ' + ds(l.khoiAn.catChu) : ''));
    return '<li><a href="#" onclick="mbMoDemo(\'' + l.ma + '\');return false">' + l.ma + '</a> ' + MB.man[l.ma].m.ten + '<ul>' + c.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></li>';
  }).join('');
  var cu = document.getElementById('kqKiem'); if (cu) cu.remove();
  goc.insertAdjacentHTML('afterbegin', '<div class="phan-h" id="kqKiem" style="border-left-color:' + (h || r.loiKhaiBao.length ? '#B91C1C' : '#047857') + '"><h2>Kết quả kiểm tra ' + (phan ? 'phần ' + esc(phan) : 'cả ứng dụng') + '</h2>' +
    '<div class="phan-m"><span>Đã kiểm ' + r.man + ' màn, chế độ ' + (NEN === 'and' ? 'Android' : 'iOS') + '</span><span>' + (r.loi.length ? r.loi.length + ' màn cần sửa' : 'Không có lỗi') + '</span></div>' + (h ? '<ul>' + h + '</ul>' : '') + '</div>');
  window.scrollTo(0, 0);
}
