/* Phần II.07 Yêu cầu cung cấp thông tin - Ứng dụng Khách hàng.
   Căn cứ: SRS Yêu cầu cung cấp thông tin trên Website Khách hàng (SRS yêu cầu cung cấp thông tin.md: MH01 Lập yêu cầu, MH03 Thông báo gửi hồ sơ thành công,
   luồng trạng thái hồ sơ, tham chiếu Thanh toán trực tuyến); trang Website tao_yeu_cau_cctt_main.html, cctt_pdf_mau_10d_signed.html.
   Thanh toán dùng phần TT (màn TT-01); theo dõi hồ sơ dùng phần II.10 (màn II.10-02). */
(function () {
  /* Danh mục Loại bên bảo đảm (chủ thể): đúng 6 giá trị SRS liệt kê */
  var DM_CT = ['Công dân Việt Nam', 'Tổ chức có đăng ký kinh doanh trong nước', 'Người nước ngoài', 'Tổ chức nước ngoài', 'Tổ chức khác', 'Người không quốc tịch cư trú tại Việt Nam'];
  var TIEU_CHI = ['Số đăng ký', 'Bên bảo đảm', 'Số khung'];
  var NGUOI = { ten: 'Nguyễn Thị Lan', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam' };
  var MA_MOI = 'CCTT-20261222-000231', NGAY_MOI = '22/12/2026 09:41', PHI = 15000;
  var VB_TIEU_DE = 'VĂN BẢN CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM BẰNG ĐỘNG SẢN, CÂY HẰNG NĂM, CÔNG TRÌNH TẠM';
  /* Các yêu cầu đã gửi của tài khoản (dữ liệu mẫu) */
  var DS = [
    { ma: 'CCTT-20261222-000231', tc: 'Số đăng ký', gt: '1505156447', ngay: '22/12/2026 09:41', tt: 'Chờ thanh toán' },
    { ma: 'CCTT-20261218-000207', tc: 'Số khung', gt: 'RLHJF1840LY123456', ngay: '18/12/2026 14:05', tt: 'Chờ duyệt' },
    { ma: 'CCTT-20261215-000188', tc: 'Bên bảo đảm', gt: 'Mã số thuế 0108765432', ngay: '15/12/2026 10:12', tt: 'Chờ ký' },
    { ma: 'CCTT-20261209-000152', tc: 'Số đăng ký', gt: '1505156438', ngay: '09/12/2026 08:30', tt: 'Hoàn thành', ky: '10/12/2026 14:20', traCuu: '10/12/2026 09:15', tra: '09/12/2026 08:33' },
    { ma: 'CCTT-20261128-000096', tc: 'Số khung', gt: 'RL4BT9F38N5012345', ngay: '28/11/2026 16:40', tt: 'Hoàn thành', ky: '01/12/2026 10:05', traCuu: '30/11/2026 15:02', tra: '28/11/2026 16:44', khong: 1 },
    { ma: 'CCTT-20261120-000071', tc: 'Số đăng ký', gt: '1505150099', ngay: '20/11/2026 11:18', tt: 'Bị từ chối' }
  ];

  function tien(so) { return String(so).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ'; }
  function gtIp(ip) { var o = ip.querySelector('input, textarea'), s = ip.querySelector(':scope > span'); return o ? o.value.trim() : (s && !s.classList.contains('ph') ? s.textContent.trim() : ''); }
  function timO(nhan, goc) {
    var r = null;
    [].forEach.call((goc || MB.scr()).querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); if (!r && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl; });
    return r;
  }
  /* Báo lỗi định dạng ngay dưới ô (giống cách bộ chạy báo trường bắt buộc) */
  function baoLoiO(nhan, chu) {
    var fl = timO(nhan); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function boLoi() { MB.$$('.body .er').forEach(function (e) { e.remove(); }); MB.$$('.body .ip.err').forEach(function (e) { e.classList.remove('err'); }); }
  function viTri(sg) { return [].indexOf.call(sg.children, sg.querySelector('.on')); }
  /* Danh sách tệp đang có trong khối tài liệu: [[tên tệp, dung lượng]] */
  function tepTren(scr) { return [].map.call(scr.querySelectorAll('.kt-ds .tep-r'), function (r) { return [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || {}).textContent || '']; }); }
  /* Khối tài liệu kèm theo ở màn Xem lại (chỉ xem) */
  function xemTep(ds) {
    return '<div class="gh">Tài liệu kèm theo</div>' + (ds && ds.length ? khoiTep(ds, '', { chiXem: 1, anNhan: 1 }) : '<div class="grp">' + kv('Tài liệu kèm theo', 'Không đính kèm') + '</div>');
  }
  function hopVang(chu) { return '<div style="background:rgba(245,158,11,.16);color:var(--label);border-radius:12px;padding:10px 12px;font-size:14px;line-height:20px;margin:10px 0"><i class="fa-solid fa-circle-info" style="color:#D97706;margin-right:6px"></i>' + chu + '</div>'; }

  /* ---------- Màn Lập yêu cầu ---------- */
  function manLap(tt) {
    var c = tt.cctt || {}, tc = c.tc || 0, ct = c.ct || 0, pre = (tt.hoSoGoc && tt.hoSoGoc.soDK) || '', cu = {};
    (c.ds || []).forEach(function (d) { cu[d[0]] = esc(d[1]); });
    function g(nhan) { return cu[nhan] || ''; }
    function an(dk) { return dk ? '' : ' style="display:none"'; }
    var bbd = '<div class="k-bbd"' + an(tc === 1) + '>' + truong('Loại chủ thể', DM_CT[ct], { bb: 1, ds: DM_CT, nguon: 'Danh mục Loại bên bảo đảm (chủ thể)' }) +
      '<div class="cth" data-ct="0">' + truong('Số CMND/Căn cước công dân/Chứng minh quân đội', g('Số CMND/Căn cước công dân/Chứng minh quân đội'), { bb: 1, so: 1, ph: 'Nhập đúng 12 chữ số' }) + '</div>' +
      '<div class="cth" data-ct="1">' + truong('Mã số thuế/Số đăng ký kinh doanh', g('Mã số thuế/Số đăng ký kinh doanh'), { bb: 1, so: 1, ph: 'Nhập 10 hoặc 14 chữ số' }) + '</div>' +
      '<div class="cth" data-ct="2,5">' + truong('Họ và tên', g('Họ và tên'), { bb: 1, ph: 'Nhập họ và tên' }) + '</div>' +
      '<div class="cth" data-ct="2">' + truong('Số Hộ chiếu', g('Số Hộ chiếu'), { bb: 1, ph: 'Nhập số hộ chiếu' }) + '</div>' +
      '<div class="cth" data-ct="3">' + truong('Mã số thuế/Số giấy phép đầu tư', g('Mã số thuế/Số giấy phép đầu tư'), { bb: 1, ph: 'Nhập mã số thuế/số giấy phép đầu tư' }) + '</div>' +
      '<div class="cth" data-ct="4">' + truong('Tên tổ chức', g('Tên tổ chức'), { bb: 1, ph: 'Nhập tên tổ chức' }) + '</div>' +
      '<div class="cth" data-ct="5">' + truong('Số thẻ cư trú', g('Số thẻ cư trú'), { bb: 1, ph: 'Nhập số thẻ cư trú' }) + '</div></div>';
    return khung({ nav: nav({ tieuDe: 'Yêu cầu cung cấp thông tin', lui: '', phai: ni('fa-clock-rotate-left') }),
      body: buoc(['Lập yêu cầu', 'Xem lại', 'Thanh toán'], 0) +
        muc('Thông tin yêu cầu cung cấp thông tin', 'fa-magnifying-glass') +
        '<div class="fl-n">Tiêu chí yêu cầu cung cấp thông tin<span class="sao-bb">*</span></div>' + seg(TIEU_CHI, tc) +
        '<div class="k-sdk"' + an(tc === 0) + '>' + truong('Số đăng ký', g('Số đăng ký') || pre, { bb: 1, ph: 'Nhập số đăng ký' }) + '</div>' + bbd +
        '<div class="k-sk"' + an(tc === 2) + '>' + truong('Số khung', g('Số khung'), { bb: 1, quet: 1, ph: 'Nhập số khung' }) + '</div>' +
        '<div class="lk nhap-lai" style="text-align:center;font-size:15px;margin:2px 0 6px"><i class="fa-solid fa-rotate-left"></i> Nhập lại</div>' +
        muc('Tài liệu kèm theo', 'fa-paperclip') +
        khoiTep(c.tep || [], 'Tài liệu kèm theo', { anNhan: 1, ghi: 'Không bắt buộc. Đính kèm tài liệu liên quan đến yêu cầu cung cấp thông tin (nếu có).' }) +
        muc('Người yêu cầu cung cấp thông tin', 'fa-user') +
        nhom('', [kv('Họ và tên', NGUOI.ten), kv('Địa chỉ liên hệ', NGUOI.dc)]),
      duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function tiepTuc() {
    var scr = MB.scr(); boLoi();
    if (!MB.kiem()) return;
    if (!MB.kiemDai([['Số đăng ký', 50], ['Số khung', 50], ['Họ và tên', 255], ['Số Hộ chiếu', 50], ['Mã số thuế/Số giấy phép đầu tư', 50], ['Tên tổ chức', 255], ['Số thẻ cư trú', 50]], scr)) return;
    var tc = viTri(scr.querySelector('.seg')), ds = [], ct = 0;
    if (tc === 0) ds.push(['Số đăng ký', MB.giaTri('Số đăng ký')]);
    else if (tc === 2) ds.push(['Số khung', MB.giaTri('Số khung')]);
    else {
      var lct = MB.giaTri('Loại chủ thể'); ct = DM_CT.indexOf(lct); ds.push(['Loại chủ thể', lct]);
      if (ct === 0 && !/^\d{12}$/.test(MB.giaTri('Số CMND/Căn cước công dân/Chứng minh quân đội'))) { baoLoiO('Số CMND/Căn cước công dân/Chứng minh quân đội', 'Số định danh/CCCD phải đúng 12 chữ số'); return; }
      if (ct === 1 && !/^(\d{10}|\d{14})$/.test(MB.giaTri('Mã số thuế/Số đăng ký kinh doanh'))) { baoLoiO('Mã số thuế/Số đăng ký kinh doanh', 'Mã số thuế/Mã số doanh nghiệp không hợp lệ (phải đúng 10 hoặc 14 chữ số)'); return; }
      [].forEach.call(scr.querySelectorAll('.k-bbd .cth'), function (k) {
        if (k.style.display === 'none') return;
        var fl = k.querySelector('.fl'); ds.push([fl.querySelector('.fl-n').firstChild.textContent.trim(), gtIp(fl.querySelector('.ip'))]);
      });
    }
    MB.tt.cctt = { tc: tc, ct: ct, ds: ds, tep: tepTren(scr) };
    MB.di('II.07-02');
  }

  /* ---------- Màn Kết quả cung cấp thông tin ---------- */
  function theHoSo(tieu, dongs) {
    return '<div class="card" style="padding:10px 0 4px"><div style="padding:0 14px 6px;font-weight:600;font-size:15px;line-height:20px">' + tieu + '</div>' + dongs.join('') + '</div>';
  }
  function manKetQua(tt) {
    var r = DS[tt.ccttXem === undefined ? 3 : tt.ccttXem];
    var kq = r.khong
      ? hopVang('Kết quả thông tin bạn tra cứu: Chưa được đăng ký hoặc hiệu lực của đăng ký đối với thông tin không còn.')
      : '<div class="hs-p" style="margin:0 0 8px">Thông tin được tìm thấy trong cơ sở dữ liệu của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước thỏa mãn tiêu chí tra cứu như sau:</div>' +
        theHoSo('Đăng ký giao dịch bảo đảm / Hợp đồng - 1505156438', [kv('Trường hợp đăng ký', 'Đăng ký lần đầu'), kv('Loại hình giao dịch', 'Biện pháp bảo đảm'), kv('Loại biện pháp', 'Thế chấp'), kv('Số hợp đồng', 'HĐTC-0218/2026/BIDV-HK'),
          kv('Ngày có hiệu lực hợp đồng', '28/02/2026'), kv('Thời điểm đăng ký', '03/03/2026 14:20'), kv('Bên thế chấp', 'Công ty Cổ phần Thương mại Hải Long'),
          kv('Bên nhận thế chấp', 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Hoàn Kiếm'), kv('Tài sản bảo đảm', '03 phương tiện giao thông cơ giới đường bộ có số khung')]) +
        theHoSo('Thông báo xử lý tài sản bảo đảm - 1505156438-TBXL', [kv('Thời điểm đăng ký', '18/11/2026 10:25'), kv('Trạng thái', 'Hoàn thành, còn hiệu lực')]) +
        theHoSo('Thay đổi thông báo xử lý tài sản bảo đảm - 1505156438-TBXL-01', [kv('Thời điểm đăng ký', '02/12/2026 09:05'), kv('Nội dung thay đổi', 'Thay đổi thời gian xử lý tài sản')]);
    return khung({ nav: nav({ tieuDe: 'Kết quả cung cấp thông tin', lui: '', phai: nutChiaSe() }),
      body: theTT({ tt: 'Hoàn thành', ma: r.ma, phu: 'Văn bản kết quả đã được ký số lúc ' + r.ky, ic: 'fa-circle-check' }) +
        nhom('Văn bản kết quả', [dong({ ic: 'fa-file-pdf', mau: '#DC2626', chu: 'Văn bản cung cấp thông tin', phu: 'Tệp PDF có chữ ký số · 248 KB', cls: 'xem-vb' })]) +
        nhom('Thông tin yêu cầu', [kv('Tiêu chí', r.tc), kv(r.tc === 'Bên bảo đảm' ? 'Thông tin bên bảo đảm' : r.tc, r.gt), kv('Thời điểm đăng ký', r.ngay), kv('Ngày giờ tra cứu', r.traCuu)]) +
        muc('Kết quả cung cấp thông tin có xác nhận của cơ quan đăng ký', 'fa-stamp') + kq +
        nhom('Thông tin thanh toán', [kv('Lệ phí đã thanh toán', tien(PHI)), kv('Thời điểm thanh toán', r.tra), dong({ ic: 'fa-receipt', mau: '#047857', chu: 'Biên lai điện tử', phu: 'Xem, in biên lai thu lệ phí', cls: 'xem-bl' })]),
      duoi: btn('Lưu về máy', 't', 'fa-download') + btn('Chia sẻ', 'f', 'fa-share-nodes') });
  }
  function tenVb(tt) { return DS[tt.ccttXem === undefined ? 3 : tt.ccttXem].ma + '.pdf'; }

  /* ---------- Danh sách yêu cầu đã gửi ---------- */
  function manDs(tt) {
    var loc = tt.ccttLoc || 0, the = DS.map(function (r, i) {
      if (loc === 1 && r.tt !== 'Chờ thanh toán') return '';
      if (loc === 2 && r.tt !== 'Hoàn thành') return '';
      return hs({ ma: r.ma, loai: r.tc + ': ' + r.gt, ben: 'Thời điểm đăng ký: ' + r.ngay, tg: r.tt === 'Hoàn thành' && r.khong ? 'Kết quả: không có thông tin còn hiệu lực' : 'Lệ phí: ' + tien(PHI), tt: r.tt, nut: r.tt === 'Chờ thanh toán' ? 'Thanh toán' : '' })
        .replace('<div class="card vien', '<div data-k="' + i + '" class="card vien');
    }).join('');
    return khung({ nav: nav({ tieuDe: 'Yêu cầu đã gửi', lui: '' }),
      body: tim('Tìm theo mã hồ sơ, nội dung') + chips(['Tất cả', 'Chờ thanh toán', 'Hoàn thành'], loc) + (the || trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.')) });
  }
  function moHoSo(r) {
    MB.tt.hoSo = { ma: r.ma, loai: 'Yêu cầu cung cấp thông tin', tt: r.tt, soDK: r.tc === 'Số đăng ký' ? r.gt : '', ngay: r.ngay };
  }
  function thanhToan(r) {
    MB.tt.thanhToan = { loai: 'Yêu cầu cung cấp thông tin', ma: r.ma, phi: PHI, sau: 'II.10-06', chiTiet: [['Tiêu chí yêu cầu', r.tc]] };
    moHoSo(r); MB.di('TT-01');
  }

  MB.phan({
    ma: 'II.07', ten: 'Yêu cầu cung cấp thông tin',
    uc: [['UC350', 'Lập yêu cầu cung cấp thông tin kèm giấy chứng nhận (có trả phí)']],
    nguon: ['SRS Yêu cầu cung cấp thông tin trên Website Khách hàng (MH01 Lập yêu cầu, MH03 Thông báo gửi hồ sơ thành công, Luồng trạng thái hồ sơ)', 'SRS Thanh toán trực tuyến (tham chiếu)', 'Website khách hàng: tao_yeu_cau_cctt_main.html, cctt_pdf_mau_10d_signed.html'],
    ghi: ['Luồng: Lập yêu cầu (II.07-01), Xem lại (II.07-02, bổ sung cho mobile), Gửi yêu cầu. Hồ sơ có phí chuyển sang Thanh toán trực tuyến (TT-01); hồ sơ miễn phí hiện màn Gửi yêu cầu thành công (II.07-03).',
      'Kết quả là Văn bản cung cấp thông tin (Mẫu số 10d) có chữ ký số của Lãnh đạo; Khách hàng xem tại II.07-05 hoặc từ chi tiết hồ sơ (II.10-02).',
      'Cần BA xác nhận: SRS không có trường «Hình thức nhận kết quả»; bản dựng thử không thêm trường này, kết quả nhận bằng tệp PDF ký số trên ứng dụng.',
      'Cần BA xác nhận: SRS không ghi mức lệ phí; bản dựng thử dùng 15.000 VNĐ theo trang Website. Điều kiện miễn phí theo biểu phí cấu hình, SRS chưa nêu cụ thể.',
      'Mở từ chi tiết hồ sơ (phần II.10) với hồ sơ gốc đã chọn (MB.tt.hoSoGoc): tự chọn tiêu chí «Số đăng ký» và điền sẵn số đăng ký.'],
    man: [
      { ma: 'II.07-01', ten: 'Lập yêu cầu cung cấp thông tin', uc: 'UC350', cha: 'II.04-01',
        ghi: ['Căn cứ: SRS Yêu cầu cung cấp thông tin, MH01. Tiêu chí dạng nút phân đoạn: Số đăng ký (mặc định), Bên bảo đảm, Số khung. Chuyển tiêu chí giữ nguyên dữ liệu đã nhập ở từng tiêu chí; khi gửi chỉ lấy dữ liệu của tiêu chí đang chọn.',
          'Tiêu chí Bên bảo đảm: Loại chủ thể theo danh mục Loại bên bảo đảm [DM_06], mặc định «Công dân Việt Nam»; đổi Loại chủ thể thì hiện ngay các ô định danh tương ứng, không hỏi xác nhận.',
          'Bỏ trống ô bắt buộc đang hiện: [MSG-ERR-VAL-001] dưới ô. Số CMND/CCCD không đúng 12 chữ số: [MSG-ERR-VAL-004] ([BR-VAL-004]). Mã số thuế không đúng 10 hoặc 14 chữ số: [MSG-ERR-VAL-005] ([BR-VAL-005]). Vượt độ dài (Số đăng ký, Số khung, Số Hộ chiếu, Mã số thuế/Số giấy phép đầu tư, Số thẻ cư trú 50; Họ và tên, Tên tổ chức 255 ký tự): [MSG-ERR-UC009-004].',
          '«Nhập lại» (dòng chữ cuối khối thông tin yêu cầu): xóa mọi ô nhập và cảnh báo, giữ tiêu chí và Loại chủ thể đang chọn, không hỏi xác nhận. Thanh đáy theo quy tắc form tuần tự của mobile: «Quay lại», «Tiếp tục».',
          'Khác Website: nút cuối form là «Tiếp tục» sang màn Xem lại (bổ sung cho mobile); khối Người yêu cầu hiển thị chỉ đọc theo tài khoản đăng nhập (SRS: hệ thống ghi nhận Người yêu cầu từ tài khoản); ô Số khung có nút quét bằng máy ảnh (bổ sung cho mobile).',
          'Biểu tượng đồng hồ góc phải mở danh sách yêu cầu đã gửi (II.07-04).',
          'Khối «Tài liệu kèm theo» (không bắt buộc; Chọn tệp, Chụp ảnh, xóa tệp): bổ sung theo giao dịch «Đính kèm các tài liệu liên quan» của UC350 trong danh sách UC v4. Website và SRS chưa có khối này. Cần khách hàng xác nhận loại tài liệu, định dạng, dung lượng và số tệp tối đa.'],
        ve: manLap,
        bam: [
          ['.btn', 'Tiếp tục', tiepTuc, '«Tiếp tục»', 'kiểm tra rồi sang II.07-02 Xem lại'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»'],
          ['.nhap-lai', null, function () { MB.$$('.body .ip input, .body .ip textarea').forEach(function (o) { o.value = ''; }); boLoi(); }, '«Nhập lại»', 'xóa các ô nhập, giữ tiêu chí'],
          ['.nv-r .ni', null, 'II.07-04', 'Biểu tượng Yêu cầu đã gửi']
        ],
        sau: function (scr) {
          var sg = scr.querySelector('.seg'), ip = timO('Loại chủ thể', scr).querySelector('.ip');
          function hien() {
            var i = viTri(sg), ct = String(DM_CT.indexOf(gtIp(ip)));
            scr.querySelector('.k-sdk').style.display = i === 0 ? '' : 'none';
            scr.querySelector('.k-bbd').style.display = i === 1 ? '' : 'none';
            scr.querySelector('.k-sk').style.display = i === 2 ? '' : 'none';
            [].forEach.call(scr.querySelectorAll('.cth'), function (k) { k.style.display = k.dataset.ct.split(',').indexOf(ct) >= 0 ? '' : 'none'; });
          }
          sg.addEventListener('mb-doi', hien); ip.addEventListener('mb-doi', hien); hien();
        } },

      { ma: 'II.07-02', ten: 'Xem lại yêu cầu trước khi gửi', uc: 'UC350', them: true, cha: 'II.07-01',
        ghi: ['«Sửa» ở tiêu đề khối mở lại II.07-01 với dữ liệu đã nhập; «Quay lại» về phần trước. Bổ sung cho mobile: form chia theo tiêu chí và ẩn các ô không dùng, nên trước khi gửi hiện lại đúng tiêu chí và dữ liệu sẽ lưu vào hồ sơ cùng lệ phí phải nộp. Website gửi ngay tại MH01.',
          '«Gửi yêu cầu» thực hiện xử lý hợp lệ của SRS MH01: lưu hồ sơ, sinh Mã hồ sơ dạng CCTT-[YYYYMMDD]-[6 số tự tăng], ghi nhận Người yêu cầu theo tài khoản, Nguồn tiếp nhận «Trực tuyến», xác định nghĩa vụ phí theo biểu phí đang có hiệu lực.',
          'Có phí: hồ sơ ở trạng thái «Chờ thanh toán», báo «Hồ sơ [Mã hồ sơ] đã được ghi nhận. Đang chuyển sang màn hình thanh toán...» rồi sang Thanh toán trực tuyến (TT-01) với Loại hình giao dịch «Yêu cầu cung cấp thông tin». Miễn phí: trạng thái «Chờ duyệt», sang II.07-03.',
          'Cần BA xác nhận: có giữ bước Xem lại trên mobile hay gửi ngay như Website.',
          'Khối «Tài liệu kèm theo» hiện các tệp đã đính kèm ở II.07-01 (chỉ xem, bấm dòng để xem tệp); không đính kèm thì ghi «Không đính kèm». Bổ sung theo UC v4, cần khách hàng xác nhận.'],
        ve: function (tt) {
          var c = tt.cctt || { tc: 0, ds: [['Số đăng ký', '1505156447']], tep: [['Giay_de_nghi_cung_cap_thong_tin.pdf', '286 KB']] };
          return khung({ nav: nav({ tieuDe: 'Xem lại yêu cầu', lui: '' }),
            body: buoc(['Lập yêu cầu', 'Xem lại', 'Thanh toán'], 1) +
              nhom('Thông tin yêu cầu cung cấp thông tin<span class="sua" style="color:var(--tint)">Sửa</span>', [kv('Tiêu chí', TIEU_CHI[c.tc])].concat(c.ds.map(function (d) { return kv(d[0], esc(d[1])); }))) +
              xemTep(c.tep) +
              nhom('Người yêu cầu cung cấp thông tin', [kv('Họ và tên', NGUOI.ten), kv('Địa chỉ liên hệ', NGUOI.dc), kv('Nguồn tiếp nhận', 'Trực tuyến')]) +
              '<div class="gh">Lệ phí</div><div class="tien"><div class="hs-p">Lệ phí cung cấp thông tin</div><div class="tien-s">' + tien(PHI) + '</div></div>' +
              ghiNho('Hồ sơ chỉ được chuyển cho cán bộ xử lý sau khi thanh toán thành công.'),
            duoi: btn('Quay lại', 't') + btn('Gửi yêu cầu', 'f') });
        },
        bam: [
          ['.btn', 'Gửi yêu cầu', function () {
            var c = MB.tt.cctt || { tc: 0, ds: [['Số đăng ký', '1505156447']] };
            thanhToan({ ma: MA_MOI, tt: 'Chờ thanh toán', tc: TIEU_CHI[c.tc], gt: c.ds[0][1], ngay: NGAY_MOI });
            MB.bao('Hồ sơ ' + MA_MOI + ' đã được ghi nhận. Đang chuyển sang màn hình thanh toán...');
          }, '«Gửi yêu cầu»', 'TT-01 Thanh toán trực tuyến (hồ sơ có phí)'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»'],
          ['.sua', null, 'II.07-01', '«Sửa» phần Thông tin yêu cầu']
        ] },

      { ma: 'II.07-03', ten: 'Gửi yêu cầu thành công (hồ sơ miễn phí)', uc: 'UC350', cha: 'II.07-01',
        ghi: ['Căn cứ: SRS Yêu cầu cung cấp thông tin, MH03. Chỉ hiện khi hồ sơ thuộc diện miễn phí theo biểu phí; hồ sơ ở trạng thái «Chờ duyệt».',
          'Tiêu đề, dòng mô tả, nội dung hướng dẫn trong khung vàng lấy theo SRS. Khác Website: câu hướng dẫn gọi mục «Hồ sơ» của ứng dụng thay cho mục «Quản lý yêu cầu đã đăng ký».',
          '«Tạo yêu cầu mới»: về II.07-01 ở trạng thái mặc định (tiêu chí Số đăng ký, Loại chủ thể Công dân Việt Nam, ô nhập trống). «Theo dõi hồ sơ» (bổ sung cho mobile) mở chi tiết hồ sơ II.10-02.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Gửi yêu cầu' }),
            body: '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t">Gửi yêu cầu thành công!</div>' +
              '<div class="c-p">Hồ sơ Yêu cầu cung cấp thông tin của bạn đã được ghi nhận vào hệ thống.</div>' +
              nhom('', [kv('Mã hồ sơ', '<b>' + MA_MOI + '</b>'), kv('Thời điểm đăng ký', NGAY_MOI), kv('Trạng thái hồ sơ', '<span class="tg tg-info"><i class="fa-regular fa-clock"></i> Chờ duyệt</span>')]) +
              hopVang('Quý khách vui lòng theo dõi trạng thái xử lý hồ sơ tại mục Hồ sơ của ứng dụng. Hồ sơ miễn phí được chuyển sang bước cán bộ xử lý; hồ sơ có phí sẽ được chuyển sang thanh toán ngay sau khi gửi yêu cầu.'),
            duoi: btn('Theo dõi hồ sơ', 't') + btn('Tạo yêu cầu mới', 'f') });
        },
        bam: [
          ['.btn', 'Tạo yêu cầu mới', function () { MB.tt.cctt = null; MB.xoaGt('II.07-01'); MB.xoaGt('II.07-02'); MB.di('II.07-01', -1); }, '«Tạo yêu cầu mới»', 'II.07-01 ở trạng thái mặc định'],
          ['.btn', 'Theo dõi hồ sơ', function () { moHoSo({ ma: MA_MOI, tt: 'Chờ duyệt', tc: 'Số đăng ký', gt: '1505156447', ngay: NGAY_MOI }); MB.di('II.10-02'); }, '«Theo dõi hồ sơ»', 'II.10-02 Chi tiết hồ sơ']
        ] },

      { ma: 'II.07-04', ten: 'Yêu cầu cung cấp thông tin đã gửi', uc: 'UC350', them: true, cha: 'II.07-01',
        ghi: ['Bổ sung cho mobile: lối tắt xem các yêu cầu cung cấp thông tin của tài khoản ngay trong chức năng, theo luồng trạng thái hồ sơ của SRS: «Chờ thanh toán», «Chờ duyệt», «Chờ ký», «Hoàn thành», «Bị từ chối».',
          'Thao tác theo SRS: hồ sơ «Chờ thanh toán» có nút «Thanh toán» (TT-01); hồ sơ «Hoàn thành» mở kết quả (II.07-05); trạng thái khác mở chi tiết hồ sơ để theo dõi và xem lý do từ chối (II.10-02).',
          'Ô tìm lọc ngay theo mã hồ sơ, nội dung tra cứu, trạng thái. Danh sách đầy đủ, bộ lọc nhiều tiêu chí ở tab Hồ sơ (phần II.10).'],
        ve: manDs,
        bam: [
          ['.hs-nut .btn', '?Thanh toán', function () { thanhToan(DS[0]); }, '«Thanh toán» trên thẻ', 'TT-01 Thanh toán trực tuyến'],
          ['.card.vien', null, function (el) {
            var r = DS[+el.dataset.k];
            if (r.tt === 'Hoàn thành') { MB.tt.ccttXem = +el.dataset.k; MB.di('II.07-05'); }
            else { moHoSo(r); MB.di('II.10-02'); }
          }, 'Thẻ yêu cầu', 'Hoàn thành: II.07-05; trạng thái khác: II.10-02']
        ],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { MB.tt.ccttLoc = e.detail; MB.ve(); }); } },

      { ma: 'II.07-05', ten: 'Kết quả cung cấp thông tin', uc: 'UC350', cha: 'II.07-04',
        ghi: ['Căn cứ: SRS Yêu cầu cung cấp thông tin, mục Mục đích và Luồng trạng thái hồ sơ (trạng thái «Hoàn thành»): xem, tải đúng tệp PDF kết quả đã được Lãnh đạo ký số, xem Kết quả cung cấp thông tin có xác nhận của cơ quan đăng ký, xem thông tin thanh toán và biên lai điện tử.',
          'Văn bản theo Mẫu số 10d (trang Website cctt_pdf_mau_10d_signed.html), mở toàn màn hình có dấu ký số.',
          'Trường hợp tra cứu không có dữ liệu còn hiệu lực: hồ sơ vẫn «Hoàn thành», khối kết quả hiện câu [MSG-WRN-CCTT-001] (bấm thẻ CCTT-20261128-000096 ở II.07-04 để xem).',
          'Nút chia sẻ ở thanh tiêu đề và «Chia sẻ» mở bảng chia sẻ của máy; «Lưu về máy» lưu tệp PDF vào thư mục Tải về.'],
        ve: manKetQua,
        bam: [
          ['.xem-vb', null, function () { MB.xemTep(tenVb(MB.tt), { tieuDe: VB_TIEU_DE, ky: true }); }, 'Văn bản cung cấp thông tin', 'xem tệp PDF ký số'],
          ['.xem-bl', null, function () { MB.xemTep('Bien_lai_' + tenVb(MB.tt), { tieuDe: 'BIÊN LAI THU LỆ PHÍ CUNG CẤP THÔNG TIN', ky: true }); }, 'Biên lai điện tử', 'xem biên lai'],
          ['.btn', 'Lưu về máy', function () { MB.bao('Đã lưu «' + tenVb(MB.tt) + '» vào thư mục Tải về.'); }, '«Lưu về máy»', 'lưu tệp PDF'],
          ['.btn', 'Chia sẻ', function () { MB.chiaSe(tenVb(MB.tt)); }, '«Chia sẻ»', 'bảng chia sẻ của máy'],
          ['.nv-r .ni', null, function () { MB.chiaSe(tenVb(MB.tt)); }, 'Biểu tượng chia sẻ', 'bảng chia sẻ của máy']
        ] }
    ]
  });
})();
