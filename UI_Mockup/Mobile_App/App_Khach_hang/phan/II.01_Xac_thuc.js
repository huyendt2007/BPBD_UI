/* Phần II.01 Quản lý xác thực người dùng - Ứng dụng Khách hàng.
   Phần MẪU: các phần khác viết theo đúng cách của tệp này (xem README.md của thư mục Mobile_App).
   Căn cứ: SRS Đăng nhập dành cho Cá nhân/Tổ chức/Cơ quan có thẩm quyền (Dang_nhap_khach_hang.md, MH01 đến MH05, Popup Quên mật khẩu),
   SRS Đổi mật khẩu dành cho Khách hàng (Doi_mat_khau_khach_hang.md), SRS Đăng xuất (Dang_xuat.md); trang Website dang_nhap_khach_hang.html. */
(function () {
  /* Logo, tên hệ thống ở đầu màn đăng nhập (nằm trong thân màn, dưới dải màu) */
  function dauDangNhap() {
    var anh = '<img src="' + LOGO_CUC + '" alt="Logo Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước" onerror="anhLoi(this, \'cuc\')">';
    return '<div class="dn-huy">' + anh + '</div><div class="dn-ten1">BỘ TƯ PHÁP</div><div class="dn-ten2">ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM</div>' +
      '<div class="dn-ten3">Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước</div>';
  }
  function theVneid() {
    return '<div class="vneid"><img src="' + LOGO_BCA + '" alt="" onerror="anhLoi(this, \'bca\')"><span>Đăng nhập bằng tài khoản định danh điện tử cấp bởi Bộ Công an</span><i class="fa-solid fa-chevron-right"></i></div>';
  }
  function manDN(tt) {
    var mk = '<div class="fl"><div class="fl-n dn-mk"><span>Mật khẩu<span class="sao-bb">*</span></span><span class="lk">Quên mật khẩu?</span></div>' +
      '<div class="ip" data-mk="1"><span class="ph">Nhập mật khẩu</span><i class="fa-solid fa-eye-slash ip-ic"></i></div></div>';
    return '<div class="dn-nen"><div class="dn-wm">' + trongDong(200, 1.4) + '</div></div>' + heroNen(false) + '<div class="dn-sb">' + sb() + '</div>' +
      '<div class="body dn-body">' + dauDangNhap() +
      truong('Tên đăng nhập', '', { bb: 1, ph: 'Tên đăng nhập, Email hoặc Mã số thuế' }) + mk +
      '<div class="dn-r">' + oTich('Ghi nhớ đăng nhập', false) + '</div>' +
      btn('Đăng nhập', 'f') + nutSinhTrac() +
      '<div class="hoac">Hoặc</div>' + theVneid() +
      '<div class="dn-ho"><span class="lk">Chưa có tài khoản? Xem hướng dẫn</span></div>' +
      '<div class="dn-ho">Hỗ trợ <b>024.62739690</b> · <span class="lk">Tra cứu thông tin</span></div></div><div class="hi"></div>';
  }
  /* Nút đăng nhập nhanh: thiết bị đã bật thì xác thực sinh trắc; chưa bật thì hướng dẫn bật sau khi đăng nhập bằng mật khẩu */
  function dnSinhTrac() {
    if (MB.tt.sinhTrac) { MB.sinhTrac(vaoTrangChu); return; }
    var ten = AND() ? 'vân tay' : 'Face ID';
    MB.hoi('Chưa bật đăng nhập bằng ' + ten, 'Thiết bị này chưa được thiết lập đăng nhập bằng ' + ten + '. Vui lòng đăng nhập bằng tên đăng nhập và mật khẩu, sau đó bật tại mục Cá nhân, Đăng nhập nhanh.', [['Đóng', 'dam']]);
  }
  /* Vào trang chủ sau khi xác thực xong (hoặc màn đã hẹn trong MB.tt.sauDangNhap); lần đầu thì mời bật đăng nhập sinh trắc học */
  function vaoTrangChu() {
    var dich = MB.tt.sauDangNhap;
    MB.tt.khach = 0; MB.tt.sauDangNhap = '';
    MB.di(dich && MB.man[dich] ? dich : 'II.03-01', 0);
    if (!MB.tt.hoiSinhTrac) {
      MB.tt.hoiSinhTrac = 1;
      MB.hoi(AND() ? 'Đăng nhập bằng vân tay?' : 'Đăng nhập bằng Face ID?', (AND() ? 'Lần đăng nhập tiếp theo, bạn có thể xác thực bằng vân tay thay cho mật khẩu.' : 'Lần đăng nhập tiếp theo, bạn có thể xác thực bằng Face ID thay cho mật khẩu.') + ' Thiết lập này có thể thay đổi tại mục Đăng nhập nhanh của tab Cá nhân.',
        [['Để sau'], ['Bật', 'dam', function () { MB.tt.sinhTrac = true; MB.bao('Đã bật đăng nhập nhanh.'); }]]);
    }
  }
  /* Câu thông báo theo Phụ lục thông điệp của SRS */
  var CAU = {
    email: 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)',
    saiTK: 'Tên đăng nhập/Email hoặc mật khẩu không chính xác.',
    tamKhoa: 'Tên đăng nhập hoặc mật khẩu không chính xác. Tài khoản của bạn đã bị khóa tạm thời 15 phút do nhập sai quá 5 lần.',
    khoa: 'Tài khoản đang bị khóa hoặc Đóng. Vui lòng liên hệ quản trị hệ thống để được hỗ trợ.',
    khongCo: 'Địa chỉ email/Tên đăng nhập không tồn tại trên hệ thống hoặc không thuộc tài khoản có quản lý mật khẩu.',
    mkYeu: 'Mật khẩu mới không đạt độ phức tạp yêu cầu (Phải từ 8-20 ký tự, chứa chữ hoa, chữ thường, số và ký tự đặc biệt).',
    mkCu: 'Mật khẩu mới không được trùng với mật khẩu cũ.', mkKhac: 'Xác nhận mật khẩu mới không khớp.', mkSai: 'Mật khẩu hiện tại không chính xác.',
    nhuCau: 'Vui lòng chọn ít nhất một nhu cầu sử dụng tài khoản.', otpHet: 'Mã OTP đã hết hiệu lực. Vui lòng bấm Gửi lại mã để nhận mã mới.'
  };
  function quaDai(ten) { return ten + ' không hợp lệ hoặc vượt quá độ dài cho phép.'; }
  function biKhoa(s) { return /^(khoa|dong)@/i.test(s); }
  /* «Đăng nhập»: các trường hợp của SRS MH02; giá trị giả lập ghi ở thuyết minh của màn */
  function dangNhap() {
    if (!MB.kiem()) return;
    var ten = MB.giaTri('Tên đăng nhập'), mk = MB.giaTri('Mật khẩu');
    if (ten.length > 255) return MB.baoLoi('Tên đăng nhập', quaDai('Tên đăng nhập'));
    if (/@/.test(ten) && !MB.laEmail(ten)) return MB.baoLoi('Tên đăng nhập', CAU.email);
    if (mk.length > 20) return MB.baoLoi('Mật khẩu', quaDai('Mật khẩu'));
    if (/0000$/.test(mk)) { MB.tt.saiMk = (MB.tt.saiMk || 0) + 1; return MB.baoLoi('Mật khẩu', MB.tt.saiMk > 5 ? CAU.tamKhoa : CAU.saiTK); }
    if (biKhoa(ten)) { MB.hoi('Không thể đăng nhập', CAU.khoa, [['Đóng', 'dam']]); return; }
    MB.tt.saiMk = 0;
    if (MB.tt.matKhauTam) { MB.di('II.01-05'); return; }
    if (/^otp@/i.test(ten)) { MB.tt.dem = 120; MB.tt.otp = 0; MB.di('II.01-04'); return; }
    vaoTrangChu();
  }
  /* Kiểm ba ô của màn đổi mật khẩu theo SRS (TH1 đến TH6) */
  function kiemDoiMk() {
    if (!MB.kiem()) return false;
    var cu = MB.giaTri('Mật khẩu hiện tại'), moi = MB.giaTri('Mật khẩu mới');
    if (cu.length > 20) return MB.baoLoi('Mật khẩu hiện tại', quaDai('Mật khẩu hiện tại'));
    if (/0000$/.test(cu)) return MB.baoLoi('Mật khẩu hiện tại', CAU.mkSai);
    if (!MB.laMk(moi)) return MB.baoLoi('Mật khẩu mới', CAU.mkYeu);
    if (moi === cu) return MB.baoLoi('Mật khẩu mới', CAU.mkCu);
    if (MB.giaTri('Xác nhận mật khẩu mới') !== moi) return MB.baoLoi('Xác nhận mật khẩu mới', CAU.mkKhac);
    return true;
  }

  /* ---------- Xác nhận thông tin tài khoản qua VNeID (MH03): Cá nhân và Tổ chức ---------- */
  var XA = { 'Thành phố Hà Nội': ['Phường Ba Đình', 'Phường Cầu Giấy', 'Phường Cửa Nam', 'Phường Hoàn Kiếm'], 'Thành phố Hồ Chí Minh': ['Phường Bến Thành', 'Phường Sài Gòn', 'Phường Tân Định'], 'Thành phố Đà Nẵng': ['Phường Hải Châu', 'Phường Thanh Khê'] };
  var QUOC_GIA = ['Việt Nam', 'Hàn Quốc', 'Hoa Kỳ', 'Nhật Bản', 'Singapore'];
  var TRUNG_TAM = ['Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', 'Trung tâm đăng ký, giao dịch tài sản tại TP Đà Nẵng', 'Trung tâm đăng ký, giao dịch tài sản tại TP HCM'];
  /* Quyền theo nhu cầu sử dụng: tên lấy theo màn Xác nhận và Đăng ký thông tin tài khoản qua VNeID của Website */
  var QUYEN = { cn: { dk: ['Đăng ký biện pháp bảo đảm', 'Yêu cầu cấp bản sao'], tc: ['Tra cứu thông tin'] },
    tc: { chung: ['Tài khoản chính tổ chức', 'Quản lý tài khoản phụ trực thuộc', 'Đăng ký/Tra cứu/Thanh toán hồ sơ'] } };
  function veDangKyVneid(loai) {
    var laTC = loai === 'tc', oEmail = laTC ? 'Email tổ chức (Tên đăng nhập)' : 'Email (Tên đăng nhập)';
    var tt1 = laTC
      ? muc('Thông tin tổ chức', 'fa-building') + truong('Loại tài khoản', 'Tổ chức', { chiDoc: 1 }) +
        truong('Loại tổ chức', 'Tổ chức có đăng ký kinh doanh trong nước', { bb: 1, ds: ['Tổ chức có đăng ký kinh doanh trong nước', 'Tổ chức nước ngoài'] }) +
        truong('Mã định danh tổ chức', '0109201234', { chiDoc: 1 }) + truong('Mã số thuế/Số giấy phép', '0109201234', { bb: 1, ph: 'Nhập mã số thuế hoặc số giấy phép' }) +
        truong('Tên tổ chức', 'Ngân hàng TMCP FPT', { chiDoc: 1 }) + truong('Quốc gia đăng ký', 'Việt Nam', { bb: 1, ds: QUOC_GIA })
      : muc('Thông tin cá nhân', 'fa-id-card') + truong('Loại tài khoản', 'Cá nhân', { chiDoc: 1 }) + truong('Loại giấy tờ', 'Căn cước', { chiDoc: 1 }) + truong('Số giấy tờ', '001192031234', { chiDoc: 1 }) +
        truong('Họ và tên', 'Nguyễn Thị Lan', { chiDoc: 1 }) + truong('Ngày sinh', '15/03/1992', { chiDoc: 1 }) + truong('Giới tính', 'Nữ', { chiDoc: 1 }) +
        truong('Quốc tịch', 'Việt Nam', { bb: 1, ds: QUOC_GIA }) + truong('Số điện thoại', '0912345678', { so: 1, ph: 'Nhập số điện thoại' });
    return khung({ nav: nav({ tieuDe: 'Xác nhận thông tin', lui: 'Quay lại' }),
      body: '<div class="the-tt t-ok" style="margin-top:12px"><div class="tt-1"><i class="fa-solid fa-circle-check"></i>Đã xác thực qua VNeID</div><div class="tt-p" style="margin-top:4px">Vui lòng bổ sung thông tin để hoàn tất việc tạo tài khoản đăng ký biện pháp bảo đảm.</div></div>' +
        muc('Nhu cầu sử dụng', 'fa-list-check') + '<div class="card nhu-cau">' + oTich('Tài khoản đăng ký', false) + '<div style="height:8px"></div>' + oTich('Tài khoản tra cứu', false) + '<div style="height:8px"></div>' +
        '<div class="ck dn-email"><i class="fa-regular fa-square"></i>Thiết lập đăng nhập bằng Email/Mật khẩu</div></div>' +
        '<div class="khoi-mk" style="display:none">' + truong(oEmail, laTC ? 'phapche@fptbank.com.vn' : 'lan.nguyen@example.com', { bb: 1, ph: 'Nhập email' }) +
        truong('Mật khẩu đăng nhập', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu' }) + truong('Nhập lại mật khẩu', '', { bb: 1, mk: 1, ph: 'Nhập lại mật khẩu' }) + '</div>' +
        tt1 + truong('Phân loại khách hàng', 'Trong nước', { chiDoc: 1 }) +
        muc('Địa chỉ', 'fa-location-dot') + oDiaBan({ tinh: 'Thành phố Hà Nội', xa: laTC ? 'Phường Cầu Giấy' : 'Phường Cửa Nam', dm: XA, bb: 1 }) +
        truong('Địa chỉ chi tiết', laTC ? 'Tòa nhà FPT, số 17 Duy Tân' : 'Số 12 phố Tràng Thi', { bb: 1, ph: 'Số nhà, tên đường, phố' }) +
        truong('Trung tâm Đăng ký mặc định', TRUNG_TAM[0], { bb: 1, ds: TRUNG_TAM }) +
        (laTC ? nhom('Người đại diện', [kv('Họ và tên', 'Đỗ Minh Quân'), kv('Loại giấy tờ', 'Căn cước'), kv('Số giấy tờ', '001085012345'), kv('TechID', 'c1f0-9b27-44d8'), kv('Vai trò', 'Đại diện tổ chức')]) : '') +
        '<div class="khoi-q" style="display:none">' + muc('Phân quyền chức năng<span class="sao-bb">*</span>', 'fa-shield-halved') + '<div class="card cay-q">' +
        ['dk', 'tc', 'chung'].map(function (n) { return (QUYEN[loai][n] || []).map(function (q) { return '<div class="q-' + n + '" style="padding:6px 0">' + oTich(q, false) + '</div>'; }).join(''); }).join('') + '</div></div>',
      duoi: btn('Hoàn tất đăng ký', 'f') });
  }
  function tich(ck, on) { ck.querySelector('i').className = on ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; }
  function dangTich(ck) { return !!ck.querySelector('.fa-square-check'); }
  function sauDangKyVneid(scr) {
    var o = scr.querySelector('.dn-email'), k = scr.querySelector('.khoi-mk'), kq = scr.querySelector('.khoi-q'), nc = scr.querySelectorAll('.nhu-cau .ck');
    function hien(tuDong) {
      ['dk', 'tc'].forEach(function (n, i) {
        var on = dangTich(nc[i]);
        scr.querySelectorAll('.q-' + n).forEach(function (q) { q.style.display = on ? '' : 'none'; if (tuDong === i) tich(q.querySelector('.ck'), on); });
      });
      if (tuDong !== undefined) scr.querySelectorAll('.q-chung .ck').forEach(function (c) { tich(c, dangTich(nc[0]) || dangTich(nc[1])); });
      kq.style.display = dangTich(nc[0]) || dangTich(nc[1]) ? '' : 'none';
      k.style.display = dangTich(o) ? '' : 'none';
    }
    [0, 1].forEach(function (i) { nc[i].addEventListener('mb-doi', function () { var er = scr.querySelector('.nhu-cau + .er'); if (er) er.remove(); hien(i); }); });
    o.addEventListener('mb-doi', function () { hien(); });
    scr.querySelectorAll('.cay-q .ck').forEach(function (c) { c.addEventListener('mb-doi', function () { var er = scr.querySelector('.cay-q + .er'); if (er) er.remove(); }); });
    scr.querySelectorAll('.fl').forEach(function (fl) {
      var ten = fl.querySelector('.fl-n').firstChild.textContent, ip = fl.querySelector('.ip');
      if (ten !== 'Quốc tịch' && ten !== 'Quốc gia đăng ký') return;
      MB.noiDiaBan(scr, ten, XA);
      ip.addEventListener('mb-doi', function (e) { datO(scr, 'Phân loại khách hàng', e.detail === 'Việt Nam' ? 'Trong nước' : 'Nước ngoài'); });
    });
    hien();
  }
  function datO(scr, ten, gt) {
    [].forEach.call(scr.querySelectorAll('.fl'), function (fl) {
      if (fl.querySelector('.fl-n').firstChild.textContent !== ten) return;
      var ip = fl.querySelector('.ip'), s = ip.querySelector(':scope > span');
      s.className = gt ? '' : 'ph'; s.textContent = gt || 'Chọn';
    });
  }
  function loiSau(sel, chu) { var k = MB.$(sel); if (!MB.$(sel + ' + .er')) k.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'); k.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function hoanTatDangKy(loai) {
    if (!MB.kiem()) return;
    var scr = MB.scr(), nc = scr.querySelectorAll('.nhu-cau .ck'), dk = dangTich(nc[0]), tc = dangTich(nc[1]);
    if (!dk && !tc) return loiSau('.nhu-cau', CAU.nhuCau);
    if (dangTich(scr.querySelector('.dn-email'))) {
      var oe = loai === 'tc' ? 'Email tổ chức (Tên đăng nhập)' : 'Email (Tên đăng nhập)', em = MB.giaTri(oe), mk = MB.giaTri('Mật khẩu đăng nhập');
      if (!MB.laEmail(em)) return MB.baoLoi(oe, CAU.email);
      if (em.toLowerCase() === 'an.nv@fptbank.com.vn') return MB.baoLoi(oe, "Dữ liệu Email '" + esc(em) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.");
      if (!MB.laMk(mk)) return MB.baoLoi('Mật khẩu đăng nhập', CAU.mkYeu);
      if (MB.giaTri('Nhập lại mật khẩu') !== mk) return MB.baoLoi('Nhập lại mật khẩu', CAU.mkKhac);
    }
    if (![].some.call(scr.querySelectorAll('.cay-q .ck'), function (c) { return c.offsetParent !== null && dangTich(c); })) return loiSau('.cay-q', 'Đây là trường bắt buộc');
    MB.tt.daCoTKVneid = 1; MB.tt.loaiKH = loai;
    if (tc) {
      MB.tt.khach = 0; MB.tt.capMa = { loai: 'TX', ma: 'TX-839210' };
      MB.tt.yeuCauMa = { rq: 'RQ-20261222-0007', ma: 'TX-839210', ngay: '22/12/2026', luc: '22/12/2026 10:20:15', phi: 150000 };
      MB.tt.thanhToan = { loai: 'Cấp mã số sử dụng cơ sở dữ liệu thường xuyên', ma: 'RQ-20261222-0007', phi: 150000, sau: 'II.11-06' };
      MB.di('TT-01'); MB.bao('Tạo tài khoản thành công.'); return;
    }
    vaoTrangChu(); MB.bao('Tạo tài khoản thành công.');
  }
  /* Các ô của màn đổi mật khẩu (dùng chung cho II.01-05 và II.01-08) */
  function oDoiMk() {
    return truong('Mật khẩu hiện tại', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu đang dùng' }) +
      truong('Mật khẩu mới', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu mới' }) +
      truong('Xác nhận mật khẩu mới', '', { bb: 1, mk: 1, ph: 'Nhập lại mật khẩu mới' }) +
      ghiNho('<b>Mật khẩu mới cần:</b><br>• Dài từ 8 đến 20 ký tự<br>• Có ít nhất 1 chữ hoa, 1 chữ thường, 1 chữ số và 1 ký tự đặc biệt<br>• Khác mật khẩu hiện tại');
  }

  MB.phan({
    ma: 'II.01', ten: 'Quản lý xác thực người dùng',
    uc: [['UC308', 'Đăng nhập tài khoản cá nhân/ tổ chức'], ['UC311', 'Đăng xuất tài khoản cá nhân/ tổ chức'], ['UC310', 'Quên mật khẩu tài khoản cá nhân/ tổ chức'], ['UC309', 'Đổi mật khẩu tài khoản cá nhân/ tổ chức']],
    nguon: ['SRS Đăng nhập dành cho Cá nhân/Tổ chức/Cơ quan có thẩm quyền (MH01 đến MH05, Popup Quên mật khẩu)', 'SRS Đổi mật khẩu dành cho Khách hàng', 'SRS Đăng xuất', 'Website khách hàng: dang_nhap_khach_hang.html'],
    ghi: ['Phần mẫu của bộ khung: các phần khác viết theo cách của tệp này.', 'Màn II.01-09 là chức năng bổ sung cho mobile: đăng nhập nhanh bằng Face ID hoặc vân tay.'],
    man: [
      { ma: 'II.01-01', ten: 'Đăng nhập', uc: 'UC308',
        ghi: ['Gộp 2 màn của Website: Đăng nhập bằng tài khoản được cấp (MH02) và thẻ Đăng nhập bằng VNeID (MH01).',
          'Tên đăng nhập nhận Tên đăng nhập, Email hoặc Mã số thuế doanh nghiệp. Mật khẩu mặc định ẩn ký tự, biểu tượng mắt gạch chéo; bấm để hiện, biểu tượng chuyển thành mắt mở.',
          '«Đăng nhập» kiểm theo SRS MH02: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 email sai định dạng [MSG-ERR-VAL-002], quá độ dài [MSG-ERR-UC001-008]; TH3 sai thông tin [MSG-ERR-UC001-007], sai quá 5 lần thì tạm khóa 15 phút [MSG-ERR-SEC-001]; TH4 tài khoản bị khóa hoặc đóng [MSG-ERR-UC001-006]; TH5, TH6 đổi mật khẩu lần đầu, mật khẩu hết hạn sang II.01-05; TH7 có xác thực đa nhân tố sang II.01-04.',
          'Giá trị giả lập: mật khẩu kết thúc bằng 0000 là sai thông tin; khoa@moj.gov.vn là tài khoản bị khóa; otp@example.com là tài khoản có xác thực OTP; đăng nhập sau khi lấy lại mật khẩu thì sang màn đổi mật khẩu.',
          '«Ghi nhớ đăng nhập»: giữ phiên 30 ngày trên thiết bị; không tích thì phiên theo thời gian chờ của hệ thống (mặc định 15 phút).',
          'Nút «Đăng nhập bằng Face ID» (iOS) hoặc «Đăng nhập bằng vân tay» (Android) luôn hiện dưới nút Đăng nhập. Thiết bị đã bật đăng nhập nhanh thì xác thực rồi vào Trang chủ; chưa bật thì hiện hộp hướng dẫn: đăng nhập bằng mật khẩu, đồng ý bật ở hộp mời sau lần đăng nhập đầu hoặc bật tại Cá nhân, Đăng nhập nhanh.'],
        ve: manDN,
        bam: [
          ['.btn', 'Đăng nhập', dangNhap, '«Đăng nhập»', 'kiểm thông tin rồi vào Trang chủ, II.01-04 hoặc II.01-05'],
          ['.btn', '~Đăng nhập bằng', dnSinhTrac, 'Nút đăng nhập nhanh', 'đã bật: xác thực sinh trắc rồi vào Trang chủ; chưa bật: hộp hướng dẫn bật'],
          ['.vneid', null, 'II.01-02', 'Thẻ Đăng nhập bằng VNeID'],
          ['.lk', 'Quên mật khẩu?', function () { MB.tt.tenDN = MB.giaTri('Tên đăng nhập'); MB.di('II.01-06'); }, '«Quên mật khẩu?»', 'II.01-06 Quên mật khẩu'],
          ['.lk', 'Chưa có tài khoản? Xem hướng dẫn', function () { MB.tt.khach = 1; MB.di('II.03-06'); }, '«Chưa có tài khoản? Xem hướng dẫn»', 'II.03-06 Giới thiệu hệ thống, chế độ khách'],
          ['.lk', 'Tra cứu thông tin', function () { MB.tt.khach = 1; MB.di('II.11-01'); }, '«Tra cứu thông tin» (không cần đăng nhập)', 'II.11-01 Tra cứu, chế độ khách'],
          ['.dn-ho b', null, function () { MB.goi('024.62739690'); }, 'Số hỗ trợ', 'gọi điện']
        ] },

      { ma: 'II.01-02', ten: 'Xác thực qua VNeID', uc: 'UC308', cha: 'II.01-01',
        ghi: ['Ứng dụng mở trang xác thực của Hệ thống định danh và xác thực điện tử (sso.dancuquocgia.gov.vn) trong khung trình duyệt của ứng dụng; nếu máy có ứng dụng VNeID thì chuyển sang VNeID.',
          'Tài khoản VNeID phải đã định danh mức 2 trở lên.', 'Đồng ý: lần đầu chưa có tài khoản thì sang màn xác nhận thông tin (II.01-03), đã có tài khoản thì vào Trang chủ.',
          'Các trường hợp theo SRS MH01: TH1 mất kết nối [MSG-ERR-SYS-002]; TH2 từ chối hoặc xác thực thất bại [MSG-ERR-UC001-004]; TH3 định danh chưa đạt mức 2 [MSG-ERR-UC001-005]; TH4 tài khoản bị khóa hoặc đóng [MSG-ERR-UC001-006]. Mọi trường hợp đều quay lại màn đăng nhập.',
          'TH6 chưa có tài khoản: cá nhân sang II.01-03; tổ chức hoặc đại diện của tổ chức sang II.01-12 (trên bản dựng chọn «Tổ chức» ở trang VNeID để xem); cá nhân thuộc tổ chức nhưng không phải đại diện thì chặn, báo [MSG-ERR-UC001-014].'],
        ve: function (tt) {
          return '<div class="dau">' + sb() + '<div class="nav nav-ios"><span class="nv-l"><span>Đóng</span></span><span class="nv-t" style="font-size:13px;font-weight:500"><i class="fa-solid fa-lock" style="font-size:11px"></i> sso.dancuquocgia.gov.vn</span><span class="nv-r"><i class="fa-solid fa-rotate-right"></i></span></div></div>' +
            '<div class="body" style="background:#fff;color:#111">' +
            '<div style="text-align:center;margin:22px 0 12px"><img src="' + LOGO_BCA + '" alt="Logo Bộ Công an" style="width:72px;height:72px" onerror="anhLoi(this, \'bca\')"></div>' +
            '<div class="c-t" style="font-size:19px;color:#991B1B">HỆ THỐNG ĐỊNH DANH VÀ XÁC THỰC ĐIỆN TỬ</div>' +
            '<div class="c-p" style="color:#374151">Ứng dụng <b>Đăng ký biện pháp bảo đảm</b> của Bộ Tư pháp đề nghị được sử dụng các thông tin sau của bạn:</div>' +
            '<div class="seg" style="margin:4px 0 12px"><span' + (tt.vneidTC ? '' : ' class="on"') + '>Cá nhân</span><span' + (tt.vneidTC ? ' class="on"' : '') + '>Tổ chức</span></div>' +
            (tt.vneidTC ? nhom('', [kv('Tên tổ chức', 'Ngân hàng TMCP FPT'), kv('Mã định danh tổ chức', '0109201234'), kv('Người đại diện', 'Đỗ Minh Quân'), kv('Số định danh cá nhân', '0010 8501 ****'), kv('Vai trò', 'Đại diện tổ chức'), kv('Email', 'phapche@fptbank.com.vn')])
              : nhom('', [kv('Họ và tên', 'Nguyễn Thị Lan'), kv('Số định danh cá nhân', '0011 9203 ****'), kv('Ngày sinh', '15/03/1992'), kv('Giới tính', 'Nữ'), kv('Quốc tịch', 'Việt Nam'), kv('Số điện thoại', '0912 *** 678'), kv('Email', 'lan.nguyen@example.com')])) +
            '<div class="c-p" style="font-size:13px;margin-top:10px">Thông tin chỉ được sử dụng để tạo và xác thực tài khoản đăng ký biện pháp bảo đảm.</div></div>' +
            '<div class="bb">' + btn('Từ chối', 't') + btn('Đồng ý', 'f') + '</div><div class="hi"></div>';
        },
        bam: [
          ['.btn', 'Đồng ý', function () { MB.tt.loaiKH = MB.tt.vneidTC ? 'tc' : 'cn'; if (MB.tt.daCoTKVneid) vaoTrangChu(); else MB.di(MB.tt.vneidTC ? 'II.01-12' : 'II.01-03'); }, '«Đồng ý»', 'lần đầu sang II.01-03 (cá nhân) hoặc II.01-12 (tổ chức); đã có tài khoản thì vào Trang chủ'],
          ['.btn', 'Từ chối', function () { MB.lui(); MB.bao('Xác thực tài khoản VNeID không thành công. Vui lòng thử lại.'); }, '«Từ chối»', 'quay lại Đăng nhập'],
          ['.nv-l, .nv-b', null, 'lui', '«Đóng»'],
          ['.nv-r i', null, function () { MB.bao('Đã tải lại trang xác thực.'); }, 'Tải lại trang', 'tải lại']
        ],
        sau: function (scr) { scr.querySelector('.seg').addEventListener('mb-doi', function (e) { MB.tt.vneidTC = e.detail; MB.ve(); }); } },

      { ma: 'II.01-03', ten: 'Xác nhận thông tin tài khoản qua VNeID', uc: 'UC308', cha: 'II.01-01',
        ghi: ['Theo SRS MH03: lần đầu đăng nhập bằng VNeID mà chưa có tài khoản thì xác nhận thông tin để tạo tài khoản.',
          'Thông tin lấy từ VNeID chỉ đọc; Ngày sinh, Giới tính, Số điện thoại cho bổ sung khi VNeID không trả về.',
          'Tài khoản đăng ký, Tài khoản tra cứu mặc định không tích; phải chọn ít nhất một, không chọn thì báo [MSG-ERR-UC001-010]. Chọn nhu cầu nào thì cây phân quyền hiện nhóm quyền của nhu cầu đó, tích sẵn; phải giữ ít nhất một quyền.',
          'Tích «Thiết lập đăng nhập bằng Email/Mật khẩu» thì hiện Email (Tên đăng nhập), Mật khẩu đăng nhập, Nhập lại mật khẩu, bắt buộc nhập. Kiểm định dạng email [MSG-ERR-VAL-002], độ phức tạp mật khẩu [MSG-ERR-VAL-006], nhập lại không khớp [MSG-ERR-VAL-011], email trùng [MSG-ERR-VAL-009] (giả lập: an.nv@fptbank.com.vn).',
          '«Hoàn tất đăng ký»: chỉ chọn Tài khoản đăng ký thì vào Trang chủ; có chọn Tài khoản tra cứu thì tạo yêu cầu cấp mã số sử dụng cơ sở dữ liệu loại Thường xuyên và sang Cổng thanh toán (TT-01).',
          'Cần BA xác nhận: SRS không liệt kê các quyền của cây phân quyền; bản dựng lấy theo màn Xác nhận và Đăng ký thông tin tài khoản qua VNeID của Website. Màn tổ chức: II.01-12.'],
        ve: function () { return veDangKyVneid('cn'); }, sau: sauDangKyVneid,
        bam: [['.btn', 'Hoàn tất đăng ký', function () { hoanTatDangKy('cn'); }, '«Hoàn tất đăng ký»', 'kiểm thông tin, tạo tài khoản rồi vào Trang chủ hoặc Cổng thanh toán'],
          ['.nv-l, .nv-b', null, function () { MB.xoaGt(); MB.nhay('II.01-01'); }, '«Quay lại»', 'hủy dữ liệu đang nhập, về II.01-01 Đăng nhập']] },

      { ma: 'II.01-12', ten: 'Xác nhận thông tin tài khoản tổ chức qua VNeID', uc: 'UC308', cha: 'II.01-01',
        ghi: ['Theo SRS MH03 mục III: chủ thể đăng nhập VNeID là tổ chức hoặc đại diện của tổ chức, tổ chức chưa có tài khoản trên hệ thống.',
          'Mã định danh tổ chức, Tên tổ chức, khối Người đại diện chỉ đọc theo VNeID; Mã số thuế/Số giấy phép cho nhập khi VNeID không trả về; Loại tổ chức, Quốc gia đăng ký là hộp chọn.',
          'Nhu cầu sử dụng, thiết lập đăng nhập bằng Email/Mật khẩu, cây phân quyền và các trường hợp báo lỗi giống II.01-03.'],
        ve: function () { return veDangKyVneid('tc'); }, sau: sauDangKyVneid,
        bam: [['.btn', 'Hoàn tất đăng ký', function () { hoanTatDangKy('tc'); }, '«Hoàn tất đăng ký»', 'kiểm thông tin, tạo tài khoản rồi vào Trang chủ hoặc Cổng thanh toán'],
          ['.nv-l, .nv-b', null, function () { MB.xoaGt(); MB.nhay('II.01-01'); }, '«Quay lại»', 'hủy dữ liệu đang nhập, về II.01-01 Đăng nhập']] },

      { ma: 'II.01-04', ten: 'Xác thực OTP qua Email', uc: 'UC308', cha: 'II.01-01',
        ghi: ['Theo SRS MH05: chỉ hiện khi nhóm tài khoản bật xác thực đa nhân tố. Hệ thống gửi mã OTP 6 số tới Email đăng ký.',
          '«Xác nhận»: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 không đủ 6 chữ số [MSG-ERR-UC001-009]; TH3 quá 120 giây [MSG-ERR-SEC-003]; TH4 sai mã [MSG-ERR-SEC-002], sai quá 3 lần thì hủy mã và phải lấy mã mới.', 'Trên mobile, bàn phím số tự mở và máy gợi ý mã OTP từ thư.'],
        ve: function (tt) {
          return khung({ nav: nav({ tieuDe: 'Xác thực đăng nhập', lui: 'Đăng nhập' }),
            body: '<div class="tron" style="margin:26px auto 14px"><i class="fa-solid fa-envelope-open-text"></i></div><div class="c-t">Nhập mã xác thực</div>' +
              '<div class="c-p">Mã OTP gồm 6 chữ số đã được gửi tới địa chỉ email <b>lan.ng***@example.com</b></div>' +
              '<div class="otp">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<span class="' + (i === 0 ? 'on' : '') + '"></span>'; }).join('') + '</div>' +
              '<div class="c-p">Mã hết hiệu lực sau <b class="dem">' + (tt.dem === undefined ? 120 : tt.dem) + ' giây</b></div><div class="c-p"><span class="lk">Gửi lại mã OTP</span></div>',
            duoi: btn('Xác nhận', 'f') });
        },
        bam: [
          ['.otp', null, function (el) { [].forEach.call(el.querySelectorAll('span'), function (s, i) { s.textContent = '284719'[i]; s.classList.remove('on'); }); MB.tt.otp = 1; var er = MB.$('.otp + .er'); if (er) er.remove(); }, 'Ô mã OTP', 'điền mã máy gợi ý'],
          ['.btn', 'Xác nhận', function () { if (!MB.tt.otp) { loiSau('.otp', 'Đây là trường bắt buộc'); return; } if (!MB.tt.dem) { loiSau('.otp', CAU.otpHet); return; } vaoTrangChu(); }, '«Xác nhận»', 'vào Trang chủ'],
          ['.lk', 'Gửi lại mã OTP', function () { MB.tt.dem = 120; MB.tt.otp = 0; MB.ve(); MB.bao('Đã gửi lại mã OTP tới email của bạn.'); }, '«Gửi lại mã OTP»', 'đếm lại 120 giây']
        ],
        sau: function (scr) {
          var b = scr.querySelector('.dem'); if (MB.tt.dem === undefined) MB.tt.dem = 120;
          MB.hen.push(setInterval(function () { if (MB.tt.dem > 0) MB.tt.dem--; b.textContent = MB.tt.dem + ' giây'; }, 1000));
        } },

      { ma: 'II.01-05', ten: 'Đổi mật khẩu lần đầu, mật khẩu hết hạn', uc: 'UC308', cha: 'II.01-01',
        ghi: ['Theo SRS MH04: tài khoản mới cấp, vừa lấy lại mật khẩu tạm thời, hoặc mật khẩu quá thời hạn (mặc định 90 ngày, [BR-SEC-052]) thì phải đổi trước khi dùng.',
          '«Lưu mật khẩu»: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 quá độ dài [MSG-ERR-UC001-008]; TH3 không đạt độ phức tạp [MSG-ERR-VAL-006]; TH4 xác nhận không khớp [MSG-ERR-VAL-011]; TH5 trùng mật khẩu cũ [MSG-ERR-VAL-010]; TH6 sai mật khẩu hiện tại [MSG-ERR-UC001-012] (giả lập: kết thúc bằng 0000).',
          'Lưu thành công: tắt cờ bắt buộc đổi mật khẩu, báo [MSG-SUC-SYS-004] rồi vào Trang chủ. «Hủy»: hủy phiên đăng nhập tạm thời, về màn Đăng nhập.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Đổi mật khẩu', lui: 'Đăng nhập' }),
            body: '<div class="the-tt t-warn"><div class="tt-1"><i class="fa-solid fa-key"></i>Yêu cầu đặt mật khẩu mới</div><div class="tt-p" style="margin-top:4px">Mật khẩu đang sử dụng là mật khẩu tạm thời hoặc đã hết thời hạn sử dụng.</div></div><div style="height:10px"></div>' + oDoiMk(),
            duoi: btn('Hủy', 't') + btn('Lưu mật khẩu', 'f') });
        },
        bam: [['.btn', 'Lưu mật khẩu', function () { if (!kiemDoiMk()) return; MB.tt.matKhauTam = 0; MB.xoaGt(); MB.bao('Đổi mật khẩu thành công. Đang chuyển hướng...'); vaoTrangChu(); }, '«Lưu mật khẩu»', 'kiểm mật khẩu rồi vào Trang chủ'],
          ['.btn', 'Hủy', function () { MB.xoaGt(); MB.nhay('II.01-01'); }, '«Hủy»', 'II.01-01 Đăng nhập']] },

      { ma: 'II.01-06', ten: 'Quên mật khẩu', uc: 'UC310', cha: 'II.01-01',
        ghi: ['Website là popup; trên mobile là màn riêng.', 'Tên đăng nhập (Email) tự điền từ ô Tên đăng nhập của màn đăng nhập nếu đã nhập.',
          'TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 sai định dạng Email [MSG-ERR-VAL-002]; TH3 tài khoản không tồn tại hoặc chỉ đăng nhập qua VNeID [MSG-ERR-UC001-003] (giả lập: khongtontai@example.com); TH4 tài khoản bị khóa, đóng [MSG-ERR-UC001-006] (giả lập: khoa@moj.gov.vn).',
          'Hợp lệ: hệ thống tạo mật khẩu tạm thời, gửi tới Email, lần đăng nhập sau bắt buộc đổi mật khẩu (II.01-05).'],
        ve: function (tt) {
          return khung({ nav: nav({ tieuDe: 'Quên mật khẩu', lui: 'Đăng nhập' }),
            body: '<div class="tron" style="margin:26px auto 14px"><i class="fa-solid fa-unlock-keyhole"></i></div><div class="c-t">Lấy lại mật khẩu</div>' +
              '<div class="c-p">Nhập Email đăng nhập của tài khoản. Hệ thống sẽ gửi mật khẩu tạm thời tới địa chỉ Email này.</div>' +
              truong('Tên đăng nhập (Email)', esc(tt.tenDN || ''), { bb: 1, ph: 'Nhập email đã đăng ký' }),
            duoi: btn('Hủy', 't') + btn('Gửi yêu cầu', 'f') });
        },
        bam: [['.btn', 'Gửi yêu cầu', function () {
            if (!MB.kiem()) return; var o = 'Tên đăng nhập (Email)', em = MB.giaTri(o);
            if (!MB.laEmail(em)) return MB.baoLoi(o, CAU.email);
            if (/khongtontai/i.test(em)) return MB.baoLoi(o, CAU.khongCo);
            if (biKhoa(em)) return MB.baoLoi(o, CAU.khoa);
            MB.tt.tenDN = em; MB.di('II.01-07');
          }, '«Gửi yêu cầu»', 'II.01-07 Đã gửi mật khẩu tạm thời'],
          ['.btn', 'Hủy', 'lui', '«Hủy»']] },

      { ma: 'II.01-07', ten: 'Đã gửi mật khẩu tạm thời', uc: 'UC310', cha: 'II.01-01',
        ghi: ['Báo [MSG-SUC-UC001-001]: «Hệ thống đã tạo mật khẩu tạm thời mới và gửi tới địa chỉ Email của bạn.»', 'Có nút mở ứng dụng thư của máy để xem thư ngay.'],
        ve: function (tt) {
          return khung({ nav: nav({ tieuDe: '', lui: 'Đăng nhập' }),
            body: '<div class="tron ok"><i class="fa-solid fa-paper-plane"></i></div><div class="c-t">Đã gửi mật khẩu tạm thời</div>' +
              '<div class="c-p">Hệ thống đã tạo mật khẩu tạm thời mới và gửi tới địa chỉ Email của bạn' + (tt.tenDN ? ': <b>' + esc(tt.tenDN) + '</b>' : '') + '.</div>' +
              ghiNho('Sử dụng mật khẩu tạm thời để đăng nhập. Sau khi đăng nhập, hệ thống yêu cầu đặt mật khẩu mới.'),
            duoi: btn('Mở hộp thư', 't', 'fa-envelope') + btn('Về đăng nhập', 'f') });
        },
        bam: [['.btn', 'Về đăng nhập', function () { MB.tt.matKhauTam = 1; MB.di('II.01-01', -1); }, '«Về đăng nhập»', 'II.01-01 Đăng nhập'],
          ['.btn', 'Mở hộp thư', function () { MB.hoi('Mở «Thư»?', 'Ứng dụng Đăng ký biện pháp bảo đảm yêu cầu mở ứng dụng Thư.', [['Hủy'], ['Mở', 'dam', function () { MB.bao('Đã mở ứng dụng thư.'); }]]); }, '«Mở hộp thư»', 'hộp xác nhận của máy']] },

      { ma: 'II.01-08', ten: 'Đổi mật khẩu', uc: 'UC309', cha: 'II.02-01',
        ghi: ['Mở từ tab Cá nhân, mục Đổi mật khẩu; chỉ có khi hồ sơ có nguồn xác thực Nội bộ.',
          'TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 quá độ dài [MSG-ERR-UC009-004]; TH3 không đạt độ phức tạp [MSG-ERR-VAL-006]; TH4 xác nhận không khớp [MSG-ERR-VAL-011]; TH5 trùng mật khẩu cũ [MSG-ERR-VAL-010]; TH6 sai mật khẩu hiện tại [MSG-ERR-UC001-012] (giả lập: kết thúc bằng 0000).', 'Hợp lệ: lưu mật khẩu mới, ghi nhật ký, báo [MSG-SUC-SYS-004] rồi quay lại Cá nhân.', '«Hủy»: quay lại, không lưu.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Đổi mật khẩu', lui: 'Cá nhân' }), body: '<div style="height:12px"></div>' + oDoiMk(), duoi: btn('Hủy', 't') + btn('Lưu mật khẩu', 'f') });
        },
        bam: [['.btn', 'Lưu mật khẩu', function () { if (!kiemDoiMk()) return; MB.xoaGt(); MB.lui(); MB.bao('Đổi mật khẩu thành công.'); }, '«Lưu mật khẩu»', 'kiểm mật khẩu rồi quay lại Cá nhân'], ['.btn', 'Hủy', 'lui', '«Hủy»']] },

      { ma: 'II.01-09', ten: 'Đăng nhập nhanh bằng Face ID, vân tay', them: true, cha: 'II.02-01',
        ghi: ['Bổ sung cho mobile: dùng Face ID (iOS) hoặc vân tay (Android) thay mật khẩu.', 'Bật thì máy hỏi xác thực sinh trắc một lần. Ứng dụng chỉ lưu khóa đăng nhập trong vùng bảo mật của máy, không lưu mật khẩu.',
          'Đổi mật khẩu hoặc đăng xuất khỏi mọi thiết bị thì đăng nhập nhanh tự tắt.'],
        ve: function (tt) {
          var ten = AND() ? 'Đăng nhập bằng vân tay' : 'Đăng nhập bằng Face ID';
          return khung({ nav: nav({ tieuDe: 'Đăng nhập nhanh', lui: 'Cá nhân' }),
            body: '<div class="tron" style="margin:22px auto 14px"><i class="fa-solid ' + (AND() ? 'fa-fingerprint' : 'fa-faceid') + '"></i></div>' +
              nhom('', [dong({ chu: ten, gt: gat(!!tt.sinhTrac), chev: false, cls: 'sth-r' })], 'Khi bật, bạn đăng nhập bằng xác thực ' + (AND() ? 'vân tay' : 'khuôn mặt') + ' thay cho mật khẩu.') +
              nhom('Thiết bị đang đăng nhập', [dong({ ic: 'fa-mobile-screen', mau: '#2563EB', chu: AND() ? 'Điện thoại Android này' : 'iPhone này', phu: 'Đăng nhập lúc 08:41 hôm nay', chev: false, gt: tag('Đang dùng') })]) });
        },
        sau: function (scr) {
          var g = scr.querySelector('.gat');
          g.addEventListener('mb-doi', function (e) {
            if (e.detail) { g.classList.remove('on'); MB.sinhTrac(function () { MB.tt.sinhTrac = true; g.classList.add('on'); MB.bao('Đã bật đăng nhập nhanh.'); }); }
            else { MB.tt.sinhTrac = false; MB.bao('Đã tắt đăng nhập nhanh.'); }
          });
        } },

      { ma: 'II.01-10', ten: 'Xác nhận đăng xuất', uc: 'UC311', cha: 'II.02-01',
        ghi: ['Mở từ tab Cá nhân, mục Đăng xuất. Hộp xác nhận đè lên màn Cá nhân.', '«Đăng xuất»: hủy phiên làm việc, xóa dữ liệu phiên trên máy, về màn Đăng nhập. Thiết lập đăng nhập nhanh vẫn giữ.'],
        ve: function (tt) {
          var nen = MB.veMan('II.02-01', tt) || khung({ nav: nav({ tieuDe: 'Cá nhân', lon: 1 }), body: '', tab: 4 });
          return phuLen(nen, hopXacNhan('Đăng xuất?', 'Sau khi đăng xuất, bạn cần đăng nhập lại để sử dụng các chức năng của ứng dụng.', [['Hủy'], ['Đăng xuất', 'do']]));
        },
        bam: [['.al-f span', 'Hủy', 'lui', '«Hủy»'], ['.al-f span', 'Đăng xuất', function () { MB.dangXuat(); }, '«Đăng xuất»', 'II.01-01 Đăng nhập']] },

      { ma: 'II.01-11', ten: 'Hết phiên làm việc', uc: 'UC311', cha: 'II.01-01',
        ghi: ['Theo SRS Đăng xuất TH2: không thao tác quá thời gian chờ theo cấu hình (mặc định 15 phút) thì hệ thống tự đăng xuất.',
          'Trên mobile, mở lại ứng dụng sau thời gian chờ thì hiện hộp báo này rồi về màn Đăng nhập. Nếu đã bật đăng nhập nhanh thì chỉ cần xác thực sinh trắc.'],
        ve: function (tt) {
          return phuLen(manDN(tt), hopXacNhan('Phiên làm việc đã hết hạn', 'Hệ thống đã tự động đăng xuất do không có thao tác trong thời gian quy định. Vui lòng đăng nhập lại.', [['Đăng nhập lại', 'dam']]));
        },
        bam: [['.al-f span', 'Đăng nhập lại', function () { MB.nhay('II.01-01'); }, '«Đăng nhập lại»', 'II.01-01 Đăng nhập']] }
    ]
  });
})();
