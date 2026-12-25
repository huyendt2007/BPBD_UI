/* Phần II.15 Quản lý hướng dẫn nghiệp vụ và thẩm định - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý hướng dẫn nghiệp vụ và thẩm định (SRS_Quan_ly_huong_dan_nghiep_vu_tham_dinh.md, MH01 đến MH05, Quy tắc chung 1 đến 10).
   Mã UC theo danh sách UC v4: UC375 đến UC380.
   Trạng thái dùng trong MB.tt: tab15 (0 Hướng dẫn, 1 Thẩm định), hd15, td15 (danh sách sau khi thêm, sửa, xóa), iHd15, iTd15 (hồ sơ đang xem),
   sua15 (đang sửa), locHd15, locTd15 (bộ lọc). */
(function () {
  var NAY = '22/12/2026', NAM = '2026';
  var TT_HD = ['Mới tiếp nhận', 'Đang xử lý', 'Đã ban hành văn bản trả lời'];
  var MAU_HD = { 'Mới tiếp nhận': 'neu', 'Đang xử lý': 'info', 'Đã ban hành văn bản trả lời': 'ok', 'Quá hạn': 'err' };
  var TT_TD = ['Chờ xử lý', 'Đang thẩm định', 'Đã hoàn thành ban hành văn bản góp ý'];
  var MAU_TD = { 'Chờ xử lý': 'neu', 'Đang thẩm định': 'info', 'Đã hoàn thành ban hành văn bản góp ý': 'ok' };
  var KL = ['Đạt chất lượng', 'Đạt nhưng cần chỉnh sửa', 'Không đạt'];
  var MAU_KL = { 'Đạt chất lượng': 'ok', 'Đạt nhưng cần chỉnh sửa': 'ok', 'Không đạt': 'err' };
  var LOAI_HINH = ['Văn bản QPPL', 'Đề án', 'Dự án', 'Khác'];
  var DV_HD = ['Sở Tư pháp TP. Hà Nội', 'Sở Tư pháp Tỉnh Hà Nam', 'Sở Tư pháp Tỉnh Quảng Ninh', 'Sở Tư pháp TP. Hồ Chí Minh', 'Sở Tư pháp TP. Đà Nẵng', 'Sở Tư pháp Tỉnh Đồng Nai'];
  var CQ_TD = ['Bộ Tài chính', 'Bộ Công an', 'Ngân hàng Nhà nước Việt Nam', 'Sở Tư pháp Tỉnh Hà Nam'];
  var CHU_DE = ['Quyền sử dụng đất', 'Tài sản gắn liền với đất', 'Phương tiện giao thông', 'Thẩm quyền đăng ký', 'Hồ sơ, thủ tục'];
  var HOAN_HD = 'Đã ban hành văn bản trả lời', HOAN_TD = 'Đã hoàn thành ban hành văn bản góp ý';

  /* ---------- Dữ liệu mẫu ---------- */
  var HD = [
    { ma: 'YCHD-2026-0012', dv: 'Sở Tư pháp TP. Hà Nội', tt: 'Mới tiếp nhận', ngayTn: '18/12/2026', han: '15/01/2027',
      tomTat: 'Đề nghị hướng dẫn việc đăng ký thế chấp quyền sử dụng đất đối với thửa đất đang có tranh chấp về ranh giới với thửa liền kề.',
      tepCv: [['CV_1520_STP_HN_de_nghi_huong_dan.pdf', '0,8 MB']], soKh: '', ngayBh: '', nguoiKy: '', trichYeu: '', chuDe: [], tepTl: [] },
    { ma: 'YCHD-2026-0011', dv: 'Sở Tư pháp Tỉnh Quảng Ninh', tt: 'Đang xử lý', ngayTn: '25/11/2026', han: '10/12/2026',
      tomTat: 'Vướng mắc về thẩm quyền đăng ký biện pháp bảo đảm bằng tàu cá có chiều dài dưới 15 mét và hồ sơ chứng minh quyền sở hữu tàu cá.',
      tepCv: [['CV_2087_STP_QN.pdf', '1,1 MB']], soKh: '', ngayBh: '', nguoiKy: '', trichYeu: 'Hướng dẫn thẩm quyền đăng ký biện pháp bảo đảm bằng tàu cá.', chuDe: ['Phương tiện giao thông', 'Thẩm quyền đăng ký'], tepTl: [['Du_thao_CV_tra_loi_STP_QN.docx', '0,1 MB']] },
    { ma: 'YCHD-2026-0010', dv: 'Sở Tư pháp TP. Hồ Chí Minh', tt: 'Đang xử lý', ngayTn: '05/12/2026', han: '05/01/2027',
      tomTat: 'Đề nghị hướng dẫn thành phần hồ sơ đăng ký thay đổi nội dung thế chấp khi bên nhận thế chấp chuyển giao khoản nợ cho tổ chức khác.',
      tepCv: [['CV_3312_STP_HCM.pdf', '0,9 MB']], soKh: '', ngayBh: '', nguoiKy: '', trichYeu: '', chuDe: ['Hồ sơ, thủ tục'], tepTl: [] },
    { ma: 'YCHD-2026-0009', dv: 'Sở Tư pháp TP. Đà Nẵng', tt: HOAN_HD, ngayTn: '26/10/2026', han: '20/11/2026',
      tomTat: 'Đề nghị hướng dẫn đăng ký thế chấp tài sản gắn liền với đất hình thành trong tương lai trong dự án nhà ở thương mại.',
      tepCv: [['CV_1874_STP_DN.pdf', '0,7 MB']], soKh: '1186/BTP-ĐKGDBĐ', ngayBh: '12/11/2026', nguoiKy: 'Nguyễn Văn An - Cục trưởng',
      trichYeu: 'Hướng dẫn đăng ký thế chấp tài sản gắn liền với đất hình thành trong tương lai.', chuDe: ['Tài sản gắn liền với đất', 'Hồ sơ, thủ tục'],
      tepTl: [['CV_1186_BTP_DKGDBD_dong_dau.pdf', '0,6 MB'], ['CV_1186_BTP_DKGDBD_ban_thao.docx', '0,1 MB']] },
    { ma: 'YCHD-2026-0006', dv: 'Sở Tư pháp Tỉnh Đồng Nai', tt: HOAN_HD, ngayTn: '15/09/2026', han: '15/10/2026',
      tomTat: 'Đề nghị hướng dẫn xóa đăng ký thế chấp khi bên nhận thế chấp đã giải thể.', tepCv: [['CV_905_STP_DNai.pdf', '0,5 MB']],
      soKh: '1012/BTP-ĐKGDBĐ', ngayBh: '08/10/2026', nguoiKy: 'Lê Thị Hồng - Phó Cục trưởng', trichYeu: 'Hướng dẫn xóa đăng ký thế chấp khi bên nhận thế chấp đã giải thể.', chuDe: ['Hồ sơ, thủ tục'],
      tepTl: [['CV_1012_BTP_DKGDBD.pdf', '0,4 MB']] }
  ];
  var TD = [
    { ma: 'TDGY-2026-0005', loai: 'Văn bản QPPL', tt: 'Đang thẩm định', ten: 'Dự thảo Thông tư hướng dẫn đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung', cq: 'Bộ Tài chính',
      ngayTn: '10/12/2026', han: '24/12/2026', yKien: 'Đề nghị làm rõ thời điểm đăng ký có hiệu lực và việc cung cấp thông tin cho bên thứ ba.', kl: '',
      tepGoc: [['Du_thao_Thong_tu_chung_khoan.docx', '0,4 MB'], ['To_trinh_Bo_Tai_chinh.pdf', '1,2 MB']], tepVb: [] },
    { ma: 'TDGY-2026-0004', loai: 'Đề án', tt: 'Chờ xử lý', ten: 'Đề án nâng cao hiệu quả khai thác cơ sở dữ liệu về biện pháp bảo đảm phục vụ phòng, chống rửa tiền', cq: 'Ngân hàng Nhà nước Việt Nam',
      ngayTn: '18/12/2026', han: '08/01/2027', yKien: '', kl: '', tepGoc: [['De_an_NHNN.pdf', '2,3 MB']], tepVb: [] },
    { ma: 'TDGY-2026-0003', loai: 'Văn bản QPPL', tt: HOAN_TD, ten: 'Dự thảo Thông tư quy định về đăng ký, quản lý phương tiện giao thông cơ giới đường bộ', cq: 'Bộ Công an',
      ngayTn: '01/11/2026', han: '20/11/2026', yKien: 'Thống nhất về cơ bản; đề nghị bổ sung quy định kết nối thông tin đăng ký phương tiện với cơ sở dữ liệu về biện pháp bảo đảm.', kl: 'Đạt nhưng cần chỉnh sửa',
      tepGoc: [['Du_thao_TT_dang_ky_phuong_tien.docx', '0,6 MB']], tepVb: [['CV_gop_y_TDGY-2026-0003.pdf', '0,5 MB']] },
    { ma: 'TDGY-2026-0002', loai: 'Dự án', tt: HOAN_TD, ten: 'Dự án xây dựng Cổng thông tin đăng ký biện pháp bảo đảm cấp tỉnh', cq: 'Sở Tư pháp Tỉnh Hà Nam',
      ngayTn: '20/10/2026', han: '05/11/2026', yKien: 'Phạm vi dự án trùng với hệ thống đăng ký trực tuyến toàn quốc đang vận hành.', kl: 'Không đạt',
      tepGoc: [['Du_an_Cong_thong_tin.pdf', '3,1 MB']], tepVb: [['Bao_cao_tham_dinh_TDGY-2026-0002.pdf', '0,7 MB']] }
  ];

  /* ---------- Tiện ích cục bộ ---------- */
  function so(s) { var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function chep(o) { return JSON.parse(JSON.stringify(o)); }
  function tat(v) { return v === 'Tất cả' ? '' : v; }
  function tg2(t, m) { return '<span class="tg tg-' + m + '">' + t + '</span>'; }
  function veLai() { MB.di(MB.DM.cur, 0); }
  function oSo3(ds) { return oSo(ds).replace('class="tiles"', 'class="tiles" style="grid-template-columns:repeat(3,1fr)"'); }
  function theTT2(o, m) { return theTT(o).replace('the-tt t-' + mauTag(o.tt), 'the-tt t-' + m); }
  function kv2(n, g) { return kv(n, g || '-'); }
  function coChua(a, b) { return !b || (a || '').toLowerCase().indexOf(b.trim().toLowerCase()) >= 0; }
  function flCua(goc, nhan) {
    var r = null;
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); if (!r && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl; });
    return r;
  }
  function doc(goc, nhan) { var fl = flCua(goc, nhan); if (!fl) return ''; var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)'); return o ? o.value.trim() : (s ? s.textContent.trim() : ''); }
  function datGt(goc, nhan, v) {
    var fl = flCua(goc, nhan); if (!fl) return; var ip = fl.querySelector('.ip'), s = ip.querySelector(':scope > span');
    if (!s) { s = document.createElement('span'); ip.insertBefore(s, ip.firstChild); } s.className = v ? '' : 'ph'; s.textContent = v || 'Chọn';
  }
  function loi(goc, nhan, chu) {
    var fl = flCua(goc, nhan); if (!fl) { MB.bao(chu); return false; }
    var ip = fl.querySelector('.ip') || fl.querySelector('.card'), e = fl.querySelector('.er'); if (e) e.remove();
    if (ip.classList.contains('ip')) ip.classList.add('err');
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return false;
  }
  function loiTep(k, chu) {
    if (!k.querySelector('.er')) k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    k.scrollIntoView({ block: 'center', behavior: 'smooth' }); return false;
  }
  function tepCua(k) { return k ? [].map.call(k.querySelectorAll('.kt-ds .row'), function (r) { var p = r.querySelector('.r-p'); return [r.querySelector('.r-n').textContent, p ? p.textContent : '']; }) : []; }
  function tick(goc) { return [].filter.call(goc.querySelectorAll('.ck'), function (c) { return c.querySelector('.fa-square-check'); }).map(function (c) { return c.textContent.trim(); }); }
  /* Dấu * đỏ của trường «bắt buộc tùy điều kiện»: luôn hiện nhưng không để bộ kiểm chung bắt buộc; nút lưu tự kiểm theo điều kiện của SRS. */
  function saoDk(h) { return h.replace(/(<div class="fl-n"[^>]*>(?:<i[^>]*><\/i>)?[^<]*)/, '$1<span class="sao-dk" style="color:var(--red);margin-left:2px">*</span>'); }
  function nhomCk(nhan, ds, chon, cls) {
    return '<div class="fl ' + (cls || '') + '"><div class="fl-n">' + nhan + '</div><div class="card" style="padding:6px 12px;margin:0">' +
      ds.map(function (v) { return oTich(v, chon.indexOf(v) >= 0); }).join('') + '</div></div>';
  }
  function maMoi(l, tienTo) { var n = 0; l.forEach(function (r) { if (r.ma.indexOf(tienTo) === 0) { var x = +r.ma.slice(-4); if (x > n) n = x; } }); return tienTo + ('000' + (n + 1)).slice(-4); }
  function boForm(ma) { MB.DM.ngan = MB.DM.ngan.filter(function (x) { return x !== ma; }); }

  function dsHd(tt) { return tt.hd15 || HD; }
  function dsTd(tt) { return tt.td15 || TD; }
  function ttHienHd(r) { return r.tt !== HOAN_HD && so(r.han) < so(NAY) ? 'Quá hạn' : r.tt; }

  /* ---------- II.15-01 Danh sách (hai tab) ---------- */
  var LOC_HD = { ma: '', dv: '', soKh: '', tu: '22/10/2026', den: NAY, tt: '' };
  function locHd(tt) { return tt.locHd15 || LOC_HD; }
  function locTd(tt) { return tt.locTd15 || {}; }
  function khopHd(r, l) {
    var h = ttHienHd(r);
    return coChua(r.ma, l.ma) && coChua(r.dv, l.dv) && coChua(r.soKh, l.soKh) && (!l.tu || so(r.ngayTn) >= so(l.tu)) && (!l.den || so(r.ngayTn) <= so(l.den)) && (!l.tt || h === l.tt);
  }
  function khopTd(r, l) { return coChua(r.ma, l.ma) && coChua(r.ten, l.ten) && coChua(r.cq, l.cq) && (!l.loai || r.loai === l.loai) && (!l.tt || r.tt === l.tt); }
  function ngan(s, n) { return s.length > n ? s.slice(0, n - 3) + '...' : s; }
  function theHd(r, i) {
    var h = ttHienHd(r), m = MAU_HD[h];
    return '<div class="card vien v-' + m + '" data-i="' + i + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + tg2(h, m) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + r.dv + '</div><div class="hs-p">' + ngan(r.tomTat, 100) + '</div>' +
      '<div class="hs-p">Tiếp nhận ' + r.ngayTn + ' · Hạn xử lý ' + r.han + '</div>' +
      (r.soKh ? '<div class="hs-p"><i class="fa-solid fa-file-pdf" style="color:var(--red)"></i> ' + r.soKh + ' · ' + (r.ngayBh || '-') + '</div>' : '') + '</div>';
  }
  function theTd(r, i) {
    var m = MAU_TD[r.tt];
    return '<div class="card vien v-' + m + '" data-i="' + i + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + tg2(r.tt, m) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + ngan(r.ten, 80) + '</div><div class="hs-p">' + r.loai + ' · ' + r.cq + '</div>' +
      '<div class="hs-1" style="margin-top:2px"><span class="hs-p">Tiếp nhận ' + r.ngayTn + ' · Hạn ' + r.han + '</span>' + (r.kl ? tg2(r.kl, MAU_KL[r.kl]) : '<span class="hs-p">-</span>') + '</div></div>';
  }
  function veDs(tt) {
    var tab = tt.tab15 || 0, all, kq = [], c = [], body;
    if (!tab) {
      var l = locHd(tt); all = dsHd(tt);
      all.forEach(function (r, i) { if (khopHd(r, l)) kq.push(i); });
      if (l.ma) c.push('Mã: ' + l.ma); if (l.dv) c.push('Đơn vị: ' + l.dv); if (l.soKh) c.push('Số văn bản: ' + l.soKh); if (l.tt) c.push('Trạng thái: ' + l.tt);
      var ks = kq.map(function (i) { return all[i]; });
      body = ghiNho('<i class="fa-solid fa-calendar"></i> Ngày tiếp nhận ' + (l.tu || '...') + ' — ' + (l.den || '...') + (c.length ? '<br><i class="fa-solid fa-filter"></i> ' + c.join('; ') : '') + ' · <span class="lk">Thiết lập lại</span>') +
        oSo3([['Đang xử lý', ks.filter(function (r) { return ttHienHd(r) === 'Đang xử lý' || ttHienHd(r) === 'Mới tiếp nhận'; }).length, '#2563EB'],
          ['Quá hạn', ks.filter(function (r) { return ttHienHd(r) === 'Quá hạn'; }).length, '#DC2626'], ['Đã ban hành', ks.filter(function (r) { return r.tt === HOAN_HD; }).length, '#059669']]) +
        '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + kq.length + '</b> hồ sơ hướng dẫn</span><span class="lk"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</span></div>' +
        (kq.length ? kq.map(function (i) { return theHd(all[i], i); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass'));
    } else {
      var lt = locTd(tt); all = dsTd(tt);
      all.forEach(function (r, i) { if (khopTd(r, lt)) kq.push(i); });
      if (lt.ma) c.push('Mã: ' + lt.ma); if (lt.ten) c.push('Tên dự thảo: ' + lt.ten); if (lt.cq) c.push('Cơ quan: ' + lt.cq); if (lt.loai) c.push('Loại hình: ' + lt.loai); if (lt.tt) c.push('Trạng thái: ' + lt.tt);
      var kt = kq.map(function (i) { return all[i]; });
      body = (c.length ? ghiNho('<i class="fa-solid fa-filter"></i> ' + c.join('; ') + ' · <span class="lk">Thiết lập lại</span>') : '') +
        oSo3([['Chờ xử lý', kt.filter(function (r) { return r.tt === 'Chờ xử lý'; }).length, '#6B7280'], ['Đang thẩm định', kt.filter(function (r) { return r.tt === 'Đang thẩm định'; }).length, '#2563EB'],
          ['Đã hoàn thành', kt.filter(function (r) { return r.tt === HOAN_TD; }).length, '#059669']]) +
        '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + kq.length + '</b> hồ sơ thẩm định</span><span class="lk"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</span></div>' +
        (kq.length ? kq.map(function (i) { return theTd(all[i], i); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass'));
    }
    return khung({ nav: nav({ tieuDe: 'Hướng dẫn, thẩm định', lui: 'Nghiệp vụ', phai: ni('fa-plus') + nutLoc() }), body: seg(['Hướng dẫn nghiệp vụ', 'Thẩm định, góp ý'], tab) + body, tab: 2 });
  }
  function moLoc() {
    var d;
    if (!(MB.tt.tab15 || 0)) {
      var l = locHd(MB.tt);
      d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: truong('Mã quản lý hồ sơ', l.ma, { ph: 'Ví dụ: YCHD-2026-0001' }) + truong('Đơn vị gửi yêu cầu', l.dv, { ph: 'Nhập tên đơn vị...' }) +
        truong('Số/Ký hiệu trả lời', l.soKh, { ph: 'Ví dụ: 12/BTP-ĐKGDBĐ' }) + truong('Từ ngày', l.tu, { ngay: 1 }) + truong('Đến ngày', l.den, { ngay: 1 }) +
        truong('Trạng thái hồ sơ', l.tt || 'Tất cả', { ds: ['Tất cả'].concat(TT_HD, ['Quá hạn']) }),
        duoi: btn('Thiết lập lại', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
        bam: [['.sh-f .btn', 'Thiết lập lại', function () { MB.tt.locHd15 = null; MB.dong(); veLai(); MB.bao('Đã thiết lập lại bộ lọc.'); }],
          ['.sh-f .btn', 'Tìm kiếm', function () {
            var tu = doc(d, 'Từ ngày'), den = doc(d, 'Đến ngày');
            if (tu && den && so(tu) > so(den)) return loi(d, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày');
            MB.tt.locHd15 = { ma: doc(d, 'Mã quản lý hồ sơ'), dv: doc(d, 'Đơn vị gửi yêu cầu'), soKh: doc(d, 'Số/Ký hiệu trả lời'), tu: tu, den: den, tt: tat(doc(d, 'Trạng thái hồ sơ')) };
            var n = dsHd(MB.tt).filter(function (r) { return khopHd(r, MB.tt.locHd15); }).length;
            MB.dong(); veLai(); MB.bao('Tìm thấy ' + n + ' hồ sơ hướng dẫn.');
          }]] });
    } else {
      var lt = locTd(MB.tt);
      d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: truong('Mã hồ sơ thẩm định/góp ý', lt.ma, { ph: 'Ví dụ: TDGY-2026-0001' }) + truong('Tên dự thảo văn bản/đề án/dự án', lt.ten, { ph: 'Nhập từ khóa tên dự thảo...' }) +
        truong('Cơ quan/Đơn vị chủ trì soạn thảo', lt.cq, { ph: 'Nhập cơ quan chủ trì...' }) + truong('Loại hình hồ sơ', lt.loai || 'Tất cả', { ds: ['Tất cả'].concat(LOAI_HINH) }) +
        truong('Trạng thái hồ sơ', lt.tt || 'Tất cả', { ds: ['Tất cả'].concat(TT_TD) }),
        duoi: btn('Thiết lập lại', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
        bam: [['.sh-f .btn', 'Thiết lập lại', function () { MB.tt.locTd15 = null; MB.dong(); veLai(); MB.bao('Đã thiết lập lại bộ lọc.'); }],
          ['.sh-f .btn', 'Tìm kiếm', function () {
            MB.tt.locTd15 = { ma: doc(d, 'Mã hồ sơ thẩm định/góp ý'), ten: doc(d, 'Tên dự thảo văn bản/đề án/dự án'), cq: doc(d, 'Cơ quan/Đơn vị chủ trì soạn thảo'), loai: tat(doc(d, 'Loại hình hồ sơ')), tt: tat(doc(d, 'Trạng thái hồ sơ')) };
            var n = dsTd(MB.tt).filter(function (r) { return khopTd(r, MB.tt.locTd15); }).length;
            MB.dong(); veLai(); MB.bao('Tìm thấy ' + n + ' hồ sơ thẩm định.');
          }]] });
    }
  }
  function xuatDs() {
    var tab = MB.tt.tab15 || 0, n = tab ? dsTd(MB.tt).filter(function (r) { return khopTd(r, locTd(MB.tt)); }).length : dsHd(MB.tt).filter(function (r) { return khopHd(r, locHd(MB.tt)); }).length;
    if (!n) { MB.bao('Không có dữ liệu để xuất Excel.'); return; }
    MB.bao(tab ? 'Đang kết xuất và tải về Sổ theo dõi công tác thẩm định, góp ý dự thảo...' : 'Đang tạo và tải tệp Excel báo cáo hướng dẫn chuyên môn...');
    MB.sau(function () { MB.bao('Kết xuất tệp thành công.'); }, 1200);
  }
  function moForm(tab, sua) { MB.tt.sua15 = sua ? 1 : 0; var m = tab ? 'II.15-05' : 'II.15-03'; MB.xoaGt(m); MB.di(m); }

  /* ---------- II.15-02 Chi tiết hồ sơ hướng dẫn ---------- */
  function veCtHd(tt) {
    var r = dsHd(tt)[tt.iHd15 || 0], h = ttHienHd(r), khoa = r.tt === HOAN_HD;
    return khung({ nav: nav({ tieuDe: 'Chi tiết hồ sơ hướng dẫn', lui: 'Danh sách', phai: khoa ? '' : nutThem() }),
      body: theTT2({ tt: h, ma: r.ma, phu: r.dv, ic: 'fa-book-open' }, MAU_HD[h]) +
        (khoa ? ghiNho('<i class="fa-solid fa-lock"></i> Hồ sơ đã ban hành văn bản trả lời, chỉ xem.') : '') +
        nhom('Thông tin tiếp nhận yêu cầu (Công văn đến)', [kv('Mã quản lý hồ sơ', r.ma), kv('Đơn vị/Tổ chức gửi yêu cầu', r.dv), kv('Trạng thái xử lý hồ sơ', r.tt),
          kv('Ngày tiếp nhận yêu cầu', r.ngayTn), kv('Hạn xử lý / Trả lời', r.han), kv('Tóm tắt nội dung vướng mắc', r.tomTat)]) +
        '<div style="height:10px"></div>' + khoiTep(r.tepCv || [], 'File đính kèm công văn yêu cầu', { chiXem: 1, ghi: (r.tepCv || []).length ? '' : 'Không có tệp đính kèm' }) +
        nhom('Thông tin văn bản trả lời (Công văn đi)', [kv2('Số / Ký hiệu văn bản trả lời', r.soKh), kv2('Ngày ban hành văn bản', r.ngayBh), kv2('Người ký ban hành', r.nguoiKy),
          kv2('Trích yếu nội dung', r.trichYeu), kv2('Từ khóa / Chủ đề nghiệp vụ', (r.chuDe || []).join(', '))]) +
        '<div style="height:10px"></div>' + khoiTep(r.tepTl || [], 'Tài liệu đính kèm văn bản trả lời chính thức', { chiXem: 1, ghi: (r.tepTl || []).length ? '' : 'Không có tệp đính kèm' }),
      duoi: khoa ? btn('Đóng', 't') : btn('Cập nhật hồ sơ', 'f', 'fa-pen') });
  }
  function xoaHs(tab) {
    var l = tab ? dsTd(MB.tt) : dsHd(MB.tt), i = tab ? MB.tt.iTd15 || 0 : MB.tt.iHd15 || 0, r = l[i];
    MB.hoi('Xóa hồ sơ', 'Bạn có chắc chắn muốn xóa bản ghi ' + r.ma + ' không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
      l = l.slice(); l.splice(i, 1); if (tab) MB.tt.td15 = l; else MB.tt.hd15 = l;
      MB.bao('Xóa bản ghi thành công.'); MB.di('II.15-01');
    }]]);
  }

  /* ---------- II.15-03 Tiếp nhận, cập nhật yêu cầu hướng dẫn ---------- */
  function veFormHd(tt) {
    var sua = !!tt.sua15, l = dsHd(tt), r = sua ? l[tt.iHd15 || 0] : null;
    function g(x, md) { return r ? (r[x] || '') : (md || ''); }
    var ma = r ? r.ma : maMoi(l, 'YCHD-' + NAM + '-');
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật hồ sơ' : 'Tiếp nhận yêu cầu', lui: sua ? 'Chi tiết' : 'Danh sách' }),
      body: muc('Thông tin tiếp nhận yêu cầu (Công văn đến)', 'fa-inbox') +
        truong('Mã quản lý hồ sơ', ma, { bb: 1, chiDoc: 1 }) + truong('Đơn vị/Tổ chức gửi yêu cầu', g('dv'), { bb: 1, ds: DV_HD, ph: 'Chọn đơn vị' }) +
        truong('Trạng thái xử lý hồ sơ', g('tt', 'Mới tiếp nhận'), { bb: 1, ds: TT_HD }) + truong('Ngày tiếp nhận yêu cầu', g('ngayTn'), { bb: 1, ngay: 1 }) +
        truong('Hạn xử lý / Trả lời', g('han'), { bb: 1, ngay: 1 }) +
        truong('Tóm tắt nội dung vướng mắc cần hướng dẫn', g('tomTat'), { bb: 1, cao: 1, ph: 'Nhập tóm tắt nội dung chi tiết...' }) +
        khoiTep(r ? r.tepCv : [], 'File đính kèm công văn yêu cầu', { ghi: 'Bản quét công văn đến (.pdf, .jpg, .jpeg, .png); tối đa 25MB mỗi tệp.' }) +
        muc('Thông tin văn bản trả lời chuyên môn, nghiệp vụ (Công văn đi)', 'fa-paper-plane') +
        '<div class="k2-note">' + ghiNho('<i class="fa-solid fa-lock"></i> Chọn Trạng thái xử lý hồ sơ «Đang xử lý» để nhập thông tin văn bản trả lời.') + '</div>' +
        '<div class="khoi2">' + saoDk(truong('Số / Ký hiệu văn bản trả lời', g('soKh'), { ph: 'Ví dụ: 12/BTP-ĐKGDBĐ' })) + saoDk(truong('Ngày ban hành văn bản', g('ngayBh'), { ngay: 1 })) +
        saoDk(truong('Người ký ban hành', g('nguoiKy'), { ph: 'Họ và tên lãnh đạo ký...' })) + saoDk(truong('Trích yếu nội dung văn bản trả lời', g('trichYeu'), { cao: 1, ph: 'Nhập trích yếu chi tiết văn bản hướng dẫn...' })) +
        nhomCk('Từ khóa / Chủ đề nghiệp vụ vướng mắc', CHU_DE, r ? r.chuDe || [] : [], 'o-cd') +
        saoDk(khoiTep(r ? r.tepTl : [], 'Tài liệu đính kèm văn bản trả lời chính thức', { ghi: 'Văn bản đóng dấu (.pdf, .jpg, .jpeg, .png) và bản thảo (.doc, .docx); tối đa 25MB mỗi tệp.' })) + '</div>',
      duoi: btn('Lưu nháp', 't') + btn('Lưu & Hoàn thành', 'f').replace('class="btn', 'style="flex:1.6 1 0" class="btn') });
  }
  function khoaK2(b) {
    var moi = doc(b, 'Trạng thái xử lý hồ sơ') === 'Mới tiếp nhận', k2 = b.querySelector('.khoi2');
    k2.style.opacity = moi ? '.5' : ''; k2.style.pointerEvents = moi ? 'none' : '';
    b.querySelector('.k2-note').style.display = moi ? '' : 'none';
  }
  function kiemK2(b) {
    var ok = true, tn = doc(b, 'Ngày tiếp nhận yêu cầu'), bh;
    ['Số / Ký hiệu văn bản trả lời', 'Ngày ban hành văn bản', 'Người ký ban hành', 'Trích yếu nội dung văn bản trả lời'].forEach(function (n) { if (!doc(b, n)) ok = loi(b, n, 'Đây là trường bắt buộc') && ok; });
    var k = b.querySelector('.khoi2 .khoi-tep'); if (!k.querySelector('.kt-ds .row')) ok = loiTep(k, 'Đây là trường bắt buộc') && ok;
    bh = doc(b, 'Ngày ban hành văn bản');
    if (bh && so(bh) > so(NAY)) ok = loi(b, 'Ngày ban hành văn bản', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    else if (bh && tn && so(bh) < so(tn)) ok = loi(b, 'Ngày ban hành văn bản', 'Ngày ban hành văn bản không được trước ngày tiếp nhận yêu cầu.');
    return ok;
  }
  function luuHd(hoanThanh) {
    var b = MB.scr().querySelector('.body');
    if (!MB.kiem(b)) return;
    var tn = doc(b, 'Ngày tiếp nhận yêu cầu'), han = doc(b, 'Hạn xử lý / Trả lời');
    if (so(tn) > so(NAY)) return loi(b, 'Ngày tiếp nhận yêu cầu', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (so(han) < so(tn)) return loi(b, 'Hạn xử lý / Trả lời', 'Hạn xử lý không được trước ngày tiếp nhận.');
    if (hoanThanh && doc(b, 'Trạng thái xử lý hồ sơ') === 'Mới tiếp nhận') { datGt(b, 'Trạng thái xử lý hồ sơ', 'Đang xử lý'); khoaK2(b); }
    var tt = hoanThanh ? HOAN_HD : doc(b, 'Trạng thái xử lý hồ sơ');
    if (tt === HOAN_HD && !kiemK2(b)) return;
    var bh = doc(b, 'Ngày ban hành văn bản');
    if (bh && so(bh) > so(NAY)) return loi(b, 'Ngày ban hành văn bản', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (bh && so(bh) < so(tn)) return loi(b, 'Ngày ban hành văn bản', 'Ngày ban hành văn bản không được trước ngày tiếp nhận yêu cầu.');
    var ks = b.querySelectorAll('.khoi-tep'), sua = !!MB.tt.sua15, l = dsHd(MB.tt).slice(), i = MB.tt.iHd15 || 0;
    var v = { ma: doc(b, 'Mã quản lý hồ sơ'), dv: doc(b, 'Đơn vị/Tổ chức gửi yêu cầu'), tt: tt, ngayTn: tn, han: han, tomTat: doc(b, 'Tóm tắt nội dung vướng mắc cần hướng dẫn'), tepCv: tepCua(ks[0]),
      soKh: doc(b, 'Số / Ký hiệu văn bản trả lời'), ngayBh: bh, nguoiKy: doc(b, 'Người ký ban hành'), trichYeu: doc(b, 'Trích yếu nội dung văn bản trả lời'), chuDe: tick(b.querySelector('.o-cd')), tepTl: tepCua(ks[1]) };
    if (sua) l[i] = Object.assign({}, l[i], v); else { l.unshift(v); MB.tt.iHd15 = 0; }
    MB.tt.hd15 = l; MB.tt.tab15 = 0;
    MB.bao(hoanThanh ? 'Lưu và ban hành văn bản thành công. Hồ sơ đã được khóa cứng.' : 'Lưu nháp hồ sơ thành công');
    boForm('II.15-03'); MB.di('II.15-01');
  }

  /* ---------- II.15-04 Chi tiết hồ sơ thẩm định ---------- */
  function veCtTd(tt) {
    var r = dsTd(tt)[tt.iTd15 || 0], khoa = r.tt === HOAN_TD;
    return khung({ nav: nav({ tieuDe: 'Chi tiết hồ sơ thẩm định', lui: 'Danh sách', phai: nutThem() }),
      body: theTT2({ tt: r.tt, ma: r.ma, phu: r.ten, ic: 'fa-scale-balanced' }, MAU_TD[r.tt]) +
        (khoa ? ghiNho('<i class="fa-solid fa-lock"></i> Hồ sơ đã hoàn thành ban hành văn bản góp ý, chỉ xem.') : '') +
        nhom('Thông tin hồ sơ thẩm định', [kv('Mã hồ sơ thẩm định/góp ý', r.ma), kv('Loại hình hồ sơ', r.loai), kv('Trạng thái hồ sơ', r.tt), kv('Tên dự thảo', r.ten), kv('Cơ quan chủ trì soạn thảo', r.cq),
          kv('Ngày tiếp nhận hồ sơ', r.ngayTn), kv('Hạn hoàn thành thẩm định', r.han), kv2('Ý kiến thẩm định sơ bộ', r.yKien), kv('Kết luận thẩm định', r.kl ? tg2(r.kl, MAU_KL[r.kl]) : '-')]) +
        '<div style="height:10px"></div>' + khoiTep(r.tepGoc || [], 'Tài liệu dự thảo gốc', { chiXem: 1, ghi: (r.tepGoc || []).length ? '' : 'Không có tệp đính kèm' }) +
        khoiTep(r.tepVb || [], 'Văn bản đóng góp ý kiến / báo cáo thẩm định chính thức', { chiXem: 1, ghi: (r.tepVb || []).length ? '' : 'Không có tệp đính kèm' }),
      duoi: khoa ? btn('Đóng', 't') : btn('Cập nhật hồ sơ', 'f', 'fa-pen') });
  }
  function xuatSo(ma) {
    if (!ma) { MB.bao('Vui lòng lưu hồ sơ trước khi xuất Sổ theo dõi hồ sơ.'); return; }
    MB.bao('Đang xuất file Excel thông tin chi tiết hồ sơ thẩm định...');
    MB.sau(function () { MB.bao('Kết xuất tệp thành công.'); MB.chiaSe('So_theo_doi_ho_so_' + ma + '.xlsx'); }, 1200);
  }

  /* ---------- II.15-05 Tiếp nhận, cập nhật hồ sơ thẩm định ---------- */
  function veFormTd(tt) {
    var sua = !!tt.sua15, l = dsTd(tt), r = sua ? l[tt.iTd15 || 0] : null;
    function g(x, md) { return r ? (r[x] || '') : (md || ''); }
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật hồ sơ' : 'Tiếp nhận dự thảo', lui: sua ? 'Chi tiết' : 'Danh sách', phai: ni('fa-file-excel') }),
      body: muc('Thông tin hồ sơ thẩm định', 'fa-scale-balanced') +
        truong('Mã hồ sơ thẩm định/góp ý', r ? r.ma : maMoi(l, 'TDGY-' + NAM + '-'), { bb: 1, chiDoc: 1 }) + truong('Loại hình hồ sơ', g('loai'), { bb: 1, ds: LOAI_HINH, ph: 'Chọn loại hình' }) +
        truong('Trạng thái hồ sơ', g('tt', 'Chờ xử lý'), { bb: 1, ds: TT_TD }) +
        truong('Tên dự thảo văn bản / đề án / dự án', g('ten'), { bb: 1, cao: 1, ph: 'Nhập tên đầy đủ của dự thảo văn bản...' }) +
        truong('Cơ quan/Đơn vị chủ trì soạn thảo', g('cq'), { bb: 1, ds: CQ_TD, ph: 'Chọn cơ quan' }) + truong('Ngày tiếp nhận hồ sơ', g('ngayTn'), { bb: 1, ngay: 1 }) +
        truong('Hạn hoàn thành thẩm định', g('han'), { bb: 1, ngay: 1 }) +
        truong('Nội dung / Ý kiến thẩm định sơ bộ', g('yKien'), { cao: 1, ph: 'Nhập ghi chú ý kiến sơ bộ...' }) +
        saoDk(truong('Kết luận thẩm định', g('kl'), { ds: KL, ph: 'Chưa kết luận' })) +
        muc('Hồ sơ dự thảo gốc gửi đến (Công văn đến)', 'fa-inbox') +
        khoiTep(r ? r.tepGoc : [], 'Tài liệu dự thảo gốc', { ghi: 'Định dạng .pdf, .doc, .docx, .xls, .xlsx, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp.' }) +
        muc('Văn bản báo cáo chính thức được ban hành (Công văn đi)', 'fa-paper-plane') +
        '<div class="k3">' + saoDk(khoiTep(r ? r.tepVb : [], 'Văn bản đóng góp ý kiến / báo cáo thẩm định chính thức', { ghi: 'Bản đã đóng dấu (.pdf, .jpg, .jpeg, .png); tối đa 25MB mỗi tệp. Bắt buộc khi hoàn thành thẩm định.' })) + '</div>',
      duoi: btn('Lưu nháp', 't') + btn('Lưu & Hoàn thành', 'f').replace('class="btn', 'style="flex:1.6 1 0" class="btn') });
  }
  function luuTd(hoanThanh) {
    var b = MB.scr().querySelector('.body');
    if (!MB.kiem(b)) return;
    var tn = doc(b, 'Ngày tiếp nhận hồ sơ'), han = doc(b, 'Hạn hoàn thành thẩm định');
    if (so(tn) > so(NAY)) return loi(b, 'Ngày tiếp nhận hồ sơ', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (so(han) < so(tn)) return loi(b, 'Hạn hoàn thành thẩm định', 'Hạn xử lý không được trước ngày tiếp nhận.');
    var tt = hoanThanh ? HOAN_TD : doc(b, 'Trạng thái hồ sơ'), k = b.querySelector('.k3 .khoi-tep');
    if (tt === HOAN_TD) {
      var ok = true;
      if (!doc(b, 'Kết luận thẩm định')) ok = loi(b, 'Kết luận thẩm định', 'Đây là trường bắt buộc');
      if (!k.querySelector('.kt-ds .row')) ok = loiTep(k, 'Đây là trường bắt buộc') && ok;
      if (!ok) return;
    }
    var ks = b.querySelectorAll('.khoi-tep'), sua = !!MB.tt.sua15, l = dsTd(MB.tt).slice(), i = MB.tt.iTd15 || 0;
    var v = { ma: doc(b, 'Mã hồ sơ thẩm định/góp ý'), loai: doc(b, 'Loại hình hồ sơ'), tt: tt, ten: doc(b, 'Tên dự thảo văn bản / đề án / dự án'), cq: doc(b, 'Cơ quan/Đơn vị chủ trì soạn thảo'),
      ngayTn: tn, han: han, yKien: doc(b, 'Nội dung / Ý kiến thẩm định sơ bộ'), kl: doc(b, 'Kết luận thẩm định'), tepGoc: tepCua(ks[0]), tepVb: tepCua(ks[1]) };
    if (sua) l[i] = Object.assign({}, l[i], v); else { l.unshift(v); MB.tt.iTd15 = 0; }
    MB.tt.td15 = l; MB.tt.tab15 = 1; MB.tt.sua15 = 1;
    MB.bao(hoanThanh ? 'Hoàn thành thẩm định và ban hành văn bản thành công. Hồ sơ đã được khóa cứng.' : 'Lưu nháp hồ sơ thành công');
    boForm('II.15-05'); MB.di('II.15-01');
  }

  MB.phan({
    ma: 'II.15', ten: 'Quản lý hướng dẫn nghiệp vụ và thẩm định',
    uc: [['UC375', 'Nhập thông tin yêu cầu hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'], ['UC376', 'Tra cứu thông tin yêu cầu hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'],
      ['UC377', 'Nhập thông tin văn bản hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'], ['UC378', 'Tra cứu thông tin văn bản hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'],
      ['UC379', 'Nhập thông tin thẩm định, góp ý dự thảo đề án, dự án, văn bản'], ['UC380', 'Tra cứu thông tin thẩm định, góp ý dự thảo đề án, dự án, văn bản']],
    nguon: ['SRS Quản lý hướng dẫn nghiệp vụ và thẩm định (MH01 đến MH05, Quy tắc chung 1 đến 10)', 'Website quản trị: quan_ly_huong_dan_tham_dinh.html'],
    ghi: ['Hai tab của trang Website («Hướng dẫn chuyên môn, nghiệp vụ», «Thẩm định & Góp ý dự thảo») thành lọc nhanh hai lựa chọn ở đầu danh sách II.15-01.',
      'Khác Website: bấm thẻ hồ sơ mở màn chi tiết chỉ xem (II.15-02, II.15-04); nút «Cập nhật hồ sơ» mở form. Hồ sơ đã hoàn thành bị khóa (Quy tắc chung số 5): màn chi tiết không có nút cập nhật, không xóa được.',
      'Phạm vi dữ liệu theo đơn vị của người dùng (Quy tắc chung số 2). Ánh xạ UC: UC375 khối Công văn đến của MH02, UC377 khối Công văn đi của MH02, UC376 và UC378 MH01 (UC378 tra theo Số/Ký hiệu trả lời), UC379 MH04, UC380 MH03.',
      'Cần BA xác nhận: SRS ghi thông báo «Đã reset bộ lọc.»; bản dựng dùng «Đã thiết lập lại bộ lọc.» theo văn phong chuẩn mực. Danh sách đơn vị gửi yêu cầu, cơ quan chủ trì soạn thảo là ví dụ trong SRS.'],
    man: [
      { ma: 'II.15-01', ten: 'Danh sách hồ sơ hướng dẫn, thẩm định', uc: 'UC376, UC378, UC380', cha: 'TC-04',
        ghi: ['Căn cứ: MH01 (lọc nhanh «Hướng dẫn nghiệp vụ») và MH03 (lọc nhanh «Thẩm định, góp ý»). Ba ô số theo trạng thái là bổ sung cho mobile.',
          'Bộ lọc hướng dẫn: Mã quản lý hồ sơ, Đơn vị gửi yêu cầu, Số/Ký hiệu trả lời (tìm gần đúng), Từ ngày (mặc định lùi 02 tháng), Đến ngày (mặc định ngày hiện tại) theo Ngày tiếp nhận, Trạng thái hồ sơ (có «Quá hạn»: chưa ban hành và đã qua Hạn xử lý; lọc «Mới tiếp nhận», «Đang xử lý» chỉ trả hồ sơ chưa quá hạn).',
          'Bộ lọc thẩm định: Mã hồ sơ, Tên dự thảo, Cơ quan chủ trì (tìm gần đúng), Loại hình hồ sơ, Trạng thái hồ sơ. Hồ sơ thẩm định không có trạng thái «Quá hạn».',
          'Tìm kiếm: «Tìm thấy <n> hồ sơ hướng dẫn.» hoặc «Tìm thấy <n> hồ sơ thẩm định.»; Từ ngày lớn hơn Đến ngày: MSG-ERR-VAL-007.',
          'Kết xuất Excel: danh sách rỗng MSG-WRN-SYS-001; hợp lệ báo câu đang tạo tệp theo SRS rồi MSG-SUC-SYS-005.'],
        ve: veDs,
        bam: [
          ['.nv-r .ni:first-child', null, function () { moForm(MB.tt.tab15 || 0, false); }, 'Nút «+»', 'II.15-03 Tiếp nhận yêu cầu hoặc II.15-05 Tiếp nhận dự thảo'],
          ['.nv-r .ni:last-child', null, moLoc, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm của lựa chọn đang xem'],
          ['.lk', '?Thiết lập lại', function () { if (MB.tt.tab15) MB.tt.locTd15 = null; else MB.tt.locHd15 = null; veLai(); MB.bao('Đã thiết lập lại bộ lọc.'); }, '«Thiết lập lại»'],
          ['.lk', '~Kết xuất Excel', xuatDs, '«Kết xuất Excel»'],
          ['.card.vien', '?', function (el) { if (MB.tt.tab15) { MB.tt.iTd15 = +el.dataset.i; MB.di('II.15-04'); } else { MB.tt.iHd15 = +el.dataset.i; MB.di('II.15-02'); } }, 'Thẻ hồ sơ', 'II.15-02 hoặc II.15-04 Chi tiết']
        ],
        sau: function (scr) { scr.querySelector('.body .seg').addEventListener('mb-doi', function (e) { MB.tt.tab15 = e.detail; veLai(); }); } },

      { ma: 'II.15-02', ten: 'Chi tiết hồ sơ yêu cầu hướng dẫn', uc: 'UC375, UC377, UC378', cha: 'II.15-01',
        ghi: ['Căn cứ: MH02 ở chế độ xem, bổ sung cho mobile để xem nhanh trước khi cập nhật. Hai khối: Công văn đến, Công văn đi; bấm tệp mở bản xem (MH05).',
          'Hồ sơ «Đã ban hành văn bản trả lời» bị khóa: chỉ có nút Đóng, không có menu xóa. Hồ sơ khác: «Cập nhật hồ sơ» mở II.15-03; menu «…» có Xóa hồ sơ.',
          'Xóa: hỏi «Bạn có chắc chắn muốn xóa bản ghi <mã hồ sơ> không?»; Đồng ý thì báo «Xóa bản ghi thành công.» và về danh sách.'],
        ve: veCtHd,
        bam: [
          ['.nv-r .ni', '?', function () { MB.hanhDong(dsHd(MB.tt)[MB.tt.iHd15 || 0].ma, [['Xóa hồ sơ', 'fa-trash', function () { xoaHs(0); }, 'do']]); }, 'Nút «…»', 'Xóa hồ sơ'],
          ['.bb .btn', '?Cập nhật hồ sơ', function () { moForm(0, true); }, '«Cập nhật hồ sơ»', 'II.15-03 Cập nhật'],
          ['.bb .btn', '?Đóng', 'lui', '«Đóng»']
        ] },

      { ma: 'II.15-03', ten: 'Tiếp nhận, cập nhật yêu cầu hướng dẫn', uc: 'UC375, UC377', cha: 'II.15-01',
        ghi: ['Căn cứ: MH02. Thêm mới: mã YCHD-<năm>-<4 số> sinh khi mở màn (Quy tắc chung số 7), Trạng thái xử lý hồ sơ mặc định «Mới tiếp nhận». Form ngắn một màn, hai khối.',
          'Khối Công văn đi chỉ đọc (mờ) khi trạng thái «Mới tiếp nhận», mở khi chọn «Đang xử lý»; giá trị đã nhập được giữ. Các trường có dấu * của khối này bắt buộc khi Lưu & Hoàn thành hoặc khi Lưu nháp với trạng thái «Đã ban hành văn bản trả lời».',
          'Lưu nháp: TH1 thiếu Đơn vị, Ngày tiếp nhận, Hạn xử lý, Tóm tắt (MSG-ERR-VAL-001); TH2 ngày sai (Ngày tiếp nhận sau hôm nay MSG-ERR-VAL-008; «Hạn xử lý không được trước ngày tiếp nhận.»; «Ngày ban hành văn bản không được trước ngày tiếp nhận yêu cầu.»); TH3 chọn trạng thái hoàn thành mà thiếu khối Công văn đi. Hợp lệ: MSG-SUC-SYS-001, về danh sách.',
          'Lưu & Hoàn thành: trạng thái đang «Mới tiếp nhận» thì tự chuyển «Đang xử lý» và mở khối Công văn đi rồi kiểm đủ 04 trường và tệp; hợp lệ báo «Lưu và ban hành văn bản thành công. Hồ sơ đã được khóa cứng.», về danh sách.',
          'Tệp .pdf, .doc, .docx, .xls, .xlsx, tối đa 25MB (Quy tắc chung số 6); gỡ tệp hỏi «Bạn có chắc chắn muốn gỡ bỏ file đính kèm này?». Hủy bỏ dùng nút quay lại.'],
        ve: veFormHd,
        bam: [['.bb .btn', 'Lưu nháp', function () { luuHd(false); }, '«Lưu nháp»', 'kiểm tra rồi về II.15-01'], ['.bb .btn', 'Lưu & Hoàn thành', function () { luuHd(true); }, '«Lưu & Hoàn thành»', 'kiểm tra, khóa hồ sơ, về II.15-01']],
        sau: function (scr) { var b = scr.querySelector('.body'); b.addEventListener('mb-doi', function () { khoaK2(b); }); khoaK2(b); } },

      { ma: 'II.15-04', ten: 'Chi tiết hồ sơ thẩm định, góp ý', uc: 'UC379, UC380', cha: 'II.15-01',
        ghi: ['Căn cứ: MH04 ở chế độ xem, bổ sung cho mobile. Kết luận thẩm định: «Đạt chất lượng», «Đạt nhưng cần chỉnh sửa» màu xanh lá, «Không đạt» màu đỏ, chưa có thì «-».',
          'Menu «…»: Xuất Sổ theo dõi hồ sơ (báo «Đang xuất file Excel thông tin chi tiết hồ sơ thẩm định...» rồi MSG-SUC-SYS-005, tệp So_theo_doi_ho_so_<mã>.xlsx); Xóa hồ sơ khi chưa hoàn thành.',
          'Hồ sơ «Đã hoàn thành ban hành văn bản góp ý» bị khóa: chỉ có nút Đóng.'],
        ve: veCtTd,
        bam: [
          ['.nv-r .ni', null, function () {
            var r = dsTd(MB.tt)[MB.tt.iTd15 || 0], ds = [['Xuất Sổ theo dõi hồ sơ', 'fa-file-excel', function () { xuatSo(r.ma); }]];
            if (r.tt !== HOAN_TD) ds.push(['Xóa hồ sơ', 'fa-trash', function () { xoaHs(1); }, 'do']);
            MB.hanhDong(r.ma, ds);
          }, 'Nút «…»', 'Xuất Sổ theo dõi, Xóa hồ sơ'],
          ['.bb .btn', '?Cập nhật hồ sơ', function () { moForm(1, true); }, '«Cập nhật hồ sơ»', 'II.15-05 Cập nhật'],
          ['.bb .btn', '?Đóng', 'lui', '«Đóng»']
        ] },

      { ma: 'II.15-05', ten: 'Tiếp nhận, cập nhật hồ sơ thẩm định, góp ý', uc: 'UC379', cha: 'II.15-01',
        ghi: ['Căn cứ: MH04. Thêm mới: mã TDGY-<năm>-<4 số> sinh khi mở màn, Trạng thái hồ sơ mặc định «Chờ xử lý». Form ngắn một màn, ba khối.',
          'Lưu nháp: TH1 thiếu Loại hình, Tên dự thảo, Cơ quan chủ trì, Ngày tiếp nhận, Hạn hoàn thành (MSG-ERR-VAL-001); TH2 ngày sai (MSG-ERR-VAL-008; «Hạn xử lý không được trước ngày tiếp nhận.»); TH3 chọn trạng thái hoàn thành mà thiếu Kết luận hoặc văn bản chính thức. Hợp lệ: MSG-SUC-SYS-001, về danh sách.',
          'Lưu & Hoàn thành: bắt buộc Kết luận thẩm định và ít nhất 01 tệp văn bản góp ý; hợp lệ báo «Hoàn thành thẩm định và ban hành văn bản thành công. Hồ sơ đã được khóa cứng.».',
          'Biểu tượng Excel trên thanh tiêu đề: Xuất Sổ theo dõi hồ sơ; hồ sơ chưa lưu báo «Vui lòng lưu hồ sơ trước khi xuất Sổ theo dõi hồ sơ.».'],
        ve: veFormTd,
        bam: [
          ['.nv-r .ni', null, function () { xuatSo(MB.tt.sua15 ? dsTd(MB.tt)[MB.tt.iTd15 || 0].ma : ''); }, 'Biểu tượng Excel', 'Xuất Sổ theo dõi hồ sơ'],
          ['.bb .btn', 'Lưu nháp', function () { luuTd(false); }, '«Lưu nháp»', 'kiểm tra rồi về II.15-01'],
          ['.bb .btn', 'Lưu & Hoàn thành', function () { luuTd(true); }, '«Lưu & Hoàn thành»', 'kiểm tra, khóa hồ sơ, về II.15-01']
        ] }
    ]
  });
})();
