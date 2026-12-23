/* Phần TT Thanh toán trực tuyến - Ứng dụng Khách hàng, dùng chung cho mọi dịch vụ có phí.
   Căn cứ: SRS Thanh toán trực tuyến trên Website Khách hàng (SRS_Thanh toan truc tuyen.md: MH01 Khởi tạo giao dịch và chuyển Cổng thanh toán,
   Xử lý kết quả trả về từ Cổng thanh toán, MH02 Kết quả thành công, MH03a Giao dịch thất bại, MH03b Phiên giao dịch hết hạn, Thanh toán nhiều hồ sơ);
   SRS Đăng ký mới biện pháp bảo đảm (MH02 TH1 miễn lệ phí).
   Thiết kế: màn của ứng dụng chỉ có khối lệ phí và nút «Thanh toán»; bấm thì ứng dụng chuyển sang trang của Cổng thanh toán (mở trong khung trình duyệt
   của ứng dụng). Việc chọn ngân hàng, ví điện tử, mã QR do trang Cổng thanh toán hiển thị. Cổng trả kết quả về ứng dụng, ứng dụng hiện màn kết quả.
   Đầu vào: MB.tt.thanhToan = { loai, ma (một mã, chuỗi nhiều mã cách nhau dấu phẩy, hoặc mảng), phi (số đồng), sau (màn xem hồ sơ) }
   và tùy chọn { moi (vừa gửi hồ sơ), mien (miễn lệ phí), chiTiet ([[nhãn, giá trị]]), noiDung, soDK, pin, soDKThamChieu }.
   Đầu ra khi thành công: MB.tt.thanhToan.xong = 1, ketQua = 'thanh_cong' (hoặc 'mien'), luc; MB.tt.hoSo cùng mã chuyển «Chờ duyệt». */
(function () {
  var HOM_NAY = '22/12/2026';
  var MAC_DINH = { loai: 'Đăng ký biện pháp bảo đảm', ma: 'DK-2026-00905', phi: 80000, sau: 'II.10-02', moi: 1,
    chiTiet: [['Loại hình giao dịch', 'Biện pháp bảo đảm'], ['Loại biện pháp', 'Thế chấp']], soDK: '1505156461', pin: '6153', noiDung: 'Thanh toan le phi dang ky moi ho so DK-2026-00905' };
  var THU_HUONG = 'Trung tâm đăng ký giao dịch, tài sản tại TP Hà Nội';

  /* ---------- Tiện ích ---------- */
  function TT(tt) { tt = tt || MB.tt; return tt.thanhToan || (tt.thanhToan = JSON.parse(JSON.stringify(MAC_DINH))); }
  function kd(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function soTien(v) { return Number(String(v === undefined || v === null ? 0 : v).replace(/[^\d]/g, '')) || 0; }
  function tien(v) { return String(soTien(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ'; }
  function dsMa(t) { return (Array.isArray(t.ma) ? t.ma : String(t.ma || '').split(/\s*,\s*/)).filter(function (m) { return m; }); }
  function nhieu(t) { return dsMa(t).length > 1 || /nhieu ho so/.test(kd(t.loai)); }
  function laBanSao(t) { return /ban sao/.test(kd(t.loai)); }
  function kemTB(t) { return /kem thong bao/.test(kd(t.loai)); }
  function laCCTT(t) { return /cung cap thong tin/.test(kd(t.loai)); }
  function laMaSo(t) { return /ma so/.test(kd(t.loai)); }
  function laPDK(t) { return !laBanSao(t) && !laCCTT(t) && !laMaSo(t) && !nhieu(t); }
  function mien(t) { return !!t.mien || (soTien(t.phi) === 0 && laPDK(t)); }
  /* Kết quả thành công của các loại này hiện ở màn riêng của phần gọi sang (MB.tt.thanhToan.sau) */
  function veManRieng(t) { return nhieu(t) || laMaSo(t); }
  function tieuDe(t) {
    var l = kd(t.loai);
    if (laBanSao(t)) return kemTB(t) ? 'Thanh toán lệ phí cung cấp bản sao kèm thông báo' : 'Thanh toán lệ phí cấp bản sao';
    if (/thay doi/.test(l) && !/thong bao/.test(l)) return 'Thanh toán lệ phí hồ sơ thay đổi';
    return 'Thanh toán lệ phí';
  }
  function nhanMa(t) { var l = kd(t.loai); return /xoa dang ky/.test(l) && !/thong bao/.test(l) ? 'Mã hồ sơ xóa đăng ký' : laBanSao(t) ? 'Mã hồ sơ yêu cầu' : laMaSo(t) ? 'Mã yêu cầu' : 'Mã hồ sơ'; }
  function nhanSoDK(t) { var l = kd(t.loai); return /thong bao xu ly/.test(l) ? 'Số thông báo xử lý' : /xoa dang ky/.test(l) ? 'Số đăng ký xóa' : /thay doi/.test(l) ? 'Số đăng ký thay đổi' : 'Số đăng ký'; }
  function noiDung(t) {
    if (t.noiDung) return t.noiDung;
    var ds = dsMa(t), l = kd(t.loai);
    if (nhieu(t)) return 'Thanh toan le phi ' + ds.length + ' ho so dang ky';
    return 'Thanh toan le phi ' + (laBanSao(t) ? 'cap ban sao' : laCCTT(t) ? 'cung cap thong tin' : laMaSo(t) ? 'cap ma so su dung CSDL' : /xoa dang ky/.test(l) ? 'xoa dang ky' : /thay doi/.test(l) ? 'dang ky thay doi' : 'dang ky') + ' ho so ' + (ds[0] || '');
  }
  function gioGiay() { var d = new Date(); return gio() + ':' + ('0' + d.getSeconds()).slice(-2); }
  function dauTrang(t, tieu) {
    var ds = dsMa(t);
    return '<div style="text-align:center;margin:4px 0 12px"><div style="font-size:20px;font-weight:700;line-height:26px">' + (tieu || tieuDe(t)) + '</div>' +
      '<div class="hs-p" style="margin-top:2px">' + (ds.length > 1 ? 'Thanh toán cho ' + ds.length + ' hồ sơ' : nhanMa(t) + ': <b>' + esc(ds[0] || '') + '</b>') + '</div></div>';
  }
  /* TH3 MH01: hồ sơ cùng mã không còn ở trạng thái Chờ thanh toán */
  function khongDuocTT(t) { var h = MB.tt.hoSo, ds = dsMa(t); return !t.xong && !!(h && ds.length === 1 && h.ma === ds[0] && h.tt && h.tt !== 'Chờ thanh toán'); }
  /* «Thanh toán sau»: chỉ với hồ sơ Phiếu đăng ký vừa gửi, có phí; không hiện khi mở từ mục Hồ sơ */
  function vuaGui(t) {
    if (!laPDK(t) || mien(t)) return false;
    if (t.moi !== undefined) return !!t.moi;
    var n = MB.DM.ngan, truoc = n[n.indexOf('TT-01') - 1] || '';
    return !!truoc && !/^II\.10-/.test(truoc);
  }
  function hopDo(chu) { return '<div style="background:rgba(220,38,38,.10);border-radius:12px;padding:10px 12px;font-size:14px;line-height:20px;margin:12px 0"><i class="fa-solid fa-circle-xmark" style="color:#DC2626;margin-right:6px"></i>' + chu + '</div>'; }

  /* ========== TT-01 Thanh toán lệ phí ========== */
  function manTT01(tt) {
    var t = TT(tt), ds = dsMa(t), mp = mien(t);
    var ghiMien = mp ? ' (Trường hợp được miễn nghĩa vụ nộp phí)' : '', coHinh = (t.chiTiet || []).some(function (c) { return c[0] === 'Loại hình giao dịch'; });
    var dongKP = (coHinh ? [] : [kv('Loại hình giao dịch', esc(t.loai) + ghiMien)]).concat((t.chiTiet || []).map(function (c) { return kv(c[0], esc(c[1]) + (c[0] === 'Loại hình giao dịch' ? ghiMien : '')); }));
    if (ds.length > 1) dongKP = dongKP.concat(ds.map(function (m, i) { return kv('Hồ sơ ' + (i + 1), '<b>' + esc(m) + '</b>'); }));
    var body = dauTrang(t) + nhom('Thông tin khoản phí', dongKP) +
      '<div style="height:12px"></div><div class="tien"><div style="font-size:14px;opacity:.85">Số tiền lệ phí</div>' +
      (mp ? '<div class="tien-s" style="font-size:24px;line-height:32px">0 VNĐ (Miễn lệ phí)</div><div style="font-size:13px;opacity:.85">Hồ sơ thuộc trường hợp được miễn nghĩa vụ nộp phí</div>'
        : '<div class="tien-s">' + tien(t.phi) + '</div>') + '</div>';
    if (khongDuocTT(t)) {
      return khung({ nav: nav({ tieuDe: 'Thanh toán', lui: '' }), body: body + hopDo('Hồ sơ không tồn tại, không thuộc quyền của bạn hoặc không ở trạng thái được phép thanh toán.'), duoi: btn('Quay lại hồ sơ', 'f') });
    }
    if (vuaGui(t)) body += '<div style="display:flex;margin-top:14px">' + btn('Thanh toán sau', 't', 'fa-clock') + '</div>';
    return khung({ nav: nav({ tieuDe: 'Thanh toán', lui: '' }), body: body, duoi: btn('Hủy và quay lại', 't') + btn('Thanh toán', 'f') });
  }
  function batDauTT() {
    var t = TT();
    if (mien(t)) { ketThuc('mien'); return; }
    t.ketQua = null; t.xong = 0;
    t.maGD = 'GD' + HOM_NAY.split('/').reverse().join('') + gio().replace(':', '') + '0458';
    t.chuyen = 1; MB.di('TT-02');
  }
  function thanhToanSau() {
    var t = TT();
    if (MB.tt.hoSo && dsMa(t).indexOf(MB.tt.hoSo.ma) >= 0) MB.tt.hoSo.tt = 'Chờ thanh toán';
    t.moi = 0; t.ketQua = null;
    MB.di('II.10-01');
    MB.bao('Hồ sơ đã được lưu ở trạng thái Chờ thanh toán. Quý khách có thể thanh toán từng hồ sơ hoặc thanh toán nhiều hồ sơ tại mục Hồ sơ.');
  }

  /* ========== TT-02 Trang Cổng thanh toán (mở trong khung trình duyệt của ứng dụng) ========== */
  function manTT02(tt) {
    var t = TT(tt), ds = dsMa(t), chuyen = !!t.chuyen;
    var dongCong = [['Đơn vị thụ hưởng', t.thuHuong || THU_HUONG], ['Mã giao dịch', t.maGD || 'GD2026122209410458'], ['Nội dung', noiDung(t)], ['Số hồ sơ', String(ds.length)]];
    return khung({ nav: nav({ tieuDe: '<i class="fa-solid fa-lock" style="font-size:12px;color:var(--green);margin-right:4px"></i>Cổng thanh toán', phai: '<span class="t-lk dong-cong">Đóng</span>' }),
      dau: '<div style="text-align:center;font-size:12px;line-height:16px;color:rgba(255,255,255,.78);padding:0 0 6px">Trang của Cổng thanh toán, kết nối bảo mật</div>',
      body: '<div class="cho-cong" style="text-align:center;padding:110px 0 40px' + (chuyen ? '' : ';display:none') + '"><i class="fa-solid fa-spinner fa-spin" style="font-size:40px;color:var(--tint)"></i><div class="c-p" style="margin-top:18px">Đang chuyển sang Cổng thanh toán...</div></div>' +
        '<div class="cong"' + (chuyen ? ' style="display:none"' : '') + '>' +
          '<div style="background:#fff;color:#111827;border-radius:14px;padding:14px;box-shadow:0 1px 3px rgba(0,0,0,.12)">' +
            '<div style="font-size:12px;font-weight:600;letter-spacing:.4px;color:#6B7280">THÔNG TIN ĐƠN HÀNG</div>' +
            '<div style="font-size:26px;line-height:34px;font-weight:700;color:#1D4ED8;margin:4px 0 8px">' + tien(t.phi) + '</div>' +
            dongCong.map(function (d) { return '<div style="display:flex;gap:10px;font-size:13px;line-height:18px;padding:5px 0;border-top:1px solid #E5E7EB"><span style="flex:0 0 108px;color:#6B7280">' + d[0] + '</span><span style="flex:1;min-width:0;overflow-wrap:anywhere">' + esc(d[1]) + '</span></div>'; }).join('') +
          '</div>' +
          '<div style="background:#fff;color:#111827;border-radius:14px;padding:14px;margin-top:12px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.12)">' +
            '<div style="font-size:15px;font-weight:600">Quét mã QR để thanh toán</div>' +
            '<div style="font-size:13px;color:#6B7280;margin:2px 0 10px">Dùng ứng dụng ngân hàng hoặc ví điện tử có chức năng quét mã</div>' +
            '<div style="width:180px;height:180px;margin:0 auto;border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px #E5E7EB"><i class="fa-solid fa-qrcode" style="font-size:150px;color:#111827"></i></div>' +
            '<div style="margin-top:10px;font-size:14px">Thời gian còn lại <b class="dem" style="color:#D97706">15:00</b></div>' +
            '<div class="tt-cho" style="font-size:13px;color:#6B7280;margin-top:4px"><i class="fa-solid fa-circle-notch fa-spin"></i> Đang chờ cổng thanh toán phản hồi...</div>' +
            '<div style="display:flex;margin-top:12px">' + btn('Mở ứng dụng ngân hàng', 'f', 'fa-building-columns') + '</div>' +
            '<div style="margin-top:12px"><span class="lk huy-cong" style="color:#DC2626">Hủy giao dịch</span></div>' +
          '</div>' +
        '</div>' });
  }
  function sauTT02(scr) {
    var con = 900, t = TT();
    if (t.chuyen) MB.sau(function () { t.chuyen = 0; var a = scr.querySelector('.cho-cong'), b = scr.querySelector('.cong'); if (a) a.style.display = 'none'; if (b) b.style.display = ''; }, 1400);
    MB.hen.push(setInterval(function () {
      con--; var d = scr.querySelector('.dem'); if (d) d.textContent = ('0' + Math.floor(con / 60)).slice(-2) + ':' + ('0' + con % 60).slice(-2);
      if (con <= 0) { TT().ketQua = 'het_han'; MB.di('TT-05'); }
    }, 1000));
  }
  function huyTrenCong() {
    MB.hoi('Hủy giao dịch?', 'Giao dịch thanh toán sẽ bị hủy. Hồ sơ giữ trạng thái Chờ thanh toán.', [['Không'], ['Hủy giao dịch', 'do', function () { TT().ketQua = 'that_bai'; MB.di('TT-04'); }]]);
  }
  function moUngDungNH() {
    var t = TT();
    MB.hoi('Mở ứng dụng ngân hàng?', 'Cổng thanh toán chuyển sang ứng dụng ngân hàng trên điện thoại để xác nhận giao dịch ' + tien(t.phi) + '.', [['Hủy'], ['Mở', 'dam', function () {
      var c = MB.$('.tt-cho'); if (c) c.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Đang nhận kết quả thanh toán, ứng dụng sẽ tự quay lại...';
      MB.sau(function () { ketThuc('thanh_cong'); }, 1500);
    }]]);
  }
  function ketThuc(loai) {
    var t = TT(), ds = dsMa(t), h = MB.tt.hoSo;
    t.ketQua = loai; t.xong = 1; t.luc = HOM_NAY + ' ' + gioGiay(); t.moi = 0;
    if (laPDK(t) && !t.soDK) t.soDK = (h && ds.indexOf(h.ma) >= 0 && h.soDK) || '1505156462';
    if (h && ds.indexOf(h.ma) >= 0) { h.tt = 'Chờ duyệt'; if (laPDK(t) && t.soDK) h.soDK = t.soDK; }
    if (veManRieng(t) && loai === 'thanh_cong' && t.sau) { MB.di(t.sau); return; }
    MB.di('TT-03');
  }

  /* ========== TT-03 Kết quả thanh toán thành công (kể cả miễn lệ phí) ========== */
  function manTT03(tt) {
    var t = TT(tt), ds = dsMa(t), mp = t.ketQua === 'mien' || (!t.ketQua && mien(t)), luc = t.luc || HOM_NAY + ' 09:41:25', rows, nd;
    if (laBanSao(t)) {
      rows = [kv('Số hồ sơ yêu cầu', '<b>' + esc(ds.join(', ')) + '</b>'), kv(kemTB(t) ? 'Số đăng ký tham chiếu' : 'Số đăng ký cấp bản sao', esc(t.soDKThamChieu || '1505156438')),
        kv('Thời điểm tiếp nhận', luc), kv('Lệ phí thanh toán', tien(t.phi))];
      nd = kemTB(t) ? 'Cảm ơn Quý khách. Giao dịch thanh toán lệ phí cung cấp bản sao kèm thông báo thế chấp thành công. Bạn có thể nhấn nút «Tải bản sao & Thông báo» để tải về bản sao chứng nhận kèm thông báo thế chấp tương ứng.'
        : 'Cảm ơn Quý khách. Giao dịch thanh toán lệ phí cấp bản sao thành công. Yêu cầu đã chuyển sang trạng thái Chờ duyệt để Cán bộ nghiệp vụ kiểm tra và xử lý.';
    } else if (laCCTT(t) || laMaSo(t) || nhieu(t)) {
      rows = [kv(nhanMa(t), '<b>' + esc(ds.join(', ')) + '</b>'), kv('Thời điểm tiếp nhận', luc)];
    } else {
      rows = mp ? [kv('Số đăng ký', '<b>' + esc(t.soDK || '1505156461') + '</b>'), kv('Thời điểm tiếp nhận', luc), kv('Mã hồ sơ', esc(ds.join(', ')))]
        : [kv(nhanSoDK(t), '<b>' + esc(t.soDK || '1505156462') + '</b>'), kv('Thời điểm tiếp nhận', luc), kv('Mã hồ sơ gốc', esc(ds.join(', ')))];
    }
    nd = nd || (mp ? 'Hồ sơ thuộc trường hợp được miễn nghĩa vụ nộp phí đã được gửi thành công và đang chờ Trung tâm đăng ký xem xét. Số đăng ký và Mã PIN đã được gửi tới email của Quý khách. Vui lòng giữ bí mật Mã PIN.'
      : 'Cảm ơn Quý khách đã sử dụng dịch vụ của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước. Trung tâm đăng ký thuộc Cục Đăng ký giao dịch bảo đảm sẽ kiểm duyệt và thông báo kết quả sớm nhất cho Quý khách hàng.');
    var pin = t.pin && laPDK(t) ? '<div style="border:2px dashed var(--tint);border-radius:12px;padding:12px;text-align:center;margin:14px 0 6px">' +
      '<div class="hs-p" style="font-weight:600">MÃ PIN BẢO MẬT TRA CỨU HỒ SƠ</div><div style="font-size:32px;line-height:40px;font-weight:700;letter-spacing:8px;color:var(--tint)">' + esc(t.pin) + '</div>' +
      '<span class="lk" style="font-size:14px"><i class="fa-regular fa-copy"></i> Sao chép mã PIN</span></div>' : '';
    var nutTrai = laBanSao(t) ? (kemTB(t) ? btn('Tải bản sao & Thông báo', 't', 'fa-download') : '') : mp ? '' : btn('Xem biên lai', 't', 'fa-receipt');
    return khung({ nav: nav({ tieuDe: 'Kết quả thanh toán' }),
      body: dauTrang(t, mp ? 'Thanh toán lệ phí' : tieuDe(t)) + '<div class="tron ok" style="margin:22px auto 22px"><i class="fa-solid fa-check"></i></div>' +
        '<div class="c-t" style="color:var(--green);font-size:20px">' + (mp ? 'GỬI HỒ SƠ THÀNH CÔNG' : 'THANH TOÁN THÀNH CÔNG') + '</div><div class="c-p">' + nd + '</div>' +
        '<div class="grp">' + rows.join('') + '</div>' + pin +
        '<div style="display:flex;margin-top:14px">' + btn('Trở về trang chủ', 't', 'fa-house') + '</div>',
      duoi: nutTrai + btn(laBanSao(t) && !kemTB(t) ? 'Theo dõi yêu cầu' : 'Xem hồ sơ', 'f') });
  }

  /* ========== TT-04, TT-05 Giao dịch thất bại, Phiên giao dịch hết hạn ========== */
  function manLoi(kieu) {
    return function (tt) {
      var t = TT(tt), het = kieu === 'het_han';
      return khung({ nav: nav({ tieuDe: 'Kết quả thanh toán' }),
        body: dauTrang(t, 'Thanh toán lệ phí') +
          '<div class="tron" style="width:76px;height:76px;font-size:38px;color:#fff;background:linear-gradient(140deg,#F87171,#DC2626);box-shadow:0 0 0 10px rgba(220,38,38,.14);margin:34px auto 26px"><i class="fa-solid fa-xmark"></i></div>' +
          '<div class="c-t" style="color:var(--red);font-size:20px">' + (het ? 'PHIÊN GIAO DỊCH HẾT HẠN' : 'GIAO DỊCH THẤT BẠI') + '</div>' +
          '<div class="c-p">' + (het ? 'Phiên thanh toán đã hết hạn sau 15 phút. Giao dịch thanh toán chưa thành công. Vui lòng nhấn nút «Thanh toán lại» bên dưới để thực hiện lại giao dịch.'
            : 'Giao dịch thanh toán chưa thành công hoặc đã bị hủy từ phía người dùng/Ngân hàng phát hành. Vui lòng nhấn nút «Thanh toán lại» bên dưới để thực hiện lại giao dịch.') + '</div>' +
          '',
        duoi: btn('Hủy giao dịch', 't') + btn('Thanh toán lại', 'f') });
    };
  }
  /* «Hủy giao dịch»: về màn trước bước thanh toán của nghiệp vụ */
  function huyGiaoDich() {
    var t = TT(), n = MB.DM.ngan, i = n.indexOf('TT-01');
    t.ketQua = null;
    if (i > 0) MB.di(n[i - 1], -1); else MB.di(t.sau || 'II.10-02', -1);
  }
  function thanhToanLai() { var t = TT(); t.ketQua = null; t.xong = 0; MB.di('TT-01', -1); }
  var bamLoi = [['.bb .btn', 'Hủy giao dịch', huyGiaoDich, '«Hủy giao dịch»', 'màn trước bước thanh toán, hồ sơ giữ Chờ thanh toán'],
    ['.bb .btn', 'Thanh toán lại', thanhToanLai, '«Thanh toán lại»', 'TT-01 rồi chuyển lại Cổng thanh toán']];

  MB.phan({
    ma: 'TT', ten: 'Thanh toán trực tuyến', them: true, uc: [],
    nguon: ['SRS Thanh toán trực tuyến trên Website Khách hàng (MH01, Xử lý kết quả trả về từ Cổng thanh toán, MH02, MH03a, MH03b, Thanh toán nhiều hồ sơ)', 'SRS Đăng ký mới biện pháp bảo đảm (MH02 TH1 miễn lệ phí)'],
    ghi: ['Phần dùng chung, đánh dấu bổ sung vì mục II của danh sách UC v4 không có UC riêng cho thanh toán; các phần có phí (II.04 đến II.11) gọi vào TT-01 qua MB.tt.thanhToan.',
      'Thiết kế theo chỉ đạo của người dùng: màn của ứng dụng chỉ có khối lệ phí và nút «Thanh toán», không có khối chọn phương thức. Bấm «Thanh toán» thì ứng dụng chuyển sang trang Cổng thanh toán (TT-02, khung trình duyệt trong ứng dụng); việc chọn ngân hàng, ví điện tử, mã QR do Cổng thanh toán hiển thị.',
      'Đầu vào: { loai, ma, phi, sau } bắt buộc; ma nhận một mã, chuỗi nhiều mã cách nhau dấu phẩy hoặc mảng; phi là số đồng, màn tự định dạng. Tùy chọn: moi, mien, chiTiet, noiDung, soDK, pin, soDKThamChieu, thuHuong.',
      'Đầu ra: thành công đặt MB.tt.thanhToan.xong = 1, ketQua «thanh_cong» hoặc «mien», luc; MB.tt.hoSo cùng mã chuyển «Chờ duyệt» (Phiếu đăng ký nhận thêm soDK). Thất bại, hết hạn: ketQua «that_bai», «het_han», hồ sơ giữ «Chờ thanh toán».',
      'Thanh toán nhiều hồ sơ (II.10-04) và cấp mã số sử dụng cơ sở dữ liệu (II.11): thành công thì mở thẳng MB.tt.thanhToan.sau (II.10-05, II.11-06) là màn kết quả riêng của phần đó; thất bại, hết hạn dùng TT-04, TT-05.',
      'Cần BA xác nhận: SRS chỉ gọi chung là «Cổng thanh toán», chưa nêu tên, địa chỉ và giao diện của cổng; nội dung trang cổng ở TT-02 là minh họa.',
      '«Thanh toán lại» (MH03a, MH03b của SRS Thanh toán trực tuyến, đã sửa ngày 22/12/2026): tạo giao dịch mới cho cùng hồ sơ rồi chuyển lại Cổng thanh toán; ứng dụng mở lại TT-01.'],
    man: [
      { ma: 'TT-01', ten: 'Thanh toán lệ phí',
        ghi: ['Căn cứ: SRS Thanh toán trực tuyến, MH01; tiêu đề, nhãn mã theo MH02 (Đăng ký thay đổi, Xóa đăng ký, Bản sao, Cấp mã số). Đọc MB.tt.thanhToan; chưa có thì dùng hồ sơ mẫu DK-2026-00905, 80.000 VNĐ.',
          'Khối «Thông tin khoản phí» gồm Loại hình giao dịch và thông tin chi tiết khoản phí do phần gọi sang truyền (Loại biện pháp, Loại hợp đồng, Tiêu chí yêu cầu, Số lượng bản sao). Nội dung thanh toán là trường hệ thống, chỉ gửi sang Cổng thanh toán. Nhiều hồ sơ: liệt kê từng mã, số tiền là tổng lệ phí.',
          'Cần BA xác nhận: SRS có trường «Ghi chú biểu phí» dưới Số tiền lệ phí nhưng không nêu câu chữ theo từng loại hồ sơ; bản dựng không hiện trường này theo quy tắc không đưa ghi chú nguồn lên màn hình (README, mục 3, quy tắc 5f).',
          '«Hủy và quay lại» (chức năng 4 MH01): không tạo giao dịch, về màn trước bước thanh toán, hồ sơ giữ «Chờ thanh toán».',
          '«Thanh toán»: tạo Mã giao dịch thanh toán, chuyển sang trang Cổng thanh toán (TT-02). Miễn lệ phí (TH1 MH02 Đăng ký mới): «0 VNĐ (Miễn lệ phí)», không qua cổng, sang TT-03 «GỬI HỒ SƠ THÀNH CÔNG».',
          '«Thanh toán sau» (chức năng 2 MH01): chỉ với hồ sơ Phiếu đăng ký vừa gửi, có phí; không hiện khi mở từ mục Hồ sơ. Giữ «Chờ thanh toán», mở tab Hồ sơ và báo câu của SRS (thay «Quản lý yêu cầu đã đăng ký» bằng «mục Hồ sơ»).',
          'TH3: hồ sơ cùng mã không còn «Chờ thanh toán» thì báo [MSG-ERR-PAY-002], chỉ còn «Quay lại hồ sơ». TH1, TH2, TH4 là kiểm tra phía máy chủ, không minh họa.'],
        ve: manTT01,
        bam: [
          ['.bb .btn', '?Thanh toán', batDauTT, '«Thanh toán»', 'TT-02 trang Cổng thanh toán (miễn lệ phí: TT-03)'],
          ['.bb .btn', '?Hủy và quay lại', huyGiaoDich, '«Hủy và quay lại»', 'màn trước bước thanh toán, không tạo giao dịch, hồ sơ giữ Chờ thanh toán'],
          ['.body .btn', '?Thanh toán sau', thanhToanSau, '«Thanh toán sau»', 'II.10-01 Hồ sơ, hồ sơ giữ Chờ thanh toán'],
          ['.bb .btn', '?Quay lại hồ sơ', function () { MB.di(TT().sau || 'II.10-02'); }, '«Quay lại hồ sơ»', 'màn xem hồ sơ (MB.tt.thanhToan.sau)']
        ] },
      { ma: 'TT-02', ten: 'Trang Cổng thanh toán', cha: 'TT-01', them: true,
        ghi: ['Bổ sung cho mobile: khung trình duyệt trong ứng dụng mở trang của Cổng thanh toán (tiêu đề có biểu tượng khóa, nút «Đóng»). Trước khi trang cổng hiện, ứng dụng báo «Đang chuyển sang Cổng thanh toán...» theo MH01.',
          'Nội dung trong khung do Cổng thanh toán hiển thị (minh họa theo trang Website): thông tin đơn hàng (số tiền, đơn vị thụ hưởng, Mã giao dịch, Nội dung), mã QR, đếm ngược 15:00, «Đang chờ cổng thanh toán phản hồi...».',
          '«Mở ứng dụng ngân hàng»: cổng chuyển sang ứng dụng ngân hàng để xác nhận; bản dựng thử nhận kết quả thành công rồi quay lại ứng dụng (TT-03, hoặc màn MB.tt.thanhToan.sau với nhiều hồ sơ, cấp mã số).',
          '«Hủy giao dịch» trên cổng hoặc «Đóng» khung: hỏi xác nhận, giao dịch «Bị hủy», sang TT-04 (TH6). Hết 15 phút: sang TT-05. Không xác thực được kết quả (TH7) là [MSG-ERR-PAY-005], không minh họa.'],
        ve: manTT02, sau: sauTT02,
        bam: [
          ['.btn', 'Mở ứng dụng ngân hàng', moUngDungNH, '«Mở ứng dụng ngân hàng» (trên trang cổng)', 'xác nhận trên ứng dụng ngân hàng, quay lại TT-03'],
          ['.huy-cong', null, huyTrenCong, '«Hủy giao dịch» (trên trang cổng)', 'hộp xác nhận, sang TT-04'],
          ['.dong-cong', null, huyTrenCong, '«Đóng» khung Cổng thanh toán', 'hộp xác nhận, sang TT-04']
        ] },
      { ma: 'TT-03', ten: 'Kết quả thanh toán thành công', cha: 'TT-01',
        ghi: ['Căn cứ: SRS Thanh toán trực tuyến, MH02; Đăng ký mới MH02 TH1 (miễn lệ phí: «GỬI HỒ SƠ THÀNH CÔNG», không có biên lai). Khối thông tin theo loại hồ sơ: Phiếu đăng ký (Số đăng ký theo nhãn loại, Thời điểm tiếp nhận, Mã hồ sơ gốc); Cung cấp thông tin (Mã hồ sơ, Thời điểm tiếp nhận); Bản sao (Số hồ sơ yêu cầu, Số đăng ký cấp bản sao, Thời điểm tiếp nhận, Lệ phí thanh toán).',
          'Mã PIN bảo mật tra cứu hồ sơ chỉ hiện khi phần gọi sang truyền pin (Đăng ký mới; Thông báo xử lý tài sản chưa đăng ký). «Sao chép mã PIN» bổ sung cho mobile.',
          '«Xem biên lai»: Phiếu đăng ký, Cung cấp thông tin; biên lai chưa phát hành thì [MSG-WRN-PAY-001]. «Xem hồ sơ» (bổ sung cho mobile) gọi MB.di(MB.tt.thanhToan.sau || «II.10-02»). «Theo dõi yêu cầu» (bản sao) mở mục Hồ sơ, danh sách Bản sao. Bản sao kèm thông báo có «Tải bản sao & Thông báo».',
          '«Trở về trang chủ»: II.03-01; mở thanh toán từ mục Hồ sơ thì quay về danh sách đã mở (II.10-01).'],
        ve: manTT03,
        bam: [
          ['.bb .btn', '?Xem hồ sơ', function () { MB.di(TT().sau || 'II.10-02'); }, '«Xem hồ sơ»', 'màn xem hồ sơ (MB.tt.thanhToan.sau)'],
          ['.bb .btn', '?Theo dõi yêu cầu', function () { MB.tt.loc10 = { seg: 1, tt: 'Tất cả' }; MB.di('II.10-01', 0); }, '«Theo dõi yêu cầu» (bản sao)', 'II.10-01 Hồ sơ, mở sẵn danh sách Bản sao'],
          ['.bb .btn', '?Xem biên lai', function () { var t = TT(); MB.xemTep('Bien_lai_' + dsMa(t)[0] + '.pdf', { tieuDe: 'BIÊN LAI THU PHÍ, LỆ PHÍ ĐIỆN TỬ', ky: true }); }, '«Xem biên lai»', 'xem biên lai PDF'],
          ['.bb .btn', '?Tải bản sao & Thông báo', function () { var t = TT(); MB.xemTep('Ban_sao_' + dsMa(t)[0] + '.pdf', { tieuDe: 'BẢN SAO VĂN BẢN CHỨNG NHẬN KÈM THÔNG BÁO', ky: true }); }, '«Tải bản sao & Thông báo»', 'xem tệp PDF ký số'],
          ['.btn', 'Trở về trang chủ', function () {
            /* Mở thanh toán từ mục Hồ sơ thì quay về danh sách đã mở (SRS MH02 chức năng 1) */
            var n = MB.DM.ngan, truoc = n[n.indexOf('TT-01') - 1] || '';
            MB.di(/^II\.10-/.test(truoc) ? 'II.10-01' : 'II.03-01', 0);
          }, '«Trở về trang chủ»', 'II.03-01 Trang chủ; mở thanh toán từ mục Hồ sơ thì về danh sách II.10-01'],
          ['.lk', '?~Sao chép mã PIN', function () { MB.bao('Đã sao chép mã PIN.'); }, '«Sao chép mã PIN»', 'sao chép vào bộ nhớ tạm']
        ] },
      { ma: 'TT-04', ten: 'Kết quả: Giao dịch thất bại', cha: 'TT-01',
        ghi: ['Căn cứ: SRS Thanh toán trực tuyến, MH03a (TH5 thất bại, lỗi, không nhận được kết quả; TH6 người dùng hủy trên Cổng thanh toán). Không có khối thông tin hồ sơ; hồ sơ giữ «Chờ thanh toán».',
          '«Hủy giao dịch»: về màn trước bước thanh toán của nghiệp vụ. «Thanh toán lại»: mở lại TT-01 cho cùng hồ sơ, bấm «Thanh toán» để tạo giao dịch mới.'],
        ve: manLoi('that_bai'), bam: bamLoi },
      { ma: 'TT-05', ten: 'Kết quả: Phiên giao dịch hết hạn', cha: 'TT-01',
        ghi: ['Căn cứ: SRS Thanh toán trực tuyến, MH03b (TH6 quá 15 phút kể từ khi tạo giao dịch chưa có kết quả). Nút giống MH03a.'],
        ve: manLoi('het_han'), bam: bamLoi }
    ]
  });
})();
