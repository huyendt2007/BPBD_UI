/* Phần II.01 Quản lý xác thực người dùng - Ứng dụng Cán bộ.
   Viết theo phần mẫu App_Khach_hang/phan/II.01_Xac_thuc.js.
   Căn cứ: SRS Đăng nhập tài khoản cán bộ (Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Dang_nhap_can_bo.md, MH01, MH02),
   SRS Trang chủ Website Quản trị (quy tắc 8: mở Trang chủ sau khi đăng nhập), SRS Đăng xuất (Website khách hàng, Dang_xuat.md, TH1, TH2),
   SRS Đăng nhập khách hàng MH05 (màn nhập mã OTP); trang Website: dang_nhap_can_bo.html, quen_mat_khau.html, doi_mat_khau_lan_dau.html. */
(function () {
  /* Logo, tên hệ thống ở đầu màn đăng nhập */
  function dauDangNhap() {
    var anh = '<img src="' + LOGO_CUC + '" alt="Logo Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước" onerror="anhLoi(this, \'cuc\')">';
    return '<div class="dn-huy">' + anh + '</div><div class="dn-ten1">BỘ TƯ PHÁP</div><div class="dn-ten2">ỨNG DỤNG CÁN BỘ</div>' +
      '<div class="dn-ten3">Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước</div>';
  }

  /* Màn đăng nhập cán bộ. o.loiMk: câu lỗi dưới ô Mật khẩu (trạng thái sai thông tin đăng nhập) */
  function manDN(tt, o) {
    o = o || {};
    var ten = tt.tenDN || o.ten || '';
    var mk = '<div class="fl"><div class="fl-n dn-mk"><span>Mật khẩu<span class="sao-bb">*</span></span><span class="lk">Quên mật khẩu?</span></div>' +
      '<div class="ip' + (o.loiMk ? ' err' : '') + '" data-mk="1"><span class="ph">Nhập mật khẩu</span><i class="fa-solid fa-eye-slash ip-ic"></i></div>' +
      (o.loiMk ? '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + o.loiMk + '</div>' : '') + '</div>';
    return '<div class="dn-nen"><div class="dn-wm">' + trongDong(200, 1.4) + '</div></div>' + heroNen(true) + '<div class="dn-sb">' + sb() + '</div>' +
      '<div class="body dn-body">' + dauDangNhap() +
      truong('Tên đăng nhập', esc(ten), { bb: 1, ph: 'Nhập tên đăng nhập hoặc Email' }) + mk +
      '<div class="dn-r">' + oTich('Ghi nhớ đăng nhập', false) + '</div>' +
      btn('Đăng nhập', 'f') + nutSinhTrac() +
      '<div class="dn-ho">Dành cho cán bộ Trung tâm đăng ký, cơ quan quản lý và quản trị hệ thống</div></div><div class="hi"></div>';
  }

  /* Hiện câu lỗi ngay dưới ô có nhãn tương ứng trên màn đang mở */
  function baoLoi(nhan, chu) {
    var fl = MB.$$('.fl').filter(function (f) {
      var n = f.querySelector('.fl-n');
      return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan;
    })[0];
    if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er');
    if (cu) cu.remove();
    ip.classList.add('err');
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  /* Nút đăng nhập nhanh: thiết bị đã bật thì xác thực sinh trắc; chưa bật thì hướng dẫn bật sau khi đăng nhập bằng mật khẩu */
  function dnSinhTrac() {
    if (MB.tt.sinhTrac) { MB.sinhTrac(function () { MB.tt.vaiTro = MB.tt.vaiTro || 'cv'; vaoTrangChu(); }); return; }
    var ten = AND() ? 'vân tay' : 'Face ID';
    MB.hoi('Chưa bật đăng nhập bằng ' + ten, 'Thiết bị này chưa được thiết lập đăng nhập bằng ' + ten + '. Vui lòng đăng nhập bằng tên đăng nhập và mật khẩu, sau đó bật tại mục Cá nhân, Đăng nhập nhanh.', [['Đóng', 'dam']]);
  }

  /* Vào Trang chủ sau khi xác thực xong; lần đầu thì mời bật đăng nhập nhanh */
  function vaoTrangChu() {
    MB.di('TC-01', 0);
    if (!MB.tt.hoiSinhTrac) {
      MB.tt.hoiSinhTrac = 1;
      MB.hoi(AND() ? 'Đăng nhập bằng vân tay?' : 'Đăng nhập bằng Face ID?',
        'Lần đăng nhập sau, ứng dụng xác thực bằng ' + (AND() ? 'vân tay' : 'khuôn mặt') + ' thay cho mật khẩu. Có thể tắt tại mục Cá nhân, Đăng nhập nhanh.',
        [['Để sau'], ['Bật', 'dam', function () { MB.tt.sinhTrac = true; MB.bao('Đã bật đăng nhập nhanh.'); }]]);
    }
  }

  /* Bấm «Đăng nhập»: kiểm trường bắt buộc (TH1); đúng thì sang đổi mật khẩu (TH5, TH6) hoặc xác thực OTP (TH7) */
  function dangNhap() {
    if (!MB.kiem()) return;
    var ten = MB.giaTri('Tên đăng nhập');
    MB.tt.tenDN = ten;
    MB.tt.vaiTro = /lanhdao/i.test(ten) ? 'ld' : 'cv';
    if (MB.tt.matKhauTam) { MB.di('II.01-05'); return; }
    MB.tt.dem = undefined; MB.tt.otp = 0;
    MB.di('II.01-04');
  }

  /* Bấm «Quên mật khẩu?»: dùng Tên đăng nhập đang nhập trên màn (SRS MH01, chức năng 3) */
  function quenMk() {
    var ten = MB.giaTri('Tên đăng nhập');
    if (!ten) { baoLoi('Tên đăng nhập', 'Đây là trường bắt buộc'); return; }
    MB.hoi('Cấp lại mật khẩu?', 'Hệ thống tạo mật khẩu tạm thời mới và gửi tới Email đã liên kết với tài khoản «' + esc(ten) + '».',
      [['Hủy'], ['Đồng ý', 'dam', function () { MB.tt.tenDN = ten; MB.tt.matKhauTam = 1; MB.di('II.01-06'); }]]);
  }

  /* Thao tác dùng chung cho các trạng thái của màn đăng nhập */
  var BAM_DN = [
    ['.btn', 'Đăng nhập', dangNhap, '«Đăng nhập»', 'kiểm trường bắt buộc rồi sang xác thực OTP hoặc đổi mật khẩu'],
    ['.btn', '~Đăng nhập bằng', dnSinhTrac, 'Nút đăng nhập nhanh', 'đã bật: xác thực sinh trắc rồi vào Trang chủ; chưa bật: hộp hướng dẫn bật'],
    ['.lk', 'Quên mật khẩu?', quenMk, '«Quên mật khẩu?»', 'cấp lại mật khẩu tạm thời']
  ];
  /* Các ô của màn đổi mật khẩu (dùng chung cho II.01-05 và II.01-08) */
  function oDoiMk() {
    return truong('Mật khẩu hiện tại', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu đang dùng' }) +
      truong('Mật khẩu mới', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu mới' }) +
      truong('Xác nhận mật khẩu mới', '', { bb: 1, mk: 1, ph: 'Nhập lại mật khẩu mới' }) +
      ghiNho('<b>Quy tắc độ phức tạp mật khẩu mới:</b><br>• Độ dài từ 8 đến 20 ký tự<br>• Có ít nhất một chữ hoa, một chữ thường, một chữ số và một ký tự đặc biệt<br>• Không trùng mật khẩu hiện tại');
  }
  /* Kiểm mật khẩu mới theo thứ tự trường hợp của SRS MH02 */
  function kiemMk() {
    if (!MB.kiem()) return false;
    var cu = MB.giaTri('Mật khẩu hiện tại'), moi = MB.giaTri('Mật khẩu mới'), xn = MB.giaTri('Xác nhận mật khẩu mới');
    if (moi.length > 20 || cu.length > 20) { baoLoi(moi.length > 20 ? 'Mật khẩu mới' : 'Mật khẩu hiện tại', (moi.length > 20 ? 'Mật khẩu mới' : 'Mật khẩu hiện tại') + ' không hợp lệ hoặc vượt quá độ dài cho phép.'); return false; }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,20}$/.test(moi)) { baoLoi('Mật khẩu mới', 'Mật khẩu mới không đạt độ phức tạp yêu cầu (Phải từ 8-20 ký tự, chứa chữ hoa, chữ thường, số và ký tự đặc biệt).'); return false; }
    if (xn !== moi) { baoLoi('Xác nhận mật khẩu mới', 'Xác nhận mật khẩu mới không khớp.'); return false; }
    if (moi === cu) { baoLoi('Mật khẩu mới', 'Mật khẩu mới không được trùng với mật khẩu cũ.'); return false; }
    return true;
  }

  MB.phan({
    ma: 'II.01', ten: 'Quản lý xác thực người dùng',
    uc: [['UC580', 'Đăng nhập tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT'], ['UC583', 'Đăng xuất tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT'],
      ['UC581', 'Quên mật khẩu tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT'], ['UC582', 'Đổi mật khẩu tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT']],
    nguon: ['SRS Đăng nhập tài khoản cán bộ (Dang_nhap_can_bo.md, MH01, MH02)', 'SRS Trang chủ Website Quản trị (quy tắc 8)', 'SRS Đăng xuất tài khoản (Dang_xuat.md, TH1, TH2)',
      'SRS Đăng nhập khách hàng MH05 (màn nhập mã OTP)', 'Website quản trị: dang_nhap_can_bo.html, quen_mat_khau.html, doi_mat_khau_lan_dau.html'],
    ghi: ['Tài khoản cán bộ dùng chung với Website quản trị; ứng dụng cán bộ không có đăng nhập bằng VNeID.',
      'Màn II.01-09 bổ sung cho mobile: đăng nhập nhanh bằng Face ID (iOS) hoặc vân tay (Android). Sau lần đăng nhập đầu bằng tên đăng nhập và mật khẩu, ứng dụng hỏi một lần có bật không.',
      'Bản dựng thử: mật khẩu nhập bất kỳ đều đúng. Tên đăng nhập có chữ «lanhdao» (ví dụ lanhdao@moj.gov.vn) thì vào bằng tài khoản Lãnh đạo đơn vị (minh họa Phân công ở phần II.21); tên khác vào bằng tài khoản Chuyên viên nghiệp vụ.',
      'Ứng dụng không có Ảnh mã xác nhận và ô Mã xác nhận như Website (BA chốt ngày 22/12/2026). Chống dò mật khẩu dựa vào khóa tạm sau nhiều lần nhập sai ([BR-SEC-050]) và xác thực OTP khi nhóm tài khoản bật xác thực đa nhân tố.',
      'Cần BA xác nhận: (1) đăng nhập nhanh bằng sinh trắc có thay cho bước OTP khi nhóm tài khoản bật xác thực đa nhân tố không; (2) SRS chưa có màn Đổi mật khẩu chủ động của cán bộ (UC582), bản dựng thử dùng lại quy tắc MH02.'],
    man: [
      { ma: 'II.01-01', ten: 'Đăng nhập cán bộ', uc: 'UC580, UC581',
        ghi: ['Căn cứ: SRS Đăng nhập tài khoản cán bộ MH01. Trường: Tên đăng nhập (Tên đăng nhập hoặc Email, tối đa 255 ký tự), Mật khẩu (tối đa 20 ký tự, có nút ẩn, hiện), Ghi nhớ đăng nhập (mặc định không tích, giữ phiên 30 ngày).',
          'Khác Website: không có Ảnh mã xác nhận, ô Mã xác nhận và «Đổi mã khác» (chức năng 4 của SRS MH01); không áp dụng TH8 sai mã xác nhận.',
          'TH1 bỏ trống: [MSG-ERR-VAL-001] dưới từng ô. TH2 vượt độ dài: [MSG-ERR-UC001-008]. TH3 sai thông tin: [MSG-ERR-UC001-007], sai quá 5 lần ([BR-SEC-050]) tạm khóa 15 phút, báo [MSG-ERR-SEC-001] (xem II.01-02). TH4 tài khoản Bị khóa, Đóng: [MSG-ERR-UC001-006] (xem II.01-03).',
          'TH5, TH6 (mật khẩu khởi tạo, tạm thời, quá 90 ngày theo [BR-SEC-052]): sang II.01-05. TH7 (nhóm bật MFA): sang II.01-04. Hợp lệ: mở Trang chủ TC-01.',
          '«Quên mật khẩu?» (UC581, chức năng 3): dùng Tên đăng nhập đang nhập trên màn, không có màn riêng như trang Website quen_mat_khau.html. Ô trống: [MSG-ERR-VAL-001]; không tồn tại: [MSG-ERR-UC001-003]; bị khóa, đóng: [MSG-ERR-UC001-006]. Mobile thêm hộp xác nhận để tránh bấm nhầm.',
          'Mật khẩu mặc định ẩn ký tự, biểu tượng mắt gạch chéo; bấm để hiện, biểu tượng chuyển thành mắt mở.',
          'Nút «Đăng nhập bằng Face ID» (iOS) hoặc «Đăng nhập bằng vân tay» (Android) luôn hiện dưới nút Đăng nhập. Thiết bị đã bật đăng nhập nhanh thì xác thực rồi vào Trang chủ; chưa bật thì hiện hộp hướng dẫn: đăng nhập bằng mật khẩu, đồng ý bật ở hộp mời sau lần đăng nhập đầu hoặc bật tại Cá nhân, Đăng nhập nhanh.'],
        ve: function (tt) { return manDN(tt); }, bam: BAM_DN },

      { ma: 'II.01-02', ten: 'Sai thông tin đăng nhập', uc: 'UC580', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS MH01, chức năng Đăng nhập TH3. Tên đăng nhập hoặc Mật khẩu không chính xác: tăng số lần nhập sai liên tiếp, báo [MSG-ERR-UC001-007] dưới ô Mật khẩu.',
          'Sai liên tiếp quá số lần cấu hình (mặc định 5 lần, [BR-SEC-050]): tạm khóa quyền đăng nhập 15 phút, báo [MSG-ERR-SEC-001]; trạng thái hồ sơ tài khoản không đổi.'],
        ve: function (tt) { return manDN(tt, { ten: 'tranthuha@moj.gov.vn', loiMk: 'Tên đăng nhập/Email hoặc mật khẩu không chính xác.' }); },
        bam: BAM_DN },

      { ma: 'II.01-03', ten: 'Tài khoản bị khóa hoặc đóng', uc: 'UC580, UC581', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS MH01, chức năng Đăng nhập TH4 và Quên mật khẩu TH3. Tài khoản ở trạng thái Bị khóa hoặc Đóng: từ chối đăng nhập, từ chối cấp lại mật khẩu, báo [MSG-ERR-UC001-006].',
          'Website hiện dạng thông báo nổi; mobile hiện hộp thông báo đè lên màn đăng nhập.'],
        ve: function (tt) {
          return phuLen(manDN(tt, { ten: 'tranthuha@moj.gov.vn' }), hopXacNhan('Không thể đăng nhập', 'Tài khoản đang bị khóa hoặc Đóng. Vui lòng liên hệ quản trị hệ thống để được hỗ trợ.', [['Đóng', 'dam']]));
        },
        bam: [['.al-f span', 'Đóng', function () { MB.nhay('II.01-01'); }, '«Đóng»', 'II.01-01 Đăng nhập cán bộ']] },

      { ma: 'II.01-04', ten: 'Xác thực OTP qua Email', uc: 'UC580', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS MH01 TH7. Chỉ hiện khi nhóm tài khoản cán bộ bật xác thực đa nhân tố theo Cấu hình bảo mật đa nhân tố (UC562), phương thức Email OTP. Bản dựng thử minh họa tài khoản thuộc nhóm có bật.',
          'SRS cán bộ chưa mô tả màn này; bản dựng thử theo SRS Đăng nhập khách hàng MH05: mã 6 chữ số, hiệu lực 120 giây, đếm ngược trên màn. Bỏ trống: [MSG-ERR-VAL-001]; hết giờ: [MSG-ERR-SEC-003]; sai quá số lần: [MSG-ERR-SEC-002].',
          'Trên mobile, bàn phím số tự mở và máy gợi ý mã OTP từ thư.'],
        ve: function (tt) {
          return khung({ nav: nav({ tieuDe: 'Xác thực đăng nhập', lui: 'Đăng nhập' }),
            body: '<div class="tron" style="margin:26px auto 14px"><i class="fa-solid fa-envelope-open-text"></i></div><div class="c-t">Nhập mã xác thực</div>' +
              '<div class="c-p">Mã OTP gồm 6 chữ số đã gửi tới Email <b>tran***@moj.gov.vn</b></div>' +
              '<div class="otp">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<span class="' + (i === 0 ? 'on' : '') + '"></span>'; }).join('') + '</div>' +
              '<div class="c-p">Mã hết hiệu lực sau <b class="dem">' + (tt.dem === undefined ? 120 : tt.dem) + ' giây</b></div><div class="c-p"><span class="lk">Gửi lại mã</span></div>',
            duoi: btn('Xác nhận', 'f') });
        },
        bam: [
          ['.otp', null, function (el) { [].forEach.call(el.querySelectorAll('span'), function (s, i) { s.textContent = '284719'[i]; s.classList.remove('on'); }); MB.tt.otp = 1; var e = MB.$('.otp-er'); if (e) e.remove(); }, 'Ô mã OTP', 'điền mã máy gợi ý'],
          ['.btn', 'Xác nhận', function () {
            if (!MB.tt.otp) { if (!MB.$('.otp-er')) MB.$('.otp').insertAdjacentHTML('afterend', '<div class="er otp-er" style="text-align:center"><i class="fa-solid fa-circle-exclamation"></i> Đây là trường bắt buộc</div>'); return; }
            vaoTrangChu();
          }, '«Xác nhận»', 'vào Trang chủ'],
          ['.lk', 'Gửi lại mã', function () { MB.tt.dem = 120; MB.tt.otp = 0; MB.ve(); MB.bao('Đã gửi lại mã OTP tới Email đăng ký.'); }, '«Gửi lại mã»', 'đếm lại 120 giây']
        ],
        sau: function (scr) {
          var b = scr.querySelector('.dem'); if (MB.tt.dem === undefined) MB.tt.dem = 120;
          MB.hen.push(setInterval(function () { if (MB.tt.dem > 0) MB.tt.dem--; b.textContent = MB.tt.dem + ' giây'; }, 1000));
        } },

      { ma: 'II.01-05', ten: 'Đổi mật khẩu lần đầu, mật khẩu hết hạn', uc: 'UC580, UC581', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS MH02. Mở khi tài khoản mới cấp, vừa nhận mật khẩu tạm thời (Quên mật khẩu) hoặc mật khẩu quá thời hạn (mặc định 90 ngày, [BR-SEC-052]).',
          'Kiểm theo thứ tự: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2 vượt độ dài [MSG-ERR-UC001-008]; TH3 không đạt độ phức tạp [BR-VAL-006], [MSG-ERR-VAL-006]; TH4 xác nhận không khớp [MSG-ERR-VAL-011]; TH5 trùng mật khẩu cũ [MSG-ERR-VAL-010]; TH6 mật khẩu hiện tại sai [MSG-ERR-UC001-012].',
          'Lưu thành công: tắt cờ bắt buộc đổi mật khẩu, báo [MSG-SUC-SYS-004], mở Trang chủ. «Hủy»: hủy phiên đăng nhập tạm thời, về màn Đăng nhập.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Đổi mật khẩu bắt buộc', lui: 'Đăng nhập' }),
            body: '<div class="the-tt t-warn"><div class="tt-1"><i class="fa-solid fa-key"></i>Cần đặt mật khẩu mới</div><div class="tt-p" style="margin-top:4px">Tài khoản đang dùng mật khẩu khởi tạo, mật khẩu tạm thời hoặc mật khẩu đã hết hạn. Vui lòng cập nhật mật khẩu mới để tiếp tục.</div></div><div style="height:10px"></div>' + oDoiMk(),
            duoi: btn('Hủy', 't') + btn('Lưu mật khẩu', 'f') });
        },
        bam: [['.btn', 'Lưu mật khẩu', function () { if (!kiemMk()) return; MB.tt.matKhauTam = 0; MB.xoaGt(); MB.bao('Đổi mật khẩu thành công. Đang chuyển hướng...'); vaoTrangChu(); }, '«Lưu mật khẩu»', 'kiểm quy tắc rồi vào Trang chủ'],
          ['.btn', 'Hủy', function () { MB.xoaGt(); MB.nhay('II.01-01'); }, '«Hủy»', 'II.01-01 Đăng nhập cán bộ']] },

      { ma: 'II.01-06', ten: 'Đã cấp mật khẩu tạm thời', uc: 'UC581', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS MH01, chức năng Quên mật khẩu TH hợp lệ: tạo mật khẩu tạm thời theo [BR-VAL-006], bật cờ bắt buộc đổi mật khẩu, gửi Email, ghi nhật ký, báo [MSG-SUC-UC001-001] và giữ nguyên màn Đăng nhập.',
          'Mobile hiện câu thông báo trong hộp đè lên màn Đăng nhập; «Đóng» giữ Tên đăng nhập đã nhập. Lần đăng nhập sau bằng mật khẩu tạm thời sẽ sang II.01-05.'],
        ve: function (tt) {
          return phuLen(manDN(tt, { ten: 'tranthuha@moj.gov.vn' }), hopXacNhan('Đã gửi mật khẩu tạm thời',
            'Hệ thống đã tạo mật khẩu tạm thời mới và gửi tới địa chỉ Email của bạn.<br><br>Vui lòng đăng nhập bằng mật khẩu tạm thời, sau đó đặt mật khẩu mới.', [['Đóng', 'dam']]));
        },
        bam: [['.al-f span', 'Đóng', function () { MB.tt.matKhauTam = 1; MB.nhay('II.01-01'); }, '«Đóng»', 'II.01-01 Đăng nhập cán bộ']] },

      { ma: 'II.01-08', ten: 'Đổi mật khẩu', uc: 'UC582', cha: 'TC-03',
        ghi: ['Mở từ tab Cá nhân, mục Đổi mật khẩu.', 'SRS Website quản trị chưa có màn Đổi mật khẩu chủ động của cán bộ; bản dựng thử dùng quy tắc của SRS Đăng nhập tài khoản cán bộ MH02 (các TH1 đến TH6, [BR-VAL-006]).',
          'Hợp lệ: lưu mật khẩu mới, cập nhật ngày đổi mật khẩu gần nhất, ghi nhật ký, báo [MSG-SUC-SYS-004] rồi quay lại Cá nhân. «Hủy»: quay lại, không lưu.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Đổi mật khẩu', lui: 'Cá nhân' }), body: '<div style="height:12px"></div>' + oDoiMk(), duoi: btn('Hủy', 't') + btn('Lưu', 'f') });
        },
        bam: [['.btn', 'Lưu', function () { if (!kiemMk()) return; MB.xoaGt(); MB.lui(); MB.bao('Đổi mật khẩu thành công. Đang chuyển hướng...'); }, '«Lưu»', 'kiểm quy tắc rồi quay lại Cá nhân'],
          ['.btn', 'Hủy', function () { MB.xoaGt(); MB.lui(); }, '«Hủy»', 'quay lại Cá nhân']] },

      { ma: 'II.01-09', ten: 'Đăng nhập nhanh bằng Face ID, vân tay', them: true, cha: 'TC-03',
        ghi: ['Bổ sung cho mobile: dùng Face ID (iOS) hoặc vân tay (Android) thay cho mật khẩu khi đăng nhập ứng dụng.',
          'Bật công tắc thì máy hỏi xác thực sinh trắc một lần. Ứng dụng chỉ lưu khóa đăng nhập trong vùng bảo mật của máy, không lưu mật khẩu.',
          'Ngoài màn này, ứng dụng hỏi một lần sau lần đăng nhập đầu bằng tên đăng nhập và mật khẩu (nút «Để sau», «Bật»). Đăng xuất vẫn giữ thiết lập.'],
        ve: function (tt) {
          var ten = AND() ? 'Đăng nhập bằng vân tay' : 'Đăng nhập bằng Face ID';
          return khung({ nav: nav({ tieuDe: 'Đăng nhập nhanh', lui: 'Cá nhân' }),
            body: '<div class="tron" style="margin:22px auto 14px"><i class="fa-solid ' + (AND() ? 'fa-fingerprint' : 'fa-faceid') + '"></i></div>' +
              nhom('', [dong({ chu: ten, gt: gat(!!tt.sinhTrac), chev: false, cls: 'sth-r' })], 'Khi bật, ứng dụng xác thực bằng ' + (AND() ? 'vân tay' : 'khuôn mặt') + ' thay cho mật khẩu khi đăng nhập.') +
              nhom('Thiết bị đang đăng nhập', [dong({ ic: 'fa-mobile-screen', mau: '#2563EB', chu: AND() ? 'Điện thoại Android này' : 'iPhone này', phu: 'Đăng nhập lúc 08:41 ngày 22/12/2026', chev: false, gt: tag('Đang dùng') })]) });
        },
        sau: function (scr) {
          var g = scr.querySelector('.gat');
          g.addEventListener('mb-doi', function (e) {
            if (e.detail) { g.classList.remove('on'); MB.sinhTrac(function () { MB.tt.sinhTrac = true; MB.tt.hoiSinhTrac = 1; g.classList.add('on'); MB.bao('Đã bật đăng nhập nhanh.'); }); }
            else { MB.tt.sinhTrac = false; MB.bao('Đã tắt đăng nhập nhanh.'); }
          });
        } },

      { ma: 'II.01-10', ten: 'Xác nhận đăng xuất', uc: 'UC583', cha: 'TC-03',
        ghi: ['Mở từ tab Cá nhân, mục Đăng xuất. Hộp xác nhận đè lên màn Cá nhân.',
          'Căn cứ: SRS Đăng xuất TH1. «Đăng xuất»: thu hồi phiên làm việc, xóa dữ liệu Ghi nhớ đăng nhập và dữ liệu phiên trên máy, ghi nhật ký «Đăng xuất chủ động», về màn Đăng nhập. Thiết lập đăng nhập nhanh vẫn giữ.'],
        ve: function (tt) {
          var nen = MB.veMan('TC-03', tt) || khung({ nav: nav({ tieuDe: 'Cá nhân', lon: 1 }), body: '', tab: 4 });
          return phuLen(nen, hopXacNhan('Đăng xuất?', 'Phiên làm việc trên thiết bị này sẽ kết thúc. Vui lòng đăng nhập lại để tiếp tục sử dụng ứng dụng.', [['Hủy'], ['Đăng xuất', 'do']]));
        },
        bam: [['.al-f span', 'Hủy', 'lui', '«Hủy»'], ['.al-f span', 'Đăng xuất', function () { MB.dangXuat(); }, '«Đăng xuất»', 'II.01-01 Đăng nhập cán bộ']] },

      { ma: 'II.01-11', ten: 'Hết phiên làm việc', uc: 'UC583', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS Đăng xuất TH2 và SRS Đăng nhập tài khoản cán bộ (thời gian chờ phiên mặc định 15 phút, cấu hình tại UC553). Không thao tác quá thời gian chờ thì hệ thống tự đăng xuất, ghi nhật ký «Đăng xuất tự động do hết hạn phiên».',
          'Trên mobile, mở lại ứng dụng sau thời gian chờ thì hiện hộp thông báo này rồi về màn Đăng nhập. Đã bật đăng nhập nhanh thì dùng nút đăng nhập nhanh trên màn Đăng nhập.'],
        ve: function (tt) {
          return phuLen(manDN(tt), hopXacNhan('Hết phiên làm việc', 'Phiên làm việc đã hết hạn. Vui lòng đăng nhập lại.', [['Đăng nhập lại', 'dam']]));
        },
        bam: [['.al-f span', 'Đăng nhập lại', function () { MB.nhay('II.01-01'); }, '«Đăng nhập lại»', 'II.01-01 Đăng nhập cán bộ']] }
    ]
  });
})();
