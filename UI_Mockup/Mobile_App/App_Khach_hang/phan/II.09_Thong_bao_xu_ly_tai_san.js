/* Phần II.09 Thông báo xử lý tài sản bảo đảm - Ứng dụng Khách hàng.
   Căn cứ: SRS Đăng ký, Thay đổi, Xóa thông báo xử lý tài sản bảo đảm (Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md: MH01 Chọn loại thông báo và nguồn tài sản,
   MH02, MH03 của từng loại thông báo); SRS Đăng ký mới BPBĐ (cấu trúc nhập liệu khi tài sản chưa đăng ký); SRS Quản lý yêu cầu đã đăng ký (tra cứu hồ sơ, UC347);
   trang Website HomePage_KH.html (MH01), dang_ky_bpbd_thanh_toan.html.
   Thanh toán dùng phần TT (màn TT-01); theo dõi hồ sơ dùng phần II.10 (màn II.10-02). */
(function () {
  var HOM_NAY = 20261222, NGAY_MOI = '22/12/2026 10:15', PHI = 80000;
  var NGUOI = { ten: 'Nguyễn Thị Lan', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam' };
  var CQ = ['Trung tâm Đăng ký giao dịch, tài sản tại Hà Nội', 'Trung tâm Đăng ký giao dịch, tài sản tại Đà Nẵng', 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh'];
  var LOAI_TB = ['Thông báo lần đầu', 'Thông báo thay đổi', 'Xóa Thông báo'];
  var LOAI_DK = ['Thông báo xử lý tài sản bảo đảm lần đầu', 'Thay đổi thông báo xử lý tài sản bảo đảm', 'Xóa đăng ký thông báo xử lý tài sản bảo đảm'];
  var NGUON = ['Từ hồ sơ BPBĐ đã đăng ký', 'Tài sản chưa đăng ký BPBĐ'];
  var NGUON_TB = 'Từ thông báo xử lý tài sản đã đăng ký';
  var NYC = ['Bên nhận bảo đảm', 'Chi nhánh của pháp nhân, người đại diện'];
  var CACH = ['Áp dụng chung cho tất cả tài sản được chọn', 'Nhập riêng theo từng Loại tài sản xử lý'];
  var QUY_MO = ['Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân', 'Bên bảo đảm là công ty có ít hơn 10 nhân viên', 'Bên bảo đảm là công ty có từ 10 đến 299 nhân viên', 'Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn'];
  /* Danh mục Loại tài sản bảo đảm: tên đầy đủ để chọn, tên nhóm để làm tiêu đề khối */
  var NHOM = ['Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng có số khung', 'Tàu cá, phương tiện giao thông đường thủy nội địa, đường sắt, phương tiện chuyên dùng',
    'Quyền tài sản hoặc một phần quyền tài sản', 'Cây hằng năm, công trình tạm', 'Hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng',
    'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung', 'Các động sản khác'];
  var IC_NHOM = ['fa-car-side', 'fa-ship', 'fa-file-contract', 'fa-seedling', 'fa-warehouse', 'fa-chart-line', 'fa-boxes-stacked'];

  /* Thông điệp của SRS (nội dung hiển thị, mã ghi ở ghi chú màn) */
  var L = {
    pin: 'Số đăng ký lần đầu hoặc Số PIN không chính xác. Vui lòng kiểm tra lại.',
    chuaHt: 'Hồ sơ gốc chưa ở trạng thái Hoàn thành. Không thể thực hiện thao tác.',
    daXoa: 'Hồ sơ đã được xóa đăng ký. Không thể thực hiện thao tác.',
    daHuy: 'Hồ sơ đã bị hủy đăng ký toàn phần. Không thể thực hiện thao tác.',
    tamDung: 'Hồ sơ gốc đang bị tạm dừng/ngăn chặn giao dịch. Không thể thực hiện thao tác.',
    lienQuan: 'Tồn tại hồ sơ liên quan chưa được phê duyệt hoàn thành. Vui lòng kiểm tra lại.',
    coTb: 'Hồ sơ gốc đã được đăng ký thông báo xử lý tài sản bảo đảm lần đầu đang có hiệu lực. Vui lòng chọn loại hình Thay đổi hoặc Xóa thông báo.',
    chuaTb: 'Hồ sơ gốc chưa được đăng ký thông báo xử lý tài sản bảo đảm lần đầu. Không thể thực hiện thao tác.',
    tbHet: 'Thông báo xử lý tài sản bảo đảm đã được xóa đăng ký (đã hết hiệu lực). Không thể thực hiện thao tác.',
    itNhat: 'Vui lòng chọn hoặc nhập ít nhất 01 tài sản bảo đảm để đưa vào thông báo xử lý tài sản.',
    ngayXl: 'Thời gian xử lý phải lớn hơn hoặc bằng ngày hiện tại.',
    nhapNyc: 'Vui lòng chọn Người yêu cầu đăng ký trước khi lưu nháp!',
    tep: 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng PDF.'
  };

  /* Hồ sơ gốc mẫu dùng cho thông báo lần đầu */
  var HS = { so: '1505156447', tg: '14/05/2026 08:15:20', hl: '14/05/2026 10:02:45', soHD: 'HĐTC-BIDV-2026/0457', ngayHD: '12/05/2026', gtri: '1.800.000.000 VNĐ', quyMo: QUY_MO[2],
    bbd: [['Công ty TNHH Vận tải Hoàng Hà', 'Tổ chức có đăng ký kinh doanh trong nước', 'Số giấy tờ: 0108765432', 'Số 45 đường Nguyễn Văn Cừ, Phường Bồ Đề, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Hoàn Kiếm', 'Số 35 Hàng Vôi, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam']],
    ts: [{ n: 0, ten: 'Xe ô tô tải Hyundai Mighty EX8, màu trắng', ct: 'Số khung RLHJF1840MY208415 · Số máy D4GA-LY12345 · Biển số 29H-456.78' },
      { n: 0, ten: 'Xe ô tô con Toyota Vios 1.5G, màu bạc', ct: 'Số khung RL4BT9F38N5012345 · Số máy 2NR-H123456 · Biển số 29A-789.12' },
      { n: 2, ten: 'Quyền đòi nợ phát sinh từ Hợp đồng vận chuyển số 18/2026/HĐVC', ct: 'Quyền tài sản phát sinh từ hợp đồng · Bên có nghĩa vụ: Công ty Cổ phần Logistics Sao Việt' }] };
  /* Hồ sơ gốc dùng chung của ứng dụng (DK-2026-00871): bên bảo đảm là chủ tài khoản */
  var HS435 = { so: '1505156435', tg: '11/12/2026 08:15:22', hl: '11/12/2026 16:40:10', soHD: 'HĐTC-2026-0815/FPT-HN', ngayHD: '10/12/2026', gtri: '650.000.000 VNĐ', quyMo: QUY_MO[0],
    bbd: [['Nguyễn Thị Lan', 'Công dân Việt Nam', 'Số giấy tờ: 001192031234', 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP FPT - Chi nhánh Hà Nội', 'Số 10 phố Phạm Văn Bạch, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam']],
    ts: [{ n: 0, ten: 'Ô tô Toyota Vios, màu trắng', ct: 'Số khung RLHJF1840LY123456 · Số máy 2NRX428713 · Biển số 30K-482.16' }] };
  var HSM = { '1505156447': HS, '1505156435': HS435 };
  function hsCua(tb) { return HSM[(tb || {}).so] || ((tb || {}).so ? HS : HS435); }
  /* Thông báo xử lý mẫu đang có hiệu lực, dùng cho thay đổi và xóa */
  var TB = { soTb: '1505156438-TBXL', so: '1505156438', tgTb: '18/11/2026 10:25:36', hlTb: '18/11/2026 15:10:32', tg: '03/03/2026 14:20:11', hl: '03/03/2026 15:05:40', soHD: 'HĐTC-0218/2026/BIDV-HK', ngayHD: '28/02/2026', gtri: '2.500.000.000 VNĐ', quyMo: QUY_MO[2],
    bbd: [['Công ty Cổ phần Thương mại Hải Long', 'Tổ chức có đăng ký kinh doanh trong nước', 'Số giấy tờ: 0105987421', 'Số 18 phố Lò Đúc, Phường Hai Bà Trưng, Thành phố Hà Nội, Việt Nam']],
    bnbd: HS.bnbd,
    ts: [{ n: 0, ten: 'Xe ô tô tải Isuzu QKR 230, màu trắng', ct: 'Số khung RLJQKR77FN0004512 · Biển số 29H-215.46', goc: 1 },
      { n: 0, ten: 'Xe ô tô tải Hino XZU720, màu xanh', ct: 'Số khung RLHXZU72GM0011873 · Biển số 29H-318.07', goc: 1 },
      { n: 0, ten: 'Xe ô tô bán tải Ford Ranger XLS, màu đen', ct: 'Số khung MNCBXXMAWBNY12345 · Biển số 30K-662.19', goc: 0 }],
    xl: { ly: 'Bên bảo đảm vi phạm nghĩa vụ trả nợ gốc và lãi theo Hợp đồng tín dụng số 0218/2026/HĐTD-BIDV', tg: '05/01/2027', dd: 'Bãi xe Công ty Cổ phần Thương mại Hải Long, Số 26 đường Lĩnh Nam, Phường Lĩnh Nam, Thành phố Hà Nội' },
    ls: [['1505156438-TBXL', '18/11/2026 10:25', 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Hoàn Kiếm', 'Đăng ký thông báo xử lý tài sản bảo đảm lần đầu'],
      ['1505156438-TBXL-01', '02/12/2026 09:05', 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Hoàn Kiếm', 'Thay đổi thời gian xử lý tài sản từ 20/12/2026 sang 05/01/2027']] };
  var XL_MAU = { ly: 'Bên bảo đảm vi phạm nghĩa vụ trả nợ gốc và lãi theo Hợp đồng tín dụng số 0457/2026/HĐTD', tg: '08/01/2027', dd: 'Bãi đỗ xe Công ty TNHH Vận tải Hoàng Hà, Số 45 đường Nguyễn Văn Cừ, Phường Bồ Đề, Thành phố Hà Nội' };
  /* Số đăng ký, mã PIN mẫu và kết quả tra cứu tại MH01 */
  var TRA = { '1505156435': { pin: '4821', tb: 0 }, '1505156447': { pin: '5647', tb: 0 }, '1505156438': { pin: '5638', tb: 1 }, '1505156438-TBXL': { pin: '5638', tb: 1 }, '1505156441': { pin: '5641', tb: 2 },
    '1505156440': { pin: '5640', loi: 'chuaHt' }, '1505156442': { pin: '5642', loi: 'daXoa' }, '1505156443': { pin: '5643', loi: 'daHuy' },
    '1505156437': { pin: '5637', loi: 'tamDung' }, '1505156436': { pin: '3307', loi: 'lienQuan' }, '1505156439': { pin: '5639', loi: 'lienQuan' } };
  /* Hồ sơ thông báo xử lý của tài khoản (tra cứu, UC347) */
  var DS = [
    { ma: 'TBXL-2026-000315', loai: 0, so: '1505156447', ben: 'Công ty TNHH Vận tải Hoàng Hà', ngay: '19/12/2026 16:20', tt: 'Lưu nháp' },
    { ma: 'TBXL-2026-000312', loai: 0, so: '1505155982', ben: 'Công ty TNHH Thực phẩm An Phú', ngay: '12/12/2026 11:02', tt: 'Chờ thanh toán' },
    { ma: 'TBXL-2026-000310', loai: 0, so: '', ben: 'Ông Trần Văn Hùng', ngay: '05/12/2026 14:30', tt: 'Chờ duyệt' },
    { ma: 'TBXL-2026-000309', loai: 1, so: '1505156438-TBXL', ben: 'Công ty Cổ phần Thương mại Hải Long', ngay: '02/12/2026 09:05', tt: 'Hoàn thành' },
    { ma: 'TBXL-2026-000301', loai: 0, so: '1505156438', ben: 'Công ty Cổ phần Thương mại Hải Long', ngay: '18/11/2026 10:25', tt: 'Hoàn thành', soTb: '1505156438-TBXL' },
    { ma: 'TBXL-2026-000298', loai: 2, so: '1505153310-TBXL', ben: 'Công ty Cổ phần Xây dựng Đông Á', ngay: '10/11/2026 15:48', tt: 'Bị từ chối' }
  ];
  var TT_DS = ['Tất cả', 'Lưu nháp', 'Chờ thanh toán', 'Chờ duyệt', 'Chờ ký', 'Hoàn thành', 'Bị từ chối', 'Sai lệch thanh toán'];

  /* ---------- Tiện ích cục bộ ---------- */
  function tien(so) { return String(so).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ'; }
  function soNgay(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function soGio(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)/.exec(s || ''); return m ? +(m[3] + m[2] + m[1] + m[4] + m[5]) : 0; }
  function hien(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function gtIp(ip) { var o = ip.querySelector('input, textarea'), s = ip.querySelector(':scope > span'); return o ? o.value.trim() : (s && !s.classList.contains('ph') ? s.textContent.trim() : ''); }
  function datChu(ip, chu) { var o = ip.querySelector('input, textarea'); if (o) { o.value = chu; return; } var s = ip.querySelector(':scope > span'); if (s) { s.className = ''; s.textContent = chu; } }
  function timO(nhan, goc) {
    var r = null;
    [].forEach.call((goc || MB.scr()).querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); if (!r && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl; });
    return r;
  }
  function gtO(nhan, goc) { var fl = timO(nhan, goc); return fl ? gtIp(fl.querySelector('.ip')) : ''; }
  function baoLoiFl(fl, chu) {
    if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    if (ip) { ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'); }
    else fl.insertAdjacentHTML('beforeend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    fl.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function boLoi(goc) { [].forEach.call((goc || MB.scr()).querySelectorAll('.body .er, .sh-b .er'), function (e) { e.remove(); }); [].forEach.call((goc || MB.scr()).querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  /* Khung lỗi màu đỏ đầu form: lỗi nghiệp vụ SRS hiển thị phía trên form */
  function khungLoi() { return '<div class="k-loi" style="display:none;gap:8px;background:var(--red2);color:var(--red);border-radius:10px;padding:10px 12px;font-size:14px;line-height:19px;margin:4px 0 10px"><i class="fa-solid fa-circle-exclamation" style="margin-top:2px"></i><span></span></div>'; }
  function datLoi(chu) { var k = MB.$('.k-loi'); if (!k) return; if (!chu) { k.style.display = 'none'; return; } k.querySelector('span').textContent = chu; k.style.display = 'flex'; k.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function dongTs(t) { return '<div class="row"><div class="r-c"><div class="r-n" style="font-size:15px;line-height:20px">' + t.ten + '</div><div class="r-p">' + t.ct + '</div></div></div>'; }
  function dongBen(b) { return '<div class="row"><div class="r-c"><div class="r-n" style="font-size:15px;line-height:20px;font-weight:600">' + b[0] + '</div><div class="r-p">' + b.slice(1).join('<br>') + '</div></div></div>'; }
  function theBen(dau, ds) { return nhom(dau, ds.map(dongBen)); }
  function khoiTien() { return '<div class="gh">Lệ phí</div><div class="tien"><div class="hs-p">Lệ phí đăng ký thông báo xử lý tài sản bảo đảm</div><div class="tien-s">' + tien(PHI) + '</div></div>'; }
  function the(chu) { return '<span class="tg tg-' + (chu === 'Bổ sung xử lý' ? 'ok' : chu === 'Rút khỏi thông báo' ? 'err' : 'warn') + '">' + chu + '</span>'; }
  function radio(dsChu, on, phu, cls) { return '<div class="' + cls + '"><div class="grp"><div>' + dsChu.map(function (c, i) { return chon(c, phu ? phu[i] : '', i === on); }).join('') + '</div></div></div>'; }
  function radioChon(goc) { var r = goc ? goc.querySelectorAll('.row') : []; for (var i = 0; i < r.length; i++) if (r[i].querySelector('.rd.on')) return i; return -1; }

  /* Khối Thông tin xử lý tài sản: Lý do, Thời gian, Địa điểm */
  function khoiXl(tieu, cls, nhomSo, gt) {
    gt = gt || {};
    return '<div class="' + cls + '"' + (nhomSo !== undefined ? ' data-nhom="' + nhomSo + '"' : '') + '>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + muc(tieu, 'fa-gavel') + '<span class="nhan-k"></span></div>' +
      truong('Lý do xử lý', gt.ly || '', { bb: 1, cao: 1, ph: 'Nhập lý do xử lý tài sản bảo đảm' }) +
      truong('Thời gian xử lý', gt.tg || '', { bb: 1, ngay: 1 }) +
      truong('Địa điểm xử lý', gt.dd || '', { bb: 1, cao: 1, ph: 'Nhập địa điểm xử lý tài sản bảo đảm' }) + '</div>';
  }
  function docKhoi(k) { var ip = k.querySelectorAll('.fl .ip'); return { ly: gtIp(ip[0]), tg: gtIp(ip[1]), dd: gtIp(ip[2]) }; }
  function ghiKhoi(k, v) { var ip = k.querySelectorAll('.fl .ip'); if (v.ly) datChu(ip[0], v.ly); if (v.tg) datChu(ip[1], v.tg); if (v.dd) datChu(ip[2], v.dd); }
  function khoiTrong(k) { var v = docKhoi(k); return !v.ly && !v.tg && !v.dd; }
  /* Phần chọn cách nhập và các khối thông tin xử lý (chung, riêng theo nhóm) */
  function phanXuLy(nhomCo, cach, xl) {
    xl = xl || {};
    return '<div class="k-chua">' + ghiNho('Tích chọn ít nhất 01 tài sản để nhập thông tin xử lý tài sản.') + '</div>' +
      '<div class="k-cach"><div class="fl-n" style="margin-top:14px">Cách nhập thông tin xử lý tài sản</div>' + radio(CACH, cach || 0, null, 'k-cach-r') + '</div>' +
      khoiXl('Thông tin xử lý tài sản chung', 'k-chung', undefined, xl.chung) +
      nhomCo.map(function (n) { return khoiXl('Thông tin xử lý tài sản của ' + NHOM[n], 'k-rieng', n, (xl.rieng || {})[n]); }).join('');
  }
  function cachChon(scr) { var i = radioChon(scr.querySelector('.k-cach')); return i < 0 ? 0 : i; }
  function tsDangChon(scr) {
    var r = [];
    [].forEach.call(scr.querySelectorAll('.ts-the'), function (c) { var ck = c.querySelector('.ck'); r.push(!ck || !!ck.querySelector('.fa-square-check')); });
    return r;
  }
  function capNhatXl(scr) {
    var cards = scr.querySelectorAll('.ts-the'), chon = tsDangChon(scr), co = {}, any = false, cach = cachChon(scr);
    [].forEach.call(cards, function (c, i) { if (chon[i]) { any = true; co[c.dataset.nhom] = 1; } });
    hien(scr.querySelector('.k-chua'), !any && cards.length > 0);
    hien(scr.querySelector('.k-cach'), any); hien(scr.querySelector('.k-chung'), any && cach === 0);
    [].forEach.call(scr.querySelectorAll('.k-rieng'), function (k) { hien(k, any && cach === 1 && !!co[k.dataset.nhom]); });
  }
  /* Đổi từ nhập chung sang nhập riêng: chép dữ liệu khối chung sang các khối riêng còn trống */
  function chepChung(scr) {
    var v = docKhoi(scr.querySelector('.k-chung'));
    [].forEach.call(scr.querySelectorAll('.k-rieng'), function (k) { if (khoiTrong(k)) ghiKhoi(k, v); });
  }
  function docXl(scr) {
    var r = { chung: docKhoi(scr.querySelector('.k-chung')), rieng: {} };
    [].forEach.call(scr.querySelectorAll('.k-rieng'), function (k) { r.rieng[k.dataset.nhom] = docKhoi(k); });
    return r;
  }
  /* Kiểm khối xử lý đang hiện: trường bắt buộc và Thời gian xử lý không nhỏ hơn ngày hiện tại */
  function kiemXl(scr) {
    if (!MB.kiem()) return false;
    var ok = [].every.call(scr.querySelectorAll('.k-chung, .k-rieng'), function (k) { return k.style.display === 'none' || MB.kiemDai([['Lý do xử lý', 500], ['Địa điểm xử lý', 500]], k); });
    [].forEach.call(scr.querySelectorAll('.k-chung, .k-rieng'), function (k) {
      if (!ok || k.style.display === 'none') return;
      var fl = k.querySelectorAll('.fl')[1], v = gtIp(fl.querySelector('.ip'));
      if (v && soNgay(v) < HOM_NAY) { baoLoiFl(fl, L.ngayXl); ok = false; }
    });
    return ok;
  }
  function ganXl(scr, khiDoi) {
    function doi(e) {
      if (e && e.target && e.target.closest && e.target.closest('.k-cach') && cachChon(scr) === 1) chepChung(scr);
      capNhatXl(scr); if (khiDoi) khiDoi();
    }
    var b = scr.querySelector('.body');
    b.addEventListener('mb-doi', doi);
    b.addEventListener('input', function () { if (khiDoi) khiDoi(); });
    capNhatXl(scr); if (khiDoi) khiDoi();
  }
  /* Thẻ tài sản có ô tích «Tích chọn thông báo» */
  function theTs(t, i, on, coTich) {
    return '<div class="card ts-the" data-i="' + i + '" data-nhom="' + t.n + '" data-ten="' + t.ten + '" data-ct="' + t.ct + '"' + (t.goc ? ' data-goc="1"' : '') + (t.moi ? ' data-moi="1"' : '') + '>' +
      (coTich ? '<div class="ck" style="display:flex;align-items:flex-start;font-weight:600;font-size:15px;line-height:20px"><i class="fa-' + (on ? 'solid fa-square-check' : 'regular fa-square') + '" style="margin-top:2px"></i><span>' + t.ten + '</span></div>'
        : '<div style="font-weight:600;font-size:15px;line-height:20px;display:flex;justify-content:space-between;gap:8px"><span>' + t.ten + '</span><i class="fa-solid fa-trash xoa-ts" style="color:var(--red);margin-top:2px" aria-label="Xóa tài sản"></i></div>') +
      '<div class="hs-p" style="margin:2px 0 0 ' + (coTich ? 26 : 0) + 'px">' + t.ct + '</div>' +
      '<div class="nhan" style="margin:6px 0 0 ' + (coTich ? 26 : 0) + 'px;display:none"></div></div>';
  }
  function dsTheoNhom(ts, chon, coTich) {
    var nhomCo = [];
    ts.forEach(function (t) { if (nhomCo.indexOf(t.n) < 0) nhomCo.push(t.n); });
    return { nhomCo: nhomCo, html: nhomCo.map(function (n) {
      return muc(NHOM[n], IC_NHOM[n]) + (O_LOC[n] ? '<div class="loc-ts" data-nhom="' + n + '" style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin:2px 0 8px;font-size:14px"><span class="lk loc-mo"><i class="fa-solid fa-filter"></i> Tìm kiếm</span><span class="hs-p loc-kq"><span class="loc-so">' + ts.filter(function (t) { return t.n === n; }).length + ' tài sản</span><span class="lk loc-xoa" style="display:none">Xóa lọc</span></span></div>' : '') + ts.map(function (t, i) { return t.n === n ? theTs(t, i, chon ? !!chon[i] : false, coTich) : ''; }).join('');
    }).join('') };
  }
  function nguoiYc(tb) {
    return muc('Thông tin người yêu cầu đăng ký', 'fa-user') +
      truong('Người yêu cầu đăng ký', tb.nyc || '', { bb: 1, ds: NYC, ph: 'Vui lòng lựa chọn người yêu cầu đăng ký' }) +
      '<div class="k-cm">' + khoiTep(tb.tepCm ? [tb.tepCm] : [], 'Tải lên tài liệu chứng minh (PDF)', { bb: 1, ghi: 'Chỉ chấp nhận tệp PDF. Dung lượng tệp tin tối đa 20MB.' }) + '</div>';
  }
  function xemNyc(o, toi) {
    return nhom('Thông tin người yêu cầu đăng ký' + sua(toi), [kv('Người yêu cầu đăng ký', o.nyc || NYC[0])].concat(o.tepCm ? [kv('Tài liệu chứng minh', ''), dongTep(o.tepCm, false)] : []).concat([kv('Họ và tên', NGUOI.ten)]));
  }
  function docNyc(scr, o) { o.nyc = gtO('Người yêu cầu đăng ký', scr); o.tepCm = o.nyc === NYC[1] ? tepDau(scr) : null; }
  function rowGoc() { return dong({ ic: 'fa-file-pdf', mau: '#DC2626', chu: 'Xem hồ sơ gốc', phu: 'Văn bản chứng nhận đăng ký biện pháp bảo đảm', cls: 'xem-goc' }); }
  function ganNguoiYc(scr) {
    var fl = timO('Người yêu cầu đăng ký', scr); if (!fl) return;
    var ip = fl.querySelector('.ip');
    function doi() { hien(scr.querySelector('.k-cm'), gtIp(ip) === NYC[1]); }
    ip.addEventListener('mb-doi', doi); doi();
  }
  /* Tài liệu chứng minh, văn bản chứng minh: chỉ nhận tệp PDF */
  function kiemPdf(scr) {
    var ok = true;
    [].forEach.call(scr.querySelectorAll('.khoi-tep'), function (k) {
      if (!ok || k.offsetParent === null) return;
      var sai = [].some.call(k.querySelectorAll('.kt-ds .r-n'), function (n) { return !/\.pdf$/i.test(n.textContent.trim()); });
      if (sai) { ok = false; if (!k.querySelector('.er')) k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + L.tep + '</div>'); k.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    });
    return ok;
  }
  function tepDau(scr) { var n = scr.querySelector('.k-cm .kt-ds .r-n'), p = scr.querySelector('.k-cm .kt-ds .r-p'); return n ? [n.textContent.trim(), p ? p.textContent.trim() : ''] : null; }
  function luuNhap(scr, coNyc) {
    var nyc = coNyc ? gtO('Người yêu cầu đăng ký', scr) : (MB.tt.tbxl || {}).nyc;
    if (!nyc) { if (coNyc) baoLoiFl(timO('Người yêu cầu đăng ký', scr), L.nhapNyc); else datLoi(L.nhapNyc); return; }
    MB.bao('Lưu nháp hồ sơ thành công!');
  }
  function tb0(tt) { if (!tt.tbxl) tt.tbxl = { loai: 0, nguon: 0, so: HS435.so }; return tt.tbxl; }
  function td0(tt) { if (!tt.tbxlTd) tt.tbxlTd = { loai: 1, chon: [1, 1, 0], cach: 0, xl: { chung: TB.xl } }; return tt.tbxlTd; }
  /* moi: hồ sơ vừa gửi (có «Thanh toán sau»); pin: nguồn tài sản chưa đăng ký thì được cấp Mã PIN */
  function thanhToan(ma, loaiTT, loaiHs, so, moi, pin) {
    MB.tt.thanhToan = { loai: loaiTT, ma: ma, phi: PHI, sau: 'II.10-02', moi: moi ? 1 : 0 };
    if (pin) MB.tt.thanhToan.pin = '7248';
    MB.tt.hoSo = { ma: ma, loai: loaiHs, tt: 'Chờ thanh toán', soDK: so, ngay: NGAY_MOI };
    MB.di('TT-01');
  }
  function buocLd(i) { return buoc(['Thông tin chung', 'Tài sản xử lý', 'Xem lại'], i); }
  /* Luồng xóa: thời điểm đăng ký, có hiệu lực là của thông báo xử lý (Theo thông báo gốc) */
  function ttXoa() { return [kv('Nguồn tài sản', NGUON_TB), kv('Trường hợp đăng ký', LOAI_DK[2]), kv('Số thông báo xử lý lần đầu', TB.soTb), kv('Số đăng ký lần đầu', TB.so), kv('Thời điểm đăng ký lần đầu', TB.tgTb), kv('Thời điểm có hiệu lực', TB.hlTb)]; }
  function buocXoa(i) { return buoc(['Thông tin xóa', 'Xem lại', 'Thanh toán'], i); }
  function nutNhap(tb) { return btn('Quay lại', 't') + btn(tb && tb.nhap ? 'Cập nhật' : 'Tiếp tục', 'f'); }
  /* Lưu nháp (hoặc Hủy khi cập nhật hồ sơ nháp) đặt ở góc phải thanh tiêu đề để thanh đáy chỉ còn hai nút */
  function navNhap(tieuDe, tb) { return nav({ tieuDe: tieuDe, lui: '', phai: '<span class="t-lk">' + (tb && tb.nhap ? 'Hủy' : 'Lưu nháp') + '</span>' }); }
  function sua(toi) { return '<span class="sua" data-toi="' + toi + '" style="color:var(--tint)">Sửa</span>'; }
  function huyNhap() { MB.tt.tbxl = null; MB.di('II.09-14', -1); }
  function capNhatNhap() { huyNhap(); MB.bao('Cập nhật thông tin hồ sơ thành công.'); }
  function xemGoc(so) { MB.xemTep('Van_ban_chung_nhan_' + so + '.pdf', { tieuDe: 'VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM', ky: true }); }
  function khoiThongTinChung(h, cq, ro, toi) {
    return (ro ? '' : muc('Thông tin chung và nghĩa vụ được bảo đảm', 'fa-file-signature')) +
      nhom(ro ? 'Thông tin chung và nghĩa vụ được bảo đảm' + (toi ? sua(toi) : '') : '', [kv('Thời điểm đăng ký', h.tg), kv('Loại hình giao dịch', 'Biện pháp bảo đảm'), kv('Loại biện pháp', 'Thế chấp'), kv('Số hợp đồng', h.soHD),
        kv('Ngày có hiệu lực của hợp đồng', h.ngayHD), kv('Giá trị khoản vay hoặc nghĩa vụ (VNĐ)', h.gtri), kv('Quy mô', h.quyMo), kv('Chủ doanh nghiệp là nữ giới?', h.nu ? 'Có' : 'Không')].concat(ro ? [kv('Cơ quan tiếp nhận', cq)] : [])) +
      (ro ? '' : '<div style="height:12px"></div>' + truong('Cơ quan tiếp nhận', cq || CQ[0], { bb: 1, ds: CQ, nguon: 'Danh mục Trung tâm giao dịch bảo đảm' }));
  }
  function xlXem(cach, xl, nhomCo) {
    function ds(v) { v = v || {}; return [kv('Lý do xử lý', v.ly || ''), kv('Thời gian xử lý', v.tg || ''), kv('Địa điểm xử lý', v.dd || '')]; }
    if (!cach) return muc('Thông tin xử lý tài sản chung', 'fa-gavel') + nhom('', ds(xl.chung));
    return nhomCo.map(function (n) { return muc('Thông tin xử lý tài sản của ' + NHOM[n], 'fa-gavel') + nhom('', ds((xl.rieng || {})[n] || xl.chung)); }).join('');
  }
  function nhomCua(ts) { var r = []; ts.forEach(function (t) { if (r.indexOf(t.n) < 0) r.push(t.n); }); return r; }

  /* ---------- MH01 Chọn loại thông báo và nguồn tài sản ---------- */
  function manMh01(tt) {
    var tb = tt.tbxl || {}, loai = tb.loai || 0, nguon = tb.nguon || 0, so = tb.so || (tt.hoSoGoc && tt.hoSoGoc.soDK) || '';
    return khung({ nav: nav({ tieuDe: 'Chọn loại thông báo', lui: '' }),
      body: khungLoi() + muc('Loại thông báo và nguồn tài sản', 'fa-list-check') +
        truong('Loại thông báo', LOAI_TB[loai], { bb: 1, ds: LOAI_TB }) +
        '<div class="k-nguon"><div class="fl-n">Nguồn tài sản thông báo xử lý<span class="sao-bb">*</span></div>' +
        radio(NGUON, nguon, ['Tra cứu hồ sơ gốc, chọn tài sản đã đăng ký để đưa vào thông báo xử lý.', 'Nhập mới thông tin bên bảo đảm, bên nhận bảo đảm và tài sản bảo đảm, không tra cứu hồ sơ gốc.'], 'k-nguon-r') + '</div>' +
        '<div class="k-tra">' + muc('Thông tin tra cứu hồ sơ', 'fa-magnifying-glass') +
        truong('Số đăng ký lần đầu', so, { bb: 1, ph: 'Nhập số đăng ký lần đầu...' }) +
        truong('Mã số PIN bảo mật', '', { bb: 1, mk: 1, ph: 'Nhập mã PIN bảo mật...' }) + '</div>',
      duoi: btn('Hủy', 't') + btn('Tiếp tục', 'f') });
  }
  function sauMh01(scr) {
    var ipLoai = timO('Loại thông báo', scr).querySelector('.ip'), flSo = timO('Số đăng ký lần đầu', scr);
    function doi() {
      var loai = LOAI_TB.indexOf(gtIp(ipLoai)), nguon = radioChon(scr.querySelector('.k-nguon'));
      hien(scr.querySelector('.k-nguon'), loai === 0);
      hien(scr.querySelector('.k-tra'), loai !== 0 || nguon !== 1);
      hien(scr.querySelector('.k-moi'), loai === 0 && nguon === 1);
      hien(flSo.querySelector('.hint'), loai !== 0);
    }
    scr.querySelector('.body').addEventListener('mb-doi', doi); doi();
  }
  function tiepMh01() {
    var scr = MB.scr(); datLoi(''); boLoi();
    var loai = LOAI_TB.indexOf(MB.giaTri('Loại thông báo')), nguon = radioChon(scr.querySelector('.k-nguon'));
    if (loai === 0 && nguon === 1) {
      coTb(MB.tt); MB.di('II.09-05'); return;
    }
    if (!MB.kiem() || !MB.kiemDai([['Số đăng ký lần đầu', 50], ['Mã số PIN bảo mật', 50]], scr)) return;
    var so = MB.giaTri('Số đăng ký lần đầu'), pin = MB.giaTri('Mã số PIN bảo mật'), r = TRA[so];
    if (/0000$/.test(so) || pin === '0000') { datLoi(L.pin); return; }
    if (!r) r = { tb: loai === 0 ? 0 : 1 };
    if (r.loi) { datLoi(L[r.loi]); return; }
    if (loai === 0) {
      if (r.tb === 1) { datLoi(L.coTb); return; }
      if (!MB.tt.tbxl || MB.tt.tbxl.so !== so || MB.tt.tbxl.nguon !== 0) MB.tt.tbxl = { loai: 0, nguon: 0, so: so };
      MB.di('II.09-03'); return;
    }
    if (r.tb === 0) { datLoi(L.chuaTb); return; }
    if (r.tb === 2) { datLoi(L.tbHet); return; }
    if (loai === 1) { if (!MB.tt.tbxlTd || MB.tt.tbxlTd.loai !== 1) MB.tt.tbxlTd = null; td0(MB.tt); MB.di('II.09-09'); }
    else { MB.tt.tbxlXoa = { loai: 2 }; MB.di('II.09-12'); }
  }

  /* ---------- Tra cứu hồ sơ thông báo xử lý (UC347) ---------- */
  function dsLoc(tt) {
    var loc = tt.tbxlLoc || {}, daXoa = tt.tbxlDaXoa || [];
    var r = DS.filter(function (x) {
      if (daXoa.indexOf(x.ma) >= 0) return false;
      if (loc.tt && loc.tt !== 'Tất cả' && x.tt !== loc.tt) return false;
      if (loc.loai && loc.loai !== 'Tất cả' && LOAI_DK[x.loai] !== loc.loai) return false;
      if (loc.so && x.so.indexOf(loc.so) < 0 && (x.soTb || '').indexOf(loc.so) < 0) return false;
      if (loc.ben && x.ben.toLowerCase().indexOf(loc.ben.toLowerCase()) < 0) return false;
      if (loc.tu && soNgay(x.ngay) < soNgay(loc.tu)) return false;
      if (loc.den && soNgay(x.ngay) > soNgay(loc.den)) return false;
      return true;
    });
    r.sort(function (a, b) { return tt.tbxlSx ? soGio(a.ngay) - soGio(b.ngay) : soGio(b.ngay) - soGio(a.ngay); });
    return r;
  }
  var CHIP = ['Tất cả', 'Chờ thanh toán', 'Hoàn thành'];
  function manTraHs(tt) {
    var loc = tt.tbxlLoc || {}, ds = dsLoc(tt);
    var theHs = ds.map(function (r) {
      return hs({ ma: r.ma, loai: LOAI_DK[r.loai], ben: (r.so ? 'Số đăng ký: ' + r.so : NGUON[1]) + ' · ' + r.ben, tg: 'Thời điểm tạo: ' + r.ngay, tt: r.tt, nut: r.tt === 'Chờ thanh toán' ? 'Thanh toán' : '' })
        .replace('<div class="card vien', '<div data-ma="' + r.ma + '" class="card vien');
    }).join('');
    var soLoc = ['tt', 'loai', 'so', 'ben', 'tu'].filter(function (k) { return loc[k] && loc[k] !== 'Tất cả'; }).length;
    return khung({ nav: nav({ tieuDe: 'Hồ sơ thông báo xử lý', lui: '', phai: nutLoc() + nutThem() }),
      body: tim('Tìm theo mã hồ sơ, số đăng ký') + chips(CHIP, CHIP.indexOf(loc.tt || 'Tất cả')) +
        '<div class="hs-p" style="margin:-4px 0 8px">' + ds.length + ' hồ sơ · ' + (tt.tbxlSx ? 'Cũ nhất trước' : 'Mới nhất trước') + (soLoc ? ' · Đang lọc ' + soLoc + ' điều kiện' : '') + '</div>' +
        (theHs || trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')) });
  }
  function boLoc() {
    var loc = MB.tt.tbxlLoc || {};
    var d = MB.bang({ tieuDe: 'Bộ lọc', top: '60px',
      noiDung: truong('Số đăng ký', loc.so || '', { ph: 'Nhập số đăng ký...' }) + truong('Tên bên bảo đảm', loc.ben || '', { ph: 'Nhập tên bên bảo đảm' }) +
        truong('Người tạo', '', { ph: 'Nhập tên người tạo' }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Từ ngày', loc.tu || '', { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Đến ngày', loc.den || '22/12/2026', { ngay: 1 }) + '</div></div>' +
        truong('Trạng thái', loc.tt || 'Tất cả', { ds: TT_DS }) + truong('Loại đăng ký', loc.loai || 'Tất cả', { ds: ['Tất cả'].concat(LOAI_DK) }),
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [
        ['.btn', 'Tìm kiếm', function (el) {
          var sh = el.closest('.lop'); boLoi(sh);
          var tu = gtO('Từ ngày', sh), den = gtO('Đến ngày', sh);
          if (tu && den && soNgay(tu) > soNgay(den)) { baoLoiFl(timO('Từ ngày', sh), 'Từ ngày không được lớn hơn Đến ngày'); return; }
          if (soNgay(tu) > HOM_NAY || soNgay(den) > HOM_NAY) { baoLoiFl(timO(soNgay(tu) > HOM_NAY ? 'Từ ngày' : 'Đến ngày', sh), 'Thời gian tìm kiếm không được lớn hơn ngày hiện tại'); return; }
          MB.tt.tbxlLoc = { so: gtO('Số đăng ký', sh), ben: gtO('Tên bên bảo đảm', sh), tu: tu, den: den, tt: gtO('Trạng thái', sh), loai: gtO('Loại đăng ký', sh) };
          MB.dong(); MB.ve(); MB.bao('Tìm kiếm hoàn tất.');
        }],
        ['.btn', 'Xóa bộ lọc', function () { MB.tt.tbxlLoc = {}; MB.dong(); MB.ve(); }]
      ] });
    return d;
  }
  function xemChiTiet(r) { MB.tt.hoSo = { ma: r.ma, loai: LOAI_DK[r.loai], tt: r.tt, soDK: r.soTb || r.so, ngay: r.ngay }; MB.di('II.10-02'); }
  function moThe(ma) {
    var r = DS.filter(function (x) { return x.ma === ma; })[0]; if (!r) return;
    if (r.tt === 'Lưu nháp') {
      MB.hanhDong(r.ma, [
        ['Cập nhật', 'fa-pen-to-square', function () { MB.tt.tbxl = { loai: 0, nguon: 0, so: HS.so, nhap: r.ma, nyc: NYC[0], cq: CQ[0], chon: [1, 1, 0], cach: 0, xl: { chung: XL_MAU } }; MB.di('II.09-03'); }],
        ['Xóa', 'fa-trash', function () {
          MB.hoi('Xác nhận xóa hồ sơ', 'Bạn có chắc chắn muốn xóa hồ sơ nháp này?', [['Hủy bỏ'], ['Đồng ý', 'do', function () { (MB.tt.tbxlDaXoa = MB.tt.tbxlDaXoa || []).push(r.ma); MB.ve(); MB.bao('Đã xóa hồ sơ nháp ' + r.ma + '.'); }]]);
        }, 'do']
      ]);
      return;
    }
    if (r.tt === 'Hoàn thành' && r.loai === 0) {
      var goc = { ma: r.ma, soDK: r.so, loai: LOAI_DK[0], ts: TB.ts.length + ' tài sản' };
      MB.hanhDong(r.ma, [
        ['Xem chi tiết', 'fa-eye', function () { xemChiTiet(r); }],
        ['Thay đổi thông báo', 'fa-pen-to-square', function () { MB.tt.hoSoGoc = goc; MB.tt.tbxl = { loai: 1, so: r.soTb }; MB.di('II.09-02'); }],
        ['Yêu cầu cung cấp bản sao', 'fa-copy', function () { MB.tt.hoSoGoc = goc; MB.di('II.08-01'); }],
        ['Xóa thông báo', 'fa-file-circle-xmark', function () { MB.tt.hoSoGoc = goc; MB.tt.tbxl = { loai: 2, so: r.soTb }; MB.di('II.09-02'); }, 'do']
      ]);
      return;
    }
    xemChiTiet(r);
  }

  /* ---------- Bên bảo đảm, bên nhận bảo đảm, tài sản bảo đảm (tài sản chưa đăng ký BPBĐ) ---------- */
  /* Dùng lại màn kê khai chủ thể (II.04-05) và khối Tài sản bảo đảm (II.04-07) của phần II.04 qua MB.phieuDK */
  function coTb(tt) {
    if (!tt.tbxl || tt.tbxl.nguon !== 1) tt.tbxl = { loai: 0, nguon: 1 };
    if (!tt.tbxl.dk) tt.tbxl.dk = MB.phieuDK.moi('Tài sản bảo đảm');
    return tt.tbxl;
  }
  function moBen(loai, i) { MB.tt.dkCho = coTb(MB.tt).dk; MB.tt.dkBen = { loai: loai, i: i }; MB.xoaGt('II.04-05'); MB.di('II.04-05'); }
  function loaiBen(el) { return el.closest('.k-bbd') ? 'bb' : 'nb'; }
  function xoaBen(el) {
    var ds = coTb(MB.tt).dk[loaiBen(el)], i = +el.dataset.i;
    MB.hoi('Xóa chủ thể?', 'Chủ thể «' + esc(ds[i].ten) + '» sẽ được xóa khỏi danh sách.', [['Hủy'], ['Xóa', 'do', function () { ds.splice(i, 1); MB.ve(); }]]);
  }
  /* Chủ thể của phiếu theo dạng dòng xem lại: tên, loại chủ thể, số giấy tờ, địa chỉ */
  function benPhieu(dk, loai) { return dk[loai].map(function (b) { return [esc(b.ten)].concat(loai === 'bb' ? [b.lct, 'Số giấy tờ: ' + esc(b.so || '-')] : []).concat([esc(MB.phieuDK.diaChi(b))]); }); }

  /* Tài sản đã kê khai trong phiếu, mỗi tài sản một thẻ; src: chỗ lấy để gỡ khỏi phiếu */
  function tsPhieu(dk) {
    var r = [], t = dk.tich, f = dk.f4 || {};
    function ct(ds) { return ds.filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ' ' + esc(x[1]); }).join(' · '); }
    function tb(x) { var a = [x.giay ? 'bản giấy' : '', x.dt ? 'bản điện tử' : ''].filter(function (y) { return y; }).join(', '); return a ? '<br>Yêu cầu thông báo: ' + a + (x.cq ? '<br>Cơ quan tiếp nhận thông báo: ' + esc(x.cq) : '') : ''; }
    if (t.xe) dk.xe.forEach(function (x, i) { r.push({ n: 0, src: ['xe', i], ten: esc(x.ten + ' ' + x.nh), ct: ct([['Số khung', x.sk], ['Số máy', x.sm], ['Biển số', x.bs]]) + tb(x) }); });
    if (t.pt) dk.pt.forEach(function (x, i) { r.push({ n: 1, src: ['pt', i], ten: esc(x.ten), ct: ct([['Chủ sở hữu', x.chu], ['Số đăng ký, cơ quan cấp', x.sdk], ['Cấp phương tiện', x.cap]]) + tb(x) }); });
    if (t.qts) r.push({ n: 2, src: ['qts'], ten: esc(f.qTen), ct: f.qCan === 0 ? 'Quyền tài sản phát sinh từ hợp đồng · ' + ct([['Tên hợp đồng', f.qHdTen], ['Số hợp đồng', f.qHdSo], ['Thời điểm có hiệu lực', f.qHdNgay], ['Các bên tham gia', f.qHdBen]])
      : 'Quyền tài sản phát sinh từ căn cứ khác · ' + ct([['Tên căn cứ', f.qCkTen], ['Tên chủ thể ban hành', f.qCkChu], ['Số căn cứ', f.qCkSo], ['Thời điểm có hiệu lực hoặc thời điểm ký', f.qCkNgay]]) });
    if (t.cay) r.push({ n: 3, src: ['cay'], ten: esc(f.cayMt), ct: '' });
    if (t.hh && f.hhLc) r.push({ n: 4, src: ['hh', 'hhLc'], ten: esc(f.hhTen), ct: 'Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh' });
    if (t.hh && f.hhKho) r.push({ n: 4, src: ['hh', 'hhKho'], ten: esc(f.hhDc), ct: 'Kho hàng' });
    if (t.ck) r.push({ n: 5, src: ['ck'], ten: esc(f.ckMt), ct: 'Thời điểm đăng ký tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam: ' + esc(f.ckGio + ' giờ ' + f.ckPhut + ' phút, ngày ' + f.ckNgay + '/' + f.ckThang + '/' + f.ckNam) });
    if (t.ds) r.push({ n: 6, src: ['ds'], ten: esc(f.dsMt), ct: '' });
    return r;
  }
  function goTs(dk, src) {
    if (src[0] === 'xe' || src[0] === 'pt') { dk[src[0]].splice(src[1], 1); if (dk[src[0]].length) return; }
    if (src[0] === 'hh') { dk.f4[src[1]] = false; if (dk.f4.hhLc || dk.f4.hhKho) return; }
    delete dk.tich[src[0]];
  }
  function moTs(cho) { MB.tt.tbxlThemCho = cho; MB.xoaGt('II.09-07'); MB.di('II.09-07'); }
  function manThemTs(tt) {
    var o = tt.tbxlThemCho === 'td' ? td0(tt) : coTb(tt);
    if (!o.dk) o.dk = MB.phieuDK.moi('Thêm tài sản bổ sung mới');
    tt.dkCho = o.dk;
    return MB.phieuDK.ve(tt);
  }

  /* ---------- Bộ lọc nhanh trong nhóm tài sản (nhóm có số khung; nhóm tàu cá, phương tiện đường thủy, đường sắt) ---------- */
  var O_LOC = { 0: [['Tên phương tiện', ''], ['Số khung', 'Số khung'], ['Số máy', 'Số máy'], ['Biển số', 'Biển số']],
    1: [['Tên phương tiện/Nhãn hiệu', ''], ['Tên/Họ tên chủ phương tiện', 'Chủ sở hữu'], ['Số đăng ký', 'Số đăng ký, cơ quan cấp'], ['Cơ quan cấp giấy chứng nhận', 'Số đăng ký, cơ quan cấp']] };
  function khongDau(x) { return String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function gtThe(c, dau) {
    if (!dau) return c.dataset.ten;
    return (c.dataset.ct.split('<br>')[0].split(' · ').filter(function (x) { return x.indexOf(dau) === 0; })[0] || '').slice(dau.length);
  }
  function apLoc(k, loc) {
    var n = k.dataset.nhom, cards = [].filter.call(MB.scr().querySelectorAll('.ts-the'), function (c) { return c.dataset.nhom === n; }), co = Object.keys(loc).some(function (x) { return loc[x]; }), con = 0;
    cards.forEach(function (c) { var hop = O_LOC[n].every(function (o) { return !loc[o[0]] || khongDau(gtThe(c, o[1])).indexOf(khongDau(loc[o[0]])) >= 0; }); hien(c, hop); if (hop) con++; });
    k.dataset.loc = JSON.stringify(co ? loc : {});
    k.querySelector('.loc-so').textContent = co ? 'Đang hiển thị ' + con + '/' + cards.length + ' · ' : cards.length + ' tài sản'; hien(k.querySelector('.loc-xoa'), co);
  }
  function moLocTs(k) {
    var loc = JSON.parse(k.dataset.loc || '{}');
    MB.bang({ tieuDe: 'Tìm kiếm tài sản', noiDung: O_LOC[k.dataset.nhom].map(function (o) { return truong(o[0], esc(loc[o[0]] || ''), { ph: 'Nhập ' + o[0].charAt(0).toLowerCase() + o[0].slice(1) }); }).join(''),
      duoi: btn('Xóa lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [['.btn', 'Xóa lọc', function () { MB.dong(); apLoc(k, {}); }],
        ['.btn', 'Tìm kiếm', function (el) { var g = el.closest('.lop'), l = {}; O_LOC[k.dataset.nhom].forEach(function (o) { l[o[0]] = gtO(o[0], g); }); MB.dong(); apLoc(k, l); }]] });
  }
  var BAM_LOC = [['.loc-mo', '?', function (el) { moLocTs(el.closest('.loc-ts')); }, '«Tìm kiếm» trong nhóm tài sản', 'bảng tiêu chí lọc nhanh'],
    ['.loc-xoa', '?', function (el) { apLoc(el.closest('.loc-ts'), {}); }, '«Xóa lọc»', 'hiện lại toàn bộ tài sản của nhóm']];

  /* Tiếp tục ở phần Tài sản xử lý (II.09-04, II.09-06); cập nhật hồ sơ nháp thì lưu và về danh sách */
  function tiepTs() {
    var scr = MB.scr(), tb = tb0(MB.tt), moi = tb.nguon === 1; datLoi(''); boLoi();
    var chon = tsDangChon(scr);
    if (chon.indexOf(true) < 0) { datLoi(L.itNhat); return; }
    if (!kiemXl(scr)) return;
    if (!moi) tb.chon = chon;
    tb.cach = cachChon(scr); tb.xl = docXl(scr);
    if (tb.nhap) { capNhatNhap(); return; }
    MB.di('II.09-08');
  }

  /* ---------- Thay đổi: nhãn biến động trên tài sản và thông tin xử lý ---------- */
  function giaTriCu(chu) { return '<div class="hint cu" style="color:#B45309"><i class="fa-solid fa-clock-rotate-left"></i> Giá trị trước khi sửa: ' + chu + '</div>'; }
  function nhanTd(scr) {
    var kc = scr.querySelector('.k-cach'); [].forEach.call(kc.querySelectorAll('.nhan-cach'), function (x) { x.remove(); });
    if (cachChon(scr) !== 0) kc.insertAdjacentHTML('beforeend', '<div class="nhan-cach" style="margin-top:6px">' + the('Sửa thông tin') + giaTriCu(CACH[0]) + '</div>');
    var chon = tsDangChon(scr);
    [].forEach.call(scr.querySelectorAll('.ts-the'), function (c, i) {
      var goc = c.dataset.goc === '1', moi = c.dataset.moi === '1', n = c.querySelector('.nhan');
      var h = goc && !chon[i] ? the('Rút khỏi thông báo') : (!goc && chon[i]) || (moi && chon[i]) ? the('Bổ sung xử lý') : '';
      n.innerHTML = h; hien(n, !!h);
    });
    [].forEach.call(scr.querySelectorAll('.k-chung, .k-rieng'), function (k) {
      var v = docKhoi(k), cu = TB.xl, sua = false;
      [['ly', 0], ['tg', 1], ['dd', 2]].forEach(function (p) {
        var fl = k.querySelectorAll('.fl')[p[1]], old = fl.querySelector('.hint.cu'), khac = v[p[0]] && v[p[0]] !== cu[p[0]];
        if (khac) { sua = true; if (!old) fl.insertAdjacentHTML('beforeend', giaTriCu(cu[p[0]])); }
        else if (old) old.remove();
      });
      k.querySelector('.nhan-k').innerHTML = sua ? the('Sửa thông tin') : '';
    });
  }
  function dsTd(td) { return TB.ts.concat(td.dk ? tsPhieu(td.dk).map(function (t) { t.moi = 1; return t; }) : []); }

  MB.phan({
    ma: 'II.09', ten: 'Thông báo xử lý tài sản bảo đảm',
    uc: [['UC344', 'Đăng ký thông báo xử lý tài sản bảo đảm'], ['UC345', 'Đăng ký thay đổi thông báo xử lý tài sản bảo đảm'],
      ['UC346', 'Xóa đăng ký thông báo xử lý tài sản bảo đảm'], ['UC347', 'Tra cứu hồ sơ đăng ký thông báo xử lý tài sản bảo đảm']],
    nguon: ['SRS Đăng ký, Thay đổi, Xóa thông báo xử lý tài sản bảo đảm trên Website Khách hàng (MH01, MH02, MH03 của từng loại thông báo)',
      'SRS Đăng ký mới biện pháp bảo đảm (cấu trúc nhập bên bảo đảm, bên nhận bảo đảm, tài sản khi tài sản chưa đăng ký)', 'SRS Quản lý yêu cầu đã đăng ký (tra cứu hồ sơ)', 'SRS Thanh toán trực tuyến (tham chiếu)',
      'Website khách hàng: HomePage_KH.html (MH01), dang_ky_bpbd_thanh_toan.html'],
    ghi: ['Luồng lần đầu, tài sản đã đăng ký: II.09-02, II.09-03, II.09-04, II.09-08, Thanh toán (TT-01). Lần đầu, tài sản chưa đăng ký: II.09-02, II.09-05, II.09-06 (thêm tài sản tại II.09-07), II.09-08, TT-01.',
      'Luồng thay đổi: II.09-02, II.09-09, II.09-10, II.09-11, TT-01. Luồng xóa: II.09-02, II.09-12, II.09-13, TT-01. Gửi đăng ký: hồ sơ trạng thái «Chờ thanh toán», Nguồn tiếp nhận «Trực tuyến»; thanh toán thành công thì chuyển «Chờ duyệt».',
      'Dữ liệu mẫu MH01 (thống nhất với II.03, II.05, II.10): 1505156435, mã PIN 4821 (hồ sơ gốc dùng chung DK-2026-00871, chưa có thông báo); 1505156447, mã PIN 5647 (hồ sơ gốc chưa có thông báo); 1505156438 hoặc 1505156438-TBXL, mã PIN 5638 (thông báo đang có hiệu lực); 1505156441, mã PIN 5641 (thông báo đã xóa).',
      'Dữ liệu giả lập: Số đăng ký, mã PIN bất kỳ đều đi tiếp được; Số đăng ký kết thúc bằng 0000 hoặc mã PIN 0000 báo «Số đăng ký lần đầu hoặc Số PIN không chính xác.».',
      'Số thử lỗi (cùng bộ số với II.05): 1505156440 chưa hoàn thành; 1505156442 đã xóa đăng ký; 1505156443 đã hủy toàn phần; 1505156437 tạm dừng, ngăn chặn; 1505156436 (mã PIN 3307, có hồ sơ thay đổi Chờ duyệt ở II.10) và 1505156439 có hồ sơ liên quan chưa duyệt. Mã PIN của các số thử lỗi khác là 56 và hai số cuối của số đăng ký.',
      'Cần BA xác nhận: MH01 vừa ghi nhập Số thông báo xử lý vào ô «Số đăng ký lần đầu», vừa có trường riêng «Số thông báo xử lý» cho thông báo có nguồn Tài sản chưa đăng ký BPBĐ, nhưng chưa nêu cách xác định nguồn trước khi tra cứu. Bản dựng thử dùng một ô nhận cả hai loại số.',
      'Cần BA xác nhận: SRS dẫn danh mục [DM_03] cho Người yêu cầu đăng ký, nhưng tại tài liệu tổng hợp mã này là Loại hợp đồng. Bản dựng thử dùng 02 giá trị SRS liệt kê.',
      'Cần BA xác nhận: lệ phí 80.000 VNĐ lấy theo trang Website cho cả ba loại thông báo; SRS chỉ ghi tính theo biểu phí.',
      'Cần BA xác nhận: UC347 Tra cứu hồ sơ đăng ký thông báo xử lý chưa có mô tả riêng trong SRS. Màn II.09-14 dựng theo SRS Quản lý yêu cầu đã đăng ký (bộ lọc, trạng thái, thao tác theo trạng thái) và giao dịch của UC (hiển thị mặc định, tra cứu theo tham số, sắp xếp, kết xuất ra tệp).'],
    man: [
      { ma: 'II.09-01', ten: 'Thông báo xử lý tài sản bảo đảm: chọn việc cần làm', uc: 'UC344, UC345, UC346, UC347', them: true, cha: 'II.04-01',
        ghi: ['Bổ sung cho mobile: điểm vào chung của 04 tính năng. Ba việc đăng ký mở MH01 (II.09-02) với Loại thông báo chọn sẵn; tra cứu mở II.09-14.',
          'Mở từ chi tiết hồ sơ (phần II.10) với hồ sơ gốc đã chọn (MB.tt.hoSoGoc): hiện thẻ hồ sơ gốc, MH01 điền sẵn số đăng ký; người dùng vẫn nhập mã PIN theo SRS.'],
        ve: function (tt) {
          var g = tt.hoSoGoc;
          return khung({ nav: nav({ tieuDe: 'Thông báo xử lý tài sản', lui: '' }),
            body: (g ? nhom('Hồ sơ gốc đã chọn', [kv('Số đăng ký', g.soDK || ''), kv('Loại hồ sơ', g.loai || '')]) : '') +
              nhom('Chọn việc cần thực hiện', [
                dong({ ic: 'fa-file-circle-plus', mau: '#1E3A8A', chu: 'Đăng ký thông báo xử lý tài sản bảo đảm', phu: 'Thông báo lần đầu, từ hồ sơ đã đăng ký hoặc tài sản chưa đăng ký biện pháp bảo đảm', cls: 'vc-0' }),
                dong({ ic: 'fa-pen-to-square', mau: '#0E7490', chu: 'Đăng ký thay đổi thông báo xử lý tài sản bảo đảm', phu: 'Bổ sung, rút tài sản hoặc sửa thông tin xử lý tài sản', cls: 'vc-1' }),
                dong({ ic: 'fa-file-circle-xmark', mau: '#DC2626', chu: 'Xóa đăng ký thông báo xử lý tài sản bảo đảm', phu: 'Xóa thông báo xử lý tài sản bảo đảm đang có hiệu lực', cls: 'vc-2' }),
                dong({ ic: 'fa-magnifying-glass', mau: '#047857', chu: 'Tra cứu hồ sơ đăng ký thông báo xử lý tài sản bảo đảm', phu: 'Tìm kiếm, theo dõi và kết xuất hồ sơ đã lập', cls: 'vc-3' })
              ], 'Thông báo xử lý tài sản bảo đảm do bên nhận bảo đảm hoặc chi nhánh của pháp nhân, người đại diện đăng ký.') });
        },
        bam: [
          ['.vc-0', null, function () { MB.tt.tbxl = { loai: 0, nguon: 0, so: MB.tt.hoSoGoc ? MB.tt.hoSoGoc.soDK : '' }; MB.xoaGt('II.09-02'); MB.di('II.09-02'); }, 'Đăng ký thông báo', 'II.09-02 với Thông báo lần đầu'],
          ['.vc-1', null, function () { MB.tt.tbxl = { loai: 1, so: MB.tt.hoSoGoc ? MB.tt.hoSoGoc.soDK : '' }; MB.xoaGt('II.09-02'); MB.di('II.09-02'); }, 'Đăng ký thay đổi', 'II.09-02 với Thông báo thay đổi'],
          ['.vc-2', null, function () { MB.tt.tbxl = { loai: 2, so: MB.tt.hoSoGoc ? MB.tt.hoSoGoc.soDK : '' }; MB.xoaGt('II.09-02'); MB.di('II.09-02'); }, 'Xóa đăng ký', 'II.09-02 với Xóa Thông báo'],
          ['.vc-3', null, 'II.09-14', 'Tra cứu hồ sơ']
        ] },

      { ma: 'II.09-02', ten: 'Chọn loại thông báo và tra cứu hồ sơ', uc: 'UC344, UC345, UC346', cha: 'II.09-01',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH01. Loại thông báo: «Thông báo lần đầu» (mặc định), «Thông báo thay đổi», «Xóa Thông báo». Nguồn tài sản chỉ hiện khi Thông báo lần đầu; mặc định «Từ hồ sơ BPBĐ đã đăng ký».',
          'Số đăng ký lần đầu và Mã số PIN bảo mật (ẩn ký tự, nút con mắt) hiện và bắt buộc khi cần tra cứu hồ sơ; ẩn khi Thông báo lần đầu với nguồn «Tài sản chưa đăng ký BPBĐ».',
          'Bỏ trống: [MSG-ERR-VAL-001] dưới ô. Lỗi nghiệp vụ ở khung đỏ đầu form, theo thứ tự: [MSG-ERR-DK-001] sai số đăng ký hoặc PIN; [MSG-ERR-DK-002] chưa hoàn thành; [MSG-ERR-DK-018] đã xóa đăng ký; [MSG-ERR-DK-019] đã hủy toàn phần; [MSG-ERR-DK-003] tạm dừng, ngăn chặn; [MSG-ERR-DK-004] có hồ sơ liên quan chưa duyệt; lần đầu mà đã có thông báo [MSG-ERR-DK-006]; thay đổi, xóa mà chưa có thông báo [MSG-ERR-DK-007]; thông báo đã xóa [MSG-ERR-DK-028].',
          '«Hủy»: về Trang chủ (II.03-01). «Tiếp tục» hợp lệ: lần đầu đã đăng ký sang II.09-03; lần đầu chưa đăng ký sang II.09-05; thay đổi sang II.09-09; xóa sang II.09-12.',
          'Khác Website: nguồn tài sản trình bày dạng nhóm lựa chọn có dòng mô tả dưới tên lựa chọn.'],
        ve: manMh01, sau: sauMh01,
        bam: [['.btn', 'Tiếp tục', tiepMh01, '«Tiếp tục»', 'kiểm tra rồi sang màn nhập liệu theo loại thông báo'], ['.btn', 'Hủy', 'II.03-01', '«Hủy»']] },

      { ma: 'II.09-03', ten: 'Thông báo lần đầu: thông tin chung (tài sản đã đăng ký)', uc: 'UC344', cha: 'II.09-02',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 lần đầu, các khối I đến V. Người yêu cầu đăng ký: «Bên nhận bảo đảm» hoặc «Chi nhánh của pháp nhân, người đại diện»; chọn giá trị sau thì hiện và bắt buộc tải lên tài liệu chứng minh (PDF, tối đa 20MB, [MSG-ERR-FILE-001], [MSG-ERR-FILE-002]).',
          'Khối II, III, IV, V lấy theo hồ sơ gốc, chỉ đọc; tiêu đề khối III, IV đổi theo Loại biện pháp (Thế chấp: Bên thế chấp, Bên nhận thế chấp). Cơ quan tiếp nhận mặc định theo hồ sơ gốc, cho phép đổi. «Xem hồ sơ gốc» mở tệp PDF văn bản chứng nhận.',
          '«Lưu nháp»: cần chọn Người yêu cầu đăng ký, nếu chưa thì báo câu của SRS dưới ô; thành công báo «Lưu nháp hồ sơ thành công!». Hồ sơ mở bằng «Cập nhật» từ danh sách: góc phải là «Hủy» (về danh sách hồ sơ), nút cuối của phần Tài sản xử lý là «Cập nhật», hợp lệ thì báo «Cập nhật thông tin hồ sơ thành công.» và về danh sách.',
          'Khác Website: MH02 chia thành 02 phần đi tuần tự (thông tin chung, tài sản xử lý) theo thanh bước; thanh đáy có «Quay lại», «Tiếp tục»; «Lưu nháp» đặt ở góc phải thanh tiêu đề.'],
        ve: function (tt) {
          var tb = tt.tbxl || {}, h = hsCua(tb), so = tb.so || h.so;
          return khung({ nav: navNhap('Thông báo lần đầu', tb),
            body: buocLd(0) + nguoiYc(tb) +
              muc('Thông tin hồ sơ gốc', 'fa-folder-open') +
              nhom('', [kv('Nguồn tài sản', NGUON[0]), kv('Trường hợp đăng ký', LOAI_DK[0]), kv('Số đăng ký lần đầu', so), kv('Thời điểm đăng ký lần đầu', h.tg), kv('Thời điểm có hiệu lực', h.hl), rowGoc()]) +
              muc('Bên thế chấp', 'fa-building') + nhom('', h.bbd.map(dongBen)) +
              muc('Bên nhận thế chấp', 'fa-building-columns') + nhom('', h.bnbd.map(dongBen)) +
              khoiThongTinChung(h, tb.cq),
            duoi: nutNhap() });
        },
        sau: function (scr) { ganNguoiYc(scr); },
        bam: [
          ['.btn', 'Tiếp tục', function () {
            var scr = MB.scr(); boLoi();
            if (!MB.kiem() || !kiemPdf(scr)) return;
            var tb = tb0(MB.tt); docNyc(scr, tb); tb.cq = MB.giaTri('Cơ quan tiếp nhận');
            MB.di('II.09-04');
          }, '«Tiếp tục»', 'II.09-04 Tài sản xử lý'],
          ['.t-lk', '?Lưu nháp', function () { luuNhap(MB.scr(), true); }, '«Lưu nháp»', 'lưu nháp hồ sơ'],
          ['.t-lk', '?Hủy', huyNhap, '«Hủy» (cập nhật hồ sơ nháp)', 'II.09-14 danh sách hồ sơ'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»'],
          ['.xem-goc', null, function () { xemGoc(hsCua(MB.tt.tbxl).so); }, 'Xem hồ sơ gốc', 'xem tệp PDF']
        ] },

      { ma: 'II.09-04', ten: 'Thông báo lần đầu: tài sản xử lý (tài sản đã đăng ký)', uc: 'UC344', cha: 'II.09-03',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 lần đầu, khối VI. Tài sản của hồ sơ gốc nhóm theo Loại tài sản, mỗi tài sản có ô «Tích chọn thông báo». «Tìm kiếm» trong nhóm mở bảng lọc nhanh: nhóm có số khung gồm Tên phương tiện, Số khung, Số máy, Biển số; nhóm tàu cá, phương tiện đường thủy, đường sắt gồm Tên phương tiện/Nhãn hiệu, Tên/Họ tên chủ phương tiện, Số đăng ký, Cơ quan cấp giấy chứng nhận. So khớp gần đúng, không phân biệt chữ hoa, chữ thường và dấu; lọc không đổi trạng thái tích chọn.',
          'Cách nhập thông tin xử lý tài sản: «Áp dụng chung cho tất cả tài sản được chọn» (mặc định) hoặc «Nhập riêng theo từng Loại tài sản xử lý». Khối Thông tin xử lý chỉ hiện khi đã tích ít nhất 01 tài sản; nhập riêng thì mỗi nhóm có tài sản được tích một khối «Thông tin xử lý tài sản của [Tên nhóm]». Đổi sang nhập riêng thì dữ liệu khối chung được chép sang các khối riêng còn trống.',
          'Lý do xử lý, Thời gian xử lý, Địa điểm xử lý bắt buộc ([MSG-ERR-VAL-001]). Chưa tích tài sản: [MSG-ERR-DK-025] ở khung đỏ đầu màn. Thời gian xử lý nhỏ hơn ngày hiện tại: [MSG-ERR-DK-026] dưới ô. Tài sản đang thuộc tiến trình xử lý khác: [MSG-ERR-DK-027] ở khung đỏ.',
          '«Tiếp tục» hợp lệ sang II.09-08 Xem lại. «Lưu nháp» như II.09-03.'],
        ve: function (tt) {
          var tb = tt.tbxl || {}, d = dsTheoNhom(hsCua(tb).ts, tb.chon, true);
          return khung({ nav: navNhap('Tài sản xử lý', tb),
            body: buocLd(1) + khungLoi() + muc('Danh sách tài sản xử lý', 'fa-list-check') +
              d.html + phanXuLy(d.nhomCo, tb.cach, tb.xl),
            duoi: nutNhap(tb) });
        },
        sau: function (scr) { ganXl(scr, function () { MB.tt.tbxl && (MB.tt.tbxl.cach = cachChon(scr)); }); },
        bam: BAM_LOC.concat([
          ['.btn', '?Tiếp tục', tiepTs, '«Tiếp tục»', 'II.09-08 Xem lại'],
          ['.btn', '?Cập nhật', tiepTs, '«Cập nhật» (cập nhật hồ sơ nháp)', 'kiểm tra, lưu, về danh sách hồ sơ'],
          ['.t-lk', '?Lưu nháp', function () { luuNhap(MB.scr(), false); }, '«Lưu nháp»', 'lưu nháp hồ sơ'],
          ['.t-lk', '?Hủy', huyNhap, '«Hủy» (cập nhật hồ sơ nháp)', 'II.09-14 danh sách hồ sơ'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ]) },

      { ma: 'II.09-05', ten: 'Thông báo lần đầu: thông tin chung (tài sản chưa đăng ký)', uc: 'UC344', cha: 'II.09-02',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 lần đầu với nguồn «Tài sản chưa đăng ký BPBĐ»: nhập mới theo cấu trúc Đăng ký mới biện pháp bảo đảm; khối I giống II.09-03; không hiển thị Loại hình giao dịch, Loại biện pháp, Loại hợp đồng.',
          'Bên bảo đảm, Bên nhận bảo đảm: SRS quy định nhập theo cấu trúc Đăng ký mới nên dùng lại màn II.04-05 Kê khai chủ thể (Loại chủ thể [DM_06], tra cứu, quét mã QR căn cước, kiểm trùng, đối chiếu dân cư, «Thêm người đăng ký là bên nhận bảo đảm»); thêm xong quay về màn này, thẻ có «Sửa», «Xóa».',
          'Khối V: Cơ quan tiếp nhận [DM_08], Số hợp đồng, Ngày có hiệu lực của hợp đồng (bắt buộc); Giá trị khoản vay hoặc nghĩa vụ, Quy mô [DM_12], Chủ doanh nghiệp là nữ giới? (không bắt buộc).',
          'Khác Website: mỗi bên được nhập ở màn riêng thay cho biểu mẫu nằm trên trang. Danh sách bên bảo đảm hoặc bên nhận bảo đảm trống khi bấm «Tiếp tục» thì báo [MSG-ERR-VAL-001] dưới mục.',
          'Cần BA xác nhận: SRS chưa nêu thông điệp khi chưa có bên bảo đảm hoặc bên nhận bảo đảm nào trong danh sách.'],
        ve: function (tt) {
          var tb = coTb(tt), hd = tb.hd || {}; tt.dkCho = tb.dk;
          function ds(loai) { return tb.dk[loai].map(function (b, i) { return MB.phieuDK.theBen(b, i, loai); }).join(''); }
          return khung({ nav: navNhap('Thông báo lần đầu', tb),
            body: buocLd(0) + nguoiYc(tb) +
              muc('Thông tin hồ sơ', 'fa-folder-open') + nhom('', [kv('Nguồn tài sản', NGUON[1]), kv('Trường hợp đăng ký', LOAI_DK[0])]) +
              '<div class="k-bbd">' + muc('Bên bảo đảm', 'fa-building') +
                  ds('bb') + '<div class="btn-de c-bbd"><i class="fa-solid fa-plus"></i>Thêm bên bảo đảm</div></div>' +
              '<div class="k-bnbd">' + muc('Bên nhận bảo đảm', 'fa-building-columns') +
                  ds('nb') + '<div class="btn-de c-bnbd"><i class="fa-solid fa-plus"></i>Thêm bên nhận bảo đảm</div></div>' +
              muc('Thông tin chung và nghĩa vụ được bảo đảm', 'fa-file-signature') +
              truong('Cơ quan tiếp nhận', tb.cq || CQ[0], { bb: 1, ds: CQ, nguon: 'Danh mục Trung tâm giao dịch bảo đảm' }) +
              truong('Số hợp đồng', hd.soHD || '', { bb: 1, ph: 'Nhập số hợp đồng hoặc «Không số»' }) +
              truong('Ngày có hiệu lực của hợp đồng', hd.ngayHD || '', { bb: 1, ngay: 1 }) +
              truong('Giá trị khoản vay hoặc nghĩa vụ (VNĐ)', hd.gtri || '', { so: 1, ph: 'Nhập giá trị' }) +
              truong('Quy mô', hd.quyMo || '', { ds: QUY_MO, ph: 'Chọn quy mô', nguon: 'Danh mục Quy mô bên bảo đảm' }) + oTich('Chủ doanh nghiệp là nữ giới?', !!hd.nu),
            duoi: nutNhap() });
        },
        sau: function (scr) { ganNguoiYc(scr); },
        bam: [
          ['.c-bbd', null, function () { moBen('bb', -1); }, '«Thêm bên bảo đảm»', 'II.04-05 Kê khai chủ thể'],
          ['.c-bnbd', null, function () { moBen('nb', -1); }, '«Thêm bên nhận bảo đảm»', 'II.04-05 Kê khai chủ thể'],
          ['.ben-sua', '?', function (el) { moBen(loaiBen(el), +el.dataset.i); }, '«Sửa» trên thẻ chủ thể', 'II.04-05 với dữ liệu của chủ thể'],
          ['.ben-xoa', '?', xoaBen, '«Xóa» trên thẻ chủ thể', 'hộp xác nhận xóa'],
          ['.btn', 'Tiếp tục', function () {
            var scr = MB.scr(); boLoi();
            var tb = coTb(MB.tt), ok = MB.kiem() && MB.kiemDai([['Số hợp đồng', 100]], scr);
            [['bb', '.k-bbd'], ['nb', '.k-bnbd']].forEach(function (p) {
              if (!tb.dk[p[0]].length) { ok = false; var k = scr.querySelector(p[1]); if (!k.querySelector('.er')) k.insertAdjacentHTML('beforeend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Đây là trường bắt buộc</div>'); }
            });
            if (!ok || !kiemPdf(scr)) return;
            docNyc(scr, tb); tb.cq = MB.giaTri('Cơ quan tiếp nhận');
            tb.hd = { soHD: esc(MB.giaTri('Số hợp đồng')), ngayHD: MB.giaTri('Ngày có hiệu lực của hợp đồng'), gtri: MB.giaTri('Giá trị khoản vay hoặc nghĩa vụ (VNĐ)'), quyMo: MB.giaTri('Quy mô'), nu: !!scr.querySelector('.body > .ck .fa-square-check') };
            MB.di('II.09-06');
          }, '«Tiếp tục»', 'II.09-06 Tài sản bảo đảm'],
          ['.t-lk', '?Lưu nháp', function () { luuNhap(MB.scr(), true); }, '«Lưu nháp»', 'lưu nháp hồ sơ'],
          ['.t-lk', '?Hủy', huyNhap, '«Hủy» (cập nhật hồ sơ nháp)', 'II.09-14 danh sách hồ sơ'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ] },

      { ma: 'II.09-06', ten: 'Thông báo lần đầu: tài sản bảo đảm (tài sản chưa đăng ký)', uc: 'UC344', cha: 'II.09-05',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 lần đầu, khối VI với nguồn «Tài sản chưa đăng ký BPBĐ»: tiêu đề «Tài sản bảo đảm», tài sản nhập mới, không có ô tích chọn; mọi tài sản trong danh sách đều đưa vào thông báo.',
          '«Thêm tài sản bảo đảm» mở II.09-07; biểu tượng thùng rác gỡ tài sản sau khi xác nhận. Cách nhập và khối Thông tin xử lý giống II.09-04, nhóm theo Loại tài sản đã nhập.',
          'Chưa có tài sản: [MSG-ERR-DK-025] ở khung đỏ đầu màn. Thời gian xử lý nhỏ hơn ngày hiện tại: [MSG-ERR-DK-026]. Hợp lệ sang II.09-08.'],
        ve: function (tt) {
          var tb = coTb(tt), ts = tsPhieu(tb.dk), d = dsTheoNhom(ts, null, false);
          return khung({ nav: navNhap('Tài sản bảo đảm', tb),
            body: buocLd(1) + khungLoi() + muc('Tài sản bảo đảm', 'fa-list-check') +
              (ts.length ? d.html : trongKq('Chưa có tài sản bảo đảm trong danh sách.', 'fa-box-open')) +
              '<div class="btn-de c-them-ts"><i class="fa-solid fa-plus"></i>' + (ts.length ? 'Thêm, sửa tài sản bảo đảm' : 'Thêm tài sản bảo đảm') + '</div>' +
              (ts.length ? phanXuLy(d.nhomCo, tb.cach, tb.xl) : ''),
            duoi: nutNhap(tb) });
        },
        sau: function (scr) {
          ganXl(scr, function () { if (MB.tt.tbxl) MB.tt.tbxl.cach = cachChon(scr); });
          [].forEach.call(scr.querySelectorAll('.xoa-ts'), function (x) {
            x.addEventListener('click', function (e) {
              e.stopPropagation(); var i = +x.closest('.ts-the').dataset.i;
              MB.hoi('Xóa tài sản?', 'Tài sản sẽ được gỡ khỏi danh sách tài sản bảo đảm.', [['Hủy bỏ'], ['Xóa', 'do', function () { var tb = MB.tt.tbxl; tb.xl = docXl(scr); goTs(tb.dk, tsPhieu(tb.dk)[i].src); MB.xoaGt(); MB.ve(); }]]);
            });
          });
        },
        bam: BAM_LOC.concat([
          ['.c-them-ts', null, function () { var scr = MB.scr(), tb = coTb(MB.tt); if (scr.querySelector('.k-chung')) { tb.xl = docXl(scr); tb.cach = cachChon(scr); } MB.xoaGt(); moTs('ld'); }, '«Thêm tài sản bảo đảm»', 'II.09-07 Tài sản bảo đảm'],
          ['.btn', '?Tiếp tục', tiepTs, '«Tiếp tục»', 'II.09-08 Xem lại'],
          ['.btn', '?Cập nhật', tiepTs, '«Cập nhật» (cập nhật hồ sơ nháp)', 'kiểm tra, lưu, về danh sách hồ sơ'],
          ['.t-lk', '?Lưu nháp', function () { luuNhap(MB.scr(), false); }, '«Lưu nháp»', 'lưu nháp hồ sơ'],
          ['.t-lk', '?Hủy', huyNhap, '«Hủy» (cập nhật hồ sơ nháp)', 'II.09-14 danh sách hồ sơ'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ]) },

      { ma: 'II.09-07', ten: 'Kê khai tài sản bảo đảm', uc: 'UC344, UC345', cha: 'II.09-06',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản quy định tài sản chưa đăng ký và tài sản bổ sung mới nhập theo cấu trúc Đăng ký mới biện pháp bảo đảm; màn này dùng lại khối Tài sản bảo đảm của II.04-07 (đủ 07 loại tài sản [DM_07], các ô, bộ lọc, nhập từ tệp Excel và thông báo lỗi như Đăng ký mới).',
          'Một lần kê khai được một hoặc nhiều loại tài sản. «Lưu» hợp lệ thì trả về màn đã mở: II.09-06 (thông báo lần đầu) hoặc II.09-10 (thay đổi thông báo).'],
        ve: manThemTs, sau: function (scr) { MB.phieuDK.sau(scr); },
        bam: MB.phieuDK.bam.concat([['.bb .btn', 'Lưu', function () { MB.phieuDK.luu(function () { MB.lui(); }); }, '«Lưu»', 'kiểm tra, lưu tài sản rồi quay lại']]) },

      { ma: 'II.09-08', ten: 'Thông báo lần đầu: xem lại', uc: 'UC344', cha: 'II.09-04',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH03 Xem trước lần đầu (mobile gọi là Xem lại): chỉ đọc các khối I đến VI; khối I hiện Người yêu cầu đăng ký, tài liệu chứng minh (nếu có), Họ và tên theo tài khoản; khối VI chỉ gồm tài sản được chọn và Thông tin xử lý chung hoặc riêng.',
          '«Gửi đăng ký»: kiểm tra lại các điều kiện của MH01, MH02; hợp lệ thì lưu hồ sơ «Chờ thanh toán», Nguồn tiếp nhận «Trực tuyến», chuyển sang Thanh toán trực tuyến (TT-01). Thanh toán thành công: hồ sơ «Chờ duyệt»; nguồn «Tài sản chưa đăng ký BPBĐ» được cấp Số thông báo xử lý và mã PIN mới, nguồn đã đăng ký không cấp PIN mới.',
          '«Sửa» ở tiêu đề mỗi phần mở đúng phần đó; «Tiếp tục» ở phần đó đi tiếp theo thứ tự rồi quay về màn này. «Quay lại»: về phần trước, giữ dữ liệu đã nhập.'],
        ve: function (tt) {
          var tb = tt.tbxl || { loai: 0, nguon: 0, so: HS.so, nyc: NYC[0], cq: CQ[0], chon: [1, 1, 0], cach: 0, xl: { chung: XL_MAU } }, moi = tb.nguon === 1, h = hsCua(tb), sp = moi ? 'II.09-05' : 'II.09-03';
          if (moi) tb = coTb(tt);
          var ts = moi ? tsPhieu(tb.dk) : h.ts.filter(function (t, i) { return (tb.chon || [1, 1, 0])[i]; }), hd = tb.hd || {};
          return khung({ nav: nav({ tieuDe: 'Xem lại', lui: '' }),
            body: buocLd(2) +
              xemNyc(tb, sp) +
              nhom('Thông tin hồ sơ', [kv('Nguồn tài sản', NGUON[moi ? 1 : 0]), kv('Trường hợp đăng ký', LOAI_DK[0])].concat(moi ? [] : [kv('Số đăng ký lần đầu', tb.so || h.so), kv('Thời điểm đăng ký lần đầu', h.tg), kv('Thời điểm có hiệu lực', h.hl), rowGoc()])) +
              theBen(moi ? 'Bên bảo đảm' + sua(sp) : 'Bên thế chấp', moi ? benPhieu(tb.dk, 'bb') : h.bbd) + theBen(moi ? 'Bên nhận bảo đảm' + sua(sp) : 'Bên nhận thế chấp', moi ? benPhieu(tb.dk, 'nb') : h.bnbd) +
              (moi ? nhom('Thông tin chung và nghĩa vụ được bảo đảm' + sua(sp), [kv('Cơ quan tiếp nhận', tb.cq || CQ[0]), kv('Số hợp đồng', hd.soHD || ''), kv('Ngày có hiệu lực của hợp đồng', hd.ngayHD || '')]
                .concat(hd.gtri ? [kv('Giá trị khoản vay hoặc nghĩa vụ (VNĐ)', tien(hd.gtri))] : []).concat(hd.quyMo ? [kv('Quy mô', hd.quyMo)] : []).concat([kv('Chủ doanh nghiệp là nữ giới?', hd.nu ? 'Có' : 'Không')]))
                : khoiThongTinChung(h, tb.cq || CQ[0], true, sp)) +
              nhom((moi ? 'Tài sản bảo đảm' : 'Danh sách tài sản xử lý') + sua(moi ? 'II.09-06' : 'II.09-04'), ts.map(dongTs)) + xlXem(tb.cach, tb.xl || { chung: XL_MAU }, nhomCua(ts)) + khoiTien(),
            duoi: btn('Quay lại', 't') + btn('Gửi đăng ký', 'f') });
        },
        bam: [
          ['.sua', '?', function (el) { MB.di(el.dataset.toi); }, '«Sửa» ở từng phần', 'mở đúng phần cần sửa'],
          ['.xem-goc', '?', function () { xemGoc(hsCua(MB.tt.tbxl).so); }, 'Xem hồ sơ gốc', 'xem tệp PDF'],
          ['.btn', 'Gửi đăng ký', function () { thanhToan('TBXL-2026-000318', 'Đăng ký thông báo xử lý tài sản bảo đảm', LOAI_DK[0], (MB.tt.tbxl || {}).nguon === 1 ? '' : hsCua(MB.tt.tbxl).so, 1, (MB.tt.tbxl || {}).nguon === 1); }, '«Gửi đăng ký»', 'TT-01 Thanh toán trực tuyến'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ] },

      { ma: 'II.09-09', ten: 'Thay đổi thông báo: thông tin chung', uc: 'UC345', cha: 'II.09-02',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 thay đổi, khối I đến V. Khối I: Người yêu cầu đăng ký điền sẵn theo thông báo gốc, chọn lại được; «Chi nhánh của pháp nhân, người đại diện» thì tải lên tài liệu chứng minh. Khối II chỉ đọc: Nguồn «Từ thông báo xử lý tài sản đã đăng ký», Trường hợp «Thay đổi thông báo xử lý tài sản bảo đảm», Số thông báo xử lý lần đầu, Số đăng ký lần đầu, Thời điểm đăng ký lần đầu, Thời điểm có hiệu lực, Xem hồ sơ gốc.',
          'Khối III, IV, V chỉ đọc, trừ Cơ quan tiếp nhận; đổi khác giá trị đã đăng ký thì hiện nhãn «Sửa thông tin» và giá trị trước khi sửa. «Lưu nháp» báo «Lưu nháp hồ sơ thành công!». «Tiếp tục» sang II.09-10.'],
        ve: function (tt) {
          var td = tt.tbxlTd || {};
          return khung({ nav: navNhap('Thay đổi thông báo'),
            body: buocLd(0) + nguoiYc({ nyc: td.nyc || NYC[0], tepCm: td.tepCm }) +
              muc('Thông tin thông báo xử lý', 'fa-folder-open') +
              nhom('', [kv('Nguồn tài sản', NGUON_TB), kv('Trường hợp đăng ký', LOAI_DK[1]), kv('Số thông báo xử lý lần đầu', TB.soTb), kv('Số đăng ký lần đầu', TB.so),
                kv('Thời điểm đăng ký lần đầu', TB.tg), kv('Thời điểm có hiệu lực', TB.hl), rowGoc()]) +
              muc('Bên thế chấp', 'fa-building') + nhom('', TB.bbd.map(dongBen)) + muc('Bên nhận thế chấp', 'fa-building-columns') + nhom('', TB.bnbd.map(dongBen)) +
              khoiThongTinChung(TB, td.cq),
            duoi: nutNhap() });
        },
        sau: function (scr) {
          ganNguoiYc(scr);
          var fl = timO('Cơ quan tiếp nhận', scr), ip = fl.querySelector('.ip');
          function doi() { [].forEach.call(fl.querySelectorAll('.nhan-cq, .hint.cu'), function (x) { x.remove(); }); if (gtIp(ip) !== CQ[0]) fl.insertAdjacentHTML('beforeend', '<div class="nhan-cq" style="margin-top:6px">' + the('Sửa thông tin') + '</div>' + giaTriCu(CQ[0])); }
          ip.addEventListener('mb-doi', doi); doi();
        },
        bam: [
          ['.btn', 'Tiếp tục', function () { var scr = MB.scr(), td = td0(MB.tt); boLoi(); if (!MB.kiem() || !kiemPdf(scr)) return; docNyc(scr, td); td.cq = MB.giaTri('Cơ quan tiếp nhận'); MB.di('II.09-10'); }, '«Tiếp tục»', 'II.09-10 Tài sản xử lý'],
          ['.t-lk', 'Lưu nháp', function () { luuNhap(MB.scr(), true); }, '«Lưu nháp»', 'lưu nháp hồ sơ'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»'],
          ['.xem-goc', null, function () { xemGoc(TB.so); }, 'Xem hồ sơ gốc', 'xem tệp PDF']
        ] },

      { ma: 'II.09-10', ten: 'Thay đổi thông báo: tài sản xử lý', uc: 'UC345', cha: 'II.09-09',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 thay đổi, khối VI và VII. Tài sản của hồ sơ gốc có ô tích; tài sản đang thuộc thông báo được tích sẵn. Nhãn biến động chỉ hiện trên màn này: «Bổ sung xử lý» (xanh) khi tích thêm tài sản, «Rút khỏi thông báo» (đỏ) khi bỏ tích tài sản đang thuộc thông báo, «Sửa thông tin» (cam) ở Cách nhập thông tin xử lý và khối Thông tin xử lý có giá trị khác bản đã đăng ký, kèm giá trị trước khi sửa. Bộ lọc nhanh trong nhóm như II.09-04.',
          '«Thêm tài sản bổ sung mới» mở II.09-07; tài sản thêm mới có nhãn «Bổ sung xử lý». Cách nhập và khối Thông tin xử lý điền sẵn theo thông báo đã đăng ký; đổi sang nhập riêng thì chép dữ liệu khối chung sang khối riêng.',
          'Lịch sử thay đổi thông báo gồm lần đăng ký đầu và các lần thay đổi: Số đăng ký thay đổi, Thời điểm đăng ký (dd/mm/yyyy hh:mm), Người thực hiện, Nội dung thay đổi.',
          'Bỏ tích hết tài sản: [MSG-ERR-DK-025]. Thời gian xử lý nhỏ hơn ngày hiện tại: [MSG-ERR-DK-026]. Hợp lệ sang II.09-11.',
          'Cần BA xác nhận: nút «Thêm tài sản bổ sung mới» áp dụng cho mọi nguồn tài sản hay chỉ thông báo có nguồn Tài sản chưa đăng ký BPBĐ; bản dựng thử hiển thị cho mọi nguồn.'],
        ve: function (tt) {
          var td = tt.tbxlTd || { chon: [1, 1, 0], cach: 0, xl: { chung: TB.xl } }, ts = dsTd(td), chon = (td.chon || [1, 1, 0]).slice();
          ts.forEach(function (t, i) { if (chon[i] === undefined) chon[i] = 1; });
          var d = dsTheoNhom(ts, chon, true);
          return khung({ nav: navNhap('Tài sản xử lý'),
            body: buocLd(1) + khungLoi() + muc('Danh sách tài sản xử lý', 'fa-list-check') + d.html +
              '<div class="btn-de c-them-ts"><i class="fa-solid fa-plus"></i>Thêm tài sản bổ sung mới</div>' +
              phanXuLy(d.nhomCo, td.cach, td.xl || { chung: TB.xl }) +
              TB.ls.map(function (l, i) { return nhom(i ? '' : 'Lịch sử thay đổi thông báo', [kv('Số đăng ký thay đổi', l[0]), kv('Thời điểm đăng ký', l[1]), kv('Người thực hiện', l[2]), kv('Nội dung thay đổi', l[3])]); }).join('<div style="height:10px"></div>'),
            duoi: nutNhap() });
        },
        sau: function (scr) { ganXl(scr, function () { nhanTd(scr); if (MB.tt.tbxlTd) MB.tt.tbxlTd.cach = cachChon(scr); }); },
        bam: BAM_LOC.concat([
          ['.c-them-ts', null, function () {
            var td = td0(MB.tt); td.chon = tsDangChon(MB.scr()).slice(0, TB.ts.length); td.xl = docXl(MB.scr()); td.cach = cachChon(MB.scr());
            MB.xoaGt(); moTs('td');
          }, '«Thêm tài sản bổ sung mới»', 'II.09-07 Kê khai tài sản bảo đảm'],
          ['.btn', 'Tiếp tục', function () {
            var scr = MB.scr(); datLoi(''); boLoi();
            var chon = tsDangChon(scr);
            if (chon.indexOf(true) < 0) { datLoi(L.itNhat); return; }
            if (!kiemXl(scr)) return;
            var td = td0(MB.tt); td.chon = chon; td.cach = cachChon(scr); td.xl = docXl(scr);
            MB.di('II.09-11');
          }, '«Tiếp tục»', 'II.09-11 Xem lại'],
          ['.t-lk', 'Lưu nháp', function () { MB.bao('Lưu nháp hồ sơ thành công!'); }, '«Lưu nháp»', 'lưu nháp hồ sơ'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ]) },

      { ma: 'II.09-11', ten: 'Thay đổi thông báo: xem lại', uc: 'UC345', cha: 'II.09-10',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH03 Xem trước thay đổi (mobile gọi là Xem lại): chỉ đọc; danh sách tài sản sau thay đổi và Thông tin xử lý, không hiển thị nhãn biến động.',
          '«Gửi đăng ký»: lưu hồ sơ «Chờ thanh toán», chuyển sang Thanh toán trực tuyến (TT-01) với Loại hình giao dịch «Đăng ký thay đổi thông báo xử lý tài sản bảo đảm». «Quay lại» giữ dữ liệu.'],
        ve: function (tt) {
          var td = tt.tbxlTd || { chon: [1, 1, 0], cach: 0, xl: { chung: TB.xl } }, ts = dsTd(td).filter(function (t, i) { var c = (td.chon || [1, 1, 0])[i]; return c === undefined ? true : c; });
          return khung({ nav: nav({ tieuDe: 'Xem lại', lui: '' }),
            body: buocLd(2) + xemNyc(td, 'II.09-09') +
              nhom('Thông tin thông báo xử lý', [kv('Nguồn tài sản', NGUON_TB), kv('Trường hợp đăng ký', LOAI_DK[1]), kv('Số thông báo xử lý lần đầu', TB.soTb), kv('Số đăng ký lần đầu', TB.so), kv('Thời điểm đăng ký lần đầu', TB.tg), kv('Thời điểm có hiệu lực', TB.hl), rowGoc()]) +
              theBen('Bên thế chấp', TB.bbd) + theBen('Bên nhận thế chấp', TB.bnbd) + khoiThongTinChung(TB, td.cq || CQ[0], true, 'II.09-09') +
              nhom('Danh sách tài sản xử lý' + sua('II.09-10'), ts.map(dongTs)) + xlXem(td.cach, td.xl || { chung: TB.xl }, nhomCua(ts)) + khoiTien(),
            duoi: btn('Quay lại', 't') + btn('Gửi đăng ký', 'f') });
        },
        bam: [
          ['.sua', '?', function (el) { MB.di(el.dataset.toi); }, '«Sửa» ở từng phần', 'mở đúng phần cần sửa'],
          ['.xem-goc', '?', function () { xemGoc(TB.so); }, 'Xem hồ sơ gốc', 'xem tệp PDF'],
          ['.btn', 'Gửi đăng ký', function () { thanhToan('TBXL-2026-000319', 'Đăng ký thay đổi thông báo xử lý tài sản bảo đảm', LOAI_DK[1], TB.soTb, 1); }, '«Gửi đăng ký»', 'TT-01 Thanh toán trực tuyến'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ] },

      { ma: 'II.09-12', ten: 'Xóa thông báo: thông tin xóa', uc: 'UC346', cha: 'II.09-02',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH02 xóa. Khối I nhập được: Người yêu cầu đăng ký (bắt buộc), tài liệu chứng minh khi chọn «Chi nhánh của pháp nhân, người đại diện». Khối II, III, IV chỉ đọc; khối II gồm Nguồn tài sản, Trường hợp «Xóa đăng ký thông báo xử lý tài sản bảo đảm», Số thông báo xử lý lần đầu, Số đăng ký lần đầu, Thời điểm đăng ký lần đầu, Thời điểm có hiệu lực.',
          'Khối V «Danh sách tài sản đang xử lý» và Thông tin xử lý chỉ đọc. Khối VI: Lý do xóa thông báo (không bắt buộc), Văn bản chứng minh đính kèm (PDF, không bắt buộc, tối đa 20MB, [MSG-ERR-FILE-001], [MSG-ERR-FILE-002]).',
          '«Quay lại»: về MH01. «Tiếp tục»: sang II.09-13 Xem lại.'],
        ve: function (tt) {
          var x = tt.tbxlXoa || {}, ts = TB.ts.filter(function (t) { return t.goc; });
          return khung({ nav: nav({ tieuDe: 'Xóa thông báo', lui: '' }),
            body: buocXoa(0) + nguoiYc(x) +
              nhom('Thông tin thông báo xử lý', ttXoa()) +
              theBen('Bên thế chấp', TB.bbd) + theBen('Bên nhận thế chấp', TB.bnbd) +
              nhom('Danh sách tài sản đang xử lý', ts.map(dongTs)) + xlXem(0, { chung: TB.xl }, [0]) +
              muc('Thông tin xóa thông báo', 'fa-file-circle-xmark') +
              truong('Lý do xóa thông báo', x.ly || '', { cao: 1, ph: 'Nhập lý do xóa thông báo' }) +
              '<div class="k-vb">' + khoiTep(x.tep ? [x.tep] : [], 'Văn bản chứng minh đính kèm (PDF)', { ghi: 'Chỉ chấp nhận tệp PDF. Dung lượng tệp tin tối đa 20MB.' }) + '</div>',
            duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
        },
        sau: function (scr) { ganNguoiYc(scr); },
        bam: [
          ['.btn', 'Tiếp tục', function () {
            var scr = MB.scr(); boLoi();
            if (!MB.kiem() || !MB.kiemDai([['Lý do xóa thông báo', 2000]], scr) || !kiemPdf(scr)) return;
            var n = scr.querySelector('.k-vb .kt-ds .r-n'), p = scr.querySelector('.k-vb .kt-ds .r-p');
            MB.tt.tbxlXoa = { loai: 2, ly: esc(MB.giaTri('Lý do xóa thông báo')), tep: n ? [n.textContent.trim(), p ? p.textContent.trim() : ''] : null };
            docNyc(scr, MB.tt.tbxlXoa);
            MB.di('II.09-13');
          }, '«Tiếp tục»', 'II.09-13 Xem lại'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ] },

      { ma: 'II.09-13', ten: 'Xóa thông báo: xem lại', uc: 'UC346', cha: 'II.09-12',
        ghi: ['Căn cứ: SRS Thông báo xử lý tài sản, MH03 Xem trước xóa (mobile gọi là Xem lại): chỉ đọc; khối V tiêu đề «Danh sách tài sản xử lý»; khối VI chỉ hiện khi có Lý do xóa hoặc văn bản chứng minh; bấm tên văn bản để xem.',
          '«Gửi đăng ký»: lưu hồ sơ «Chờ thanh toán», chuyển sang Thanh toán trực tuyến (TT-01) với Loại hình giao dịch «Xóa đăng ký thông báo xử lý tài sản bảo đảm». «Quay lại» giữ dữ liệu.'],
        ve: function (tt) {
          var x = tt.tbxlXoa || { ly: 'Bên bảo đảm đã hoàn thành nghĩa vụ trả nợ theo Hợp đồng tín dụng số 0218/2026/HĐTD-BIDV.', tep: ['Van_ban_xac_nhan_hoan_thanh_nghia_vu.pdf', '412 KB'] }, ts = TB.ts.filter(function (t) { return t.goc; });
          return khung({ nav: nav({ tieuDe: 'Xem lại', lui: '' }),
            body: buocXoa(1) + xemNyc(x, 'II.09-12') +
              nhom('Thông tin thông báo xử lý', ttXoa()) +
              theBen('Bên thế chấp', TB.bbd) + theBen('Bên nhận thế chấp', TB.bnbd) +
              nhom('Danh sách tài sản xử lý', ts.map(dongTs)) + xlXem(0, { chung: TB.xl }, [0]) +
              (x.ly || x.tep ? nhom('Thông tin xóa thông báo' + sua('II.09-12'), (x.ly ? [kv('Lý do xóa thông báo', x.ly)] : []).concat(x.tep ? [dongTep(x.tep, false)] : [])) : '') + khoiTien(),
            duoi: btn('Quay lại', 't') + btn('Gửi đăng ký', 'f') });
        },
        bam: [
          ['.sua', '?', function (el) { MB.di(el.dataset.toi); }, '«Sửa» ở từng phần', 'mở đúng phần cần sửa'],
          ['.btn', 'Gửi đăng ký', function () { thanhToan('TBXL-2026-000320', 'Xóa đăng ký thông báo xử lý tài sản bảo đảm', LOAI_DK[2], TB.soTb, 1); }, '«Gửi đăng ký»', 'TT-01 Thanh toán trực tuyến'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ] },

      { ma: 'II.09-14', ten: 'Tra cứu hồ sơ đăng ký thông báo xử lý', uc: 'UC347', cha: 'II.09-01',
        ghi: ['Căn cứ: giao dịch của UC347 (hiển thị mặc định, tra cứu theo tham số đơn hoặc kết hợp, sắp xếp, kết xuất ra tệp) và SRS Quản lý yêu cầu đã đăng ký: bộ lọc Số đăng ký, Tên bên bảo đảm, Người tạo, Từ ngày, Đến ngày, Trạng thái, Loại đăng ký.',
          'Mặc định hiện mọi hồ sơ thông báo xử lý của tài khoản, mới nhất trước. Ô tìm lọc ngay theo mã hồ sơ, số đăng ký, bên bảo đảm; thẻ chọn nhanh theo trạng thái. Biểu tượng bộ lọc mở bảng lọc: Từ ngày lớn hơn Đến ngày báo [MSG-ERR-VAL-007]; ngày lớn hơn ngày hiện tại báo câu của SRS; tìm xong báo «Tìm kiếm hoàn tất.»; không có kết quả hiện [MSG-INF-SYS-001].',
          'Biểu tượng ba chấm: sắp xếp mới nhất trước, cũ nhất trước, kết xuất ra tệp Excel (bảng chia sẻ của máy).',
          'Thao tác theo trạng thái: «Lưu nháp» có Cập nhật (II.09-03) và Xóa (hộp xác nhận «Xác nhận xóa hồ sơ»); «Chờ thanh toán» có nút «Thanh toán» (TT-01); «Hoàn thành» thông báo lần đầu có Xem chi tiết (II.10-02), Thay đổi thông báo, Yêu cầu cung cấp bản sao (II.08-01), Xóa thông báo; trạng thái khác mở chi tiết hồ sơ (II.10-02).'],
        ve: manTraHs,
        bam: [
          ['.nv-r .ni', null, function (el, i) {
            if (i === 0) { boLoc(); return; }
            MB.hanhDong('Sắp xếp và kết xuất', [
              ['Mới nhất trước', 'fa-arrow-down-wide-short', function () { MB.tt.tbxlSx = 0; MB.ve(); }],
              ['Cũ nhất trước', 'fa-arrow-up-wide-short', function () { MB.tt.tbxlSx = 1; MB.ve(); }],
              ['Kết xuất ra tệp Excel', 'fa-file-excel', function () { MB.chiaSe('Ket_qua_tra_cuu_thong_bao_xu_ly.xlsx'); }]
            ]);
          }, 'Biểu tượng bộ lọc, biểu tượng ba chấm', 'bảng lọc; sắp xếp và kết xuất'],
          ['.hs-nut .btn', '?Thanh toán', function (el) {
            var r = DS.filter(function (x) { return x.ma === el.closest('.card').dataset.ma; })[0];
            thanhToan(r.ma, 'Đăng ký thông báo xử lý tài sản bảo đảm', LOAI_DK[r.loai], r.so);
          }, '«Thanh toán» trên thẻ', 'TT-01 Thanh toán trực tuyến'],
          ['.card.vien', null, function (el) { moThe(el.dataset.ma); }, 'Thẻ hồ sơ', 'thao tác theo trạng thái']
        ],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { var loc = MB.tt.tbxlLoc = MB.tt.tbxlLoc || {}; loc.tt = CHIP[e.detail]; MB.ve(); }); } }
    ]
  });
})();
