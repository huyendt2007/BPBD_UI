/* Phần II.25 Báo cáo quản lý về BTNN - Ứng dụng Cán bộ (phần đã ghi «Bỏ» trong danh sách tính năng, vẫn dựng đủ).
   Căn cứ: SRS Báo cáo quản lý BTNN (SRS_BTNN_BaoCao_QuanLy_BTNN.md, MH01 đến MH05);
   SRS Báo cáo tổng hợp kết quả đánh giá xếp loại (SRS_BTNN_BaoCao_DanhGia_XepLoai.md, MH01);
   trang Website 03_Boi_thuong_nha_nuoc/bao_cao_thong_ke_btnn_tt08.html (dữ liệu mẫu). Tiền tính bằng nghìn đồng. */
(function () {
  'use strict';
  var NAM = ['2026', '2025', '2024', '2023', '2022'];   /* 05 năm gần nhất */
  var LOAI_KY = ['Báo cáo năm số liệu thực tế (01/01 - 31/10)', 'Số liệu thống kê năm chính thức (01/01 - 31/12)'];   /* Danh mục Loại kỳ báo cáo */
  var LINH_VUC = ['Trong hoạt động quản lý hành chính', 'Trong hoạt động tố tụng hình sự', 'Trong hoạt động tố tụng dân sự', 'Trong hoạt động tố tụng hành chính', 'Trong hoạt động thi hành án hình sự', 'Trong hoạt động thi hành án dân sự'];
  var DON_VI_BC = 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước';
  var TT_KY = ['Chưa bắt đầu', 'Đang tự chấm', 'Đã gửi BTP', 'BTP đang đánh giá', 'Hoàn thành', 'Không đánh giá'];   /* Trạng thái kỳ chấm điểm */
  var XEP_LOAI = ['Tốt', 'Khá', 'Trung bình', 'Yếu', 'Chưa xếp loại', 'Không đánh giá'];
  var NHOM_TC = ['Nhóm I: Đánh giá thực hiện quản lý nhà nước về công tác bồi thường nhà nước',
    'Nhóm II: Đánh giá tổ chức các hoạt động phối hợp thực hiện quản lý nhà nước về công tác bồi thường nhà nước',
    'Nhóm III: Đánh giá tham gia giải quyết yêu cầu bồi thường theo quy định tại khoản 4 Điều 45 và khoản 3 Điều 46 Luật Trách nhiệm bồi thường của Nhà nước',
    'Nhóm IV: Đánh giá điều kiện bảo đảm thực hiện quản lý nhà nước về công tác bồi thường nhà nước',
    'Nhóm V: Đánh giá của cơ quan giải quyết bồi thường, cơ quan nhà nước khác có liên quan tại địa phương trong việc thực hiện quản lý nhà nước về công tác bồi thường nhà nước và tham gia giải quyết yêu cầu bồi thường'];
  var DIEM_TOI_DA = [50, 20, 10, 10, 10];
  var CT = [['moi', 'Số vụ thụ lý mới'], ['truoc', 'Số vụ kỳ trước chuyển sang'], ['dang', 'Số vụ đang giải quyết'], ['xong', 'Số vụ đã giải quyết xong'],
    ['dinhChi', 'Số vụ đình chỉ, tạm đình chỉ'], ['daChi', 'Số vụ đã chi trả'], ['tien', 'Tổng tiền đã chi trả (nghìn đồng)'], ['con', 'Tổng tiền còn phải chi trả (nghìn đồng)']];
  var KHONG_TINH = 'Không tính các vụ việc tại Tòa án ở trạng thái «Trả lại đơn khởi kiện».';

  /* ---------- Dữ liệu mẫu năm 2026, kỳ số liệu thực tế (theo trang Website) ---------- */
  function r(ten, a, them) { var o = { ten: ten, moi: a[0], truoc: a[1], dang: a[2], xong: a[3], dinhChi: a[4], daChi: a[5], tien: a[6], con: a[7] }; for (var k in them || {}) o[k] = them[k]; return o; }
  var GOC = {
    time: [r('Tháng 01/2026', [2, 4, 4, 1, 1, 1, 120000, 210000]), r('Tháng 02/2026', [3, 3, 3, 2, 1, 2, 180000, 240000]), r('Tháng 03/2026', [4, 2, 3, 3, 0, 2, 260000, 180000]),
      r('Tháng 04/2026', [2, 2, 2, 2, 0, 1, 90000, 120000]), r('Tháng 05/2026', [5, 1, 3, 3, 0, 3, 310000, 150000]), r('Tháng 06/2026', [3, 2, 2, 3, 0, 2, 210000, 110000]),
      r('Tháng 07/2026', [4, 2, 4, 2, 0, 2, 270000, 260000]), r('Tháng 08/2026', [3, 3, 3, 2, 1, 2, 220000, 190000]), r('Tháng 09/2026', [2, 3, 2, 2, 1, 1, 140000, 175000]),
      r('Tháng 10/2026', [1, 2, 2, 1, 0, 1, 90000, 90000])],
    timeThem: [r('Tháng 11/2026', [3, 2, 3, 2, 0, 1, 150000, 160000]), r('Tháng 12/2026', [2, 3, 3, 1, 1, 1, 80000, 170000])],
    level: [r('UBND cấp tỉnh', [12, 6, 7, 9, 2, 8, 980000, 420000]), r('Tòa án nhân dân tối cao', [5, 4, 4, 4, 1, 3, 420000, 260000]),
      r('Viện kiểm sát nhân dân tối cao', [4, 2, 2, 3, 1, 3, 310000, 160000]), r('Bộ/cơ quan ngang Bộ', [8, 10, 12, 5, 1, 3, 170000, 885000])],
    scope: [r(LINH_VUC[0], [9, 5, 6, 7, 1, 6, 720000, 320000]), r(LINH_VUC[1], [7, 4, 4, 5, 2, 4, 640000, 300000]), r(LINH_VUC[2], [3, 1, 2, 2, 0, 2, 210000, 90000]),
      r(LINH_VUC[3], [2, 2, 2, 1, 1, 1, 90000, 110000]), r(LINH_VUC[4], [2, 3, 3, 1, 1, 1, 60000, 140000]), r(LINH_VUC[5], [6, 7, 8, 5, 0, 3, 160000, 765000])],
    agency: [r('Sở Tư pháp Thành phố Hà Nội', [8, 4, 5, 6, 1, 5, 720000, 280000], { loai: 'UBND cấp tỉnh', tinh: 'Hà Nội', xa: '' }),
      r('Sở Tư pháp Thành phố Hồ Chí Minh', [6, 3, 4, 4, 1, 3, 420000, 260000], { loai: 'UBND cấp tỉnh', tinh: 'Thành phố Hồ Chí Minh', xa: '' }),
      r('Tòa án nhân dân tỉnh Lâm Đồng', [5, 4, 4, 4, 1, 3, 390000, 230000], { loai: 'Tòa án nhân dân tối cao', tinh: 'Lâm Đồng', xa: '' }),
      r('Cục Thi hành án dân sự Hải Phòng', [4, 3, 4, 3, 0, 2, 210000, 320000], { loai: 'Bộ/cơ quan ngang Bộ', tinh: 'Hải Phòng', xa: '' }),
      r('UBND phường Cầu Giấy', [6, 8, 8, 4, 2, 4, 350000, 635000], { loai: 'UBND cấp tỉnh', tinh: 'Hà Nội', xa: 'Phường Cầu Giấy' })],
    mau03: [{ ten: 'Hà Nội', v: [null, 9, 4, 1, 0, 4, 1, 0, 0, null, 7, 1, 1, 0, 920000, null, 3, 1, 0, 1, 1, 0, 7, 780000, 140000] },
      { ten: 'Hải Phòng', v: [null, 4, 1, 0, 1, 3, 0, 0, 0, null, 3, 1, 0, 0, 320000, null, 2, 0, 0, 1, 0, 1, 3, 210000, 110000] },
      { ten: 'Lâm Đồng', v: [null, 5, 0, 1, 1, 2, 1, 0, 0, null, 4, 0, 1, 1, 410000, null, 2, 0, 1, 0, 0, 1, 4, 190000, 220000] },
      { ten: 'Khánh Hòa', v: [null, 3, 1, 0, 0, 1, 0, 1, 0, null, 2, 1, 0, 0, 180000, null, 1, 1, 0, 0, 0, 0, 2, 180000, 0] },
      { ten: 'Thành phố Hồ Chí Minh', v: [null, 8, 3, 1, 0, 3, 1, 0, 0, null, 6, 1, 1, 0, 760000, null, 3, 1, 0, 1, 1, 0, 6, 620000, 140000] }]
  };
  /* Chỉ tiêu Mẫu số 03/BTNN: chỉ tiêu 1, 10, 16 là dòng tổng */
  var CT4 = ['Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại', 'Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm a khoản 1 Điều 52',
    'Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm b khoản 1 và khoản 2 Điều 52', 'Trong quá trình tố tụng hình sự, tố tụng hành chính'];
  function mau03Du(v) {
    var x = v.slice();
    x[0] = x[1] + x[2] + x[3] + x[4] + x[5] + x[6] + x[7] + x[8]; x[9] = x[10] + x[11] + x[12] + x[13]; x[15] = x[16] + x[17] + x[18] + x[19];
    return x;
  }

  /* ---------- Dữ liệu đánh giá xếp loại (theo trang Website) ---------- */
  function dv(ten, tinh, nam, tt, tu, btp, xl, g, th, tr, gui, xong) { return { ten: ten, tinh: tinh, nam: nam, tt: tt, tu: tu, btp: btp, xl: xl, g: g, thuong: th, tru: tr, gui: gui, xong: xong }; }
  var XL = [
    dv('Sở Tư pháp Thành phố Hà Nội', 'Hà Nội', '2026', 'Hoàn thành', 92.5, 90.5, 'Tốt', [45, 18, 9, 8.5, 7], 5, 2, '12/11/2026', '24/11/2026'),
    dv('Sở Tư pháp Thành phố Hồ Chí Minh', 'Thành phố Hồ Chí Minh', '2026', 'Hoàn thành', 88, 84, 'Khá', [41, 17, 8, 8, 7], 4, 1, '13/11/2026', '25/11/2026'),
    dv('Sở Tư pháp Hải Phòng', 'Hải Phòng', '2026', 'Hoàn thành', 81, 78, 'Khá', [38, 15, 8, 7, 6], 5, 1, '14/11/2026', '26/11/2026'),
    dv('Sở Tư pháp Lâm Đồng', 'Lâm Đồng', '2026', 'Hoàn thành', 70, 66.5, 'Trung bình', [32, 13, 7, 6.5, 6], 3, 1, '15/11/2026', '28/11/2026'),
    dv('Sở Tư pháp Khánh Hòa', 'Khánh Hòa', '2026', 'Hoàn thành', 59, 54, 'Yếu', [27, 10, 6, 5, 5], 2, 1, '16/11/2026', '29/11/2026'),
    dv('Sở Tư pháp Đà Nẵng', 'Đà Nẵng', '2026', 'Hoàn thành', 94, 91, 'Tốt', [46, 18.5, 9, 8.5, 7], 4, 2, '11/11/2026', '23/11/2026'),
    dv('Sở Tư pháp Cần Thơ', 'Cần Thơ', '2026', 'Hoàn thành', 76, 72, 'Khá', [36, 14, 7, 7, 6], 4, 2, '17/11/2026', '30/11/2026'),
    dv('Sở Tư pháp Bắc Ninh', 'Bắc Ninh', '2026', 'BTP đang đánh giá', 83, null, 'Chưa xếp loại', [40, 16, 8, 7, 7], 5, 0, '18/11/2026', ''),
    dv('Sở Tư pháp Nghệ An', 'Nghệ An', '2026', 'Đã gửi BTP', 79, null, 'Chưa xếp loại', [38, 15, 8, 7, 6], 5, 0, '19/11/2026', ''),
    dv('Sở Tư pháp Quảng Ninh', 'Quảng Ninh', '2026', 'Đang tự chấm', 64, null, 'Chưa xếp loại', [31, 12, 6, 6, 5], 4, 0, '', ''),
    dv('Sở Tư pháp Bình Dương', 'Bình Dương', '2026', 'Chưa bắt đầu', null, null, 'Chưa xếp loại', null, 0, 0, '', ''),
    dv('Sở Tư pháp Bình Thuận', 'Bình Thuận', '2026', 'Không đánh giá', null, null, 'Không đánh giá', null, 0, 0, '', ''),
    dv('Sở Tư pháp Thành phố Hà Nội', 'Hà Nội', '2025', 'Hoàn thành', 89, 87, 'Khá', [43, 17, 8, 8, 7], 5, 1, '10/11/2025', '22/11/2025')
  ];

  /* ---------- Cấu hình 5 báo cáo quản lý (MH01 đến MH05) ---------- */
  var BT = {
    uc511: { man: 'II.25-02', uc: 'UC511', mh: 'MH01', ten: 'Thống kê số lượng vụ việc YCBT theo thời gian', ngan: 'Theo thời gian', khoa: 'time', chieu: 'Tháng, quý', tep: 'Thong_ke_vu_viec_YCBT_theo_thoi_gian' },
    uc512: { man: 'II.25-03', uc: 'UC512', mh: 'MH02', ten: 'Thống kê chi tiết vụ việc YCBT theo các cấp', ngan: 'Theo các cấp', khoa: 'level', chieu: 'Loại cơ quan báo cáo', tep: 'Thong_ke_vu_viec_YCBT_theo_cac_cap' },
    uc513: { man: 'II.25-04', uc: 'UC513', mh: 'MH03', ten: 'Thống kê chi tiết vụ việc YCBT theo phạm vi trách nhiệm bồi thường', ngan: 'Theo phạm vi', khoa: 'scope', chieu: 'Lĩnh vực phát sinh thiệt hại', tep: 'Thong_ke_vu_viec_YCBT_theo_pham_vi' },
    uc514: { man: 'II.25-05', uc: 'UC514', mh: 'MH04', ten: 'Thống kê chi tiết vụ việc YCBT theo cơ quan giải quyết bồi thường', ngan: 'Theo cơ quan', khoa: 'agency', chieu: 'Đơn vị, cơ quan', tep: 'Thong_ke_vu_viec_YCBT_theo_co_quan' },
    uc515: { man: 'II.25-06', uc: 'UC515', mh: 'MH05', ten: 'Thống kê kết quả giải quyết yêu cầu bồi thường tại địa phương', ngan: 'Tại địa phương', khoa: 'mau03', chieu: 'Tỉnh, thành phố', tep: 'Thong_ke_ket_qua_giai_quyet_YCBT_dia_phuong' }
  };
  var DS_BC = [['uc511', 'fa-chart-line', '#2563EB'], ['uc512', 'fa-sitemap', '#0E7490'], ['uc513', 'fa-scale-balanced', '#7C3AED'], ['uc514', 'fa-building-columns', '#059669'],
    ['uc515', 'fa-map-location-dot', '#D97706'], ['uc516', 'fa-ranking-star', '#DC2626']];
  var TEN_516 = 'Xem báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước';

  /* ---------- Tiện ích ---------- */
  function so(n) { return Number(n || 0).toLocaleString('vi-VN'); }
  function thap(n, k) { return n == null ? '-' : Number(n).toLocaleString('vi-VN', { minimumFractionDigits: k, maximumFractionDigits: k }); }
  function tyLe(a, b) { return b ? thap(a / b * 100, 2) + '%' : '0%'; }
  function tagL(chu, lop) { return '<span class="tg tg-' + lop + '">' + chu + '</span>'; }
  function kvSo(chu, n) { return dong({ chu: chu, gt: '<b>' + n + '</b>', chev: false }); }
  function lopTT(t) { return t === 'Hoàn thành' ? 'ok' : t === 'Đang tự chấm' ? 'warn' : (t === 'Chưa bắt đầu' || t === 'Không đánh giá') ? 'neu' : 'info'; }
  function lopXL(t) { return t === 'Tốt' ? 'ok' : t === 'Khá' ? 'info' : t === 'Trung bình' ? 'warn' : t === 'Yếu' ? 'err' : 'neu'; }
  function doc(goc, nhan) {
    var kq = '';
    [].some.call(goc.querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n');
      if (!n || !n.firstChild || n.firstChild.textContent.replace('*', '').trim() !== nhan) return false;
      var s = fl.querySelector('.ip > span:not(.ph)'); kq = s ? s.textContent.trim() : ''; return true;
    });
    return kq;
  }

  /* ---------- Tính số liệu theo bộ lọc ---------- */
  function locMacDinh() { return { nam: '2026', loaiKy: LOAI_KY[0], linhVuc: 'Tất cả' }; }
  function layST(tt, k) { tt.btSt = tt.btSt || {}; if (!tt.btSt[k]) tt.btSt[k] = locMacDinh(); return tt.btSt[k]; }
  function heSo(loc) {
    var hs = loc.nam === '2026' ? 1 : loc.nam === '2025' ? 0.8 : 0;
    if (loc.loaiKy === LOAI_KY[1]) hs *= 1.2;
    return hs;
  }
  function tiLeLv(loc) {
    if (loc.linhVuc === 'Tất cả') return 1;
    var t = 0, m = 0; GOC.scope.forEach(function (x) { t += x.moi + x.truoc; if (x.ten === loc.linhVuc) m = x.moi + x.truoc; });
    return t ? m / t : 0;
  }
  function nhan(x, f) { var o = {}; for (var k in x) o[k] = typeof x[k] === 'number' ? (k === 'tien' || k === 'con' ? Math.round(x[k] * f / 1000) * 1000 : Math.round(x[k] * f)) : x[k]; return o; }
  function dongBC(k, loc, gop) {
    var c = BT[k], hs = heSo(loc), ds;
    if (c.khoa === 'time') {
      ds = GOC.time.concat(loc.loaiKy === LOAI_KY[1] ? GOC.timeThem : []).map(function (x) { var o = nhan(x, (loc.nam === '2026' ? 1 : hs) * tiLeLv(loc)); o.ten = x.ten.replace('2026', loc.nam); return o; });
      if (!hs) ds = ds.map(function (x) { return nhan(x, 0); });
      if (gop === 1) {
        var q = [];
        ds.forEach(function (x, i) { var qi = Math.floor(i / 3); if (!q[qi]) { q[qi] = nhan(x, 0); q[qi].ten = 'Quý ' + ['I', 'II', 'III', 'IV'][qi] + '/' + loc.nam; } CT.forEach(function (c2) { q[qi][c2[0]] += x[c2[0]]; }); });
        ds = q;
      }
      return ds;
    }
    if (c.khoa === 'scope') return GOC.scope.filter(function (x) { return loc.linhVuc === 'Tất cả' || x.ten === loc.linhVuc; }).map(function (x) { return nhan(x, hs); });
    return GOC[c.khoa].map(function (x) { return nhan(x, hs * tiLeLv(loc)); });
  }
  function tong(ds) { var t = {}; CT.forEach(function (c) { t[c[0]] = ds.reduce(function (s, x) { return s + (x[c[0]] || 0); }, 0); }); return t; }
  function tlGQ(x) { return tyLe(x.xong, x.moi + x.truoc); }
  function dongMau03(loc) {
    var hs = heSo(loc) * tiLeLv(loc);
    if (!hs) return [];
    return GOC.mau03.map(function (x) {
      var v = mau03Du(x.v.map(function (n, i) { return n == null ? null : (i === 14 || i >= 23) && i !== 22 ? Math.round(n * hs / 1000) * 1000 : Math.round(n * hs); }));
      return { ten: x.ten, v: v };
    });
  }
  function tenTep(k, duoi) { var s = layST(MB.tt, k); return BT[k].tep + '_' + s.nam + '.' + duoi; }
  function coDuLieu(k) {
    var s = layST(MB.tt, k);
    if (k === 'uc515') return dongMau03(s).length > 0;
    var t = tong(dongBC(k, s, 0)); return t.moi + t.truoc + t.dang + t.xong > 0;
  }
  function ketXuat(k) {
    if (!coDuLieu(k)) { MB.bao('Không có dữ liệu để kết xuất.'); return; }
    MB.hanhDong('Kết xuất', [['Excel', 'fa-file-excel', function () { xong(k, 'xlsx'); }], ['DOC', 'fa-file-word', function () { xong(k, 'docx'); }], ['PDF', 'fa-file-pdf', function () { xong(k, 'pdf'); }]]);
  }
  function xong(k, duoi) { MB.bao('Kết xuất tệp thành công.'); MB.sau(function () { MB.chiaSe(tenTep(k, duoi)); }, 700); }
  function chiaSe(k) { if (!coDuLieu(k)) { MB.bao('Không có dữ liệu để kết xuất.'); return; } MB.chiaSe(tenTep(k, 'pdf')); }

  /* ---------- Khối chọn kỳ báo cáo (bộ lọc) ---------- */
  function noiDungLoc(k, loc) {
    return truong('Năm báo cáo', loc.nam, { bb: 1, ds: NAM }) +
      truong('Loại kỳ báo cáo', loc.loaiKy, { bb: 1, ds: LOAI_KY, nguon: 'Danh mục Loại kỳ báo cáo' }) +
      truong('Đơn vị báo cáo', DON_VI_BC, { bb: 1, chiDoc: 1 }) +
      truong('Loại cơ quan báo cáo', 'UBND cấp tỉnh', { bb: 1, chiDoc: 1 }) +
      truong('Lĩnh vực phát sinh thiệt hại', loc.linhVuc, { ds: ['Tất cả'].concat(LINH_VUC), nguon: 'Danh mục Lĩnh vực phát sinh thiệt hại' }) +
      truong('Tỉnh/Thành phố', 'Tất cả', { chiDoc: 1 }) +
      truong('Phường/Xã', '', { chiDoc: 1, ph: 'Vui lòng chọn Tỉnh/Thành phố trước' });
  }
  function apLoc(g, k) {
    if (!MB.kiem(g)) return false;
    var s = layST(MB.tt, k);
    s.nam = doc(g, 'Năm báo cáo') || s.nam; s.loaiKy = doc(g, 'Loại kỳ báo cáo') || s.loaiKy; s.linhVuc = doc(g, 'Lĩnh vực phát sinh thiệt hại') || 'Tất cả';
    s.daTH = 1; return true;
  }
  function moLoc(k) {
    var d = MB.bang({ tieuDe: 'Chọn kỳ báo cáo', top: '56px', noiDung: noiDungLoc(k, layST(MB.tt, k)), duoi: btn('Tổng hợp số liệu', 'f', 'fa-arrows-rotate'),
      bam: [['.btn', 'Tổng hợp số liệu', function () { if (apLoc(d, k)) { MB.dong(); MB.ve(); MB.bao('Tổng hợp số liệu thành công.'); } }]] });
  }
  function btHt() { return MB.tt.btBc && BT[MB.tt.btBc] ? MB.tt.btBc : 'uc511'; }

  /* ---------- Vẽ báo cáo quản lý ---------- */
  function dauBC(chu) { return '<div style="position:relative;z-index:1;padding:0 16px 12px;font-size:13px;line-height:18px;color:rgba(255,255,255,.88)">' + chu + '</div>'; }
  function theKy(s) {
    return '<div class="card bt-ky" style="margin-top:12px"><div class="hs-1"><span class="c-t2">Năm ' + s.nam + '</span><span class="lk bt-doi">Thay đổi</span></div>' +
      '<div class="hs-p">' + s.loaiKy + '</div><div class="hs-p">Đơn vị báo cáo: ' + DON_VI_BC + '</div>' +
      '<div class="hs-p">Loại cơ quan báo cáo: UBND cấp tỉnh · Lĩnh vực: ' + s.linhVuc + '</div></div>';
  }
  function ghiTH() { return '<div class="note"><i class="fa-solid fa-circle-check"></i><div>Tổng hợp số liệu thành công. ' + KHONG_TINH + '</div></div>'; }
  function theDong(x, i, c) {
    var phu = c.khoa === 'agency' ? '<div class="hs-p">' + x.loai + ' · ' + x.tinh + (x.xa ? ' · ' + x.xa : '') + '</div>' : '';
    return '<div class="card vien v-' + (x.moi + x.truoc ? 'info' : 'neu') + ' bt-dong" data-i="' + i + '"><div class="hs-1" style="align-items:flex-start"><span style="flex:1;min-width:0;font-size:15px;line-height:20px;font-weight:600">' + x.ten + '</span>' +
      '<b style="flex:none;color:var(--tint)">' + tlGQ(x) + '</b></div>' + phu +
      '<div class="hs-p">Thụ lý mới ' + so(x.moi) + ' · Kỳ trước chuyển sang ' + so(x.truoc) + ' · Đang giải quyết ' + so(x.dang) + ' · Đã giải quyết xong ' + so(x.xong) + '</div>' +
      '<div class="hs-p">Đã chi trả ' + so(x.tien) + ' nghìn đồng · Còn phải chi trả ' + so(x.con) + ' nghìn đồng</div></div>';
  }
  function khoiTong(t) {
    return oSo([['Số vụ thụ lý mới', so(t.moi)], ['Số vụ kỳ trước chuyển sang', so(t.truoc), '#64748B'], ['Số vụ đang giải quyết', so(t.dang), '#2563EB'], ['Số vụ đã giải quyết xong', so(t.xong), '#059669']]) +
      '<div class="card"><div class="hs-1"><span class="c-t2">Tỷ lệ giải quyết</span><b style="font-size:20px;line-height:26px;color:#059669">' + tlGQ(t) + '</b></div>' +
      '<div class="pg p-ok"><i style="width:' + (t.moi + t.truoc ? Math.min(100, t.xong / (t.moi + t.truoc) * 100) : 0) + '%"></i></div>' +
      '<div class="hs-p">Số vụ đã giải quyết xong chia cho tổng số vụ thụ lý mới và số vụ kỳ trước chuyển sang.</div></div>' +
      nhom('Đình chỉ và chi trả', [kv('Số vụ đình chỉ, tạm đình chỉ', so(t.dinhChi)), kv('Số vụ đã chi trả', so(t.daChi)),
        kv('Tổng tiền đã chi trả', so(t.tien) + ' nghìn đồng'), kv('Tổng tiền còn phải chi trả', so(t.con) + ' nghìn đồng')]);
  }
  function veBT(k, tt) {
    var c = BT[k], s = layST(tt, k), body;
    if (k === 'uc515') return veMau03(tt);
    var gop = tt.btGop || 0, ds = dongBC(k, s, gop), t = tong(ds);
    body = theKy(s) + ghiTH() + khoiTong(t);
    if (k === 'uc511') {
      var chuoi = tt.btChuoi || 0, khoa = ['moi', 'dang', 'xong'][chuoi];
      body += muc('Biểu đồ xu hướng', 'fa-chart-line') + seg(['Thụ lý mới', 'Đang giải quyết', 'Đã giải quyết xong'], chuoi) +
        '<div style="height:8px"></div>' + cotNgang(['Số vụ thụ lý mới', 'Số vụ đang giải quyết', 'Số vụ đã giải quyết xong'][chuoi] + ' theo ' + (gop ? 'quý' : 'tháng'), ds.map(function (x) { return [x.ten.replace('/' + s.nam, ''), x[khoa]]; }), 'Đơn vị tính: vụ việc');
      body += muc('Theo ' + (gop ? 'quý' : 'tháng'), 'fa-table-list') + chips(['Theo tháng', 'Theo quý'], gop);
    } else {
      body += '<div style="height:12px"></div>' + cotNgang('Số vụ thụ lý mới và kỳ trước chuyển sang theo ' + c.chieu.toLowerCase(), ds.map(function (x) { return [x.ten, x.moi + x.truoc]; }), 'Đơn vị tính: vụ việc') +
        muc('Theo ' + c.chieu.toLowerCase(), 'fa-table-list');
    }
    body += ds.map(function (x, i) { return theDong(x, i, c); }).join('') + ghiNho('Số tiền tính bằng nghìn đồng. Không tính vụ việc chỉ yêu cầu phục hồi danh dự; mỗi mã vụ việc chỉ tính một lần.');
    return khung({ nav: nav({ tieuDe: c.ngan, lui: 'Báo cáo', phai: nutLoc() + nutChiaSe() }), dau: dauBC(c.ten), body: body, duoi: btn('Kết xuất', 'f', 'fa-file-export') });
  }
  function veMau03(tt) {
    var c = BT.uc515, s = layST(tt, 'uc515'), ds = dongMau03(s), body = theKy(s);
    if (!ds.length) {
      body += trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass');
    } else {
      var t = []; for (var i = 0; i < 25; i++) t[i] = ds.reduce(function (a, x) { return a + x.v[i]; }, 0);
      body += ghiTH() + oSo([['Tổng số vụ việc thụ lý', so(t[0])], ['Đã có văn bản giải quyết bồi thường có hiệu lực', so(t[9]), '#059669'], ['Đang giải quyết', so(t[15]), '#2563EB'], ['Số vụ việc đã chi trả', so(t[22]), '#D97706']]) +
        nhom('Số tiền (nghìn đồng)', [kvSo('Số tiền bồi thường theo văn bản có hiệu lực', so(t[14])), kvSo('Số tiền đã chi trả theo quyết định của cơ quan trực tiếp quản lý', so(t[23])), kvSo('Số tiền đã chi trả theo bản án, quyết định của Tòa án', so(t[24]))]) +
        '<div style="height:12px"></div>' + cotNgang('Tổng số vụ việc thụ lý theo tỉnh, thành phố', ds.map(function (x) { return [x.ten, x.v[0]]; }), 'Đơn vị tính: vụ việc') +
        muc('Theo tỉnh, thành phố', 'fa-table-list') +
        ds.map(function (x, i) {
          return '<div class="card vien v-info bt-tinh" data-i="' + i + '"><div class="hs-1"><span class="hs-m">' + x.ten + '</span><b style="color:var(--tint)">' + so(x.v[0]) + ' vụ việc</b></div>' +
            '<div class="hs-p">Đã có văn bản có hiệu lực ' + x.v[9] + ' · Đang giải quyết ' + x.v[15] + ' · Đình chỉ ' + (x.v[20] + x.v[21]) + '</div>' +
            '<div class="hs-p">Đã chi trả ' + x.v[22] + ' vụ việc, ' + so(x.v[23] + x.v[24]) + ' nghìn đồng</div></div>';
        }).join('') + ghiNho('Số tiền tính bằng nghìn đồng.');
    }
    return khung({ nav: nav({ tieuDe: c.ngan, lui: 'Báo cáo', phai: nutLoc() + nutChiaSe() }), dau: dauBC(c.ten), body: body, duoi: btn('Kết xuất', 'f', 'fa-file-export') });
  }
  function bamBT(k) {
    return [
      ['.nv-r .ni', null, function (el, i) { if (i === 0) moLoc(k); else chiaSe(k); }, 'Nút lọc, nút chia sẻ', 'bảng Chọn kỳ báo cáo; chia sẻ tệp PDF'],
      ['.bt-doi', null, function () { moLoc(k); }, '«Thay đổi»', 'bảng Chọn kỳ báo cáo'],
      ['.bt-dong', '?', function (el) { MB.tt.btBc = k; MB.tt.btDong = +el.dataset.i; MB.di('II.25-08'); }, 'Thẻ một dòng', 'II.25-08 Chi tiết chỉ tiêu'],
      ['.bt-tinh', '?', function (el) { MB.tt.btTinh = +el.dataset.i; MB.di('II.25-09'); }, 'Thẻ một tỉnh', 'II.25-09 Chi tiết chỉ tiêu Mẫu số 03/BTNN'],
      ['.btn', 'Kết xuất', function () { ketXuat(k); }, '«Kết xuất»', 'Excel, DOC, PDF']
    ];
  }
  function manBT(k, ghi) {
    var c = BT[k];
    return { ma: c.man, ten: c.ten, uc: c.uc, cha: 'II.25-01', ghi: ghi, ve: function (tt) { return veBT(k, tt); }, bam: bamBT(k),
      sau: function (scr, tt) {
        tt.btBc = k;
        var b = scr.querySelector('.body'); if (b) b.addEventListener('mb-doi', function (e) {
          if (e.target.classList.contains('seg')) { MB.tt.btChuoi = e.detail; MB.ve(); }
          else if (e.target.classList.contains('chips')) { MB.tt.btGop = e.detail; MB.ve(); }
        });
      } };
  }
  function moBT(k) { MB.tt.btSt = MB.tt.btSt || {}; delete MB.tt.btSt[k]; MB.tt.btGop = 0; MB.tt.btChuoi = 0; MB.tt.btBc = k; if (k === 'uc516') { delete MB.tt.btXL; MB.tt.xlSeg = 0; } MB.di(k === 'uc516' ? 'II.25-07' : BT[k].man); }

  /* ---------- Chi tiết chỉ tiêu một dòng ---------- */
  function veDong(tt) {
    var k = btHt(), c = BT[k] === BT.uc515 ? BT.uc511 : BT[k], s = layST(tt, k), ds = dongBC(k === 'uc515' ? 'uc511' : k, s, tt.btGop || 0), x = ds[tt.btDong || 0] || ds[0];
    var tt0 = [kv(c.chieu, x.ten)];
    if (x.loai) tt0 = tt0.concat([kv('Loại cơ quan', x.loai), kv('Tỉnh/Thành phố', x.tinh), kv('Phường/Xã', x.xa || '-')]);
    return khung({ nav: nav({ tieuDe: 'Chi tiết chỉ tiêu', lui: 'Báo cáo' }),
      body: theTT({ tt: 'Tỷ lệ giải quyết ' + tlGQ(x), ma: x.ten, phu: c.ten + ' · Năm ' + s.nam, ic: 'fa-chart-pie' }) +
        nhom('Thông tin chung', tt0) +
        nhom('Thụ lý và giải quyết (vụ việc)', CT.slice(0, 6).map(function (q) { return kv(q[1], so(x[q[0]])); })) +
        nhom('Chi trả (nghìn đồng)', [kv('Tổng tiền đã chi trả', so(x.tien)), kv('Tổng tiền còn phải chi trả', so(x.con))]) +
        ghiNho(KHONG_TINH) });
  }
  /* ---------- Chi tiết Mẫu số 03/BTNN một tỉnh ---------- */
  function veTinh(tt) {
    var s = layST(tt, 'uc515'), ds = dongMau03(s), x = ds[tt.btTinh || 0] || ds[0];
    if (!x) return khung({ nav: nav({ tieuDe: 'Chi tiết địa phương', lui: 'Báo cáo' }), body: trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass') });
    var v = x.v;
    function ds4(tu) { return CT4.map(function (n, i) { return kvSo('(' + (tu + i + 1) + ') ' + n, so(v[tu + i])); }); }
    return khung({ nav: nav({ tieuDe: 'Chi tiết địa phương', lui: 'Báo cáo' }),
      body: theTT({ tt: 'Tổng số vụ việc thụ lý: ' + so(v[0]), ma: x.ten, phu: 'Mẫu số 03/BTNN · Năm ' + s.nam, ic: 'fa-map-location-dot' }) +
        muc('Thụ lý vụ việc (vụ việc)', 'fa-folder-open') + nhom('', [kvSo('(1) Tổng số vụ việc thụ lý', so(v[0]))]) +
        nhom('Số vụ việc thụ lý mới', ds4(1)) + nhom('Số vụ việc kỳ trước chuyển sang', ds4(5)) +
        muc('Tình hình giải quyết vụ việc', 'fa-scale-balanced') +
        nhom('Đã có văn bản giải quyết bồi thường có hiệu lực pháp luật', [kvSo('(10) Tổng số vụ việc', so(v[9]))].concat(ds4(10)).concat([kvSo('(15) Số tiền bồi thường (nghìn đồng)', so(v[14]))])) +
        nhom('Đang giải quyết (vụ việc)', [kvSo('(16) Tổng số vụ việc', so(v[15]))].concat(ds4(16))) +
        nhom('Đình chỉ (vụ việc)', [kvSo('(21) Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại', so(v[20])), kvSo('(22) Tại Tòa án theo thủ tục tố tụng', so(v[21]))]) +
        muc('Chi trả tiền bồi thường', 'fa-money-bill-wave') +
        nhom('', [kvSo('(23) Số vụ việc đã chi trả (vụ việc)', so(v[22])), kvSo('(24) Số tiền đã chi trả theo quyết định có hiệu lực của cơ quan trực tiếp quản lý người thi hành công vụ (nghìn đồng)', so(v[23])),
          kvSo('(25) Số tiền đã chi trả theo bản án, quyết định có hiệu lực của Tòa án (nghìn đồng)', so(v[24]))]) + '<div style="height:8px"></div>' });
  }

  /* ---------- Đánh giá và xếp loại (UC516) ---------- */
  function xlMacDinh() { return { nam: '2026', tt: 'Hoàn thành', xl: 'Tất cả', nhom: 'Tất cả', sap: 0, daXuat: 0 }; }
  function xlST(tt) { if (!tt.btXL) tt.btXL = xlMacDinh(); return tt.btXL; }
  function xlLoc(s) { return XL.filter(function (d) { return d.nam === s.nam && (s.tt === 'Tất cả' || d.tt === s.tt) && (s.xl === 'Tất cả' || d.xl === s.xl); }); }
  var SAP_XL = [['Điểm Bộ Tư pháp đánh giá giảm dần', function (a, b) { return (b.btp == null ? -1 : b.btp) - (a.btp == null ? -1 : a.btp); }],
    ['Điểm tự chấm giảm dần', function (a, b) { return (b.tu == null ? -1 : b.tu) - (a.tu == null ? -1 : a.tu); }],
    ['Chênh lệch điểm tăng dần', function (a, b) { return cl(a) - cl(b); }],
    ['Đơn vị Sở Tư pháp từ A đến Z', function (a, b) { return a.ten.localeCompare(b.ten, 'vi'); }],
    ['Trạng thái kỳ chấm điểm', function (a, b) { return TT_KY.indexOf(a.tt) - TT_KY.indexOf(b.tt); }],
    ['Ngày Sở Tư pháp gửi mới nhất', function (a, b) { return ngay(b.gui) - ngay(a.gui); }]];
  function cl(d) { return d.btp != null && d.tu != null ? d.btp - d.tu : 999; }
  function ngay(s) { if (!s) return 0; var p = s.split('/'); return +new Date(+p[2], +p[1] - 1, +p[0]); }
  function tb(ds, f) { var a = ds.filter(function (d) { return f(d) != null; }); return a.length ? a.reduce(function (s, d) { return s + f(d); }, 0) / a.length : null; }
  function noiDungXL(s) {
    return truong('Năm đánh giá', s.nam, { bb: 1, ds: NAM }) +
      truong('Đơn vị Sở Tư pháp', 'Tất cả', { chiDoc: 1 }) +
      truong('Tỉnh/Thành phố', 'Tất cả', { chiDoc: 1 }) + truong('Phường/Xã', '', { chiDoc: 1, ph: 'Vui lòng chọn Tỉnh/Thành phố trước' }) +
      truong('Trạng thái kỳ chấm điểm', s.tt, { ds: ['Tất cả'].concat(TT_KY), nguon: 'Danh mục Trạng thái kỳ chấm điểm' }) +
      truong('Xếp loại', s.xl, { ds: ['Tất cả'].concat(XEP_LOAI), nguon: 'Danh mục Xếp loại chấm điểm công tác BTNN' }) +
      truong('Nhóm tiêu chí', s.nhom, { ds: ['Tất cả'].concat(NHOM_TC), nguon: 'Danh mục Nhóm tiêu chí chấm điểm công tác BTNN' });
  }
  function bamLocXL(goc, xong) {
    return [
      ['.btn', 'Tổng hợp số liệu', function () {
        var g = goc(); if (!MB.kiem(g)) return;
        var s = xlST(MB.tt); s.nam = doc(g, 'Năm đánh giá') || s.nam; s.tt = doc(g, 'Trạng thái kỳ chấm điểm') || 'Tất cả'; s.xl = doc(g, 'Xếp loại') || 'Tất cả'; s.nhom = doc(g, 'Nhóm tiêu chí') || 'Tất cả'; s.daXuat = 0;
        xong(); if (!xlLoc(s).length) MB.bao('Không có kỳ đánh giá nào khớp với điều kiện lọc');
      }, '«Tổng hợp số liệu»', 'tính lại báo cáo'],
      ['.btn', 'Xóa bộ lọc', function () { MB.tt.btXL = xlMacDinh(); xong(); MB.bao('Đã xóa bộ lọc tìm kiếm thành công!'); }, '«Xóa bộ lọc»', 'về giá trị mặc định']
    ];
  }
  function moLocXL() {
    var d = MB.bang({ tieuDe: 'Bộ lọc đánh giá xếp loại', top: '56px', noiDung: noiDungXL(xlST(MB.tt)), duoi: btn('Xóa bộ lọc', 't') + btn('Tổng hợp số liệu', 'f'),
      bam: bamLocXL(function () { return d; }, function () { MB.dong(); MB.ve(); }) });
  }
  function nhomChon(s) { return s.nhom === 'Tất cả' ? -1 : NHOM_TC.indexOf(s.nhom); }
  function theDv(d, i, s) {
    var ni = nhomChon(s), gNhom = ni >= 0 ? ' · ' + s.nhom.split(':')[0] + ': ' + (d.btp != null && d.g ? thap(d.g[ni], 1) : '-') : '';
    return '<div class="card vien v-' + lopTT(d.tt) + ' xl-dv" data-i="' + i + '"><div class="hs-1" style="align-items:flex-start"><span style="flex:1;min-width:0;font-weight:600;font-size:15px;line-height:20px">' + d.ten + '</span>' + tagL(d.tt, lopTT(d.tt)) + '</div>' +
      '<div class="hs-p">' + d.tinh + ' · Năm đánh giá ' + d.nam + '</div>' +
      '<div class="hs-p">Tự chấm ' + thap(d.tu, 1) + ' · Bộ Tư pháp ' + thap(d.btp, 1) + ' · Chênh lệch ' + (cl(d) === 999 ? '-' : thap(cl(d), 1)) + gNhom + '</div>' +
      '<div style="margin-top:6px">' + tagL('Xếp loại: ' + d.xl, lopXL(d.xl)) + '</div></div>';
  }
  function veXL(tt) {
    var s = xlST(tt), ds = xlLoc(s).slice().sort(SAP_XL[s.sap][1]), seg0 = tt.xlSeg || 0;
    var tongDv = ds.length, xongDv = ds.filter(function (d) { return d.tt === 'Hoàn thành'; }).length, btpTB = tb(ds, function (d) { return d.btp; });
    var dauKhoi = '<div class="card xl-loc" style="margin-top:12px"><div class="hs-1"><span class="c-t2">Năm đánh giá ' + s.nam + '</span><span class="lk xl-doi">Thay đổi</span></div>' +
      '<div class="hs-p">Đơn vị Sở Tư pháp: Tất cả · Tỉnh/Thành phố: Tất cả</div><div class="hs-p">Trạng thái kỳ chấm điểm: ' + s.tt + ' · Xếp loại: ' + s.xl + '</div>' +
      '<div class="hs-p">Nhóm tiêu chí: ' + (s.nhom === 'Tất cả' ? 'Tất cả' : s.nhom.split(':')[0]) + '</div>' +
      '<div class="hs-p" style="margin-top:8px">Trạng thái kỳ tổng hợp: ' + tagL(s.daXuat ? 'Đã kết xuất' : 'Đang nhập liệu', s.daXuat ? 'ok' : 'info') + '</div></div>';
    var body = dauKhoi + muc('Tổng quan kết quả', 'fa-chart-pie') +
      oSo([['Tổng số đơn vị được đánh giá', so(tongDv)], ['Đã hoàn thành đánh giá', so(xongDv), '#059669'], ['Chưa hoàn thành đánh giá', so(tongDv - xongDv), '#D97706'], ['Điểm Bộ Tư pháp trung bình', thap(btpTB, 1), '#7C3AED']]) +
      '<div class="card"><div class="hs-1"><span class="c-t2">Tỷ lệ hoàn thành đánh giá</span><b style="font-size:20px;line-height:26px;color:#059669">' + tyLe(xongDv, tongDv) + '</b></div>' +
      '<div class="pg p-ok"><i style="width:' + (tongDv ? xongDv / tongDv * 100 : 0) + '%"></i></div></div>';
    if (!ds.length) {
      body += trongKq('Không có kỳ đánh giá nào khớp với điều kiện lọc', 'fa-magnifying-glass');
    } else {
      body += '<div style="height:8px"></div>' + seg(['Theo đơn vị', 'Phân bố xếp loại', 'Nhóm tiêu chí'], seg0);
      /* Theo đơn vị */
      body += '<div class="xl-k"' + (seg0 === 0 ? '' : ' style="display:none"') + '><div class="hs-1" style="margin:10px 2px 6px"><span class="hs-p" style="flex:none">' + so(ds.length) + ' đơn vị</span><span class="lk xl-sap" style="font-size:14px;line-height:19px;text-align:right"><i class="fa-solid fa-arrow-down-wide-short"></i> ' + SAP_XL[s.sap][0] + '</span></div>' +
        ds.map(function (d) { return theDv(d, XL.indexOf(d), s); }).join('') + '</div>';
      /* Phân bố xếp loại */
      var pb = XEP_LOAI.map(function (x) { var a = ds.filter(function (d) { return d.xl === x; }); return { x: x, n: a.length, tb: tb(a, function (d) { return d.btp; }) }; });
      body += '<div class="xl-k"' + (seg0 === 1 ? '' : ' style="display:none"') + '><div style="height:10px"></div>' + cotNgang('Số đơn vị theo xếp loại', pb.map(function (p) { return [p.x, p.n]; }), 'Đơn vị tính: đơn vị') +
        nhom('Phân bố xếp loại', pb.map(function (p) { return '<div class="row"><div class="r-c"><div class="r-n">' + tagL(p.x, lopXL(p.x)) + '</div><div class="r-p">Tỷ lệ ' + tyLe(p.n, tongDv) + ' · Điểm Bộ Tư pháp trung bình ' + thap(p.tb, 1) + '</div></div><b class="r-b">' + p.n + '</b></div>'; })) + '</div>';
      /* Nhóm tiêu chí */
      var ni = nhomChon(s), coDiem = ds.filter(function (d) { return d.btp != null && d.g; });
      body += '<div class="xl-k"' + (seg0 === 2 ? '' : ' style="display:none"') + '>' + NHOM_TC.map(function (n, i) {
        if (ni >= 0 && ni !== i) return '';
        var tu = tb(coDiem, function (d) { return d.g ? d.g[i] * d.tu / d.btp : null; }), btp = tb(coDiem, function (d) { return d.g[i]; }), duoi = coDiem.filter(function (d) { return d.g[i] < DIEM_TOI_DA[i] * 0.7; }).length;
        return '<div class="card" style="margin-top:10px;border-left:4px solid ' + (duoi ? '#D97706' : '#059669') + '"><div class="hs-l" style="font-weight:600">' + n + '</div>' +
          '<div class="pg"><i style="width:' + (btp == null ? 0 : btp / DIEM_TOI_DA[i] * 100) + '%"></i></div>' +
          '<div class="hs-p">Điểm tối đa ' + DIEM_TOI_DA[i] + ' · Tự chấm trung bình ' + thap(tu, 1) + ' · Bộ Tư pháp trung bình ' + thap(btp, 1) + '</div>' +
          '<div class="hs-p">Chênh lệch trung bình ' + (btp == null ? '-' : thap(btp - tu, 1)) + ' · Số đơn vị dưới ngưỡng ' + duoi + '</div></div>';
      }).join('') + ghiNho('Đơn vị dưới ngưỡng là đơn vị có điểm Bộ Tư pháp đánh giá của nhóm nhỏ hơn 70% điểm tối đa của nhóm.') + '</div>';
    }
    return khung({ nav: nav({ tieuDe: 'Đánh giá, xếp loại', lui: 'Báo cáo', phai: nutLoc() + nutChiaSe() }),
      dau: dauBC('Báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước'), body: body + '<div style="height:8px"></div>', duoi: btn('Kết xuất', 'f', 'fa-file-export') });
  }
  function ketXuatXL() {
    if (!xlLoc(xlST(MB.tt)).length) { MB.bao('Không có dữ liệu để kết xuất.'); return; }
    function x(duoi) { xlST(MB.tt).daXuat = 1; MB.ve(); MB.bao('Kết xuất tệp thành công.'); MB.sau(function () { MB.chiaSe('Bao_cao_tong_hop_xep_loai_BTNN_' + xlST(MB.tt).nam + '.' + duoi); }, 700); }
    MB.hanhDong('Kết xuất', [['Excel', 'fa-file-excel', function () { x('xlsx'); }], ['DOC', 'fa-file-word', function () { x('docx'); }], ['PDF', 'fa-file-pdf', function () { x('pdf'); }]]);
  }
  function veKy(tt) {
    var d = XL[tt.xlDv == null ? 0 : tt.xlDv] || XL[0], coBtp = d.btp != null;
    return khung({ nav: nav({ tieuDe: 'Kỳ chấm điểm', lui: 'Báo cáo' }),
      body: theTT({ tt: d.tt, ma: d.ten, phu: 'Năm đánh giá ' + d.nam + ' · Chế độ chỉ xem', ic: coBtp ? 'fa-circle-check' : 'fa-hourglass-half' }).replace(/the-tt t-\w+/, 'the-tt t-' + lopTT(d.tt)) +
        nhom('Kết quả chấm điểm', [kv('Đơn vị Sở Tư pháp', d.ten), kv('Tỉnh/Thành phố', d.tinh), kv('Điểm tự chấm', thap(d.tu, 1)), kv('Điểm Bộ Tư pháp đánh giá', thap(d.btp, 1)),
          kv('Chênh lệch điểm', cl(d) === 999 ? '-' : thap(cl(d), 1)), kv('Xếp loại', tagL(d.xl, lopXL(d.xl))), kv('Điểm thưởng', thap(d.thuong, 1)), kv('Điểm trừ', thap(d.tru, 1))]) +
        muc('Điểm Bộ Tư pháp đánh giá theo nhóm tiêu chí', 'fa-list-ol') +
        NHOM_TC.map(function (n, i) {
          var g = coBtp && d.g ? d.g[i] : null;
          return '<div class="card" style="border-left:4px solid ' + (g == null ? '#9CA3AF' : g < DIEM_TOI_DA[i] * 0.7 ? '#D97706' : '#059669') + '"><div class="hs-l" style="font-weight:600">' + n + '</div>' +
            '<div class="pg"><i style="width:' + (g == null ? 0 : g / DIEM_TOI_DA[i] * 100) + '%"></i></div><div class="hs-p">' + (g == null ? 'Chưa có điểm Bộ Tư pháp đánh giá' : thap(g, 1) + ' trên ' + DIEM_TOI_DA[i] + ' điểm') + '</div></div>';
        }).join('') +
        nhom('Thời gian', [kv('Ngày Sở Tư pháp gửi', d.gui || '-'), kv('Ngày Bộ Tư pháp hoàn thành đánh giá', d.xong || '-')]) + '<div style="height:8px"></div>' });
  }

  /* ---------- Bảng trượt minh họa (màn tĩnh) ---------- */
  var HUY_SHEET = [['.sh-l', '?', 'lui', '«Hủy bỏ»'], ['.sh-h .fa-xmark', '?', 'lui', 'Nút đóng']];

  MB.phan({
    ma: 'II.25', ten: 'Báo cáo quản lý về BTNN', boTruoc: true,
    uc: [['UC511', 'Thống kê số lượng vụ việc YCBT theo thời gian'], ['UC512', 'Thống kê chi tiết vụ việc YCBT theo các cấp'],
      ['UC513', 'Thống kê chi tiết vụ việc YCBT theo phạm vi trách nhiệm bồi thường'], ['UC514', 'Thống kê chi tiết vụ việc YCBT theo cơ quan giải quyết bồi thường'],
      ['UC515', 'Thống kê kết quả giải quyết yêu cầu bồi thường tại địa phương'], ['UC516', TEN_516]],
    nguon: ['SRS Báo cáo quản lý BTNN (SRS_BTNN_BaoCao_QuanLy_BTNN.md, MH01 đến MH05)', 'SRS Báo cáo tổng hợp kết quả đánh giá xếp loại (SRS_BTNN_BaoCao_DanhGia_XepLoai.md, MH01)',
      'Website quản trị: 03_Boi_thuong_nha_nuoc/bao_cao_thong_ke_btnn_tt08.html'],
    ghi: ['Phần nằm trong mục «Phần đã ghi Bỏ» của danh sách tính năng (khai thác trên Website; riêng UC516 do theo Nghị định không còn chấm điểm); bản dựng thử vẫn dựng đủ theo SRS.',
      'Lối vào: mảng «Bồi thường nhà nước» của màn II.24-01 (tab Báo cáo) và danh sách II.25-01.',
      'Quy tắc chung: không tính vụ việc tại Tòa án ở trạng thái «Trả lại đơn khởi kiện»; không tính vụ việc chỉ yêu cầu phục hồi danh dự; mỗi mã vụ việc chỉ tính một lần. Tiền tính bằng nghìn đồng.',
      'Dữ liệu mẫu theo trang Website: năm 2026 đủ số liệu, năm 2025 giảm tỷ lệ, năm 2024 trở về trước không có dữ liệu (các chỉ tiêu bằng 0; MH05 hiện [MSG-INF-SYS-001]). Loại kỳ «chính thức» có thêm Tháng 11, Tháng 12.',
      'Cần BA xác nhận: Danh mục Loại cơ quan báo cáo [DM_43] chưa liệt kê giá trị (SRS và tệp danh mục chỉ có mặc định «UBND cấp tỉnh»); các dòng của MH02 lấy theo trang Website. MH02 vừa nhóm theo Loại cơ quan báo cáo vừa có trường lọc bắt buộc cùng tên, mặc định «UBND cấp tỉnh».',
      'Cần BA xác nhận: Đơn vị báo cáo [DM_DON_VI], Tỉnh/Thành phố, Phường/Xã (danh mục địa bàn) không liệt kê giá trị nên bản dựng thử để chỉ đọc. Tên tệp kết xuất SRS không quy định; bản dựng thử đặt theo tên báo cáo và năm.'],
    man: [
      { ma: 'II.25-01', ten: 'Danh sách báo cáo quản lý BTNN', uc: 'UC511, UC512, UC513, UC514, UC515, UC516', cha: 'II.24-01',
        ghi: ['Mở từ «Xem tất cả» ở mảng Bồi thường nhà nước của màn Báo cáo (II.24-01). Liệt kê 6 báo cáo đúng tên tính năng; chạm một dòng mở báo cáo với tham số mặc định.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Báo cáo quản lý BTNN', lui: 'Báo cáo' }),
            body: '<div style="height:4px"></div>' + ghiNho('Số tiền tính bằng nghìn đồng.') +
              nhom('Thống kê vụ việc yêu cầu bồi thường', DS_BC.slice(0, 5).map(function (b) { return dong({ ic: b[1], mau: b[2], chu: BT[b[0]].ten, phu: 'Theo ' + BT[b[0]].chieu.toLowerCase(), cls: 'bt-mo' }); })) +
              nhom('Đánh giá, xếp loại', [dong({ ic: 'fa-ranking-star', mau: '#DC2626', chu: TEN_516, phu: 'Kết quả chấm điểm, xếp loại của các Sở Tư pháp', cls: 'bt-mo' })]) });
        },
        bam: [['.bt-mo', null, function (el, i) { moBT(DS_BC[i][0]); }, 'Một báo cáo', 'II.25-02 đến II.25-07']] },
      manBT('uc511', ['Căn cứ: SRS Báo cáo quản lý BTNN, MH01. Khối chọn kỳ báo cáo: Năm báo cáo (bắt buộc, 05 năm gần nhất), Loại kỳ báo cáo (bắt buộc, mặc định kỳ số liệu thực tế, [DM_44]), Đơn vị báo cáo, Loại cơ quan báo cáo, Lĩnh vực phát sinh thiệt hại ([DM_22]), Tỉnh/Thành phố, Phường/Xã; trên mobile nằm trong bảng trượt II.25-11.',
        'Biểu đồ xu hướng: nút phân đoạn chọn chuỗi Thụ lý mới, Đang giải quyết, Đã giải quyết xong; chọn «Theo tháng» hoặc «Theo quý» để nhóm dữ liệu theo kỳ thời gian.',
        'Chỉ tiêu: Số vụ thụ lý mới, kỳ trước chuyển sang, đang giải quyết, đã giải quyết xong, đình chỉ, tạm đình chỉ, đã chi trả, tổng tiền đã chi trả, còn phải chi trả; Tỷ lệ giải quyết = đã giải quyết xong / (thụ lý mới + kỳ trước chuyển sang) × 100, 02 chữ số thập phân, mẫu số bằng 0 thì «0%».',
        'Kết quả hiện thông báo tổng hợp thành công kèm câu không tính vụ việc «Trả lại đơn khởi kiện». Kết xuất: menu Excel, DOC, PDF, thành công thì [MSG-SUC-SYS-005]; không có dữ liệu thì [MSG-WRN-SYS-002] theo [BR-EXP-041]. Nút chia sẻ trên thanh tiêu đề là bổ sung cho mobile.',
        'Mở màn: hiển thị kết quả theo tham số mặc định; mỗi dòng của bảng Website thành một thẻ, chạm mở II.25-08.']),
      manBT('uc512', ['Căn cứ: SRS Báo cáo quản lý BTNN, MH02. Nhóm theo Loại cơ quan báo cáo [DM_43]; chỉ tiêu, kỳ báo cáo, kết xuất giống MH01.', 'Biểu đồ cột: tổng số vụ thụ lý mới và kỳ trước chuyển sang theo từng loại cơ quan. Chạm thẻ mở II.25-08.']),
      manBT('uc513', ['Căn cứ: SRS Báo cáo quản lý BTNN, MH03. Nhóm theo 06 lĩnh vực phát sinh thiệt hại [DM_22]; chọn một lĩnh vực ở bộ lọc thì chỉ còn dòng của lĩnh vực đó.', 'Chỉ tiêu, kỳ báo cáo, kết xuất giống MH01. Chạm thẻ mở II.25-08.']),
      manBT('uc514', ['Căn cứ: SRS Báo cáo quản lý BTNN, MH04. Nhóm theo từng đơn vị, cơ quan giải quyết [DM_DON_VI], kèm Loại cơ quan, Tỉnh/Thành phố, Phường/Xã trên mỗi thẻ.', 'Cần BA xác nhận: Loại cơ quan của «Tòa án nhân dân tỉnh Lâm Đồng» trên Website là «Tòa án», không thuộc 04 giá trị đang dùng ở MH02; bản dựng thử ghi «Tòa án nhân dân tối cao».', 'Chỉ tiêu, kỳ báo cáo, kết xuất giống MH01. Chạm thẻ mở II.25-08.']),
      manBT('uc515', ['Căn cứ: SRS Báo cáo quản lý BTNN, MH05. Bảng theo cấu trúc Mẫu số 03/BTNN (25 chỉ tiêu), nhóm theo tỉnh, thành phố; Website 20 bản ghi mỗi trang, mobile hiện mỗi tỉnh một thẻ (dữ liệu mẫu 05 tỉnh).',
        'Thẻ tổng: Tổng số vụ việc thụ lý (1), Đã có văn bản giải quyết bồi thường có hiệu lực (10), Đang giải quyết (16), Số vụ việc đã chi trả (23) và các số tiền (15), (24), (25). Chạm thẻ tỉnh mở II.25-09 đủ 25 chỉ tiêu.',
        'Không có dữ liệu: [MSG-INF-SYS-001] tại vùng kết quả. Kỳ báo cáo, kết xuất giống MH01.']),
      { ma: 'II.25-07', ten: TEN_516, uc: 'UC516', cha: 'II.25-01',
        ghi: ['Căn cứ: SRS Báo cáo tổng hợp kết quả đánh giá xếp loại, MH01. UC516 ghi «Bỏ» vì theo Nghị định không còn chấm điểm.',
          'Bộ lọc (bảng trượt II.25-12): Năm đánh giá (bắt buộc, 05 năm), Đơn vị Sở Tư pháp (theo phạm vi tài khoản; tài khoản Bộ Tư pháp chọn Tất cả hoặc một đơn vị), Tỉnh/Thành phố, Phường/Xã, Trạng thái kỳ chấm điểm (mặc định Hoàn thành, [DM_32]), Xếp loại ([DM_33]), Nhóm tiêu chí ([DM_34]).',
          'Khối tổng quan: Tổng số đơn vị được đánh giá, Đã hoàn thành, Chưa hoàn thành, Điểm Bộ Tư pháp trung bình, Tỷ lệ hoàn thành đánh giá. Trạng thái kỳ tổng hợp: Đang nhập liệu, sau khi kết xuất là Đã kết xuất.',
          'Nút phân đoạn thay 03 bảng của Website: Theo đơn vị (sắp xếp theo các cột SRS cho phép), Phân bố xếp loại, Nhóm tiêu chí (chọn một nhóm ở bộ lọc thì chỉ còn nhóm đó, thẻ đơn vị thêm điểm của nhóm).',
          'Chạm thẻ đơn vị: kỳ «Chưa bắt đầu» hoặc «Đang tự chấm» báo [MSG-ERR-BTNN-CD-018] dạng Toast; kỳ khác mở II.25-10 chỉ xem.',
          'Tổng hợp số liệu không có dữ liệu: [MSG-INF-BTNN-CD-023], chỉ tiêu bằng 0. Xóa bộ lọc: [MSG-SUC-BTNN-CD-001]. Kết xuất: không có dữ liệu thì [MSG-WRN-SYS-002]; có dữ liệu thì Excel, DOC, PDF và [MSG-SUC-SYS-005].'],
        ve: veXL,
        bam: [
          ['.nv-r .ni', null, function (el, i) { if (i === 0) moLocXL(); else if (!xlLoc(xlST(MB.tt)).length) MB.bao('Không có dữ liệu để kết xuất.'); else MB.chiaSe('Bao_cao_tong_hop_xep_loai_BTNN_' + xlST(MB.tt).nam + '.pdf'); }, 'Nút lọc, nút chia sẻ', 'bảng Bộ lọc; chia sẻ tệp PDF'],
          ['.xl-doi', null, function () { moLocXL(); }, '«Thay đổi»', 'bảng Bộ lọc đánh giá xếp loại'],
          ['.xl-sap', '?', function () { MB.hanhDong('Sắp xếp danh sách đơn vị', SAP_XL.map(function (x, i) { return [x[0], 'fa-arrow-down-wide-short', function () { xlST(MB.tt).sap = i; MB.ve(); }]; })); }, 'Sắp xếp', 'bảng chọn cách sắp xếp'],
          ['.xl-dv', '?', function (el) { var d = XL[+el.dataset.i]; if (d.tt === 'Chưa bắt đầu' || d.tt === 'Đang tự chấm') { MB.bao('Kỳ đánh giá chưa được nộp lên Bộ Tư pháp, chưa có bảng điểm hoàn tất để xem.'); return; } MB.tt.xlDv = +el.dataset.i; MB.di('II.25-10'); }, 'Thẻ một đơn vị', 'II.25-10 Kỳ chấm điểm (chỉ xem)'],
          ['.btn', 'Kết xuất', ketXuatXL, '«Kết xuất»', 'Excel, DOC, PDF']
        ],
        sau: function (scr) {
          var sg = scr.querySelector('.body .seg');
          if (sg) sg.addEventListener('mb-doi', function (e) { MB.tt.xlSeg = e.detail; [].forEach.call(scr.querySelectorAll('.xl-k'), function (k, i) { k.style.display = i === e.detail ? '' : 'none'; }); });
        } },
      { ma: 'II.25-08', ten: 'Chi tiết chỉ tiêu một dòng', uc: 'UC511, UC512, UC513, UC514', cha: 'II.25-02',
        ghi: ['Mở từ thẻ một dòng của MH01 đến MH04; thay một hàng của bảng kết quả trên Website: đủ 08 chỉ tiêu và Tỷ lệ giải quyết; MH04 thêm Loại cơ quan, Tỉnh/Thành phố, Phường/Xã.'],
        ve: veDong },
      { ma: 'II.25-09', ten: 'Chi tiết chỉ tiêu Mẫu số 03/BTNN của một địa phương', uc: 'UC515', cha: 'II.25-06',
        ghi: ['Mở từ thẻ tỉnh của MH05. Đủ 25 chỉ tiêu Mẫu số 03/BTNN chia 03 khối: Thụ lý vụ việc (1 đến 9), Tình hình giải quyết vụ việc (10 đến 22), Chi trả tiền bồi thường (23 đến 25); chỉ tiêu (1), (10), (16) là dòng tổng.'],
        ve: veTinh },
      { ma: 'II.25-10', ten: 'Kỳ chấm điểm của đơn vị (chỉ xem)', uc: 'UC516', cha: 'II.25-07',
        ghi: ['Website mở màn Xem chi tiết kỳ chấm điểm của module Chấm điểm công tác BTNN ở chế độ chỉ xem; mobile dựng màn gọn: trạng thái, điểm tự chấm, điểm Bộ Tư pháp, chênh lệch, xếp loại, điểm thưởng, điểm trừ, điểm từng nhóm tiêu chí trên điểm tối đa, ngày gửi và ngày hoàn thành đánh giá.',
          'Kỳ chưa có điểm Bộ Tư pháp (Đã gửi BTP, BTP đang đánh giá) ghi «Chưa có điểm Bộ Tư pháp đánh giá» ở từng nhóm.'],
        ve: veKy },
      { ma: 'II.25-11', ten: 'Chọn kỳ báo cáo (báo cáo quản lý BTNN)', uc: 'UC511, UC512, UC513, UC514, UC515', cha: 'II.25-02',
        ghi: ['Màn minh họa bảng trượt mở từ nút lọc hoặc «Thay đổi» của MH01 đến MH05. Căn cứ: SRS MH01 khối chọn kỳ báo cáo.',
          'Năm báo cáo, Loại kỳ báo cáo bắt buộc; Đơn vị báo cáo theo đơn vị đăng nhập; Loại cơ quan báo cáo mặc định «UBND cấp tỉnh»; Lĩnh vực phát sinh thiệt hại mặc định Tất cả; Phường/Xã khóa khi chưa chọn Tỉnh/Thành phố.',
          '«Tổng hợp số liệu»: thiếu trường bắt buộc thì báo dưới ô [MSG-ERR-VAL-001]; hợp lệ thì tính lại và hiện thông báo tổng hợp thành công.'],
        ve: function (tt) { var k = tt.btBc && BT[tt.btBc] ? tt.btBc : 'uc511'; return phuLen(veBT(k, tt), sheet({ tieuDe: 'Chọn kỳ báo cáo', top: 96, noiDung: noiDungLoc(k, layST(tt, k)), duoi: btn('Tổng hợp số liệu', 'f', 'fa-arrows-rotate') })); },
        bam: HUY_SHEET.concat([['.btn', 'Tổng hợp số liệu', function () { var k = btHt(); if (apLoc(MB.$('.sheet'), k)) { MB.lui(); MB.bao('Tổng hợp số liệu thành công.'); } }, '«Tổng hợp số liệu»', 'quay lại báo cáo đã tính lại']]) },
      { ma: 'II.25-12', ten: 'Bộ lọc đánh giá xếp loại', uc: 'UC516', cha: 'II.25-07',
        ghi: ['Màn minh họa bảng trượt mở từ nút lọc hoặc «Thay đổi» của II.25-07. Căn cứ: SRS Báo cáo tổng hợp kết quả đánh giá xếp loại, khối lọc, tìm kiếm thông tin.',
          'Danh sách chọn: Trạng thái kỳ chấm điểm theo [DM_32], Xếp loại theo [DM_33], Nhóm tiêu chí theo [DM_34]; mỗi danh sách có thêm «Tất cả».'],
        ve: function (tt) { return phuLen(veXL(tt), sheet({ tieuDe: 'Bộ lọc đánh giá xếp loại', top: 96, noiDung: noiDungXL(xlST(tt)), duoi: btn('Xóa bộ lọc', 't') + btn('Tổng hợp số liệu', 'f') })); },
        bam: HUY_SHEET.concat(bamLocXL(function () { return MB.$('.sheet'); }, function () { MB.lui(); })) }
    ]
  });
})();
