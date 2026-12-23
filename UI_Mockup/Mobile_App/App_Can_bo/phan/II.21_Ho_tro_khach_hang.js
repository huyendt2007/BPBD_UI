/* Phần II.21 Quản lý yêu cầu hỗ trợ - quản trị - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý yêu cầu hỗ trợ (Tai_lieu_SRS/03_Website_Quan_tri/2_Biện pháp bảo đảm/Quan_ly_tiep_nhan_ho_tro.md, MH01 đến MH06),
   SRS Quản lý yêu cầu hỗ trợ phía khách hàng (01_Website_Khach_hang/Quan_ly_yeu_cau_ho_tro.md: khách hàng cập nhật thông tin làm rõ thì yêu cầu về Chờ tiếp nhận);
   trang Website quản trị quan_ly_yeu_cau_ho_tro.html.
   Trạng thái dùng chung trong MB.tt: vaiTro ('cv' Chuyên viên nghiệp vụ, 'ld' Lãnh đạo đơn vị; đặt ở màn đăng nhập II.01-01),
   htMa (mã yêu cầu đang xem), htVt (vai trò của màn chi tiết), htLoc (bộ lọc), htSua (thay đổi khi thao tác), htSo (số liệu cho Trang chủ). */
(function () {
  var CQ = 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hà Nội';
  var TOI = 'Trần Thu Hà';
  var CV = ['Trần Thu Hà', 'Nguyễn Hoàng Nam', 'Phạm Thị Lan', 'Lê Anh Tuấn', 'Đặng Quốc Việt'];
  var TT = ['Chờ tiếp nhận', 'Đang xử lý', 'Yêu cầu làm rõ', 'Hoàn thành'];
  var MAU = { 'Chờ tiếp nhận': 'neu', 'Đang xử lý': 'warn', 'Yêu cầu làm rõ': 'info', 'Hoàn thành': 'ok' };
  var MAU_UU = { 'Cao': 'err', 'Trung bình': 'warn', 'Thấp': 'info' };
  var DIEM_UU = { 'Cao': 3, 'Trung bình': 2, 'Thấp': 1 };
  var MAC_DINH = 'HT-20261220-000151';
  var NAY = '22/12/2026';

  /* Dữ liệu mẫu: yêu cầu hỗ trợ có Cơ quan tiếp nhận là đơn vị của cán bộ đăng nhập */
  var DS = [
    { ma: 'HT-20261222-000158', ngay: '22/12/2026 08:42', tieu: 'Không thanh toán được lệ phí đăng ký trực tuyến',
      noi: 'Tôi chọn thanh toán lệ phí qua ngân hàng nhưng màn hình báo giao dịch không thành công. Tài khoản ngân hàng đã bị trừ tiền, hồ sơ đăng ký biện pháp bảo đảm vẫn ở trạng thái Chờ thanh toán. Đề nghị Trung tâm kiểm tra và hướng dẫn.',
      uu: 'Cao', nguoi: 'Nguyễn Văn Hùng', email: 'hung.nguyenvan@gmail.com', tt: 'Chờ tiếp nhận', cb: '', chiDao: '', ngayPH: '', tep: [['Anh_chup_loi_thanh_toan.png', '420 KB']], ls: [] },
    { ma: 'HT-20261221-000157', ngay: '21/12/2026 16:10', tieu: 'Hướng dẫn kê khai tài sản bảo đảm là hàng hóa luân chuyển',
      noi: 'Công ty chúng tôi thế chấp hàng hóa trong kho để vay vốn ngân hàng. Đề nghị hướng dẫn cách mô tả tài sản bảo đảm là hàng hóa luân chuyển trên phiếu yêu cầu đăng ký.',
      uu: 'Trung bình', nguoi: 'Lê Văn Cường', email: 'cuong.le@thepvietbac.vn', tt: 'Chờ tiếp nhận', cb: '', chiDao: '', ngayPH: '', tep: [], ls: [] },
    { ma: 'HT-20261221-000155', ngay: '21/12/2026 10:25', tieu: 'Không nhận được mã OTP qua Email khi đăng nhập',
      noi: 'Tôi đăng nhập tài khoản khách hàng nhưng không nhận được thư chứa mã OTP, đã kiểm tra cả hộp thư rác.',
      uu: 'Thấp', nguoi: 'Phạm Thị Dung', email: 'dungpt.1988@gmail.com', tt: 'Chờ tiếp nhận', cb: '', chiDao: '', ngayPH: '', tep: [], ls: [] },
    { ma: 'HT-20261220-000151', ngay: '20/12/2026 09:15', tieu: 'Đăng ký thay đổi khi bên nhận bảo đảm đổi tên',
      noi: 'Ngân hàng nhận thế chấp đã đổi tên. Đề nghị hướng dẫn hồ sơ đăng ký thay đổi tên bên nhận bảo đảm đối với các hợp đồng thế chấp phương tiện giao thông đã đăng ký.',
      uu: 'Trung bình', nguoi: 'Đỗ Minh Khoa', email: 'khoa.dm@nganhangdongnam.vn', tt: 'Đang xử lý', cb: 'Trần Thu Hà',
      chiDao: 'Đề nghị đồng chí Hà hướng dẫn khách hàng hồ sơ đăng ký thay đổi, trả lời trước ngày 23/12/2026.', ngayPH: '20/12/2026 15:00', tep: [],
      ls: [{ ai: 'cb', ten: 'Trần Thu Hà (Chuyên viên)', loai: 'Đề nghị làm rõ', thoi: '20/12/2026 10:30', noi: 'Đề nghị Ông cung cấp số đăng ký của biện pháp bảo đảm cần thay đổi và văn bản về việc đổi tên của ngân hàng.', tep: [] },
        { ai: 'kh', ten: 'Đỗ Minh Khoa (Khách hàng)', loai: 'Cập nhật thông tin', thoi: '20/12/2026 14:05', noi: 'Số đăng ký: 0123-2026-001234. Tôi gửi kèm Quyết định đổi tên của ngân hàng.', tep: [['Quyet_dinh_doi_ten_ngan_hang.pdf', '1,1 MB']] }] },
    { ma: 'HT-20261219-000146', ngay: '19/12/2026 14:30', tieu: 'Sai số khung phương tiện trên phiếu đăng ký đã nộp',
      noi: 'Phiếu đăng ký thế chấp xe ô tô tôi nộp ngày 18/12/2026 bị nhập nhầm một ký tự của số khung. Đề nghị hướng dẫn cách sửa thông tin.',
      uu: 'Cao', nguoi: 'Hoàng Thị Mai', email: 'maihoang.kt@gmail.com', tt: 'Yêu cầu làm rõ', cb: 'Trần Thu Hà', chiDao: '', ngayPH: '19/12/2026 16:05', tep: [['Phieu_dang_ky_da_nop.pdf', '780 KB']],
      ls: [{ ai: 'cb', ten: 'Trần Thu Hà (Chuyên viên)', loai: 'Đề nghị làm rõ', thoi: '19/12/2026 16:05', noi: 'Đề nghị Bà gửi bổ sung ảnh chụp Giấy chứng nhận đăng ký xe và mã hồ sơ của phiếu đăng ký đã nộp để đối chiếu số khung.', tep: [] }] },
    { ma: 'HT-20261218-000139', ngay: '18/12/2026 11:05', tieu: 'Hướng dẫn tra cứu thông tin theo số khung phương tiện',
      noi: 'Đề nghị hướng dẫn cách tra cứu thông tin biện pháp bảo đảm theo số khung của xe ô tô trước khi nhận chuyển nhượng.',
      uu: 'Thấp', nguoi: 'Vũ Đức Anh', email: 'ducanh.vu@gmail.com', tt: 'Hoàn thành', cb: 'Trần Thu Hà', chiDao: '', ngayPH: '18/12/2026 15:20', tep: [],
      ls: [{ ai: 'cb', ten: 'Trần Thu Hà (Chuyên viên)', loai: 'Trả lời', thoi: '18/12/2026 15:20', noi: 'Ông vào mục Tra cứu thông tin, chọn Tra cứu theo số khung phương tiện, nhập đủ số khung rồi bấm Tra cứu. Hướng dẫn chi tiết gửi kèm.', tep: [['Huong_dan_tra_cuu_theo_so_khung.pdf', '640 KB']] }],
      dg: { kq: 'Hài lòng', ngay: '19/12/2026 09:30', noi: 'Cán bộ hướng dẫn rõ ràng, nhanh chóng.' } },
    { ma: 'HT-20261217-000132', ngay: '17/12/2026 08:50', tieu: 'Không tải được tệp hợp đồng thế chấp dung lượng lớn',
      noi: 'Tệp hợp đồng thế chấp dạng PDF dung lượng 25 MB không tải lên được khi đăng ký trực tuyến.',
      uu: 'Trung bình', nguoi: 'Bùi Thanh Tâm', email: 'tam.bt@luathongduc.vn', tt: 'Đang xử lý', cb: 'Lê Anh Tuấn', chiDao: '', ngayPH: '17/12/2026 10:15', tep: [], ls: [] }
  ];

  /* ---------- Dữ liệu và trạng thái ---------- */
  function vt(tt) { return tt.vaiTro === 'ld' ? 'ld' : 'cv'; }
  function lay(ma, tt) {
    var b = DS.filter(function (x) { return x.ma === ma; })[0] || DS[3], s = ((tt || MB.tt).htSua || {})[b.ma] || {}, r = {}, k;
    for (k in b) r[k] = b[k];
    for (k in s) r[k] = s[k];
    return r;
  }
  /* Chuyên viên chỉ xem yêu cầu được phân công cho mình hoặc chưa có người xử lý; Lãnh đạo xem mọi yêu cầu của đơn vị */
  function dsXem(tt, v) { return DS.map(function (x) { return lay(x.ma, tt); }).filter(function (r) { return v === 'ld' || !r.cb || r.cb === TOI; }); }
  function demSo(tt, v) {
    var ds = dsXem(tt, v), so = { tong: ds.length, cho: 0, dang: 0, lamRo: 0, xong: 0 };
    ds.forEach(function (r) { so[{ 'Chờ tiếp nhận': 'cho', 'Đang xử lý': 'dang', 'Yêu cầu làm rõ': 'lamRo', 'Hoàn thành': 'xong' }[r.tt]]++; });
    return so;
  }
  function capNhat(ma, sua) {
    MB.tt.htSua = MB.tt.htSua || {};
    var c = MB.tt.htSua[ma] || {}, k;
    for (k in sua) c[k] = sua[k];
    MB.tt.htSua[ma] = c;
    var a = demSo(MB.tt, 'cv'), b = demSo(MB.tt, 'ld');
    MB.tt.htSo = { cv: { cho: a.cho, dang: a.dang + a.lamRo }, ld: { cho: b.cho, dang: b.dang + b.lamRo } };
  }
  function themLs(ma, m) { var r = lay(ma); capNhat(ma, { ls: r.ls.concat([m]) }); }
  function ngaySo(s) { var p = String(s).slice(0, 10).split('/'); return +(p[2] + p[1] + p[0]); }
  function bayGio() { return NAY + ' ' + gio(); }

  /* ---------- Thành phần vẽ ---------- */
  function tagTT(t) { return '<span class="tg tg-' + MAU[t] + '">' + t + '</span>'; }
  function tagUu(u) { return '<span class="tg tg-' + MAU_UU[u] + '"><i class="fa-solid fa-flag" style="font-size:10px;margin-right:4px"></i>' + u + '</span>'; }
  function theYc(r, v) {
    var nut = r.tt === 'Chờ tiếp nhận' ? '<div class="hs-nut">' + (v === 'ld' ? btn('Phân công', 'f', 'fa-diagram-project') : btn('Tiếp nhận', 'f', 'fa-inbox')) + '</div>' : '';
    return '<div class="card vien v-' + MAU[r.tt] + '" data-ma="' + r.ma + '" data-vt="' + v + '"><div class="hs-1"><span class="hs-m" style="font-size:15px">' + r.ma + '</span>' + tagTT(r.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600;margin-top:4px">' + r.tieu + '</div><div class="hs-p">' + r.nguoi + ' · ' + r.ngay + '</div>' +
      '<div class="hs-1" style="margin-top:4px"><span class="hs-p"><i class="fa-solid fa-user-tie" style="margin-right:4px"></i>' + (r.cb || 'Chưa phân công') + '</span>' + tagUu(r.uu) + '</div>' +
      (r.dg ? '<div class="hs-p" style="margin-top:2px"><i class="fa-solid fa-star" style="color:#D97706;margin-right:4px"></i>Đánh giá: ' + r.dg.kq + '</div>' : '') +
      '<span style="display:none">' + r.noi + ' ' + r.email + '</span>' + nut + '</div>';
  }
  /* Thẻ tóm tắt yêu cầu ở đầu các màn xử lý */
  function tomTat(r) {
    return '<div class="card v-' + MAU[r.tt] + '" style="margin-top:12px;border-left:4px solid var(--vc)"><div class="hs-1"><span class="hs-m" style="font-size:15px">' + r.ma + '</span>' + tagTT(r.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600;margin-top:4px">' + r.tieu + '</div><div class="hs-1" style="margin-top:4px"><span class="hs-p">' + r.nguoi + ' · ' + r.ngay + '</span>' + tagUu(r.uu) + '</div></div>';
  }
  function theTrangThai(r) {
    var ic = { 'Chờ tiếp nhận': 'fa-inbox', 'Đang xử lý': 'fa-hourglass-half', 'Yêu cầu làm rõ': 'fa-circle-question', 'Hoàn thành': 'fa-circle-check' }[r.tt];
    return '<div class="the-tt t-' + MAU[r.tt] + '"><div class="dau-td">' + trongDong(80, 1.2) + '</div><div class="tt-1"><i class="fa-solid ' + ic + '"></i>' + r.tt + '</div>' +
      '<div class="tt-m">' + r.ma + '</div><div class="tt-p">Ngày tạo ' + r.ngay + ' · Mức độ ưu tiên ' + r.uu + '</div></div>';
  }
  function bong(m, i) {
    return '<div class="bub ' + (m.ai === 'cb' ? 'minh' : 'ho') + '"><div style="font-size:12px;line-height:16px;font-weight:600;opacity:.9;margin-bottom:3px">#' + (i + 1) + ' · ' + m.ten + '</div>' +
      '<div style="font-size:12px;line-height:16px;opacity:.85;margin-bottom:4px">' + m.loai + '</div>' + m.noi +
      (m.tep || []).map(function (t) { return '<div class="tep"><i class="fa-solid ' + (/\.pdf$/i.test(t[0]) ? 'fa-file-pdf' : 'fa-file-image') + '"></i><span>' + t[0] + '</span></div>'; }).join('') +
      '<div class="bub-m">' + m.thoi + '</div></div>';
  }
  function nutCo(lop, icon, so) { return '<span class="ni ' + lop + '"><i class="fa-solid ' + icon + '"></i>' + (so ? '<b class="bdg">' + so + '</b>' : '') + '</span>'; }

  /* Lọc và sắp xếp theo bộ lọc tìm kiếm (SRS MH01, khối II) */
  function locMacDinh(l) { l = l || {}; return { tt: l.tt || 'Tất cả trạng thái', uu: l.uu || 'Tất cả mức độ', cb: l.cb || 'Tất cả cán bộ', tu: l.tu || '01/11/2026', den: l.den || NAY, xep: l.xep || 0 }; }
  function soLoc(l) { return (l.tt !== 'Tất cả trạng thái') + (l.uu !== 'Tất cả mức độ') + (l.cb !== 'Tất cả cán bộ') + (l.tu !== '01/11/2026' || l.den !== NAY) + (l.xep ? 1 : 0); }
  function locDs(ds, l) {
    var kq = ds.filter(function (r) {
      return (l.tt === 'Tất cả trạng thái' || r.tt === l.tt) && (l.uu === 'Tất cả mức độ' || r.uu === l.uu) &&
        (l.cb === 'Tất cả cán bộ' || (l.cb === 'Chưa phân công' ? !r.cb : r.cb === l.cb)) &&
        ngaySo(r.ngay) >= ngaySo(l.tu) && ngaySo(r.ngay) <= ngaySo(l.den);
    });
    return kq.sort(function (a, b) {
      var t = (+b.ngay.slice(11, 13) * 60 + +b.ngay.slice(14, 16)) - (+a.ngay.slice(11, 13) * 60 + +a.ngay.slice(14, 16));
      var n = ngaySo(b.ngay) - ngaySo(a.ngay) || t;
      return l.xep ? (DIEM_UU[b.uu] - DIEM_UU[a.uu] || n) : n;
    });
  }

  /* Màn danh sách yêu cầu hỗ trợ (SRS MH01) */
  function veDs(tt, v) {
    var l = locMacDinh(tt.htLoc), ds = dsXem(tt, v), so = demSo(tt, v), kq = locDs(ds, l), n = soLoc(l);
    var the = [['Tổng số yêu cầu', so.tong, '#1E3A8A', 'Tất cả trạng thái'], ['Chờ tiếp nhận', so.cho, '#6B7280', 'Chờ tiếp nhận'],
      ['Đang xử lý', so.dang + so.lamRo, '#D97706', 'Đang xử lý'], ['Hoàn thành', so.xong, '#059669', 'Hoàn thành']];
    var body = '<div class="tiles ht-the" style="grid-template-columns:repeat(4,1fr);gap:6px;margin:12px 0 8px">' + the.map(function (t) {
      var on = l.tt === t[3];
      return '<div class="tile" data-loc="' + t[3] + '" style="--m:' + t[2] + ';padding:8px 4px;text-align:center;font-size:12px;line-height:15px' + (on ? ';box-shadow:0 0 0 2px ' + t[2] + ' inset' : '') + '"><b style="font-size:22px;line-height:26px">' + t[1] + '</b>' + t[0] + '</div>';
    }).join('') + '</div>' +
      '<div class="hs-1" style="margin:0 2px 8px"><span class="hs-p">' + kq.length + ' yêu cầu · Từ ' + l.tu + ' đến ' + l.den + (l.tt !== 'Tất cả trạng thái' ? ' · ' + l.tt : '') + '</span>' +
      (n ? '<span class="lk" style="font-size:13px;white-space:nowrap">Xóa bộ lọc</span>' : '') + '</div>' +
      (kq.length ? kq.map(function (r) { return theYc(r, v); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass'));
    return khung({ nav: nav({ lon: 1, tieuDe: 'Yêu cầu hỗ trợ', phai: nutCo('ni-loc', AND() ? 'fa-filter' : 'fa-sliders', n) + nutCo('ni-them', AND() ? 'fa-ellipsis-vertical' : 'fa-ellipsis') }),
      dau: tim('Tìm theo tiêu đề, người gửi'), body: body, tab: [1, { 1: so.cho }] });
  }
  function moLoc(v) { MB.tt.htVtLoc = v; MB.di('II.21-10'); }
  function moThem() {
    MB.hanhDong('Danh sách yêu cầu hỗ trợ', [['Kết xuất Excel', 'fa-file-excel', function () {
      if (!MB.$$('.body .card.vien:not(.an-loc)').length) { MB.bao('Không có dữ liệu để export.'); return; }
      MB.chiaSe('Danh_sach_Yeu_cau_Ho_tro_20261222.xlsx');
    }]]);
  }
  function tiepNhan(ma) {
    capNhat(ma, { tt: 'Đang xử lý', cb: TOI, ngayPH: bayGio() });
    MB.ve(); MB.bao('Bạn đã tiếp nhận yêu cầu hỗ trợ thành công. Yêu cầu chuyển sang trạng thái Đang xử lý.');
  }
  function moCT(el) { var c = el.closest('.card'); MB.tt.htMa = c.dataset.ma; MB.tt.htVt = c.dataset.vt; MB.di('II.21-02'); }
  var BAM_DS = [
    ['.card.vien', '?', moCT, 'Thẻ yêu cầu hỗ trợ', 'II.21-02 Chi tiết yêu cầu hỗ trợ'],
    ['.hs-nut .btn', '?Tiếp nhận', function (el) { tiepNhan(el.closest('.card').dataset.ma); }, '«Tiếp nhận» trên thẻ', 'gán cho chuyên viên đang đăng nhập, chuyển Đang xử lý'],
    ['.hs-nut .btn', '?Phân công', function (el) { MB.tt.htMa = el.closest('.card').dataset.ma; MB.di('II.21-03'); }, '«Phân công» trên thẻ', 'II.21-03 Phân công xử lý'],
    ['.ht-the .tile', null, function (el) { var l = locMacDinh(MB.tt.htLoc); l.tt = el.dataset.loc; MB.tt.htLoc = l; MB.ve(); }, 'Thẻ thống kê', 'lọc theo trạng thái của thẻ'],
    ['.lk', '?Xóa bộ lọc', function () { MB.tt.htLoc = {}; MB.ve(); }, '«Xóa bộ lọc»', 'đưa bộ lọc về mặc định']
  ];

  /* Màn chi tiết yêu cầu hỗ trợ (SRS MH02) kèm thao tác theo vai trò và trạng thái */
  function veCT(tt, ma, v) {
    var r = lay(ma, tt), duoi = '', ghi = '';
    if (v === 'cv' && r.tt === 'Chờ tiếp nhận') duoi = btn('Tiếp nhận xử lý', 'f', 'fa-inbox');
    if (v === 'cv' && r.tt === 'Đang xử lý' && r.cb === TOI) duoi = btn('Yêu cầu làm rõ', 't') + btn('Trả lời', 'f', 'fa-paper-plane');
    if (v === 'ld' && r.tt === 'Chờ tiếp nhận') duoi = btn('Phân công', 'f', 'fa-diagram-project');
    if (v === 'ld' && r.cb && r.tt !== 'Hoàn thành' && r.tt !== 'Chờ tiếp nhận') duoi = btn('Hủy phân công', 'r', 'fa-user-xmark');
    if (r.tt === 'Yêu cầu làm rõ') ghi = ghiNho('<i class="fa-solid fa-circle-info"></i> Đang chờ khách hàng bổ sung, làm rõ thông tin. Khi khách hàng cập nhật, yêu cầu chuyển về trạng thái Chờ tiếp nhận.');
    if (r.tt === 'Hoàn thành') ghi = ghiNho('<i class="fa-solid fa-circle-check"></i> Yêu cầu đã hoàn thành xử lý.');
    var body = '<div class="ht-ct" data-ma="' + r.ma + '" data-vt="' + v + '"></div>' + theTrangThai(r) +
      muc('Nội dung yêu cầu', 'fa-message') + '<div class="card"><div class="hs-l" style="font-weight:600">' + r.tieu + '</div><div style="margin-top:6px;font-size:15px;line-height:21px">' + r.noi + '</div></div>' +
      (r.tep.length ? khoiTep(r.tep, 'Tài liệu đính kèm', { chiXem: 1 }) : '') +
      muc('Thông tin chung', 'fa-circle-info') +
      '<div class="grp">' + [kv('Cơ quan tiếp nhận', CQ), kv('Họ tên người gửi', r.nguoi), kv('Email', '<span style="overflow-wrap:anywhere">' + r.email + '</span>'), kv('Cán bộ phụ trách', r.cb ? r.cb + ' (Chuyên viên)' : 'Chưa phân công'),
        kv('Đơn vị / Phòng ban', r.cb ? CQ : '—'), kv('Ngày tiếp nhận/Phản hồi', r.ngayPH || '—')].join('') + '</div>' +
      (r.chiDao ? '<div class="note" style="margin-top:10px"><i class="fa-solid fa-quote-left"></i><div><b>Ý kiến chỉ đạo phân công của Lãnh đạo</b><br>"' + r.chiDao + '"</div></div>' : '') +
      muc('Lịch sử trao đổi và phản hồi', 'fa-comments') +
      (r.ls.length ? '<div class="chat">' + r.ls.map(bong).join('') + '</div>' : ghiNho('Chưa phát sinh lịch sử trao đổi phản hồi.')) +
      (r.tt === 'Hoàn thành' && r.dg ? muc('Kết quả đánh giá chất lượng hỗ trợ', 'fa-star') + '<div class="grp">' + kv('Đánh giá', tagTT('Hoàn thành').replace('Hoàn thành', r.dg.kq)) + kv('Ngày đánh giá', r.dg.ngay) + '</div>' +
        '<div class="card" style="margin-top:8px"><div class="hs-p">Nội dung đóng góp, phản hồi của khách hàng</div><div style="margin-top:4px">' + r.dg.noi + '</div></div>' : '') + ghi;
    return khung({ nav: nav({ tieuDe: 'Chi tiết yêu cầu', lui: 'Hỗ trợ KH' }), body: body, duoi: duoi || undefined });
  }
  function maCT() { var c = MB.$('.ht-ct'); return c ? c.dataset.ma : MAC_DINH; }
  function vtCT() { var c = MB.$('.ht-ct'); return c ? c.dataset.vt : 'cv'; }
  var BAM_CT = [
    ['.btn', '?Tiếp nhận xử lý', function () { tiepNhan(maCT()); }, '«Tiếp nhận xử lý»', 'gán cho chuyên viên đang đăng nhập, chuyển Đang xử lý'],
    ['.btn', '?Trả lời', function () { MB.tt.htMa = maCT(); MB.di('II.21-05'); }, '«Trả lời»', 'II.21-05 Trả lời yêu cầu hỗ trợ'],
    ['.btn', '?Yêu cầu làm rõ', function () { MB.tt.htMa = maCT(); MB.di('II.21-06'); }, '«Yêu cầu làm rõ»', 'II.21-06 Đề nghị làm rõ'],
    ['.btn', '?Phân công', function () { MB.tt.htMa = maCT(); MB.di('II.21-03'); }, '«Phân công»', 'II.21-03 Phân công xử lý'],
    ['.btn', '?Hủy phân công', function () { MB.tt.htMa = maCT(); MB.di('II.21-04'); }, '«Hủy phân công»', 'II.21-04 Hủy phân công'],
    ['.chat .tep', '?', function (el) { MB.xemTep(el.textContent.trim(), { ky: false }); }, 'Tệp trong lịch sử trao đổi', 'xem tệp']
  ];

  /* Hiện câu lỗi ngay dưới ô có nhãn tương ứng trên màn đang mở */
  function baoLoi(nhan, chu) {
    var fl = MB.$$('.fl').filter(function (f) { var n = f.querySelector('.fl-n'); return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan; })[0];
    if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er');
    if (cu) cu.remove();
    ip.classList.add('err');
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }
  /* Tài liệu đính kèm: tối đa 3 tệp ([BR-FILE-011]); bấm thêm khi đã đủ 3 tệp thì báo lỗi dưới khối, không thêm */
  function gioiHanTep(scr) {
    var k = scr.querySelector('.khoi-tep'); if (!k) return;
    k.addEventListener('click', function (e) {
      if (!e.target.closest('.kt-nut .btn')) return;
      var er = k.querySelector('.er-tep');
      if (k.querySelectorAll('.kt-ds .row').length >= 3) {
        e.stopPropagation();
        if (!er) k.insertAdjacentHTML('beforeend', '<div class="er er-tep"><i class="fa-solid fa-circle-exclamation"></i> Chỉ cho phép đính kèm tối đa 3 tệp tin.</div>');
      } else if (er) er.remove();
    }, true);
  }
  function dsTep() { return MB.$$('.kt-ds .row').map(function (r) { var p = r.querySelector('.r-p'); return [r.querySelector('.r-n').textContent, p ? p.textContent : '']; }); }
  function gioiHanChu(scr, n) { var o = scr.querySelector('.ip.cao textarea'); if (o) o.maxLength = n; }

  MB.phan({
    ma: 'II.21', ten: 'Quản lý yêu cầu hỗ trợ - quản trị',
    uc: [['UC398', 'Phân công xử lý yêu cầu hỗ trợ về đăng ký BPBĐ'], ['UC399', 'Quản lý trả lời yêu cầu hỗ trợ về đăng ký BPBĐ'],
      ['UC400', 'Đề nghị làm rõ yêu cầu hỗ trợ về đăng ký BPBĐ'], ['UC401', 'Tra cứu yêu cầu hỗ trợ về đăng ký BPBĐ']],
    nguon: ['SRS Quản lý yêu cầu hỗ trợ (Quan_ly_tiep_nhan_ho_tro.md, MH01 đến MH06)', 'SRS Quản lý yêu cầu hỗ trợ phía khách hàng (cập nhật thông tin làm rõ)', 'Website quản trị: quan_ly_yeu_cau_ho_tro.html'],
    ghi: ['Gốc tab «Hỗ trợ KH». Phạm vi dữ liệu: chỉ yêu cầu có Cơ quan tiếp nhận là đơn vị của cán bộ đăng nhập (dữ liệu mẫu: ' + CQ + ').',
      'Thao tác theo vai trò của SRS: Chuyên viên nghiệp vụ tiếp nhận, trả lời, đề nghị làm rõ yêu cầu được phân công cho mình; Lãnh đạo đơn vị phân công, hủy phân công. Bản dựng thử: đăng nhập bằng tên có chữ «lanhdao» để xem vai trò Lãnh đạo; màn II.21-07 và II.21-09 minh họa sẵn vai trò này.',
      'Website hiện thao tác bằng icon trên dòng, thao tác không dùng được thì khóa mờ kèm tooltip; mobile chỉ hiện nút dùng được ở đáy màn chi tiết, kèm câu giải thích trạng thái.',
      'Cần BA xác nhận: (1) SRS ghi mặc định «Cán bộ xử lý» của Chuyên viên là chính tài khoản đó, khi đó yêu cầu Chờ tiếp nhận (chưa phân công) bị ẩn và thẻ Trang chủ mở ra không có dữ liệu; mobile để mặc định «Tất cả cán bộ» trong phạm vi được xem; (2) khách hàng cập nhật thông tin làm rõ thì yêu cầu về Chờ tiếp nhận, Cán bộ xử lý giữ nguyên hay bỏ.'],
    man: [
      { ma: 'II.21-01', ten: 'Danh sách yêu cầu hỗ trợ', uc: 'UC401',
        ghi: ['Căn cứ: SRS MH01. 4 thẻ thống kê (Tổng số yêu cầu, Chờ tiếp nhận, Đang xử lý gồm cả Yêu cầu làm rõ, Hoàn thành) tính trên toàn bộ yêu cầu của đơn vị, không theo bộ lọc; bấm thẻ thì lọc theo trạng thái của thẻ.',
          'Ô tìm theo Tiêu đề, Nội dung, Mã yêu cầu, Họ tên người yêu cầu, Email (lọc ngay khi nhập). Nút lọc mở Bộ lọc tìm kiếm (II.21-10); số trên nút là số tiêu chí đang khác mặc định.',
          'Mỗi thẻ yêu cầu thay cho một dòng lưới: mã, trạng thái, tiêu đề, người gửi, ngày yêu cầu, cán bộ xử lý, mức độ ưu tiên, đánh giá. Màu trạng thái theo SRS: Chờ tiếp nhận xám, Đang xử lý cam, Yêu cầu làm rõ xanh dương, Hoàn thành xanh lá.',
          'Thẻ Chờ tiếp nhận có nút «Tiếp nhận» (Chuyên viên) hoặc «Phân công» (Lãnh đạo). Không có kết quả: hiện câu [MSG-INF-SYS-001].',
          'Nút ⋯ có «Kết xuất Excel» (tệp Danh_sach_Yeu_cau_Ho_tro_YYYYMMDD.xlsx, mở bảng chia sẻ của máy); danh sách rỗng thì báo [MSG-ERR-UC009-005].'],
        ve: function (tt) { return veDs(tt, vt(tt)); },
        bam: BAM_DS.concat([['.nv-r .ni-loc', null, function () { moLoc(vt(MB.tt)); }, 'Nút lọc', 'II.21-10 Bộ lọc tìm kiếm'], ['.nv-r .ni-them', null, moThem, 'Nút ⋯', 'bảng hành động: Kết xuất Excel']]) },

      { ma: 'II.21-02', ten: 'Chi tiết yêu cầu hỗ trợ', uc: 'UC401, UC399, UC400',
        ghi: ['Căn cứ: SRS MH02. Mở đầu bằng thẻ trạng thái; các khối: Nội dung yêu cầu, Tài liệu đính kèm (ẩn khi không có tệp), Thông tin chung, Ý kiến chỉ đạo phân công của Lãnh đạo (khi có), Lịch sử trao đổi và phản hồi dạng hội thoại (#1, #2… theo thời gian tăng dần), Kết quả đánh giá chất lượng hỗ trợ (khi Hoàn thành và khách hàng đã đánh giá).',
          'Nút đáy theo SRS MH01: Chuyên viên «Tiếp nhận xử lý» khi Chờ tiếp nhận; «Yêu cầu làm rõ», «Trả lời» khi Đang xử lý và được phân công cho chính mình. Lãnh đạo «Phân công» khi Chờ tiếp nhận; «Hủy phân công» khi đã có Cán bộ xử lý và chưa Hoàn thành.',
          'Tiếp nhận: gán chuyên viên đang đăng nhập làm cán bộ xử lý, chuyển Đang xử lý, báo «Bạn đã tiếp nhận yêu cầu hỗ trợ thành công. Yêu cầu chuyển sang trạng thái Đang xử lý.».',
          'Bấm tệp trong khối Tài liệu đính kèm hoặc trong hội thoại để xem tệp (thay cho Xem file, Tải file của Website; tải về qua nút chia sẻ khi xem).'],
        ve: function (tt) { return veCT(tt, tt.htMa || MAC_DINH, tt.htVt || vt(tt)); }, bam: BAM_CT, cha: 'II.21-01' },

      { ma: 'II.21-03', ten: 'Phân công xử lý yêu cầu hỗ trợ', uc: 'UC398', cha: 'II.21-01',
        ghi: ['Căn cứ: SRS MH03. Chỉ Lãnh đạo đơn vị, yêu cầu ở trạng thái Chờ tiếp nhận.',
          'Cán bộ tiếp nhận xử lý: bắt buộc, chọn trong danh sách Chuyên viên nghiệp vụ trực thuộc đơn vị (giá trị mẫu). Nội dung chỉ đạo / Giao việc: không bắt buộc, tối đa 1000 ký tự.',
          'Chưa chọn cán bộ: [MSG-ERR-VAL-001] dưới ô. Hợp lệ: cập nhật Cán bộ xử lý, chuyển Đang xử lý, lưu nội dung chỉ đạo, gửi Email giao việc tới Email công vụ của chuyên viên, báo «Đã phân công thành công cho cán bộ [Họ tên cán bộ].».',
          'Khác SRS: chữ gợi ý của ô chọn cán bộ viết «Chọn cán bộ từ danh sách» (SRS: «Gõ tìm kiếm hoặc chọn cán bộ từ danh sách...») cho đúng văn phong và cách chọn trên điện thoại.'],
        ve: function (tt) {
          var r = lay(tt.htMa || 'HT-20261222-000158', tt);
          return khung({ nav: nav({ tieuDe: 'Phân công xử lý', lui: 'Quay lại' }),
            body: tomTat(r) + '<div style="height:12px"></div>' +
              truong('Cán bộ tiếp nhận xử lý', '', { bb: 1, ds: CV, ph: 'Chọn cán bộ từ danh sách', nguon: 'Danh sách Chuyên viên nghiệp vụ trực thuộc đơn vị' }) +
              truong('Nội dung chỉ đạo / Giao việc', '', { cao: 1, ph: 'Nhập ý kiến chỉ đạo, yêu cầu nội dung công việc xử lý...' }) +
              '',
            duoi: btn('Hủy', 't') + btn('Xác nhận phân công', 'f') });
        },
        bam: [['.btn', 'Xác nhận phân công', function () {
          if (!MB.kiem()) return;
          var cb = MB.giaTri('Cán bộ tiếp nhận xử lý'), ma = MB.tt.htMa || 'HT-20261222-000158';
          capNhat(ma, { tt: 'Đang xử lý', cb: cb, chiDao: esc(MB.giaTri('Nội dung chỉ đạo / Giao việc')), ngayPH: bayGio() });
          MB.xoaGt(); MB.lui(); MB.bao('Đã phân công thành công cho cán bộ ' + cb + '.');
        }, '«Xác nhận phân công»', 'chuyển Đang xử lý rồi quay lại'], ['.btn', 'Hủy', function () { MB.xoaGt(); MB.lui(); }, '«Hủy»', 'quay lại, không lưu']],
        sau: function (scr) { gioiHanChu(scr, 1000); } },

      { ma: 'II.21-04', ten: 'Hủy phân công xử lý', uc: 'UC398', cha: 'II.21-01',
        ghi: ['Căn cứ: SRS MH04. Chỉ Lãnh đạo đơn vị, yêu cầu đã có Cán bộ xử lý và chưa Hoàn thành.',
          'Lý do hủy phân công: bắt buộc, tối đa 1000 ký tự. Bỏ trống: [MSG-ERR-VAL-001].',
          'Hợp lệ: bỏ Cán bộ xử lý (về «Chưa phân công»), chuyển Chờ tiếp nhận, gửi Email thông báo hủy phân công kèm lý do tới chuyên viên, báo «Đã hủy phân công thành công. Hồ sơ quay về hàng đợi Chờ tiếp nhận.».'],
        ve: function (tt) {
          var r = lay(tt.htMa || MAC_DINH, tt);
          return khung({ nav: nav({ tieuDe: 'Hủy phân công', lui: 'Quay lại' }),
            body: tomTat(r) + '<div class="grp">' + kv('Cán bộ đang xử lý', (r.cb || 'Chưa phân công') + (r.cb ? ' (Chuyên viên)' : '')) + '</div>' +
              '<div class="hs-p" style="margin:12px 2px;font-size:14px;line-height:19px">Hồ sơ sẽ quay về trạng thái Chờ tiếp nhận.</div>' +
              truong('Lý do hủy phân công', '', { bb: 1, cao: 1, ph: 'Nhập lý do hủy phân công (Ví dụ: Cán bộ chuyển công tác, phân công nhầm chuyên môn...)' }),
            duoi: btn('Hủy bỏ', 't') + btn('Xác nhận hủy', 'r') });
        },
        bam: [['.btn', 'Xác nhận hủy', function () {
          if (!MB.kiem()) return;
          capNhat(MB.tt.htMa || MAC_DINH, { tt: 'Chờ tiếp nhận', cb: '', chiDao: '', ngayPH: bayGio() });
          MB.xoaGt(); MB.lui(); MB.bao('Đã hủy phân công thành công. Hồ sơ quay về hàng đợi Chờ tiếp nhận.');
        }, '«Xác nhận hủy»', 'chuyển Chờ tiếp nhận rồi quay lại'], ['.btn', 'Hủy bỏ', function () { MB.xoaGt(); MB.lui(); }, '«Hủy bỏ»', 'quay lại, không lưu']],
        sau: function (scr) { gioiHanChu(scr, 1000); } },

      { ma: 'II.21-05', ten: 'Trả lời yêu cầu hỗ trợ', uc: 'UC399', cha: 'II.21-02',
        ghi: ['Căn cứ: SRS MH05. Chỉ Chuyên viên được phân công, yêu cầu ở trạng thái Đang xử lý.',
          'Câu hỏi hỗ trợ: nội dung yêu cầu của khách hàng, chỉ đọc, trong ngoặc kép. Nội dung câu trả lời / Hướng dẫn xử lý: bắt buộc, tối đa 2000 ký tự.',
          'Tài liệu đính kèm theo [BR-FILE-011]: tối đa 3 tệp .pdf, .jpg, .jpeg, .png, mỗi tệp tối đa 20 MB ([MSG-ERR-FILE-004]); sai định dạng báo «Chỉ hỗ trợ đính kèm tệp tin pdf hoặc các định dạng ảnh. Không hỗ trợ tệp tin định dạng khác.»; thêm tệp thứ tư báo «Chỉ cho phép đính kèm tối đa 3 tệp tin.». Không hiện dòng ghi chú định dạng dưới khối.',
          'Khác Website: mobile không có cột «Tên tài liệu, văn bản» cho từng tệp; tên tài liệu lấy theo tên tệp (bỏ phần mở rộng). Cần BA xác nhận.',
          'Hợp lệ: ghi nội dung vào lịch sử trao đổi, chuyển Hoàn thành, cập nhật ngày phản hồi, đồng bộ sang cổng khách hàng, báo «Đã gửi câu trả lời hỗ trợ thành công. Yêu cầu đổi trạng thái sang Hoàn thành.».'],
        ve: function (tt) {
          var r = lay(tt.htMa || MAC_DINH, tt);
          return khung({ nav: nav({ tieuDe: 'Soạn câu trả lời', lui: 'Quay lại' }),
            body: tomTat(r) + '<div class="fl-n">Câu hỏi hỗ trợ</div><div class="card" style="font-style:italic;font-size:15px;line-height:21px">"' + r.noi + '"</div>' +
              truong('Nội dung câu trả lời / Hướng dẫn xử lý', '', { bb: 1, cao: 1, ph: 'Viết chi tiết câu trả lời hoặc các bước hướng dẫn giải quyết lỗi kỹ thuật...' }) +
              khoiTep([], 'Tài liệu đính kèm'),
            duoi: btn('Hủy', 't') + btn('Gửi câu trả lời', 'f', 'fa-paper-plane') });
        },
        bam: [['.btn', 'Gửi câu trả lời', function () {
          if (!MB.kiem()) return;
          var ma = MB.tt.htMa || MAC_DINH;
          themLs(ma, { ai: 'cb', ten: TOI + ' (Chuyên viên)', loai: 'Trả lời', thoi: bayGio(), noi: esc(MB.giaTri('Nội dung câu trả lời / Hướng dẫn xử lý')), tep: dsTep() });
          capNhat(ma, { tt: 'Hoàn thành', ngayPH: bayGio() });
          MB.xoaGt(); MB.lui(); MB.bao('Đã gửi câu trả lời hỗ trợ thành công. Yêu cầu đổi trạng thái sang Hoàn thành.');
        }, '«Gửi câu trả lời»', 'chuyển Hoàn thành rồi quay lại chi tiết'], ['.btn', 'Hủy', function () { MB.xoaGt(); MB.lui(); }, '«Hủy»', 'quay lại, không lưu']],
        sau: function (scr) { gioiHanTep(scr); gioiHanChu(scr, 2000); } },

      { ma: 'II.21-06', ten: 'Đề nghị làm rõ yêu cầu hỗ trợ', uc: 'UC400', cha: 'II.21-02',
        ghi: ['Căn cứ: SRS MH06. Chỉ Chuyên viên được phân công, yêu cầu ở trạng thái Đang xử lý.',
          'Nội dung yêu cầu làm rõ: bắt buộc, tối đa 4000 ký tự. Tài liệu đính kèm: như màn Trả lời ([BR-FILE-011], tối đa 3 tệp).',
          'Hợp lệ: ghi nội dung vào lịch sử trao đổi, chuyển Yêu cầu làm rõ, cập nhật ngày phản hồi, đồng bộ sang cổng khách hàng, báo «Đã gửi yêu cầu đề nghị làm rõ thông tin bổ sung thành công.».'],
        ve: function (tt) {
          var r = lay(tt.htMa || MAC_DINH, tt);
          return khung({ nav: nav({ tieuDe: 'Đề nghị làm rõ', lui: 'Quay lại' }),
            body: tomTat(r) + '<div class="hs-p" style="margin:12px 2px;font-size:14px;line-height:19px">Hồ sơ sẽ đổi sang trạng thái Yêu cầu làm rõ.</div>' +
              truong('Nội dung yêu cầu làm rõ', '', { bb: 1, cao: 1, ph: 'Ví dụ: Vui lòng bổ sung tệp đính kèm bản quét màu chất lượng cao của Giấy chứng nhận quyền sở hữu phương tiện để đối chiếu lại...' }) +
              khoiTep([], 'Tài liệu đính kèm'),
            duoi: btn('Hủy', 't') + btn('Gửi yêu cầu', 'f', 'fa-paper-plane') });
        },
        bam: [['.btn', 'Gửi yêu cầu', function () {
          if (!MB.kiem()) return;
          var ma = MB.tt.htMa || MAC_DINH;
          themLs(ma, { ai: 'cb', ten: TOI + ' (Chuyên viên)', loai: 'Đề nghị làm rõ', thoi: bayGio(), noi: esc(MB.giaTri('Nội dung yêu cầu làm rõ')), tep: dsTep() });
          capNhat(ma, { tt: 'Yêu cầu làm rõ', ngayPH: bayGio() });
          MB.xoaGt(); MB.lui(); MB.bao('Đã gửi yêu cầu đề nghị làm rõ thông tin bổ sung thành công.');
        }, '«Gửi yêu cầu»', 'chuyển Yêu cầu làm rõ rồi quay lại chi tiết'], ['.btn', 'Hủy', function () { MB.xoaGt(); MB.lui(); }, '«Hủy»', 'quay lại, không lưu']],
        sau: function (scr) { gioiHanTep(scr); gioiHanChu(scr, 4000); } },

      { ma: 'II.21-07', ten: 'Danh sách yêu cầu hỗ trợ (Lãnh đạo đơn vị)', uc: 'UC401, UC398', cha: 'II.21-01',
        ghi: ['Trạng thái của màn II.21-01 khi đăng nhập bằng tài khoản Lãnh đạo đơn vị: xem mọi yêu cầu của đơn vị, kể cả yêu cầu đã phân công cho chuyên viên khác.',
          'Thẻ Chờ tiếp nhận có nút «Phân công» (SRS MH01, chức năng 5). Bộ lọc Cán bộ xử lý gồm Tất cả cán bộ, các Chuyên viên nghiệp vụ trực thuộc đơn vị, Chưa phân công.'],
        ve: function (tt) { return veDs(tt, 'ld'); },
        bam: BAM_DS.concat([['.nv-r .ni-loc', null, function () { moLoc('ld'); }, 'Nút lọc', 'II.21-10 Bộ lọc tìm kiếm'], ['.nv-r .ni-them', null, moThem, 'Nút ⋯', 'bảng hành động: Kết xuất Excel']]) },

      { ma: 'II.21-08', ten: 'Chi tiết yêu cầu đã hoàn thành', uc: 'UC401, UC399', cha: 'II.21-01',
        ghi: ['Trạng thái của màn II.21-02 khi yêu cầu Hoàn thành và khách hàng đã đánh giá: hiện khối Kết quả đánh giá chất lượng hỗ trợ (Đánh giá Hài lòng, Không hài lòng hoặc Ý kiến khác; Ngày đánh giá; Nội dung đóng góp, phản hồi).',
          'Không còn thao tác xử lý.'],
        ve: function (tt) { return veCT(tt, 'HT-20261218-000139', 'cv'); }, bam: BAM_CT },

      { ma: 'II.21-09', ten: 'Chi tiết yêu cầu (Lãnh đạo đơn vị)', uc: 'UC401, UC398', cha: 'II.21-07',
        ghi: ['Trạng thái của màn II.21-02 khi Lãnh đạo đơn vị xem yêu cầu đã phân công, chưa Hoàn thành: nút «Hủy phân công» (sang II.21-04).',
          'Yêu cầu Chờ tiếp nhận thì nút đáy là «Phân công» (sang II.21-03).'],
        ve: function (tt) { return veCT(tt, MAC_DINH, 'ld'); }, bam: BAM_CT },

      { ma: 'II.21-10', ten: 'Bộ lọc tìm kiếm', uc: 'UC401', cha: 'II.21-01',
        ghi: ['Căn cứ: SRS MH01, khối II. Trạng thái (Tất cả trạng thái, Chờ tiếp nhận, Đang xử lý, Yêu cầu làm rõ, Hoàn thành); Mức độ ưu tiên (Tất cả mức độ, Thấp, Trung bình, Cao); Cán bộ xử lý; Từ ngày (mặc định ngày 01 của tháng liền trước), Đến ngày (mặc định ngày hiện tại).',
          'Từ ngày lớn hơn Đến ngày: báo [MSG-ERR-VAL-007] dưới ô Từ ngày, chặn tìm kiếm. «Xóa bộ lọc» đưa mọi tiêu chí về mặc định và tìm lại.',
          'Sắp xếp: thay cho bấm tiêu đề cột của Website (Ngày yêu cầu, Mức độ ưu tiên); mobile có 2 lựa chọn: ngày yêu cầu mới nhất trước (mặc định), mức độ ưu tiên cao nhất trước.'],
        ve: function (tt) {
          var v = tt.htVtLoc || vt(tt), l = locMacDinh(tt.htLoc);
          var nd = truong('Trạng thái', l.tt, { ds: ['Tất cả trạng thái'].concat(TT) }) +
            truong('Mức độ ưu tiên', l.uu, { ds: ['Tất cả mức độ', 'Thấp', 'Trung bình', 'Cao'] }) +
            truong('Cán bộ xử lý', l.cb, { ds: v === 'ld' ? ['Tất cả cán bộ'].concat(CV, ['Chưa phân công']) : ['Tất cả cán bộ', TOI, 'Chưa phân công'], nguon: 'Danh sách Chuyên viên nghiệp vụ trực thuộc đơn vị' }) +
            '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Từ ngày', l.tu, { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Đến ngày', l.den, { ngay: 1 }) + '</div></div>' +
            '<div class="fl-n">Sắp xếp</div>' + seg(['Ngày yêu cầu mới nhất', 'Ưu tiên cao nhất'], l.xep);
          return phuLen(veDs(tt, v), sheet({ tieuDe: 'Bộ lọc tìm kiếm', top: 120, noiDung: nd, duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f') }));
        },
        bam: [['.sheet .btn', 'Tìm kiếm', function () {
          var tu = MB.giaTri('Từ ngày'), den = MB.giaTri('Đến ngày');
          if (tu && den && ngaySo(tu) > ngaySo(den)) { baoLoi('Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); return; }
          var sg = MB.$('.sheet .seg'), xep = [].indexOf.call(sg.children, sg.querySelector('.on'));
          MB.tt.htLoc = { tt: MB.giaTri('Trạng thái'), uu: MB.giaTri('Mức độ ưu tiên'), cb: MB.giaTri('Cán bộ xử lý'), tu: tu, den: den, xep: xep > 0 ? xep : 0 };
          MB.lui();
        }, '«Tìm kiếm»', 'lọc danh sách rồi đóng bộ lọc'],
          ['.sheet .btn', 'Xóa bộ lọc', function () { MB.tt.htLoc = {}; MB.lui(); }, '«Xóa bộ lọc»', 'đưa về mặc định rồi đóng bộ lọc'],
          ['.sh-l', '?', 'lui', '«Hủy bỏ»'], ['.sh-h .fa-xmark', '?', 'lui', 'Nút đóng'], ['.dim', '?', 'lui', 'Vùng tối ngoài bộ lọc']] }
    ]
  });
})();
