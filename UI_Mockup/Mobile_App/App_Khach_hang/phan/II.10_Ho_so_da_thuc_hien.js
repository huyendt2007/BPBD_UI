/* Phần II.10 Quản lý yêu cầu đăng ký đã thực hiện - Ứng dụng Khách hàng (tab «Hồ sơ»).
   Căn cứ: SRS Quản lý yêu cầu đã đăng ký - Phiếu đăng ký (SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md: Tab Phiếu đăng ký, Xem chi tiết,
   Popup Thanh toán nhiều hồ sơ, Popup Kết quả thanh toán nhiều hồ sơ); SRS Quản lý yêu cầu cung cấp bản sao (SRS_Qly_yeu_cau_da_dky_YC Ban sao.md, MH01, MH02);
   SRS Quản lý yêu cầu cung cấp thông tin (SRS_Qly_yeu_cau_da_dky_YC Cung cap thong tin.md, MH01, MH02);
   Website khách hàng: HomePage_KH.html (màn «Quản lý yêu cầu đã đăng ký»), WebKH_Phieu_Dang_ky_Xem_Chi_Tiet.html, danh_sach_yeu_cau_cctt_main.html. */
(function () {
  var UC8 = 'UC315, UC319, UC323, UC327, UC331, UC335, UC339, UC343';
  var NGUOI = 'Nguyễn Thị Lan';

  /* ---------- Danh mục, danh sách giá trị theo SRS ---------- */
  var TS7 = ['Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)',
    'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt',
    'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản',
    'Cây hằng năm, công trình tạm',
    'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ',
    'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung',
    'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)'];
  var TT_PDK = ['Tất cả', 'Lưu nháp', 'Chờ thanh toán', 'Chờ duyệt', 'Chờ ký', 'Hoàn thành', 'Bị từ chối', 'Sai lệch thanh toán'];
  var TT_BS = ['Tất cả', 'Chờ thanh toán', 'Chờ duyệt', 'Chờ ký', 'Đã duyệt - chờ trả kết quả', 'Hoàn thành', 'Bị từ chối'];
  var TT_CCTT = ['Tất cả', 'Chờ duyệt', 'Chờ ký', 'Chờ thanh toán', 'Hoàn thành', 'Bị từ chối'];
  var LOAI_DK = ['Tất cả', 'Đăng ký lần đầu', 'Đăng ký thay đổi', 'Xóa đăng ký', 'Thông báo xử lý tài sản bảo đảm lần đầu', 'Thay đổi thông báo xử lý tài sản bảo đảm', 'Xóa đăng ký thông báo xử lý tài sản bảo đảm'];
  var LOAI_PB = LOAI_DK.concat(['Chỉnh lý thông tin', 'Hủy đăng ký', 'Khôi phục hủy đăng ký']);
  var BP = ['Thế chấp', 'Bảo lưu quyền sở hữu', 'Cầm cố', 'Đặt cọc', 'Ký cược', 'Ký quỹ'];
  var HD = ['Hợp đồng cho thuê tài chính', 'Hợp đồng thuê tài sản có thời hạn 1 năm trở lên', 'Hợp đồng chuyển giao quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác', 'Hợp đồng ký gửi'];
  var DANG_XL = ['Chờ thanh toán', 'Chờ duyệt', 'Chờ ký', 'Sai lệch thanh toán'];
  var IC_TT = { 'Hoàn thành': 'fa-circle-check', 'Bị từ chối': 'fa-circle-xmark', 'Chờ thanh toán': 'fa-credit-card', 'Lưu nháp': 'fa-pen', 'Chờ duyệt': 'fa-hourglass-half',
    'Chờ ký': 'fa-signature', 'Sai lệch thanh toán': 'fa-triangle-exclamation', 'Đã duyệt - chờ trả kết quả': 'fa-box-archive' };
  var MAU_TT = { ok: '#059669', err: '#DC2626', warn: '#D97706', info: '#2563EB', neu: '#9CA3AF' };

  /* ---------- Dữ liệu mẫu (thống nhất với Trang chủ II.03: DK-2026-00892, DK-2026-00871, DK-2026-00865) ---------- */
  var LAN = { ten: 'Nguyễn Thị Lan', lct: 'Công dân Việt Nam', so: '001192031234', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội' };
  var PHUC = { ten: 'Lê Văn Phúc', lct: 'Công dân Việt Nam', so: '001089015673', dc: 'Số 45 đường Nguyễn Trãi, Phường Thanh Xuân, Thành phố Hà Nội' };
  var MINHPHAT = { ten: 'Công ty TNHH Thương mại Minh Phát', lct: 'Tổ chức có đăng ký kinh doanh trong nước', so: '0109284756', dc: 'Số 88 đường Láng, Phường Đống Đa, Thành phố Hà Nội' };
  var DUC = { ten: 'Trần Minh Đức', lct: 'Công dân Việt Nam', so: '001088004521', dc: 'Số 7 ngõ 15 phố Hoàng Cầu, Phường Ô Chợ Dừa, Thành phố Hà Nội' };
  var FPT = { ten: 'Ngân hàng TMCP FPT - Chi nhánh Hà Nội', dc: 'Số 10 phố Phạm Văn Bạch, Phường Cầu Giấy, Thành phố Hà Nội' };
  function xe(ten, nh, sk, sm, bs, tts) { return { loai: TS7[0], ct: [['Tên phương tiện', ten], ['Nhãn hiệu, màu sơn', nh], ['Số khung', sk], ['Số máy', sm], ['Biển số', bs]], tts: tts || 'Đang bảo đảm' }; }
  var XE_VIOS = xe('Ô tô', 'Toyota Vios, màu trắng', 'RLHJF1840LY123456', '2NRX428713', '30K-482.16');
  var XE_RANGER = xe('Ô tô', 'Ford Ranger, màu xám', 'MNCLSFE40NW210384', 'P5AT1093847', '29H-176.52', 'Đang xử lý tài sản');
  var XE_SH = xe('Mô tô', 'Honda SH 160i, màu đen', 'RLHKF4401NY052317', 'KF44E2051834', '29-B1 836.27');
  var XE_TAI = xe('Ô tô', 'Hyundai Porter H150, màu xanh', 'RLUB4KF40NN051286', 'D4CBM772519', '29C-418.73');
  var XE_XUC = xe('Xe máy chuyên dùng', 'Komatsu PC200, màu vàng', 'KMTPC200A00352718', 'SAA6D107E81342', '29XA-012.37');
  var DAY_CHUYEN = { loai: TS7[6], mo: 'Dây chuyền đóng gói tự động công suất 1.200 sản phẩm/giờ, đặt tại nhà xưởng số 3, Khu công nghiệp Quang Minh, Thành phố Hà Nội.', tts: 'Đang bảo đảm' };
  var QUYEN = { loai: TS7[2], ct: [['Tên quyền', 'Quyền đòi nợ'], ['Căn cứ phát sinh quyền', 'Hợp đồng mua bán hàng hóa số 125/2026/HĐMB ngày 02/10/2026']], tts: 'Đang bảo đảm' };
  var KHO = { loai: TS7[4], ct: [['Hàng hóa luân chuyển / Kho hàng', 'Kho hàng'], ['Giá trị hàng hóa/Tên, loại hàng hóa', 'Gạo tẻ đóng bao 50 kg, khoảng 120 tấn'], ['Địa chỉ kho hàng', 'Lô C5, Cụm công nghiệp Ninh Hiệp, Xã Phù Đổng, Thành phố Hà Nội'], ['Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng', 'Kho số 2, cửa phía Đông']], tts: 'Đang bảo đảm' };
  var CAY = { loai: TS7[3], mo: 'Cây lúa vụ đông xuân năm 2026 - 2027 trên diện tích 3 ha tại xứ đồng Bãi Giữa, Xã Đan Phượng, Thành phố Hà Nội.', tts: 'Đang bảo đảm' };
  var TAU = { loai: TS7[1], ct: [['Tên phương tiện, nhãn hiệu', 'Tàu cá vỏ thép'], ['Tên/Họ tên chủ phương tiện/Chủ sở hữu', 'Nguyễn Thị Lan'], ['Số đăng ký', 'NB-90512-TS'], ['Cơ quan cấp giấy chứng nhận', 'Chi cục Thủy sản tỉnh Ninh Bình'], ['Cấp phương tiện', 'Cấp III']], tts: 'Đang bảo đảm' };
  var THUE = { ten: 'Công ty TNHH Cho thuê tài chính Thăng Long', dc: 'Số 25 phố Lý Thường Kiệt, Phường Cửa Nam, Thành phố Hà Nội' };
  var MAY_CNC = { loai: TS7[6], mo: 'Máy phay CNC 3 trục, năm sản xuất 2024, số hiệu MV-850-0312.' }, MAY_HAN = { loai: TS7[6], mo: 'Máy hàn laser công suất 1.500 W, năm sản xuất 2024, số hiệu HL-1500-0087.' };
  var DS_DA = { loai: TS7[6], mo: '02 viên kim cương thiên nhiên, giấy kiểm định số 2026-114 và 2026-115.', tts: 'Đang xử lý tài sản' }, DS_VANG = { loai: TS7[6], mo: '10 lượng vàng miếng, niêm phong ngày 15/07/2026.', tts: 'Đang xử lý tài sản' }, DS_DONG_HO = { loai: TS7[6], mo: '01 đồng hồ đeo tay, số sê-ri A27F0916.' };
  var CHUNG_KHOAN = { loai: TS7[5], mo: '100.000 cổ phiếu phổ thông.', ct: [['Thời điểm đăng ký tại VSDC', '09:30 12/03/2026']], tts: 'Đang bảo đảm' };
  /* Bản sao tài sản kèm nhãn biến động (bdl) và trạng thái tài sản; kt(): tài sản đã giải chấp */
  function bdTS(t, nhan, tts) { return { loai: t.loai, mo: t.mo, ct: t.ct, tts: tts || t.tts, bdl: nhan || '' }; }
  function kt(t, nhan) { return bdTS(t, nhan, 'Đã giải chấp'); }
  function hd(so, ngay) { return { so: so, ngay: ngay }; }
  var PDK = [
    { ma: 'DK-2026-00899', loai: 'Đăng ký lần đầu', tt: 'Lưu nháp', soDK: '', goc: '', ngay: '22/12/2026 09:30', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0921/FPT-HN', '20/12/2026'), ts: [XE_XUC], phi: 80000 },
    { ma: 'DK-2026-00901', loai: 'Đăng ký thay đổi', tt: 'Chờ duyệt', soDK: '1505156436-TĐ2', goc: '1505156436', ngay: '22/12/2026 08:50', ben: [MINHPHAT], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0544/FPT-HN', '27/11/2026'), ts: [DAY_CHUYEN, XE_TAI], bd: 1, phi: 60000 },
    { ma: 'DK-2026-00897', loai: 'Đăng ký lần đầu', tt: 'Chờ thanh toán', soDK: '', goc: '', ngay: '22/12/2026 07:55', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0917/FPT-HN', '21/12/2026'), ts: [CAY], phi: 80000 },
    { ma: 'DK-2026-00892', loai: 'Đăng ký lần đầu', tt: 'Chờ thanh toán', soDK: '', goc: '', ngay: '21/12/2026 14:30', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0903/FPT-HN', '20/12/2026'), ts: [XE_SH], phi: 80000 },
    { ma: 'DK-2026-00888', loai: 'Đăng ký lần đầu', tt: 'Chờ duyệt', soDK: '1505156471', goc: '1505156471', ngay: '20/12/2026 15:05', pin: '5274', ben: [PHUC], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0886/FPT-HN', '19/12/2026'), ts: [QUYEN], phi: 80000 },
    { ma: 'DK-2026-00860', loai: 'Đăng ký lần đầu', tt: 'Chờ ký', soDK: '1505156472', goc: '1505156472', ngay: '18/12/2026 10:20', pin: '9068', ben: [MINHPHAT], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0851/FPT-HN', '17/12/2026'), ts: [KHO], phi: 80000 },
    { ma: 'DK-2026-00845', loai: 'Đăng ký lần đầu', tt: 'Sai lệch thanh toán', soDK: '', goc: '', ngay: '15/12/2026 11:02', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0832/FPT-HN', '14/12/2026'), ts: [TAU], phi: 80000 },
    { ma: 'DK-2026-00871', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156435', goc: '1505156435', ngay: '11/12/2026 08:15', hl: '11/12/2026 16:40', pin: '4821', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0815/FPT-HN', '10/12/2026'), ts: [XE_VIOS], phi: 80000 },
    { ma: 'DK-2026-00865', loai: 'Đăng ký thay đổi', tt: 'Bị từ chối', soDK: '1505156436-TĐ1', goc: '1505156436', ngay: '09/12/2026 10:15', ben: [MINHPHAT], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0544/FPT-HN', '27/11/2026'), ts: [DAY_CHUYEN, XE_TAI], bd: 1, phi: 60000,
      tc: { ly: 'Số khung của tài sản bổ sung không khớp với Giấy chứng nhận đăng ký xe kèm theo hồ sơ. Đề nghị kiểm tra và kê khai lại.', luc: '10/12/2026 09:20', nguoi: 'Phạm Quang Huy' } },
    { ma: 'DK-2026-00790', loai: 'Thông báo xử lý tài sản bảo đảm lần đầu', tt: 'Hoàn thành', soDK: '1505156473-TBXL', goc: '1505156473', ngay: '02/12/2026 14:00', hl: '02/12/2026 16:25', ben: [DUC], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0612/FPT-HN', '04/11/2026'), ts: [XE_RANGER], phi: 80000,
      xl: { ly: 'Bên bảo đảm vi phạm nghĩa vụ trả nợ theo hợp đồng tín dụng', tg: 'Từ ngày 15/01/2027', dd: 'Trụ sở Ngân hàng TMCP FPT - Chi nhánh Hà Nội' } },
    { ma: 'DK-2026-00702', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156436', goc: '1505156436', ngay: '28/11/2026 09:12', hl: '28/11/2026 15:30', pin: '3307', ben: [MINHPHAT], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0544/FPT-HN', '27/11/2026'), ts: [DAY_CHUYEN], phi: 80000 },
    { ma: 'DK-2026-00615', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156473', goc: '1505156473', ngay: '05/11/2026 10:30', hl: '05/11/2026 14:45', pin: '6159', ben: [DUC], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0612/FPT-HN', '04/11/2026'), ts: [XE_RANGER], phi: 80000 },
    /* Hồ sơ loại hình Hợp đồng: đăng ký lần đầu, rút bớt tài sản, xóa đăng ký */
    { ma: 'DK-2026-00588', loai: 'Xóa đăng ký', tt: 'Hoàn thành', soDK: '1505156491-XĐ', goc: '1505156491', ngay: '29/10/2026 09:15', hl: '29/10/2026 15:20', ben: [LAN], nhan: [THUE], bp: HD[0], hd: hd('HĐCT-2026-0218', '10/08/2026'), ts: [kt(MAY_CNC)], phi: 20000 },
    { ma: 'DK-2026-00402', loai: 'Đăng ký thay đổi', tt: 'Hoàn thành', soDK: '1505156491-TĐ1', goc: '1505156491', ngay: '03/09/2026 14:10', hl: '03/09/2026 16:35', ben: [LAN], nhan: [THUE], bp: HD[0], hd: hd('HĐCT-2026-0218', '10/08/2026'), ts: [kt(MAY_CNC), kt(MAY_HAN, 'Rút bớt')], bd: 2, phi: 60000 },
    { ma: 'DK-2026-00310', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156491', goc: '1505156491', ngay: '12/08/2026 08:40', hl: '12/08/2026 14:05', pin: '7742', ben: [LAN], nhan: [THUE], bp: HD[0], hd: hd('HĐCT-2026-0218', '10/08/2026'), ts: [kt(MAY_CNC), kt(MAY_HAN)], phi: 80000 },
    /* Hồ sơ có đủ thông báo xử lý tài sản: lần đầu, thay đổi, xóa thông báo */
    { ma: 'DK-2026-00581', loai: 'Xóa đăng ký thông báo xử lý tài sản bảo đảm', tt: 'Chờ duyệt', soDK: '1505156492-TBXL-XĐ', goc: '1505156492', ngay: '28/10/2026 10:05', ben: [PHUC], nhan: [FPT], bp: 'Cầm cố', hd: hd('HĐCC-2026-0107/FPT-HN', '15/07/2026'), ts: [DS_DA, DS_VANG], phi: 20000,
      xl: { ly: 'Bên bảo đảm không thực hiện nghĩa vụ trả nợ khi đến hạn', tg: 'Từ ngày 20/11/2026', dd: 'Trụ sở Ngân hàng TMCP FPT - Chi nhánh Hà Nội' } },
    { ma: 'DK-2026-00533', loai: 'Thay đổi thông báo xử lý tài sản bảo đảm', tt: 'Hoàn thành', soDK: '1505156492-TBXL-01', goc: '1505156492', ngay: '12/10/2026 09:30', hl: '12/10/2026 15:10', ben: [PHUC], nhan: [FPT], bp: 'Cầm cố', hd: hd('HĐCC-2026-0107/FPT-HN', '15/07/2026'), ts: [DS_DA, bdTS(DS_VANG, 'Bổ sung xử lý'), bdTS(DS_DONG_HO, 'Rút khỏi thông báo', 'Đang bảo đảm')], bd: 2, phi: 80000,
      xl: { ly: 'Bên bảo đảm không thực hiện nghĩa vụ trả nợ khi đến hạn', tg: 'Từ ngày 20/11/2026', dd: 'Trụ sở Ngân hàng TMCP FPT - Chi nhánh Hà Nội', cu: { tg: 'Từ ngày 20/10/2026' } } },
    { ma: 'DK-2026-00477', loai: 'Thông báo xử lý tài sản bảo đảm lần đầu', tt: 'Hoàn thành', soDK: '1505156492-TBXL', goc: '1505156492', ngay: '22/09/2026 13:45', hl: '22/09/2026 16:20', ben: [PHUC], nhan: [FPT], bp: 'Cầm cố', hd: hd('HĐCC-2026-0107/FPT-HN', '15/07/2026'), ts: [DS_DA, bdTS(DS_DONG_HO, '', 'Đang bảo đảm')], phi: 80000,
      xl: { ly: 'Bên bảo đảm không thực hiện nghĩa vụ trả nợ khi đến hạn', tg: 'Từ ngày 20/10/2026', dd: 'Trụ sở Ngân hàng TMCP FPT - Chi nhánh Hà Nội' } },
    { ma: 'DK-2026-00268', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156492', goc: '1505156492', ngay: '16/07/2026 08:20', hl: '16/07/2026 11:30', pin: '1986', ben: [PHUC], nhan: [FPT], bp: 'Cầm cố', hd: hd('HĐCC-2026-0107/FPT-HN', '15/07/2026'), ts: [DS_DA, DS_VANG, bdTS(DS_DONG_HO, '', 'Đang bảo đảm')], phi: 80000 },
    { ma: 'DK-2026-00195', loai: 'Đăng ký lần đầu', tt: 'Hoàn thành', soDK: '1505156493', goc: '1505156493', ngay: '08/06/2026 10:55', hl: '08/06/2026 15:45', pin: '5530', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0244/FPT-HN', '05/06/2026'), ts: [CHUNG_KHOAN], phi: 80000 }
  ];
  /* Yêu cầu cung cấp thông tin: thống nhất với phần II.07 (mã, tiêu chí, ngày, trạng thái, lệ phí 15.000 VNĐ) */
  var CCTT = [
    { ma: 'CCTT-20261222-000231', tc: 'Số đăng ký', gt: '1505156447', ngay: '22/12/2026 09:41', tt: 'Chờ thanh toán', phi: 15000 },
    { ma: 'CCTT-20261218-000207', tc: 'Số khung', gt: 'RLHJF1840LY123456', ngay: '18/12/2026 14:05', tt: 'Chờ duyệt', phi: 15000, daTT: 1 },
    { ma: 'CCTT-20261215-000188', tc: 'Bên bảo đảm', gt: 'Mã số thuế 0108765432', ngay: '15/12/2026 10:12', tt: 'Chờ ký', tra: '15/12/2026 15:40', trinh: '16/12/2026 08:30', phi: 15000, daTT: 1 },
    { ma: 'CCTT-20261209-000152', tc: 'Số đăng ký', gt: '1505156438', ngay: '09/12/2026 08:30', tt: 'Hoàn thành', tra: '10/12/2026 09:15', phi: 15000, daTT: 1, gd: 'VNP14725836', bl: 'BL-2026-0048213', luc: '09/12/2026 08:33', kq: '1505156438' },
    { ma: 'CCTT-20261128-000096', tc: 'Số khung', gt: 'RL4BT9F38N5012345', ngay: '28/11/2026 16:40', tt: 'Hoàn thành', tra: '30/11/2026 15:02', phi: 15000, daTT: 1, gd: 'VNP14690112', bl: 'BL-2026-0046931', luc: '28/11/2026 16:44', kq: '' },
    { ma: 'CCTT-20261120-000071', tc: 'Số đăng ký', gt: '1505150099', ngay: '20/11/2026 11:18', tt: 'Bị từ chối', tra: '20/11/2026 14:10', phi: 15000, daTT: 1, ly: 'Thông tin yêu cầu cung cấp không đầy đủ, không rõ ràng. Đề nghị kiểm tra lại số đăng ký và gửi lại yêu cầu.' }
  ];
  var BS = [
    { ma: 'BS-20261222-000451', soDK: '1505156436', lbs: 'Bản sao điện tử', ngay: '22/12/2026 09:02', tt: 'Chờ thanh toán', phi: 80000 },
    { ma: 'BS-20261221-000444', soDK: '1505156435', lbs: 'Bản sao giấy', sl: 1, ngay: '21/12/2026 15:40', tt: 'Chờ ký', phi: 80000, daTT: 1, duyet: '22/12/2026 08:05', nguoiDuyet: 'Phạm Quang Huy', trinh: '22/12/2026 08:10', luc: '21/12/2026 15:42' },
    { ma: 'BS-20261220-000437', soDK: '1505156473', lbs: 'Bản sao giấy', sl: 2, ngay: '20/12/2026 09:25', tt: 'Đã duyệt - chờ trả kết quả', phi: 60000, daTT: 1, ky: '21/12/2026 16:30', nguoiKy: 'Đỗ Thị Hạnh' },
    { ma: 'BS-20261219-000425', soDK: '1505156435', lbs: 'Bản sao điện tử', ngay: '19/12/2026 11:18', tt: 'Chờ duyệt', phi: 80000, daTT: 1 },
    { ma: 'BS-20261218-000412', soDK: '1505156435', lbs: 'Bản sao điện tử', ngay: '18/12/2026 09:05', tt: 'Hoàn thành', phi: 80000, daTT: 1, gd: 'VNP14702291', bl: 'BL-2026-0047760', luc: '18/12/2026 09:07:31' },
    { ma: 'BS-20261216-000398', soDK: '1505156473', lbs: 'Bản sao điện tử', ngay: '16/12/2026 14:22', tt: 'Bị từ chối', phi: 80000, daTT: 1,
      tc: { ly: 'Người yêu cầu không phải là bên tham gia giao dịch bảo đảm của hồ sơ có số đăng ký đã nêu.', luc: '17/12/2026 10:05', nguoi: 'Phạm Quang Huy', ld: 'Đỗ Thị Hạnh', tep: 'Doi_chieu_cac_ben_1505156473.pdf' } }
  ];

  /* ---------- Tiện ích ---------- */
  function tien(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function khongDau(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function laHD(r) { return HD.indexOf(r.bp) >= 0; }
  /* Tên các bên và tài sản theo loại biện pháp, loại hợp đồng */
  function tenBen(r) {
    return r.bp === 'Thế chấp' ? ['Bên thế chấp', 'Bên nhận thế chấp', 'Tài sản bảo đảm'] : r.bp === 'Cầm cố' ? ['Bên cầm cố', 'Bên nhận cầm cố', 'Tài sản bảo đảm']
      : r.bp === HD[0] ? ['Bên thuê tài chính', 'Bên cho thuê tài chính', 'Tài sản cho thuê tài chính'] : ['Bên bảo đảm', 'Bên nhận bảo đảm', 'Tài sản bảo đảm'];
  }
  /* Thời điểm hiển thị đủ giây theo SRS (dữ liệu mẫu chỉ ghi giờ, phút) */
  function gio(s) { return /^\d\d\/\d\d\/\d{4} \d\d:\d\d$/.test(s || '') ? s + ':' + ('0' + (soNgay(s) + (+s.slice(14))) % 60).slice(-2) : s; }
  function soNgay(s) { var m = /(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function D(tt) { return tt.ds10 || (tt.ds10 = JSON.parse(JSON.stringify({ pdk: PDK, cctt: CCTT, bs: BS }))); }
  function kieu(h) { var l = khongDau(h && h.loai); return /cung cap thong tin/.test(l) ? 'cctt' : /ban sao/.test(l) ? 'bs' : 'pdk'; }
  function loaiCua(r, k) { return k === 'cctt' ? 'Yêu cầu cung cấp thông tin' : k === 'bs' ? 'Yêu cầu cung cấp bản sao' : r.loai; }
  /* Đưa hồ sơ do phần khác mở (II.03, II.04...) vào danh sách nếu chưa có */
  function hopNhat(tt) {
    var h = tt.hoSo, d = D(tt); if (!h || !h.ma) return;
    var k = kieu(h); if (d[k].some(function (r) { return r.ma === h.ma; })) return;
    if (k === 'pdk') d.pdk.unshift({ ma: h.ma, loai: h.loai || 'Đăng ký lần đầu', tt: h.tt || 'Chờ duyệt', soDK: h.soDK || '', goc: h.soDK || '', ngay: h.ngay || '22/12/2026 10:00', ben: [LAN], nhan: [FPT], bp: 'Thế chấp', hd: hd('HĐTC-2026-0930/FPT-HN', '22/12/2026'), ts: [XE_VIOS], phi: 80000 });
    else if (k === 'cctt') d.cctt.unshift({ ma: h.ma, tc: 'Số đăng ký', gt: h.soDK || '1505156447', ngay: h.ngay || '22/12/2026 10:00', tt: h.tt || 'Chờ thanh toán', phi: 15000 });
    else d.bs.unshift({ ma: h.ma, soDK: h.soDK || '1505156435', lbs: 'Bản sao điện tử', ngay: h.ngay || '22/12/2026 10:00', tt: h.tt || 'Chờ thanh toán', phi: 80000 });
  }
  function timMa(tt, ma) {
    var d = D(tt), r = null;
    ['pdk', 'cctt', 'bs'].forEach(function (k) { d[k].forEach(function (x) { if (x.ma === ma) r = { r: x, k: k }; }); });
    return r;
  }
  /* Hồ sơ đang xem: MB.tt.hoSo (đặt bởi phần khác) hoặc hồ sơ mẫu */
  function dangXem(tt, macDinh, chiKieu) {
    hopNhat(tt);
    var h = tt.hoSo && (!chiKieu || kieu(tt.hoSo) === chiKieu) ? timMa(tt, tt.hoSo.ma) : null;
    return h || timMa(tt, macDinh);
  }
  function datHoSo(r, k) { MB.tt.hoSo = { ma: r.ma, loai: loaiCua(r, k), tt: r.tt, soDK: r.soDK || r.gt || '', ngay: r.ngay }; }
  function moChiTiet(ma) { var x = timMa(MB.tt, ma); if (!x) return; datHoSo(x.r, x.k); MB.di(x.k === 'cctt' ? 'II.10-06' : x.k === 'bs' ? 'II.10-07' : 'II.10-02'); }
  function cayCua(tt, goc) { return goc ? D(tt).pdk.filter(function (v) { return v.goc === goc; }).sort(function (a, b) { return soNgay(b.ngay) - soNgay(a.ngay) || (b.ngay > a.ngay ? 1 : -1); }) : []; }
  function nhanBD(t) { var m = t === 'Bổ sung mới' || t === 'Bổ sung xử lý' ? 'ok' : t === 'Sửa thông tin' ? 'warn' : 'err'; return '<span class="tg tg-' + m + '">' + t + '</span>'; }
  function loiDuoi(goc, nhan, chu) {
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n'); if (!n || n.firstChild.textContent.replace('*', '').trim() !== nhan) return;
      var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
      ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    });
  }
  function boLoi(goc) { [].forEach.call(goc.querySelectorAll('.er'), function (e) { e.remove(); }); [].forEach.call(goc.querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  function cuon(chips) { return chips.replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"'); }
  function ttHS(tt, k) { return k === 'bs' ? TT_BS : k === 'cctt' ? TT_CCTT : TT_PDK; }

  /* ---------- Thanh toán, thao tác nghiệp vụ ---------- */
  function thanhToan(r, k) {
    datHoSo(r, k);
    MB.tt.thanhToan = { loai: loaiCua(r, k), ma: r.ma, phi: r.phi, sau: k === 'cctt' ? 'II.10-06' : k === 'bs' ? 'II.10-07' : 'II.10-02',
      chiTiet: k === 'cctt' ? [['Tiêu chí yêu cầu', r.tc]] : k === 'bs' ? (r.sl ? [['Số lượng bản sao', r.sl + ' bản']] : []) : [[laHD(r) ? 'Loại hợp đồng' : 'Loại biện pháp', r.bp]] };
    MB.di('TT-01');
  }
  /* Sau khi phần Thanh toán báo thành công (MB.tt.thanhToan.xong), hồ sơ chuyển sang Chờ duyệt */
  function capNhatSauTT(tt) {
    var t = tt.thanhToan; if (!t || !(t.xong || t.ketQua === 'thanh_cong') || t.daGhi) return;
    String(t.ma).split(/,\s*/).forEach(function (ma) { var x = timMa(tt, ma); if (x && x.r.tt === 'Chờ thanh toán') { x.r.tt = 'Chờ duyệt'; x.r.daTT = 1; } });
    t.daGhi = 1;
  }
  function goc(r) { return { ma: r.ma, soDK: r.goc || r.soDK, loai: r.loai, ts: r.ts.map(function (t) { return t.loai; }).join('; ') }; }
  function dsThaoTac(tt, r) {
    var cay = cayCua(tt, r.goc), xl = cay.some(function (v) { return DANG_XL.indexOf(v.tt) >= 0; }),
      daXoa = cay.some(function (v) { return v.loai === 'Xóa đăng ký' && v.tt === 'Hoàn thành'; }),
      coTB = cay.some(function (v) { return v.loai === 'Thông báo xử lý tài sản bảo đảm lần đầu' && v.tt === 'Hoàn thành'; }) && !cay.some(function (v) { return v.loai === 'Xóa đăng ký thông báo xử lý tài sản bảo đảm' && v.tt === 'Hoàn thành'; }),
      ds = [];
    if (r.tt !== 'Hoàn thành') return ds;
    function di(ma, them) { return function () { MB.tt.hoSoGoc = goc(r); if (them) MB.tt.loaiTB = them; MB.di(ma); }; }
    if (r.loai === 'Đăng ký lần đầu' && !daXoa && !xl) {
      ds.push(['Đăng ký thay đổi', 'fa-file-pen', di('II.05-01')]);
      if (!coTB) ds.push(['Thông báo xử lý tài sản', 'fa-bullhorn', di('II.09-01')]);
      ds.push(['Xóa đăng ký', 'fa-file-circle-xmark', di('II.06-01')]);
    }
    if (r.loai === 'Thông báo xử lý tài sản bảo đảm lần đầu' && !xl && coTB) {
      ds.push(['Thay đổi thông báo', 'fa-pen-to-square', di('II.09-01', 'Thay đổi thông báo xử lý tài sản bảo đảm')]);
      ds.push(['Xóa thông báo', 'fa-trash', di('II.09-01', 'Xóa đăng ký thông báo xử lý tài sản bảo đảm')]);
    }
    ds.push(['Yêu cầu cung cấp thông tin', 'fa-circle-info', di('II.07-01')]);
    ds.push(['Yêu cầu cung cấp bản sao', 'fa-copy', di('II.08-01')]);
    return ds;
  }
  function xoaNhap(r) {
    MB.hoi('Xác nhận xóa hồ sơ', 'Bạn có chắc chắn muốn xóa hồ sơ nháp này?<br>Hồ sơ: ' + (r.soDK || r.ma), [['Hủy bỏ'], ['Đồng ý', 'do', function () {
      var d = D(MB.tt); d.pdk = d.pdk.filter(function (x) { return x.ma !== r.ma; });
      MB.tt.hoSo = null; MB.nhay('II.10-01'); MB.bao('Đã xóa hồ sơ ' + r.ma + '.');
    }]]);
  }
  function capNhat(r) { MB.tt.hoSoNhap = { ma: r.ma, loai: r.loai, ngay: r.ngay }; MB.di(r.loai === 'Đăng ký thay đổi' ? 'II.05-01' : 'II.04-03'); }

  /* ---------- Bộ lọc nâng cao (bảng trượt mở từ nút lọc) ---------- */
  function locCua(tt, k) { tt.f10 = tt.f10 || {}; return tt.f10[k] || (tt.f10[k] = {}); }
  function dongNgay(f) {
    return '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Từ ngày', f['Từ ngày'] || '', { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Đến ngày', f['Đến ngày'] || '', { ngay: 1 }) + '</div></div>';
  }
  function khoiTS(f) {
    var an = function (i) { return f['Loại tài sản'] === TS7[i] ? '' : ' style="display:none"'; };
    return '<div class="loc-ts" data-i="0"' + an(0) + '>' + truong('Tên phương tiện', f['Tên phương tiện'] || '', { ds: ['Mô tô', 'Ô tô', 'Xe máy chuyên dùng'], nguon: 'Danh mục Tên phương tiện' }) + truong('Số khung', f['Số khung'] || '', { ph: 'Nhập số khung' }) + truong('Số máy', f['Số máy'] || '', { ph: 'Nhập số máy' }) + truong('Biển số', f['Biển số'] || '', { ph: 'Nhập biển số' }) + '</div>' +
      '<div class="loc-ts" data-i="1"' + an(1) + '>' + truong('Tên phương tiện, nhãn hiệu', '', { ph: 'Nhập tên phương tiện, nhãn hiệu' }) + truong('Tên/Họ tên chủ phương tiện/Chủ sở hữu', '', { ph: 'Nhập tên chủ phương tiện' }) + truong('Số đăng ký phương tiện', '', { ph: 'Nhập số đăng ký phương tiện' }) + truong('Cơ quan cấp giấy chứng nhận', '', { ph: 'Nhập cơ quan cấp' }) + truong('Cấp phương tiện', '', { ph: 'Nhập cấp phương tiện' }) + '</div>' +
      '<div class="loc-ts" data-i="2"' + an(2) + '>' + truong('Tên quyền', '', { ph: 'Nhập tên quyền' }) + truong('Căn cứ phát sinh quyền', '', { ph: 'Nhập căn cứ phát sinh quyền' }) + '</div>' +
      '<div class="loc-ts" data-i="3"' + an(3) + '>' + truong('Mô tả', '', { ph: 'Nhập mô tả tài sản' }) + '</div>' +
      '<div class="loc-ts" data-i="4"' + an(4) + '>' + truong('Hàng hóa luân chuyển / Kho hàng', 'Tất cả', { ds: ['Tất cả', 'Hàng hóa luân chuyển', 'Kho hàng'] }) + truong('Giá trị hàng hóa/Tên, loại hàng hóa', '', { ph: 'Nhập tên, loại hàng hóa' }) +
        '<div class="loc-kho" style="display:none">' + truong('Địa chỉ kho hàng', '', { ph: 'Nhập địa chỉ kho hàng' }) + truong('Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng', '', { ph: 'Nhập số hiệu kho hàng' }) + '</div></div>' +
      '<div class="loc-ts" data-i="5"' + an(5) + '>' + truong('Thời điểm đăng ký tại VSDC', '', { ph: 'HH:mm dd/MM/yyyy' }) + '</div>' +
      '<div class="loc-ts" data-i="6"' + an(6) + '>' + truong('Mô tả', '', { ph: 'Nhập mô tả tài sản' }) + '</div>';
  }
  function noiDungLoc(tt, k) {
    var f = locCua(tt, k), tts = (tt.loc10 && tt.loc10.tt) || 'Tất cả';
    if (k === 'bs') return truong('Mã hồ sơ', f['Mã hồ sơ'] || '', { ph: 'Nhập mã hồ sơ bản sao...' }) + truong('Số đăng ký', f['Số đăng ký'] || '', { ph: 'Nhập số đăng ký hồ sơ gốc...' }) +
      truong('Loại cung cấp bản sao', f['Loại cung cấp bản sao'] || 'Tất cả', { ds: ['Tất cả', 'Bản sao điện tử', 'Bản sao giấy'] }) + truong('Trạng thái hồ sơ', tts, { ds: TT_BS }) +
      truong('Người tạo', f['Người tạo'] || '', { ph: 'Nhập tên người tạo...' }) + dongNgay(f);
    if (k === 'cctt') return truong('Mã hồ sơ', f['Mã hồ sơ'] || '', { ph: 'Nhập mã hồ sơ...' }) + truong('Tiêu chí yêu cầu', f['Tiêu chí yêu cầu'] || 'Tất cả', { ds: ['Tất cả', 'Số đăng ký', 'Bên bảo đảm', 'Số khung'] }) +
      truong('Trạng thái hồ sơ', tts, { ds: TT_CCTT }) + truong('Người tạo', f['Người tạo'] || '', { ph: 'Nhập tên người tạo...' }) + dongNgay(f);
    var lh = f['Loại hình giao dịch'] || 'Tất cả';
    return truong('Số đăng ký', f['Số đăng ký'] || '', { ph: 'Nhập số đăng ký...' }) + truong('Tên bên bảo đảm', f['Tên bên bảo đảm'] || '', { ph: 'Nhập tên bên bảo đảm...' }) +
      truong('Người tạo', f['Người tạo'] || '', { ph: 'Nhập tên người tạo...' }) + dongNgay(f) +
      truong('Trạng thái', tts, { ds: TT_PDK }) + truong('Loại đăng ký', f['Loại đăng ký'] || 'Tất cả', { ds: LOAI_DK, nguon: 'Danh mục Loại trường hợp đăng ký' }) +
      truong('Loại hình giao dịch', lh, { ds: ['Tất cả', 'Biện pháp bảo đảm', 'Hợp đồng'] }) +
      truong('Loại Biện pháp/Loại HĐ', f['Loại Biện pháp/Loại HĐ'] || 'Tất cả', { ds: ['Tất cả'].concat(lh === 'Hợp đồng' ? HD : lh === 'Biện pháp bảo đảm' ? BP : BP.concat(HD)), nguon: 'Danh mục Loại biện pháp bảo đảm, Danh mục Loại hợp đồng' }) +
      truong('Loại tài sản', f['Loại tài sản'] || 'Tất cả', { ds: ['Tất cả'].concat(TS7), nguon: 'Danh mục Loại tài sản bảo đảm' }) +
      '<div class="gh" style="padding-left:2px">Bộ lọc bổ sung theo Loại tài sản</div><div class="loc-tsk">' + khoiTS(f) + '</div>';
  }
  /* Gắn ẩn hiện khối lọc theo Loại tài sản, đặt lại Loại Biện pháp/Loại HĐ khi đổi Loại hình giao dịch */
  function ganLoc(goc) {
    function ipCua(nhan) { var r = null; [].forEach.call(goc.querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); if (n && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl.querySelector('.ip'); }); return r; }
    function capTS() {
      var ip = ipCua('Loại tài sản'); if (!ip) return; var v = ip.textContent.trim(), i = TS7.indexOf(v), tsk = goc.querySelector('.loc-tsk');
      [].forEach.call(goc.querySelectorAll('.loc-ts'), function (b) { b.style.display = +b.dataset.i === i ? '' : 'none'; });
      if (tsk) tsk.previousElementSibling.style.display = i >= 0 ? '' : 'none';
    }
    capTS();
    goc.addEventListener('mb-doi', function (e) {
      var fl = e.target.closest && e.target.closest('.fl'); if (!fl) return;
      var nhan = fl.querySelector('.fl-n').firstChild.textContent.trim();
      if (nhan === 'Loại tài sản') capTS();
      if (nhan === 'Hàng hóa luân chuyển / Kho hàng') { var kho = goc.querySelector('.loc-kho'); if (kho) kho.style.display = e.detail === 'Kho hàng' ? '' : 'none'; }
      if (nhan === 'Loại hình giao dịch') {
        var ip = ipCua('Loại Biện pháp/Loại HĐ'); if (!ip) return;
        ip.dataset.ds = JSON.stringify(['Tất cả'].concat(e.detail === 'Hợp đồng' ? HD : e.detail === 'Biện pháp bảo đảm' ? BP : BP.concat(HD)));
        ip.querySelector(':scope > span').textContent = 'Tất cả';
      }
    });
  }
  /* Đọc bộ lọc, kiểm khoảng ngày (Từ ngày không lớn hơn Đến ngày; không lớn hơn ngày hiện tại) */
  function apLoc(goc, tt, k) {
    boLoi(goc);
    var f = {}, ok = true;
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) {
      if (fl.offsetParent === null) return;
      var n = fl.querySelector('.fl-n').firstChild.textContent.replace('*', '').trim(), o = fl.querySelector('input'), s = fl.querySelector('.ip > span:not(.ph)');
      var v = o ? o.value.trim() : (s ? s.textContent.trim() : ''); if (v && v !== 'Tất cả') f[n] = v;
    });
    var tu = soNgay(f['Từ ngày']), den = soNgay(f['Đến ngày']);
    if (tu && den && tu > den) { loiDuoi(goc, 'Đến ngày', 'Từ ngày không được lớn hơn Đến ngày'); ok = false; }
    if (ok && k === 'pdk' && (tu > 20261222 || den > 20261222)) { loiDuoi(goc, tu > 20261222 ? 'Từ ngày' : 'Đến ngày', 'Thời gian tìm kiếm không được lớn hơn ngày hiện tại'); ok = false; }
    if (!ok) return false;
    var ttLoc = f['Trạng thái'] || f['Trạng thái hồ sơ'] || 'Tất cả'; delete f['Trạng thái']; delete f['Trạng thái hồ sơ'];
    tt.f10 = tt.f10 || {}; tt.f10[k] = f; tt.loc10 = { seg: tt.loc10 ? tt.loc10.seg : 0, tt: ttLoc };
    return true;
  }
  function moLoc(tt, k) {
    var d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', top: '64px', noiDung: noiDungLoc(tt, k), duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [['.sh-f .btn', 'Tìm kiếm', function () { if (!apLoc(d, MB.tt, k)) return; MB.dong(); MB.nhay('II.10-01'); MB.bao(k === 'bs' ? 'Tìm kiếm yêu cầu cung cấp bản sao hoàn tất.' : 'Tìm kiếm hoàn tất.'); }],
        ['.sh-f .btn', 'Xóa bộ lọc', function () { xoaLoc(MB.tt, k); MB.dong(); MB.nhay('II.10-01'); if (k === 'bs') MB.bao('Đã xóa bộ lọc yêu cầu cung cấp bản sao.'); }]],
      sau: ganLoc });
  }
  function xoaLoc(tt, k) { if (tt.f10) tt.f10[k] = {}; tt.loc10 = { seg: tt.loc10 ? tt.loc10.seg : 0, tt: 'Tất cả' }; }
  function khop(r, k, f) {
    var ok = true;
    function chua(gt, q) { return khongDau(gt).indexOf(khongDau(q)) >= 0; }
    Object.keys(f).forEach(function (n) {
      var q = f[n];
      if (n === 'Từ ngày') ok = ok && soNgay(r.ngay) >= soNgay(q);
      else if (n === 'Đến ngày') ok = ok && soNgay(r.ngay) <= soNgay(q);
      else if (n === 'Số đăng ký') ok = ok && chua(r.soDK, q);
      else if (n === 'Mã hồ sơ') ok = ok && chua(r.ma, q);
      else if (n === 'Tên bên bảo đảm') ok = ok && chua((r.ben || []).map(function (b) { return b.ten; }).join(' '), q);
      else if (n === 'Người tạo') ok = ok && chua(NGUOI, q);
      else if (n === 'Loại đăng ký') ok = ok && r.loai === q;
      else if (n === 'Loại hình giao dịch') ok = ok && (q === 'Hợp đồng') === laHD(r);
      else if (n === 'Loại Biện pháp/Loại HĐ') ok = ok && r.bp === q;
      else if (n === 'Loại tài sản') ok = ok && r.ts.some(function (t) { return t.loai === q; });
      else if (n === 'Loại cung cấp bản sao') ok = ok && r.lbs === q;
      else if (n === 'Tiêu chí yêu cầu') ok = ok && r.tc === q;
      else if (n === 'Hàng hóa luân chuyển / Kho hàng') ok = ok && r.ts.some(function (t) { return (t.ct || []).some(function (c) { return c[0] === n && c[1] === q; }); });
      else if (k === 'pdk') ok = ok && chua(JSON.stringify(r.ts), q);
    });
    return ok;
  }

  /* ---------- Danh sách (II.10-01) ---------- */
  var SEG = ['Phiếu đăng ký', 'Bản sao', 'Cung cấp thông tin'], KSEG = ['pdk', 'bs', 'cctt'], SEG_RONG = [1.15, 0.75, 1.45];
  /* Nút phân đoạn có độ rộng theo độ dài nhãn (cùng cấu trúc với seg() dùng chung) */
  function segRong(ds, on) {
    return '<div class="seg">' + ds.map(function (s, i) { return '<span class="' + (i === on ? 'on' : '') + '" style="flex:' + SEG_RONG[i] + '">' + (i === on ? '<i class="fa-solid fa-check sg-ck"></i>' : '') + s + '</span>'; }).join('') + '</div>';
  }
  function theHS(r, k) {
    var nut = r.tt === 'Chờ thanh toán' ? 'Thanh toán' : r.tt === 'Lưu nháp' ? 'Cập nhật' : r.tt === 'Hoàn thành' && (k === 'cctt' || (k === 'bs' && r.lbs === 'Bản sao điện tử')) ? 'Xem file' : '';
    return theHS0(r, k, nut).replace('class="hs-1"', 'class="hs-1" style="flex-wrap:wrap;row-gap:4px"');
  }
  function theHS0(r, k, nut) {
    if (k === 'cctt') return hs({ ma: r.ma, loai: 'Tiêu chí yêu cầu: ' + r.tc, ben: 'Dữ liệu đã nhập: ' + r.gt, tg: r.ngay + (r.daTT ? ' · Đã thanh toán ' + tien(r.phi) + ' VNĐ' : ''), tt: r.tt, nut: nut });
    if (k === 'bs') return hs({ ma: r.ma, loai: r.lbs + (r.sl ? ' · ' + r.sl + ' bản' : ''), ben: 'Số đăng ký: ' + r.soDK, tg: r.ngay + (r.daTT ? ' · Đã thanh toán ' + tien(r.phi) + ' VNĐ' : ''), tt: r.tt, nut: nut });
    /* Lọc theo một loại tài sản thì thẻ hiện thêm các trường đặc thù của loại đó (SRS: cột mở rộng theo Loại tài sản) */
    var lts = locCua(MB.tt, 'pdk')['Loại tài sản'], them = '';
    if (lts) r.ts.filter(function (t) { return t.loai === lts; }).forEach(function (t) {
      them += (t.ct || []).filter(function (c) { return c[1] && c[0] !== 'Nhãn hiệu, màu sơn'; }).concat(t.mo ? [['Mô tả', t.mo]] : []).map(function (c) { return '<br>' + c[0] + ': ' + c[1]; }).join('');
    });
    return hs({ ma: r.ma, loai: r.loai + ' · ' + r.bp, ben: 'Bên bảo đảm: ' + r.ben[0].ten + '<br>Bên nhận bảo đảm: ' + r.nhan[0].ten + them, tg: (r.soDK ? 'Số đăng ký ' + r.soDK + ' · ' : '') + r.ngay, tt: r.tt, nut: nut });
  }
  function veDS(tt) {
    hopNhat(tt); capNhatSauTT(tt);
    if ('locTT' in tt) { tt.loc10 = { seg: 0, tt: tt.locTT || 'Tất cả' }; if (tt.f10) tt.f10.pdk = {}; delete tt.locTT; }
    var L = tt.loc10 || { seg: 0, tt: 'Tất cả' }, k = KSEG[L.seg || 0], dsTT = ttHS(tt, k), f = locCua(tt, k), d = D(tt);
    var ds = d[k].filter(function (r) { return (L.tt === 'Tất cả' || r.tt === L.tt) && khop(r, k, f); });
    if (k === 'cctt') ds.sort(function (a, b) { var s = soNgay(b.ngay) - soNgay(a.ngay) || (b.ngay > a.ngay ? 1 : -1); return tt.sapCT ? -s : s; });
    if (k === 'pdk') ds.sort(function (a, b) { return soNgay(b.ngay) - soNgay(a.ngay) || (b.ngay > a.ngay ? 1 : -1); });
    var choTT = d.pdk.filter(function (r) { return r.tt === 'Chờ thanh toán'; }).length, soLoc = Object.keys(f).length;
    var thanh = k !== 'pdk' ? '' : choTT >= 2 ? canh({ ic: 'fa-credit-card', tieu: 'Thanh toán nhiều hồ sơ', phu: 'Có ' + choTT + ' hồ sơ ở trạng thái Chờ thanh toán. Có thể chọn nhiều hồ sơ để thanh toán trong một giao dịch.' })
      : ghiNho('Có ' + choTT + ' hồ sơ ở trạng thái Chờ thanh toán. Cần có từ 02 hồ sơ ở trạng thái Chờ thanh toán để thanh toán nhiều hồ sơ.');
    return khung({ nav: nav({ tieuDe: 'Hồ sơ của tôi', lon: 1, phai: nutLoc() + nutThem() }),
      dau: segRong(SEG, L.seg || 0) + tim(k === 'pdk' ? 'Số đăng ký, mã hồ sơ, bên bảo đảm' : 'Mã hồ sơ, số đăng ký'),
      body: cuon(chips(dsTT, Math.max(0, dsTT.indexOf(L.tt)))) + thanh +
        (soLoc ? '<div class="ghi-nho" style="display:flex;justify-content:space-between;gap:8px"><span>Đang áp dụng ' + soLoc + ' tiêu chí lọc</span><span class="lk">Xóa bộ lọc</span></div>' : '') +
        '<div class="r-p" style="margin:2px 2px 8px">' + ds.length + ' hồ sơ · ' + (k === 'cctt' ? '<span class="lk sap">Thời điểm đăng ký ' + (tt.sapCT ? 'cũ nhất' : 'mới nhất') + ' <i class="fa-solid ' + (tt.sapCT ? 'fa-arrow-up' : 'fa-arrow-down') + '"></i></span>' : 'Sắp xếp theo thời điểm đăng ký mới nhất') + '</div>' +
        (ds.length ? ds.map(function (r) { return theHS(r, k); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-folder-open')),
      tab: 2 });
  }
  function kCua() { var L = MB.tt.loc10 || { seg: 0 }; return KSEG[L.seg || 0]; }
  /* Kết xuất danh sách đang hiển thị (bổ sung theo UC v4: «Kết xuất kết quả tra cứu hồ sơ … ra file» của 8 UC tra cứu theo loại tài sản) */
  var TEN_XUAT = { pdk: 'Phieu_dang_ky', bs: 'Yeu_cau_ban_sao', cctt: 'Yeu_cau_cung_cap_thong_tin' };
  function dsDangHien(tt) {
    var L = tt.loc10 || { seg: 0, tt: 'Tất cả' }, k = KSEG[L.seg || 0], f = locCua(tt, k);
    return D(tt)[k].filter(function (r) { return (L.tt === 'Tất cả' || r.tt === L.tt) && khop(r, k, f); });
  }
  function ketXuat(duoi) {
    var k = kCua();
    if (!dsDangHien(MB.tt).length) { MB.hoi('Thông báo', 'Không có dữ liệu để kết xuất.', [['Đóng', 'dam']]); return; }
    MB.chiaSe('Ho_so_cua_toi_' + TEN_XUAT[k] + '_22122026.' + duoi);
  }

  /* ---------- Chi tiết Phiếu đăng ký (II.10-02, II.10-08, II.10-09) ---------- */
  var TEP = {};
  function dongTepX(nhan, ten, tieuDe, phu, ky) { TEP[nhan] = [ten, tieuDe, ky]; return dong({ ic: 'fa-file-pdf', mau: '#DC2626', chu: nhan, phu: phu, cls: 'tep-x' }); }
  function khoiBen(r, tt) {
    var bd = r.bd === 1 ? cayCua(tt, r.goc).filter(function (v) { return v.tt === 'Hoàn thành'; })[0] : null;
    var benBD = r.ben.map(function (b) { return dong({ ic: b.lct.indexOf('Tổ chức') === 0 ? 'fa-building' : 'fa-user', mau: '#1E3A8A', chu: b.ten, phu: b.lct + ' · ' + b.so + '<br>' + b.dc, chev: false }); });
    var dcCu = 'Số 2 phố Láng Hạ, Phường Giảng Võ, Thành phố Hà Nội';
    var benNhan = r.nhan.map(function (b) {
      return dong({ ic: 'fa-building-columns', mau: '#0E7490', chu: b.ten + (r.bd === 1 ? ' ' + nhanBD('Sửa thông tin') : ''), chev: false,
        phu: b.dc + (r.bd === 1 ? ' <i class="fa-solid fa-clock-rotate-left ls-cu" style="color:var(--tint);padding:2px 4px" data-cu="' + escA(dcCu) + '"></i>' : '') });
    });
    var ts = r.ts.map(function (t, i) {
      var moi = t.bdl || (r.bd === 1 && i === r.ts.length - 1 && bd && bd.ts.length < r.ts.length ? 'Bổ sung mới' : '');
      var dong1 = '<div class="card' + (r.bd && !moi ? ' khong-bd' : '') + '" style="margin-bottom:8px"><div class="hs-1"><b style="font-size:14px;line-height:19px">' + t.loai + '</b></div>' +
        '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">' + (moi ? nhanBD(moi) : '') + tag(t.tts) + '</div>' +
        (t.mo ? '<div class="hs-p" style="margin-top:6px">' + t.mo + '</div>' : '') +
        (t.ct ? '<div style="margin-top:4px">' + t.ct.filter(function (c) { return c[1]; }).map(function (c) { return '<div class="hs-p"><span>' + c[0] + ':</span> <b style="color:var(--label);font-weight:500">' + c[1] + '</b></div>'; }).join('') + '</div>' : '') + '</div>';
      return dong1;
    }).join('');
    var nh = tenBen(r);
    return '<div class="' + (r.bd ? 'khong-bd' : '') + '">' + muc(nh[0], 'fa-user-shield') + '<div class="grp">' + benBD.join('') + '</div></div>' +
      '<div class="' + (r.bd === 2 ? 'khong-bd' : '') + '">' + muc(nh[1], 'fa-building-columns') + '<div class="grp">' + benNhan.join('') + '</div></div>' +
      muc(nh[2], 'fa-car') + ts;
  }
  function veLichSu(tt, r) {
    var cay = cayCua(tt, r.goc); if (cay.length < 2) return '';
    var L = tt.locPB || {}, n = Object.keys(L).length;
    var ds = cay.filter(function (v) {
      return (!L['Số đăng ký'] || khongDau(v.soDK).indexOf(khongDau(L['Số đăng ký'])) >= 0) && (!L['Loại đăng ký'] || v.loai === L['Loại đăng ký']) &&
        (!L['Từ ngày'] || soNgay(v.ngay) >= soNgay(L['Từ ngày'])) && (!L['Đến ngày'] || soNgay(v.ngay) <= soNgay(L['Đến ngày']));
    });
    var hien = Math.min(ds.length, tt.soPB || 10), conLai = ds.length - hien;
    return '<div class="gh">Lịch sử phiên bản (' + cay.length + ')<span class="lk" style="text-transform:none;font-size:15px">' + (n ? 'Lọc (' + n + ')' : 'Lọc') + '</span></div>' +
      (ds.length ? '<div class="card tl" style="padding:6px 14px">' + ds.slice(0, hien).map(function (v) {
        var on = v.ma === r.ma, m = MAU_TT[mauTag(v.tt)];
        return '<div class="tl-i" data-ma="' + v.ma + '"><span class="tl-d" style="background:' + m + (on ? ';box-shadow:0 0 0 4px ' + m + '33' : '') + '"></span><div class="r-c">' +
          '<div class="hs-1"><b style="font-size:15px;line-height:20px">' + v.loai + '</b>' + tag(v.tt) + '</div>' +
          '<div class="r-p">' + (v.soDK || v.ma) + ' · ' + v.ngay + '</div><div class="r-p">Người tạo: ' + NGUOI + (on ? ' · <b style="color:var(--tint)">Đang xem</b>' : '') + '</div>' +
          (v.tt === 'Hoàn thành' ? '<div class="r-p"><span class="lk"><i class="fa-solid fa-file-pdf"></i> Kết quả PDF</span></div>' : '') + '</div></div>';
      }).join('') + '</div>' + (ds.length > 10 ? '<div class="grp">' + (conLai ? dong({ ic: 'fa-chevron-down', chu: 'Xem thêm', gt: conLai, chev: false, cls: 'pb-them' }) : '') + (hien > 10 ? dong({ ic: 'fa-chevron-up', chu: 'Thu gọn', chev: false, cls: 'pb-gon' }) : '') + '</div>' : '')
        : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-clock-rotate-left'));
  }
  function tenVB(v) { return v.loai === 'Thông báo xử lý tài sản bảo đảm lần đầu' ? 'Văn bản chứng nhận đăng ký thông báo xử lý tài sản bảo đảm' : v.loai === 'Đăng ký thay đổi' ? 'Văn bản chứng nhận đăng ký thay đổi' : v.loai === 'Xóa đăng ký' ? 'Văn bản chứng nhận xóa đăng ký' : v.loai === 'Thay đổi thông báo xử lý tài sản bảo đảm' ? 'Văn bản chứng nhận đăng ký thay đổi thông báo xử lý tài sản bảo đảm' : v.loai === 'Xóa đăng ký thông báo xử lý tài sản bảo đảm' ? 'Văn bản chứng nhận xóa đăng ký thông báo xử lý tài sản bảo đảm' : 'Văn bản chứng nhận đăng ký biện pháp bảo đảm'; }
  function veCTPDK(tt, x) {
    var r = x.r; TEP = {};
    var dk = r.loai === 'Đăng ký lần đầu', vbKQ = r.tt === 'Hoàn thành', cay = cayCua(tt, r.goc), lanDau = cay.filter(function (v) { return v.loai === 'Đăng ký lần đầu'; })[0];
    var tc = r.tt === 'Bị từ chối' && r.tc ? muc('Lý do bị từ chối', 'fa-circle-xmark') +
      '<div class="card" style="border-left:4px solid #DC2626"><div style="color:var(--red);font-size:15px;line-height:20px">' + r.tc.ly + '</div></div>' +
      nhom('', [kv('Thời điểm từ chối', r.tc.luc), kv('Người từ chối', r.tc.nguoi), dongTepX('Văn bản từ chối', 'Thong_bao_tu_choi_' + r.ma + '.pdf', 'THÔNG BÁO TỪ CHỐI ĐĂNG KÝ', 'PDF đã ký số · 186 KB', true)]) : '';
    var choTT = r.tt === 'Chờ thanh toán' ? '<div class="tien"><div class="r-p">Lệ phí phải nộp</div><div class="tien-s">' + tien(r.phi) + ' VNĐ</div></div>' : '';
    var thongTin = [kv('Loại đăng ký', r.loai), kv('Số đăng ký', r.soDK ? r.soDK + ' <i class="fa-regular fa-copy sao-dk" style="color:var(--tint);padding:2px 4px"></i>' : '—'), kv('Mã hồ sơ', r.ma), kv('Thời điểm đăng ký', gio(r.ngay))];
    if (r.hl) thongTin.push(kv('Thời điểm có hiệu lực', gio(r.hl)));
    thongTin.push(kv('Trạng thái hồ sơ', tag(r.tt)));
    if (dk && r.pin) thongTin.push(kv('Số PIN', r.pin));
    if (!dk && lanDau) { thongTin.push(kv('Số đăng ký lần đầu', lanDau.soDK)); thongTin.push(kv('Thời điểm đăng ký lần đầu', gio(lanDau.ngay))); }
    thongTin.push(kv('Người tạo', NGUOI));
    /* Chưa thanh toán thì hiện «—» (SRS: Số tiền đã thanh toán) */
    thongTin.push(kv('Số tiền đã thanh toán (VNĐ)', r.tt === 'Lưu nháp' || r.tt === 'Chờ thanh toán' || r.tt === 'Sai lệch thanh toán' ? '—' : tien(r.phi)));
    var nguoiYC = nhom('Thông tin người yêu cầu đăng ký', [kv('Người yêu cầu đăng ký', 'Bên bảo đảm'), kv('Họ và tên/Tên tổ chức', LAN.ten), kv('Địa chỉ liên hệ', LAN.dc)]);
    var chung = nguoiYC + nhom('Thông tin chung', [kv('Loại hình giao dịch', laHD(r) ? 'Hợp đồng' : 'Biện pháp bảo đảm'), kv(laHD(r) ? 'Loại hợp đồng' : 'Loại biện pháp', r.bp), kv('Số hợp đồng', r.hd.so), kv('Ngày có hiệu lực của hợp đồng', r.hd.ngay)]);
    var xl = r.xl ? '<div class="' + (r.bd && !r.xl.cu ? 'khong-bd' : '') + '">' + muc('Thông tin xử lý tài sản', 'fa-bullhorn') + nhom('', [['Lý do xử lý', 'ly'], ['Thời gian xử lý', 'tg'], ['Địa điểm xử lý', 'dd']].map(function (c) {
      var cu = r.xl.cu && r.xl.cu[c[1]];
      return kv(c[0], r.xl[c[1]] + (cu ? ' <i class="fa-solid fa-clock-rotate-left ls-cu" style="color:var(--tint);padding:2px 4px" data-nhan="' + c[0] + '" data-cu="' + escA(cu) + '"></i><br>' + nhanBD('Sửa thông tin') : ''));
    })) + '</div>' : '';
    var kq = vbKQ ? nhom('Văn bản kết quả', [dongTepX(tenVB(r), 'Van_ban_chung_nhan_' + r.soDK + '.pdf', tenVB(r).toUpperCase(), 'PDF đã ký số · Ký ngày ' + (r.hl || r.ngay).slice(0, 10) + ' · 245 KB', true)]) : '';
    var hoTro = r.tt === 'Bị từ chối' || r.tt === 'Sai lệch thanh toán' ? nhom('', [dong({ ic: 'fa-headset', mau: '#0F766E', chu: 'Gửi yêu cầu hỗ trợ về hồ sơ này', cls: 'ho-tro' })]) : '';
    var bdRow = r.bd ? nhom('', [dong({ chu: 'Chỉ hiển thị vùng dữ liệu có biến động', phu: 'So sánh với phiên bản gần nhất đã có hiệu lực', gt: gat(!!tt.chiBD), chev: false, cls: 'bd-r' })]) : '';
    var tt3 = dsThaoTac(tt, r);
    var duoi = r.tt === 'Lưu nháp' ? btn('Xóa', 'r') + btn('Cập nhật', 'f') : r.tt === 'Chờ thanh toán' ? btn('Thanh toán', 'f', 'fa-credit-card') : tt3.length ? btn('Thao tác khác', 'f', 'fa-ellipsis') : '';
    return khung({ nav: nav({ tieuDe: 'Chi tiết hồ sơ', lui: 'Hồ sơ', phai: vbKQ ? nutChiaSe() : '' }),
      body: theTT({ tt: r.tt, ma: r.soDK || r.ma, phu: r.loai + ' · Mã hồ sơ ' + r.ma, ic: IC_TT[r.tt] }) + tc + choTT + kq +
        nhom('Thông tin hồ sơ', thongTin) + bdRow + '<div class="' + (r.bd ? 'khong-bd' : '') + '">' + chung + '</div>' + xl + khoiBen(r, tt) + hoTro + veLichSu(tt, r),
      duoi: duoi });
  }
  function xemTepX(el) { var t = TEP[el.querySelector('.r-n').textContent.trim()]; if (t) MB.xemTep(t[0], { tieuDe: t[1], ky: t[2] }); }
  function moThaoTac() { var x = dangXem(MB.tt, 'DK-2026-00871'); MB.hanhDong('Thao tác khác', dsThaoTac(MB.tt, x.r)); }
  function locPB() {
    var L = MB.tt.locPB || {};
    var d = MB.bang({ tieuDe: 'Lọc phiên bản', noiDung: truong('Số đăng ký', L['Số đăng ký'] || '', { ph: 'Nhập số đăng ký' }) + truong('Loại đăng ký', L['Loại đăng ký'] || 'Tất cả', { ds: LOAI_PB }) + dongNgay(L),
      duoi: btn('Xóa lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [['.sh-f .btn', 'Tìm kiếm', function () {
        boLoi(d); var f = {};
        [].forEach.call(d.querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n').firstChild.textContent.trim(), o = fl.querySelector('input'), s = fl.querySelector('.ip > span:not(.ph)'), v = o ? o.value.trim() : (s ? s.textContent.trim() : ''); if (v && v !== 'Tất cả') f[n] = v; });
        if (f['Từ ngày'] && f['Đến ngày'] && soNgay(f['Từ ngày']) > soNgay(f['Đến ngày'])) { loiDuoi(d, 'Đến ngày', 'Từ ngày không được lớn hơn Đến ngày'); return; }
        MB.tt.locPB = f; MB.dong(); MB.ve();
      }], ['.sh-f .btn', 'Xóa lọc', function () { MB.tt.locPB = {}; MB.dong(); MB.ve(); }]] });
  }
  var BAM_CT = [
    ['.bb .btn', '?Thanh toán', function () { var x = dangXem(MB.tt, 'DK-2026-00871'); thanhToan(x.r, x.k); }, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến'],
    ['.bb .btn', '?Cập nhật', function () { capNhat(dangXem(MB.tt, 'DK-2026-00871').r); }, '«Cập nhật» (hồ sơ Lưu nháp)', 'màn cập nhật của nghiệp vụ tương ứng'],
    ['.bb .btn', '?Xóa', function () { xoaNhap(dangXem(MB.tt, 'DK-2026-00871').r); }, '«Xóa» (hồ sơ Lưu nháp)', 'hộp xác nhận xóa hồ sơ'],
    ['.bb .btn', '?Thao tác khác', moThaoTac, '«Thao tác khác»', 'bảng thao tác nghiệp vụ tiếp theo'],
    ['.row.tep-x', '?', xemTepX, 'Dòng văn bản', 'xem văn bản PDF'],
    ['.nv-r .ni', '?', function () { var x = dangXem(MB.tt, 'DK-2026-00871'); MB.chiaSe('Van_ban_chung_nhan_' + (x.r.soDK || x.r.ma) + '.pdf'); }, 'Nút chia sẻ', 'lưu, in, chia sẻ văn bản kết quả'],
    ['.sao-dk', '?', function () { MB.bao('Đã sao chép số đăng ký.'); }, 'Biểu tượng sao chép số đăng ký', 'sao chép vào bộ nhớ tạm'],
    ['.ls-cu', '?', function (el) { MB.bang({ tieuDe: 'Giá trị trước đó', noiDung: nhom('', [kv((el.dataset.nhan || 'Địa chỉ') + ' trước khi thay đổi', el.dataset.cu)], 'Giá trị tại phiên bản gần nhất đã có hiệu lực.') }); }, 'Biểu tượng lịch sử', 'xem giá trị trước đó'],
    ['.gh .lk', '?~Lọc', locPB, '«Lọc» lịch sử phiên bản', 'bảng lọc phiên bản'],
    ['.row.pb-them', '?', function () { MB.tt.soPB = (MB.tt.soPB || 10) + 10; MB.ve(); }, '«Xem thêm»', 'hiện thêm 10 phiên bản'],
    ['.row.pb-gon', '?', function () { MB.tt.soPB = 10; MB.ve(); }, '«Thu gọn»', 'về 10 phiên bản gần nhất'],
    ['.tl-i .lk', '?', function (el) { var v = timMa(MB.tt, el.closest('.tl-i').dataset.ma).r; MB.xemTep('Van_ban_chung_nhan_' + v.soDK + '.pdf', { tieuDe: tenVB(v).toUpperCase(), ky: true }); }, '«Kết quả PDF» của phiên bản', 'xem văn bản kết quả'],
    ['.tl-i', '?', function (el) { var x = timMa(MB.tt, el.dataset.ma); datHoSo(x.r, 'pdk'); MB.ve(); }, 'Một phiên bản trong lịch sử', 'xem chi tiết phiên bản đó'],
    ['.row.ho-tro', '?', 'II.20-01', '«Gửi yêu cầu hỗ trợ về hồ sơ này»']
  ];
  function sauCT(scr, tt) {
    var g = scr.querySelector('.bd-r .gat'); if (!g) return;
    function ap(on) { [].forEach.call(scr.querySelectorAll('.khong-bd'), function (e) { e.style.display = on ? 'none' : ''; }); }
    ap(!!tt.chiBD);
    g.addEventListener('mb-doi', function (e) { tt.chiBD = e.detail; ap(e.detail); });
  }

  /* ---------- Chi tiết yêu cầu cung cấp thông tin (II.10-06) ---------- */
  function theKQ(soDK) {
    return '<div class="card vien v-ok hs-goc" data-so="' + soDK + '"><div class="hs-1" style="flex-wrap:wrap;row-gap:4px"><span class="hs-m" style="font-size:14px">ĐĂNG KÝ LẦN ĐẦU</span>' + tag('Hoàn thành') + '</div>' +
      '<div class="hs-l" style="font-weight:600">Hồ sơ 1 Đăng ký giao dịch bảo đảm / Hợp đồng - ' + soDK + '</div><div class="hs-p">Biện pháp bảo đảm · Thế chấp</div></div>';
  }
  function veCTCCTT(tt, x) {
    var r = x.r, xong = r.tt === 'Hoàn thành'; TEP = {};
    var ttin = nhom(xong ? 'Thông tin chung' : 'Thông tin hồ sơ', [kv('Mã hồ sơ', r.ma)].concat(xong ? [kv('Người yêu cầu', NGUOI)] : []).concat([kv('Thời điểm đăng ký', gio(r.ngay)), kv('Nguồn tiếp nhận', 'Trực tuyến')]));
    var yc = nhom(xong ? 'Khối tra cứu' : 'Thông tin yêu cầu cung cấp thông tin', (xong ? ['Số đăng ký', 'Bên bảo đảm', 'Số khung'].map(function (c) { return dong({ trai: '<span class="ck"><i class="' + (c === r.tc ? 'fa-solid fa-circle-dot' : 'fa-regular fa-circle') + '"></i></span>', chu: c, phu: c === r.tc ? r.gt : '', chev: false }); }) : [kv('Tiêu chí yêu cầu', r.tc), kv('Dữ liệu đã nhập', r.gt)])
      .concat(!xong && r.tra && (r.tt === 'Chờ ký' || r.tt === 'Bị từ chối') ? [kv('Thời điểm tra cứu', gio(r.tra))] : []));
    var xl = r.tt === 'Bị từ chối' ? muc('Thông tin xử lý', 'fa-gears') + '<div class="card" style="border-left:4px solid #DC2626"><div class="hs-p">Lý do từ chối</div><div style="color:var(--red);font-size:15px;line-height:20px;margin-top:2px">' + r.ly + '</div></div>'
      : r.tt === 'Chờ ký' ? nhom('Thông tin xử lý', [kv('Thời điểm trình ký', gio(r.trinh))]) : r.tt === 'Chờ duyệt' ? ghiNho('Yêu cầu đang chờ Cán bộ nghiệp vụ kiểm tra và duyệt.') : '';
    var tt4 = xong ? nhom('Thông tin thanh toán', [kv('Số tiền đã thanh toán', tien(r.phi) + ' VNĐ'), kv('Mã giao dịch thanh toán', r.gd), kv('Số biên lai', r.bl), kv('Thời điểm thanh toán', gio(r.luc)), kv('Trạng thái thanh toán', 'Thanh toán thành công'),
      dongTepX('Xem/In biên lai', 'Bien_lai_' + r.bl + '.pdf', 'BIÊN LAI THU PHÍ, LỆ PHÍ ĐIỆN TỬ', 'Biên lai điện tử của giao dịch thanh toán', false)])
      : nhom('Thông tin thanh toán', [kv('Số tiền phải thanh toán', tien(r.phi) + ' VNĐ')]);
    var kq = xong ? muc('Kết quả tra cứu', 'fa-list-check') + nhom('', [kv('Thời điểm tra cứu', gio(r.tra)), kv('Tiêu chí tra cứu thực tế', r.tc), kv('Dữ liệu đầu vào tra cứu', r.gt)]) +
      '<div class="r-p" style="margin:10px 2px 6px">Tổng số hồ sơ phù hợp: <b style="color:var(--label)">' + (r.kq ? 1 : 0) + '</b></div>' +
      (r.kq ? theKQ(r.kq) : '<div class="note"><i class="fa-solid fa-circle-info"></i><span>Kết quả thông tin bạn tra cứu: Chưa được đăng ký hoặc hiệu lực của đăng ký đối với thông tin không còn.</span></div>') +
      nhom('Văn bản kết quả', [dongTepX('Văn bản cung cấp thông tin (Mẫu số 10d)', 'Mau_so_10d_' + r.ma + '.pdf', 'VĂN BẢN CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM BẰNG ĐỘNG SẢN, CÂY HẰNG NĂM, CÔNG TRÌNH TẠM', 'PDF đã ký số · 212 KB', true)]) : '';
    return khung({ nav: nav({ tieuDe: 'Chi tiết yêu cầu', lui: 'Hồ sơ' }),
      body: theTT({ tt: r.tt, ma: r.ma, phu: 'Yêu cầu cung cấp thông tin · Trạng thái hồ sơ: ' + r.tt, ic: IC_TT[r.tt] }) +
        (xong ? '<div class="note"><i class="fa-solid fa-circle-check" style="color:var(--green)"></i><span>Kết quả xử lý: Hồ sơ đã hoàn thành việc cung cấp thông tin có xác nhận của cơ quan đăng ký.</span></div>' : '') +
        ttin + yc + xl + (r.tt === 'Chờ thanh toán' || xong ? tt4 : '') + kq,
      duoi: r.tt === 'Chờ thanh toán' ? btn('Thanh toán', 'f', 'fa-credit-card') : xong ? btn('Tải file', 't', 'fa-download') + btn('Xem file', 'f', 'fa-file-pdf') : '' });
  }

  /* ---------- Chi tiết yêu cầu cung cấp bản sao (II.10-07) ---------- */
  function veCTBS(tt, x) {
    var r = x.r, xong = r.tt === 'Hoàn thành' || r.tt === 'Bị từ chối'; TEP = {};
    var ttin = [kv('Mã hồ sơ', r.ma), kv('Trạng thái', tag(r.tt)), kv('Thời điểm đăng ký', r.ngay), kv('Số đăng ký', r.soDK), kv('Cơ quan tiếp nhận', 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hà Nội'), kv('Loại cung cấp bản sao', r.lbs)];
    if (r.sl) ttin.push(kv('Số lượng bản sao', r.sl + ' bản'));
    ttin.push(kv(xong ? 'Người yêu cầu' : 'Người tạo', NGUOI));
    var xl = '';
    if (r.tt === 'Chờ thanh toán') xl = nhom('Thông tin xử lý', [kv('Số tiền phải thanh toán', tien(r.phi) + ' VNĐ')]);
    if (r.tt === 'Chờ duyệt') xl = ghiNho('Yêu cầu đang chờ Cán bộ nghiệp vụ kiểm tra và duyệt.');
    if (r.tt === 'Chờ ký') xl = nhom('Thông tin xử lý', [kv('Thời điểm duyệt', r.duyet), kv('Người duyệt', r.nguoiDuyet), kv('Thời điểm trình ký', r.trinh), kv('Thời điểm thanh toán', r.luc), kv('Số tiền đã thanh toán', tien(r.phi) + ' VNĐ')]);
    if (r.tt === 'Đã duyệt - chờ trả kết quả') xl = nhom('Thông tin xử lý', [kv('Thời điểm ký duyệt', r.ky), kv('Người ký duyệt', r.nguoiKy), kv('Số tiền đã thanh toán', tien(r.phi) + ' VNĐ')]) +
      '<div class="note"><i class="fa-solid fa-box-archive"></i><span>Bản sao giấy của bạn đã được phê duyệt và đang được chuẩn bị. Vui lòng đến Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hà Nội hoặc theo hình thức nhận đã đăng ký để nhận bản sao.</span></div>' +
      muc('Thông tin chi tiết hồ sơ gốc', 'fa-file-lines') + theKQ(r.soDK).replace('Hồ sơ 1 ', '');
    var tc = r.tt === 'Bị từ chối' ? muc('Thông tin từ chối', 'fa-circle-xmark') + '<div class="card" style="border-left:4px solid #DC2626"><div class="hs-p">Lý do từ chối</div><div style="color:var(--red);font-size:15px;line-height:20px;margin-top:2px">' + r.tc.ly + '</div></div>' +
      nhom('', [kv('Người từ chối', r.tc.nguoi), kv('Thời điểm từ chối', r.tc.luc), kv('Lãnh đạo ký văn bản từ chối', r.tc.ld)].concat(r.tc.tep ? [dongTepX('Tài liệu đính kèm lý do từ chối', r.tc.tep, 'TÀI LIỆU ĐÍNH KÈM LÝ DO TỪ CHỐI', 'PDF · 96 KB', false)] : []).concat([dongTepX('Văn bản từ chối đã ký', 'Van_ban_tu_choi_' + r.ma + '.pdf', 'THÔNG BÁO TỪ CHỐI CUNG CẤP BẢN SAO', 'PDF đã ký số · 158 KB', true)])) : '';
    var hoan = r.tt === 'Hoàn thành' ? nhom('Thông tin thanh toán', [kv('Số tiền đã thanh toán', tien(r.phi) + ' VNĐ'), kv('Mã giao dịch thanh toán', r.gd), kv('Số biên lai', r.bl), kv('Thời điểm thanh toán', r.luc)]) +
      muc('Kết quả tra cứu', 'fa-list-check') + theKQ(r.soDK).replace('Hồ sơ 1 ', '') +
      (r.lbs === 'Bản sao điện tử' ? nhom('Văn bản kết quả', [dongTepX('Bản sao văn bản chứng nhận', 'Ban_sao_' + r.ma + '.pdf', 'BẢN SAO VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM', 'PDF đã ký số · 238 KB', true)]) : '') : '';
    return khung({ nav: nav({ tieuDe: 'Chi tiết yêu cầu', lui: 'Hồ sơ' }),
      body: theTT({ tt: r.tt, ma: r.ma, phu: 'Yêu cầu cung cấp bản sao · ' + r.lbs, ic: IC_TT[r.tt] }) +
        (r.tt === 'Hoàn thành' ? '<div class="note"><i class="fa-solid fa-circle-check" style="color:var(--green)"></i><span>Kết quả xử lý: Hồ sơ đã hoàn thành việc cấp bản sao văn bản chứng nhận đăng ký biện pháp bảo đảm.</span></div>' : '') +
        nhom(xong ? 'Thông tin yêu cầu cung cấp bản sao' : 'Thông tin hồ sơ', ttin) + xl + tc + hoan,
      duoi: r.tt === 'Chờ thanh toán' ? btn('Thanh toán', 'f', 'fa-credit-card') : r.tt === 'Hoàn thành' && r.lbs === 'Bản sao điện tử' ? btn('Tải file', 't', 'fa-download') + btn('Xem file', 'f', 'fa-file-pdf') : '' });
  }
  function veCT(tt, macDinh, chiKieu) {
    var x = dangXem(tt, macDinh, chiKieu); capNhatSauTT(tt);
    return x.k === 'cctt' ? veCTCCTT(tt, x) : x.k === 'bs' ? veCTBS(tt, x) : veCTPDK(tt, x);
  }
  function fileKQ(x) { var r = x.r; return x.k === 'cctt' ? ['Mau_so_10d_' + r.ma + '.pdf', 'VĂN BẢN CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM BẰNG ĐỘNG SẢN, CÂY HẰNG NĂM, CÔNG TRÌNH TẠM'] : ['Ban_sao_' + r.ma + '.pdf', 'BẢN SAO VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM']; }
  function bamYC(macDinh, chiKieu) {
    function x() { return dangXem(MB.tt, macDinh, chiKieu); }
    return [
      ['.bb .btn', '?Thanh toán', function () { var y = x(); thanhToan(y.r, y.k); }, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến'],
      ['.bb .btn', '?Xem file', function () { var f = fileKQ(x()); MB.xemTep(f[0], { tieuDe: f[1], ky: true }); }, '«Xem file»', 'xem văn bản kết quả PDF đã ký'],
      ['.bb .btn', '?Tải file', function () { var y = x(); MB.bao(y.k === 'cctt' ? 'Đang tải xuống tệp tin PDF Mẫu số 10d của hồ sơ ' + y.r.ma + '...' : 'Đã tải bản sao chứng nhận của yêu cầu ' + y.r.ma + '.'); }, '«Tải file»', 'tải tệp PDF về máy'],
      ['.row.tep-x', '?', xemTepX, 'Dòng văn bản, biên lai', 'xem tệp PDF'],
      ['.hs-goc', '?', function (el) { MB.tt.kqHS = el.dataset.so; MB.di('II.11-07'); }, 'Thẻ hồ sơ trong kết quả', 'II.11-07 Chi tiết hồ sơ (dùng chung với Tra cứu)']
    ];
  }

  /* ---------- Thanh toán nhiều hồ sơ (II.10-04, II.10-05) ---------- */
  function veNhieu(tt) {
    var ds = D(tt).pdk.filter(function (r) { return r.tt === 'Chờ thanh toán'; }).sort(function (a, b) { return soNgay(a.ngay) - soNgay(b.ngay); });
    var chon = tt.chonTT || {};
    var tong = 0, n = 0; ds.forEach(function (r) { if (chon[r.ma]) { n++; tong += r.phi; } });
    return khung({ nav: nav({ tieuDe: 'Thanh toán nhiều hồ sơ', lui: 'Hồ sơ' }),
      body: ghiNho('Chọn từ 02 hồ sơ trở lên ở trạng thái Chờ thanh toán.') +
        '<div class="grp">' + dong({ trai: oTich('', n === ds.length && n > 0), chu: 'Chọn tất cả', phu: ds.length + ' hồ sơ chờ thanh toán', chev: false, cls: 'chon-all' }) + '</div><div style="height:10px"></div>' +
        '<div class="grp">' + ds.map(function (r) {
          return dong({ trai: oTich('', !!chon[r.ma]), chu: r.soDK || r.ma, phu: r.loai + ' · ' + r.ben[0].ten + '<br>Thời điểm đăng ký ' + r.ngay, gt: '<b style="color:var(--label)">' + tien(r.phi) + '</b>', chev: false, cls: 'chon-hs' }).replace('class="row', 'data-ma="' + r.ma + '" class="row');
        }).join('') + '</div><div class="gf">Đơn vị tính: VNĐ</div>' +
        '<div class="tien" style="margin-top:12px"><div class="r-p tt-n">Đã chọn: ' + n + ' hồ sơ</div><div class="tien-s tt-s">' + tien(tong) + ' VNĐ</div><div class="r-p">Tổng tiền thanh toán</div></div>' +
        '<div class="er tt-loi" style="display:none"><i class="fa-solid fa-circle-exclamation"></i> <span></span></div>',
      duoi: btn('Hủy', 't') + btn('Thanh toán', 'f', 'fa-credit-card') });
  }
  function demNhieu(scr) {
    var tong = 0, n = 0, all = scr.querySelectorAll('.chon-hs');
    [].forEach.call(all, function (row) { var on = !!row.querySelector('.fa-square-check'), r = timMa(MB.tt, row.dataset.ma).r; (MB.tt.chonTT = MB.tt.chonTT || {})[r.ma] = on; if (on) { n++; tong += r.phi; } });
    scr.querySelector('.tt-n').textContent = 'Đã chọn: ' + n + ' hồ sơ'; scr.querySelector('.tt-s').textContent = tien(tong) + ' VNĐ';
    var a = scr.querySelector('.chon-all .ck i'); a.className = n === all.length && n ? 'fa-solid fa-square-check' : 'fa-regular fa-square';
    if (n >= 2) scr.querySelector('.tt-loi').style.display = 'none';
    return { n: n, tong: tong };
  }
  function veKQNhieu(tt) {
    var ds = (tt.ttNhieu || ['DK-2026-00892', 'DK-2026-00897']).map(function (ma) { var x = timMa(tt, ma); return x ? x.r : null; }).filter(Boolean);
    var tong = ds.reduce(function (s, r) { return s + r.phi; }, 0), pin = ['7315', '2468', '9154', '3087'];
    return khung({ nav: nav({ tieuDe: 'Kết quả thanh toán', lui: 'Hồ sơ' }),
      body: '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t" style="color:var(--green)">THANH TOÁN THÀNH CÔNG</div>' +
        '<div class="c-p">Cảm ơn Quý khách đã sử dụng dịch vụ của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước. Các hồ sơ dưới đây đã được thanh toán và chuyển sang trạng thái Chờ duyệt. Biên lai điện tử và Mã PIN được gửi tới email của Quý khách.</div>' +
        nhom('', [kv('Mã giao dịch', 'VNP14751203'), kv('Thời gian thanh toán', '22/12/2026 10:12:45'), kv('Tổng tiền', '<b>' + tien(tong) + ' VNĐ</b>')]) +
        '<div class="gh">Danh sách hồ sơ đã thanh toán</div>' + ds.map(function (r, i) {
          return '<div class="card vien v-info kq-hs" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + (r.soDK || r.ma) + '</span>' + tag('Chờ duyệt') + '</div><div class="hs-l">' + r.loai + '</div>' +
            '<div class="hs-p">Lệ phí ' + tien(r.phi) + ' VNĐ · Mã PIN ' + (r.loai === 'Đăng ký lần đầu' ? pin[i % 4] : '—') + '</div><div class="hs-p" style="margin-top:4px"><span class="lk"><i class="fa-solid fa-receipt"></i> Xem biên lai</span></div></div>';
        }).join(''),
      duoi: btn('Đóng', 'f') });
  }

  MB.phan({
    ma: 'II.10', ten: 'Quản lý yêu cầu đăng ký đã thực hiện',
    uc: [['UC315', 'Tra cứu hồ sơ đăng ký BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)'],
      ['UC319', 'Tra cứu hồ sơ đăng ký BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt'],
      ['UC323', 'Tra cứu hồ sơ đăng ký BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản'],
      ['UC327', 'Tra cứu hồ sơ đăng ký BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...)'],
      ['UC331', 'Tra cứu hồ sơ đăng ký BPBĐ bằng Cây hằng năm, công trình tạm'],
      ['UC335', 'Tra cứu hồ sơ đăng ký BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ'],
      ['UC339', 'Tra cứu hồ sơ đăng ký BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung'],
      ['UC343', 'Tra cứu hồ sơ đăng ký BPBĐ bằng các loại Hợp đồng'],
      ['UC355', 'Nhận kết quả hồ sơ đăng ký giao dịch bảo đảm'],
      ['UC356', 'Nhận kết quả yêu cầu cung cấp thông tin về giao dịch bảo đảm']],
    nguon: ['SRS Quản lý yêu cầu đã đăng ký - Phiếu đăng ký (Tab Phiếu đăng ký, Xem chi tiết, Popup Thanh toán nhiều hồ sơ, Popup Kết quả thanh toán nhiều hồ sơ)',
      'SRS Quản lý yêu cầu cung cấp bản sao (MH01, MH02)', 'SRS Quản lý yêu cầu cung cấp thông tin (MH01, MH02)',
      'Website khách hàng: HomePage_KH.html (Quản lý yêu cầu đã đăng ký), WebKH_Phieu_Dang_ky_Xem_Chi_Tiet.html, danh_sach_yeu_cau_cctt_main.html'],
    ghi: ['Tab «Hồ sơ» gộp 3 tab của Website (Phiếu đăng ký, Yêu cầu cung cấp bản sao, Yêu cầu cung cấp thông tin) thành nút phân đoạn; lọc nhanh trạng thái bằng dải nút; bộ lọc đầy đủ của SRS đặt trong bảng trượt mở từ nút lọc.',
      'Lưới dạng cây (hồ sơ gốc và dòng con) của Website chuyển thành thẻ, mỗi Phiếu đăng ký một thẻ; quan hệ gốc, con xem ở «Lịch sử phiên bản» trong màn chi tiết.',
      'Nhận MB.tt.locTT từ Trang chủ (II.03) để lọc sẵn trạng thái; nhận MB.tt.hoSo từ phần khác để mở chi tiết, hồ sơ chưa có trong dữ liệu mẫu được thêm vào danh sách.',
      'Sau khi thanh toán một hồ sơ, phần Thanh toán (TT) cần đặt MB.tt.thanhToan.xong = 1 khi giao dịch thành công thì chi tiết hồ sơ mới chuyển sang Chờ duyệt.',
      'Cần BA xác nhận: SRS không có thao tác «Bổ sung hồ sơ», «Rút yêu cầu», «Sao chép hồ sơ» cho khách hàng; bản dựng thử không dựng các thao tác này.',
      'Cần BA xác nhận: hồ sơ Chờ thanh toán đã có Số đăng ký chưa (SRS Thanh toán nhiều hồ sơ hiển thị cột Số đăng ký; Trang chủ để trống). Bản dựng thử hiển thị Mã hồ sơ khi chưa có Số đăng ký.',
      'Cần BA xác nhận: SRS Tab Phiếu đăng ký tham chiếu «Danh mục Loại trường hợp đăng ký [DM_01]» nhưng danh mục chung DM_01 là Loại hình giao dịch; bộ lọc dùng 6 giá trị theo Website.',
      'Lệ phí, mã giao dịch, số biên lai, Mã PIN là dữ liệu mẫu.'],
    man: [
      { ma: 'II.10-01', ten: 'Hồ sơ của tôi', uc: UC8,
        ghi: ['Căn cứ: SRS Phiếu đăng ký mục Tab Phiếu đăng ký; SRS Bản sao MH01; SRS Cung cấp thông tin MH01. Gốc tab «Hồ sơ».',
          'Nút phân đoạn: Phiếu đăng ký, Bản sao, Cung cấp thông tin. Dải nút lọc nhanh theo đúng danh sách trạng thái của từng SRS (Phiếu đăng ký: Lưu nháp, Chờ thanh toán, Chờ duyệt, Chờ ký, Hoàn thành, Bị từ chối, Sai lệch thanh toán).',
          'Nút lọc mở bảng trượt đủ tiêu chí SRS; chọn Loại tài sản thì hiện thêm khối lọc đặc thù (Tên phương tiện, Số khung, Số máy, Biển số...) đáp ứng các UC tra cứu hồ sơ theo từng loại tài sản. Từ ngày lớn hơn Đến ngày báo [MSG-ERR-VAL-007]; ngày lớn hơn ngày hiện tại báo «Thời gian tìm kiếm không được lớn hơn ngày hiện tại». Không có kết quả: [MSG-INF-SYS-001].',
          'Khi lọc theo một Loại tài sản, thẻ Phiếu đăng ký hiện thêm các trường đặc thù của loại đó (SRS: Cột mở rộng theo Loại tài sản). Yêu cầu cung cấp thông tin đổi được thứ tự sắp xếp theo Thời điểm đăng ký (SRS chức năng 8).',
          'Thẻ hồ sơ có vạch màu theo trạng thái; nút trên thẻ: «Thanh toán» (Chờ thanh toán), «Cập nhật» (Lưu nháp), «Xem file» (yêu cầu Hoàn thành có tệp kết quả).',
          'Thanh «Thanh toán nhiều hồ sơ» luôn hiển thị ở Phiếu đăng ký; dưới 02 hồ sơ Chờ thanh toán thì chỉ hiện câu ghi chú, không bấm được (SRS chức năng 8).',
          'Số hồ sơ Chờ thanh toán trong dữ liệu mẫu là 2 để minh họa thanh toán nhiều hồ sơ; Trang chủ (II.03) đang ghi 1.',
          'Nút ba chấm (bổ sung theo giao dịch «Kết xuất kết quả tra cứu hồ sơ … ra file» của 8 UC tra cứu theo loại tài sản trong danh sách UC v4; Website và SRS chưa có): «Kết xuất Excel», «Kết xuất PDF» danh sách đang hiển thị theo nút phân đoạn, dải trạng thái và bộ lọc (kể cả lọc theo Loại tài sản). Tệp tạo xong mở bảng chia sẻ của điện thoại (Lưu về máy, In, Gửi qua ứng dụng khác). Danh sách rỗng: hộp thông báo «Không có dữ liệu để kết xuất.».',
          'Cần khách hàng xác nhận: định dạng tệp (Excel, PDF hay cả hai) và các cột của tệp kết xuất. Bản dựng thử giả định các cột như thông tin trên thẻ hồ sơ (Mã hồ sơ, Số đăng ký, Loại đăng ký, Bên bảo đảm, Thời điểm đăng ký, Trạng thái).'],
        ve: veDS,
        bam: [
          ['.nv-r .ni', null, function (el, i) {
            if (i === 1) {
              MB.hanhDong(['Danh sách phiếu đăng ký', 'Danh sách yêu cầu cung cấp bản sao', 'Danh sách yêu cầu cung cấp thông tin'][(MB.tt.loc10 || { seg: 0 }).seg || 0], [
                ['Kết xuất Excel', 'fa-file-excel', function () { ketXuat('xlsx'); }],
                ['Kết xuất PDF', 'fa-file-pdf', function () { ketXuat('pdf'); }]]);
              return;
            }
            moLoc(MB.tt, kCua());
          }, 'Nút lọc, nút ba chấm', 'bảng trượt Bộ lọc tìm kiếm; Kết xuất Excel, Kết xuất PDF'],
          ['.canh', '?', function () { MB.tt.chonTT = {}; MB.di('II.10-04'); }, 'Thanh «Thanh toán nhiều hồ sơ»', 'II.10-04 Thanh toán nhiều hồ sơ'],
          ['.ghi-nho .lk', '?Xóa bộ lọc', function () { var k = kCua(); xoaLoc(MB.tt, k); MB.nhay('II.10-01'); if (k === 'bs') MB.bao('Đã xóa bộ lọc yêu cầu cung cấp bản sao.'); }, '«Xóa bộ lọc»', 'đưa bộ lọc về mặc định'],
          ['.sap', '?', function () { MB.tt.sapCT = !MB.tt.sapCT; MB.ve(); }, 'Dòng sắp xếp (Cung cấp thông tin)', 'đổi thứ tự theo Thời điểm đăng ký'],
          ['.hs-nut .btn', '?', function (el) {
            var x = timMa(MB.tt, el.closest('.card').querySelector('.hs-m').textContent.trim()), t = el.textContent.trim();
            if (t === 'Thanh toán') thanhToan(x.r, x.k); else if (t === 'Cập nhật') capNhat(x.r); else { var f = fileKQ(x); MB.xemTep(f[0], { tieuDe: f[1], ky: true }); }
          }, 'Nút trên thẻ (Thanh toán, Cập nhật, Xem file)', 'TT-01, màn cập nhật hoặc xem tệp'],
          ['.card.vien', '?', function (el) { moChiTiet(el.querySelector('.hs-m').textContent.trim()); }, 'Thẻ hồ sơ', 'II.10-02, II.10-06 hoặc II.10-07 Chi tiết']
        ],
        sau: function (scr, tt) {
          var sg = scr.querySelector('.dau .seg'), ch = scr.querySelector('.body .chips');
          sg.addEventListener('mb-doi', function (e) { tt.loc10 = { seg: e.detail, tt: 'Tất cả' }; MB.nhay('II.10-01'); });
          ch.addEventListener('mb-doi', function (e) { var L = tt.loc10 || { seg: 0 }; tt.loc10 = { seg: L.seg || 0, tt: ttHS(tt, KSEG[L.seg || 0])[e.detail] }; MB.nhay('II.10-01'); });
        } },

      { ma: 'II.10-02', ten: 'Chi tiết hồ sơ', uc: UC8 + ', UC355', cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Phiếu đăng ký mục Phiếu đăng ký - Xem chi tiết. Đọc MB.tt.hoSo; chưa có thì mở hồ sơ mẫu DK-2026-00871 (Hoàn thành). Hồ sơ là Yêu cầu cung cấp thông tin hoặc bản sao thì vẽ như II.10-06, II.10-07.',
          'Mở đầu bằng thẻ trạng thái; khối Thông tin hồ sơ (Loại đăng ký, Số đăng ký, Thời điểm đăng ký, Thời điểm có hiệu lực, Trạng thái, Số đăng ký lần đầu khi không phải Đăng ký lần đầu); khối chi tiết chỉ đọc theo màn Review của nghiệp vụ.',
          'Hoàn thành: «Văn bản kết quả» PDF đã ký số, xem toàn màn, lưu, in, chia sẻ (nhận kết quả hồ sơ, UC355).',
          'Lịch sử phiên bản chỉ hiện khi hồ sơ gốc có từ 2 phiên bản; chạm một phiên bản để xem; «Lọc» theo Số đăng ký, Loại đăng ký, Từ ngày, Đến ngày; «Kết quả PDF» ở phiên bản Hoàn thành. Quá 10 phiên bản thì có «Xem thêm» (mỗi lần thêm 10) và «Thu gọn» (dữ liệu mẫu chưa tới 10).',
          'Thanh nút theo trạng thái: Lưu nháp có «Xóa» (hộp «Xác nhận xóa hồ sơ», «Hủy bỏ», «Đồng ý») và «Cập nhật»; Chờ thanh toán có «Thanh toán» (MB.tt.thanhToan, TT-01); Hoàn thành có «Thao tác khác» khi còn thao tác hợp lệ. Bị từ chối không xóa được.',
          '«Thao tác khác» theo SRS: Đăng ký thay đổi, Thông báo xử lý tài sản, Xóa đăng ký (hồ sơ gốc, không có hồ sơ liên quan đang xử lý theo [BR-DK-022], chưa xóa đăng ký, chưa có thông báo theo [BR-DK-023]); Thay đổi thông báo, Xóa thông báo (thông báo lần đầu); Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao. Đặt MB.tt.hoSoGoc rồi sang II.05-01, II.09-01, II.06-01, II.07-01, II.08-01; thay đổi, xóa thông báo đặt thêm MB.tt.loaiTB.',
          'Bổ sung cho mobile: biểu tượng sao chép Số đăng ký; dòng «Gửi yêu cầu hỗ trợ về hồ sơ này» (II.20-01) khi hồ sơ Bị từ chối hoặc Sai lệch thanh toán.'],
        ve: function (tt) { return veCT(tt, 'DK-2026-00871'); },
        bam: BAM_CT.concat(bamYC('DK-2026-00871')), sau: sauCT },

      { ma: 'II.10-03', ten: 'Bộ lọc tìm kiếm hồ sơ theo loại tài sản', uc: UC8, cha: 'II.10-01',
        ghi: ['Màn minh họa bảng trượt bộ lọc của Tab Phiếu đăng ký đang chọn Loại tài sản «Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung». Trong bấm thử, bảng này mở từ nút lọc ở II.10-01.',
          'Khối lọc động theo Loại tài sản (SRS mục I): xe có số khung (Tên phương tiện theo Danh mục Tên phương tiện [DM_41]: Mô tô, Ô tô, Xe máy chuyên dùng; Số khung; Số máy; Biển số); tàu cá, phương tiện thủy, đường sắt; quyền tài sản; hàng hóa luân chuyển, kho hàng (Địa chỉ kho hàng chỉ hiện khi chọn Kho hàng); chứng khoán (Thời điểm đăng ký tại VSDC); cây hằng năm và động sản khác (Mô tả).',
          'Đổi Loại hình giao dịch thì danh sách Loại Biện pháp/Loại HĐ đổi theo và đặt lại «Tất cả».',
          '«Tìm kiếm» báo «Tìm kiếm hoàn tất.»; «Xóa bộ lọc» đưa mọi tiêu chí về mặc định.'],
        ve: function (tt) {
          var mau = { f10: { pdk: { 'Loại tài sản': TS7[0], 'Số khung': 'RLHJF1840LY123456' } } };
          return phuLen(veDS({ ds10: D(tt) }), sheet({ tieuDe: 'Bộ lọc tìm kiếm', top: 64, noiDung: noiDungLoc(mau, 'pdk'), duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f') }));
        },
        bam: [['.sh-l', '?', 'lui', '«Hủy bỏ»'], ['.sh-h .fa-xmark', '?', 'lui', 'Nút đóng'],
          ['.sh-f .btn', 'Tìm kiếm', function () { var g = MB.$('.sheet'); if (!apLoc(g, MB.tt, 'pdk')) return; MB.tt.loc10 = { seg: 0, tt: MB.tt.loc10.tt }; MB.nhay('II.10-01'); MB.bao('Tìm kiếm hoàn tất.'); }, '«Tìm kiếm»', 'II.10-01 danh sách đã lọc'],
          ['.sh-f .btn', 'Xóa bộ lọc', function () { xoaLoc(MB.tt, 'pdk'); MB.tt.loc10 = { seg: 0, tt: 'Tất cả' }; MB.nhay('II.10-01'); }, '«Xóa bộ lọc»', 'II.10-01']],
        sau: function (scr) { ganLoc(scr.querySelector('.sheet')); } },

      { ma: 'II.10-04', ten: 'Thanh toán nhiều hồ sơ', cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Phiếu đăng ký mục Popup Thanh toán nhiều hồ sơ, quy tắc [BR-PAY-005]. Website là popup; mobile là màn riêng.',
          'Danh sách mọi Phiếu đăng ký Chờ thanh toán của tài khoản, không phụ thuộc bộ lọc, sắp xếp theo thời điểm đăng ký tăng dần; chạm dòng hoặc ô đánh dấu để chọn; «Chọn tất cả».',
          'Khối tổng hợp «Đã chọn: [n] hồ sơ», «Tổng tiền thanh toán» cập nhật ngay khi chọn.',
          'TH1 chọn ít hơn 02 hồ sơ: [MSG-ERR-PAY-006] «Vui lòng chọn ít nhất 02 hồ sơ để thanh toán nhiều hồ sơ.». TH2 hồ sơ không còn Chờ thanh toán: [MSG-ERR-PAY-007] (không minh họa).',
          'Hợp lệ: đặt MB.tt.thanhToan (sau: II.10-05) rồi sang TT-01. «Hủy»: quay lại, không tạo giao dịch.'],
        ve: veNhieu,
        bam: [
          ['.chon-all', null, function () { var all = MB.$$('.chon-hs'), on = MB.$$('.chon-hs .fa-square-check').length < all.length; all.forEach(function (r) { r.querySelector('.ck i').className = on ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; }); demNhieu(MB.scr()); }, '«Chọn tất cả»', 'chọn hoặc bỏ chọn mọi hồ sơ'],
          ['.chon-hs', '?', function (el) { var i = el.querySelector('.ck i'); i.className = i.classList.contains('fa-square-check') ? 'fa-regular fa-square' : 'fa-solid fa-square-check'; demNhieu(MB.scr()); }, 'Dòng hồ sơ', 'chọn hoặc bỏ chọn'],
          ['.bb .btn', 'Hủy', 'lui', '«Hủy»'],
          ['.bb .btn', 'Thanh toán', function () {
            var k = demNhieu(MB.scr()), loi = MB.$('.tt-loi');
            if (k.n < 2) { loi.querySelector('span').textContent = 'Vui lòng chọn ít nhất 02 hồ sơ để thanh toán nhiều hồ sơ.'; loi.style.display = ''; loi.scrollIntoView({ block: 'center' }); return; }
            MB.tt.ttNhieu = Object.keys(MB.tt.chonTT).filter(function (m) { return MB.tt.chonTT[m]; });
            MB.tt.thanhToan = { loai: 'Thanh toán nhiều hồ sơ', ma: MB.tt.ttNhieu.join(', '), phi: k.tong, sau: 'II.10-05' };
            MB.di('TT-01');
          }, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến (một giao dịch)']
        ],
        sau: function (scr) {
          scr.querySelector('.body').addEventListener('mb-doi', function (e) {
            var tat = e.target.closest && e.target.closest('.chon-all');
            if (tat) [].forEach.call(scr.querySelectorAll('.chon-hs .ck i'), function (i) { i.className = e.detail ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; });
            demNhieu(scr);
          });
        } },

      { ma: 'II.10-05', ten: 'Kết quả thanh toán nhiều hồ sơ', cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Phiếu đăng ký mục Popup Kết quả thanh toán nhiều hồ sơ. Mở sau khi Cổng thanh toán trả kết quả thành công (MB.tt.thanhToan.sau).',
          'Hiển thị Mã giao dịch, Thời gian thanh toán, Tổng tiền; mỗi hồ sơ: Số đăng ký, Loại đăng ký, Lệ phí, Mã PIN (chỉ Đăng ký lần đầu và Thông báo xử lý tài sản bảo đảm lần đầu cho tài sản chưa đăng ký), trạng thái Chờ duyệt, «Xem biên lai».',
          'Biên lai chưa phát hành: [MSG-WRN-PAY-001] «Biên lai điện tử chưa được phát hành. Vui lòng thử lại sau.». «Đóng»: về danh sách đã tải lại.'],
        ve: veKQNhieu,
        bam: [
          ['.kq-hs .lk', '?', function (el) { var ma = el.closest('.kq-hs').dataset.ma; MB.xemTep('Bien_lai_' + ma + '.pdf', { tieuDe: 'BIÊN LAI THU PHÍ, LỆ PHÍ ĐIỆN TỬ', ky: false }); }, '«Xem biên lai»', 'xem biên lai điện tử'],
          ['.card.vien', '?', function (el) { moChiTiet(el.dataset.ma); }, 'Thẻ hồ sơ đã thanh toán', 'II.10-02 Chi tiết hồ sơ'],
          ['.bb .btn', 'Đóng', function () { MB.tt.loc10 = { seg: 0, tt: 'Tất cả' }; MB.nhay('II.10-01'); }, '«Đóng»', 'II.10-01 Hồ sơ của tôi']
        ],
        sau: function (scr, tt) {
          if (!tt.ttNhieu || tt.daGhiNhieu === tt.ttNhieu.join()) return;
          tt.ttNhieu.forEach(function (ma) { var x = timMa(tt, ma); if (x) { x.r.tt = 'Chờ duyệt'; x.r.daTT = 1; } });
          tt.daGhiNhieu = tt.ttNhieu.join();
        } },

      { ma: 'II.10-06', ten: 'Chi tiết yêu cầu cung cấp thông tin', uc: 'UC356', cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Quản lý yêu cầu cung cấp thông tin MH02. Đọc MB.tt.hoSo; chưa có thì mở hồ sơ mẫu CCTT-20261209-000152 (Hoàn thành). Dữ liệu yêu cầu thống nhất với phần II.07.',
          'Chờ thanh toán, Chờ duyệt, Chờ ký, Bị từ chối: khối Thông tin hồ sơ, Thông tin yêu cầu, Thông tin xử lý (Lý do từ chối khi Bị từ chối; Thời điểm trình ký khi Chờ ký), Thông tin thanh toán.',
          'Hoàn thành (nhận kết quả, UC356): thông báo «Kết quả xử lý: Hồ sơ đã hoàn thành việc cung cấp thông tin có xác nhận của cơ quan đăng ký.», Thông tin chung, Khối tra cứu, Kết quả tra cứu (Tổng số hồ sơ phù hợp, thẻ hồ sơ chạm để xem chi tiết II.11-07), Thông tin thanh toán, «Xem/In biên lai», văn bản Mẫu số 10d.',
          '«Thanh toán»: kiểm trạng thái, đổi trạng thái thì báo [MSG-ERR-DK-005]; hợp lệ sang TT-01. «Tải file» báo «Đang tải xuống tệp tin PDF Mẫu số 10d của hồ sơ [Mã hồ sơ]...».'],
        ve: function (tt) { return veCT(tt, 'CCTT-20261209-000152', 'cctt'); },
        bam: bamYC('CCTT-20261209-000152', 'cctt') },

      { ma: 'II.10-07', ten: 'Chi tiết yêu cầu cung cấp bản sao', cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Quản lý yêu cầu cung cấp bản sao MH02. Đọc MB.tt.hoSo; chưa có thì mở hồ sơ mẫu BS-20261220-000437 (Đã duyệt - chờ trả kết quả, bản sao giấy).',
          'Chờ thanh toán: Số tiền phải thanh toán; Chờ duyệt: «Yêu cầu đang chờ Cán bộ nghiệp vụ kiểm tra và duyệt.»; Chờ ký: Thời điểm duyệt, Người duyệt, Thời điểm trình ký, Thời điểm thanh toán, Số tiền đã thanh toán; Đã duyệt - chờ trả kết quả: Thời điểm ký duyệt, Người ký duyệt, hướng dẫn nhận bản sao giấy, Thông tin chi tiết hồ sơ gốc.',
          'Hoàn thành: thông báo kết quả, Thông tin thanh toán, Kết quả tra cứu, «Xem file», «Tải file» (chỉ bản sao điện tử; báo «Đã tải bản sao chứng nhận của yêu cầu [Mã hồ sơ].»). Bị từ chối: khối Thông tin từ chối, Văn bản từ chối đã ký.',
          'Chưa gắn UC trong phần này: tính năng lập yêu cầu bản sao thuộc phần II.08.'],
        ve: function (tt) { return veCT(tt, 'BS-20261220-000437', 'bs'); },
        bam: bamYC('BS-20261220-000437', 'bs') },

      { ma: 'II.10-08', ten: 'Chi tiết hồ sơ bị từ chối', uc: UC8 + ', UC355', cha: 'II.10-01',
        ghi: ['Trạng thái minh họa của II.10-02 với hồ sơ DK-2026-00865 (Đăng ký thay đổi, Bị từ chối), cùng hồ sơ trên Trang chủ.',
          'SRS TH8: hiển thị thêm khối «Lý do bị từ chối» (Lý do, Thời điểm từ chối, Người từ chối, Văn bản từ chối đã ký số). Hồ sơ Bị từ chối không có nút Xóa, Cập nhật.'],
        ve: function (tt) { return veCTPDK(tt, timMa(tt, 'DK-2026-00865')); },
        bam: BAM_CT, sau: sauCT },

      { ma: 'II.10-09', ten: 'Chi tiết hồ sơ đăng ký thay đổi, so sánh biến động', uc: UC8 + ', UC355', cha: 'II.10-01',
        ghi: ['Trạng thái minh họa của II.10-02 với hồ sơ DK-2026-00901 (Đăng ký thay đổi, Chờ duyệt).',
          'Có công tắc «Chỉ hiển thị vùng dữ liệu có biến động»: bật thì ẩn các khối không thay đổi so với phiên bản gần nhất đã có hiệu lực.',
          'Nhãn biến động: «Bổ sung mới» (xanh), «Sửa thông tin» (vàng, có biểu tượng lịch sử để xem giá trị trước đó), «Rút bớt» (đỏ). Trạng thái tài sản (Đang bảo đảm, Đang xử lý tài sản, Đã giải chấp, Đã hủy) hiện riêng, khác nhãn biến động.'],
        ve: function (tt) { return veCTPDK(tt, timMa(tt, 'DK-2026-00901')); },
        bam: BAM_CT, sau: sauCT }
    ]
  });
})();
