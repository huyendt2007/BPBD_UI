/* Phần II.02 Quản lý tài khoản cá nhân/ tổ chức - Ứng dụng Khách hàng (gốc tab Cá nhân).
   Căn cứ: SRS Xem thông tin tài khoản (Xem_thong_tin_tai_khoan.md), Cập nhật thông tin tài khoản (Cap_nhat_thong_tin_tai_khoan.md),
   Quản lý tài khoản trực thuộc (Quan_ly_tai_khoan_truc_thuoc.md), Chuyển đổi ngôn ngữ (Chuyen_doi_ngon_ngu.md) của Website khách hàng;
   trang Website HomePage_KH.html và quan_ly_tai_khoan_truc_thuoc.html. */
(function () {
  var TONG_DAI = '024.62739690';
  /* Danh mục Trung tâm giao dịch bảo đảm (đúng tên trong tệp danh mục dùng chung) */
  var TRUNG_TAM = ['Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', 'Trung tâm đăng ký, giao dịch tài sản tại TP Đà Nẵng', 'Trung tâm đăng ký, giao dịch tài sản tại TP HCM'];
  var LOAI_GT = ['Căn cước công dân', 'Chứng minh nhân dân', 'Chứng minh quân đội', 'Hộ chiếu'];
  var QUOC_GIA = ['Việt Nam', 'Hàn Quốc', 'Hoa Kỳ', 'Nhật Bản', 'Singapore'];
  var XA = {
    'Thành phố Hà Nội': ['Phường Ba Đình', 'Phường Cầu Giấy', 'Phường Cửa Nam', 'Phường Hoàn Kiếm', 'Phường Láng'],
    'Thành phố Hồ Chí Minh': ['Phường Bến Thành', 'Phường Sài Gòn', 'Phường Tân Định'],
    'Thành phố Đà Nẵng': ['Phường Hải Châu', 'Phường Thanh Khê'],
    'Thành phố Hải Phòng': ['Phường Hồng Bàng', 'Phường Lê Chân'],
    'Thành phố Huế': ['Phường Phú Xuân', 'Phường Thuận Hóa'],
    'Thành phố Cần Thơ': ['Phường Cái Khế', 'Phường Ninh Kiều']
  };
  var TINH = Object.keys(XA);
  var NGUON_DM = 'Danh mục địa bàn hành chính';
  /* Chức năng của tài khoản chính được phân cho tài khoản trực thuộc (theo cây phân quyền trên Website) */
  var QUYEN = ['Đăng ký Biện pháp bảo đảm', 'Đăng ký thay đổi', 'Xóa đăng ký', 'Đăng ký thông báo xử lý tài sản', 'Yêu cầu cấp bản sao văn bản',
    'Yêu cầu cấp bản sao kèm thông báo', 'Quản lý yêu cầu đã đăng ký', 'Quản lý yêu cầu hỗ trợ', 'Hỗ trợ khách hàng'];

  /* Hai tài khoản mẫu: cá nhân (thống nhất với phần Xác thực, Trang chủ) và tài khoản chính của tổ chức */
  var CN = { loai: 'cn', chuTat: 'NL', ten: 'Nguyễn Thị Lan', ma: 'KH-CN-000401', loaiKH: 'Cá nhân', loaiTK: 'Tài khoản chính', nguon: 'VNeID, Nội bộ',
    loaiGT: 'Căn cước công dân', soGT: '001192031234', ngaySinh: '15/03/1992', gioiTinh: 'Nữ', quocTich: 'Việt Nam', email: 'lan.nguyen@example.com', sdt: '0912345678',
    phanLoai: 'Trong nước', tinh: 'Thành phố Hà Nội', xa: 'Phường Cửa Nam', dc: 'Số 12 phố Tràng Thi', trungTam: TRUNG_TAM[0], nhuCau: ['Tài khoản đăng ký'] };
  var TC = { loai: 'tc', chuTat: 'FB', ten: 'Ngân hàng TMCP FPT', ma: 'KH-TC-000101', loaiKH: 'Tổ chức', loaiTK: 'Tài khoản chính', nguon: 'VNeID',
    loaiTC: 'Tổ chức có đăng ký kinh doanh trong nước', maDD: '0109201234', mst: '0109201234', quocGia: 'Việt Nam', email: 'phapche@fptbank.com.vn', sdt: '02473008866',
    daiDien: 'Đỗ Minh Quân', loaiGTDD: 'Căn cước công dân', soGTDD: '001085012345',
    phanLoai: 'Trong nước', tinh: 'Thành phố Hà Nội', xa: 'Phường Cầu Giấy', dc: 'Tòa nhà FPT, số 17 Duy Tân', trungTam: TRUNG_TAM[0], nhuCau: ['Tài khoản đăng ký', 'Tài khoản tra cứu'] };

  /* Tài khoản trực thuộc mẫu của Ngân hàng TMCP FPT, ngày tạo mới nhất ở trên */
  var TK = [
    { id: 'tk5', ten: 'TRỊNH GIA BẢO', email: 'bao.tg@fptbank.com.vn', sdt: '0934567812', loaiGT: 'Căn cước công dân', soGT: '', donVi: 'Phòng Pháp chế', ngaySinh: '',
      quocGia: 'Việt Nam', tinh: '', xa: '', dc: '', nguon: 'Nội bộ', tt: 'Nháp', tao: '20/12/2026 16:45', quyen: [0, 1, 2], nhap: 0 },
    { id: 'tk1', ten: 'NGUYỄN VĂN AN', email: 'an.nv@fptbank.com.vn', sdt: '0903456781', loaiGT: 'Căn cước công dân', soGT: '001090012345', donVi: 'Phòng Pháp chế', ngaySinh: '12/05/1990',
      quocGia: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cầu Giấy', dc: 'Số 17 Duy Tân', nguon: 'Nội bộ', tt: 'Đang hoạt động', tao: '15/12/2026 09:20', quyen: [0, 1, 2, 6, 7, 8], nhap: 2 },
    { id: 'tk2', ten: 'TRẦN THỊ MAI', email: 'mai.tt@fptbank.com.vn', sdt: '0912678345', loaiGT: 'Căn cước công dân', soGT: '001192034567', donVi: 'Phòng Tín dụng doanh nghiệp', ngaySinh: '08/09/1993',
      quocGia: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Láng', dc: 'Số 88 phố Chùa Láng', nguon: 'VNeID, Nội bộ', daVNeID: 1, tt: 'Đang hoạt động', tao: '10/12/2026 14:05', quyen: [0, 1, 2, 3, 4, 5, 6], nhap: 0 },
    { id: 'tk3', ten: 'LÊ HOÀNG NAM', email: 'nam.lh@fptbank.com.vn', sdt: '0987123456', loaiGT: 'Căn cước công dân', soGT: '036089001234', donVi: 'Phòng Tín dụng cá nhân', ngaySinh: '21/11/1989',
      quocGia: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Ba Đình', dc: 'Số 5 phố Đội Cấn', nguon: 'Nội bộ', tt: 'Bị khóa', tao: '02/12/2026 10:30', quyen: [0, 1, 6], nhap: 1,
      lyDo: 'Nhân viên nghỉ phép dài ngày từ ngày 01/12/2026.' },
    { id: 'tk4', ten: 'PHẠM QUỐC HUY', email: 'huy.pq@fptbank.com.vn', sdt: '0978234561', loaiGT: 'Căn cước công dân', soGT: '001088045678', donVi: 'Phòng Pháp chế', ngaySinh: '03/02/1988',
      quocGia: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cầu Giấy', dc: 'Số 17 Duy Tân', nguon: 'Nội bộ', tt: 'Bị đóng', tao: '18/11/2026 08:15', quyen: [0, 6], nhap: 0,
      lyDo: 'Nhân viên chuyển công tác từ ngày 30/11/2026.' }
  ];
  var TT_TK = ['Tất cả', 'Đang hoạt động', 'Bị khóa', 'Bị đóng', 'Nháp'];
  /* Sắp xếp danh sách tài khoản trực thuộc: theo hai cột sắp xếp được của Website (Họ và tên, Ngày tạo) */
  var SX_TK = ['Ngày tạo mới nhất', 'Ngày tạo cũ nhất', 'Họ và tên từ A đến Z', 'Họ và tên từ Z đến A'];
  /* Các bước của hai form tuần tự: Cập nhật thông tin tài khoản và Thêm mới, cập nhật tài khoản trực thuộc */
  var B_CN = ['II.02-05', 'II.02-06', 'II.02-07'], TEN_B_CN = ['Thông tin chung', 'Địa chỉ', 'Xem lại'];
  var B_TK = ['II.02-10', 'II.02-11', 'II.02-12', 'II.02-13'], TEN_B_TK = ['Tài khoản', 'Nhân viên', 'Phân quyền', 'Xem lại'];

  /* ---------- Tiện ích cục bộ ---------- */
  function gop(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in (b || {})) r[k] = b[k]; return r; }
  function trong(v) { return v ? esc(v) : '<span style="color:var(--l3)">Chưa có thông tin</span>'; }
  /* Dòng nhãn, giá trị cho phép ngắt dòng ở giá trị dài (email, địa chỉ) */
  function kvx(n, g) { return kv(n, '<span style="overflow-wrap:anywhere">' + g + '</span>'); }
  function nhan(t, mau) { return '<span class="tg tg-' + mau + '">' + t + '</span>'; }
  function chipsCuon(ds, on) { return chips(ds, on).replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"'); }
  function cuon(html) { return '<div style="height:100%;overflow-y:auto;padding-bottom:8px">' + html + '</div>'; }
  function soNgay(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function laEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s); }
  function laSdt(s) { return /^(0|\+)\d{7,14}$/.test(String(s).replace(/\s/g, '')); }
  function laMk(s) { return s.length >= 8 && s.length <= 20 && /[A-Z]/.test(s) && /[a-z]/.test(s) && /\d/.test(s) && /[^A-Za-z0-9]/.test(s); }
  function timFl(goc, nhanTruong) {
    return [].filter.call(goc.querySelectorAll('.fl'), function (f) { var n = f.querySelector('.fl-n'); return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhanTruong; })[0];
  }
  /* Báo lỗi dưới một ô theo nhãn (giống cách báo của bộ chạy) */
  function baoLoi(goc, nhanTruong, chu) {
    var fl = timFl(goc, nhanTruong); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    if (ip) { ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'); var o = ip.querySelector('input, textarea'); if (o) o.focus(); }
  }
  function datDs(goc, nhanTruong, ds) {
    var fl = timFl(goc, nhanTruong); if (!fl) return;
    var ip = fl.querySelector('.ip'), s = ip.querySelector(':scope > span');
    ip.dataset.ds = JSON.stringify(ds); if (s) { s.className = 'ph'; s.textContent = 'Chọn'; }
  }
  /* Chọn Tỉnh/Thành phố thì nạp lại danh sách Phường/Xã */
  function noiTinhXa(scr) {
    var fl = timFl(scr, 'Tỉnh/Thành phố'); if (!fl) return;
    fl.querySelector('.ip').addEventListener('mb-doi', function (e) { datDs(scr, 'Phường/Xã', XA[e.detail] || []); });
  }

  /* ---------- Dữ liệu theo trạng thái bấm thử ---------- */
  function taiKhoan(tt) {
    var goc = tt.loaiKH === 'tc' ? TC : CN, sua = tt['tk_' + goc.loai] || {}, r = gop(goc, sua);
    if (goc.loai === 'tc' && tt.noiBoTC) r.nguon = 'VNeID, Nội bộ';
    return r;
  }
  function coNoiBo(tk) { return /Nội bộ/.test(tk.nguon); }
  function dsTK(tt) {
    var sua = tt.tkSuaDL || {}, xoa = tt.tkXoa || {};
    return (tt.tkMoi || []).concat(TK).filter(function (x) { return !xoa[x.id]; }).map(function (x) { return gop(x, sua[x.id]); });
  }
  function layTK(tt) { var ds = dsTK(tt); return ds.filter(function (x) { return x.id === tt.tkChon; })[0] || ds.filter(function (x) { return x.id === 'tk1'; })[0] || ds[0]; }
  function suaTK(id, gt) { var s = MB.tt.tkSuaDL = MB.tt.tkSuaDL || {}; s[id] = gop(s[id], gt); }
  function boLocTK(tt) { return tt.locTK || {}; }
  function locDS(tt) {
    var l = boLocTK(tt), tu = soNgay(l.tuNgay), den = soNgay(l.denNgay);
    function co(gt, q) { return !q || String(gt || '').toLowerCase().indexOf(String(q).toLowerCase()) >= 0; }
    var sx = Math.max(0, SX_TK.indexOf(l.sx || SX_TK[0]));
    return dsTK(tt).filter(function (x) {
      var ng = soNgay(x.tao);
      return co(x.ten, l.ten) && co(x.email, l.email) && co(x.sdt, l.sdt) && co(x.soGT, l.soGT) && co(x.donVi, l.donVi) &&
        (!tu || ng >= tu) && (!den || ng <= den) && (!l.tt || l.tt === 'Tất cả' || x.tt === l.tt);
    }).map(function (x, i) { return [x, i]; }).sort(function (a, b) {
      var r = sx < 2 ? (soNgay(a[0].tao) || 0) - (soNgay(b[0].tao) || 0) : String(a[0].ten || '').localeCompare(String(b[0].ten || ''), 'vi');
      if (sx === 0 || sx === 3) r = -r;
      return r || a[1] - b[1];
    }).map(function (p) { return p[0]; });
  }
  function soLoc(l) { return ['ten', 'email', 'sdt', 'soGT', 'donVi', 'tuNgay', 'denNgay'].filter(function (k) { return l[k]; }).length + (l.tt && l.tt !== 'Tất cả' ? 1 : 0); }

  /* ---------- Thành phần vẽ ---------- */
  function veCaNhan(tt, tk) {
    var laTC = tk.loai === 'tc', noiBo = coNoiBo(tk);
    var dongTK = [dong({ ic: 'fa-id-card', mau: '#1E3A8A', chu: 'Thông tin tài khoản', phu: 'Xem và cập nhật thông tin định danh, liên hệ' })];
    if (laTC) dongTK.push(dong({ ic: 'fa-users', mau: '#0E7490', chu: 'Tài khoản trực thuộc', phu: dsTK(tt).filter(function (x) { return x.tt !== 'Bị đóng'; }).length + ' tài khoản đang quản lý' }));
    dongTK.push(noiBo ? dong({ ic: 'fa-key', mau: '#B45309', chu: 'Đổi mật khẩu' }) : dong({ ic: 'fa-key', mau: '#B45309', chu: 'Thiết lập mật khẩu đăng nhập', phu: 'Đăng nhập bằng Email và mật khẩu' }));
    dongTK.push(dong({ ic: AND() ? 'fa-fingerprint' : 'fa-faceid', mau: '#047857', chu: 'Đăng nhập nhanh', gt: tt.sinhTrac ? 'Đang bật' : 'Đang tắt' }));
    return khung({ nav: nav({ tieuDe: 'Cá nhân', lon: 1 }),
      dau: dauTaiKhoan(tk.chuTat, esc(tk.ten), tk.ma + ' · ' + (laTC ? 'Tổ chức · ' + tk.loaiTK : 'Cá nhân')),
      body: nhom('Tài khoản', dongTK) +
        nhom('Cài đặt', [dong({ ic: 'fa-language', mau: '#6D28D9', chu: 'Ngôn ngữ', gt: tt.ngonNgu === 'en' ? 'English' : 'Tiếng Việt' }),
          dong({ ic: 'fa-bell', mau: '#DC2626', chu: 'Cài đặt thông báo' })]) +
        nhom('Hỗ trợ', [dong({ ic: 'fa-circle-info', mau: '#0E7490', chu: 'Hỗ trợ khách hàng' }), dong({ ic: 'fa-headset', mau: '#047857', chu: 'Yêu cầu hỗ trợ' }), dong({ ic: 'fa-circle-question', mau: '#2563EB', chu: 'Câu hỏi thường gặp' }),
          dong({ ic: 'fa-scale-balanced', mau: '#1E3A8A', chu: 'Văn bản quy phạm pháp luật' }), dong({ ic: 'fa-phone', mau: '#B45309', chu: 'Tổng đài hỗ trợ', gt: TONG_DAI })]) +
        nhom('', [dong({ chu: 'Đăng xuất', cls: 'do-c dx', chev: false })]) +
        '<div class="gf" style="text-align:center;padding:14px 0 4px">Phiên bản 1.0.0</div>',
      tab: 4 });
  }
  function bamCaNhan(loai) {
    function vao(ma) { return function () { MB.tt.loaiKH = loai; MB.di(ma); }; }
    return [
      ['.row', 'Thông tin tài khoản', vao('II.02-03')],
      ['.row', '?Tài khoản trực thuộc', vao('II.02-08')],
      ['.row', '?Đổi mật khẩu', vao('II.01-08')],
      ['.row', '?Thiết lập mật khẩu đăng nhập', vao('II.02-04')],
      ['.row', 'Đăng nhập nhanh', vao('II.01-09')],
      ['.row', 'Ngôn ngữ', vao('II.02-16')],
      ['.row', 'Cài đặt thông báo', vao('II.02-17')],
      ['.row', 'Hỗ trợ khách hàng', 'II.20-07'],
      ['.row', 'Yêu cầu hỗ trợ', 'II.20-01'],
      ['.row', 'Câu hỏi thường gặp', 'II.22-01'],
      ['.row', 'Văn bản quy phạm pháp luật', 'II.23-01'],
      ['.row', 'Tổng đài hỗ trợ', function () { MB.goi(TONG_DAI); }, '«Tổng đài hỗ trợ»', 'gọi đường dây nóng'],
      ['.row.dx', null, 'II.01-10', '«Đăng xuất»']
    ];
  }
  function thePT(ten, phu, daCo, chuTT, nut) {
    return '<div class="card"><div class="hs-1"><span class="hs-m">' + ten + '</span>' + nhan(chuTT, daCo ? 'ok' : 'neu') + '</div><div class="hs-p">' + phu + '</div>' + (nut || '') + '</div>';
  }
  /* Ô nhập trong form tài khoản trực thuộc: chỉ đọc khi cần */
  function o(nhanTruong, gt, opt, chiDoc) { opt = opt || {}; if (chiDoc) { opt = gop(opt, { chiDoc: 1 }); delete opt.ds; delete opt.ngay; } return truong(nhanTruong, gt ? esc(gt) : '', opt); }

  MB.phan({
    ma: 'II.02', ten: 'Quản lý tài khoản cá nhân/ tổ chức',
    uc: [['UC300', 'Cập nhật thông tin tài khoản người sử dụng'], ['UC301', 'Thêm mới người dùng trong tài khoản chính'], ['UC302', 'Cập nhật thông tin người dùng trong tài khoản chính'],
      ['UC303', 'Đóng người dùng trong tài khoản chính'], ['UC304', 'Tra cứu người dùng trong tài khoản chính']],
    nguon: ['SRS Xem thông tin tài khoản', 'SRS Cập nhật thông tin tài khoản', 'SRS Quản lý tài khoản trực thuộc (MH01 đến MH04)', 'SRS Chuyển đổi ngôn ngữ', 'Website khách hàng: HomePage_KH.html, quan_ly_tai_khoan_truc_thuoc.html'],
    ghi: ['Tab Cá nhân là nơi tập trung tài khoản, cài đặt và hỗ trợ. Có hai màn gốc mẫu: tài khoản cá nhân (II.02-01, Nguyễn Thị Lan) và tài khoản chính của tổ chức (II.02-02, Ngân hàng TMCP FPT). Mục Tài khoản trực thuộc chỉ hiện với tài khoản chính của tổ chức.',
      'Tài khoản mẫu: cá nhân có nguồn xác thực VNeID, Nội bộ; tổ chức có nguồn VNeID nên thẻ Nội bộ ở trạng thái Chưa thiết lập để thể hiện luồng Thiết lập ngay.',
      'Cần BA xác nhận: SRS Quản lý tài khoản trực thuộc dùng thông điệp [MSG-SUC-SYS-001] «Lưu nháp hồ sơ thành công» cho cả Lưu, Khóa, Mở khóa, Đóng. Bản dựng dùng câu riêng cho từng thao tác theo Website.',
      'Cần BA xác nhận: tên Trung tâm Đăng ký mặc định lấy theo tệp danh mục dùng chung («Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội»), khác cách ghi trong SRS Yêu cầu hỗ trợ («Trung tâm đăng ký giao dịch, tài sản tại TP Hà Nội»).',
      'Danh sách Loại giấy tờ, Quốc gia, Tỉnh/Thành phố, Phường/Xã trên bản dựng chỉ là một phần giá trị mẫu; hệ thống lấy đủ theo danh mục đồng bộ từ Trung tâm dữ liệu quốc gia.'],
    man: [
      { ma: 'II.02-01', ten: 'Cá nhân (tài khoản cá nhân)',
        ghi: ['Gốc tab Cá nhân khi đăng nhập bằng tài khoản cá nhân. Đầu trang hiện tên, Mã khách hàng và loại khách hàng.',
          'Nhóm Tài khoản: Thông tin tài khoản (II.02-03), Đổi mật khẩu (II.01-08) khi đã có phương thức đăng nhập Nội bộ, nếu chưa có thì hiện «Thiết lập mật khẩu đăng nhập» (II.02-04), Đăng nhập nhanh bằng Face ID hoặc vân tay (II.01-09).',
          'Nhóm Cài đặt: Ngôn ngữ (II.02-16), Cài đặt thông báo (II.02-17, bổ sung cho mobile).',
          'Nhóm Hỗ trợ: Hỗ trợ khách hàng (II.20-07, thông tin liên hệ), Yêu cầu hỗ trợ (II.20-01), Câu hỏi thường gặp (II.22-01), Văn bản quy phạm pháp luật (II.23-01), Tổng đài hỗ trợ ' + TONG_DAI + ' (gọi điện trực tiếp, bổ sung cho mobile).',
          'Đăng xuất: hộp xác nhận II.01-10.'],
        ve: function (tt) { return veCaNhan(tt, gop(taiKhoan(gop(tt, { loaiKH: 'cn' })), {})); },
        bam: bamCaNhan('cn') },

      { ma: 'II.02-02', ten: 'Cá nhân (tài khoản chính của tổ chức)', uc: 'UC304',
        ghi: ['Gốc tab Cá nhân khi đăng nhập bằng tài khoản chính của tổ chức. Khác màn cá nhân ở dòng «Tài khoản trực thuộc» (II.02-08) ghi số tài khoản chưa bị đóng.',
          'Tài khoản phụ (tài khoản trực thuộc) không thấy dòng này, vì SRS chỉ cho tài khoản chính của tổ chức quản lý tài khoản trực thuộc.',
          'Tổ chức mẫu chưa thiết lập phương thức đăng nhập Nội bộ nên dòng thứ ba là «Thiết lập mật khẩu đăng nhập»; sau khi thiết lập thì đổi thành «Đổi mật khẩu».'],
        ve: function (tt) { return veCaNhan(tt, taiKhoan(gop(tt, { loaiKH: 'tc' }))); },
        bam: bamCaNhan('tc') },

      { ma: 'II.02-03', ten: 'Thông tin tài khoản', uc: 'UC300', cha: 'II.02-01',
        ghi: ['Theo SRS Xem thông tin tài khoản: khối I Thông tin tài khoản chung, khối II Thông tin định danh (cá nhân) hoặc Thông tin tổ chức, khối III Địa chỉ và nhu cầu sử dụng, khối IV Phương thức đăng nhập.',
          'Khối IV gồm 2 thẻ: VNeID (Đã liên kết hoặc Chưa liên kết) và Nội bộ (Đã liên kết kèm Email và nút «Đổi mật khẩu», hoặc Chưa thiết lập kèm nút «Thiết lập ngay»).',
          'Nút «Cập nhật thông tin» mở form tuần tự 3 bước, bắt đầu từ II.02-05. Nút «Đóng» của Website thay bằng nút quay lại.'],
        ve: function (tt) {
          var tk = taiKhoan(tt), laTC = tk.loai === 'tc', noiBo = coNoiBo(tk), vneid = /VNeID/.test(tk.nguon);
          var khoi2 = laTC
            ? nhom('Thông tin tổ chức', [kvx('Loại tổ chức', tk.loaiTC), kvx('Mã định danh tổ chức', tk.maDD), kvx('Mã số thuế/Số giấy phép đầu tư', tk.mst), kvx('Tên tổ chức', esc(tk.ten)),
                kvx('Quốc gia đăng ký', tk.quocGia), kvx('Email tổ chức (Tên đăng nhập)', esc(tk.email)), kvx('Số điện thoại tổ chức', esc(tk.sdt)),
                kvx('Họ tên người đại diện', tk.daiDien), kvx('Loại giấy tờ người đại diện', tk.loaiGTDD), kvx('Số giấy tờ người đại diện', tk.soGTDD)])
            : nhom('Thông tin định danh', [kvx('Loại giấy tờ', tk.loaiGT), kvx('Số giấy tờ', tk.soGT), kvx('Tên khách hàng', esc(tk.ten)), kvx('Ngày sinh', tk.ngaySinh),
                kvx('Giới tính', tk.gioiTinh), kvx('Quốc tịch', tk.quocTich), kvx('Email (Tên đăng nhập)', esc(tk.email)), kvx('Số điện thoại', esc(tk.sdt))]);
          return khung({ nav: nav({ tieuDe: 'Thông tin tài khoản', lui: 'Cá nhân' }),
            body: '<div class="acc" style="margin-top:12px"><span class="av">' + tk.chuTat + '</span><div><b>' + esc(tk.ten) + '</b><div class="r-p">' + tk.ma + ' · ' + tk.loaiTK + '</div></div></div>' +
              nhom('Thông tin tài khoản chung', [kvx('Mã khách hàng', tk.ma), kvx('Loại khách hàng', tk.loaiKH), kvx('Loại tài khoản', tk.loaiTK), kvx('Nguồn xác thực', tk.nguon)]) +
              khoi2 +
              nhom('Địa chỉ và nhu cầu sử dụng', [kvx('Phân loại khách hàng', tk.phanLoai), kvx('Tỉnh/Thành phố', trong(tk.tinh)), kvx('Phường/Xã', trong(tk.xa)), kvx('Địa chỉ chi tiết', trong(tk.dc)),
                kvx('Trung tâm Đăng ký mặc định', trong(tk.trungTam)), kvx('Nhu cầu sử dụng tài khoản', tk.nhuCau.join(', ') || 'Chưa có thông tin')]) +
              '<div class="gh">Phương thức đăng nhập</div>' +
              thePT('VNeID', 'Đăng nhập bằng thông tin định danh đã xác thực qua Cổng Dịch vụ công quốc gia hoặc ứng dụng VNeID.', vneid, vneid ? 'Đã liên kết' : 'Chưa liên kết') +
              thePT('Nội bộ (Email và mật khẩu)', 'Sử dụng Email làm tên đăng nhập trên hệ thống.' + (noiBo ? '<br>Email: ' + esc(tk.email) : ''), noiBo, noiBo ? 'Đã liên kết' : 'Chưa thiết lập',
                '<div class="hs-nut">' + (noiBo ? btn('Đổi mật khẩu', 't', 'fa-key') : btn('Thiết lập ngay', 'f', 'fa-plus')) + '</div>'),
            duoi: btn('Cập nhật thông tin', 'f', 'fa-pen-to-square') });
        },
        bam: [['.hs-nut .btn', '?Đổi mật khẩu', 'II.01-08'], ['.hs-nut .btn', '?Thiết lập ngay', 'II.02-04'], ['.bb .btn', 'Cập nhật thông tin', function () { batDauCN(); }, '«Cập nhật thông tin»', 'II.02-05 bước 1 của form cập nhật']] },

      { ma: 'II.02-04', ten: 'Thiết lập đăng nhập bằng Email và mật khẩu', uc: 'UC300', cha: 'II.02-03',
        ghi: ['Theo SRS Xem thông tin tài khoản, popup Thiết lập phương thức đăng nhập Nội bộ; trên mobile mở thành màn riêng.',
          'Email (Tên đăng nhập) bắt buộc, mặc định theo email của hồ sơ. Mật khẩu mới và Nhập lại mật khẩu bắt buộc.',
          'TH1 bỏ trống: [MSG-ERR-VAL-001] dưới ô. TH2 sai định dạng email: [MSG-ERR-VAL-002]. TH3 email đã có trên hệ thống: [MSG-ERR-VAL-009]. TH4 mật khẩu không đạt độ phức tạp: [MSG-ERR-VAL-006]. TH5 nhập lại không khớp: [MSG-ERR-VAL-011].',
          'Hợp lệ: báo [MSG-SUC-UC002-001], quay lại Thông tin tài khoản; thẻ Nội bộ chuyển sang Đã liên kết, nguồn xác thực thành VNeID, Nội bộ.'],
        ve: function (tt) {
          var tk = taiKhoan(tt);
          return khung({ nav: nav({ tieuDe: 'Thiết lập đăng nhập', lui: '' }),
            body: '<div class="tron"><i class="fa-solid fa-envelope-circle-check"></i></div><div class="c-p">Thiết lập phương thức đăng nhập Nội bộ để đăng nhập bằng Email và mật khẩu, bên cạnh tài khoản VNeID.</div>' +
              truong('Email (Tên đăng nhập)', esc(tk.email), { bb: 1 }) +
              truong('Mật khẩu mới', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu mới', goiY: 'Từ 8 đến 20 ký tự, gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.' }) +
              truong('Nhập lại mật khẩu', '', { bb: 1, mk: 1, ph: 'Nhập lại mật khẩu mới' }),
            duoi: btn('Hủy', 't') + btn('Lưu thiết lập', 'f') });
        },
        bam: [['.btn', 'Hủy', 'lui', '«Hủy»'],
          ['.btn', 'Lưu thiết lập', function () {
            if (!MB.kiem()) return;
            var scr = MB.scr(), em = MB.giaTri('Email (Tên đăng nhập)'), mk = MB.giaTri('Mật khẩu mới');
            if (!laEmail(em)) return baoLoi(scr, 'Email (Tên đăng nhập)', 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)');
            if (em.toLowerCase() === CN.email) return baoLoi(scr, 'Email (Tên đăng nhập)', "Dữ liệu Email '" + esc(em) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.");
            if (!laMk(mk)) return baoLoi(scr, 'Mật khẩu mới', 'Mật khẩu mới không đạt độ phức tạp yêu cầu (Phải từ 8-20 ký tự, chứa chữ hoa, chữ thường, số và ký tự đặc biệt).');
            if (MB.giaTri('Nhập lại mật khẩu') !== mk) return baoLoi(scr, 'Nhập lại mật khẩu', 'Xác nhận mật khẩu mới không khớp.');
            var loai = MB.tt.loaiKH === 'tc' ? 'tc' : 'cn';
            if (loai === 'tc') MB.tt.noiBoTC = true;
            MB.tt['tk_' + loai] = gop(MB.tt['tk_' + loai], { email: em });
            MB.xoaGt(); MB.lui(); MB.bao('Thiết lập phương thức đăng nhập Nội bộ thành công.');
          }, '«Lưu thiết lập»', 'kiểm tra rồi quay lại Thông tin tài khoản']] },

      { ma: 'II.02-05', ten: 'Cập nhật thông tin tài khoản: bước Thông tin chung', uc: 'UC300', cha: 'II.02-03',
        ghi: ['Theo SRS Cập nhật thông tin tài khoản. Form đi tuần tự 3 bước: Thông tin chung (II.02-05), Địa chỉ (II.02-06), Xem lại (II.02-07). Đáy màn có «Quay lại» và «Tiếp tục»; «Tiếp tục» kiểm các ô của bước rồi mới sang bước sau.',
          'Bước 1 gồm khối Thông tin tài khoản chung (chỉ đọc) và khối Thông tin định danh (cá nhân) hoặc Thông tin tổ chức. Quyền sửa theo Nguồn xác thực: thông tin định danh chỉ đọc khi tài khoản có nguồn VNeID, sửa được khi chỉ có nguồn Nội bộ; Email sửa được chỉ khi nguồn chỉ có VNeID (tổ chức mẫu). Số điện thoại luôn sửa được; bắt buộc với cá nhân, không bắt buộc với tổ chức. Email không bắt buộc khi hồ sơ chỉ có nguồn VNeID.',
          'Khi bấm «Tiếp tục»: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 email sai định dạng [MSG-ERR-VAL-002]; TH3 email trùng [MSG-ERR-VAL-009]; TH4 số điện thoại sai định dạng [MSG-ERR-VAL-003] hoặc trùng; TH5 số giấy tờ trùng (khi được sửa). Lỗi báo ngay dưới ô.',
          '«Quay lại» ở bước 1 về màn Thông tin tài khoản, không lưu.'],
        ve: function (tt) {
          var tk = taiKhoan(tt), d = nhapCN(tt), laTC = tk.loai === 'tc', vneid = /VNeID/.test(tk.nguon), suaEmail = tk.nguon === 'VNeID';
          var ghiDD = vneid ? 'Thông tin định danh đã được xác thực qua VNeID nên không chỉnh sửa được.' : '';
          var emOpt = suaEmail ? { ph: 'Nhập email' } : { chiDoc: 1, goiY: 'Email đang là tên đăng nhập nên không chỉnh sửa được.' };
          var khoi2 = laTC
            ? muc('Thông tin tổ chức', 'fa-building') +
              truong('Loại tổ chức', tk.loaiTC, { chiDoc: 1, goiY: ghiDD }) + truong('Mã định danh tổ chức', tk.maDD, { chiDoc: 1 }) +
              truong('Mã số thuế/Số giấy phép đầu tư', tk.mst, { chiDoc: 1 }) + truong('Tên tổ chức', esc(tk.ten), { chiDoc: 1 }) + truong('Quốc gia đăng ký', tk.quocGia, { chiDoc: 1 }) +
              truong('Email tổ chức (Tên đăng nhập)', esc(d.email), emOpt) +
              truong('Số điện thoại tổ chức', esc(d.sdt), { so: 1, ph: 'Nhập số điện thoại' }) +
              truong('Họ tên người đại diện', tk.daiDien, { chiDoc: 1 }) + truong('Loại giấy tờ người đại diện', tk.loaiGTDD, { chiDoc: 1 }) + truong('Số giấy tờ người đại diện', tk.soGTDD, { chiDoc: 1 })
            : muc('Thông tin định danh', 'fa-id-card') +
              truong('Loại giấy tờ', tk.loaiGT, { chiDoc: 1, goiY: ghiDD }) + truong('Số giấy tờ', tk.soGT, { chiDoc: 1 }) + truong('Tên khách hàng', esc(tk.ten), { chiDoc: 1 }) +
              truong('Ngày sinh', tk.ngaySinh, { chiDoc: 1 }) + truong('Giới tính', tk.gioiTinh, { chiDoc: 1 }) + truong('Quốc tịch', tk.quocTich, { chiDoc: 1 }) +
              truong('Email (Tên đăng nhập)', esc(d.email), emOpt) +
              truong('Số điện thoại', esc(d.sdt), { bb: 1, so: 1, ph: 'Nhập số điện thoại' });
          return khung({ nav: nav({ tieuDe: 'Cập nhật thông tin', lui: '' }),
            body: buoc(TEN_B_CN, 0) + muc('Thông tin tài khoản chung', 'fa-circle-info') +
              truong('Mã khách hàng', tk.ma, { chiDoc: 1 }) + truong('Loại khách hàng', tk.loaiKH, { chiDoc: 1 }) + truong('Loại tài khoản', tk.loaiTK, { chiDoc: 1 }) + truong('Nguồn xác thực', tk.nguon, { chiDoc: 1 }) + khoi2,
            duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
        },
        bam: [['.bb .btn', 'Quay lại', 'lui', '«Quay lại»', 'về Thông tin tài khoản, không lưu'],
          ['.bb .btn', 'Tiếp tục', function () { if (!kiemCN(0)) return; thuCN(0); MB.di(B_CN[1]); }, '«Tiếp tục»', 'kiểm tra rồi sang II.02-06']] },

      { ma: 'II.02-06', ten: 'Cập nhật thông tin tài khoản: bước Địa chỉ', uc: 'UC300', cha: 'II.02-03',
        ghi: ['Bước 2 của form Cập nhật thông tin tài khoản: khối Địa chỉ và nhu cầu sử dụng.',
          'Phân loại khách hàng chỉ đọc. Tỉnh/Thành phố và Phường/Xã bắt buộc; chọn Tỉnh/Thành phố thì danh sách Phường/Xã nạp lại theo tỉnh. Địa chỉ chi tiết, Trung tâm Đăng ký mặc định, Nhu cầu sử dụng tài khoản luôn sửa được.',
          '«Tiếp tục»: TH1 bỏ trống [MSG-ERR-VAL-001], TH6 thiếu Tỉnh/Thành phố; hợp lệ thì sang Xem lại (II.02-07). «Quay lại»: về bước 1, giữ giá trị đã nhập.'],
        ve: function (tt) {
          var tk = taiKhoan(tt), d = nhapCN(tt);
          return khung({ nav: nav({ tieuDe: 'Cập nhật thông tin', lui: '' }),
            body: buoc(TEN_B_CN, 1) + muc('Địa chỉ và nhu cầu sử dụng', 'fa-location-dot') +
              truong('Phân loại khách hàng', tk.phanLoai, { chiDoc: 1 }) +
              truong('Tỉnh/Thành phố', d.tinh, { bb: 1, ds: TINH, nguon: NGUON_DM }) +
              truong('Phường/Xã', d.xa, { bb: 1, ds: XA[d.tinh] || [], nguon: NGUON_DM, ph: d.tinh ? 'Chọn' : 'Vui lòng chọn Tỉnh/Thành phố trước' }) +
              truong('Địa chỉ chi tiết', esc(d.dc), { ph: 'Số nhà, tên đường, phố' }) +
              truong('Trung tâm Đăng ký mặc định', d.trungTam, { ds: TRUNG_TAM, nguon: 'Danh mục Trung tâm giao dịch bảo đảm' }) +
              '<div class="fl"><div class="fl-n">Nhu cầu sử dụng tài khoản</div>' + oTich('Tài khoản đăng ký', d.nhuCau.indexOf('Tài khoản đăng ký') >= 0) +
              '<div style="height:8px"></div>' + oTich('Tài khoản tra cứu', d.nhuCau.indexOf('Tài khoản tra cứu') >= 0) + '</div>',
            duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
        },
        bam: [['.bb .btn', 'Quay lại', function () { thuCN(1); MB.di(B_CN[0], -1); }, '«Quay lại»', 'về bước 1, giữ giá trị đã nhập'],
          ['.bb .btn', 'Tiếp tục', function () { if (!kiemCN(1)) return; thuCN(1); MB.di(B_CN[2]); }, '«Tiếp tục»', 'kiểm tra rồi sang II.02-07 Xem lại']],
        sau: function (scr) { noiTinhXa(scr); } },

      { ma: 'II.02-07', ten: 'Cập nhật thông tin tài khoản: bước Xem lại', uc: 'UC300', cha: 'II.02-03',
        ghi: ['Bước cuối của form Cập nhật thông tin tài khoản: tóm tắt thông tin sẽ lưu. Nút «Sửa» ở đầu mỗi khối mở đúng bước đó; «Tiếp tục» ở bước đó đi tiếp theo thứ tự.',
          '«Lưu cập nhật»: lưu thông tin, gán lại nhóm người dùng theo Nhu cầu sử dụng, báo [MSG-SUC-SYS-002] và quay về màn Thông tin tài khoản. «Quay lại»: về bước 2.'],
        ve: function (tt) {
          var tk = taiKhoan(tt), d = nhapCN(tt), laTC = tk.loai === 'tc';
          return khung({ nav: nav({ tieuDe: 'Cập nhật thông tin', lui: '' }),
            body: buoc(TEN_B_CN, 2) +
              nhomXem(laTC ? 'Thông tin tổ chức' : 'Thông tin định danh', [kvx(laTC ? 'Tên tổ chức' : 'Tên khách hàng', esc(tk.ten)),
                kvx(laTC ? 'Email tổ chức (Tên đăng nhập)' : 'Email (Tên đăng nhập)', trong(d.email)), kvx(laTC ? 'Số điện thoại tổ chức' : 'Số điện thoại', trong(d.sdt))], B_CN[0]) +
              nhomXem('Địa chỉ và nhu cầu sử dụng', [kvx('Tỉnh/Thành phố', trong(d.tinh)), kvx('Phường/Xã', trong(d.xa)), kvx('Địa chỉ chi tiết', trong(d.dc)),
                kvx('Trung tâm Đăng ký mặc định', trong(d.trungTam)), kvx('Nhu cầu sử dụng tài khoản', d.nhuCau.length ? d.nhuCau.join(', ') : trong(''))], B_CN[1]),
            duoi: btn('Quay lại', 't') + btn('Lưu cập nhật', 'f') });
        },
        bam: [['.sua', '?Sửa', function (el) { MB.di(el.dataset.di, -1); }, '«Sửa» ở đầu khối', 'bước tương ứng'],
          ['.bb .btn', 'Quay lại', function () { MB.di(B_CN[1], -1); }, '«Quay lại»', 'về bước 2'],
          ['.bb .btn', 'Lưu cập nhật', function () {
            var loai = MB.tt.loaiKH === 'tc' ? 'tc' : 'cn', d = nhapCN(MB.tt);
            MB.tt['tk_' + loai] = gop(MB.tt['tk_' + loai], d);
            MB.tt.nhapCN = null; B_CN.forEach(function (k) { MB.xoaGt(k); });
            MB.di('II.02-03', -1); MB.bao('Cập nhật dữ liệu thành công.');
          }, '«Lưu cập nhật»', 'lưu, quay về Thông tin tài khoản']] },

      { ma: 'II.02-08', ten: 'Tài khoản trực thuộc', uc: 'UC304', cha: 'II.02-02',
        ghi: ['Theo SRS Quản lý tài khoản trực thuộc MH01. Chỉ tài khoản chính của tổ chức dùng được.',
          'Dải chọn nhanh theo Trạng thái (Tất cả, Đang hoạt động, Bị khóa, Bị đóng, Nháp). Ô tìm lọc ngay theo họ và tên. Nút bộ lọc mở đủ tiêu chí của Website: Họ và tên, Email, Số điện thoại, Số giấy tờ, Đơn vị, Từ ngày, Đến ngày (theo ngày tạo), Trạng thái.',
          'Sắp xếp (trong bảng Bộ lọc, UC304): Ngày tạo mới nhất (mặc định), Ngày tạo cũ nhất, Họ và tên từ A đến Z, Họ và tên từ Z đến A; thay cho hai cột sắp xếp được Họ và tên, Ngày tạo của bảng trên Website. «Xóa bộ lọc» đưa về mặc định.',
          'Từ ngày lớn hơn Đến ngày: [MSG-ERR-VAL-007] dưới ô Đến ngày. Không có kết quả: [MSG-INF-SYS-001].',
          'Mỗi thẻ: họ và tên, email, đơn vị, nguồn xác thực, ngày tạo (mới nhất ở trên), nhãn trạng thái. Bấm thẻ mở chi tiết II.02-09; các thao tác Cập nhật, Khóa, Mở khóa, Đóng, Xóa bản nháp đặt ở màn chi tiết thay cho cột Thao tác của Website.',
          'Nút ba chấm: Kết xuất Excel theo kết quả lọc hiện tại (cột STT, Họ và tên, Số giấy tờ, Email, Số điện thoại, Đơn vị, Nguồn xác thực, Trạng thái, Ngày tạo); không có dữ liệu thì nút bị khóa.',
          '«Thêm tài khoản trực thuộc» mở form tuần tự 4 bước (II.02-10 đến II.02-13).'],
        ve: function (tt) {
          var l = boLocTK(tt), ds = locDS(tt), on = Math.max(0, TT_TK.indexOf(l.tt || 'Tất cả')), n = soLoc(l);
          return khung({ nav: nav({ tieuDe: 'Tài khoản trực thuộc', lui: '', phai: nutLoc() + nutThem() }),
            dau: tim('Tìm theo họ và tên') + chipsCuon(TT_TK, on),
            body: '<div class="gf" style="padding:10px 2px 8px">' + ds.length + ' tài khoản' + (n ? ' · Đang áp dụng ' + n + ' điều kiện lọc' : '') + '</div>' +
              (ds.length ? ds.map(function (x) {
                return hs({ ma: esc(x.ten || 'Chưa có họ và tên'), loai: esc(x.email || 'Chưa có email'), ben: esc(x.donVi || 'Chưa có đơn vị') + ' · ' + x.nguon, tg: 'Ngày tạo ' + x.tao, tt: x.tt });
              }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-users-slash')),
            duoi: btn('Thêm tài khoản trực thuộc', 'f', 'fa-user-plus') });
        },
        bam: [
          ['.card.vien', '?', function (el, i) { MB.tt.tkChon = locDS(MB.tt)[i].id; MB.di('II.02-09'); }, 'Một thẻ tài khoản', 'II.02-09 Chi tiết tài khoản trực thuộc'],
          ['.bb .btn', 'Thêm tài khoản trực thuộc', function () { batDauTK(null); }, '«Thêm tài khoản trực thuộc»', 'II.02-10 bước 1 của form thêm mới'],
          ['.nv-r .ni', null, function (el, i) {
            if (i === 1) {
              var co = locDS(MB.tt).length;
              MB.hanhDong('Danh sách tài khoản trực thuộc', [[co ? 'Kết xuất Excel' : 'Kết xuất Excel (không có dữ liệu)', 'fa-file-excel', function () {
                if (co) MB.bao('Kết xuất thành công. Tệp Danh_sach_tai_khoan_truc_thuoc_20261222.xlsx đã được lưu vào thư mục Tải về.');
              }]]);
              return;
            }
            var l = boLocTK(MB.tt);
            MB.bang({ tieuDe: 'Bộ lọc', top: '96px',
              noiDung: cuon(truong('Họ và tên', esc(l.ten || ''), { ph: 'Nhập họ và tên' }) + truong('Email', esc(l.email || ''), { ph: 'Nhập email' }) +
                truong('Số điện thoại', esc(l.sdt || ''), { ph: 'Nhập số điện thoại', so: 1 }) + truong('Số giấy tờ', esc(l.soGT || ''), { ph: 'Nhập số giấy tờ' }) +
                truong('Đơn vị', esc(l.donVi || ''), { ph: 'Nhập tên đơn vị' }) + truong('Từ ngày', l.tuNgay || '', { ngay: 1 }) + truong('Đến ngày', l.denNgay || '', { ngay: 1 }) +
                truong('Trạng thái', l.tt || 'Tất cả', { ds: TT_TK }) + truong('Sắp xếp', l.sx || SX_TK[0], { ds: SX_TK })),
              duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
              bam: [['.btn', 'Xóa bộ lọc', function () { MB.tt.locTK = {}; MB.dong(); MB.ve(); }],
                ['.btn', 'Tìm kiếm', function () {
                  var lop = MB.$('.lop'), tu = MB.giaTri('Từ ngày'), den = MB.giaTri('Đến ngày');
                  if (tu && den && soNgay(tu) > soNgay(den)) return baoLoi(lop, 'Đến ngày', 'Từ ngày không được lớn hơn Đến ngày');
                  MB.tt.locTK = { ten: MB.giaTri('Họ và tên'), email: MB.giaTri('Email'), sdt: MB.giaTri('Số điện thoại'), soGT: MB.giaTri('Số giấy tờ'), donVi: MB.giaTri('Đơn vị'),
                    tuNgay: tu, denNgay: den, tt: MB.giaTri('Trạng thái'), sx: MB.giaTri('Sắp xếp') };
                  MB.dong(); MB.ve();
                }]] });
          }, 'Nút bộ lọc, nút ba chấm', 'bảng Bộ lọc; Kết xuất Excel']
        ],
        sau: function (scr) {
          scr.querySelector('.chips').addEventListener('mb-doi', function (e) { MB.tt.locTK = gop(boLocTK(MB.tt), { tt: TT_TK[e.detail] }); MB.ve(); });
        } },

      { ma: 'II.02-09', ten: 'Chi tiết tài khoản trực thuộc', uc: 'UC302, UC303, UC304', cha: 'II.02-08',
        ghi: ['Theo SRS MH03 Xem chi tiết tài khoản phụ. Thẻ đầu trang ghi trạng thái, họ và tên, email; tài khoản Bị khóa hoặc Bị đóng hiện lý do.',
          'Cây phân quyền chỉ đọc: chức năng được phân có dấu tích.',
          'Nút theo trạng thái: Đang hoạt động có «Khóa tài khoản», «Cập nhật» và «Đóng tài khoản» (trong nút ba chấm); Bị khóa có «Mở khóa», «Cập nhật», «Đóng tài khoản»; Nháp có «Xóa bản nháp», «Cập nhật»; Bị đóng chỉ xem.',
          'Khóa, Mở khóa, Đóng, Xóa bản nháp mở màn xác nhận II.02-15. «Cập nhật» mở form tuần tự từ bước 1 (II.02-10) với dữ liệu của tài khoản.'],
        ve: function (tt) {
          var x = layTK(tt), q = x.quyen || [], ic = { 'Đang hoạt động': 'fa-circle-check', 'Bị khóa': 'fa-lock', 'Bị đóng': 'fa-user-xmark', 'Nháp': 'fa-file-pen' }[x.tt];
          var duoi = x.tt === 'Đang hoạt động' ? btn('Khóa tài khoản', 'r', 'fa-lock') + btn('Cập nhật', 'f') :
            x.tt === 'Bị khóa' ? btn('Mở khóa', 't', 'fa-lock-open') + btn('Cập nhật', 'f') :
            x.tt === 'Nháp' ? btn('Xóa bản nháp', 'r', 'fa-trash') + btn('Cập nhật', 'f') : '';
          return khung({ nav: nav({ tieuDe: 'Chi tiết tài khoản', lui: '', phai: x.tt === 'Đang hoạt động' || x.tt === 'Bị khóa' ? nutThem() : '' }),
            body: theTT({ tt: x.tt, ma: esc(x.ten || 'Chưa có họ và tên'), phu: esc(x.email || 'Chưa có email'), ic: ic }) +
              (x.lyDo && (x.tt === 'Bị khóa' || x.tt === 'Bị đóng') ? '<div class="note"><i class="fa-solid fa-circle-info"></i><span>' + (x.tt === 'Bị khóa' ? 'Lý do khóa: ' : 'Lý do đóng: ') + esc(x.lyDo) + '</span></div>' : '') +
              nhom('Thông tin tài khoản', [kvx('Họ và tên', trong(x.ten)), kvx('Nguồn xác thực', x.nguon), kvx('Email (Tên đăng nhập)', trong(x.email)), kvx('Loại giấy tờ', trong(x.loaiGT)),
                kvx('Số giấy tờ', trong(x.soGT)), kvx('Số điện thoại', trong(x.sdt)), kvx('Đơn vị', trong(x.donVi)), kvx('Ngày sinh', trong(x.ngaySinh)), kvx('Ngày tạo', x.tao)]) +
              nhom('Địa chỉ', [kvx('Quốc gia', trong(x.quocGia)), kvx('Tỉnh/Thành phố', trong(x.tinh)), kvx('Phường/Xã', trong(x.xa)), kvx('Địa chỉ chi tiết', trong(x.dc))]) +
              nhom('Phân quyền chức năng', QUYEN.map(function (t, i) {
                var co = q.indexOf(i) >= 0;
                return dong({ chu: t, chev: false, gt: '<i class="fa-' + (co ? 'solid fa-square-check' : 'regular fa-square') + '" style="color:' + (co ? 'var(--tint)' : 'var(--l3)') + ';font-size:18px"></i>' });
              }), q.length + ' trên ' + QUYEN.length + ' chức năng được phân quyền'),
            duoi: duoi });
        },
        bam: [
          ['.bb .btn', '?Cập nhật', function () { batDauTK(layTK(MB.tt).id); }, '«Cập nhật»', 'II.02-10 bước 1 của form cập nhật'],
          ['.bb .btn', '?Khóa tài khoản', function () { MB.tt.tkHD = 'khoa'; MB.di('II.02-15'); }, '«Khóa tài khoản»', 'II.02-15 Xác nhận Khóa tài khoản'],
          ['.bb .btn', '?Mở khóa', function () { MB.tt.tkHD = 'mo'; MB.di('II.02-15'); }, '«Mở khóa»', 'II.02-15 Xác nhận Mở khóa tài khoản'],
          ['.bb .btn', '?Xóa bản nháp', function () { MB.tt.tkHD = 'xoa'; MB.di('II.02-15'); }, '«Xóa bản nháp»', 'II.02-15 Xác nhận Xóa bản nháp'],
          ['.nv-r .ni', '?', function () {
            MB.hanhDong(layTK(MB.tt).ten, [['Đóng tài khoản', 'fa-user-xmark', function () { MB.tt.tkHD = 'dong'; MB.di('II.02-15'); }, 'do']]);
          }, 'Nút ba chấm', 'Đóng tài khoản (II.02-15)']
        ] },

      { ma: 'II.02-10', ten: 'Thêm mới, cập nhật tài khoản trực thuộc: bước Tài khoản', uc: 'UC301, UC302', cha: 'II.02-08',
        ghi: ['Theo SRS MH02. Form đi tuần tự 4 bước: Tài khoản (II.02-10), Nhân viên (II.02-11), Phân quyền (II.02-12), Xem lại (II.02-13). Đáy màn có «Quay lại» và «Tiếp tục»; «Tiếp tục» kiểm các ô của bước rồi mới sang bước sau. Tiêu đề trên Website: «Thêm mới tài khoản trực thuộc» hoặc «Cập nhật thông tin tài khoản trực thuộc»; trên mobile rút gọn để vừa thanh tiêu đề.',
          'Bước 1: Họ và tên bắt buộc, tự chuyển chữ in hoa. Nguồn xác thực bắt buộc, mặc định Nội bộ; khi cập nhật chỉ cho thêm nguồn, không cho bỏ nguồn đang có. Email (Tên đăng nhập) bắt buộc khi nguồn có Nội bộ (dấu * đổi theo nguồn), chỉ đọc khi cập nhật tài khoản đang có nguồn Nội bộ. Họ và tên chỉ đọc khi tài khoản có nguồn VNeID và nhân viên đã đăng nhập bằng VNeID.',
          '«Tiếp tục»: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 email sai định dạng [MSG-ERR-VAL-002]; TH3 Email trùng với tài khoản trực thuộc khác đang hoạt động hoặc bị khóa [MSG-ERR-VAL-009] (thử với an.nv@fptbank.com.vn). «Quay lại» ở bước 1: về màn trước, không lưu.',
          '«Lưu nháp» có ở mọi bước khi thêm mới hoặc bản ghi đang Nháp: cần ít nhất một trong Họ và tên, Số giấy tờ, Email, nếu không báo [MSG-ERR-UC004-001]; không kiểm tra trùng, không sinh mật khẩu, không gửi email.'],
        ve: function (tt) {
          var s = trangThaiSua(tt), d = nhapTK(tt);
          return khung({ nav: nav({ tieuDe: tieuDeTK(s), lui: '' }),
            body: buocTK(0) + muc('Thông tin đăng nhập', 'fa-user-shield') +
              o('Họ và tên', d.ten, { bb: 1, ph: 'Nhập họ và tên', goiY: s.khoaDD ? 'Thông tin đã được xác thực qua VNeID nên không chỉnh sửa được.' : '' }, s.khoaDD) +
              o('Nguồn xác thực', d.nguon, { bb: 1, ds: s.dsNguon, goiY: s.sua && s.x.tt !== 'Nháp' ? 'Chỉ được thêm nguồn xác thực, không bỏ nguồn đang có.' : '' }, s.dsNguon.length === 1) +
              o('Email (Tên đăng nhập)', d.email, { bb: 1, ph: 'Nhập email của nhân viên', goiY: s.khoaEm ? 'Email đang là tên đăng nhập nên không chỉnh sửa được.' : '' }, s.khoaEm),
            duoi: duoiTK(s, 'Tiếp tục') });
        },
        bam: bamBuocTK(0),
        sau: function (scr) {
          var fn = timFl(scr, 'Nguồn xác thực'), fe = timFl(scr, 'Email (Tên đăng nhập)'), fh = timFl(scr, 'Họ và tên');
          function capNhatBB(v) {
            var sao = fe.querySelector('.fl-n .sao-bb'), can = /Nội bộ/.test(v);
            if (can && !sao) fe.querySelector('.fl-n').insertAdjacentHTML('beforeend', '<span class="sao-bb">*</span>');
            if (!can && sao) { sao.remove(); var ip = fe.querySelector('.ip'); ip.classList.remove('err'); var er = fe.querySelector('.er'); if (er) er.remove(); }
          }
          capNhatBB(MB.giaTri('Nguồn xác thực'));
          fn.querySelector('.ip').addEventListener('mb-doi', function (e) { capNhatBB(e.detail); });
          var ih = fh.querySelector('input'); if (ih) ih.addEventListener('change', function () { ih.value = ih.value.trim().replace(/\s+/g, ' ').toUpperCase(); });
        } },

      { ma: 'II.02-11', ten: 'Thêm mới, cập nhật tài khoản trực thuộc: bước Nhân viên', uc: 'UC301, UC302', cha: 'II.02-08',
        ghi: ['Bước 2: khối Giấy tờ và liên hệ, khối Địa chỉ của nhân viên.',
          'Loại giấy tờ bắt buộc, mặc định Căn cước công dân. Số giấy tờ bắt buộc. Quốc gia bắt buộc, mặc định Việt Nam. Loại giấy tờ, Số giấy tờ, Ngày sinh, Quốc gia chỉ đọc khi tài khoản có nguồn VNeID và nhân viên đã đăng nhập bằng VNeID. Chọn Tỉnh/Thành phố thì danh sách Phường/Xã nạp lại theo tỉnh; quốc gia khác Việt Nam thì hai ô này nhập tự do.',
          '«Tiếp tục»: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 số điện thoại sai định dạng, ngày sinh không nhỏ hơn ngày hiện tại; TH3 Số giấy tờ trùng với tài khoản trực thuộc khác đang hoạt động hoặc bị khóa [MSG-ERR-VAL-009]. «Quay lại»: về bước 1, giữ giá trị đã nhập.',
          'Cần BA xác nhận: SRS ghi TH2 dùng [MSG-ERR-VAL-002] cho mọi lỗi định dạng; bản dựng báo câu riêng cho số điện thoại theo [MSG-ERR-VAL-003].'],
        ve: function (tt) {
          var s = trangThaiSua(tt), d = nhapTK(tt);
          return khung({ nav: nav({ tieuDe: tieuDeTK(s), lui: '' }),
            body: buocTK(1) + muc('Giấy tờ và liên hệ', 'fa-id-card') +
              o('Loại giấy tờ', d.loaiGT, { bb: 1, ds: LOAI_GT, nguon: 'Danh mục Loại giấy tờ pháp lý' }, s.khoaDD) +
              o('Số giấy tờ', d.soGT, { bb: 1, ph: 'Nhập số giấy tờ', so: 1 }, s.khoaDD) +
              o('Số điện thoại', d.sdt, { ph: 'Nhập số điện thoại', so: 1 }) +
              o('Đơn vị', d.donVi, { ph: 'Phòng, ban của nhân viên' }) +
              o('Ngày sinh', d.ngaySinh, { ngay: 1 }, s.khoaDD) +
              muc('Địa chỉ', 'fa-location-dot') +
              o('Quốc gia', d.quocGia, { bb: 1, ds: QUOC_GIA, nguon: 'Danh mục Quốc gia' }, s.khoaDD) +
              oDiaBan({ qg: d.quocGia, tinh: esc(d.tinh || ''), xa: esc(d.xa || ''), dm: XA }) +
              o('Địa chỉ chi tiết', d.dc, { ph: 'Số nhà, tên đường, phố' }),
            duoi: duoiTK(s, 'Tiếp tục') });
        },
        bam: bamBuocTK(1),
        sau: function (scr) { MB.noiDiaBan(scr, 'Quốc gia', XA); } },

      { ma: 'II.02-12', ten: 'Thêm mới, cập nhật tài khoản trực thuộc: bước Phân quyền', uc: 'UC301, UC302', cha: 'II.02-08',
        ghi: ['Bước 3: cây phân quyền chức năng, bắt buộc chọn ít nhất một chức năng. Có «Chọn tất cả», «Bỏ chọn tất cả». Quyền nằm trong phạm vi quyền của tài khoản chính.',
          '«Tiếp tục» khi chưa chọn chức năng nào: [MSG-ERR-VAL-001] dưới cây. Hợp lệ thì sang Xem lại (II.02-13). «Quay lại»: về bước 2, giữ lựa chọn.'],
        ve: function (tt) {
          var s = trangThaiSua(tt), d = nhapTK(tt);
          return khung({ nav: nav({ tieuDe: tieuDeTK(s), lui: '' }),
            body: buocTK(2) + muc('Phân quyền chức năng<span class="sao-bb">*</span>', 'fa-list-check') +
              '<div class="dn-r" style="margin:0 0 8px"><span class="lk">Chọn tất cả</span><span class="lk">Bỏ chọn tất cả</span></div>' +
              '<div class="cay-q">' + QUYEN.map(function (t, i) { return '<div style="padding:6px 0">' + oTich(t, d.quyen.indexOf(i) >= 0) + '</div>'; }).join('') + '</div>',
            duoi: duoiTK(s, 'Tiếp tục') });
        },
        bam: [['.lk', 'Chọn tất cả', function () { datQuyen(true); }, '«Chọn tất cả»', 'tích mọi chức năng'],
          ['.lk', 'Bỏ chọn tất cả', function () { datQuyen(false); }, '«Bỏ chọn tất cả»', 'bỏ tích mọi chức năng']].concat(bamBuocTK(2)),
        sau: function (scr) { scr.querySelectorAll('.cay-q .ck').forEach(function (c) { c.addEventListener('click', function () { var er = scr.querySelector('.cay-q + .er'); if (er) er.remove(); }); }); } },

      { ma: 'II.02-13', ten: 'Thêm mới, cập nhật tài khoản trực thuộc: bước Xem lại', uc: 'UC301, UC302', cha: 'II.02-08',
        ghi: ['Bước cuối: tóm tắt thông tin tài khoản trực thuộc sẽ lưu. Nút «Sửa» ở đầu mỗi khối mở đúng bước đó; «Tiếp tục» ở bước đó đi tiếp theo thứ tự.',
          '«Lưu» khi thêm mới: trạng thái Đang hoạt động; nguồn có Nội bộ thì sinh mật khẩu và gửi email Mẫu 5, chỉ VNeID thì gửi Mẫu 4; sang màn kết quả II.02-14. «Lưu» khi cập nhật: báo [MSG-SUC-SYS-002], về chi tiết II.02-09 (bản ghi Nháp thì chuyển Đang hoạt động và sang II.02-14).',
          'Cần BA xác nhận: nguồn chỉ VNeID mà không có Email thì hệ thống gửi thông báo Mẫu 4 qua kênh nào.'],
        ve: function (tt) {
          var s = trangThaiSua(tt), d = nhapTK(tt), noiBo = /Nội bộ/.test(d.nguon);
          var ten = d.quyen.map(function (i) { return QUYEN[i]; });
          return khung({ nav: nav({ tieuDe: tieuDeTK(s), lui: '' }),
            body: buocTK(3) +
              nhomXem('Thông tin đăng nhập', [kvx('Họ và tên', trong(d.ten)), kvx('Nguồn xác thực', esc(d.nguon)), kvx('Email (Tên đăng nhập)', trong(d.email))], B_TK[0]) +
              nhomXem('Giấy tờ và liên hệ', [kvx('Loại giấy tờ', trong(d.loaiGT)), kvx('Số giấy tờ', trong(d.soGT)), kvx('Số điện thoại', trong(d.sdt)), kvx('Đơn vị', trong(d.donVi)),
                kvx('Ngày sinh', trong(d.ngaySinh))], B_TK[1]) +
              nhomXem('Địa chỉ', [kvx('Quốc gia', trong(d.quocGia)), kvx('Tỉnh/Thành phố', trong(d.tinh)), kvx('Phường/Xã', trong(d.xa)), kvx('Địa chỉ chi tiết', trong(d.dc))], B_TK[1]) +
              nhomXem('Phân quyền chức năng (' + ten.length + '/' + QUYEN.length + ')', ten.length ? ten.map(function (t) {
                return dong({ chu: t, chev: false, gt: '<i class="fa-solid fa-square-check" style="color:var(--tint);font-size:18px"></i>' });
              }) : [dong({ chu: trong(''), chev: false })], B_TK[2]) +
              (!s.sua || s.x.tt === 'Nháp' ? '<div class="gf">' + (noiBo ? 'Sau khi lưu, hệ thống sinh mật khẩu đăng nhập và gửi đến email của nhân viên.' : 'Sau khi lưu, hệ thống gửi email hướng dẫn đăng nhập bằng VNeID đến nhân viên.') + '</div>' : ''),
            duoi: duoiTK(s, 'Lưu') });
        },
        bam: [['.sua', '?Sửa', function (el) { MB.di(el.dataset.di, -1); }, '«Sửa» ở đầu khối', 'bước tương ứng']].concat(bamBuocTK(3)) },

      { ma: 'II.02-14', ten: 'Kết quả tạo tài khoản trực thuộc', uc: 'UC301', cha: 'II.02-08',
        ghi: ['Sau khi «Lưu» thêm mới hợp lệ. Tài khoản ở trạng thái Đang hoạt động.',
          'Nguồn có Nội bộ: hệ thống sinh mật khẩu ngẫu nhiên, gửi email Mẫu 5 cho nhân viên. Nguồn chỉ VNeID: gửi email Mẫu 4 hướng dẫn đăng nhập bằng VNeID.',
          'Website báo bằng thông báo nhỏ; trên mobile dùng màn kết quả để người dùng chọn thêm tài khoản khác hoặc về danh sách.'],
        ve: function (tt) {
          var k = tt.tkKQ || { ten: 'NGUYỄN THỊ HÀ', email: 'ha.nt@fptbank.com.vn', nguon: 'Nội bộ' }, noiBo = /Nội bộ/.test(k.nguon);
          return khung({ nav: nav({ tieuDe: 'Kết quả' }),
            body: '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t">Tạo tài khoản thành công</div>' +
              '<div class="c-p">' + (k.email ? (noiBo ? 'Hệ thống đã gửi mật khẩu đăng nhập đến email của nhân viên.' : 'Hệ thống đã gửi email hướng dẫn đăng nhập bằng VNeID đến nhân viên.') : 'Nhân viên đăng nhập bằng tài khoản VNeID của mình.') + '</div>' +
              nhom('', [kvx('Họ và tên', esc(k.ten)), kvx('Email (Tên đăng nhập)', trong(k.email)), kvx('Nguồn xác thực', k.nguon), kvx('Trạng thái', tag('Đang hoạt động'))]),
            duoi: btn('Thêm tài khoản khác', 't') + btn('Về danh sách', 'f') });
        },
        bam: [['.btn', 'Thêm tài khoản khác', function () { batDauTK(null); }, '«Thêm tài khoản khác»', 'II.02-10 form trống'],
          ['.btn', 'Về danh sách', 'II.02-08', '«Về danh sách»']] },

      { ma: 'II.02-15', ten: 'Xác nhận khóa, mở khóa, đóng tài khoản, xóa bản nháp', uc: 'UC302, UC303', cha: 'II.02-09',
        ghi: ['Theo SRS MH04, bảng xác nhận trượt lên trên màn chi tiết. Tiêu đề theo thao tác: «Xác nhận Khóa tài khoản», «Xác nhận Mở khóa tài khoản», «Xác nhận Đóng tài khoản», «Xác nhận Xóa bản nháp». Hai nút «Hủy bỏ» và «Đồng ý».',
          'Hiện tóm tắt Họ và tên, Email, Số giấy tờ. Khi Đóng mà tài khoản còn hồ sơ nháp thì hiện cảnh báo chuyển hồ sơ nháp về tài khoản chính.',
          'Lý do tối đa 500 ký tự: bắt buộc khi Khóa, Đóng; không bắt buộc khi Mở khóa; ẩn khi Xóa bản nháp.',
          'Khóa: thu hồi ngay mọi phiên đăng nhập của tài khoản, trạng thái Bị khóa. Mở khóa: Đang hoạt động. Đóng: Bị đóng, hồ sơ nháp chuyển về tài khoản chính. Xóa bản nháp: xóa bản ghi, về danh sách.',
          'Trạng thái đã bị thay đổi trước đó: [MSG-ERR-DK-005].'],
        ve: function (tt) {
          var x = layTK(tt), hd = tt.tkHD || 'khoa';
          var c = { khoa: ['Xác nhận Khóa tài khoản', 'bb', 'Đồng ý'], mo: ['Xác nhận Mở khóa tài khoản', '', 'Đồng ý'], dong: ['Xác nhận Đóng tài khoản', 'bb', 'Đồng ý'], xoa: ['Xác nhận Xóa bản nháp', 'an', 'Đồng ý'] }[hd];
          var noiDung = cuon(nhom('', [kvx('Họ và tên', trong(x.ten)), kvx('Email', trong(x.email)), kvx('Số giấy tờ', trong(x.soGT))]) +
            (hd === 'dong' && x.nhap ? '<div class="note" style="margin-top:10px"><i class="fa-solid fa-triangle-exclamation"></i><span>Tài khoản con đang có ' + (x.nhap < 10 ? '0' : '') + x.nhap + ' hồ sơ nháp chưa gửi. Toàn bộ hồ sơ nháp này sẽ được tự động chuyển quyền quản lý về Tài khoản chính của Tổ chức sau khi đóng tài khoản.</span></div>' : '') +
            (hd === 'xoa' ? '<div class="c-p" style="text-align:left;margin-top:12px">Bản nháp tài khoản sẽ bị xóa khỏi danh sách và không thể khôi phục.</div>' :
              '<div style="height:12px"></div>' + truong('Lý do', '', { bb: c[1] === 'bb', cao: 1, ph: 'Nhập lý do (tối đa 500 ký tự)' })));
          return phuLen(MB.veMan('II.02-09', tt), sheet({ tieuDe: c[0], noiDung: noiDung, duoi: btn('Hủy bỏ', 't') + btn(c[2], hd === 'xoa' || hd === 'dong' ? 'r' : 'f'), top: 300 }));
        },
        bam: [['.sheet .btn', 'Hủy bỏ', 'lui', '«Hủy bỏ»'], ['.sh-l', '?', 'lui', '«Hủy bỏ» ở đầu bảng'], ['.sh-h .fa-xmark', '?', 'lui', 'Nút đóng ở đầu bảng'],
          ['.sheet .btn', 'Đồng ý', function () {
            var hd = MB.tt.tkHD || 'khoa', x = layTK(MB.tt), sheetEl = MB.$('.sheet');
            if (!MB.kiem(sheetEl)) return;
            var lyDo = MB.giaTri('Lý do');
            if (lyDo.length > 500) return baoLoi(sheetEl, 'Lý do', 'Lý do không được vượt quá 500 ký tự.');
            var can = { khoa: 'Đang hoạt động', mo: 'Bị khóa', dong: '', xoa: 'Nháp' }[hd];
            if ((can && x.tt !== can) || (hd === 'dong' && x.tt !== 'Đang hoạt động' && x.tt !== 'Bị khóa')) {
              MB.hoi('Không thể thực hiện', 'Hồ sơ đã được thay đổi trạng thái xử lý, không thể thực hiện thao tác lúc này. Vui lòng tải lại trang.', [['Đóng', 'dam']]); return;
            }
            if (hd === 'xoa') { MB.tt.tkXoa = MB.tt.tkXoa || {}; MB.tt.tkXoa[x.id] = 1; MB.di('II.02-08', -1); MB.bao('Xóa bản nháp tài khoản thành công.'); return; }
            var moi = { khoa: 'Bị khóa', mo: 'Đang hoạt động', dong: 'Bị đóng' }[hd];
            suaTK(x.id, { tt: moi, lyDo: lyDo, nhap: hd === 'dong' ? 0 : x.nhap });
            MB.xoaGt(); MB.lui();
            MB.bao({ khoa: 'Khóa tài khoản thành công. Mọi phiên đăng nhập của tài khoản đã bị thu hồi.', mo: 'Mở khóa tài khoản thành công.',
              dong: 'Đóng tài khoản thành công. Hồ sơ nháp của tài khoản đã được chuyển về tài khoản chính của tổ chức.' }[hd]);
          }, '«Đồng ý»', 'cập nhật trạng thái, quay lại chi tiết']] },

      { ma: 'II.02-16', ten: 'Ngôn ngữ', cha: 'II.02-01',
        ghi: ['Theo SRS Chuyển đổi ngôn ngữ: hai lựa chọn Tiếng Việt và English, mặc định Tiếng Việt.',
          'Chuyển nội dung cố định của giao diện, thông điệp, giá trị danh mục và nội dung cấu hình có bản tiếng Anh. Không chuyển dữ liệu người dùng nhập, văn bản kết quả, tệp đính kèm, email; định dạng ngày và số giữ nguyên.',
          'Cần BA xác nhận: Website ghi nhớ ngôn ngữ theo phiên trình duyệt; ứng dụng đề xuất ghi nhớ trên thiết bị cho các lần mở sau.'],
        ve: function (tt) {
          var en = tt.ngonNgu === 'en';
          return khung({ nav: nav({ tieuDe: 'Ngôn ngữ', lui: 'Cá nhân' }),
            body: nhom('Ngôn ngữ hiển thị', [chon('Tiếng Việt', '', !en), chon('English', '', en)],
              'Áp dụng cho chữ trên giao diện, thông báo và giá trị danh mục. Dữ liệu do người dùng nhập, văn bản kết quả và tệp đính kèm giữ nguyên ngôn ngữ gốc.') });
        },
        sau: function (scr) {
          scr.querySelectorAll('.grp .row').forEach(function (r, i) {
            r.addEventListener('mb-doi', function () { MB.tt.ngonNgu = i === 1 ? 'en' : 'vi'; MB.bao(i === 1 ? 'Đã chuyển ngôn ngữ hiển thị sang English.' : 'Đã chuyển ngôn ngữ hiển thị sang Tiếng Việt.'); });
          });
        } },

      { ma: 'II.02-17', ten: 'Cài đặt thông báo', them: true, cha: 'II.02-01',
        ghi: ['Bổ sung cho mobile: người dùng chọn loại thông báo đẩy muốn nhận trên thiết bị. Ba loại khớp với màn Thông báo (II.03-03): Hồ sơ, Hỗ trợ, Hệ thống.',
          'Tắt một loại thì thiết bị không nhận thông báo đẩy của loại đó; thông báo vẫn lưu trong màn Thông báo của ứng dụng.',
          'Cần BA xác nhận: danh sách loại thông báo và việc cho phép tắt thông báo hệ thống.'],
        ve: function (tt) {
          var c = tt.caiTB || [1, 1, 1];
          return khung({ nav: nav({ tieuDe: 'Cài đặt thông báo', lui: 'Cá nhân' }),
            body: nhom('Nhận thông báo đẩy', [
              dong({ ic: 'fa-file-invoice', mau: '#1E3A8A', chu: 'Hồ sơ đăng ký', phu: 'Hồ sơ chờ thanh toán, hoàn thành, bị từ chối', gt: gat(c[0]), chev: false }),
              dong({ ic: 'fa-headset', mau: '#047857', chu: 'Yêu cầu hỗ trợ', phu: 'Cán bộ phản hồi, yêu cầu làm rõ thông tin', gt: gat(c[1]), chev: false }),
              dong({ ic: 'fa-bullhorn', mau: '#B45309', chu: 'Thông báo của hệ thống', phu: 'Bảo trì hệ thống, thay đổi quy định, biểu phí', gt: gat(c[2]), chev: false })],
              'Thông báo đã tắt vẫn được lưu trong mục Thông báo của ứng dụng.') });
        },
        sau: function (scr) {
          scr.querySelectorAll('.gat').forEach(function (g, i) {
            g.addEventListener('mb-doi', function (e) { var c = (MB.tt.caiTB || [1, 1, 1]).slice(); c[i] = e.detail ? 1 : 0; MB.tt.caiTB = c; });
          });
        } }
    ]
  });

  /* ---------- Form tuần tự: Cập nhật thông tin tài khoản ---------- */
  function nhapCN(tt) {
    var tk = taiKhoan(tt);
    return gop({ email: tk.email, sdt: tk.sdt, tinh: tk.tinh, xa: tk.xa, dc: tk.dc, trungTam: tk.trungTam, nhuCau: tk.nhuCau.slice() }, tt.nhapCN);
  }
  function batDauCN() { MB.tt.nhapCN = null; B_CN.forEach(function (k) { MB.xoaGt(k); }); MB.di(B_CN[0]); }
  function tenCN() { var tc = MB.tt.loaiKH === 'tc'; return { em: tc ? 'Email tổ chức (Tên đăng nhập)' : 'Email (Tên đăng nhập)', sdt: tc ? 'Số điện thoại tổ chức' : 'Số điện thoại' }; }
  function thuCN(i) {
    var g = MB.giaTri, n = tenCN(), d;
    if (i === 0) d = { email: g(n.em), sdt: g(n.sdt) };
    else d = { tinh: g('Tỉnh/Thành phố'), xa: g('Phường/Xã'), dc: g('Địa chỉ chi tiết'), trungTam: g('Trung tâm Đăng ký mặc định'),
      nhuCau: MB.$$('.body .ck').filter(function (c) { return c.querySelector('.fa-square-check'); }).map(function (c) { return c.textContent.trim(); }) };
    MB.tt.nhapCN = gop(nhapCN(MB.tt), d);
  }
  function kiemCN(i) {
    if (!MB.kiem()) return false;
    if (i !== 0) return true;
    var scr = MB.scr(), n = tenCN(), tk = taiKhoan(MB.tt), em = MB.giaTri(n.em), sdt = MB.giaTri(n.sdt);
    if (em && !laEmail(em)) { baoLoi(scr, n.em, 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)'); return false; }
    if (em.toLowerCase() !== String(tk.email).toLowerCase() && [CN.email, TC.email].indexOf(em.toLowerCase()) >= 0) { baoLoi(scr, n.em, "Dữ liệu Email '" + esc(em) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return false; }
    if (sdt && !laSdt(sdt)) { baoLoi(scr, n.sdt, 'Số điện thoại không hợp lệ (độ dài 8-15 ký tự, bắt đầu bằng 0 hoặc +)'); return false; }
    return true;
  }
  /* Khối tóm tắt ở bước Xem lại, có nút «Sửa» mở đúng bước */
  function nhomXem(tieu, ds, di) { return '<div class="gh">' + tieu + '<span class="sua" data-di="' + di + '" style="color:var(--tint)">Sửa</span></div><div class="grp">' + ds.join('') + '</div>'; }

  /* ---------- Form tuần tự: Thêm mới, cập nhật tài khoản trực thuộc ---------- */
  function trangThaiSua(tt) {
    var x = tt.tkSua ? layTK(gop(tt, { tkChon: tt.tkSua })) : null, sua = !!x;
    return { x: x, sua: sua, khoaDD: !!(sua && /VNeID/.test(x.nguon) && x.daVNeID), khoaEm: !!(sua && /Nội bộ/.test(x.nguon) && x.tt !== 'Nháp'),
      dsNguon: !sua || x.tt === 'Nháp' ? ['Nội bộ', 'VNeID', 'VNeID, Nội bộ'] : x.nguon === 'Nội bộ' ? ['Nội bộ', 'VNeID, Nội bộ'] : x.nguon === 'VNeID' ? ['VNeID', 'VNeID, Nội bộ'] : ['VNeID, Nội bộ'],
      luuNhap: !sua || x.tt === 'Nháp' };
  }
  /* Thanh 4 bước: thu hẹp ô mỗi bước để vừa màn hình */
  function buocTK(i) { return buoc(TEN_B_TK, i).replace(/<div class="st /g, '<div style="flex:0 0 74px" class="st '); }
  function tieuDeTK(s) { return s.sua ? 'Cập nhật tài khoản' : 'Thêm tài khoản trực thuộc'; }
  function nhapTK(tt) {
    var x = trangThaiSua(tt).x;
    var goc = x ? { ten: x.ten || '', nguon: x.nguon, email: x.email || '', loaiGT: x.loaiGT || 'Căn cước công dân', soGT: x.soGT || '', sdt: x.sdt || '', donVi: x.donVi || '', ngaySinh: x.ngaySinh || '',
        quocGia: x.quocGia || 'Việt Nam', tinh: x.tinh || '', xa: x.xa || '', dc: x.dc || '', quyen: (x.quyen || []).slice() }
      : { ten: '', nguon: 'Nội bộ', email: '', loaiGT: 'Căn cước công dân', soGT: '', sdt: '', donVi: '', ngaySinh: '', quocGia: 'Việt Nam', tinh: '', xa: '', dc: '', quyen: [] };
    return gop(goc, tt.nhapTK);
  }
  function batDauTK(id) { MB.tt.tkSua = id || null; MB.tt.nhapTK = null; B_TK.forEach(function (k) { MB.xoaGt(k); }); MB.di(B_TK[0]); }
  function duoiTK(s, chuTiep) { return btn('Quay lại', 't') + (s.luuNhap ? btn('Lưu nháp', 't') : '') + btn(chuTiep, 'f'); }
  /* Đọc giá trị các ô của một bước vào bản nháp đang nhập */
  function thuTK(i) {
    var g = MB.giaTri, d = {};
    if (i === 0) d = { ten: g('Họ và tên').replace(/\s+/g, ' ').toUpperCase(), nguon: g('Nguồn xác thực'), email: g('Email (Tên đăng nhập)') };
    if (i === 1) d = { loaiGT: g('Loại giấy tờ'), soGT: g('Số giấy tờ'), sdt: g('Số điện thoại'), donVi: g('Đơn vị'), ngaySinh: g('Ngày sinh'), quocGia: g('Quốc gia'),
      tinh: g('Tỉnh/Thành phố'), xa: g('Phường/Xã'), dc: g('Địa chỉ chi tiết') };
    if (i === 2) { var q = []; MB.$$('.cay-q .ck').forEach(function (c, j) { if (c.querySelector('.fa-square-check')) q.push(j); }); d = { quyen: q }; }
    MB.tt.nhapTK = gop(nhapTK(MB.tt), d);
  }
  function khacTK() {
    var cu = trangThaiSua(MB.tt).x;
    return dsTK(MB.tt).filter(function (x) { return (!cu || x.id !== cu.id) && (x.tt === 'Đang hoạt động' || x.tt === 'Bị khóa'); });
  }
  function kiemTK(i) {
    var scr = MB.scr();
    if (i === 2) {
      var co = MB.$$('.cay-q .fa-square-check').length;
      if (!co && !MB.$('.cay-q + .er')) MB.$('.cay-q').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Đây là trường bắt buộc</div>');
      return co > 0;
    }
    if (i === 3) return true;
    if (!MB.kiem()) return false;
    if (i === 0) {
      var em = MB.giaTri('Email (Tên đăng nhập)');
      if (em && !laEmail(em)) { baoLoi(scr, 'Email (Tên đăng nhập)', 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)'); return false; }
      if (em && khacTK().some(function (x) { return x.email && x.email.toLowerCase() === em.toLowerCase(); })) { baoLoi(scr, 'Email (Tên đăng nhập)', "Dữ liệu Email '" + esc(em) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return false; }
    }
    if (i === 1) {
      var sdt = MB.giaTri('Số điện thoại'), ns = MB.giaTri('Ngày sinh'), soGT = MB.giaTri('Số giấy tờ');
      if (sdt && !laSdt(sdt)) { baoLoi(scr, 'Số điện thoại', 'Số điện thoại không hợp lệ (độ dài 8-15 ký tự, bắt đầu bằng 0 hoặc +)'); return false; }
      if (ns && soNgay(ns) >= 20261222) { baoLoi(scr, 'Ngày sinh', 'Ngày sinh phải nhỏ hơn ngày hiện tại.'); return false; }
      if (khacTK().some(function (x) { return x.soGT && x.soGT === soGT; })) { baoLoi(scr, 'Số giấy tờ', "Dữ liệu Số giấy tờ '" + esc(soGT) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return false; }
    }
    return true;
  }
  /* Nút đáy của từng bước: Quay lại (giữ giá trị), Lưu nháp, Tiếp tục hoặc Lưu */
  function bamBuocTK(i) {
    var cuoi = i === B_TK.length - 1;
    return [
      ['.bb .btn', 'Quay lại', function () { if (i === 0) { MB.lui(); return; } if (i < 3) thuTK(i); MB.di(B_TK[i - 1], -1); }, '«Quay lại»', i ? 'về bước trước, giữ giá trị đã nhập' : 'về màn trước, không lưu'],
      ['.bb .btn', '?Lưu nháp', function () { if (i < 3) thuTK(i); luuTK(true); }, '«Lưu nháp»', 'lưu trạng thái Nháp'],
      ['.bb .btn', cuoi ? 'Lưu' : 'Tiếp tục', function () {
        if (!kiemTK(i)) return;
        if (cuoi) { luuTK(false); return; }
        thuTK(i); MB.di(B_TK[i + 1]);
      }, cuoi ? '«Lưu»' : '«Tiếp tục»', cuoi ? 'thêm mới sang II.02-14, cập nhật về chi tiết II.02-09' : 'kiểm tra rồi sang ' + B_TK[i + 1]]
    ];
  }
  function datQuyen(bat) {
    MB.$$('.cay-q .ck i').forEach(function (i) { i.className = bat ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; });
    var er = MB.$('.cay-q + .er'); if (er && bat) er.remove();
  }
  function luuTK(nhap) {
    var tt = MB.tt, cu = trangThaiSua(tt).x, d = nhapTK(tt);
    if (nhap && !d.ten && !d.soGT && !d.email) { MB.hoi('Chưa thể lưu nháp', 'Vui lòng nhập ít nhất một trong các thông tin Họ và tên, Số giấy tờ hoặc Email trước khi lưu nháp.', [['Đóng', 'dam']]); return; }
    MB.tt.nhapTK = null; B_TK.forEach(function (k) { MB.xoaGt(k); });
    if (cu) {
      suaTK(cu.id, gop(d, { tt: nhap ? 'Nháp' : (cu.tt === 'Nháp' ? 'Đang hoạt động' : cu.tt) }));
      if (!nhap && cu.tt === 'Nháp') { MB.tt.tkKQ = d; MB.di('II.02-14'); return; }
      MB.tt.tkChon = cu.id; MB.di('II.02-09', -1);
      MB.bao(nhap ? 'Lưu nháp tài khoản thành công. Tài khoản chưa có hiệu lực và hệ thống chưa gửi email cho nhân viên.' : 'Cập nhật dữ liệu thành công.');
      return;
    }
    var moi = gop(d, { id: 'tkm' + ((tt.tkMoi || []).length + 1), tt: nhap ? 'Nháp' : 'Đang hoạt động', tao: '22/12/2026 ' + gio(), nhap: 0 });
    MB.tt.tkMoi = [moi].concat(tt.tkMoi || []);
    if (nhap) { MB.di('II.02-08', -1); MB.bao('Lưu nháp tài khoản thành công. Tài khoản chưa có hiệu lực và hệ thống chưa gửi email cho nhân viên.'); return; }
    MB.tt.tkKQ = d; MB.di('II.02-14');
  }
})();
