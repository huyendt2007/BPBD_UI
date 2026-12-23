/* Phần II.03 Trang chủ, liên kết - Ứng dụng Khách hàng.
   Căn cứ: SRS Trang chủ Website khách hàng (Trang_chu_khach_hang.md, UC017.MH01), SRS Thông tin liên kết (Thong_tin_lien_ket.md, UC018.MH01);
   trang Website HomePage_KH.html. Màn Thông báo là chức năng bổ sung cho mobile. */
(function () {
  /* Nội dung băng ảnh theo cấu hình Website quản trị (dữ liệu mẫu) */
  var SLIDE = [
    ['fa-file-shield', 'Đăng ký biện pháp bảo đảm trực tuyến', 'Nộp hồ sơ, thanh toán và nhận kết quả ngay trên điện thoại.', '#1E3A8A', '#2563EB'],
    ['fa-qrcode', 'Tra cứu thông tin bằng mã QR', 'Quét mã trên văn bản chứng nhận để tra cứu thông tin đăng ký.', '#0E7490', '#0891B2'],
    ['fa-credit-card', 'Thanh toán phí trực tuyến', 'Hỗ trợ thanh toán qua ngân hàng và ví điện tử liên kết.', '#B45309', '#D97706']
  ];
  var LIEN_KET = [
    ['fa-scale-balanced', '#1E3A8A', 'Cổng thông tin điện tử Bộ Tư pháp', 'moj.gov.vn', 1],
    ['fa-building-columns', '#B45309', 'Trang thông tin Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', 'dktructuyen.moj.gov.vn', 1],
    ['fa-landmark', '#B91C1C', 'Cổng Dịch vụ công quốc gia', 'dichvucong.gov.vn', 0]
  ];
  var HO_SO = [
    { ma: 'DK-2026-00892', loai: 'Đăng ký lần đầu', tt: 'Chờ thanh toán', soDK: '', ngay: '21/12/2026 14:30', tg: 'Nộp 21/12/2026 14:30' },
    { ma: 'DK-2026-00871', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156435', ngay: '11/12/2026 16:40', tg: 'Hoàn thành 11/12/2026 16:40' },
    { ma: 'DK-2026-00865', loai: 'Đăng ký thay đổi', tt: 'Bị từ chối', soDK: '1505156436', ngay: '09/12/2026 10:15', tg: 'Từ chối 10/12/2026 09:20' }
  ];
  /* Thông báo mẫu: [loại, icon, màu, tiêu đề, nội dung, thời gian, chưa đọc, đích] */
  var THONG_BAO = [
    ['Hồ sơ', 'fa-file-invoice-dollar', '#B45309', 'Hồ sơ đang chờ thanh toán', 'Hồ sơ DK-2026-00892 đã được tiếp nhận và đang chờ thanh toán phí đăng ký.', '14:31 hôm nay', 1, 0],
    ['Hỗ trợ', 'fa-headset', '#047857', 'Có phản hồi mới cho yêu cầu hỗ trợ', 'Cán bộ hỗ trợ đã phản hồi yêu cầu «Không tải được tệp hợp đồng bảo đảm».', '09:12 hôm nay', 1, 'ht'],
    ['Hồ sơ', 'fa-circle-check', '#047857', 'Hồ sơ đã hoàn thành', 'Hồ sơ DK-2026-00871 đã hoàn thành. Văn bản chứng nhận đã được ký số.', '16:40, 11/12/2026', 0, 1],
    ['Hồ sơ', 'fa-circle-xmark', '#B91C1C', 'Hồ sơ bị từ chối', 'Hồ sơ DK-2026-00865 bị từ chối. Xem lý do từ chối trong chi tiết hồ sơ.', '09:20, 10/12/2026', 0, 2],
    ['Hệ thống', 'fa-screwdriver-wrench', '#1E3A8A', 'Thông báo bảo trì hệ thống', 'Hệ thống tạm dừng phục vụ từ 22:00 ngày 27/12/2026 đến 02:00 ngày 28/12/2026 để bảo trì.', '08:00, 08/12/2026', 0, 'ht-tb']
  ];
  function moHoSo(i) { var h = HO_SO[i]; MB.tt.hoSo = { ma: h.ma, loai: h.loai, tt: h.tt, soDK: h.soDK, ngay: h.ngay }; MB.di('II.10-02'); }
  function soChuaDoc(tt) { var d = tt.daDoc || {}; return THONG_BAO.filter(function (t, i) { return t[6] && !d[i]; }).length; }
  function moLienKet(i) { MB.tt.lienKet = i; MB.di('II.03-04'); }

  MB.phan({
    ma: 'II.03', ten: 'Trang chủ, liên kết',
    uc: [['UC306', 'Hiển thị trang chủ của hệ thống'], ['UC307', 'Hiển thị thông tin liên kết']],
    nguon: ['SRS Trang chủ Website khách hàng (UC017.MH01)', 'SRS Thông tin liên kết (UC018.MH01)', 'Website khách hàng: HomePage_KH.html'],
    ghi: ['Trang chủ của ứng dụng dành cho người đã đăng nhập; người chưa đăng nhập dùng màn Đăng nhập, «Tra cứu thông tin» và «Hướng dẫn cấp tài khoản».',
      'Màn Thông báo (II.03-03, II.03-05) là chức năng bổ sung cho mobile: thông báo đẩy khi hồ sơ đổi trạng thái, khi có phản hồi hỗ trợ và thông báo của hệ thống.'],
    man: [
      { ma: 'II.03-01', ten: 'Trang chủ', uc: 'UC306',
        ghi: ['Căn cứ: SRS Trang chủ UC017.MH01. Băng ảnh, nội dung giới thiệu và đường dây nóng lấy theo cấu hình Website quản trị.',
          'Băng ảnh tự chuyển sau mỗi khoảng thời gian cố định; bấm mũi tên hoặc chấm chỉ số để chuyển, đồng thời đếm lại thời gian (chức năng 1 đến 4 của SRS).',
          'Thẻ «Hồ sơ cần chú ý» đếm hồ sơ của tài khoản theo trạng thái trong SRS Quản lý yêu cầu đã đăng ký; bấm thì mở tab Hồ sơ, lọc sẵn trạng thái đó (MB.tt.locTT).',
          'Lưới dịch vụ là lối vào nhanh các chức năng của menu «Đăng ký», «Tra cứu thông tin» và «Hỗ trợ khách hàng» trên Website.',
          'Dòng đường dây nóng màu đỏ ở cuối màn theo SRS; bấm số để gọi.'],
        ve: function (tt) {
          var sld = '<div class="sld">' + SLIDE.map(function (s, i) {
            return '<div class="sld-i' + (i === (tt.slide || 0) ? ' on' : '') + '" style="--a:' + s[3] + ';--b:' + s[4] + '"><i class="fa-solid ' + s[0] + '"></i><b>' + s[1] + '</b><span>' + s[2] + '</span></div>';
          }).join('') + '<span class="sld-mui tr"><i class="fa-solid fa-chevron-left"></i></span><span class="sld-mui ph"><i class="fa-solid fa-chevron-right"></i></span>' +
            '<div class="sld-dot">' + SLIDE.map(function (s, i) { return '<span class="' + (i === (tt.slide || 0) ? 'on' : '') + '"></span>'; }).join('') + '</div></div>';
          return trangChu({ ten: 'Nguyễn Thị Lan', phu: 'Tài khoản đăng ký · Cá nhân', chuong: soChuaDoc(tt), tieuDe: 'Hồ sơ cần chú ý', hai: 1,
            so: [cx('m-cam', 1, 'Chờ thanh toán'), cx('m-do', 1, 'Bị từ chối'), cx('m-xanh', 2, 'Chờ duyệt'), cx('m-tim', 1, 'Lưu nháp')],
            duoi: sld + '<div class="gh">Dịch vụ</div>' +
              luoi([['fa-file-circle-plus', 'Đăng ký biện pháp bảo đảm', '#1E3A8A'], ['fa-file-pen', 'Đăng ký thay đổi', '#0E7490'], ['fa-file-circle-xmark', 'Xóa đăng ký', '#B91C1C'],
                ['fa-bullhorn', 'Thông báo xử lý tài sản', '#B45309'], ['fa-circle-info', 'Yêu cầu cung cấp thông tin', '#047857'], ['fa-copy', 'Yêu cầu cấp bản sao', '#6D28D9'],
                ['fa-magnifying-glass', 'Tra cứu thông tin', '#2563EB'], ['fa-headset', 'Yêu cầu hỗ trợ', '#0F766E'], ['fa-circle-question', 'Câu hỏi thường gặp', '#4B5563']]) +
              '<div class="gh">Hồ sơ gần đây<span class="lk">Xem tất cả</span></div>' +
              HO_SO.slice(0, 2).map(function (h) { return hs({ ma: h.ma, loai: h.loai, tg: h.tg, tt: h.tt }); }).join('') +
              nhom('Thông tin', [dong({ ic: 'fa-link', mau: '#1E3A8A', chu: 'Thông tin liên kết', phu: 'Cổng thông tin Bộ Tư pháp, Cục, Cổng Dịch vụ công quốc gia' }),
                dong({ ic: 'fa-book-open', mau: '#0E7490', chu: 'Giới thiệu hệ thống' }),
                dong({ ic: 'fa-scale-balanced', mau: '#B45309', chu: 'Văn bản quy phạm pháp luật' })]) +
              '<div class="nong">Đường dây nóng tiếp nhận phản ánh, kiến nghị: <b>024.62739690</b></div>',
            tab: 0 });
        },
        bam: [
          ['.cx', null, function (el) { MB.tt.locTT = el.querySelector('.r-n').textContent; MB.di('II.10-01', 0); }, 'Thẻ số theo trạng thái', 'tab Hồ sơ, lọc sẵn trạng thái'],
          ['.sld-mui.tr', null, function () { MB.tt.chuyenSlide(-1); }, 'Mũi tên trái của băng ảnh', 'slide trước'],
          ['.sld-mui.ph', null, function () { MB.tt.chuyenSlide(1); }, 'Mũi tên phải của băng ảnh', 'slide sau'],
          ['.luoi .o', null, function (el, i) {
            /* Ô «Đăng ký mới» mở thẳng phiếu đăng ký mới (Loại tài sản chọn ở phần Tài sản bảo đảm, như Website) */
            if (i === 0) { MB.tt.hoSoNhap = null; MB.tt.dk = null; MB.xoaGt('II.04-03'); MB.xoaGt('II.04-07'); MB.di('II.04-03'); return; }
            MB.di(['II.04-03', 'II.05-01', 'II.06-01', 'II.09-01', 'II.07-01', 'II.08-01', 'II.11-01', 'II.20-01', 'II.22-01'][i]); }, 'Ô dịch vụ', 'màn bắt đầu của dịch vụ'],
          ['.gh .lk', 'Xem tất cả', function () { MB.tt.locTT = ''; MB.di('II.10-01', 0); }, '«Xem tất cả»', 'II.10-01 Hồ sơ'],
          ['.card.vien', null, function (el, i) { moHoSo(i); }, 'Thẻ hồ sơ gần đây', 'II.10-02 Chi tiết hồ sơ'],
          ['.row', 'Thông tin liên kết', 'II.03-02', '«Thông tin liên kết»'],
          ['.row', 'Giới thiệu hệ thống', 'II.03-06', '«Giới thiệu hệ thống»'],
          ['.row', 'Văn bản quy phạm pháp luật', 'II.23-01', '«Văn bản quy phạm pháp luật»'],
          ['.nong b', null, function () { MB.goi('024.62739690'); }, 'Số đường dây nóng', 'gọi điện']
        ],
        sau: function (scr, tt) {
          var ds = scr.querySelectorAll('.sld-i'), dot = scr.querySelectorAll('.sld-dot span');
          function den(k) {
            tt.slide = (k + ds.length) % ds.length;
            [].forEach.call(ds, function (d, i) { d.classList.toggle('on', i === tt.slide); });
            [].forEach.call(dot, function (d, i) { d.classList.toggle('on', i === tt.slide); });
          }
          var hen;
          function dem() { clearInterval(hen); hen = setInterval(function () { den((tt.slide || 0) + 1); }, 4500); MB.hen.push(hen); }
          tt.chuyenSlide = function (b) { den((tt.slide || 0) + b); dem(); };
          [].forEach.call(dot, function (d, i) { d.addEventListener('click', function (e) { e.stopPropagation(); den(i); dem(); }); });
          dem();
        } },

      { ma: 'II.03-02', ten: 'Thông tin liên kết', uc: 'UC307', cha: 'II.03-01',
        ghi: ['Căn cứ: SRS Thông tin liên kết UC018.MH01. Website đặt menu «Liên kết» trên thanh điều hướng; mobile đặt thành màn riêng mở từ Trang chủ.',
          'Danh sách, thứ tự, trạng thái hiển thị theo cấu hình tại Website quản trị (UC540); chỉ hiện liên kết đang ở trạng thái hiển thị.',
          'Liên kết cấu hình «Mở tab mới» (TH1): mở trang trong khung trình duyệt của ứng dụng, có nút mở bằng trình duyệt của máy. Liên kết không cấu hình «Mở tab mới» (TH2): cũng mở trong khung trình duyệt của ứng dụng, vì ứng dụng không có tab.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Thông tin liên kết', lui: 'Trang chủ' }),
            body: nhom('Liên kết', LIEN_KET.map(function (l) {
              return dong({ ic: l[0], mau: l[1], chu: l[2], phu: l[3], gt: '<i class="fa-solid fa-arrow-up-right-from-square"></i>', chev: true });
            })) });
        },
        bam: [['.row', null, function (el, i) { moLienKet(i); }, 'Một liên kết', 'II.03-04 Trang liên kết']] },

      { ma: 'II.03-03', ten: 'Thông báo', them: true, cha: 'II.03-01',
        ghi: ['Bổ sung cho mobile: danh sách thông báo đẩy của tài khoản, mới nhất ở trên; thông báo chưa đọc in đậm, có chấm xanh; biểu tượng chuông ở Trang chủ ghi số thông báo chưa đọc.',
          'Loại thông báo: Hồ sơ (hồ sơ đổi trạng thái: chờ thanh toán, hoàn thành, bị từ chối…), Hỗ trợ (có phản hồi mới), Hệ thống (bảo trì, thay đổi quy định, biểu phí).',
          'Bấm thông báo: đánh dấu đã đọc và mở đúng màn liên quan (chi tiết hồ sơ, yêu cầu hỗ trợ, chi tiết thông báo hệ thống). «Đánh dấu tất cả đã đọc» ở góc phải.',
          'Cần BA xác nhận: danh mục sự kiện gửi thông báo đẩy và thời gian lưu thông báo trên ứng dụng.'],
        ve: function (tt) {
          var d = tt.daDoc || {}, loc = tt.locTB || 0;
          return khung({ nav: nav({ tieuDe: 'Thông báo', lui: 'Trang chủ', phai: '<span class="lk tb-doc">Đọc tất cả</span>' }),
            dau: seg(['Tất cả', 'Chưa đọc (' + soChuaDoc(tt) + ')'], loc),
            body: '<div class="grp tb-ds" style="margin-top:12px">' + THONG_BAO.map(function (t, i) {
              var moi = t[6] && !d[i];
              return dong({ ic: t[1], mau: t[2], chu: t[3], phu: t[4] + '<br>' + t[0] + ' · ' + t[5], cls: (moi ? 'tb-moi' : '') + (loc === 1 && !moi ? ' an-loc' : ''), chev: false });
            }).join('') + '</div>' + (loc === 1 && !soChuaDoc(tt) ? trongKq('Không có thông báo chưa đọc.', 'fa-bell-slash') : '') });
        },
        bam: [
          ['.tb-ds .row', null, function (el, i) {
            MB.tt.daDoc = MB.tt.daDoc || {}; MB.tt.daDoc[i] = 1; var dich = THONG_BAO[i][7];
            if (typeof dich === 'number') moHoSo(dich); else if (dich === 'ht') MB.di('II.20-01'); else { MB.tt.tbXem = i; MB.di('II.03-05'); }
          }, 'Một thông báo', 'màn liên quan: chi tiết hồ sơ, yêu cầu hỗ trợ hoặc chi tiết thông báo'],
          ['.tb-doc', null, function () { MB.tt.daDoc = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }; MB.ve(); MB.bao('Đã đánh dấu tất cả thông báo là đã đọc.'); }, '«Đọc tất cả»', 'đánh dấu đã đọc']
        ],
        sau: function (scr) { var s = scr.querySelector('.seg'); s.addEventListener('mb-doi', function (e) { MB.tt.locTB = e.detail; MB.ve(); }); } },

      { ma: 'II.03-04', ten: 'Trang liên kết mở trong ứng dụng', uc: 'UC307', cha: 'II.03-02',
        ghi: ['Trang của liên kết mở trong khung trình duyệt của ứng dụng (TH1, TH2 của SRS Thông tin liên kết). Thanh trên có địa chỉ trang, nút tải lại; thanh dưới có nút mở bằng trình duyệt của máy và nút chia sẻ.',
          'Nội dung trang là trang thật của cơ quan; bản dựng thử chỉ vẽ khung minh họa.'],
        ve: function (tt) {
          var l = LIEN_KET[tt.lienKet || 0];
          return '<div class="dau">' + sb() + '<div class="nav nav-ios"><span class="nv-l"><span>Đóng</span></span><span class="nv-t" style="font-size:13px;font-weight:500"><i class="fa-solid fa-lock" style="font-size:11px"></i> ' + l[3] + '</span><span class="nv-r"><i class="fa-solid fa-rotate-right"></i></span></div></div>' +
            '<div class="body" data-sat="1" style="padding:0"><div class="wv"><div class="wv-dau' + (tt.lienKet === 2 ? ' xanh' : '') + '">' + l[2] + '<small>' + l[3] + '</small></div>' +
            '<div class="wv-anh"></div><div class="wv-k vua"></div><div class="wv-k"></div><div class="wv-k ngan"></div><div class="wv-anh"></div><div class="wv-k"></div><div class="wv-k vua"></div></div></div>' +
            '<div class="bb">' + btn('Mở bằng trình duyệt', 't', 'fa-compass') + btn('Chia sẻ', 't', 'fa-share-from-square') + '</div><div class="hi"></div>';
        },
        bam: [
          ['.nv-l', null, 'lui', '«Đóng»'],
          ['.nv-r i', null, function () { MB.bao('Đã tải lại trang.'); }, 'Tải lại trang', 'tải lại'],
          ['.btn', 'Mở bằng trình duyệt', function () { var l = LIEN_KET[MB.tt.lienKet || 0]; MB.hoi('Mở bằng trình duyệt?', 'Trang ' + l[3] + ' sẽ được mở bằng trình duyệt của máy.', [['Hủy'], ['Mở', 'dam', function () { MB.bao('Đã mở trang bằng trình duyệt của máy.'); }]]); }, '«Mở bằng trình duyệt»', 'hộp xác nhận của máy'],
          ['.btn', 'Chia sẻ', function () { MB.chiaSe(LIEN_KET[MB.tt.lienKet || 0][3]); }, '«Chia sẻ»', 'bảng chia sẻ của máy']
        ] },

      { ma: 'II.03-05', ten: 'Chi tiết thông báo', them: true, cha: 'II.03-03',
        ghi: ['Bổ sung cho mobile: nội dung đầy đủ của thông báo hệ thống, kèm tệp đính kèm nếu có.'],
        ve: function (tt) {
          var t = THONG_BAO[tt.tbXem === undefined ? 4 : tt.tbXem];
          return khung({ nav: nav({ tieuDe: 'Chi tiết thông báo', lui: 'Thông báo' }),
            body: '<div class="card" style="margin-top:12px"><div class="hs-1"><span class="hs-m">' + t[0] + '</span><span class="r-p">' + t[5] + '</span></div>' +
              '<div class="c-t2" style="margin-top:6px">' + t[3] + '</div><div class="c-p" style="text-align:left;margin-top:8px">' + t[4] +
              ' Trong thời gian này, các chức năng nộp hồ sơ, thanh toán và tra cứu trực tuyến tạm thời không sử dụng được. Hồ sơ đã nộp trước thời điểm bảo trì vẫn được xử lý theo quy định.</div></div>' +
              khoiTep([['Thong_bao_bao_tri_he_thong.pdf', '182 KB']], 'Tệp đính kèm', { chiXem: 1 }) });
        } },

      { ma: 'II.03-06', ten: 'Giới thiệu hệ thống', uc: 'UC306', cha: 'II.03-01',
        ghi: ['Căn cứ: SRS Trang chủ UC017.MH01, khối Nội dung giới thiệu: đoạn chào mừng, khối Tra cứu, khối Đăng ký, khối Hỗ trợ. Nội dung lấy theo cấu hình Website quản trị.',
          'Mở từ Trang chủ (đã đăng nhập) và từ dòng «Chưa có tài khoản?» của màn Đăng nhập (chưa đăng nhập).',
          '«Tải văn bản mẫu» theo chức năng 8 của SRS: xem và tải văn bản mẫu yêu cầu cấp Tài khoản đăng ký trực tuyến (.docx).',
          'Chức năng 7 «Đăng ký» (yêu cầu cấp tài khoản) trên mobile thực hiện qua đăng nhập bằng VNeID: lần đầu xác thực thì hệ thống mở màn xác nhận thông tin để tạo tài khoản. Cần BA xác nhận có cần thêm màn Đăng ký tài khoản mới không qua VNeID.'],
        ve: function (tt) {
          var khach = tt.khach;
          return khung({ nav: nav({ tieuDe: 'Giới thiệu hệ thống', lui: khach ? 'Đăng nhập' : 'Trang chủ' }),
            body: '<div class="card" style="margin-top:12px"><div class="c-p" style="text-align:left">Hệ thống cung cấp dịch vụ công trực tuyến về đăng ký biện pháp bảo đảm bằng động sản của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, Bộ Tư pháp.</div></div>' +
              muc('Tra cứu', 'fa-magnifying-glass') + '<div class="card"><div class="c-p" style="text-align:left">Tra cứu thông tin về biện pháp bảo đảm đã được đăng ký.</div>' + btn('Tra cứu thông tin', 't', 'fa-magnifying-glass') + '</div>' +
              muc('Đăng ký', 'fa-file-signature') + '<div class="card"><div class="c-p" style="text-align:left">Người dùng đã được cấp Tài khoản đăng ký trực tuyến đăng nhập để thực hiện đăng ký.</div>' + (khach ? btn('Đăng nhập', 'f') : '') +
              '<div class="c-p" style="text-align:left;margin-top:10px">Người dùng chưa có Tài khoản đăng ký trực tuyến có thể đăng ký tài khoản qua tài khoản định danh điện tử VNeID, hoặc gửi văn bản đề nghị cấp tài khoản tới Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.</div>' +
              (khach ? btn('Đăng ký tài khoản qua VNeID', 't', 'fa-id-card') : '') + btn('Xem văn bản mẫu', 't', 'fa-file-word') +
              '<div class="c-p" style="text-align:left;margin-top:10px">Trường hợp không sử dụng Tài khoản đăng ký trực tuyến, người dùng gửi Phiếu yêu cầu đăng ký, cung cấp thông tin tới một trong ba Trung tâm đăng ký giao dịch, tài sản của Cục để được thực hiện.</div></div>' +
              muc('Hỗ trợ', 'fa-headset') + '<div class="card"><div class="c-p" style="text-align:left">Liên hệ nhóm hỗ trợ khi cần trợ giúp trong quá trình sử dụng hệ thống.</div>' + (btn('Nhóm hỗ trợ của chúng tôi', 't', 'fa-headset')) + '</div>' +
              '<div class="nong">Đường dây nóng tiếp nhận phản ánh, kiến nghị: <b>024.62739690</b></div>' });
        },
        bam: [
          ['.btn', 'Tra cứu thông tin', 'II.11-01', '«Tra cứu thông tin»'],
          ['.btn', '?Đăng nhập', function () { MB.nhay('II.01-01'); }, '«Đăng nhập» (khi chưa đăng nhập)', 'II.01-01 Đăng nhập'],
          ['.btn', '?Đăng ký tài khoản qua VNeID', 'II.01-02', '«Đăng ký tài khoản qua VNeID» (khi chưa đăng nhập)'],
          ['.btn', 'Xem văn bản mẫu', function () { MB.xemTep('Mau_van_ban_de_nghi_cap_tai_khoan_dang_ky_truc_tuyen.docx', { tieuDe: 'Văn bản mẫu đề nghị cấp tài khoản' }); }, '«Xem văn bản mẫu»', 'xem và tải tệp .docx'],
          ['.btn', 'Nhóm hỗ trợ của chúng tôi', function () { MB.di(MB.tt.khach == 1 ? 'II.20-08' : 'II.20-07'); }, '«Nhóm hỗ trợ của chúng tôi»', 'II.20-07 Hỗ trợ khách hàng; chưa đăng nhập thì II.20-08 Hỗ trợ khách vãng lai'],
          ['.nong b', null, function () { MB.goi('024.62739690'); }, 'Số đường dây nóng', 'gọi điện']
        ] }
    ]
  });
})();
