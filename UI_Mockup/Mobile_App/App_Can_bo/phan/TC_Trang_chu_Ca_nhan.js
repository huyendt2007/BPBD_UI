/* Phần TC Trang chủ, thông báo và cá nhân - Ứng dụng Cán bộ (bổ sung cho mobile: khung điều hướng của ứng dụng).
   Căn cứ: SRS Trang chủ Website Quản trị (Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Trang_chu_Website_Quan_tri.md, MH01),
   SRS Thông tin cá nhân cán bộ (Thong_tin_ca_nhan_can_bo.md, MH01); trang Website quản trị HomePageAdmin.html, danh_sach_thong_bao.html, thong_tin_ca_nhan_can_bo.html.
   Đọc trạng thái dùng chung trong MB.tt: vaiTro (đặt ở II.01-01), htSo (số yêu cầu hỗ trợ, do phần II.21 cập nhật), sinhTrac (II.01-09).
   Đặt trước khi sang phần II.21: htLoc (bộ lọc), htMa, htVt (yêu cầu cần mở). */
(function () {
  var DV_TC = 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội, Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước';
  var DV_CN = 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội - Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước';
  /* Tài khoản mẫu theo vai trò đăng nhập */
  var CB = {
    cv: { ten: 'Trần Thu Hà', tat: 'TH', chucVu: 'Chuyên viên', email: 'tranthuha@moj.gov.vn', sdt: '0912468357', nhom: 'Đăng ký viên', vaiTro: 'Chuyên viên nghiệp vụ',
      quyen: ['Tra cứu yêu cầu hỗ trợ', 'Tiếp nhận yêu cầu hỗ trợ', 'Trả lời yêu cầu hỗ trợ', 'Đề nghị làm rõ yêu cầu hỗ trợ', 'Xem báo cáo quản lý về biện pháp bảo đảm'], ca: null },
    ld: { ten: 'Phạm Quang Minh', tat: 'PM', chucVu: 'Phó Giám đốc', email: 'phamquangminh@moj.gov.vn', sdt: '0983215746', nhom: 'Lãnh đạo đơn vị', vaiTro: 'Lãnh đạo đơn vị',
      quyen: ['Tra cứu yêu cầu hỗ trợ', 'Phân công xử lý yêu cầu hỗ trợ', 'Hủy phân công xử lý yêu cầu hỗ trợ', 'Xem báo cáo quản lý về biện pháp bảo đảm'],
      ca: { ncc: 'Ban Cơ yếu Chính phủ', serial: '5402 01A3 7C9E 11F0', han: '15/03/2028', tt: 'Đang hoạt động' } }
  };
  var EMAIL_KHAC = ['nguyenhoangnam@moj.gov.vn', 'phamthilan@moj.gov.vn', 'leanhtuan@moj.gov.vn', 'dangquocviet@moj.gov.vn'];
  function vt(tt) { return tt.vaiTro === 'ld' ? 'ld' : 'cv'; }
  function layCB(tt) {
    var v = vt(tt), g = CB[v], s = (tt.cbSua || {})[v] || {}, r = {}, k;
    for (k in g) r[k] = g[k];
    for (k in s) r[k] = s[k];
    return r;
  }
  function soHT(tt) { var v = vt(tt); return (tt.htSo && tt.htSo[v]) || { cv: { cho: 3, dang: 2 }, ld: { cho: 3, dang: 3 } }[v]; }

  /* ---------- Thông báo ---------- */
  var TB = [
    { id: 1, ngay: 'Hôm nay', ic: 'fa-headset', mau: '#047857', chu: 'Có yêu cầu hỗ trợ mới HT-20261222-000158 gửi tới Trung tâm, mức độ ưu tiên Cao.', thoi: '08:42', moi: 1, ma: 'HT-20261222-000158' },
    { id: 2, ngay: 'Hôm nay', ic: 'fa-shield-halved', mau: '#B91C1C', chu: 'Mật khẩu của tài khoản sẽ hết hạn sau 5 ngày. Vui lòng đổi mật khẩu để bảo đảm an toàn thông tin.', thoi: '07:00', moi: 1, man: 'II.01-08' },
    { id: 3, ngay: 'Trước đó', ic: 'fa-headset', mau: '#047857', chu: 'Có yêu cầu hỗ trợ mới HT-20261221-000157 gửi tới Trung tâm, mức độ ưu tiên Trung bình.', thoi: '21/12/2026 16:10', moi: 1, ma: 'HT-20261221-000157' },
    { id: 4, ngay: 'Trước đó', ic: 'fa-reply', mau: '#2563EB', chu: 'Khách hàng Đỗ Minh Khoa đã cập nhật thông tin làm rõ cho yêu cầu hỗ trợ HT-20261220-000151.', thoi: '20/12/2026 14:05', ma: 'HT-20261220-000151' },
    { id: 5, ngay: 'Trước đó', ic: 'fa-diagram-project', mau: '#7C3AED', chu: 'Lãnh đạo Phạm Quang Minh đã phân công cho bạn xử lý yêu cầu hỗ trợ HT-20261220-000151.', thoi: '20/12/2026 09:40', ma: 'HT-20261220-000151', chiCV: 1 },
    { id: 6, ngay: 'Trước đó', ic: 'fa-star', mau: '#D97706', chu: 'Khách hàng Vũ Đức Anh đã đánh giá Hài lòng đối với yêu cầu hỗ trợ HT-20261218-000139.', thoi: '19/12/2026 09:30', ma: 'HT-20261218-000139' },
    { id: 7, ngay: 'Trước đó', ic: 'fa-screwdriver-wrench', mau: '#4B5563', chu: 'Hệ thống bảo trì định kỳ từ 23:00 ngày 26/12/2026 đến 01:00 ngày 27/12/2026.', thoi: '18/12/2026 17:00', ht: 1,
      day: 'Hệ thống bảo trì định kỳ từ 23:00 ngày 26/12/2026 đến 01:00 ngày 27/12/2026. Trong thời gian này, Website quản trị và ứng dụng Cán bộ tạm ngừng phục vụ. Các yêu cầu hỗ trợ khách hàng gửi trong thời gian bảo trì được tiếp nhận sau khi hệ thống hoạt động trở lại.' }
  ];
  function dsTB(tt) { return TB.filter(function (t) { return !t.chiCV || vt(tt) === 'cv'; }); }
  function chuaDoc(t, tt) { return t.moi && !(tt.tbDoc || {})[t.id]; }
  function demChuaDoc(tt) { return dsTB(tt).filter(function (t) { return chuaDoc(t, tt); }).length; }
  function moTB(t) {
    MB.tt.tbDoc = MB.tt.tbDoc || {}; MB.tt.tbDoc[t.id] = 1;
    if (t.ma) { MB.tt.htMa = t.ma; MB.tt.htVt = vt(MB.tt); MB.di('II.21-02'); return; }
    if (t.man) { MB.di(t.man); return; }
    MB.ve();
    MB.bang({ tieuDe: 'Thông báo hệ thống', noiDung: '<div class="hs-p" style="margin:6px 0 10px"><i class="fa-regular fa-clock"></i> ' + t.thoi + '</div><div style="font-size:16px;line-height:23px">' + t.day + '</div>',
      duoi: btn('Đóng', 'f'), bam: [['.btn', 'Đóng', function () { MB.dong(); }]] });
  }

  /* ---------- Chữ ký/ký nháy (SRS Thông tin cá nhân cán bộ, khối V) ---------- */
  function soKB(s) { var n = parseFloat(String(s).replace(',', '.')); return /MB/i.test(s) ? n * 1024 : n; }
  function anhChuKy() {
    return '<svg viewBox="0 0 220 70" width="220" height="70" aria-label="Ảnh chữ ký" role="img"><path d="M10 48 C 26 10, 40 12, 36 44 S 58 66, 70 30 S 88 14, 92 40 C 96 58, 112 52, 118 34 C 124 18, 134 22, 132 42 C 130 58, 150 56, 160 38 C 168 24, 182 30, 178 46 C 176 54, 196 50, 210 36" fill="none" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/><path d="M60 58 L 190 54" stroke="#1E3A8A" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>';
  }
  function khoiChuKy(tt) {
    var co = !tt.ckXoa, ten = tt.chuKy ? tt.chuKy.ten : 'Chu_ky_Tran_Thu_Ha.png', luc = tt.chuKy ? tt.chuKy.luc : '15/11/2026 09:12';
    var khung = co ? '<div style="height:96px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:repeating-conic-gradient(#E5E7EB 0% 25%, #fff 0% 50%) 50% / 16px 16px">' + anhChuKy() + '</div>' +
        '<div class="hs-p" style="margin-top:6px">' + ten + ' · ' + luc + '</div>'
      : '<div style="height:96px;border-radius:10px;border:1.5px dashed var(--fb);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--l2)"><i class="fa-regular fa-image" style="font-size:24px"></i>Chưa có ảnh</div>';
    return '<div class="card ck-khoi"><div class="hs-p" style="margin-bottom:8px">Ảnh PNG hoặc JPG nền trong suốt, tối đa 1 MB, mỗi cạnh từ 40 đến 2000 điểm ảnh. Ảnh được đóng vào văn bản trình ở cấp không ký số khi bạn chọn ký nháy.</div>' + khung +
      '<div style="display:flex;gap:10px;margin-top:10px">' + (co ? btn('Thay ảnh', 't', 'fa-upload') + btn('Xóa ảnh', 'r', 'fa-trash') : btn('Tải ảnh lên', 't', 'fa-upload')) + '</div>' +
      (tt.ckLoi ? '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + tt.ckLoi + '</div>' : '') + '</div>';
  }
  function nhanAnh(t) {
    var loi = '';
    if (!/\.(png|jpe?g)$/i.test(t[0])) loi = 'Tệp không đúng định dạng. Chỉ chấp nhận .png, .jpg, .jpeg.';
    else if (soKB(t[1]) > 1024) loi = 'Dung lượng tệp tin ' + t[0] + ' vượt quá 1MB. Vui lòng kiểm tra lại.';
    MB.tt.tcCuon = 'ck';
    if (loi) { MB.tt.ckLoi = loi; MB.ve(); return; }
    MB.tt.ckLoi = ''; MB.tt.ckXoa = 0; MB.tt.chuKy = { ten: t[0], luc: '22/12/2026 ' + gio() };
    MB.ve(); MB.bao('Cập nhật dữ liệu thành công.');
  }
  function chonAnh() {
    MB.hanhDong('Chọn ảnh chữ ký', [
      ['Chụp ảnh', 'fa-camera', function () { MB.chupAnh(nhanAnh); }],
      ['Thư viện ảnh', 'fa-images', function () { nhanAnh(['Chu_ky_moi.png', '86 KB']); }],
      ['Chọn tệp', 'fa-folder-open', function () { nhanAnh(['Chu_ky_ban_quet.pdf', '240 KB']); }]
    ]);
  }

  /* Nhật ký hoạt động gần đây: [thời gian, hành động, chi tiết, trạng thái] */
  var NK = [
    ['22/12/2026 08:41', 'Đăng nhập', 'Đăng nhập ứng dụng Cán bộ', 'Thành công'],
    ['21/12/2026 16:32', 'Xem yêu cầu hỗ trợ', 'Xem chi tiết yêu cầu HT-20261221-000157', 'Thành công'],
    ['20/12/2026 15:00', 'Tiếp nhận yêu cầu hỗ trợ', 'Tiếp nhận yêu cầu HT-20261220-000151', 'Thành công'],
    ['20/12/2026 10:30', 'Đề nghị làm rõ yêu cầu hỗ trợ', 'Gửi đề nghị làm rõ yêu cầu HT-20261220-000151', 'Thành công'],
    ['19/12/2026 07:58', 'Đăng nhập', 'Mật khẩu không chính xác', 'Thất bại'],
    ['18/12/2026 15:20', 'Trả lời yêu cầu hỗ trợ', 'Gửi câu trả lời yêu cầu HT-20261218-000139', 'Thành công'],
    ['18/12/2026 08:05', 'Đăng nhập', 'Đăng nhập Website Quản trị', 'Thành công'],
    ['16/12/2026 14:10', 'Cập nhật thông tin liên hệ', 'Cập nhật Số điện thoại liên hệ', 'Thành công'],
    ['15/11/2026 09:12', 'Tải ảnh chữ ký', 'Tải lên ảnh Chữ ký/ký nháy', 'Thành công'],
    ['15/11/2026 09:05', 'Đăng nhập', 'Đăng nhập Website Quản trị', 'Thành công']
  ];

  /* Hiện câu lỗi ngay dưới ô có nhãn tương ứng */
  function baoLoi(nhan, chu) {
    var fl = MB.$$('.fl').filter(function (f) { var n = f.querySelector('.fl-n'); return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan; })[0];
    if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er');
    if (cu) cu.remove();
    ip.classList.add('err');
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }

  /* Lối vào các nhóm nghiệp vụ (tab Nghiệp vụ): [icon, tên, màu, mã màn đích] */
  var NV = [
    ['fa-file-pen', 'Chỉnh lý, hủy, khôi phục đăng ký', '#1E3A8A', 'II.12-01'],
    ['fa-scale-balanced', 'Tham mưu xây dựng VBQPPL, chương trình, kế hoạch công tác', '#0F766E', 'II.13-01'],
    ['fa-clipboard-check', 'Kiểm tra và theo dõi thi hành pháp luật', '#B45309', 'II.14-01'],
    ['fa-book-open', 'Hướng dẫn nghiệp vụ và thẩm định', '#0E7490', 'II.15-01'],
    ['fa-chalkboard-user', 'Tập huấn, hội nghị, hội thảo, tọa đàm, nghiên cứu khoa học', '#6D28D9', 'II.16-01'],
    ['fa-people-group', 'Tiếp công dân và giải quyết khiếu nại, tố cáo', '#B91C1C', 'II.17-01'],
    ['fa-earth-asia', 'Hợp tác quốc tế và cải cách hành chính, tư pháp', '#047857', 'II.18-01'],
    ['fa-list-check', 'Công việc theo phân công của lãnh đạo đơn vị', '#4B5563', 'II.19-01']
  ];
  /* Chức năng thường xuyên sử dụng (tối đa 05 mục): [icon, tên mục, phụ, mã màn đích] */
  var HAY_DUNG = [
    ['fa-headset', 'Quản lý yêu cầu hỗ trợ', 'Đã mở 18 lần trong 90 ngày gần nhất', 'II.21-01'],
    ['fa-clipboard-check', 'Kiểm tra và theo dõi thi hành pháp luật', 'Đã mở 9 lần trong 90 ngày gần nhất', 'II.14-01'],
    ['fa-chart-column', 'Báo cáo quản lý về biện pháp bảo đảm', 'Đã mở 6 lần trong 90 ngày gần nhất', 'II.24-01'],
    ['fa-book-open', 'Hướng dẫn nghiệp vụ và thẩm định', 'Đã mở 3 lần trong 90 ngày gần nhất', 'II.15-01'],
    ['fa-chalkboard-user', 'Tập huấn, hội nghị, hội thảo, tọa đàm, nghiên cứu khoa học', 'Chưa mở trong 90 ngày gần nhất', 'II.16-01']
  ];
  /* Việc gần đây theo vai trò: [chữ, phụ, mã yêu cầu] */
  var GAN_DAY = {
    cv: [['Tiếp nhận yêu cầu hỗ trợ HT-20261220-000151', 'Đăng ký thay đổi khi bên nhận bảo đảm đổi tên · 20/12/2026 15:00', 'HT-20261220-000151'],
      ['Đề nghị làm rõ yêu cầu hỗ trợ HT-20261219-000146', 'Sai số khung phương tiện trên phiếu đăng ký đã nộp · 19/12/2026 16:05', 'HT-20261219-000146'],
      ['Trả lời yêu cầu hỗ trợ HT-20261218-000139', 'Hướng dẫn tra cứu thông tin theo số khung phương tiện · 18/12/2026 15:20', 'HT-20261218-000139']],
    ld: [['Phân công yêu cầu hỗ trợ HT-20261220-000151 cho Trần Thu Hà', 'Đăng ký thay đổi khi bên nhận bảo đảm đổi tên · 20/12/2026 09:40', 'HT-20261220-000151'],
      ['Phân công yêu cầu hỗ trợ HT-20261217-000132 cho Lê Anh Tuấn', 'Không tải được tệp hợp đồng thế chấp dung lượng lớn · 17/12/2026 09:20', 'HT-20261217-000132']]
  };
  /* Mã yêu cầu không ngắt dòng ở dấu gạch nối */
  function nb(chu) { return chu.replace(/(HT-\d{8}-\d{6})/g, '<span style="white-space:nowrap">$1</span>'); }
  function moYC(ma) { MB.tt.htMa = ma; MB.tt.htVt = vt(MB.tt); MB.di('II.21-02'); }

  MB.phan({
    ma: 'TC', ten: 'Trang chủ, thông báo và cá nhân', them: true,
    nguon: ['SRS Trang chủ Website Quản trị (MH01)', 'SRS Thông tin cá nhân cán bộ (MH01)', 'Website quản trị: HomePageAdmin.html, danh_sach_thong_bao.html, thong_tin_ca_nhan_can_bo.html'],
    ghi: ['Phần bổ sung cho mobile, không có Use case riêng: khung điều hướng của ứng dụng gồm tab Trang chủ (TC-01), Nghiệp vụ (TC-04), Cá nhân (TC-03) và màn Thông báo (TC-02).',
      'Tài khoản mẫu: Chuyên viên nghiệp vụ Trần Thu Hà; đăng nhập bằng tên có chữ «lanhdao» thì là Lãnh đạo đơn vị Phạm Quang Minh. Đơn vị: Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội.',
      'Cần BA xác nhận: (1) Trang chủ chỉ hiện thẻ của chức năng có trên ứng dụng (Quản lý yêu cầu hỗ trợ); các thẻ khác của Website (Tiếp nhận hồ sơ, Phiếu đăng ký, Ký duyệt hồ sơ, Quản trị hệ thống…) không hiện vì nghiệp vụ đó chỉ làm trên Website; (2) chưa có SRS cho danh sách thông báo và cài đặt thông báo, bản dựng thử theo trang Website danh_sach_thong_bao.html; (3) loại thông báo trên ứng dụng cán bộ.'],
    man: [
      { ma: 'TC-01', lamMoi: 1, ten: 'Trang chủ cán bộ',
        ghi: ['Căn cứ: SRS Trang chủ Website Quản trị MH01. Lời chào «Xin chào, [Họ và tên]», dòng «[Chức vụ] - [Đơn vị]» (đơn vị công tác kèm đơn vị cấp trên), ngày hiện tại dạng «[Thứ], dd/mm/yyyy».',
          'Khối Công việc chờ xử lý: tổng số công việc, dải Biện pháp bảo đảm và thẻ số. Thẻ «Yêu cầu hỗ trợ chờ tiếp nhận» theo quy tắc 6 (thẻ theo bộ lọc Trạng thái Chờ tiếp nhận); bấm thẻ mở II.21-01 đã đặt sẵn bộ lọc. Mobile thêm thẻ «Yêu cầu hỗ trợ đang xử lý» (gồm Đang xử lý và Yêu cầu làm rõ) để cán bộ theo dõi việc đang làm.',
          'Khối Chức năng thường xuyên sử dụng: tối đa 05 mục menu theo quy tắc 7; dòng phụ thay cho tooltip của Website («Đã mở [N] lần trong 90 ngày gần nhất»). Mục bổ sung khi chưa đủ 05 mục ghi «Chưa mở trong 90 ngày gần nhất».',
          'Bổ sung cho mobile: khối Việc gần đây (thao tác gần nhất của cán bộ, bấm để mở đúng yêu cầu), chuông thông báo có số thông báo chưa đọc (mở TC-02). Số trên tab Hỗ trợ KH là số yêu cầu Chờ tiếp nhận.'],
        ve: function (tt) {
          var c = layCB(tt), v = vt(tt), so = soHT(tt), tong = so.cho + so.dang;
          var hay = nhom('Chức năng thường xuyên sử dụng', HAY_DUNG.map(function (h) { return dong({ ic: h[0], mau: '#1E3A8A', chu: h[1], phu: h[2] }); }));
          var gan = nhom('Việc gần đây', GAN_DAY[v].map(function (g) { return dong({ ic: 'fa-clock-rotate-left', mau: '#0E7490', chu: nb(g[0]), phu: g[1] }); }));
          var html = trangChu({ cb: 1, ten: c.ten, phu: c.chucVu + ' - ' + DV_TC + '<div style="margin-top:4px"><i class="fa-regular fa-calendar" style="margin-right:6px"></i>Thứ Ba, 22/12/2026</div>',
            chuong: demChuaDoc(tt), tieuDe: 'Công việc chờ xử lý', hai: 1,
            so: ['<div style="grid-column:1 / -1;font-size:13px;line-height:18px;color:var(--l2)"><i class="fa-solid fa-shield-halved" style="margin-right:6px;color:var(--tint)"></i>Biện pháp bảo đảm · ' + tong + ' công việc</div>',
              cx('m-do', so.cho, 'Yêu cầu hỗ trợ chờ tiếp nhận'), cx('m-cam', so.dang, 'Yêu cầu hỗ trợ đang xử lý')],
            duoi: hay + gan + '<div style="height:16px"></div>', tab: [0, { 1: so.cho }] });
          return html.replace('<span class="r-p">Hôm nay</span>', '<span class="r-p">Tổng <b style="color:var(--tint)">' + tong + '</b> công việc</span>');
        },
        bam: [
          ['.cx', '~chờ tiếp nhận', function () { MB.tt.htLoc = { tt: 'Chờ tiếp nhận' }; MB.di('II.21-01', 0); }, 'Thẻ «Yêu cầu hỗ trợ chờ tiếp nhận»', 'II.21-01 lọc Chờ tiếp nhận'],
          ['.cx', '~đang xử lý', function () { MB.tt.htLoc = { tt: 'Đang xử lý' }; MB.di('II.21-01', 0); }, 'Thẻ «Yêu cầu hỗ trợ đang xử lý»', 'II.21-01 lọc Đang xử lý']
        ].concat(HAY_DUNG.map(function (h) {
          return ['.row', h[1], h[3] === 'II.21-01' ? function () { MB.tt.htLoc = {}; MB.di('II.21-01', 0); } : h[3], 'Dòng «' + h[1] + '»', h[3] === 'II.21-01' ? 'II.21-01 Danh sách yêu cầu hỗ trợ' : undefined];
        })).concat([['.row', '?~HT-20261220-000151', function () { moYC('HT-20261220-000151'); }, 'Việc gần đây', 'II.21-02 Chi tiết yêu cầu'],
          ['.row', '?~HT-20261219-000146', function () { moYC('HT-20261219-000146'); }, 'Việc gần đây', 'II.21-02 Chi tiết yêu cầu'],
          ['.row', '?~HT-20261218-000139', function () { moYC('HT-20261218-000139'); }, 'Việc gần đây', 'II.21-02 Chi tiết yêu cầu'],
          ['.row', '?~HT-20261217-000132', function () { moYC('HT-20261217-000132'); }, 'Việc gần đây', 'II.21-02 Chi tiết yêu cầu']]) },

      { ma: 'TC-02', lamMoi: 1, ten: 'Thông báo', cha: 'TC-01',
        ghi: ['Theo trang Website danh_sach_thong_bao.html (chưa có SRS). Thông báo xếp theo thời gian giảm dần, nhóm «Hôm nay», «Trước đó»; thông báo chưa đọc in đậm, có chấm xanh.',
          'Lọc nhanh «Tất cả», «Chưa đọc» (thay cho ô Trạng thái đọc của Website). «Đánh dấu đọc tất cả» chuyển mọi thông báo sang đã đọc.',
          'Bấm một thông báo: đánh dấu đã đọc rồi mở đúng màn liên quan: yêu cầu hỗ trợ mở II.21-02, nhắc đổi mật khẩu mở II.01-08, thông báo hệ thống mở bảng xem đầy đủ nội dung.',
          'Thông báo đẩy của điện thoại mở thẳng màn liên quan như trên.'],
        ve: function (tt) {
          var loc = tt.tbLoc || 0, ds = dsTB(tt).filter(function (t) { return !loc || chuaDoc(t, tt); }), n = demChuaDoc(tt);
          function nhomTB(ten) {
            var r = ds.filter(function (t) { return t.ngay === ten; });
            return r.length ? nhom(ten, r.map(function (t) { return dong({ ic: t.ic, mau: t.mau, chu: nb(t.chu), phu: t.thoi, chev: false, cls: 'tb-' + t.id + (chuaDoc(t, tt) ? ' tb-moi' : '') }); })) : '';
          }
          return khung({ nav: nav({ tieuDe: 'Thông báo', lui: 'Quay lại' }),
            body: '<div style="height:8px"></div>' + seg(['Tất cả', 'Chưa đọc' + (n ? ' (' + n + ')' : '')], loc) +
              '<div class="hs-1" style="margin:0 2px"><span class="hs-p">' + (n ? n + ' thông báo chưa đọc' : 'Không có thông báo chưa đọc') + '</span>' + (n ? '<span class="lk" style="font-size:14px">Đánh dấu đọc tất cả</span>' : '') + '</div>' +
              (ds.length ? nhomTB('Hôm nay') + nhomTB('Trước đó') : trongKq('Không có thông báo chưa đọc.', 'fa-bell-slash')) + '<div style="height:16px"></div>' });
        },
        bam: TB.map(function (t) { return ['.row.tb-' + t.id, '?', function () { moTB(t); }, 'Thông báo ' + t.id, t.ma ? 'II.21-02 Chi tiết yêu cầu hỗ trợ' : t.man ? 'II.01-08 Đổi mật khẩu' : 'bảng nội dung thông báo hệ thống']; })
          .concat([['.lk', '?Đánh dấu đọc tất cả', function () { MB.tt.tbDoc = MB.tt.tbDoc || {}; TB.forEach(function (t) { MB.tt.tbDoc[t.id] = 1; }); MB.ve(); MB.bao('Đã đánh dấu đọc tất cả thông báo.'); }, '«Đánh dấu đọc tất cả»', 'mọi thông báo sang đã đọc']]),
        sau: function (scr) { var s = scr.querySelector('.body .seg'); s.addEventListener('mb-doi', function (e) { MB.tt.tbLoc = e.detail; MB.xoaGt(); MB.ve(); }); } },

      { ma: 'TC-03', ten: 'Cá nhân',
        ghi: ['Gốc tab Cá nhân. Đầu màn là thẻ tài khoản: chữ viết tắt, Họ và tên, Chức vụ, Email (Tên đăng nhập).',
          'Mục: Thông tin cá nhân (TC-05), Đổi mật khẩu (II.01-08), Đăng nhập nhanh (II.01-09, hiện «Đã bật» hoặc «Chưa bật»), Thông báo (TC-02, kèm số chưa đọc), Cài đặt thông báo (TC-07), Đăng xuất (hộp xác nhận II.01-10).'],
        ve: function (tt) {
          var c = layCB(tt), so = soHT(tt), n = demChuaDoc(tt);
          return khung({ nav: nav({ lon: 1, tieuDe: 'Cá nhân' }), dau: dauTaiKhoan(c.tat, c.ten, c.chucVu + ' · ' + c.email),
            body: nhom('Tài khoản', [dong({ ic: 'fa-id-card', mau: '#1E3A8A', chu: 'Thông tin cá nhân', phu: 'Thông tin liên hệ, đơn vị, chữ ký' }),
                dong({ ic: 'fa-key', mau: '#4B5563', chu: 'Đổi mật khẩu' }),
                dong({ ic: AND() ? 'fa-fingerprint' : 'fa-faceid', mau: '#047857', chu: 'Đăng nhập nhanh', phu: AND() ? 'Vân tay' : 'Face ID', gt: tt.sinhTrac ? 'Đã bật' : 'Chưa bật' })]) +
              nhom('Ứng dụng', [dong({ ic: 'fa-bell', mau: '#B45309', chu: 'Thông báo', so: n || '', soDo: 1 }), dong({ ic: 'fa-sliders', mau: '#0E7490', chu: 'Cài đặt thông báo' })]) +
              nhom('', [dong({ chu: 'Đăng xuất', chev: false, cls: 'do-c' })]) +
              '<div class="gf" style="text-align:center;margin:14px 0 10px">Ứng dụng Cán bộ · Phiên bản 1.0.0</div>',
            tab: [4, { 1: so.cho }] });
        },
        bam: [['.row', 'Thông tin cá nhân', 'TC-05'], ['.row', 'Đổi mật khẩu', 'II.01-08'], ['.row', 'Đăng nhập nhanh', 'II.01-09'],
          ['.row', 'Thông báo', 'TC-02'], ['.row', 'Cài đặt thông báo', 'TC-07'], ['.row', 'Đăng xuất', 'II.01-10']] },

      { ma: 'TC-04', ten: 'Nghiệp vụ',
        ghi: ['Gốc tab Nghiệp vụ: lưới lối vào 8 nhóm nghiệp vụ của Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm (phần II.12 đến II.19). Mỗi ô mở màn đầu của nhóm do phần tương ứng dựng.',
          'Phần II.12 (Chỉnh lý, hủy, khôi phục đăng ký) UC v4 đề xuất bỏ trên mobile, vẫn dựng theo yêu cầu ngày 22/12/2026.',
          'Cần BA xác nhận: ô chỉ hiện khi tài khoản được phân quyền menu tương ứng trên Website (như Trang chủ Website).'],
        ve: function (tt) {
          return khung({ nav: nav({ lon: 1, tieuDe: 'Nghiệp vụ' }),
            body: '<div style="height:4px"></div>' +
              luoi(NV.map(function (x) { return [x[0], x[1], x[2]]; })).replace('class="luoi"', 'class="luoi" style="grid-template-columns:repeat(2,1fr)"') + '<div style="height:16px"></div>',
            tab: [2, { 1: soHT(tt).cho }] });
        },
        bam: NV.map(function (x) { return ['.luoi .o', x[1], x[3]]; }) },

      { ma: 'TC-05', ten: 'Thông tin cá nhân', cha: 'TC-03',
        ghi: ['Căn cứ: SRS Thông tin cá nhân cán bộ MH01. Khối đầu: chữ viết tắt, Họ và tên, Chức vụ, trạng thái tài khoản, thời điểm đăng nhập gần nhất, IP truy cập.',
          'Các khối: Thông tin tài khoản và cá nhân (Email (Tên đăng nhập), Họ và tên, Số điện thoại liên hệ; «Chỉnh sửa» mở TC-06); Thông tin tổ chức và chức vụ (Đơn vị công tác dạng «[Tên đơn vị] - [Tên đơn vị cấp cha gần nhất]», Chức vụ, Nhóm người sử dụng, Vai trò hệ thống, chỉ đọc); Chứng thư số công vụ (chỉ đọc; không có thì «Chưa cấu hình chữ ký số», Trạng thái CA «Không yêu cầu ký số»); Quyền hạn hệ thống gán trực tiếp (nhãn, giá trị mẫu theo Quản lý vai trò); Chữ ký/ký nháy; Nhật ký hoạt động gần đây.',
          'Chữ ký/ký nháy: tối đa 01 ảnh .png, .jpg, .jpeg, tối đa 1 MB, mỗi cạnh 40 đến 2000 điểm ảnh. Sai định dạng [MSG-ERR-FILE-007], quá dung lượng [MSG-ERR-FILE-008], sai kích thước [MSG-ERR-FILE-009], lỗi hiện dưới khối. Tải hợp lệ báo [MSG-SUC-SYS-002]. Xóa ảnh: hộp xác nhận [MSG-CFM-SYS-001], xong báo [MSG-SUC-SYS-006].',
          'Bản dựng thử: «Thư viện ảnh» chọn ảnh hợp lệ; «Chụp ảnh» cho ảnh 1,2 MB (báo quá dung lượng); «Chọn tệp» cho tệp .pdf (báo sai định dạng).',
          'Khác Website: không có nút «Kiểm tra thiết bị Token» vì thiết bị Token ký số cắm vào máy tính, không dùng trên điện thoại. Nhật ký hiện 5 bản ghi mới nhất, «Xem thêm nhật ký» thay cho phân trang.'],
        ve: function (tt) {
          var c = layCB(tt), nk = NK.slice(0, tt.nkThem ? 10 : 5);
          return khung({ nav: nav({ tieuDe: 'Thông tin cá nhân', lui: 'Cá nhân' }),
            body: '<div class="acc" style="margin-top:12px"><span class="av">' + c.tat + '</span><div style="flex:1;min-width:0"><b>' + c.ten + '</b><div class="r-p">' + c.chucVu + '</div><div style="margin-top:4px">' + tag('Đang hoạt động') + '</div></div></div>' +
              '<div class="hs-p" style="margin:8px 4px 0"><i class="fa-regular fa-clock" style="margin-right:4px"></i>Đăng nhập gần nhất: 22/12/2026 08:41 · IP truy cập: 10.12.4.27</div>' +
              nhom('<span>Thông tin tài khoản và cá nhân</span><span class="sua lk">Chỉnh sửa</span>', [kv('Email (Tên đăng nhập)', '<span style="overflow-wrap:anywhere">' + c.email + '</span>'), kv('Họ và tên', c.ten), kv('Số điện thoại liên hệ', c.sdt)]) +
              nhom('Thông tin tổ chức và chức vụ', [kv('Đơn vị công tác', DV_CN), kv('Chức vụ', c.chucVu), kv('Nhóm người sử dụng', c.nhom), kv('Vai trò hệ thống', c.vaiTro)]) +
              nhom('Chứng thư số công vụ', c.ca ? [kv('Nhà cung cấp', c.ca.ncc), kv('Mã số Serial CA', c.ca.serial), kv('Thời hạn sử dụng', c.ca.han), kv('Trạng thái CA', tag(c.ca.tt))]
                : [kv('Chứng thư số', 'Chưa cấu hình chữ ký số'), kv('Trạng thái CA', 'Không yêu cầu ký số')]) +
              '<div class="gh">Quyền hạn hệ thống gán trực tiếp</div><div class="card" style="display:flex;flex-wrap:wrap;gap:6px">' + c.quyen.map(function (q) { return '<span class="tg tg-info" style="white-space:normal">' + q + '</span>'; }).join('') + '</div>' +
              '<div class="gh"><span><i class="fa-solid fa-pen-nib" style="margin-right:6px"></i>Chữ ký/ký nháy</span></div>' + khoiChuKy(tt) +
              nhom('Nhật ký hoạt động gần đây', nk.map(function (x) {
                return dong({ chu: x[1], phu: x[0] + ' · ' + x[2] + ' · IP 10.12.4.27', chev: false, gt: '<span class="tg tg-' + (x[3] === 'Thành công' ? 'ok' : 'err') + '">' + x[3] + '</span>' });
              })) + (tt.nkThem ? '' : '<div style="text-align:center;margin:10px 0"><span class="lk">Xem thêm nhật ký</span></div>') + '<div style="height:16px"></div>' });
        },
        bam: [['.sua', null, 'TC-06', '«Chỉnh sửa»', 'TC-06 Cập nhật thông tin liên hệ'],
          ['.btn', '?Thay ảnh', chonAnh, '«Thay ảnh»', 'chọn ảnh chữ ký mới'], ['.btn', '?Tải ảnh lên', chonAnh, '«Tải ảnh lên»', 'chọn ảnh chữ ký'],
          ['.btn', '?Xóa ảnh', function () {
            MB.hoi('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa bản ghi Chữ ký/ký nháy không?', [['Hủy'], ['Xác nhận', 'do', function () {
              MB.tt.ckXoa = 1; MB.tt.chuKy = null; MB.tt.ckLoi = ''; MB.tt.tcCuon = 'ck'; MB.ve(); MB.bao('Xóa bản ghi thành công.');
            }]]);
          }, '«Xóa ảnh»', 'hộp xác nhận xóa ảnh'],
          ['.lk', '?Xem thêm nhật ký', function () { MB.tt.nkThem = 1; MB.tt.tcCuon = 'nk'; MB.ve(); }, '«Xem thêm nhật ký»', 'hiện thêm 5 bản ghi']],
        sau: function (scr) {
          var c = MB.tt.tcCuon; MB.tt.tcCuon = '';
          var el = c === 'ck' ? scr.querySelector('.ck-khoi') : c === 'nk' ? scr.querySelectorAll('.grp')[4] : null;
          if (el) el.scrollIntoView({ block: 'center' });
        } },

      { ma: 'TC-06', ten: 'Cập nhật thông tin liên hệ', cha: 'TC-05',
        ghi: ['Căn cứ: SRS Thông tin cá nhân cán bộ MH01, chức năng 1 (popup Cập nhật thông tin liên hệ; mobile là màn riêng). Họ và tên, Số điện thoại liên hệ, Email (Tên đăng nhập): bắt buộc, điền sẵn giá trị hiện tại.',
          'TH1 bỏ trống: [MSG-ERR-VAL-001]. TH2 Email trùng Email (Tên đăng nhập) của tài khoản cán bộ khác (không phân biệt hoa thường, bỏ khoảng trắng đầu cuối): [MSG-ERR-VAL-009] dưới ô Email. TH3 Email sai định dạng: [MSG-ERR-VAL-002].',
          'Lưu thành công: báo [MSG-SUC-SYS-002]. Sửa Email thì Tên đăng nhập đổi theo; thông tin trên chứng thư số công vụ không đổi.',
          'Bản dựng thử: nhập Email phamthilan@moj.gov.vn để xem trường hợp trùng Email.'],
        ve: function (tt) {
          var c = layCB(tt);
          return khung({ nav: nav({ tieuDe: 'Cập nhật thông tin liên hệ', lui: 'Quay lại' }),
            body: '<div style="height:12px"></div>' + truong('Họ và tên', c.ten, { bb: 1 }) + truong('Số điện thoại liên hệ', c.sdt, { bb: 1, so: 1 }) + truong('Email (Tên đăng nhập)', c.email, { bb: 1 }) +
              '<div class="note"><i class="fa-solid fa-circle-info"></i><div><b>Lưu ý:</b> Khi thay đổi Email thì tên đăng nhập cũng thay đổi.</div></div>',
            duoi: btn('Hủy bỏ', 't') + btn('Lưu thay đổi', 'f') });
        },
        bam: [['.btn', 'Lưu thay đổi', function () {
          if (!MB.kiem()) return;
          var email = MB.giaTri('Email (Tên đăng nhập)').trim(), v = vt(MB.tt);
          if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) { baoLoi('Email (Tên đăng nhập)', 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)'); return; }
          var khac = EMAIL_KHAC.concat([CB[v === 'ld' ? 'cv' : 'ld'].email]);
          if (khac.indexOf(email.toLowerCase()) >= 0) { baoLoi('Email (Tên đăng nhập)', 'Dữ liệu Email (Tên đăng nhập) \'' + esc(email) + '\' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.'); return; }
          MB.tt.cbSua = MB.tt.cbSua || {};
          MB.tt.cbSua[v] = { ten: esc(MB.giaTri('Họ và tên')), sdt: esc(MB.giaTri('Số điện thoại liên hệ')), email: esc(email) };
          MB.xoaGt(); MB.lui(); MB.bao('Cập nhật dữ liệu thành công.');
        }, '«Lưu thay đổi»', 'kiểm dữ liệu rồi quay lại Thông tin cá nhân'], ['.btn', 'Hủy bỏ', function () { MB.xoaGt(); MB.lui(); }, '«Hủy bỏ»', 'quay lại, không lưu']] },

      { ma: 'TC-07', ten: 'Cài đặt thông báo', them: true, cha: 'TC-03',
        ghi: ['Bổ sung cho mobile: cán bộ chọn nhận thông báo đẩy trên điện thoại và loại thông báo cần nhận.',
          'Tắt thông báo đẩy thì thông báo vẫn lưu trong màn Thông báo của ứng dụng. Thông báo bảo mật tài khoản luôn gửi, không tắt được.',
          'Cần BA xác nhận: danh sách loại thông báo (bản dựng thử đề xuất theo nghiệp vụ có trên ứng dụng).'],
        ve: function (tt) {
          var t = tt.tbCai || {};
          function d(k, chu, phu) { return dong({ chu: chu, phu: phu, gt: gat(t[k] !== 0), chev: false, cls: 'cai-' + k }); }
          return khung({ nav: nav({ tieuDe: 'Cài đặt thông báo', lui: 'Cá nhân' }),
            body: nhom('', [d('day', 'Nhận thông báo đẩy', 'Hiện thông báo trên màn hình khóa của điện thoại')], 'Khi tắt, thông báo vẫn lưu trong mục Thông báo của ứng dụng.') +
              nhom('Loại thông báo', [d('moi', 'Yêu cầu hỗ trợ mới', 'Khách hàng gửi yêu cầu tới đơn vị'), d('pc', 'Phân công, hủy phân công xử lý', 'Yêu cầu hỗ trợ được giao hoặc rút khỏi bạn'),
                d('kh', 'Khách hàng cập nhật, đánh giá', 'Khách hàng bổ sung thông tin làm rõ hoặc đánh giá chất lượng hỗ trợ'), d('ht', 'Thông báo hệ thống', 'Bảo trì, nâng cấp hệ thống')]) +
              nhom('', [dong({ chu: 'Bảo mật tài khoản', phu: 'Mật khẩu sắp hết hạn, đăng nhập trên thiết bị mới', gt: '<span class="hs-p">Luôn bật</span>', chev: false })]) });
        },
        sau: function (scr) {
          scr.querySelectorAll('.gat').forEach(function (g) {
            g.addEventListener('mb-doi', function (e) {
              var k = g.closest('.row').className.match(/cai-(\w+)/)[1];
              MB.tt.tbCai = MB.tt.tbCai || {}; MB.tt.tbCai[k] = e.detail ? 1 : 0;
              MB.bao(e.detail ? 'Đã bật nhận thông báo.' : 'Đã tắt nhận thông báo.');
            });
          });
        } }
    ]
  });
})();
