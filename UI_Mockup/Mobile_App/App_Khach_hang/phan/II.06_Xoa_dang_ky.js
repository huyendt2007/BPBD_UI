/* Phần II.06 Xóa đăng ký biện pháp bảo đảm - Ứng dụng Khách hàng.
   Căn cứ: SRS Xóa đăng ký BPBĐ (Xoa_dang_ky_BPBD.md, UC026: MH01 Tra cứu hồ sơ gốc, MH02 Nhập thông tin xóa đăng ký, MH03 Xem trước);
   SRS Quản lý yêu cầu đã đăng ký - Phiếu đăng ký (Thao tác khác: kế thừa Số đăng ký, Số PIN; Cập nhật hồ sơ Lưu nháp).
   Form nhập đi tuần tự theo phần: mỗi màn một phần, thanh bước ở đầu, «Quay lại», «Tiếp tục» ở đáy, phần cuối là Xem trước rồi gửi. */
(function () {
  var UC8 = 'UC314, UC318, UC322, UC326, UC330, UC334, UC338, UC342';
  var PHI = 20000;

  /* ---------- Danh mục, danh sách giá trị theo SRS ---------- */
  var KTS = ['xe', 'thuy', 'quyen', 'cay', 'hang', 'ck', 'dsk'];
  var TS7 = ['Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)',
    'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt',
    'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản',
    'Cây hằng năm, công trình tạm',
    'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ',
    'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung',
    'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)'];
  var TEN_NGAN = { xe: 'Phương tiện có số khung', thuy: 'Tàu cá, phương tiện thủy, đường sắt', quyen: 'Quyền tài sản', cay: 'Cây hằng năm, công trình tạm', hang: 'Hàng hóa luân chuyển, kho hàng', ck: 'Chứng khoán', dsk: 'Các động sản khác' };
  var DM06 = ['Công dân Việt Nam', 'Tổ chức có đăng ký kinh doanh trong nước'];
  var DM08 = ['Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', 'Trung tâm đăng ký, giao dịch tài sản tại TP Đà Nẵng', 'Trung tâm đăng ký, giao dịch tài sản tại TP HCM'];
  var DM12 = ['Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân', 'Bên bảo đảm là doanh nghiệp có ít hơn 10 nhân viên', 'Bên bảo đảm là doanh nghiệp có từ 10 đến 299 nhân viên', 'Bên bảo đảm là doanh nghiệp có từ 300 nhân viên hoặc nhiều hơn'];
  /* Người yêu cầu đăng ký: các giá trị SRS Xóa đăng ký áp dụng cho màn này */
  var NGUOI_YC = ['Bên bảo đảm', 'Bên nhận bảo đảm', 'Bên bảo đảm mới', 'Bên nhận bảo đảm mới', 'Quản tài viên, doanh nghiệp quản lý, thanh lý tài sản',
    'Bên kế thừa bên bảo đảm, bên nhận bảo đảm', 'Cơ quan thi hành án dân sự, Chấp hành viên', 'Cơ quan khác có thẩm quyền, người khác có thẩm quyền'];
  /* Người yêu cầu phải đính kèm tài liệu chứng minh: mọi giá trị trừ Bên bảo đảm, Bên nhận bảo đảm */
  function canTepCM(v) { return NGUOI_YC.indexOf(v) >= 2; }
  /* Căn cứ xóa đăng ký áp dụng cho khách hàng (danh mục Căn cứ xóa đăng ký) */
  var CAN_CU = ['Theo thỏa thuận giữa bên bảo đảm và bên nhận bảo đảm', 'Toàn bộ nghĩa vụ được bảo đảm bị chấm dứt',
    'Toàn bộ/một phần nội dung hợp đồng bảo đảm có biện pháp bảo đảm bị hủy bỏ', 'Biện pháp bảo đảm được thay thế bằng biện pháp bảo đảm khác', 'Tài sản bảo đảm không còn',
    'Tài sản bảo đảm đã được xử lý xong bởi bên nhận bảo đảm/cơ quan thi hành án dân sự',
    'Tài sản bảo đảm là Cây hằng năm, công trình tạm trên đất thuê trả tiền hàng năm mà Nhà nước thu hồi đất',
    'Cây hằng năm được thu hoạch, công trình tạm bị phá dỡ', 'Bên nhận bảo đảm là pháp nhân bị giải thể'];
  var BEN = {
    'Thế chấp': ['Bên thế chấp', 'Bên nhận thế chấp'], 'Cầm cố': ['Bên cầm cố', 'Bên nhận cầm cố'],
    'Hợp đồng cho thuê tài chính': ['Bên thuê tài chính', 'Bên cho thuê tài chính', 'Tài sản cho thuê tài chính']
  };

  /* ---------- Thông báo theo SRS (mã ghi ở thuyết minh, không hiện trên màn) ---------- */
  var MSG = {
    k001: 'Số đăng ký lần đầu hoặc Số PIN không chính xác. Vui lòng kiểm tra lại.',
    k002: 'Hồ sơ gốc chưa ở trạng thái Hoàn thành. Không thể thực hiện thao tác.',
    k003: 'Hồ sơ gốc đang bị tạm dừng/ngăn chặn giao dịch. Không thể thực hiện thao tác.',
    k004: 'Tồn tại hồ sơ liên quan chưa được phê duyệt hoàn thành. Vui lòng kiểm tra lại.',
    k018: 'Hồ sơ đã được xóa đăng ký. Không thể thực hiện thao tác.',
    k019: 'Hồ sơ đã bị hủy đăng ký toàn phần. Không thể thực hiện thao tác.',
    k020: 'Số đăng ký đã nhập là số đăng ký của Thông báo xử lý tài sản bảo đảm. Vui lòng thực hiện Xóa đăng ký thông báo xử lý tài sản bảo đảm.',
    csdl: 'Lỗi kết nối cơ sở dữ liệu. Vui lòng thử lại sau.'
  };
  var TONG_LOI = 'Vui lòng sửa các lỗi sau trước khi tiếp tục:';
  /* Số đăng ký dùng để thử các trường hợp lỗi khi tra cứu (thống nhất với II.05, II.09, II.10) */
  var LOI_SO = { '1505156440': 'k002', '1505156437': 'k003', '1505156439': 'k004', '1505156436': 'k004', '1505156442': 'k018', '1505156443': 'k019', '1505156438-TBXL': 'k020', '1505159999': 'csdl' };

  /* ---------- Dữ liệu mẫu (thống nhất với II.03, II.05, II.09, II.10) ---------- */
  function cd(ten, so, ct, px, tinh) { return { lct: DM06[0], ten: ten, so: so, ct: ct, px: px, tinh: tinh }; }
  function tc(ten, mst, ct, px, tinh) { return { lct: DM06[1], ten: ten, so: mst, ct: ct, px: px, tinh: tinh }; }
  function nb(ten, ct, px, tinh) { return { ten: ten, ct: ct, px: px, tinh: tinh }; }
  var LAN = cd('NGUYỄN THỊ LAN', '001192031234', 'Số 12 phố Tràng Thi', 'Phường Cửa Nam', 'Thành phố Hà Nội');
  var PHUC = cd('LÊ VĂN PHÚC', '001089015673', 'Số 45 đường Nguyễn Trãi', 'Phường Thanh Xuân', 'Thành phố Hà Nội');
  var HUNG = cd('PHẠM VĂN HÙNG', '001078006218', 'Thôn Thượng Thụy', 'Xã Đan Phượng', 'Thành phố Hà Nội');
  var HAILONG = tc('CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG', '0105987421', 'Số 18 phố Lò Đúc', 'Phường Hai Bà Trưng', 'Thành phố Hà Nội');
  var MINHPHAT = tc('CÔNG TY TNHH THƯƠNG MẠI MINH PHÁT', '0109284756', 'Số 88 đường Láng', 'Phường Đống Đa', 'Thành phố Hà Nội');
  var BACHDANG = tc('CÔNG TY TNHH THỦY SẢN BẠCH ĐẰNG', '5701234567', 'Số 26 đường Bến Đoan', 'Phường Hồng Gai', 'Tỉnh Quảng Ninh');
  var ANPHU = tc('CÔNG TY TNHH NHỰA AN PHÚ', '0107654321', 'Lô B3, Khu công nghiệp Quang Minh', 'Xã Quang Minh', 'Thành phố Hà Nội');
  var HUNGPHAT = tc('CÔNG TY CỔ PHẦN THÉP HƯNG PHÁT', '0900123456', 'Lô C2, Khu công nghiệp Phố Nối A', 'Xã Như Quỳnh', 'Tỉnh Hưng Yên');
  var DONGANH = tc('CÔNG TY TNHH XÂY DỰNG ĐÔNG ANH', '0106789012', 'Số 15 đường Cao Lỗ', 'Xã Đông Anh', 'Thành phố Hà Nội');
  var FPT = nb('NGÂN HÀNG TMCP FPT - CHI NHÁNH HÀ NỘI', 'Số 10 phố Phạm Văn Bạch', 'Phường Cầu Giấy', 'Thành phố Hà Nội');
  var BIDV = nb('NGÂN HÀNG TMCP ĐẦU TƯ VÀ PHÁT TRIỂN VIỆT NAM - CHI NHÁNH HOÀN KIẾM', 'Số 35 Hàng Vôi', 'Phường Hoàn Kiếm', 'Thành phố Hà Nội');
  var FPT_TC = nb('CÔNG TY TNHH MỘT THÀNH VIÊN CHO THUÊ TÀI CHÍNH NGÂN HÀNG TMCP FPT', 'Tầng 8, số 10 phố Phạm Văn Bạch', 'Phường Cầu Giấy', 'Thành phố Hà Nội');
  function xe(ten, nh, mau, sk, sm, bs, bd) { return { ten: ten, nh: nh + ', màu ' + mau.toLowerCase(), sk: sk, sm: sm, bs: bs, bd: bd || '' }; }
  function g(o) { o.hinh = o.hinh || 'Biện pháp bảo đảm'; o.loai = o.loai || 'Thế chấp'; o.coQuan = DM08[0]; o.quyMo = o.quyMo || DM12[1]; o.bnbd = o.bnbd || [FPT]; return o; }
  var GOC = [
    g({ k: 'xe', ma: 'DK-2026-00871', soDK: '1505156435', pin: '4821', soHD: 'HĐTC-2026-0815/FPT-HN', ngayHD: '10/12/2026', giaTri: '650000000', quyMo: DM12[0], tgDK: '11/12/2026 08:15:22', tgHL: '11/12/2026 16:40:10',
      bbd: [LAN], ts: { xe: [xe('Ô tô', 'Toyota Vios', 'Trắng', 'RLHJF1840LY123456', '2NRX428713', '30K-482.16')] } }),
    g({ k: 'xe', ma: 'DK-2026-00215', soDK: '1505156438', pin: '5638', soHD: 'HĐTC-0218/2026/BIDV-HK', ngayHD: '28/02/2026', giaTri: '2500000000', quyMo: DM12[2], tgDK: '03/03/2026 14:20:11', tgHL: '03/03/2026 15:05:40',
      bbd: [HAILONG], bnbd: [BIDV], coTB: 1, ts: { xe: [xe('Ô tô', 'Isuzu QKR 230', 'Trắng', 'RLJQKR77FN0004512', '', '29H-215.46', 'Đang xử lý tài sản'),
        xe('Ô tô', 'Hino XZU720', 'Xanh', 'RLHXZU72GM0011873', '', '29H-318.07', 'Đang xử lý tài sản'), xe('Ô tô', 'Ford Ranger XLS', 'Đen', 'MNCBXXMAWBNY12345', '', '30K-662.19')] } }),
    g({ k: 'thuy', ma: 'DK-2026-00534', soDK: '1505156444', pin: '5644', soHD: 'HĐTC-2026-0498/FPT-HN', ngayHD: '14/10/2026', giaTri: '7500000000', quyMo: DM12[2], tgDK: '15/10/2026 09:05:37', tgHL: '15/10/2026 15:20:16',
      bbd: [BACHDANG], ts: { thuy: [{ ten: 'Tàu cá vỏ thép, hiệu Yanmar 6AYM', chu: 'CÔNG TY TNHH THỦY SẢN BẠCH ĐẰNG', sdk: 'QN-90125-TS, Chi cục Thủy sản tỉnh Quảng Ninh', cap: 'Cấp III' }] } }),
    g({ k: 'quyen', ma: 'DK-2026-00498', soDK: '1505156445', pin: '5645', soHD: 'HĐTC-2026-0455/FPT-HN', ngayHD: '25/09/2026', giaTri: '3000000000', tgDK: '26/09/2026 14:02:51', tgHL: '26/09/2026 16:48:30',
      bbd: [MINHPHAT], ts: { quyen: { ten: 'Quyền đòi nợ phát sinh từ Hợp đồng mua bán hàng hóa số 125/2026/HĐMB', cc: 'Phát sinh từ hợp đồng: Hợp đồng mua bán hàng hóa số 125/2026/HĐMB, có hiệu lực từ 02/10/2026' } } }),
    g({ k: 'dsk', ma: 'DK-2026-00577', soDK: '1505156446', pin: '5646', soHD: 'HĐTC-2026-0521/FPT-HN', ngayHD: '22/10/2026', giaTri: '2600000000', tgDK: '23/10/2026 08:47:19', tgHL: '23/10/2026 14:10:55',
      bbd: [ANPHU], ts: { dsk: { mo: '03 máy ép nhựa tự động hiệu Haitian MA2500, năm sản xuất 2024, đặt tại nhà xưởng Lô B3, Khu công nghiệp Quang Minh, Thành phố Hà Nội.' } } }),
    g({ k: 'cay', ma: 'DK-2026-00601', soDK: '1505156448', pin: '5648', soHD: 'HĐTC-2026-0588/FPT-HN', ngayHD: '30/10/2026', giaTri: '350000000', quyMo: DM12[0], tgDK: '31/10/2026 09:40:12', tgHL: '31/10/2026 15:05:27',
      bbd: [HUNG], ts: { cay: { mo: 'Cây lúa vụ đông xuân năm 2026 - 2027 trên diện tích 3 ha tại xứ đồng Bãi Giữa, Xã Đan Phượng, Thành phố Hà Nội.' } } }),
    g({ k: 'hang', ma: 'DK-2026-00655', soDK: '1505156449', pin: '5649', soHD: 'HĐTC-2026-0630/FPT-HN', ngayHD: '12/11/2026', giaTri: '12000000000', quyMo: DM12[3], tgDK: '13/11/2026 10:22:46', tgHL: '13/11/2026 16:01:09',
      bbd: [HUNGPHAT], ts: { hang: { lc: 1, kho: 1, ten: 'Thép cuộn cán nóng các loại, tổng giá trị tối thiểu 12.000.000.000 đồng', dc: 'Kho số 3, Lô C2, Khu công nghiệp Phố Nối A, Xã Như Quỳnh, Tỉnh Hưng Yên' } } }),
    g({ k: 'ck', ma: 'DK-2026-00683', soDK: '1505156450', pin: '5650', loai: 'Cầm cố', soHD: 'HĐCC-2026-0671/FPT-HN', ngayHD: '20/11/2026', giaTri: '2500000000', quyMo: DM12[0], tgDK: '21/11/2026 09:18:33', tgHL: '21/11/2026 14:36:52',
      bbd: [PHUC], ts: { ck: { mo: '250.000 cổ phần phổ thông của Công ty Cổ phần Đầu tư Sông Hồng, mệnh giá 10.000 đồng/cổ phần', tg: ['09', '30', '14', '11', '2026'] } } }),
    g({ k: 'xe', ma: 'DK-2026-00640', soDK: '1505156451', pin: '5651', hinh: 'Hợp đồng', loai: 'Hợp đồng cho thuê tài chính', soHD: 'CTTC-2026-0640/FPT-TC', ngayHD: '06/11/2026', giaTri: '5400000000', quyMo: DM12[2], tgDK: '07/11/2026 08:55:14', tgHL: '07/11/2026 13:42:39',
      bbd: [DONGANH], bnbd: [FPT_TC], ts: { xe: [xe('Xe máy chuyên dùng', 'Komatsu PC200', 'Vàng', 'KMTPC200K00418377', 'SAA6D107E90215', '29XA-021.64'), xe('Xe máy chuyên dùng', 'Hitachi ZX200', 'Cam', 'HCMZX200C00418265', '4HK1X762210', '29XA-015.82', 'Đã hủy')] } })
  ];
  /* Tài khoản đang đăng nhập (thống nhất với II.02) */
  var TK = { ten: 'NGUYỄN THỊ LAN', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội' };

  /* ---------- Tiện ích, trạng thái của form ---------- */
  function sao(o) { return JSON.parse(JSON.stringify(o)); }
  function tien(n) { return String(n || '').replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function dc(s) { return [s.ct, s.px, s.tinh].filter(Boolean).join(', '); }
  function timGoc(so) { return GOC.filter(function (x) { return x.soDK === so; })[0] || null; }
  /* Số đăng ký giả lập bất kỳ: dùng nội dung của hồ sơ mẫu đầu tiên */
  function gocGiaLap(so) { var t = sao(GOC[0]); t.soDK = so; t.ma = 'DK-2026-0' + ('000' + so.replace(/\D/g, '')).slice(-4); return t; }
  function kieuTs(chu) { for (var i = 0; i < TS7.length; i++) if ((chu || '').indexOf(TS7[i].slice(0, 30)) >= 0) return KTS[i]; return 'xe'; }
  function layGoc(tt) {
    if (tt.xd && tt.xd.goc) return tt.xd.goc;
    var h = tt.hoSoGoc; if (!h) return GOC[0];
    var r = timGoc(h.soDK); if (r) return r;
    var k = kieuTs(h.ts), b = GOC.filter(function (x) { return x.k === k && x.hinh === 'Biện pháp bảo đảm'; })[0] || GOC[0], t = sao(b);
    t.ma = h.ma || b.ma; t.soDK = h.soDK || b.soDK; return t;
  }
  function moi(goc) { return { goc: goc, nguoi: '', tepCM: null, coQuan: goc.coQuan, canCu: '', tepCC: null, mien: 0, tepMien: null, nhap: 0 }; }
  function XD(tt) { var goc = layGoc(tt); if (!tt.xd || tt.xd.goc !== goc) tt.xd = moi(goc); return tt.xd; }
  function datGoc(goc) {
    MB.tt.xd = moi(goc);
    MB.tt.hoSoGoc = { ma: goc.ma, soDK: goc.soDK, loai: 'Đăng ký lần đầu', ts: Object.keys(goc.ts).map(function (k) { return TS7[KTS.indexOf(k)]; }).join('; ') };
  }
  function tde(goc) {
    var b = BEN[goc.loai] || ['Bên bảo đảm', 'Bên nhận bảo đảm'];
    return { bbd: b[0], bnbd: b[1], ts: b[2] || 'Tài sản bảo đảm', chung: goc.hinh === 'Hợp đồng' ? 'Thông tin chung' : 'Thông tin chung và nghĩa vụ được bảo đảm' };
  }

  /* ---------- Thành phần cục bộ ---------- */
  function buoc5(i) {
    return buoc(['Người yêu cầu', 'Thông tin chung', 'Căn cứ xóa', 'Hồ sơ gốc', 'Xem lại'], i)
      .replace(/<div class="st /g, '<div style="flex:0 0 62px" class="st ').replace(/<span class="st-n">/g, '<span class="st-n" style="font-size:11px;line-height:13px">');
  }
  function khungLoi(chu, ds) {
    return '<div class="kl" role="alert" style="display:flex;gap:10px;align-items:flex-start;background:var(--red2);border:1px solid var(--red);border-radius:10px;padding:10px 12px;margin:6px 0 12px;font-size:14px;line-height:19px">' +
      '<i class="fa-solid fa-circle-exclamation" style="color:var(--red);margin-top:2px"></i><div>' + chu +
      (ds && ds.length ? '<ul style="margin:4px 0 0 18px;padding:0">' + ds.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '</div></div>';
  }
  function oCk(chu, on, k) {
    return '<div class="ck" data-k="' + k + '" style="display:flex;align-items:flex-start;gap:2px;padding:7px 0;font-size:15px;line-height:20px"><i class="fa-' + (on ? 'solid fa-square-check' : 'regular fa-square') + '" style="margin-top:2px"></i><span>' + chu + '</span></div>';
  }
  function khoiPdf(ds, nhan, o, cls) {
    return khoiTep(ds, nhan, o).replace(btn('Chụp ảnh', 't', 'fa-camera'), '').replace('<div class="khoi-tep"', '<div class="khoi-tep ' + cls + '" data-pdf="1"');
  }
  function vung(ten, hien, noi) { return '<div data-vung="' + ten + '"' + (hien ? '' : ' style="display:none"') + '>' + noi + '</div>'; }
  function hien(scr, ten, on) { [].forEach.call(scr.querySelectorAll('[data-vung="' + ten + '"]'), function (e) { e.style.display = on ? '' : 'none'; }); }
  function bat(el) { return !!(el && el.querySelector('i').classList.contains('fa-square-check')); }
  function timFl(vg, nhan) {
    var r = null;
    [].forEach.call((vg || MB.scr()).querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n');
      if (!r && fl.offsetParent !== null && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl;
    });
    return r;
  }
  function gtO(vg, nhan) {
    var fl = timFl(vg, nhan); if (!fl) return '';
    var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)');
    return o ? o.value.trim() : (s ? s.textContent.trim() : '');
  }
  function baoLoi(chu, ds) {
    var b = MB.$('.body'); if (!b) return false;
    var cu = b.querySelector('.kl'); if (cu) cu.remove();
    var stp = b.querySelector('.stp');
    if (stp) stp.insertAdjacentHTML('afterend', khungLoi(chu, ds)); else b.insertAdjacentHTML('afterbegin', khungLoi(chu, ds));
    b.scrollTop = 0;
    return false;
  }
  function xoaLoi() { var k = MB.$('.body .kl'); if (k) k.remove(); }
  function loiO(vg, nhan, chu) {
    var fl = timFl(vg, nhan); if (!fl) return baoLoi(chu);
    var ip = fl.querySelector('.ip'); ip.classList.add('err');
    var e = fl.querySelector('.er'); if (e) e.remove();
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    return false;
  }
  /* Ô tải tệp chỉ nhận .pdf, 01 tệp: tệp mới thay tệp cũ; chọn ảnh thì báo sai định dạng */
  function ganPdf(scr) {
    [].forEach.call(scr.querySelectorAll('.khoi-tep[data-pdf]'), function (k) {
      var ds = k.querySelector('.kt-ds'); if (!ds || ds.dataset.qs) return; ds.dataset.qs = '1';
      new MutationObserver(function () {
        var rows = ds.querySelectorAll('.row'); if (!rows.length) return;
        var cuoi = rows[rows.length - 1], ten = (cuoi.querySelector('.r-n') || cuoi).textContent;
        var er = k.querySelector('.er'); if (er) er.remove();
        if (!/\.pdf$/i.test(ten)) {
          cuoi.remove(); if (!ds.querySelector('.row')) ds.style.display = 'none';
          k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.</div>');
          return;
        }
        if (rows.length > 1) [].slice.call(rows, 0, -1).forEach(function (r) { r.remove(); });
      }).observe(ds, { childList: true });
    });
  }
  function tenTep(scr, sel) { var k = scr.querySelector(sel), r = k && k.querySelector('.kt-ds .row .r-n'); return r ? [r.textContent, (k.querySelector('.kt-ds .row .r-p') || {}).textContent || ''] : null; }
  function loiTep(scr, sel, chu) {
    var k = scr.querySelector(sel); if (!k) return;
    var e = k.querySelector('.er'); if (e) e.remove();
    k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }
  function navPhan(xd, tieuDe) { return nav({ tieuDe: tieuDe, lui: 'Quay lại', phai: '<span class="t-lk">' + (xd.nhap ? 'Cập nhật' : 'Lưu nháp') + '</span>' }); }
  function mucSua(chu, ic, den) {
    return '<div class="muc"><i class="fa-solid ' + ic + '"></i><span style="flex:1">' + chu + '</span>' +
      '<span class="sua" data-den="' + den + '" style="font-size:14px;font-weight:600;color:var(--tint)"><i class="fa-solid fa-pen"></i> Sửa</span></div>';
  }
  function phan1() { return XD(MB.tt).nhap ? 'II.06-12' : 'II.06-04'; }
  /* Thanh nút đáy và nút trên thanh điều hướng của một phần */
  function bamPhan(truoc, tiep, nhanTiep, them) {
    function lui() { MB.di(typeof truoc === 'function' ? truoc() : truoc, -1); }
    return [['.bb .btn', 'Tiếp tục', tiep, '«Tiếp tục»', nhanTiep],
      ['.bb .btn', '?Quay lại', lui, '«Quay lại»', 'về phần trước'],
      ['.nv-l, .nv-b', null, lui, 'Nút quay lại', 'về phần trước'],
      ['.nv-r .t-lk', null, luuNhap, '«Lưu nháp» (hồ sơ nháp: «Cập nhật»)', 'lưu hồ sơ ở trạng thái Lưu nháp']].concat(them || []);
  }

  /* Thẻ chỉ đọc của chủ thể, tài sản */
  function nhanSo(lct) { return /^Tổ chức/.test(lct) ? 'Mã số thuế' : 'Số định danh'; }
  function theChuThe(s, coLoai) {
    return '<div class="card" style="border-left:4px solid #9CA3AF"><div class="hs-1"><span class="hs-m">' + esc(s.ten) + '</span></div>' +
      (coLoai ? '<div class="hs-p">' + esc(s.lct || '---') + ' · ' + nhanSo(s.lct) + ' ' + esc(s.so || '---') + '</div>' : '') +
      '<div class="hs-p">' + esc(dc(s) || '---') + '</div></div>';
  }
  function theTs(ten, dong, bd) {
    var huy = bd === 'Đã hủy';
    return '<div class="card" style="border-left:4px solid ' + (huy ? '#DC2626' : bd ? '#D97706' : '#9CA3AF') + (huy ? ';opacity:.55' : '') + '"><div class="hs-1"><span class="hs-m">' + esc(ten) + '</span>' +
      (bd ? '<span class="tg tg-' + (huy ? 'err' : 'warn') + '">' + bd + '</span>' : '') + '</div>' + dong.map(function (d) { return '<div class="hs-p">' + d + '</div>'; }).join('') + '</div>';
  }
  function moTaBox(chu) { return '<div class="card"><div class="hs-p" style="color:var(--l1, inherit)">' + esc(chu) + '</div></div>'; }
  function tsHtml(goc) {
    return Object.keys(goc.ts).map(function (k) {
      var v = goc.ts[k], h = '<div class="fl-n" style="margin-top:8px">' + TS7[KTS.indexOf(k)] + '</div>';
      if (k === 'xe') return h + v.map(function (x) {
        return theTs(x.ten, ['Nhãn hiệu, màu sơn: ' + esc(x.nh || '---'), 'Số khung: ' + esc(x.sk || '---'), 'Số máy: ' + esc(x.sm || '---'), 'Biển số: ' + esc(x.bs || '---')], x.bd);
      }).join('');
      if (k === 'thuy') return h + v.map(function (x) { return theTs(x.ten, ['Chủ sở hữu: ' + esc(x.chu || '---'), 'Số đăng ký, cơ quan cấp: ' + esc(x.sdk || '---'), 'Cấp phương tiện: ' + esc(x.cap || '---')]); }).join('');
      if (k === 'quyen') return h + nhom('', [kv('Tên quyền tài sản được dùng để bảo đảm', esc(v.ten)), kv('Căn cứ phát sinh quyền', esc(v.cc))]);
      if (k === 'hang') return h + nhom('', [kv('Hàng hóa luân chuyển / Kho hàng', [v.lc ? 'Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh' : '', v.kho ? 'Kho hàng' : ''].filter(Boolean).join('; ') || '---'),
        kv('Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', esc(v.ten || '---'))].concat(v.kho ? [kv('Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', esc(v.dc || '---'))] : []));
      if (k === 'ck') return h + moTaBox(v.mo) + nhom('Thời điểm đăng ký tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam', [kv('Giờ, phút', v.tg[0] + ' giờ ' + v.tg[1] + ' phút'), kv('Ngày, tháng, năm', v.tg[2] + '/' + v.tg[3] + '/' + v.tg[4])]);
      return h + moTaBox(v.mo);
    }).join('');
  }

  /* ---------- Màn tra cứu hồ sơ gốc (MH01) ---------- */
  function veTraCuu(tt, loi) {
    var h = tt.hoSoGoc, tc = tt.tcXD || {}, body = loi ? khungLoi(MSG[loi] || MSG.k001) : '';
    if (h && !loi) {
      var goc = layGoc(tt), t = tde(goc);
      body += '<div class="the-goc">' + nhom('Hồ sơ gốc đã chọn', [
        kv('Số đăng ký lần đầu', goc.soDK), kv('Mã hồ sơ', goc.ma), kv(goc.hinh === 'Hợp đồng' ? 'Loại hợp đồng' : 'Loại biện pháp', goc.loai),
        kv(t.bbd, goc.bbd[0].ten), kv('Tài sản', TEN_NGAN[goc.k]), kv('Trạng thái', tag('Hoàn thành'))]) + '</div>' +
        '<div style="text-align:center;margin:10px 0"><span class="lk">Chọn hồ sơ gốc khác</span></div>';
    } else {
      body += truong('Số đăng ký lần đầu', loi ? (tc.so || '1505156435') : '', { bb: 1, ph: 'Nhập số đăng ký lần đầu...' }) +
        truong('Mã số PIN xác thực', '', { bb: 1, mk: 1, so: 1, ph: 'Nhập mã PIN bảo mật...' }) +
        nhom('', [dong({ ic: 'fa-folder-open', mau: '#0E7490', chu: 'Chọn từ hồ sơ đã đăng ký', phu: 'Hồ sơ đã hoàn thành của tài khoản', cls: 'k-chon' })]);
    }
    return khung({ nav: nav({ tieuDe: 'Xóa đăng ký', lui: 'Trang chủ' }), body: body, duoi: btn('Hủy', 't') + btn('Tiếp tục', 'f') });
  }
  function kiemTraCuu() {
    var h = MB.tt.hoSoGoc, so, pin, goc, loi = null;
    if (MB.$('.the-goc')) { goc = layGoc(MB.tt); so = goc.soDK; loi = LOI_SO[so] || null; }
    else {
      if (!MB.kiem()) return;
      so = MB.giaTri('Số đăng ký lần đầu'); pin = MB.giaTri('Mã số PIN xác thực'); goc = timGoc(so);
      if (LOI_SO[so]) loi = LOI_SO[so];
      else if (/0000$/.test(so) || pin === '0000') loi = 'k001';
      else if (!goc) goc = gocGiaLap(so);
    }
    if (loi) { MB.tt.tcXD = { so: so, loi: loi }; MB.di('II.06-02'); return; }
    if (!h || h.soDK !== goc.soDK || !MB.tt.xd || MB.tt.xd.goc.soDK !== goc.soDK) datGoc(goc);
    MB.di('II.06-04');
  }
  var BAM_TC = [
    ['.bb .btn', 'Tiếp tục', kiemTraCuu, '«Tiếp tục»', 'kiểm điều kiện hồ sơ gốc rồi sang phần Người yêu cầu đăng ký; lỗi thì hiện khung đỏ'],
    ['.bb .btn', 'Hủy', function () { delete MB.tt.xd; MB.di('II.03-01', -1); }, '«Hủy»', 'về Trang chủ, không lưu thông tin đã nhập'],
    ['.k-chon', '?', 'II.06-03', 'Dòng «Chọn từ hồ sơ đã đăng ký»'],
    ['.lk', '?Chọn hồ sơ gốc khác', function () { delete MB.tt.hoSoGoc; delete MB.tt.xd; MB.ve(); }, '«Chọn hồ sơ gốc khác»', 'bỏ hồ sơ đã chọn, hiện ô nhập Số đăng ký, PIN']
  ];

  /* ---------- Chọn hồ sơ gốc từ danh sách (bổ sung cho mobile) ---------- */
  function veChon() {
    var ds = GOC.map(function (x) {
      return '<div class="card vien v-ok" data-so="' + x.soDK + '"><div class="hs-1"><span class="hs-m">' + x.soDK + '</span>' + tag('Hoàn thành') + '</div>' +
        '<div class="hs-l">' + x.loai + ' · ' + TEN_NGAN[x.k] + '</div><div class="hs-p">' + x.bbd[0].ten + '</div><div class="hs-p">Có hiệu lực ' + x.tgHL.slice(0, 16) + ' · ' + x.ma + '</div></div>';
    }).join('');
    return khung({ nav: nav({ tieuDe: 'Hồ sơ đã đăng ký', lui: 'Quay lại' }), dau: tim('Tìm theo số đăng ký, tên chủ thể'),
      body: ds });
  }
  function chonTuDs(el) {
    var goc = timGoc(el.dataset.so);
    if (LOI_SO[goc.soDK]) { MB.tt.tcXD = { so: goc.soDK, loi: LOI_SO[goc.soDK] }; MB.di('II.06-02'); return; }
    datGoc(goc); MB.di('II.06-04');
  }

  /* ---------- Phần 1: Người yêu cầu đăng ký, thông tin tham chiếu hồ sơ gốc (MH02 khối I, II) ---------- */
  function veNguoi(tt, che) {
    var xd = XD(tt), goc = xd.goc, nhap = che === 'nhap', hsn = tt.hoSoNhap || {};
    if (nhap && !xd.nhap) { xd.nhap = 1; xd.nguoi = xd.nguoi || NGUOI_YC[1]; xd.canCu = xd.canCu || CAN_CU[1]; }
    if (!nhap) xd.nhap = 0;
    var body = buoc5(0) + 
      muc('Thông tin người yêu cầu đăng ký', 'fa-user-pen') +
      truong('Người yêu cầu đăng ký', xd.nguoi, { bb: 1, ds: NGUOI_YC, nguon: 'Danh mục Người yêu cầu đăng ký, các giá trị áp dụng cho Xóa đăng ký', ph: 'Lựa chọn người yêu cầu đăng ký' }) +
      vung('tepcm', canTepCM(xd.nguoi), khoiPdf(xd.tepCM ? [xd.tepCM] : [], 'Tải lên tài liệu chứng minh (định dạng PDF)', { bb: 1, ghi: 'Chỉ nhận 01 tệp định dạng .pdf, dung lượng tối đa 20MB.' }, 't-cm')) +
      muc('Thông tin tham chiếu hồ sơ gốc', 'fa-file-lines') +
      nhom('', [kv('Trường hợp đăng ký', 'Xóa đăng ký'), kv('Số đăng ký lần đầu', goc.soDK), kv('Thời điểm đăng ký lần đầu', goc.tgDK), kv('Thời điểm có hiệu lực', goc.tgHL),
        dong({ ic: 'fa-file-pdf', mau: '#DC2626', chu: 'Xem văn bản chứng nhận đăng ký biện pháp bảo đảm gốc', phu: 'Tệp PDF', cls: 'k-xgoc' })]) +
      (goc.coTB ? ghiNho('Hồ sơ đang có thông báo xử lý tài sản bảo đảm còn hiệu lực. Thông báo tự chấm dứt khi việc xóa đăng ký hoàn thành.') : '');
    return khung({ nav: navPhan(xd, nhap ? 'Cập nhật hồ sơ nháp' : 'Người yêu cầu đăng ký'), body: body, duoi: btn(nhap ? 'Hủy' : 'Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function sauNguoi(scr, tt) {
    scr.addEventListener('mb-doi', function () { var v = gtO(scr, 'Người yêu cầu đăng ký'); XD(tt).nguoi = v; hien(scr, 'tepcm', canTepCM(v)); });
    ganPdf(scr);
  }
  /* Kiểm phần 1; trả danh sách lỗi cho khung tổng hợp */
  function kiemNguoi(scr) {
    var ds = [], v = gtO(scr, 'Người yêu cầu đăng ký');
    MB.kiem();
    if (!v) ds.push('Chưa chọn Người yêu cầu đăng ký');
    if (canTepCM(v) && !tenTep(scr, '.t-cm')) ds.push('Chưa đính kèm tài liệu chứng minh tư cách người yêu cầu đăng ký');
    return ds;
  }
  function tiep1() {
    var scr = MB.scr(), xd = XD(MB.tt), ds;
    xoaLoi(); ds = kiemNguoi(scr);
    if (ds.length) { baoLoi(TONG_LOI, ds); return; }
    xd.nguoi = gtO(scr, 'Người yêu cầu đăng ký'); xd.tepCM = canTepCM(xd.nguoi) ? tenTep(scr, '.t-cm') : null;
    MB.di('II.06-06');
  }
  /* «Lưu nháp» trên thanh điều hướng của mọi phần; hồ sơ nháp mở từ Hồ sơ của tôi thì là «Cập nhật» */
  function luuNhap() {
    var scr = MB.scr(), xd = XD(MB.tt), fl = timFl(scr, 'Người yêu cầu đăng ký');
    if (fl) xd.nguoi = gtO(scr, 'Người yêu cầu đăng ký');
    if (timFl(scr, 'Căn cứ xóa đăng ký')) xd.canCu = gtO(scr, 'Căn cứ xóa đăng ký');
    if (!xd.nhap) {
      if (!xd.nguoi) {
        if (fl) loiO(scr, 'Người yêu cầu đăng ký', 'Vui lòng chọn Người yêu cầu đăng ký trước khi lưu nháp'); else baoLoi('Vui lòng chọn Người yêu cầu đăng ký trước khi lưu nháp.');
        return;
      }
      MB.bao('Lưu nháp hồ sơ thành công.');
      return;
    }
    /* Cập nhật hồ sơ nháp: kiểm như khi «Tiếp tục» */
    var ds = [];
    if (scr.querySelector('.t-cm')) xd.tepCM = canTepCM(xd.nguoi) ? tenTep(scr, '.t-cm') : null;
    if (!xd.nguoi) ds.push('Chưa chọn Người yêu cầu đăng ký');
    if (canTepCM(xd.nguoi) && !xd.tepCM) ds.push('Chưa đính kèm tài liệu chứng minh tư cách người yêu cầu đăng ký');
    if (!xd.canCu) ds.push('Chưa chọn Căn cứ xóa đăng ký');
    if (xd.mien && !xd.tepMien) ds.push('Chưa đính kèm tài liệu chứng minh diện miễn nộp phí');
    if (ds.length) { baoLoi(TONG_LOI, ds); return; }
    delete MB.tt.hoSoNhap; delete MB.tt.xd;
    MB.bao('Cập nhật thông tin hồ sơ thành công.');
    MB.di('II.10-01', -1);
  }
  var BAM_XGOC = ['.k-xgoc', null, function () { MB.xemTep('Van_ban_chung_nhan_dang_ky_goc.pdf', { tieuDe: 'VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM' }); }, '«Xem văn bản chứng nhận đăng ký biện pháp bảo đảm gốc»', 'mở tệp PDF'];
  function bamNguoi(nhap) {
    var ve = nhap ? function () { delete MB.tt.hoSoNhap; delete MB.tt.xd; MB.di('II.10-01', -1); } : function () { MB.di('II.06-05'); };
    return [['.bb .btn', 'Tiếp tục', tiep1, '«Tiếp tục»', 'kiểm trường bắt buộc rồi sang phần Thông tin chung'],
      ['.bb .btn', nhap ? 'Hủy' : 'Quay lại', ve, nhap ? '«Hủy»' : '«Quay lại»', nhap ? 'về Hồ sơ của tôi, không lưu' : 'hộp xác nhận quay lại bước Tra cứu hồ sơ gốc'],
      ['.nv-l, .nv-b', null, ve, 'Nút quay lại', nhap ? 'về Hồ sơ của tôi' : 'hộp xác nhận quay lại bước Tra cứu hồ sơ gốc'],
      ['.nv-r .t-lk', null, luuNhap, nhap ? '«Cập nhật»' : '«Lưu nháp»', nhap ? 'kiểm tra, lưu hồ sơ nháp, về Hồ sơ của tôi' : 'lưu hồ sơ ở trạng thái Lưu nháp'], BAM_XGOC];
  }

  /* ---------- Phần 2: Thông tin chung và nghĩa vụ được bảo đảm (MH02 khối III) ---------- */
  function veChung(tt) {
    var xd = XD(tt), goc = xd.goc, t = tde(goc), hd = goc.hinh === 'Hợp đồng';
    var body = buoc5(1) + 
      muc(t.chung, 'fa-file-contract') +
      truong('Cơ quan tiếp nhận', xd.coQuan, { bb: 1, ds: DM08, nguon: 'Danh mục Trung tâm giao dịch bảo đảm' }) +
      nhom('', [kv('Loại hình giao dịch', goc.hinh), kv(hd ? 'Loại hợp đồng' : 'Loại biện pháp', goc.loai), kv('Số hợp đồng', goc.soHD), kv('Ngày có hiệu lực của hợp đồng', goc.ngayHD),
        kv('Giá trị khoản vay hoặc nghĩa vụ (VND)', goc.giaTri ? tien(goc.giaTri) + ' VNĐ' : '---'), kv('Quy mô', goc.quyMo || '---'), kv('Chủ doanh nghiệp là nữ giới?', goc.nu ? 'Có' : 'Không')]);
    return khung({ nav: navPhan(xd, 'Thông tin chung'), body: body, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function tiep2() {
    var scr = MB.scr();
    if (!MB.kiem()) return;
    XD(MB.tt).coQuan = gtO(scr, 'Cơ quan tiếp nhận');
    MB.di('II.06-07');
  }

  /* ---------- Phần 3: Căn cứ xóa đăng ký, diện miễn nộp phí (MH02 khối IV, V) ---------- */
  function veCanCu(tt, mau) {
    var xd = XD(tt), loiCC = mau && !xd.canCu, loiMien = mau && xd.mien && !xd.tepMien;
    var body = buoc5(2) + (mau ? khungLoi(TONG_LOI, [loiCC ? 'Chưa chọn Căn cứ xóa đăng ký' : '', loiMien ? 'Chưa đính kèm tài liệu chứng minh diện miễn nộp phí' : ''].filter(Boolean)) : '') +
      muc('Căn cứ xóa đăng ký', 'fa-scale-balanced') +
      truong('Căn cứ xóa đăng ký', xd.canCu, { bb: 1, ds: CAN_CU, nguon: 'Danh mục Căn cứ xóa đăng ký, các căn cứ áp dụng cho khách hàng', ph: 'Chọn căn cứ xóa đăng ký', err: loiCC ? 'Đây là trường bắt buộc' : '' }) +
      khoiPdf(xd.tepCC ? [xd.tepCC] : [], 'Tải lên tài liệu chứng minh căn cứ xóa đăng ký (pdf)', { ghi: 'Không bắt buộc. Chỉ nhận 01 tệp định dạng .pdf, dung lượng tối đa 20MB.' }, 't-cc') +
      muc('Diện miễn nộp phí', 'fa-hand-holding-dollar') +
      oCk('Đối tượng miễn nộp phí (Tích chọn nếu thuộc diện miễn nộp phí/lệ phí theo quy định pháp luật)', xd.mien, 'mien') +
      vung('mien', xd.mien, '<div style="height:8px"></div>' + khoiPdf(xd.tepMien ? [xd.tepMien] : [], 'Tải lên tài liệu chứng minh miễn nộp phí (pdf)', { bb: 1, ghi: 'Chỉ nhận 01 tệp định dạng .pdf, dung lượng tối đa 20MB.' }, 't-mien')
        .replace(loiMien ? '<div class="grp kt-ds"' : '\u0000', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Vui lòng đính kèm tài liệu chứng minh miễn nộp phí.</div><div class="grp kt-ds"'));
    return khung({ nav: navPhan(xd, 'Căn cứ xóa đăng ký'), body: body, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function sauCanCu(scr, tt) {
    var xd = XD(tt);
    scr.addEventListener('mb-doi', function () {
      xd.mien = bat(scr.querySelector('.ck[data-k="mien"]')) ? 1 : 0; hien(scr, 'mien', xd.mien);
      var v = gtO(scr, 'Căn cứ xóa đăng ký'); if (v) xd.canCu = v;
    });
    ganPdf(scr);
  }
  function tiep3() {
    var scr = MB.scr(), xd = XD(MB.tt), ds = [], cc = gtO(scr, 'Căn cứ xóa đăng ký'), mien = bat(scr.querySelector('.ck[data-k="mien"]'));
    xoaLoi(); MB.kiem();
    if (!cc) ds.push('Chưa chọn Căn cứ xóa đăng ký');
    if (mien && !tenTep(scr, '.t-mien')) { ds.push('Chưa đính kèm tài liệu chứng minh diện miễn nộp phí'); loiTep(scr, '.t-mien', 'Vui lòng đính kèm tài liệu chứng minh miễn nộp phí.'); }
    if (ds.length) { baoLoi(TONG_LOI, ds); return; }
    xd.canCu = cc; xd.tepCC = tenTep(scr, '.t-cc'); xd.mien = mien ? 1 : 0; xd.tepMien = mien ? tenTep(scr, '.t-mien') : null;
    MB.di('II.06-09');
  }

  /* ---------- Phần 4: Thông tin hồ sơ gốc chỉ đọc (MH02 khối VI, VII, VIII) ---------- */
  function veHoSoGoc(tt) {
    var xd = XD(tt), goc = xd.goc, t = tde(goc);
    var body = buoc5(3) + ghiNho('Toàn bộ các bên và tài sản dưới đây thuộc phạm vi xóa đăng ký.') +
      muc(t.bbd, 'fa-user') + goc.bbd.map(function (s) { return theChuThe(s, 1); }).join('') +
      muc(t.bnbd, 'fa-building-columns') + goc.bnbd.map(function (s) { return theChuThe(s, 0); }).join('') +
      muc(t.ts, 'fa-cubes') + '<div class="gh">Danh sách phương tiện / Tài sản bảo đảm</div>' + tsHtml(goc);
    return khung({ nav: navPhan(xd, 'Thông tin hồ sơ gốc'), body: body, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }

  /* ---------- Xem trước (MH03) ---------- */
  function veXem(tt) {
    var xd = XD(tt), goc = xd.goc, t = tde(goc), hd = goc.hinh === 'Hợp đồng';
    var dongI = [kv('Người yêu cầu đăng ký', esc(xd.nguoi || NGUOI_YC[0])), kv('Họ và tên/Tên tổ chức đăng ký', TK.ten), kv('Địa chỉ liên hệ', TK.dc)];
    if (xd.tepCM) dongI.push(kv('Tài liệu chứng minh tư cách người yêu cầu đăng ký', ''), dongTep(xd.tepCM, false));
    var dongIV = [kv('Căn cứ xóa đăng ký', esc(xd.canCu || CAN_CU[0]))];
    if (xd.tepCC) dongIV.push(kv('Tài liệu chứng minh căn cứ xóa đăng ký', ''), dongTep(xd.tepCC, false));
    dongIV.push(kv('Đối tượng miễn nộp phí', xd.mien ? 'Có' : 'Không'));
    if (xd.mien && xd.tepMien) dongIV.push(kv('Tài liệu chứng minh miễn nộp phí', ''), dongTep(xd.tepMien, false));
    dongIV.push(kv('Lệ phí xóa đăng ký tạm tính', '<b style="color:var(--red)">' + (xd.mien ? '0' : tien(PHI)) + ' VNĐ</b>'));
    var body = buoc5(4) +
      mucSua('Thông tin người đăng ký', 'fa-user-pen', xd.nhap ? 'II.06-12' : 'II.06-04') + nhom('', dongI) +
      muc('Thông tin tham chiếu hồ sơ gốc', 'fa-file-lines') +
      nhom('', [kv('Trường hợp đăng ký', 'Xóa đăng ký'), kv('Số đăng ký lần đầu', goc.soDK), kv('Thời điểm đăng ký lần đầu', goc.tgDK), kv('Thời điểm có hiệu lực', goc.tgHL)]) +
      mucSua(t.chung, 'fa-file-contract', 'II.06-06') +
      nhom('', [kv('Cơ quan tiếp nhận', esc(xd.coQuan)), kv('Loại hình giao dịch', goc.hinh), kv(hd ? 'Loại hợp đồng' : 'Loại biện pháp', goc.loai)]
        .concat(goc.soHD ? [kv('Số hợp đồng', goc.soHD)] : []).concat([kv('Ngày có hiệu lực của hợp đồng', goc.ngayHD)])
        .concat(goc.giaTri ? [kv('Giá trị khoản vay hoặc nghĩa vụ', tien(goc.giaTri) + ' VNĐ')] : []).concat(goc.quyMo ? [kv('Quy mô bên bảo đảm', goc.quyMo)] : [])
        .concat([kv('Chủ doanh nghiệp là nữ giới?', goc.nu ? 'Có' : 'Không')])) +
      mucSua('Căn cứ xóa đăng ký và miễn phí', 'fa-scale-balanced', 'II.06-07') + nhom('', dongIV) +
      muc(t.bbd, 'fa-user') + goc.bbd.map(function (s) { return theChuThe(s, 1); }).join('') +
      muc(t.bnbd, 'fa-building-columns') + goc.bnbd.map(function (s) { return theChuThe(s, 0); }).join('') +
      muc('Danh mục tài sản bảo đảm', 'fa-cubes') + '<div class="gh">Danh sách phương tiện / Tài sản bảo đảm</div>' + tsHtml(goc);
    return khung({ nav: nav({ tieuDe: 'Xem lại', lui: 'Quay lại' }), body: body, duoi: btn('Quay lại', 't') + btn('Gửi đăng ký', 'f') });
  }
  function guiDangKy() {
    var xd = XD(MB.tt), goc = xd.goc, ma = 'DK-2026-00906', so = goc.soDK + '-XĐ', ngay = '22/12/2026 10:20';
    xd.kq = { ma: ma, so: so, ngay: ngay };
    MB.tt.hoSo = { ma: ma, loai: 'Xóa đăng ký', tt: xd.mien ? 'Chờ duyệt' : 'Chờ thanh toán', soDK: so, ngay: ngay };
    delete MB.tt.hoSoNhap;
    if (xd.mien) { MB.di('II.06-11'); return; }
    MB.tt.thanhToan = { loai: 'Xóa đăng ký', ma: ma, phi: PHI, sau: 'II.10-02', moi: 1, soDK: so,
      chiTiet: [['Số đăng ký lần đầu', goc.soDK], ['Căn cứ xóa đăng ký', xd.canCu || CAN_CU[0]]] };
    MB.di('TT-01');
  }
  function veKetQua(tt) {
    var xd = XD(tt), kq = xd.kq || { ma: 'DK-2026-00906', so: xd.goc.soDK + '-XĐ', ngay: '22/12/2026 10:20' };
    var body = '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t">Hồ sơ nộp thành công</div>' +
      '<div class="c-p">Hệ thống đã tiếp nhận yêu cầu xóa đăng ký giao dịch bảo đảm của Quý khách thành công (Miễn lệ phí).</div>' +
      nhom('', [kv('Số đăng ký xóa', '<b>' + esc(kq.so) + '</b>'), kv('Thời điểm tiếp nhận', kq.ngay), kv('Mã hồ sơ gốc', xd.goc.ma), kv('Trạng thái', tag('Chờ duyệt'))]) +
      ghiNho('Cảm ơn Quý khách đã gửi yêu cầu. Hồ sơ của Quý khách đã được tiếp nhận thành công và đang được xử lý. Thông báo kết quả đã được gửi về email đăng ký.') +
      '<div style="text-align:center;margin:14px 0"><span class="lk">Xem chi tiết hồ sơ</span></div>';
    return khung({ body: body, duoi: btn('Tải thông báo kết quả', 't') + btn('Trở về Trang chủ', 'f') });
  }

  /* ---------- Khai báo phần ---------- */
  MB.phan({
    ma: 'II.06', ten: 'Xóa đăng ký biện pháp bảo đảm',
    uc: [['UC314', 'Xóa đăng ký BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...) trên mobile'],
      ['UC318', 'Xóa đăng ký BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt trên mobile'],
      ['UC322', 'Xóa đăng ký BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản trên mobile'],
      ['UC326', 'Xóa đăng ký BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...) trên mobile'],
      ['UC330', 'Xóa đăng ký BPBĐ bằng Cây hằng năm, công trình tạm trên mobile'],
      ['UC334', 'Xóa đăng ký BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ trên mobile'],
      ['UC338', 'Xóa đăng ký BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung trên mobile'],
      ['UC342', 'Xóa đăng ký BPBĐ bằng các loại Hợp đồng trên mobile']],
    nguon: ['SRS Xóa đăng ký BPBĐ (UC026: MH01, MH02, MH03)', 'SRS Quản lý yêu cầu đã đăng ký - Phiếu đăng ký (Thao tác khác, Cập nhật hồ sơ Lưu nháp)', 'SRS Thanh toán trực tuyến (qua phần TT)'],
    ghi: ['Một luồng chung cho 8 UC; UC khác nhau ở loại tài sản và loại hình Hợp đồng của hồ sơ gốc, thể hiện ở phần Thông tin hồ sơ gốc và Xem trước. Hồ sơ mẫu theo UC: 1505156435 (phương tiện có số khung), 1505156444 (tàu cá), 1505156445 (quyền tài sản), 1505156446 (động sản khác), 1505156448 (cây hằng năm), 1505156449 (hàng hóa, kho hàng), 1505156450 (chứng khoán), 1505156451 (Hợp đồng cho thuê tài chính).',
      'Form nhập đi tuần tự 5 phần: Người yêu cầu, Thông tin chung, Căn cứ xóa, Hồ sơ gốc, Xem lại. Mỗi màn một phần, thanh bước ở đầu, «Quay lại» và «Tiếp tục» ở đáy, «Lưu nháp» trên thanh điều hướng. Website hiện cả MH02 trên một trang.',
      'Mở từ chi tiết hồ sơ (II.10) với MB.tt.hoSoGoc: màn II.06-01 hiện sẵn hồ sơ gốc, không nhập lại Số đăng ký, PIN. Hồ sơ nháp loại «Xóa đăng ký» (MB.tt.hoSoNhap) mở thẳng II.06-12.',
      'Gửi đăng ký: không miễn phí thì đặt MB.tt.hoSo (Chờ thanh toán) và MB.tt.thanhToan (phí 20.000 đồng) rồi sang TT-01; miễn phí thì hồ sơ Chờ duyệt, sang II.06-11.',
      'Cần BA xác nhận: SRS và Website không có bước «cam đoan» trước khi gửi nên bản dựng thử không thêm bước này.',
      'Cần BA xác nhận: SRS ghi chỉ hiển thị «các căn cứ xóa đăng ký được phép áp dụng cho khách hàng» nhưng không liệt kê; bản dựng thử dùng 9 căn cứ đầu của danh mục Căn cứ xóa đăng ký.',
      'Cần BA xác nhận: lệ phí 20.000 đồng theo ví dụ của SRS và trang Đăng ký (II.04); Số đăng ký xóa mẫu có dạng «<số đăng ký lần đầu>-XĐ»; «Mã hồ sơ gốc» ở khối kết quả miễn phí hiểu là mã hồ sơ đăng ký lần đầu.',
      'Cần BA xác nhận: khi cập nhật hồ sơ nháp, SRS ẩn «Quay lại», «Lưu nháp», «Tiếp tục»; mobile đi tuần tự nên vẫn có «Tiếp tục» để mở các phần sau, «Cập nhật» đặt trên thanh điều hướng.'],
    man: [
      { ma: 'II.06-01', ten: 'Tra cứu hồ sơ gốc', uc: UC8, cha: 'II.03-01',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH01 Tra cứu hồ sơ gốc. Màn bắt đầu của luồng.',
          'Số đăng ký lần đầu* (placeholder «Nhập số đăng ký lần đầu...»), Mã số PIN xác thực* (ô mật mã có nút ẩn, hiện). Bỏ trống: [MSG-ERR-VAL-001] dưới ô.',
          'Có MB.tt.hoSoGoc: hiện thẻ «Hồ sơ gốc đã chọn», không nhập lại Số đăng ký, PIN; «Chọn hồ sơ gốc khác» bỏ hồ sơ đã chọn.',
          '«Tiếp tục» kiểm theo thứ tự của quy tắc [BR-DK-040]: số của thông báo xử lý [MSG-ERR-DK-020], chưa hoàn thành [MSG-ERR-DK-002], đã xóa đăng ký [MSG-ERR-DK-018], hủy toàn phần [MSG-ERR-DK-019], ngăn chặn [MSG-ERR-DK-003], có hồ sơ liên quan đang xử lý [MSG-ERR-DK-004]. Hợp lệ sang II.06-04. «Hủy» về Trang chủ.',
          'Dữ liệu giả lập: Số đăng ký, PIN bất kỳ đều đi tiếp được (số lạ dùng nội dung của hồ sơ mẫu 1505156435); Số đăng ký kết thúc bằng 0000 hoặc PIN 0000 báo [MSG-ERR-DK-001].',
          'Số thử: 1505156435 PIN 4821; 1505156438 PIN 5638 (có thông báo xử lý còn hiệu lực, không bị chặn); 1505156444 PIN 5644; 1505156445 PIN 5645; 1505156446 PIN 5646; 1505156448 PIN 5648; 1505156449 PIN 5649; 1505156450 PIN 5650; 1505156451 PIN 5651.',
          'Số thử lỗi: 1505156438-TBXL [MSG-ERR-DK-020]; 1505156440 [MSG-ERR-DK-002]; 1505156442 [MSG-ERR-DK-018]; 1505156443 [MSG-ERR-DK-019]; 1505156437 [MSG-ERR-DK-003]; 1505156436, 1505156439 [MSG-ERR-DK-004]; 1505159999 lỗi kết nối cơ sở dữ liệu.',
          'Dòng «Chọn từ hồ sơ đã đăng ký» là chức năng bổ sung cho mobile (II.06-03).'],
        ve: function (tt) { return veTraCuu(tt, null); },
        sau: function (scr, tt) { var h = tt.hoSoNhap; if (h && h.loai === 'Xóa đăng ký' && !h.mo) { h.mo = 1; MB.sau(function () { MB.di('II.06-12'); }, 0); } },
        bam: BAM_TC },
      { ma: 'II.06-02', ten: 'Tra cứu hồ sơ gốc - thông tin không hợp lệ', uc: UC8, cha: 'II.06-01',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH01 các trường hợp TH2 đến TH8 và lỗi kết nối cơ sở dữ liệu: thông báo hiện trong khung đỏ phía trên ô nhập, không chuyển bước.',
          'Màn mẫu hiện [MSG-ERR-DK-001]. Sửa số hoặc PIN rồi chọn «Tiếp tục» để kiểm lại.'],
        ve: function (tt) { return veTraCuu(tt, (tt.tcXD && tt.tcXD.loi) || 'k001'); }, bam: BAM_TC },
      { ma: 'II.06-03', ten: 'Chọn hồ sơ gốc từ danh sách', uc: UC8, them: true, cha: 'II.06-01',
        ghi: ['Bổ sung cho mobile: chọn hồ sơ gốc từ danh sách hồ sơ đăng ký lần đầu đã hoàn thành của tài khoản thay cho nhập Số đăng ký, PIN. Căn cứ: SRS Quản lý yêu cầu, Thao tác khác (kế thừa Số đăng ký, PIN).',
          'Chọn hồ sơ: đặt MB.tt.hoSoGoc, sang II.06-04. Hồ sơ vi phạm điều kiện thì sang II.06-02 với thông báo tương ứng. Ô tìm lọc ngay theo số đăng ký, tên chủ thể.'],
        ve: veChon, bam: [['.card.vien', null, chonTuDs, 'Thẻ hồ sơ', 'đặt hồ sơ gốc, sang phần Người yêu cầu đăng ký']] },
      { ma: 'II.06-04', ten: 'Phần 1: Người yêu cầu đăng ký', uc: UC8, cha: 'II.06-01',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 khối I, II. Phần 1/5.',
          'Người yêu cầu đăng ký* (8 giá trị của danh mục Người yêu cầu đăng ký [DM_17] áp dụng cho Xóa đăng ký). Tài liệu chứng minh (PDF, 01 tệp, tối đa 20MB) hiện và bắt buộc với mọi giá trị trừ Bên bảo đảm, Bên nhận bảo đảm. Chọn ảnh thì báo [MSG-ERR-FILE-001].',
          'Khối II chỉ đọc: Trường hợp đăng ký «Xóa đăng ký», Số đăng ký lần đầu, Thời điểm đăng ký lần đầu, Thời điểm có hiệu lực, liên kết xem văn bản chứng nhận gốc.',
          '«Tiếp tục»: thiếu trường thì [MSG-ERR-VAL-001] dưới ô và khung tổng hợp lỗi «Vui lòng sửa các lỗi sau trước khi tiếp tục:» ở đầu màn; hợp lệ sang II.06-06.',
          '«Lưu nháp»: chưa chọn người yêu cầu thì báo dưới ô «Vui lòng chọn Người yêu cầu đăng ký trước khi lưu nháp»; hợp lệ báo [MSG-SUC-SYS-001]. «Quay lại» mở hộp xác nhận II.06-05.'],
        ve: function (tt) { return veNguoi(tt, 'moi'); }, sau: sauNguoi, bam: bamNguoi(false) },
      { ma: 'II.06-05', ten: 'Xác nhận quay lại bước Tra cứu', uc: UC8, cha: 'II.06-04',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 chức năng Quay lại: popup «Xác nhận», nút «Hủy bỏ» và «Đồng ý».', '«Đồng ý» về II.06-01, giữ thông tin đã nhập ở bước tra cứu, bỏ thông tin của form.'],
        ve: function (tt) { return phuLen(veNguoi(tt, 'moi'), hopXacNhan('Xác nhận', 'Bạn có chắc chắn muốn quay lại bước trước? Thông tin chưa nộp sẽ bị mất.', [['Hủy bỏ'], ['Đồng ý', 'dam']])); },
        bam: [['.al-f span', 'Hủy bỏ', 'lui', '«Hủy bỏ»'], ['.al-f span', 'Đồng ý', function () { delete MB.tt.xd; MB.di('II.06-01', -1); }, '«Đồng ý»', 'về Tra cứu hồ sơ gốc']] },
      { ma: 'II.06-06', ten: 'Phần 2: Thông tin chung và nghĩa vụ được bảo đảm', uc: UC8, cha: 'II.06-04',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 khối III. Phần 2/5.',
          'Cơ quan tiếp nhận* (danh mục Trung tâm giao dịch bảo đảm [DM_08]) mặc định theo hồ sơ gốc, sửa được. Các trường khác chỉ đọc theo hồ sơ gốc hoặc lần thay đổi gần nhất; giá trị khoản vay kèm «VNĐ».',
          '«Tiếp tục» sang Căn cứ xóa (II.06-07); «Quay lại» về Người yêu cầu đăng ký.'],
        ve: veChung, bam: bamPhan(phan1, tiep2, 'kiểm tra rồi sang phần Căn cứ xóa đăng ký') },
      { ma: 'II.06-07', ten: 'Phần 3: Căn cứ xóa đăng ký, diện miễn nộp phí', uc: UC8, cha: 'II.06-06',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 khối IV, V. Phần 3/5.',
          'Căn cứ xóa đăng ký* (placeholder «-- Vui lòng chọn căn cứ xóa đăng ký --», danh mục Căn cứ xóa đăng ký [DM_19]); tài liệu chứng minh căn cứ (pdf) không bắt buộc.',
          'Ô tích «Đối tượng miễn nộp phí (...)»: tích thì hiện và bắt buộc tài liệu chứng minh miễn nộp phí (pdf); thiếu tệp báo «Vui lòng đính kèm tài liệu chứng minh miễn nộp phí.» dưới ô.',
          '«Tiếp tục»: lỗi hiện khung tổng hợp ở đầu màn (II.06-08) và báo dưới từng ô; hợp lệ sang II.06-09.'],
        ve: function (tt) { return veCanCu(tt, false); }, sau: sauCanCu, bam: bamPhan('II.06-06', tiep3, 'kiểm tra rồi sang phần Thông tin hồ sơ gốc') },
      { ma: 'II.06-08', ten: 'Phần 3: Căn cứ xóa đăng ký - thông tin chưa hợp lệ', uc: UC8, cha: 'II.06-06',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 chức năng Tiếp tục: khung tổng hợp lỗi «Vui lòng sửa các lỗi sau trước khi tiếp tục:» liệt kê từng lỗi, ô lỗi tô viền đỏ và có thông báo dưới ô.',
          'Màn mẫu: chưa chọn căn cứ xóa, đã tích miễn nộp phí nhưng chưa đính kèm tài liệu chứng minh.'],
        ve: function (tt) { var xd = XD(tt); xd.canCu = ''; xd.mien = 1; xd.tepMien = null; return veCanCu(tt, true); }, sau: sauCanCu,
        bam: bamPhan('II.06-06', tiep3, 'kiểm tra lại rồi sang phần Thông tin hồ sơ gốc') },
      { ma: 'II.06-09', ten: 'Phần 4: Thông tin hồ sơ gốc', uc: UC8, cha: 'II.06-07',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 khối VI, VII, VIII (chỉ đọc). Phần 4/5. Tiêu đề động theo Loại biện pháp, Loại hợp đồng.',
          'Bên bảo đảm: loại chủ thể, số giấy tờ, tên, địa chỉ; Bên nhận bảo đảm: tên, địa chỉ; ô trống hiện «---». Website là lưới nhiều cột; mobile dùng thẻ.',
          'Tài sản theo loại tài sản của hồ sơ gốc; tài sản Đã hủy có nhãn đỏ, thẻ mờ (hồ sơ mẫu 1505156451). Tài sản đang thuộc thông báo xử lý có nhãn «Đang xử lý tài sản» (hồ sơ 1505156438).',
          '«Tiếp tục» sang Xem lại (II.06-10).'],
        ve: veHoSoGoc, bam: bamPhan('II.06-07', function () { MB.di('II.06-10'); }, 'sang Xem lại') },
      { ma: 'II.06-10', ten: 'Xem lại', uc: UC8, cha: 'II.06-09',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH03. Phần 5/5 (Xem lại). Khối I, III, IV có «Sửa» mở đúng phần tương ứng; sau khi sửa, «Tiếp tục» đi tiếp theo thứ tự.',
          'Khối I: Người yêu cầu, Họ và tên/Tên tổ chức đăng ký, Địa chỉ liên hệ, tài liệu chứng minh tư cách. Khối III: Số hợp đồng, Giá trị khoản vay, Quy mô chỉ hiện khi có giá trị; Chủ doanh nghiệp là nữ giới hiện «Có» hoặc «Không». Khối IV: Lệ phí xóa đăng ký tạm tính chữ đậm đỏ, 20.000 VNĐ, bằng 0 khi miễn phí. Khối VII «Danh mục tài sản bảo đảm».',
          '«Quay lại» về phần Thông tin hồ sơ gốc, không hỏi. «Gửi đăng ký»: TH1 [MSG-ERR-SYS-001]; TH2 kiểm lại điều kiện hồ sơ gốc theo [BR-DK-040] (chưa mô phỏng).',
          'Hợp lệ, không miễn phí: trạng thái Chờ thanh toán, sinh Số đăng ký xóa (không cấp PIN mới), sang TT-01. Miễn phí: trạng thái Chờ duyệt, sang II.06-11.'],
        ve: veXem,
        bam: [['.bb .btn', 'Quay lại', function () { MB.di('II.06-09', -1); }, '«Quay lại»', 'về phần Thông tin hồ sơ gốc'],
          ['.nv-l, .nv-b', null, function () { MB.di('II.06-09', -1); }, 'Nút quay lại', 'về phần Thông tin hồ sơ gốc'],
          ['.sua', null, function (el) { MB.di(el.dataset.den); }, '«Sửa» ở từng phần', 'mở đúng phần đó'],
          ['.bb .btn', 'Gửi đăng ký', guiDangKy, '«Gửi đăng ký»', 'TT-01 Thanh toán trực tuyến, hoặc II.06-11 khi miễn phí']] },
      { ma: 'II.06-11', ten: 'Hồ sơ nộp thành công (miễn phí)', uc: UC8, cha: 'II.03-01',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH03 TH Hợp lệ 2 (được miễn phí): khối kết quả «HỒ SƠ NỘP THÀNH CÔNG» gồm câu tiếp nhận (Miễn lệ phí), Số đăng ký xóa, Thời điểm tiếp nhận, Mã hồ sơ gốc, lời cảm ơn, nút «Tải thông báo kết quả» và «Trở về Trang chủ». Mobile viết hoa chữ đầu câu.',
          'Bổ sung cho mobile: liên kết «Xem chi tiết hồ sơ» mở II.10-02 với MB.tt.hoSo.'],
        ve: veKetQua,
        bam: [['.bb .btn', 'Tải thông báo kết quả', function () { MB.xemTep('Thong_bao_ket_qua_xoa_dang_ky.pdf', { tieuDe: 'THÔNG BÁO KẾT QUẢ XÓA ĐĂNG KÝ' }); }, '«Tải thông báo kết quả»', 'xem tệp PDF thông báo kết quả'],
          ['.bb .btn', 'Trở về Trang chủ', function () { delete MB.tt.xd; MB.di('II.03-01', 0); }, '«Trở về Trang chủ»'],
          ['.lk', 'Xem chi tiết hồ sơ', 'II.10-02', '«Xem chi tiết hồ sơ»']] },
      { ma: 'II.06-12', ten: 'Cập nhật hồ sơ nháp', uc: UC8, cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Xóa đăng ký, MH02 chức năng Cập nhật và Hủy; dùng khi sửa hồ sơ Lưu nháp mở từ Hồ sơ của tôi (II.10, MB.tt.hoSoNhap loại «Xóa đăng ký»; II.06-01 tự chuyển sang màn này).',
          '«Cập nhật» (thanh điều hướng): kiểm như khi «Tiếp tục» (người yêu cầu, căn cứ xóa, tài liệu miễn phí), báo «Cập nhật thông tin hồ sơ thành công.», hồ sơ giữ trạng thái Lưu nháp, về Hồ sơ của tôi. «Hủy» và nút quay lại về danh sách, không lưu.'],
        ve: function (tt) { return veNguoi(tt, 'nhap'); }, sau: sauNguoi, bam: bamNguoi(true) }
    ]
  });
})();
