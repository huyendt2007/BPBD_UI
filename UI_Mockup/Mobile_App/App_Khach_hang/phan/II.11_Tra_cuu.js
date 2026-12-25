/* Phần II.11 Tra cứu thông tin - Ứng dụng Khách hàng (tab «Tra cứu»).
   Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL (SRS_Tra cứu theo mã số CSDL.md, MH01 đến MH06);
   SRS Tra cứu mã hồ sơ thủ tục hành chính (Tra_cuu_ma_ho_so_TTHC.md, MH01);
   Website khách hàng: tra_cuu_srs.html (4 tab tra cứu, mẫu mã số TX-839210, 1L-002931, CQ-102938). */
(function () {
  var NGAY_TC = '22/12/2026 10:15';
  var TAB_TC = ['Số đăng ký', 'Bên bảo đảm', 'Số khung'], MAN_TC = ['II.11-02', 'II.11-03', 'II.11-04'];
  var LCT = ['Công dân Việt Nam', 'Tổ chức có đăng ký kinh doanh trong nước', 'Người nước ngoài', 'Người không quốc tịch cư trú tại Việt Nam', 'Tổ chức nước ngoài', 'Tổ chức khác'];
  /* Trường giấy tờ theo Loại chủ thể (mỗi loại chủ thể một tiêu chí) */
  var GT = [
    ['Số CMND/Căn cước công dân/Chứng minh quân đội', ['Công dân Việt Nam'], 'Nhập 9 hoặc 12 chữ số'],
    ['Mã số thuế', ['Tổ chức có đăng ký kinh doanh trong nước', 'Tổ chức khác'], 'Nhập 10 hoặc 14 chữ số'],
    ['Số Hộ chiếu', ['Người nước ngoài'], 'Nhập số hộ chiếu'],
    ['Số Thẻ thường trú', ['Người không quốc tịch cư trú tại Việt Nam'], 'Nhập số thẻ thường trú'],
    ['Tên tổ chức', ['Tổ chức nước ngoài'], 'Nhập tên đầy đủ của tổ chức nước ngoài']
  ];
  var MSG = {
    batBuoc: 'Đây là trường bắt buộc',
    cccd: 'Số CMND/Căn cước công dân phải gồm 9 hoặc 12 chữ số',
    mst: 'Mã số thuế/Mã số doanh nghiệp không hợp lệ (phải đúng 10 hoặc 14 chữ số)',
    khongCo: 'Mã số sử dụng CSDL không tồn tại trên hệ thống. Vui lòng kiểm tra lại.',
    choTT: 'Mã số sử dụng CSDL đang ở trạng thái chờ kích hoạt. Vui lòng hoàn tất thanh toán để sử dụng.',
    khoa: 'Mã số sử dụng CSDL đang bị khóa, ngưng sử dụng hoặc đã hết lượt sử dụng.',
    hetHan: 'Mã số sử dụng CSDL đã hết hạn sử dụng. Vui lòng liên hệ hỗ trợ hoặc thực hiện gia hạn để tiếp tục.',
    khongDL: 'Kết quả thông tin bạn tra cứu: Chưa được đăng ký hoặc hiệu lực của đăng ký đối với thông tin không còn.',
    khongTTHC: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.'
  };
  /* Mã số mẫu: hợp lệ CQ-102938, TX-839210, 1L-002931; bị khóa TX-204518; hết hạn TX-117342 */
  var MA_HOP_LE = ['CQ-102938', 'TX-839210', '1L-002931'], MA_KHOA = ['TX-204518'], MA_HET_HAN = ['TX-117342'];
  /* Thường xuyên: thanh toán từ 01/07 thu 50% (ngày mẫu 22/12/2026) */
  var PHI_TX_CAU_HINH = mucPhi('Mã số sử dụng cơ sở dữ liệu thường xuyên'), PHI_TX = PHI_TX_CAU_HINH / 2, PHI_1L = mucPhi('Mã số sử dụng cơ sở dữ liệu một lần');
  var YC_TX = { rq: 'RQ-20261222-0007', ma: 'TX-839210', ngay: '22/12/2026', luc: '22/12/2026 10:20:15', phi: PHI_TX };
  var MA_1L_MOI = '1L-418075';

  /* ---------- Dữ liệu hồ sơ trong cơ sở dữ liệu (thống nhất với phần II.03, II.10) ---------- */
  var TS_XE = 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)';
  var TS_KHAC = 'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)';
  var LAN = { lct: 'Công dân Việt Nam', so: '001192031234', ten: 'Nguyễn Thị Lan', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội' };
  var PHUC = { lct: 'Công dân Việt Nam', so: '001089015673', ten: 'Lê Văn Phúc', dc: 'Số 45 đường Nguyễn Trãi, Phường Thanh Xuân, Thành phố Hà Nội' };
  var DUC = { lct: 'Công dân Việt Nam', so: '001088004521', ten: 'Trần Minh Đức', dc: 'Số 7 ngõ 15 phố Hoàng Cầu, Phường Ô Chợ Dừa, Thành phố Hà Nội' };
  var MINHPHAT = { lct: 'Tổ chức có đăng ký kinh doanh trong nước', so: '0109284756', ten: 'Công ty TNHH Thương mại Minh Phát', dc: 'Số 88 đường Láng, Phường Đống Đa, Thành phố Hà Nội' };
  var HALONG = { lct: 'Tổ chức có đăng ký kinh doanh trong nước', so: '5701234567', ten: 'Công ty Cổ phần Thủy sản Hạ Long', dc: 'Số 25 đường Hạ Long, Phường Bãi Cháy, Tỉnh Quảng Ninh' };
  var FPT = { ten: 'Ngân hàng TMCP FPT - Chi nhánh Hà Nội', dc: 'Số 10 phố Phạm Văn Bạch, Phường Cầu Giấy, Thành phố Hà Nội' };
  function xe(ten, nh, sk, sm, bs) { return { loai: TS_XE, xe: [['Tên phương tiện', ten], ['Nhãn hiệu, màu sơn', nh], ['Số khung', sk], ['Số máy', sm], ['Biển số', bs]] }; }
  var VIOS = xe('Ô tô', 'Toyota Vios, màu trắng', 'RLHJF1840LY123456', '2NRX428713', '30K-482.16');
  var RANGER = xe('Ô tô', 'Ford Ranger, màu xám', 'MNCLSFE40NW210384', 'P5AT1093847', '29H-176.52');
  var MORNING = xe('Ô tô', 'Kia Morning, màu đỏ', 'RNYJA51CAPT207413', 'G4LAPM528714', '30H-615.28');
  var TAI = xe('Ô tô', 'Hyundai Porter H150, màu xanh', 'RLUB4KF40NN051286', 'D4CBM772519', '29C-418.73');
  /* Các loại tài sản còn lại theo «Cấu trúc chi tiết danh sách hồ sơ» của SRS */
  var TAU = { loai: 'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt',
    xe: [['Tên phương tiện, nhãn hiệu', 'Tàu cá vỏ gỗ, máy chính Cummins'], ['Tên/Họ tên chủ phương tiện/Chủ sở hữu', 'Công ty Cổ phần Thủy sản Hạ Long'], ['Số đăng ký', 'QN-90125-TS'], ['Cơ quan cấp giấy chứng nhận', 'Chi cục Thủy sản tỉnh Quảng Ninh'], ['Cấp phương tiện', '---']] };
  var QUYEN = { loai: 'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản', xe: [['Tên quyền', 'Quyền đòi nợ phát sinh từ hợp đồng cung cấp thủy sản'], ['Căn cứ phát sinh quyền', 'Hợp đồng cung cấp số 26/2026/HĐCC ngày 15/06/2026']] };
  var HANG = { loai: 'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ',
    xe: [['Hàng hóa luân chuyển / Kho hàng', 'Kho hàng'], ['Giá trị hàng hóa/Tên, loại hàng hóa', 'Tôm đông lạnh xuất khẩu, 40 tấn'], ['Địa chỉ kho hàng', 'Khu công nghiệp Cái Lân, Tỉnh Quảng Ninh'], ['Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng', 'Kho lạnh số 2']] };
  var CK = { loai: 'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung', mo: '100.000 cổ phiếu phổ thông',
    dau: 'Thời điểm đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam', xe: [['Giờ', '9'], ['Phút', '30'], ['Ngày', '12'], ['Tháng', '3'], ['Năm', '2026']] };
  var DAY = { loai: TS_KHAC, mo: 'Dây chuyền đóng gói tự động công suất 1.200 sản phẩm/giờ, đặt tại nhà xưởng số 3, Khu công nghiệp Quang Minh, Thành phố Hà Nội.' };
  /* Mỗi chuỗi hồ sơ: hồ sơ đăng ký lần đầu đứng trước, sau đó các hồ sơ thay đổi, thông báo */
  var HS = [
    { so: '1505156435', goc: '1505156435', th: 'Đăng ký lần đầu', tt: 'Hoàn thành', ngay: '11/12/2026 08:15', hl: '11/12/2026 16:40', hd: ['HĐTC-2026-0815/FPT-HN', '10/12/2026'], ben: LAN, ts: [VIOS] },
    { so: '1505156436', goc: '1505156436', th: 'Đăng ký lần đầu', tt: 'Hoàn thành', ngay: '28/11/2026 09:12', hl: '28/11/2026 15:30', hd: ['HĐTC-2026-0544/FPT-HN', '27/11/2026'], ben: MINHPHAT, ts: [DAY] },
    { so: '1505156436-TĐ2', goc: '1505156436', th: 'Đăng ký thay đổi', tt: 'Chờ duyệt', ngay: '22/12/2026 08:50', hl: '', hd: ['HĐTC-2026-0544/FPT-HN', '27/11/2026'], ben: MINHPHAT, ts: [DAY, TAI] },
    { so: '1505156473', goc: '1505156473', th: 'Đăng ký lần đầu', tt: 'Hoàn thành', ngay: '05/11/2026 10:30', hl: '05/11/2026 14:45', hd: ['HĐTC-2026-0612/FPT-HN', '04/11/2026'], ben: DUC, ts: [RANGER] },
    { so: '1505156473-TBXL', goc: '1505156473', th: 'Thông báo xử lý tài sản bảo đảm lần đầu', tt: 'Hoàn thành', ngay: '02/12/2026 14:00', hl: '02/12/2026 16:25', hd: ['HĐTC-2026-0612/FPT-HN', '04/11/2026'], ben: DUC, ts: [RANGER] },
    { so: '1505156475', goc: '1505156475', th: 'Đăng ký lần đầu', tt: 'Hoàn thành', ngay: '03/10/2026 09:20', hl: '03/10/2026 15:10', hd: ['HĐTC-2026-0407/FPT-HN', '02/10/2026'], ben: PHUC, ts: [MORNING] },
    { so: '1505156481', goc: '1505156481', th: 'Đăng ký lần đầu', tt: 'Hoàn thành', ngay: '20/08/2026 09:05', hl: '20/08/2026 14:30', hd: ['HĐTC-2026-0319/FPT-HN', '19/08/2026'], ben: HALONG, ts: [TAU, QUYEN, HANG, CK] },
    { so: '1505156482', goc: '1505156482', th: 'Đăng ký lần đầu', tt: 'Hoàn thành', ngay: '27/08/2026 10:40', hl: '27/08/2026 16:05', lhd: 'Hợp đồng cho thuê tài chính', hd: ['HĐTTC-2026-0088', '26/08/2026'], ben: HALONG, ts: [TAI] }
  ];
  /* Tên các bên và tài sản đổi theo Loại biện pháp, Loại hợp đồng (giống phiếu Đăng ký mới, II.04) */
  function nhanHs(h) { return h.lhd ? ['Bên thuê tài chính', 'Bên cho thuê tài chính', 'Tài sản cho thuê tài chính'] : ['Bên thế chấp', 'Bên nhận thế chấp', 'Tài sản thế chấp']; }
  /* Hồ sơ thủ tục hành chính (tra cứu theo mã hồ sơ) */
  var TTHC = {
    'DK-2026-00871': { loai: 'Đăng ký lần đầu', ngay: '11/12/2026 08:15:32', hen: '11/12/2026', kenh: 'Trực tuyến', tt: 'Hoàn thành',
      vb: ['Giấy chứng nhận đăng ký (PDF đã ký số)', 'Giay_chung_nhan_dang_ky_1505156435.pdf', 'VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM'] },
    'DK-2026-00892': { loai: 'Đăng ký lần đầu', ngay: '21/12/2026 14:30:05', hen: '22/12/2026', kenh: 'Trực tuyến', tt: 'Chờ thanh toán' },
    'DK-2026-00888': { loai: 'Đăng ký lần đầu', ngay: '20/12/2026 15:05:47', hen: '21/12/2026', kenh: 'Trực tuyến', tt: 'Đang xử lý' },
    'DK-2026-00865': { loai: 'Đăng ký thay đổi', ngay: '09/12/2026 10:15:20', hen: '10/12/2026', kenh: 'Trực tuyến', tt: 'Bị từ chối',
      y: 'Số khung của tài sản bổ sung không khớp với Giấy chứng nhận đăng ký xe kèm theo hồ sơ. Đề nghị kiểm tra và kê khai lại.',
      vb: ['Thông báo từ chối giải quyết (PDF đã ký số)', 'Thong_bao_tu_choi_DK-2026-00865.pdf', 'THÔNG BÁO TỪ CHỐI GIẢI QUYẾT HỒ SƠ ĐĂNG KÝ'] },
    'CCTT-20261209-000152': { loai: 'Yêu cầu cung cấp thông tin', ngay: '09/12/2026 08:30:12', hen: '10/12/2026', kenh: 'Trực tuyến', tt: 'Hoàn thành',
      vb: ['Văn bản cung cấp thông tin (PDF đã ký số)', 'Mau_so_10d_CCTT-20261209-000152.pdf', 'VĂN BẢN CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM BẰNG ĐỘNG SẢN, CÂY HẰNG NĂM, CÔNG TRÌNH TẠM'] },
    'BS-20261218-000412': { loai: 'Yêu cầu cung cấp bản sao', ngay: '18/12/2026 09:05:40', hen: '19/12/2026', kenh: 'Trực tuyến', tt: 'Hoàn thành',
      vb: ['Bản sao văn bản chứng nhận (PDF đã ký số)', 'Ban_sao_BS-20261218-000412.pdf', 'BẢN SAO VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM'] },
    'DK-2026-00534': { loai: 'Xóa đăng ký', ngay: '14/11/2026 15:42:09', hen: '15/11/2026', kenh: 'Dịch vụ công', tt: 'Hoàn thành',
      vb: ['Giấy chứng nhận đăng ký (PDF đã ký số)', 'Giay_chung_nhan_xoa_dang_ky_1505156474-XĐ.pdf', 'VĂN BẢN CHỨNG NHẬN XÓA ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM'] }
  };
  var IC_TT = { 'Hoàn thành': 'fa-circle-check', 'Bị từ chối': 'fa-circle-xmark', 'Chờ thanh toán': 'fa-credit-card', 'Đang xử lý': 'fa-hourglass-half', 'Chờ duyệt': 'fa-hourglass-half', 'Đã hủy': 'fa-ban' };

  /* ---------- Tiện ích ---------- */
  function tien(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ'; }
  function chuan(s) { return String(s || '').trim().replace(/\s+/g, ' ').toUpperCase(); }
  function khach(tt) { return tt.khach == 1; }
  function laKhach() { return !MB.$('.tb'); }
  function nhanCua(fl) { var n = fl.querySelector('.fl-n'); return n && n.firstChild ? n.firstChild.textContent.replace('*', '').trim() : ''; }
  function flCua(goc, nhan) { return [].filter.call(goc.querySelectorAll('.fl'), function (fl) { return nhanCua(fl) === nhan && fl.offsetParent !== null; })[0]; }
  function loiDuoi(goc, nhan, chu) {
    var fl = flCua(goc, nhan); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function boLoi(goc) { [].forEach.call(goc.querySelectorAll('.er'), function (e) { e.remove(); }); [].forEach.call(goc.querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  function themQuet(html, gt) { return html.replace('class="ip"', 'class="ip" data-quet="' + gt + '"'); }
  function thTim(tt) { return tt.tabTC || 0; }

  /* ---------- Mã số sử dụng CSDL ---------- */
  function kiemMa(ma, tt) {
    var m = chuan(ma);
    if (!/^(CQ|TX|1L)-\d{6}$/.test(m)) return MSG.khongCo;
    if (tt.yeuCauMa && tt.yeuCauMa.ma === m) return MSG.choTT;
    if (MA_KHOA.indexOf(m) >= 0 || (tt.daDung1L || {})[m]) return MSG.khoa;
    if (MA_HET_HAN.indexOf(m) >= 0) return MSG.hetHan;
    if (/0000$/.test(m)) return MSG.khongCo;
    return '';
  }
  function oMa(tt) {
    if (tt.maTX) return truong('Mã số sử dụng CSDL', tt.maTX, { bb: 1, chiDoc: 1 });
    return truong('Mã số sử dụng CSDL', tt.maDien || '', { bb: 1, ph: 'Nhập mã số sử dụng CSDL', goiY: 'Mã số có dạng CQ-XXXXXX, TX-XXXXXX hoặc 1L-XXXXXX.' });
  }
  /* Kích hoạt mã sau khi thanh toán lệ phí thành công */
  function kichHoat(tt, c) {
    if (!c || c.daKH) return;
    if (c.loai === 'TX') { tt.maTX = c.ma; tt.yeuCauMa = null; } else tt.ma1L = c.ma;
    c.daKH = 1;
  }

  /* ---------- II.11-01 Tra cứu ---------- */
  function khoiMa(tt) {
    if (tt.maTX) return muc('Mã số sử dụng cơ sở dữ liệu', 'fa-key') +
      '<div class="card vien v-ok"><div class="hs-1" style="flex-wrap:wrap;row-gap:4px"><span class="hs-m" style="font-size:20px;letter-spacing:.5px">' + tt.maTX + ' <i class="fa-regular fa-copy sao-ma" style="color:var(--tint);font-size:16px;padding:2px 4px"></i></span>' + tag('Đang hoạt động') + '</div>' +
      '<div class="hs-p">Mã số sử dụng thường xuyên, liên kết với tài khoản. Hiệu lực đến 31/12/2026.</div></div>';
    if (tt.yeuCauMa) return canh({ ic: 'fa-triangle-exclamation', tieu: 'Yêu cầu cấp mã số đang chờ thanh toán', phu: 'Tổ chức/cá nhân cần thanh toán phí cấp mã số sử dụng cơ sở dữ liệu trước khi kích hoạt!' });
    return '<div class="card cta-ma" style="margin-top:14px"><div style="display:flex;gap:12px;align-items:flex-start"><span class="r-ic" style="--m:#0E7490;width:36px;height:36px"><i class="fa-solid fa-key"></i></span>' +
      '<div class="r-c"><div class="r-n" style="font-weight:600">Bạn chưa có mã số sử dụng cơ sở dữ liệu?</div><div class="r-p">Tra cứu theo số đăng ký, bên bảo đảm, số khung cần mã số sử dụng cơ sở dữ liệu. Mã một lần dùng cho 01 lượt tra cứu; mã thường xuyên dùng đến hết ngày 31/12 của năm cấp mã.</div></div></div>' +
      '<div style="display:flex;gap:10px;margin-top:12px">' + btn('Cấp mã Một lần', 't') + btn('Cấp mã Thường xuyên', 'f') + '</div></div>';
  }
  function veGoc(tt) {
    var kh = khach(tt);
    var qr = '<div class="card vien v-info qr-the" style="display:flex;align-items:center;gap:12px"><span class="r-ic" style="--m:#1E3A8A;width:40px;height:40px;font-size:20px"><i class="fa-solid fa-qrcode"></i></span>' +
      '<div class="r-c"><div class="r-n" style="font-weight:600">Quét mã QR trên văn bản chứng nhận</div><div class="r-p">Tra cứu tiến độ và kết quả hồ sơ thủ tục hành chính</div></div><i class="fa-solid fa-chevron-right" style="color:var(--l3)"></i></div>';
    var csdl = nhom('Tra cứu theo mã số sử dụng cơ sở dữ liệu', [
      dong({ ic: 'fa-hashtag', mau: '#1E3A8A', chu: 'Theo số đăng ký', phu: 'Tra cứu chuỗi hồ sơ theo số đăng ký', cls: 'tc-0' }),
      dong({ ic: 'fa-user-shield', mau: '#7C3AED', chu: 'Theo bên bảo đảm', phu: 'Theo số giấy tờ hoặc tên tổ chức nước ngoài', cls: 'tc-1' }),
      dong({ ic: 'fa-car', mau: '#0E7490', chu: 'Theo số khung', phu: 'Phương tiện giao thông cơ giới đường bộ', cls: 'tc-2' })]);
    var tthc = nhom('Tra cứu hồ sơ thủ tục hành chính', [dong({ ic: 'fa-file-circle-check', mau: '#059669', chu: 'Theo mã hồ sơ thủ tục hành chính', phu: 'Tiến độ xử lý và văn bản kết quả', cls: 'tc-tthc' })],
      'Tra cứu hồ sơ thủ tục hành chính không cần mã số sử dụng cơ sở dữ liệu.');
    return khung({ nav: kh ? nav({ tieuDe: 'Tra cứu thông tin', lui: 'Đăng nhập' }) : nav({ tieuDe: 'Tra cứu', lon: 1 }),
      body: (kh ? ghiNho('Bạn đang tra cứu khi chưa đăng nhập. Cấp mã thường xuyên cần đăng nhập tài khoản.') : '') + qr + khoiMa(tt) + csdl + tthc,
      tab: kh ? undefined : 3 });
  }
  function moCapTX() {
    if (laKhach()) { MB.tt.sauDangNhap = 'II.11-08'; MB.di('II.01-01'); return; }
    MB.di(MB.tt.yeuCauMa ? 'II.11-10' : 'II.11-08');
  }
  function moQuet() {
    MB.quet(function (v) { MB.tt.tthc = v; MB.di('II.11-12'); },
      { tieuDe: 'Quét mã QR', ghi: 'Đưa mã QR trên văn bản chứng nhận vào giữa khung, máy tự đọc', giaTri: 'DK-2026-00871' });
  }
  var BAM_GOC = [
    ['.nv-l, .nv-b', '?', 'II.01-01', 'Nút quay lại (chế độ khách)', 'II.01-01 Đăng nhập'],
    ['.qr-the', null, moQuet, 'Thẻ «Quét mã QR trên văn bản chứng nhận»', 'camera quét mã, rồi II.11-12 Kết quả tra cứu hồ sơ thủ tục hành chính'],
    ['.row.tc-0', null, function () { MB.tt.tabTC = 0; MB.di('II.11-02'); }, '«Theo số đăng ký»', 'II.11-02'],
    ['.row.tc-1', null, function () { MB.tt.tabTC = 1; MB.di('II.11-03'); }, '«Theo bên bảo đảm»', 'II.11-03'],
    ['.row.tc-2', null, function () { MB.tt.tabTC = 2; MB.di('II.11-04'); }, '«Theo số khung»', 'II.11-04'],
    ['.row.tc-tthc', null, 'II.11-11', '«Theo mã hồ sơ thủ tục hành chính»'],
    ['.cta-ma .btn', '?Cấp mã Một lần', 'II.11-09', '«Cấp mã Một lần»'],
    ['.cta-ma .btn', '?Cấp mã Thường xuyên', moCapTX, '«Cấp mã Thường xuyên»', 'II.11-08 (đã đăng nhập) hoặc II.01-01 Đăng nhập (chưa đăng nhập)'],
    ['.canh', '?', 'II.11-10', 'Thẻ «Yêu cầu cấp mã số đang chờ thanh toán»'],
    ['.sao-ma', '?', function () { MB.bao('Đã sao chép mã số sử dụng cơ sở dữ liệu.'); }, 'Biểu tượng sao chép mã số', 'sao chép vào bộ nhớ tạm']
  ];

  /* ---------- II.11-02, 03, 04 Tra cứu theo mã số sử dụng CSDL ---------- */
  function khoiBen(lct, so) {
    return truong('Loại chủ thể', lct, { bb: 1, ds: LCT, nguon: 'Danh mục Loại bên bảo đảm (Chủ thể)' }) +
      GT.map(function (g) {
        var hien = g[1].indexOf(lct) >= 0;
        return '<div class="lct-k" data-lct="' + escA(g[1].join('|')) + '"' + (hien ? '' : ' style="display:none"') + '>' +
          truong(g[0], hien ? (so || '') : '', { bb: 1, ph: g[2], so: /CMND|Mã số thuế/.test(g[0]) }) + '</div>';
      }).join('');
  }
  function apLct(scr, lct) {
    [].forEach.call(scr.querySelectorAll('.lct-k'), function (k) { k.style.display = k.dataset.lct.split('|').indexOf(lct) >= 0 ? '' : 'none'; });
    boLoi(scr);
  }
  function veForm(tt, loai) {
    /* Tiêu chí vừa tra cứu được giữ lại khi quay về từ màn kết quả (SRS MH06 chức năng «Đóng») */
    var f = tt.tcForm && tt.tcForm.loai === loai ? tt.tcForm : {};
    var tieuChi = loai === 0 ? themQuet(truong('Số đăng ký', f.so || '', { bb: 1, ph: 'Nhập số đăng ký', quet: 1 }), '1505156435')
      : loai === 1 ? khoiBen(f.lct || 'Công dân Việt Nam', f.so)
      : themQuet(truong('Số khung', f.so || '', { bb: 1, ph: 'Nhập chính xác số khung', quet: 1 }), 'RLHJF1840LY123456');
    return khung({ nav: nav({ tieuDe: 'Tra cứu thông tin', lui: 'Tra cứu' }), dau: seg(TAB_TC, loai),
      body: (tt.yeuCauMa && !tt.maTX ? canh({ ic: 'fa-triangle-exclamation', tieu: 'Yêu cầu cấp mã số đang chờ thanh toán', phu: 'Thanh toán phí để kích hoạt mã số sử dụng cơ sở dữ liệu thường xuyên.' }) : '') +
        muc('Xác thực quyền tra cứu', 'fa-key') + oMa(tt) + muc('Tiêu chí tra cứu theo ' + TAB_TC[loai].toLowerCase(), 'fa-magnifying-glass') + tieuChi +
        (tt.maTX ? '' : '<div class="r-p" style="margin-top:14px">Chưa có mã số? <span class="lk cap-ma">Cấp mã số sử dụng cơ sở dữ liệu</span></div>'),
      duoi: btn('Nhập lại', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass') });
  }
  function timHS(loai, gt) {
    var goc = [];
    HS.forEach(function (h) {
      var ok = false;
      if (loai === 0) ok = chuan(h.so) === chuan(gt.so);
      if (loai === 1) ok = h.ben.lct === gt.lct && (gt.lct === 'Tổ chức nước ngoài' ? chuan(h.ben.ten) === chuan(gt.so) : chuan(h.ben.so) === chuan(gt.so));
      if (loai === 2) ok = h.ts.some(function (t) { return t.xe && chuan(t.xe[2][1]) === chuan(gt.so); });
      if (ok && goc.indexOf(h.goc) < 0) goc.push(h.goc);
    });
    return HS.filter(function (h) { return goc.indexOf(h.goc) >= 0; }).map(function (h) { return h.so; });
  }
  function timKiem(loai) {
    var scr = MB.scr(), tt = MB.tt; boLoi(scr);
    if (!MB.kiem()) return;
    var ma = chuan(MB.giaTri('Mã số sử dụng CSDL')), gt = {}, tc;
    if (loai === 0) { gt.so = MB.giaTri('Số đăng ký'); tc = [['Số đăng ký', gt.so]]; }
    if (loai === 2) { gt.so = MB.giaTri('Số khung'); tc = [['Số khung', gt.so]]; }
    if (loai === 1) {
      gt.lct = MB.giaTri('Loại chủ thể');
      var g = GT.filter(function (x) { return x[1].indexOf(gt.lct) >= 0; })[0];
      gt.so = MB.giaTri(g[0]); tc = [['Loại chủ thể', gt.lct], [g[0], gt.so]];
      if (g[0] === GT[0][0] && !/^(\d{9}|\d{12})$/.test(gt.so)) { loiDuoi(scr, g[0], MSG.cccd); return; }
      if (g[0] === 'Mã số thuế' && !/^(\d{10}|\d{14})$/.test(gt.so)) { loiDuoi(scr, g[0], MSG.mst); return; }
    }
    var loi = kiemMa(ma, tt); if (loi) { loiDuoi(scr, 'Mã số sử dụng CSDL', loi); return; }
    if (/^1L-/.test(ma)) { tt.daDung1L = tt.daDung1L || {}; tt.daDung1L[ma] = 1; }
    if (!tt.maTX) tt.maDien = ma;
    tt.tcForm = { loai: loai, lct: gt.lct, so: gt.so };
    tt.kqTC = { loai: loai, tc: tc, ma: ma, luc: NGAY_TC, ds: timHS(loai, gt) };
    MB.di('II.11-05');
  }
  function nhapLai(scr) {
    boLoi(scr);
    [].forEach.call(scr.querySelectorAll('.body .ip:not(.chi-doc) input'), function (o) { o.value = ''; });
    var fl = flCua(scr, 'Loại chủ thể');
    if (fl) { var s = fl.querySelector('.ip > span'); s.className = ''; s.textContent = 'Công dân Việt Nam'; apLct(scr, 'Công dân Việt Nam'); }
    delete MB.tt.maDien; delete MB.tt.tcForm;
  }
  function doiTab(i) {
    var o = MB.$('.body .ip:not(.chi-doc) input');
    if (o && nhanCua(o.closest('.fl')) === 'Mã số sử dụng CSDL' && o.value.trim()) MB.tt.maDien = o.value.trim();
    MB.tt.tabTC = i; MB.DM.ngan.pop(); MB.di(MAN_TC[i], 0);
  }
  function bamForm(loai) {
    return [
      ['.bb .btn', 'Tìm kiếm', function () { timKiem(loai); }, '«Tìm kiếm»', 'II.11-05 Kết quả tra cứu, hoặc báo lỗi dưới ô'],
      ['.bb .btn', 'Nhập lại', function () { nhapLai(MB.scr()); }, '«Nhập lại»', 'làm trống tiêu chí, giữ mã số tự điền'],
      ['.lk.cap-ma', '?', function () {
        MB.hanhDong('Cấp mã số sử dụng cơ sở dữ liệu', [['Cấp mã Một lần', 'fa-ticket', function () { MB.di('II.11-09'); }], ['Cấp mã Thường xuyên', 'fa-calendar-check', moCapTX]]);
      }, '«Cấp mã số sử dụng cơ sở dữ liệu»', 'bảng chọn Cấp mã Một lần, Cấp mã Thường xuyên'],
      ['.canh', '?', 'II.11-10', 'Thẻ «Yêu cầu cấp mã số đang chờ thanh toán»']
    ];
  }
  function sauForm(scr) {
    var sg = scr.querySelector('.dau .seg');
    sg.addEventListener('mb-doi', function (e) { doiTab(e.detail); });
    scr.querySelector('.body').addEventListener('mb-doi', function (e) {
      var fl = e.target.closest && e.target.closest('.fl');
      if (fl && nhanCua(fl) === 'Loại chủ thể') apLct(scr, e.detail);
    });
  }

  /* ---------- II.11-05 Kết quả tra cứu, II.11-07 Chi tiết hồ sơ ---------- */
  function kqMacDinh(tt) { return tt.kqTC || { loai: 0, tc: [['Số đăng ký', '1505156473']], ma: 'TX-839210', luc: NGAY_TC, ds: ['1505156473', '1505156473-TBXL'] }; }
  function hsCua(so) { return HS.filter(function (h) { return h.so === so; })[0] || HS[0]; }
  function theKQ(h) {
    return '<div class="card vien v-' + mauTag(h.tt) + ' kq-tc" data-so="' + h.so + '"><div class="hs-l" style="font-weight:600">Đăng ký giao dịch bảo đảm / Hợp đồng - ' + h.so + '</div>' +
      '<div style="margin:6px 0 4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b style="font-size:13px;line-height:18px">' + h.th.toUpperCase() + '</b>' + tag(h.tt) + '</div>' +
      '<div class="hs-p">Loại hình giao dịch: ' + (h.lhd ? 'Hợp đồng' : 'Biện pháp bảo đảm') + '</div><div class="hs-p">' + (h.lhd ? 'Loại hợp đồng: ' + h.lhd : 'Loại biện pháp: Thế chấp') + '</div>' +
      '<div class="hs-p">Số hợp đồng: ' + h.hd[0] + '</div><div class="hs-p">Ngày có hiệu lực của hợp đồng: ' + h.hd[1] + '</div></div>';
  }
  function veKQ(tt) {
    var k = kqMacDinh(tt), ds = k.ds.map(hsCua);
    return khung({ nav: nav({ tieuDe: 'Kết quả tra cứu', lui: 'Tra cứu' }),
      body: nhom('Tra cứu thông tin', k.tc.map(function (c) { return kv(c[0], c[1]); }).concat([kv('Thời điểm tra cứu', k.luc)])) +
        (ds.length ? '<div class="r-p" style="margin:14px 2px 8px">Tổng số hồ sơ phù hợp: <b style="color:var(--label)">' + ds.length + '</b></div>' + ds.map(theKQ).join('')
          : '<div style="height:14px"></div><div class="note" style="background:#FEF3C7;color:#78350F"><i class="fa-solid fa-triangle-exclamation" style="color:#D97706"></i><span>' + MSG.khongDL + '</span></div>'),
      duoi: btn('Đóng', 'f') });
  }
  function veCT(tt) {
    var h = hsCua(tt.kqHS || '1505156435'), nh = nhanHs(h);
    var ts = h.ts.map(function (t, i) {
      return nhom(nh[2] + (h.ts.length > 1 ? ' ' + (i + 1) : ''), [kv('Loại tài sản', t.loai)].concat(t.mo ? [kv('Mô tả', t.mo)] : []).concat(t.dau ? [] : (t.xe || []).map(function (c) { return kv(c[0], c[1]); }))) +
        (t.dau ? nhom(t.dau, t.xe.map(function (c) { return kv(c[0], c[1]); })) : '');
    }).join('');
    return khung({ nav: nav({ tieuDe: 'Chi tiết hồ sơ', lui: 'Kết quả' }),
      body: theTT({ tt: h.tt, ma: h.so, phu: h.th + ' · ' + (h.lhd || 'Thế chấp'), ic: IC_TT[h.tt] }) +
        nhom('Thông tin chung', [kv('Loại hình giao dịch', h.lhd ? 'Hợp đồng' : 'Biện pháp bảo đảm'), h.lhd ? kv('Loại hợp đồng', h.lhd) : kv('Loại biện pháp', 'Thế chấp'), kv('Trường hợp đăng ký', '<b>' + h.th.toUpperCase() + '</b>'),
          kv('Trạng thái', tag(h.tt)), kv('Số hợp đồng', h.hd[0]), kv('Ngày có hiệu lực của hợp đồng', h.hd[1])]) +
        nhom('Thông tin đăng ký', [kv('Số đăng ký', h.so), kv('Thời điểm đăng ký', h.ngay), kv('Thời điểm có hiệu lực', h.hl || '—')]) +
        nhom(nh[0], [kv('Loại chủ thể', h.ben.lct), kv('Số giấy tờ chứng minh tư cách pháp lý', h.ben.so), kv('Tên', h.ben.ten), kv('Địa chỉ', h.ben.dc)]) +
        nhom(nh[1], [kv('Tên', FPT.ten), kv('Địa chỉ', FPT.dc)]) + ts });
  }

  /* ---------- Cấp mã, thanh toán ---------- */
  function veCapTX(tt) {
    return khung({ nav: nav({ tieuDe: 'Cấp mã thường xuyên', lui: 'Tra cứu' }),
      body: '<div class="tron"><i class="fa-solid fa-calendar-check"></i></div><div class="c-t" style="font-size:18px;line-height:24px">YÊU CẦU CẤP MÃ SỐ SỬ DỤNG CƠ SỞ DỮ LIỆU THƯỜNG XUYÊN</div>' +
        '<div class="c-p">Xác nhận biểu phí dịch vụ cấp mã số sử dụng cơ sở dữ liệu</div>' +
        nhom('Bảng xác nhận biểu phí', [kv('STT', '1'), kv('Loại yêu cầu cấp', 'Mã tra cứu cơ sở dữ liệu (Thường xuyên)'), kv('Mức phí', '<b>' + tien(PHI_TX) + '</b>')],
          'Thanh toán từ ngày 01/07 của năm hiện tại thu 50% mức phí (' + tien(PHI_TX_CAU_HINH) + ').') +
        '<div style="height:12px"></div><div class="note"><i class="fa-solid fa-circle-info"></i><span>* Lưu ý: Sau khi thanh toán thành công, mã số thường xuyên sẽ được kích hoạt liên kết với tài khoản. Đồng thời Biên lai thu phí điện tử và mã số sẽ được gửi vào email đăng ký của người dùng.</span></div>',
      duoi: btn('Quay lại', 't') + btn('Thanh toán', 'f', 'fa-credit-card') });
  }
  function veCap1L(tt) {
    return khung({ nav: nav({ tieuDe: 'Cấp mã một lần', lui: 'Tra cứu' }),
      body: '<div class="tron"><i class="fa-solid fa-ticket"></i></div><div class="c-t" style="font-size:18px;line-height:24px">YÊU CẦU CUNG CẤP MÃ TRA CỨU CƠ SỞ DỮ LIỆU (MỘT LẦN)</div>' +
        nhom('Bảng biểu phí cần nộp', [kv('Loại yêu cầu cấp', 'Mã tra cứu cơ sở dữ liệu'), kv('Mức phí', '<b>' + tien(PHI_1L) + '</b>')]) +
        '<div style="height:12px"></div><div class="note"><i class="fa-solid fa-circle-info"></i><span>* Lưu ý: Sau khi thanh toán thành công, mã số sẽ hiển thị trực tiếp trên màn hình để sử dụng ngay. Mã số sử dụng một lần chỉ áp dụng cho 1 lượt tra cứu thông tin.</span></div>',
      duoi: btn('Quay lại', 't') + btn('Thanh toán', 'f', 'fa-credit-card') });
  }
  function ttTX() {
    MB.tt.yeuCauMa = { rq: YC_TX.rq, ma: YC_TX.ma, ngay: YC_TX.ngay, luc: YC_TX.luc, phi: YC_TX.phi };
    MB.tt.capMa = { loai: 'TX', ma: YC_TX.ma };
    MB.tt.thanhToan = { loai: 'Cấp mã số sử dụng cơ sở dữ liệu thường xuyên', ma: YC_TX.rq, phi: PHI_TX, sau: 'II.11-06' };
    MB.di('TT-01');
  }
  function tt1L() {
    MB.tt.capMa = { loai: '1L', ma: MA_1L_MOI };
    MB.tt.thanhToan = { loai: 'Cấp mã số sử dụng cơ sở dữ liệu một lần', ma: 'RQ-20261222-0008', phi: PHI_1L, sau: 'II.11-06' };
    MB.di('TT-01');
  }
  function veThanhCong(c) {
    var tx = c.loai === 'TX';
    return khung({ nav: nav({ tieuDe: 'Kết quả thanh toán' }),
      body: '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t" style="color:var(--green)">Thanh toán lệ phí thành công</div>' +
        '<div class="c-p">' + (tx ? 'Yêu cầu cấp mã số sử dụng cơ sở dữ liệu thường xuyên đã được thanh toán và kích hoạt thành công. Dưới đây là mã số CSDL của bạn.'
          : 'Yêu cầu cấp mã số sử dụng cơ sở dữ liệu một lần đã được thanh toán thành công. Dưới đây là mã số tra cứu của bạn.') + '</div>' +
        '<div class="tien"><div class="r-p">Mã số sử dụng CSDL của bạn</div><div class="tien-s" style="letter-spacing:1px">' + c.ma + '</div>' +
        '<div class="r-p" style="margin-top:4px"><span class="lk sao-ma" style="color:#fff;font-weight:600"><i class="fa-regular fa-copy"></i> Sao chép mã số</span></div></div>' +
        (tx ? '<div class="note"><i class="fa-solid fa-envelope-circle-check"></i><span>Thông báo kích hoạt mã số kèm Biên lai thu phí điện tử đã nộp (đã ký số điện tử) đã được gửi đến địa chỉ email đăng ký của bạn.</span></div>'
          : '<div class="card" style="border-left:4px solid #D97706"><div style="display:flex;gap:8px;align-items:center;color:var(--orange);font-weight:700;font-size:15px"><i class="fa-solid fa-triangle-exclamation"></i>LƯU Ý QUAN TRỌNG</div>' +
            '<div class="hs-p" style="margin-top:4px;font-size:14px;line-height:19px;color:var(--label)">Hãy sao chép và ghi lại mã số này ngay lập tức. Để bảo mật thông tin, hệ thống KHÔNG gửi mã số này qua email. Mã số này chỉ có hiệu lực cho duy nhất 1 lần tra cứu thông tin thành công.</div></div>'),
      duoi: btn('Quay lại trang chủ', 't') + btn('Tra cứu ngay', 'f') });
  }
  function bamThanhCong(c) {
    return [
      ['.lk.sao-ma', null, function () { MB.bao('Đã sao chép mã số ' + c().ma + '.'); }, '«Sao chép mã số»', 'sao chép vào bộ nhớ tạm'],
      ['.bb .btn', 'Quay lại trang chủ', function () { MB.di(MB.tt.khach == 1 ? 'II.01-01' : 'II.03-01'); }, '«Quay lại trang chủ»', 'II.03-01 Trang chủ (chế độ khách: II.01-01)'],
      ['.bb .btn', 'Tra cứu ngay', function () {
        var m = c(); kichHoat(MB.tt, m); if (m.loai === '1L') MB.tt.maDien = m.ma;
        MB.di(MAN_TC[thTim(MB.tt)]);
      }, '«Tra cứu ngay»', 'II.11-02 (hoặc tab tra cứu chọn trước đó), mã số điền sẵn']
    ];
  }
  function veChoTT(tt) {
    var y = tt.yeuCauMa || YC_TX;
    return khung({ nav: nav({ tieuDe: 'Yêu cầu cấp mã số', lui: 'Tra cứu' }),
      body: '<div style="display:flex;gap:12px;background:linear-gradient(140deg,#FEF3C7,#FDE68A);color:#78350F;border-radius:14px;padding:12px 14px;margin:8px 0">' +
        '<i class="fa-solid fa-triangle-exclamation" style="font-size:20px;color:#D97706;margin-top:2px"></i><div><b style="display:block;font-size:15px;line-height:20px">Yêu cầu cấp mã số đang chờ thanh toán</b>' +
        '<span style="font-size:14px;line-height:19px">Tổ chức/cá nhân cần thanh toán phí cấp mã số sử dụng cơ sở dữ liệu trước khi kích hoạt!</span></div></div>' +
        nhom('Thông tin đối soát phí cần nộp', [kv('Mã yêu cầu', y.rq + '<br><span class="lk xem-yc">Xem</span>'), kv('Ngày tạo', y.ngay), kv('Tên khách hàng', 'Nguyễn Thị Lan'), kv('Mức phí', '<b>' + tien(y.phi) + '</b>'), kv('Trạng thái', tag('Chờ thanh toán'))]) +
        muc('Hướng dẫn thanh toán phí', 'fa-circle-info') +
        '<div class="card"><div class="c-t2">1. Thanh toán trực tuyến</div><div class="hs-p" style="margin-top:4px">Chọn «Thanh toán» để nộp phí qua Cổng thanh toán quốc gia (VNPAY / Foxpay). Sau khi thanh toán thành công, mã số sử dụng CSDL sẽ được kích hoạt tức thì.</div></div>' +
        '<div class="c-t2" style="margin:6px 2px 6px">2. Chuyển khoản ngân hàng (Internet Banking / Smart Banking)</div>' +
        nhom('', [kv('Tên tài khoản', 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước'), kv('Số tài khoản', '115618556886 <i class="fa-regular fa-copy sao-stk" style="color:var(--tint);padding:2px 4px"></i>'),
          kv('Ngân hàng', 'VietinBank - Chi nhánh Hà Nội'), kv('Nội dung chuyển', 'Nop phi cap ma CSDL ' + y.rq)]).replace('<div style="height:12px"></div>', '') +
        '<div class="card" style="margin-top:10px"><div class="c-t2">3. Nộp tiền mặt</div><div class="hs-p" style="margin-top:4px">Nộp trực tiếp tại Văn phòng Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.</div></div>',
      duoi: btn('Quay lại', 't') + btn('Thanh toán', 'f', 'fa-credit-card') });
  }
  function xemYC() {
    var y = MB.tt.yeuCauMa || YC_TX;
    MB.bang({ tieuDe: 'Yêu cầu cấp mã số', noiDung: nhom('', [kv('Mã yêu cầu', y.rq), kv('Loại đối tượng', 'Cá nhân'), kv('Loại mã số sử dụng CSDL', 'Sử dụng thường xuyên'),
      kv('Tên đăng nhập', 'lan.nguyen@example.com'), kv('Tên đối tượng đề nghị', 'Nguyễn Thị Lan'), kv('Số CCCD/MST', '001192031234'), kv('Email nhận thông tin', 'lan.nguyen@example.com'),
      kv('Ngày tạo', y.luc), kv('Ngày hết hạn', '31/12/2026'), kv('Phương thức thanh toán', 'Thanh toán trực tuyến'), kv('Mức phí cần thu', tien(y.phi)),
      kv('Mã CSDL dự kiến sinh', y.ma), kv('Trạng thái yêu cầu', tag('Chờ thanh toán'))]) });
  }

  /* ---------- Tra cứu hồ sơ thủ tục hành chính ---------- */
  function veTTHC(tt) {
    return khung({ nav: nav({ tieuDe: 'Tra cứu hồ sơ', lui: 'Tra cứu' }),
      body: muc('Khối tìm kiếm hồ sơ', 'fa-file-circle-check') +
        themQuet(truong('Mã hồ sơ TTHC', '', { bb: 1, ph: 'Nhập mã hồ sơ thủ tục hành chính', icon: 'fa-qrcode' }), 'DK-2026-00871') +
        '<div class="kq-tthc" style="display:none">' + trongKq(MSG.khongTTHC, 'fa-folder-open') + '</div>',
      duoi: btn('Tìm kiếm', 'f', 'fa-magnifying-glass') });
  }
  function timTTHC() {
    var scr = MB.scr(), k = scr.querySelector('.kq-tthc'); k.style.display = 'none';
    if (!MB.kiem()) return;
    var ma = chuan(MB.giaTri('Mã hồ sơ TTHC'));
    if (!TTHC[ma]) { k.style.display = ''; return; }
    MB.tt.tthc = ma; MB.di('II.11-12');
  }
  function veKQTTHC(tt) {
    var ma = TTHC[chuan(tt.tthc)] ? chuan(tt.tthc) : 'DK-2026-00871', h = TTHC[ma];
    return khung({ nav: nav({ tieuDe: 'Kết quả tra cứu', lui: 'Tra cứu' }),
      body: theTT({ tt: h.tt, ma: ma, phu: h.loai + ' · Kênh tiếp nhận: ' + h.kenh, ic: IC_TT[h.tt] }) +
        nhom('Thông tin hồ sơ', [kv('Mã hồ sơ TTHC', ma), kv('Loại thủ tục hành chính', h.loai), kv('Ngày tiếp nhận', h.ngay), kv('Ngày hẹn trả kết quả', h.hen),
          kv('Kênh tiếp nhận', h.kenh), kv('Trạng thái xử lý', tag(h.tt))]) +
        (h.y ? nhom('Ý kiến phản hồi / Lý do', [kv('Nội dung', h.y)]) : '') +
        (h.vb ? nhom('Văn bản kết quả', [dong({ ic: 'fa-file-pdf', mau: '#DC2626', chu: h.vb[0], phu: 'PDF đã ký số', cls: 'vb-kq' })])
          : nhom('Văn bản kết quả', [kv('Văn bản kết quả', '-')])),
      duoi: btn('Kết xuất Excel', 't') + btn('Kết xuất PDF', 'f') });
  }
  function maTTHC() { return TTHC[chuan(MB.tt.tthc)] ? chuan(MB.tt.tthc) : 'DK-2026-00871'; }

  var BAM_KQ_TTHC = [
    ['.row.vb-kq', '?', function () { var h = TTHC[maTTHC()]; MB.xemTep(h.vb[1], { tieuDe: h.vb[2], ky: true }); }, 'Dòng văn bản kết quả', 'xem PDF đã ký số'],
    ['.bb .btn', 'Kết xuất Excel', function () { MB.chiaSe('Ket_qua_tra_cuu_ho_so_TTHC_22122026.xlsx'); }, '«Kết xuất Excel»', 'lưu, in, chia sẻ tệp Excel'],
    ['.bb .btn', 'Kết xuất PDF', function () { MB.chiaSe('Ket_qua_tra_cuu_ho_so_TTHC_' + maTTHC() + '.pdf'); }, '«Kết xuất PDF»', 'lưu, in, chia sẻ tệp PDF']
  ];

  var UC_CSDL = 'UC351, UC352, UC353';
  MB.phan({
    ma: 'II.11', ten: 'Tra cứu thông tin',
    uc: [['UC305', 'Yêu cầu cấp mã số sử dụng CSDL thường xuyên (cho tổ chức/cá nhân)'],
      ['UC351', 'Tra cứu theo mã số sử dụng CSDL theo số đăng ký'],
      ['UC352', 'Tra cứu theo mã số sử dụng CSDL theo bên bảo đảm'],
      ['UC353', 'Tra cứu theo mã số sử dụng CSDL theo số khung'],
      ['UC354', 'Tra cứu theo mã hồ sơ thủ tục hành chính']],
    nguon: ['SRS Tra cứu hồ sơ theo mã số sử dụng CSDL (MH01 đến MH06)', 'SRS Tra cứu mã hồ sơ thủ tục hành chính (MH01)', 'Website khách hàng: tra_cuu_srs.html'],
    ghi: ['Tab «Tra cứu» gom 4 tab tra cứu của Website thành danh sách lối vào; 3 tiêu chí tra cứu theo mã số sử dụng CSDL chuyển qua lại bằng nút phân đoạn ở đầu màn.',
      'Mở từ màn Đăng nhập khi chưa đăng nhập (MB.tt.khach = 1): không có thanh tab, nút quay lại về II.01-01; «Cấp mã Thường xuyên» chuyển sang Đăng nhập theo SRS.',
      'Bổ sung cho mobile: quét mã QR trên văn bản chứng nhận để tra cứu hồ sơ thủ tục hành chính; quét số đăng ký, số khung bằng camera; sao chép mã số, số tài khoản.',
      'Mã số mẫu để thử: hợp lệ CQ-102938, TX-839210, 1L-002931 (mã một lần chỉ dùng được 01 lượt); bị khóa TX-204518; hết hạn TX-117342. Dữ liệu giả lập: mã bất kỳ đúng định dạng đều dùng được; mã kết thúc bằng 0000 hoặc sai định dạng báo không tồn tại.',
      'Phần Thanh toán (TT-01) cần chuyển về màn MB.tt.thanhToan.sau (II.11-06) khi giao dịch thành công; II.11-06 kích hoạt mã (MB.tt.maTX hoặc MB.tt.ma1L).',
      'Chờ khách hàng: nội dung mã QR in trên văn bản chứng nhận (đang coi là Mã hồ sơ thủ tục hành chính).',
      'Sau khi đăng nhập từ «Cấp mã Thường xuyên», ứng dụng tự chuyển tới màn đã hẹn (MB.tt.sauDangNhap) theo SRS MH02, MH03.',
      'Mức phí cấp mã (thường xuyên 300.000 VNĐ/năm theo cấu hình, một lần 10.000 VNĐ) lấy theo Cấu hình biểu phí.'],
    man: [
      { ma: 'II.11-01', ten: 'Tra cứu', uc: 'UC305, UC351, UC352, UC353, UC354', cha: 'II.01-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH01 khối I «Bạn chưa có mã số sử dụng cơ sở dữ liệu»; SRS Tra cứu mã hồ sơ thủ tục hành chính. Gốc tab «Tra cứu».',
          'Khối «Bạn chưa có mã số...» có 2 nút «Cấp mã Một lần» (II.11-09), «Cấp mã Thường xuyên» (II.11-08; chưa đăng nhập thì II.01-01); ẩn khi tài khoản đã liên kết mã thường xuyên «Hoạt động» (hiện thẻ mã số) hoặc có yêu cầu cấp mã «Chờ thanh toán» (hiện thẻ nhắc mở II.11-10).',
          'Khởi tạo: có yêu cầu cấp mã «Chờ thanh toán» thì tự chuyển sang II.11-10 một lần cho mỗi yêu cầu (SRS MH01 chức năng 1); lần sau hiện thẻ nhắc để người dùng vẫn dùng được tab.',
          'Bổ sung cho mobile: thẻ «Quét mã QR trên văn bản chứng nhận» mở camera, đọc mã hồ sơ rồi mở II.11-12.'],
        ve: veGoc, bam: BAM_GOC,
        sau: function (scr, tt) {
          if (tt.yeuCauMa && !tt.maTX && tt.daChuyenYC !== tt.yeuCauMa.rq) { tt.daChuyenYC = tt.yeuCauMa.rq; MB.sau(function () { MB.di('II.11-10'); }, 350); }
        } },

      { ma: 'II.11-02', ten: 'Tra cứu theo số đăng ký', uc: 'UC351', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH01 khối II, III. Tab trên Website chuyển thành nút phân đoạn; đổi tiêu chí thì thay màn, giữ mã số đã nhập.',
          'Trường: Mã số sử dụng CSDL (bắt buộc; đã liên kết mã thường xuyên thì tự điền, chỉ đọc), Số đăng ký (bắt buộc; quét bằng camera là bổ sung cho mobile).',
          '«Tìm kiếm»: TH1 bỏ trống [MSG-ERR-VAL-001] dưới ô; TH3 mã không tồn tại [MSG-ERR-CSDL-001]; TH4 mã chờ thanh toán [MSG-ERR-CSDL-002]; TH5 mã bị khóa, hết lượt [MSG-ERR-CSDL-003]; TH6 mã hết hạn [MSG-ERR-CSDL-004]; lỗi mã hiện dưới ô mã số. TH7, TH8 mở II.11-05; mã một lần chuyển «Đã sử dụng».',
          '«Nhập lại»: làm trống tiêu chí, giữ mã số tự điền từ tài khoản.'],
        ve: function (tt) { return veForm(tt, 0); }, bam: bamForm(0), sau: sauForm },

      { ma: 'II.11-03', ten: 'Tra cứu theo bên bảo đảm', uc: 'UC352', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH01 khối IV.',
          'Loại chủ thể (bắt buộc, mặc định «Công dân Việt Nam», Danh mục Loại bên bảo đảm (Chủ thể) [DM_06]); mỗi loại chủ thể một tiêu chí: Số CMND/Căn cước công dân/Chứng minh quân đội; Mã số thuế (Tổ chức có đăng ký kinh doanh trong nước, Tổ chức khác); Số Hộ chiếu; Số Thẻ thường trú; Tên tổ chức (Tổ chức nước ngoài, so không phân biệt hoa thường, bỏ khoảng trắng thừa).',
          'TH2 dữ liệu không hợp lệ: số CMND/Căn cước công dân không gồm 9 hoặc 12 chữ số báo [MSG-ERR-VAL-015]; mã số thuế không đúng 10 hoặc 14 chữ số báo [MSG-ERR-VAL-005], hiện dưới ô.',
          'Dữ liệu mẫu: CCCD 001192031234 (Nguyễn Thị Lan), mã số thuế 0109284756 (Công ty TNHH Thương mại Minh Phát), mã số thuế 5701234567 (Công ty Cổ phần Thủy sản Hạ Long, 02 chuỗi hồ sơ, đủ loại tài sản và hồ sơ loại Hợp đồng).'],
        ve: function (tt) { return veForm(tt, 1); }, bam: bamForm(1), sau: sauForm },

      { ma: 'II.11-04', ten: 'Tra cứu theo số khung', uc: 'UC353', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH01 khối V. Số khung bắt buộc, nhập chính xác.',
          'Bổ sung cho mobile: quét số khung bằng camera. Dữ liệu mẫu: RLHJF1840LY123456, MNCLSFE40NW210384.'],
        ve: function (tt) { return veForm(tt, 2); }, bam: bamForm(2), sau: sauForm },

      { ma: 'II.11-05', ten: 'Kết quả tra cứu', uc: UC_CSDL, cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH06. Khối «Tra cứu thông tin» nhắc lại tiêu chí và Thời điểm tra cứu (dd/mm/yyyy HH:mm).',
          'Có kết quả: «Tổng số hồ sơ phù hợp: [n]», mỗi hồ sơ một thẻ theo cây hồ sơ (đăng ký lần đầu trước, rồi thay đổi, thông báo): tiêu đề «Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]», trường hợp đăng ký in hoa đậm, trạng thái, loại hình, loại biện pháp, số hợp đồng, ngày có hiệu lực của hợp đồng. Chuỗi đã xóa đăng ký hoàn thành không hiển thị.',
          'Không có dữ liệu (TH7): cảnh báo [MSG-WRN-CCTT-001] ngay trong khu vực kết quả, không dùng thông báo nổi.',
          'Khác Website: phần chi tiết từng hồ sơ (các bên, tài sản) tách sang II.11-07 khi chạm thẻ. «Đóng» quay lại tiêu chí vừa nhập.'],
        ve: veKQ,
        bam: [['.card.vien', '?', function (el) { MB.tt.kqHS = el.dataset.so; MB.di('II.11-07'); }, 'Thẻ hồ sơ', 'II.11-07 Chi tiết hồ sơ'],
          ['.bb .btn', 'Đóng', 'lui', '«Đóng»']] },

      { ma: 'II.11-06', ten: 'Thanh toán lệ phí thành công', uc: 'UC305', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH05 (trường hợp mã thường xuyên). Mở sau khi Cổng thanh toán trả kết quả thành công; đọc MB.tt.capMa, mặc định mã thường xuyên TX-839210.',
          'Mã thường xuyên: thông báo kích hoạt, mã số TX-XXXXXX, thông báo đã gửi email kèm Biên lai thu phí điện tử đã ký số. Mã một lần: xem II.11-13.',
          '«Quay lại trang chủ»: II.03-01 (chế độ khách về II.01-01). «Tra cứu ngay»: mở tab tra cứu chọn trước đó (mặc định Số đăng ký), điền sẵn mã số; mã một lần vẫn sửa được.',
          'Bổ sung cho mobile: liên kết «Sao chép mã số».'],
        ve: function (tt) { return veThanhCong(tt.capMa || { loai: 'TX', ma: YC_TX.ma }); },
        bam: bamThanhCong(function () { return MB.tt.capMa || { loai: 'TX', ma: YC_TX.ma }; }),
        sau: function (scr, tt) { if (tt.capMa) kichHoat(tt, tt.capMa); } },

      { ma: 'II.11-07', ten: 'Chi tiết hồ sơ trong kết quả tra cứu', uc: UC_CSDL, cha: 'II.11-05',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH06 mục «Cấu trúc chi tiết danh sách hồ sơ đăng ký giao dịch bảo đảm / hợp đồng». Đọc MB.tt.kqHS (số đăng ký); dùng chung cho phần II.10 khi xem hồ sơ trong kết quả cung cấp thông tin, bản sao.',
          'Tên khối các bên và tài sản đổi theo loại biện pháp, loại hợp đồng (SRS: «Tiêu đề động»). Khối: Thông tin chung (loại hình, loại biện pháp hoặc loại hợp đồng, trường hợp đăng ký in hoa đậm, trạng thái, số hợp đồng, ngày có hiệu lực của hợp đồng); Thông tin đăng ký; Bên bảo đảm (loại chủ thể, số giấy tờ, tên, địa chỉ); Bên nhận bảo đảm; Tài sản bảo đảm (loại tài sản, mô tả, các bảng Số khung, Phương tiện, Quyền tài sản, Hàng hóa, Thời điểm đăng ký chứng khoán chuyển thành dòng). Xem đủ loại tài sản: tra cứu Số đăng ký 1505156481; hồ sơ loại Hợp đồng: 1505156482.'],
        ve: veCT, bam: [] },

      { ma: 'II.11-08', ten: 'Yêu cầu cấp mã số sử dụng cơ sở dữ liệu thường xuyên', uc: 'UC305', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH02. Chỉ dành cho tài khoản đã đăng nhập.',
          'Bảng xác nhận biểu phí: STT, Loại yêu cầu cấp «Mã tra cứu cơ sở dữ liệu (Thường xuyên)», Mức phí theo cấu hình: thanh toán trước 01/07 thu 100%, từ 01/07 thu 50% (ngày hiện tại 22/12/2026 nên thu 50%).',
          '«Thanh toán»: tạo yêu cầu RQ-YYYYMMDD-XXXX, mã TX-XXXXXX ở trạng thái «Chờ thanh toán», ngày hết hạn 31/12; đặt MB.tt.thanhToan (sau: II.11-06) rồi sang TT-01. «Quay lại»: về màn trước.'],
        ve: veCapTX,
        bam: [['.bb .btn', 'Quay lại', 'lui', '«Quay lại»'], ['.bb .btn', 'Thanh toán', ttTX, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến']] },

      { ma: 'II.11-09', ten: 'Yêu cầu cung cấp mã tra cứu cơ sở dữ liệu một lần', uc: UC_CSDL, cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH04. Khách chưa đăng nhập cũng được cấp mã một lần (loại đối tượng mặc định «Cá nhân»).',
          'Bảng biểu phí cần nộp: Loại yêu cầu cấp «Mã tra cứu cơ sở dữ liệu», Mức phí theo cấu hình (mẫu 10.000 VNĐ), ghi chú chân trang theo SRS.',
          '«Thanh toán»: tạo yêu cầu, đặt MB.tt.thanhToan (sau: II.11-06) rồi sang TT-01; sau khi thanh toán, mã 1L-XXXXXX hiển thị trên màn (II.11-13), không gửi email.'],
        ve: veCap1L,
        bam: [['.bb .btn', 'Quay lại', 'lui', '«Quay lại»'], ['.bb .btn', 'Thanh toán', tt1L, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến']] },

      { ma: 'II.11-10', ten: 'Yêu cầu cấp mã số đang chờ thanh toán', uc: 'UC305', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu hồ sơ theo mã số sử dụng CSDL, MH03. Băng cảnh báo vàng, khối Thông tin đối soát phí cần nộp (Mã yêu cầu, Ngày tạo, Tên khách hàng, Mức phí, Trạng thái «Chờ thanh toán»).',
          '«Xem»: bảng chi tiết yêu cầu cấp mã. Hướng dẫn thanh toán 3 hình thức theo cấu hình quản trị: trực tuyến, chuyển khoản VietinBank (số tài khoản 115618556886, nội dung «Nop phi cap ma CSDL [Mã yêu cầu]»), nộp tiền mặt.',
          '«Thanh toán»: chuyển sang TT-01 với Mã yêu cầu và mức phí; thành công thì về II.11-06. Bổ sung cho mobile: sao chép số tài khoản.'],
        ve: veChoTT,
        bam: [['.lk.xem-yc', null, xemYC, '«Xem»', 'bảng chi tiết yêu cầu cấp mã'],
          ['.sao-stk', null, function () { MB.bao('Đã sao chép số tài khoản 115618556886.'); }, 'Biểu tượng sao chép số tài khoản', 'sao chép vào bộ nhớ tạm'],
          ['.bb .btn', 'Quay lại', function () { MB.di('II.11-01'); }, '«Quay lại»', 'II.11-01 Tra cứu'],
          ['.bb .btn', 'Thanh toán', function () {
            var y = MB.tt.yeuCauMa || YC_TX;
            MB.tt.capMa = { loai: 'TX', ma: y.ma };
            MB.tt.thanhToan = { loai: 'Cấp mã số sử dụng cơ sở dữ liệu thường xuyên', ma: y.rq, phi: y.phi, sau: 'II.11-06' };
            MB.di('TT-01');
          }, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến']] },

      { ma: 'II.11-11', ten: 'Tra cứu theo mã hồ sơ thủ tục hành chính', uc: 'UC354', cha: 'II.11-01',
        ghi: ['Căn cứ: SRS Tra cứu mã hồ sơ thủ tục hành chính, MH01 khối I. Không cần đăng nhập.',
          '«Tìm kiếm»: bỏ khoảng trắng đầu, cuối; so mã không phân biệt hoa thường. TH1 bỏ trống [MSG-ERR-VAL-001] dưới ô; TH2 không tìm thấy hoặc chưa tiếp nhận: [MSG-INF-SYS-001] ngay dưới ô nhập; hợp lệ mở II.11-12.',
          'Bổ sung cho mobile: quét mã QR trên văn bản chứng nhận ở cuối ô. Mã mẫu: DK-2026-00871, DK-2026-00892, DK-2026-00888, DK-2026-00865, DK-2026-00534, CCTT-20261209-000152, BS-20261218-000412.'],
        ve: veTTHC,
        bam: [['.bb .btn', 'Tìm kiếm', timTTHC, '«Tìm kiếm»', 'II.11-12 Kết quả, hoặc báo không tìm thấy']] },

      { ma: 'II.11-12', ten: 'Kết quả tra cứu hồ sơ thủ tục hành chính', uc: 'UC354', cha: 'II.11-11',
        ghi: ['Căn cứ: SRS Tra cứu mã hồ sơ thủ tục hành chính, MH01 khối II. Bảng 01 dòng của Website chuyển thành thẻ trạng thái và nhóm dòng.',
          'Trường: Mã hồ sơ TTHC, Loại thủ tục hành chính, Ngày tiếp nhận (DD/MM/YYYY HH:mm:ss), Ngày hẹn trả kết quả, Kênh tiếp nhận (Trực tuyến, Dịch vụ công, Trực tiếp), Trạng thái xử lý (Chờ thanh toán, Đang xử lý, Hoàn thành, Bị từ chối, Đã hủy), Ý kiến phản hồi / Lý do, Văn bản kết quả.',
          'Văn bản kết quả: Hoàn thành có Giấy chứng nhận đăng ký, Văn bản cung cấp thông tin hoặc Bản sao (PDF đã ký số); Bị từ chối có Thông báo từ chối giải quyết; trạng thái khác hiển thị «-».',
          '«Kết xuất Excel» (Ket_qua_tra_cuu_ho_so_TTHC_DDMMYYYY.xlsx), «Kết xuất PDF»: mở bảng lưu, in, chia sẻ của điện thoại.'],
        ve: veKQTTHC, bam: BAM_KQ_TTHC },

      { ma: 'II.11-13', ten: 'Thanh toán lệ phí thành công, mã một lần', uc: UC_CSDL, cha: 'II.11-01',
        ghi: ['Trạng thái minh họa của II.11-06 với mã một lần (SRS MH05): hiện mã 1L-XXXXXX, khối «LƯU Ý QUAN TRỌNG» màu cam; không gửi mã qua email.',
          '«Tra cứu ngay» điền sẵn mã một lần vào ô Mã số sử dụng CSDL, vẫn cho sửa.'],
        ve: function () { return veThanhCong({ loai: '1L', ma: MA_1L_MOI }); },
        bam: bamThanhCong(function () { return { loai: '1L', ma: MA_1L_MOI }; }) },

      { ma: 'II.11-14', ten: 'Tra cứu khi chưa đăng nhập', uc: 'UC351, UC352, UC353, UC354', cha: 'II.01-01',
        ghi: ['Trạng thái minh họa của II.11-01 khi mở từ liên kết «Tra cứu thông tin» của màn Đăng nhập (MB.tt.khach = 1): không có thanh tab, nút quay lại về Đăng nhập.',
          '«Cấp mã Thường xuyên» chuyển sang Đăng nhập (SRS MH01 chức năng 3, trường hợp chưa đăng nhập); «Cấp mã Một lần» và mọi tra cứu vẫn dùng được.'],
        ve: function (tt) { return veGoc({ khach: 1 }); }, bam: BAM_GOC },

      { ma: 'II.11-15', ten: 'Tra cứu khi đã có mã số thường xuyên', uc: 'UC351', cha: 'II.11-01',
        ghi: ['Trạng thái minh họa của II.11-02 khi tài khoản đã liên kết mã thường xuyên «Hoạt động»: ô Mã số sử dụng CSDL tự điền TX-839210 và chỉ đọc; khối «Bạn chưa có mã số...» bị ẩn.'],
        ve: function () { return veForm({ maTX: YC_TX.ma }, 0); }, bam: bamForm(0), sau: sauForm },

      { ma: 'II.11-16', ten: 'Quét mã QR trên văn bản chứng nhận', them: true, cha: 'II.11-01',
        ghi: ['Bổ sung cho mobile: camera quét mã QR in trên văn bản chứng nhận, đọc được mã hồ sơ thì mở II.11-12 Kết quả tra cứu hồ sơ thủ tục hành chính. Trong bấm thử, máy tự đọc sau khoảng 1,6 giây.',
          'Chờ khách hàng: nội dung mã QR (mã hồ sơ thủ tục hành chính hay số đăng ký) và việc in mã QR trên văn bản chứng nhận.'],
        ve: function (tt) {
          return phuLen(veGoc(tt), '<div class="lop"><div class="quet"><div class="q-dau"><span class="q-huy">Hủy</span><span>Quét mã QR</span><i class="fa-solid fa-bolt"></i></div><div class="q-khung"><div class="q-tia"></div></div>' +
            '<div class="q-ghi">Đưa mã QR trên văn bản chứng nhận vào giữa khung, máy tự đọc</div></div></div>');
        },
        bam: [['.q-huy', null, function () { MB.di('II.11-01'); }, '«Hủy»', 'II.11-01 Tra cứu'],
          ['.q-khung', null, function () { MB.tt.tthc = 'DK-2026-00871'; MB.di('II.11-12'); }, 'Khung quét', 'II.11-12 Kết quả tra cứu hồ sơ thủ tục hành chính']].concat(BAM_GOC) }
    ]
  });
})();
