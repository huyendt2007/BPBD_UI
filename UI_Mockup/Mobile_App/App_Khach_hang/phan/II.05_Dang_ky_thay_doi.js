/* Phần II.05 Đăng ký thay đổi biện pháp bảo đảm - Ứng dụng Khách hàng.
   Căn cứ: SRS Đăng ký thay đổi BPBĐ (Dang_ky_thay_doi_BPBD.md, UC0025: MH01 Tra cứu hồ sơ, MH02 Nhập thông tin thay đổi, MH03 Xem trước thay đổi);
   SRS Đăng ký mới BPBĐ (Dang_ky_moi_BPBD.md: tiêu đề động, popup Tra cứu thông tin chủ thể, popup gửi tệp tin số khung, phương tiện);
   SRS Quản lý yêu cầu đã đăng ký - Phiếu đăng ký (Thao tác khác: kế thừa Số đăng ký, Số PIN);
   Website khách hàng: tra_cuu_goc_thay_doi.html, dang_ky_thay_doi_main.html. */
(function () {
  var UC8 = 'UC313, UC317, UC321, UC325, UC329, UC333, UC337, UC341';
  var NAY = 20261222;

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
  var DM02 = ['Thế chấp', 'Cầm cố', 'Bảo lưu quyền sở hữu', 'Đặt cọc', 'Ký cược', 'Ký quỹ'];
  var DM03 = ['Hợp đồng cho thuê tài chính', 'Hợp đồng thuê tài sản có thời hạn 1 năm trở lên', 'Hợp đồng chuyển giao quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác', 'Hợp đồng ký gửi'];
  var DM06 = ['Công dân Việt Nam', 'Tổ chức có đăng ký kinh doanh trong nước', 'Người nước ngoài', 'Tổ chức nước ngoài', 'Tổ chức khác', 'Người không quốc tịch cư trú tại Việt Nam'];
  var DM08 = ['Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', 'Trung tâm đăng ký, giao dịch tài sản tại TP Đà Nẵng', 'Trung tâm đăng ký, giao dịch tài sản tại TP HCM'];
  var DM12 = ['Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân', 'Bên bảo đảm là doanh nghiệp có ít hơn 10 nhân viên', 'Bên bảo đảm là doanh nghiệp có từ 10 đến 299 nhân viên', 'Bên bảo đảm là doanh nghiệp có từ 300 nhân viên hoặc nhiều hơn'];
  var DM41 = ['Mô tô', 'Ô tô', 'Xe máy chuyên dùng'];
  var NGUOI_YC = ['Bên bảo đảm', 'Bên nhận bảo đảm', 'Bên bảo đảm mới', 'Bên nhận bảo đảm mới', 'Quản tài viên/Doanh nghiệp quản lý, thanh lý tài sản', 'Chi nhánh của pháp nhân, người đại diện', 'Bên kế thừa bên bảo đảm, bên nhận bảo đảm'];
  var TRUONG_HOP = ['Chi nhánh của pháp nhân được pháp nhân giao nhiệm vụ thực hiện yêu cầu đăng ký', 'Người đại diện, đăng ký qua tài khoản của người được đại diện', 'Người đại diện, đăng ký qua tài khoản đăng ký trực tuyến của người đại diện'];
  var TEN_TL = ['Văn bản pháp nhân giao nhiệm vụ cho chi nhánh thực hiện chức năng của pháp nhân trong yêu cầu đăng ký', 'Văn bản có nội dung về đại diện'];
  var QUOC_GIA = ['Việt Nam', 'Hàn Quốc', 'Nhật Bản', 'Singapore', 'Hoa Kỳ'];
  var TINH = ['Thành phố Hà Nội', 'Thành phố Hồ Chí Minh', 'Thành phố Đà Nẵng', 'Thành phố Hải Phòng', 'Tỉnh Quảng Ninh', 'Tỉnh Hưng Yên'];
  var PHUONG = ['Phường Cửa Nam', 'Phường Cầu Giấy', 'Phường Đống Đa', 'Phường Láng', 'Phường Ô Chợ Dừa', 'Phường Thanh Xuân', 'Xã Đan Phượng', 'Xã Đông Anh'];
  var BEN = {
    'Thế chấp': ['Bên thế chấp', 'Bên nhận thế chấp'], 'Bảo lưu quyền sở hữu': ['Bên mua', 'Bên bán'], 'Cầm cố': ['Bên cầm cố', 'Bên nhận cầm cố'],
    'Đặt cọc': ['Bên đặt cọc', 'Bên nhận đặt cọc'], 'Ký cược': ['Bên ký cược', 'Bên nhận ký cược'], 'Ký quỹ': ['Bên ký quỹ', 'Bên có quyền trong ký quỹ'],
    'Hợp đồng cho thuê tài chính': ['Bên thuê tài chính', 'Bên cho thuê tài chính', 'Tài sản cho thuê tài chính'],
    'Hợp đồng thuê tài sản có thời hạn 1 năm trở lên': ['Bên thuê tài sản', 'Bên cho thuê tài sản', 'Tài sản thuê'],
    'Hợp đồng chuyển giao quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác': ['Bên chuyển giao quyền', 'Bên nhận chuyển giao quyền', 'Quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác được chuyển giao'],
    'Hợp đồng ký gửi': ['Bên nhận ký gửi', 'Bên ký gửi', 'Hàng hóa ký gửi']
  };

  /* Dữ liệu mẫu để xem các cảnh báo khi «Tiếp tục» ở phần Tài sản (TH4 đến TH7), giống phần II.04 */
  var KE_BIEN_SK = ['RLHJF1840LY000888'], KE_BIEN_SO = ['001088004567'], KHONG_CHINH_CHU = ['RLHJF1840LY777777'], VSDC = ['HPG', 'VNM', 'MWG'];
  var NGOAI_TQ = /tàu bay|tàu biển|quyền sử dụng đất|nhà ở|công trình xây dựng/i;

  /* ---------- Thông báo theo SRS (mã ghi ở thuyết minh, không hiện trên màn) ---------- */
  var MSG = {
    k001: 'Số đăng ký lần đầu hoặc Số PIN không chính xác. Vui lòng kiểm tra lại.',
    k002: 'Hồ sơ gốc chưa ở trạng thái Hoàn thành. Không thể thực hiện thao tác.',
    k003: 'Hồ sơ gốc đang bị tạm dừng/ngăn chặn giao dịch. Không thể thực hiện thao tác.',
    k004: 'Tồn tại hồ sơ liên quan chưa được phê duyệt hoàn thành. Vui lòng kiểm tra lại.',
    k018: 'Hồ sơ đã được xóa đăng ký. Không thể thực hiện thao tác.',
    k019: 'Hồ sơ đã bị hủy đăng ký toàn phần. Không thể thực hiện thao tác.',
    k021: 'Số đăng ký đã nhập là số đăng ký của Thông báo xử lý tài sản bảo đảm. Vui lòng nhập Số đăng ký lần đầu của hồ sơ biện pháp bảo đảm.',
    k023: 'Hồ sơ chưa có nội dung thay đổi so với phiên bản hiện hành. Vui lòng kiểm tra lại.'
  };
  /* Số đăng ký dùng để thử các trường hợp lỗi khi tra cứu (thống nhất với phần II.10) */
  var LOI_SO = { '1505156440': 'k002', '1505156437': 'k003', '1505156439': 'k004', '1505156436': 'k004', '1505156442': 'k018', '1505156443': 'k019', '1505156438-TBXL': 'k021' };
  /* Dữ liệu mẫu khớp Cơ sở dữ liệu Quốc gia về dân cư; chủ thể chọn từ bảng tra cứu được thêm vào đây */
  var DAN_CU = { '001192031234': 'NGUYỄN THỊ LAN', '001190027345': 'HOÀNG THU HÀ', '0105987421': 'CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG', '0109284756': 'CÔNG TY TNHH THƯƠNG MẠI MINH PHÁT' };

  /* ---------- Dữ liệu mẫu (thống nhất với II.03, II.10: hồ sơ 1505156435, 1505156436; với II.09: hồ sơ 1505156438 có thông báo xử lý) ---------- */
  function cd(ten, so, ngs, ct, px, tinh, csdl) { return { lct: DM06[0], ten: ten, so: so, ngs: ngs, qg: 'Việt Nam', tinh: tinh, px: px, ct: ct, csdl: csdl ? 1 : 0, bd: 'Đang bảo đảm' }; }
  function tc(ten, mst, ct, px, tinh) { return { lct: DM06[1], ten: ten, so: mst, qg: 'Việt Nam', tinh: tinh, px: px, ct: ct, bd: 'Đang bảo đảm' }; }
  function nb(ten, ct, px, tinh) { return { ten: ten, qg: 'Việt Nam', tinh: tinh, px: px, ct: ct, bd: 'Đang bảo đảm' }; }
  var LAN = cd('NGUYỄN THỊ LAN', '001192031234', '18/05/1992', 'Số 12 phố Tràng Thi', 'Phường Cửa Nam', 'Thành phố Hà Nội', 1);
  var PHUC = cd('LÊ VĂN PHÚC', '001089015673', '23/02/1989', 'Số 45 đường Nguyễn Trãi', 'Phường Thanh Xuân', 'Thành phố Hà Nội', 0);
  var HUNG = cd('PHẠM VĂN HÙNG', '001078006218', '12/08/1978', 'Thôn Thượng Thụy', 'Xã Đan Phượng', 'Thành phố Hà Nội', 0);
  var HAILONG = tc('CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG', '0105987421', 'Số 18 phố Lò Đúc', 'Phường Hai Bà Trưng', 'Thành phố Hà Nội');
  var MINHPHAT = tc('CÔNG TY TNHH THƯƠNG MẠI MINH PHÁT', '0109284756', 'Số 88 đường Láng', 'Phường Đống Đa', 'Thành phố Hà Nội');
  var BACHDANG = tc('CÔNG TY TNHH THỦY SẢN BẠCH ĐẰNG', '5701234567', 'Số 26 đường Bến Đoan', 'Phường Hồng Gai', 'Tỉnh Quảng Ninh');
  var ANPHU = tc('CÔNG TY TNHH NHỰA AN PHÚ', '0107654321', 'Lô B3, Khu công nghiệp Quang Minh', 'Xã Quang Minh', 'Thành phố Hà Nội');
  var HUNGPHAT = tc('CÔNG TY CỔ PHẦN THÉP HƯNG PHÁT', '0900123456', 'Lô C2, Khu công nghiệp Phố Nối A', 'Xã Như Quỳnh', 'Tỉnh Hưng Yên');
  var DONGANH = tc('CÔNG TY TNHH XÂY DỰNG ĐÔNG ANH', '0106789012', 'Số 15 đường Cao Lỗ', 'Xã Đông Anh', 'Thành phố Hà Nội');
  var FPT = nb('NGÂN HÀNG TMCP FPT - CHI NHÁNH HÀ NỘI', 'Số 10 phố Phạm Văn Bạch', 'Phường Cầu Giấy', 'Thành phố Hà Nội');
  var BIDV = nb('NGÂN HÀNG TMCP ĐẦU TƯ VÀ PHÁT TRIỂN VIỆT NAM - CHI NHÁNH HOÀN KIẾM', 'Số 35 Hàng Vôi', 'Phường Hoàn Kiếm', 'Thành phố Hà Nội');
  var FPT_TC = nb('CÔNG TY TNHH MỘT THÀNH VIÊN CHO THUÊ TÀI CHÍNH NGÂN HÀNG TMCP FPT', 'Tầng 8, số 10 phố Phạm Văn Bạch', 'Phường Cầu Giấy', 'Thành phố Hà Nội');
  var CQ_CSGT = 'Phòng Cảnh sát giao thông, Công an Thành phố Hà Nội, số 86 Lý Thường Kiệt, Phường Cửa Nam, Thành phố Hà Nội';
  /* nh: «Nhãn hiệu, màu sơn» một ô; sdk: «Số đăng ký, Cơ quan cấp giấy chứng nhận» một ô, đúng cột của SRS */
  function xe(ten, nh, mau, sk, sm, bs, giay, dt, cq, bd) { return { ten: ten, nh: nh + ', màu ' + mau.toLowerCase(), sk: sk, sm: sm, bs: bs, giay: giay, dt: dt, cq: cq, bd: bd || 'Đang bảo đảm' }; }
  function pt(ten, chu, so, cqc, cap, giay, dt, cq) { return { ten: ten, chu: chu, sdk: [so, cqc].filter(Boolean).join(', '), cap: cap, giay: giay, dt: dt, cq: cq, bd: 'Đang bảo đảm' }; }
  function g(o) { o.hinh = o.hinh || 'Biện pháp bảo đảm'; o.loai = o.loai || 'Thế chấp'; o.coQuan = DM08[0]; o.quyMo = o.quyMo || DM12[1]; o.bnbd = o.bnbd || [FPT]; return o; }
  var GOC = [
    g({ k: 'xe', ma: 'DK-2026-00871', soDK: '1505156435', pin: '4821', soHD: 'HĐTC-2026-0815/FPT-HN', ngayHD: '10/12/2026', giaTri: '650000000', quyMo: DM12[0], tgDK: '11/12/2026 08:15:22', tgHL: '11/12/2026 16:40:10',
      bbd: [LAN], ts: { xe: [xe('Ô tô', 'Toyota Vios', 'Trắng', 'RLHJF1840LY123456', '2NRX428713', '30K-482.16', 0, 1, CQ_CSGT)] } }),
    g({ k: 'xe', ma: 'DK-2026-00215', soDK: '1505156438', pin: '5638', soHD: 'HĐTC-0218/2026/BIDV-HK', ngayHD: '28/02/2026', giaTri: '2500000000', quyMo: DM12[2], tgDK: '03/03/2026 14:20:11', tgHL: '03/03/2026 15:05:40',
      bbd: [HAILONG], bnbd: [BIDV], ts: { xe: [xe('Ô tô', 'Isuzu QKR 230', 'Trắng', 'RLJQKR77FN0004512', '', '29H-215.46', 0, 1, CQ_CSGT, 'Đang xử lý tài sản'),
        xe('Ô tô', 'Hino XZU720', 'Xanh', 'RLHXZU72GM0011873', '', '29H-318.07', 0, 1, CQ_CSGT, 'Đang xử lý tài sản'), xe('Ô tô', 'Ford Ranger XLS', 'Đen', 'MNCBXXMAWBNY12345', '', '30K-662.19', 0, 1, CQ_CSGT)] } }),
    g({ k: 'dsk', ma: 'DK-2026-00702', soDK: '1505156436', pin: '3307', soHD: 'HĐTC-2026-0544/FPT-HN', ngayHD: '27/11/2026', giaTri: '4200000000', tgDK: '28/11/2026 09:12:08', tgHL: '28/11/2026 15:30:44',
      bbd: [MINHPHAT], ts: { dsk: { mo: 'Dây chuyền đóng gói tự động công suất 1.200 sản phẩm/giờ, đặt tại nhà xưởng số 3, Khu công nghiệp Quang Minh, Thành phố Hà Nội.' } }, loi: 'k004' }),
    g({ k: 'thuy', ma: 'DK-2026-00534', soDK: '1505156444', pin: '5644', soHD: 'HĐTC-2026-0498/FPT-HN', ngayHD: '14/10/2026', giaTri: '7500000000', quyMo: DM12[2], tgDK: '15/10/2026 09:05:37', tgHL: '15/10/2026 15:20:16',
      bbd: [BACHDANG], ts: { thuy: [pt('Tàu cá vỏ thép, hiệu Yanmar 6AYM', 'CÔNG TY TNHH THỦY SẢN BẠCH ĐẰNG', 'QN-90125-TS', 'Chi cục Thủy sản tỉnh Quảng Ninh', 'Cấp III', 1, 0, 'Chi cục Thủy sản tỉnh Quảng Ninh, số 2 đường Lê Thánh Tông, Phường Hồng Gai, Tỉnh Quảng Ninh')] } }),
    g({ k: 'quyen', ma: 'DK-2026-00498', soDK: '1505156445', pin: '5645', soHD: 'HĐTC-2026-0455/FPT-HN', ngayHD: '25/09/2026', giaTri: '3000000000', tgDK: '26/09/2026 14:02:51', tgHL: '26/09/2026 16:48:30',
      bbd: [MINHPHAT], lichSu: [['1505156445-TĐ1', '20/10/2026 10:05', 'Sửa thông tin tài sản bảo đảm']],
      ts: { quyen: { ten: 'Quyền đòi nợ phát sinh từ Hợp đồng mua bán hàng hóa số 125/2026/HĐMB', cc: 0, hdTen: 'Hợp đồng mua bán hàng hóa', hdSo: '125/2026/HĐMB', hdNgay: '02/10/2026', hdBen: 'Công ty TNHH Thương mại Minh Phát và Công ty Cổ phần Phân phối Hòa Bình' } } }),
    g({ k: 'dsk', ma: 'DK-2026-00577', soDK: '1505156446', pin: '5646', soHD: 'HĐTC-2026-0521/FPT-HN', ngayHD: '22/10/2026', giaTri: '2600000000', tgDK: '23/10/2026 08:47:19', tgHL: '23/10/2026 14:10:55',
      bbd: [ANPHU], ts: { dsk: { mo: '03 máy ép nhựa tự động hiệu Haitian MA2500, năm sản xuất 2024, đặt tại nhà xưởng Lô B3, Khu công nghiệp Quang Minh, Thành phố Hà Nội.' } } }),
    g({ k: 'cay', ma: 'DK-2026-00601', soDK: '1505156448', pin: '5648', soHD: 'HĐTC-2026-0588/FPT-HN', ngayHD: '30/10/2026', giaTri: '350000000', quyMo: DM12[0], tgDK: '31/10/2026 09:40:12', tgHL: '31/10/2026 15:05:27',
      bbd: [HUNG], ts: { cay: { mo: 'Cây lúa vụ đông xuân năm 2026 - 2027 trên diện tích 3 ha tại xứ đồng Bãi Giữa, Xã Đan Phượng, Thành phố Hà Nội.' } } }),
    g({ k: 'hang', ma: 'DK-2026-00655', soDK: '1505156449', pin: '5649', soHD: 'HĐTC-2026-0630/FPT-HN', ngayHD: '12/11/2026', giaTri: '12000000000', quyMo: DM12[3], tgDK: '13/11/2026 10:22:46', tgHL: '13/11/2026 16:01:09',
      bbd: [HUNGPHAT], ts: { hang: { lc: 1, kho: 1, ten: 'Thép cuộn cán nóng các loại, tổng giá trị tối thiểu 12.000.000.000 đồng', dc: 'Kho số 3, Lô C2, Khu công nghiệp Phố Nối A, Xã Như Quỳnh, Tỉnh Hưng Yên' } } }),
    g({ k: 'ck', ma: 'DK-2026-00683', soDK: '1505156450', pin: '5650', loai: 'Cầm cố', soHD: 'HĐCC-2026-0671/FPT-HN', ngayHD: '20/11/2026', giaTri: '2500000000', quyMo: DM12[0], tgDK: '21/11/2026 09:18:33', tgHL: '21/11/2026 14:36:52',
      bbd: [PHUC], ts: { ck: { mo: '250.000 cổ phần phổ thông của Công ty Cổ phần Đầu tư Sông Hồng, mệnh giá 10.000 đồng/cổ phần', gio: '09', phut: '30', ngay: '14', thang: '11', nam: '2026', t1: ['Hop_dong_cam_co_co_phan.pdf', '1,1 MB'], t2: ['Van_ban_xac_nhan_dang_ky_tap_trung.pdf', '640 KB'] } } }),
    g({ k: 'xe', ma: 'DK-2026-00640', soDK: '1505156451', pin: '5651', hinh: 'Hợp đồng', loai: DM03[0], soHD: 'CTTC-2026-0640/FPT-TC', ngayHD: '06/11/2026', giaTri: '5400000000', quyMo: DM12[2], tgDK: '07/11/2026 08:55:14', tgHL: '07/11/2026 13:42:39',
      bbd: [DONGANH], bnbd: [FPT_TC], ts: { xe: [xe('Xe máy chuyên dùng', 'Komatsu PC200', 'Vàng', 'KMTPC200K00418377', 'SAA6D107E90215', '29XA-021.64', 0, 0, ''), xe('Xe máy chuyên dùng', 'Hitachi ZX200', 'Cam', 'HCMZX200C00418265', '4HK1X762210', '29XA-015.82', 0, 0, '', 'Đã hủy')] } })
  ];
  var HD_MAU = GOC[GOC.length - 1];

  /* ---------- Tiện ích ---------- */
  function sao(o) { return JSON.parse(JSON.stringify(o)); }
  function tien(n) { return String(n || '').replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function soNgay(s) { var m = /(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function dc(s) { return [s.ct, s.px, s.tinh, s.qg && s.qg !== 'Việt Nam' ? s.qg : ''].filter(Boolean).join(', '); }
  function timGoc(so) { return GOC.filter(function (x) { return x.soDK === so; })[0] || null; }
  /* Số đăng ký giả lập bất kỳ: dùng nội dung của hồ sơ mẫu đầu tiên */
  function gocGiaLap(so) { var t = sao(GOC[0]); t.soDK = so; t.ma = 'DK-2026-0' + ('000' + so.replace(/\D/g, '')).slice(-4); return t; }
  function kieuTs(chu) { for (var i = 0; i < TS7.length; i++) if ((chu || '').indexOf(TS7[i].slice(0, 30)) >= 0) return KTS[i]; return 'xe'; }
  function theoKieu(k) { return GOC.filter(function (x) { return x.k === k && x.hinh === 'Biện pháp bảo đảm' && !x.loi; })[0] || GOC[0]; }
  function layGoc(tt) {
    if (tt.td && tt.td.goc) return tt.td.goc;
    var h = tt.hoSoGoc; if (!h) return GOC[0];
    var r = timGoc(h.soDK); if (r) return r;
    var b = theoKieu(kieuTs(h.ts)), t = sao(b); t.ma = h.ma || b.ma; t.soDK = h.soDK || b.soDK; return t;
  }
  function moi(goc) {
    return { goc: goc, nguoi: '', th: -1, doi: {}, mo: 0, sua: null, suaTs: null,
      chung: { coQuan: goc.coQuan, loai: goc.loai, soHD: goc.soHD, ngayHD: goc.ngayHD, giaTri: goc.giaTri, quyMo: goc.quyMo, nu: 0, mien: 0 },
      bbd: sao(goc.bbd), bnbd: sao(goc.bnbd), ts: sao(goc.ts), chon: Object.keys(goc.ts) };
  }
  function TD(tt) { var goc = layGoc(tt); if (!tt.td || !tt.td.chung || tt.td.goc !== goc) tt.td = moi(goc); return tt.td; }
  /* Màn của một loại tài sản: nếu hồ sơ đang xem không có loại đó thì lấy hồ sơ mẫu của loại */
  function tdLoai(tt, k) { var goc = layGoc(tt); if (goc.k !== k) tt.td = moi(theoKieu(k)); return TD(tt); }
  function tdHopDong(tt) { if (layGoc(tt).hinh !== 'Hợp đồng') tt.td = moi(HD_MAU); return TD(tt); }
  function tde(td) {
    var b = BEN[td.chung.loai] || ['Bên bảo đảm', 'Bên nhận bảo đảm'];
    return { bbd: b[0], bnbd: b[1], ts: b[2] || 'Tài sản bảo đảm', chung: td.goc.hinh === 'Hợp đồng' ? 'Thông tin chung' : 'Thông tin chung và nghĩa vụ được bảo đảm' };
  }
  function datGoc(goc) {
    MB.tt.td = moi(goc);
    MB.tt.hoSoGoc = { ma: goc.ma, soDK: goc.soDK, loai: 'Đăng ký lần đầu', ts: Object.keys(goc.ts).map(function (k) { return TS7[KTS.indexOf(k)]; }).join('; ') };
  }
  function con(x) { return x.bd !== 'Rút bớt' && x.bd !== 'Đã hủy'; }
  function tsConHL(td) {
    return td.chon.some(function (k) { var v = td.ts[k]; return Array.isArray(v) ? v.some(con) : !!v; });
  }
  function dsDoi(ds) { return ds.some(function (x) { return ['Bổ sung mới', 'Rút bớt', 'Sửa thông tin'].indexOf(x.bd) >= 0; }); }
  function tsDoi(td) {
    var goc = Object.keys(td.goc.ts).sort().join(), nay = td.chon.slice().sort().join();
    return !!td.doi.ts || goc !== nay || ['xe', 'thuy'].some(function (k) { return td.ts[k] && dsDoi(td.ts[k]); });
  }
  function coDoi(td) { return !!td.doi.chung || dsDoi(td.bbd) || dsDoi(td.bnbd) || tsDoi(td); }

  /* ---------- Thành phần cục bộ ---------- */
  /* Thanh bước của form: mỗi màn một phần, đi tuần tự bằng «Quay lại», «Tiếp tục» */
  /* Tên bước Bên, Tài sản theo Loại biện pháp, Loại hợp đồng của hồ sơ, trùng với tiêu đề phần */
  function buoc6(i, td) {
    var t = tde(td);
    return buoc(['Người yêu cầu', 'Thông tin chung', t.bbd, t.bnbd, td.goc.hinh === 'Hợp đồng' ? t.ts.split(',')[0] : 'Tài sản', 'Xem lại'], i)
      .replace(/<div class="st /g, '<div style="flex:0 0 52px" class="st ').replace(/<span class="st-n">/g, '<span class="st-n" style="font-size:11px;line-height:13px">');
  }
  var MAN_TS = { xe: 'II.05-11', thuy: 'II.05-13', quyen: 'II.05-15', dsk: 'II.05-16', cay: 'II.05-17', hang: 'II.05-18', ck: 'II.05-19' };
  function navPhan(td, tieuDe) { return nav({ tieuDe: tieuDe, lui: 'Quay lại', phai: '<span class="t-lk">' + (td.nhap ? 'Cập nhật' : 'Lưu nháp') + '</span>' }); }
  /* Về phần trước: lùi ngăn xếp nếu phần đó nằm ngay trước, không thì mở phần đó với hiệu ứng lùi */
  function veLui(ma) { MB.di(ma, -1); }
  function phan1() { var td = TD(MB.tt); return td.nhap ? 'II.05-23' : td.goc.hinh === 'Hợp đồng' && MB.DM.ngan.indexOf('II.05-20') >= 0 ? 'II.05-20' : 'II.05-04'; }
  function manTs() { return MAN_TS[TD(MB.tt).goc.k]; }
  function mucSua(chu, ic, den) {
    return '<div class="muc"><i class="fa-solid ' + ic + '"></i><span style="flex:1">' + chu + '</span>' +
      (den ? '<span class="sua" data-den="' + den + '" style="font-size:14px;font-weight:600;color:var(--tint)"><i class="fa-solid fa-pen"></i> Sửa</span>' : '') + '</div>';
  }
  /* Thanh nút đáy và nút trên thanh điều hướng của một phần */
  function bamPhan(truoc, tiep, nhanTiep, them) {
    function lui() { veLui(typeof truoc === 'function' ? truoc() : truoc); }
    return [['.bb .btn', 'Tiếp tục', tiep, '«Tiếp tục»', nhanTiep],
      ['.bb .btn', '?Quay lại', lui, '«Quay lại»', 'về phần trước'],
      ['.nv-l, .nv-b', null, lui, 'Nút quay lại', 'về phần trước'],
      ['.nv-r .t-lk', null, luuNhap, '«Lưu nháp» (hồ sơ nháp: «Cập nhật»)', 'lưu hồ sơ ở trạng thái Lưu nháp']].concat(them || []);
  }
  var MAU_BD = { 'Đang bảo đảm': 'neu', 'Bổ sung mới': 'ok', 'Rút bớt': 'err', 'Sửa thông tin': 'warn', 'Đang xử lý tài sản': 'warn', 'Đã hủy': 'neu' };
  function nhanBD(bd) { return '<span class="tg tg-' + (MAU_BD[bd] || 'neu') + '">' + (bd === 'Đang xử lý tài sản' ? '<i class="fa-solid fa-lock"></i> ' : '') + bd + '</span>'; }
  function nhanKhoi(doi) { return doi ? '<span class="tg tg-warn">Có thay đổi</span>' : '<span class="tg tg-neu">Giữ nguyên</span>'; }
  function khungLoi(chu, ds) {
    return '<div class="kl" role="alert" style="display:flex;gap:10px;align-items:flex-start;background:var(--red2);border:1px solid var(--red);border-radius:10px;padding:10px 12px;margin:6px 0 12px;font-size:14px;line-height:19px">' +
      '<i class="fa-solid fa-circle-exclamation" style="color:var(--red);margin-top:2px"></i><div>' + chu +
      (ds && ds.length ? '<ul style="margin:4px 0 0 18px;padding:0">' + ds.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '</div></div>';
  }
  function luuY(chu) { return '<div class="note" style="background:#FEF3C7;color:#78350F"><i class="fa-solid fa-circle-exclamation" style="color:#B45309"></i><span>' + chu + '</span></div>'; }
  function nhanTruong(chu, bb) { return '<div class="fl-n">' + chu + (bb ? '<span class="sao-bb">*</span>' : '') + '</div>'; }
  function oCk(chu, on, k) {
    return '<div class="ck" data-k="' + k + '" style="display:flex;align-items:flex-start;gap:2px;padding:7px 0;font-size:15px;line-height:20px"><i class="fa-' + (on ? 'solid fa-square-check' : 'regular fa-square') + '" style="margin-top:2px"></i><span>' + chu + '</span></div>';
  }
  function ckKhoa(chu, on) {
    return '<div style="display:flex;align-items:flex-start;gap:8px;padding:7px 0;font-size:15px;line-height:20px;color:var(--l2)"><i class="fa-' + (on ? 'solid fa-square-check' : 'regular fa-square') + '" style="margin-top:2px;color:var(--l3)"></i><span>' + chu + '</span></div>';
  }
  function khoiPdf(ds, nhan, o) {
    return khoiTep(ds, nhan, o).replace(btn('Chụp ảnh', 't', 'fa-camera'), '').replace('<div class="khoi-tep"', '<div class="khoi-tep" data-pdf="1"');
  }
  function vung(ten, hien, noi) { return '<div data-vung="' + ten + '"' + (hien ? '' : ' style="display:none"') + '>' + noi + '</div>'; }
  function hien(scr, ten, on) { [].forEach.call(scr.querySelectorAll('[data-vung="' + ten + '"]'), function (e) { e.style.display = on ? '' : 'none'; }); }
  function bat(el) { return !!(el && el.querySelector('i').classList.contains('fa-square-check')); }
  function radioChon(grp) { var r = grp ? [].slice.call(grp.querySelectorAll('.row')) : []; for (var i = 0; i < r.length; i++) if (r[i].querySelector('.rd.on')) return i; return -1; }

  /* Đọc, ghi, báo lỗi theo nhãn trường trong một vùng đang hiện */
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
  function datO(fl, v) {
    if (!fl) return;
    var ip = fl.querySelector('.ip'), o = ip.querySelector('input, textarea');
    if (o) o.value = v || '';
    else { var s = ip.querySelector(':scope > span'); if (s && v) { s.className = ''; s.textContent = v; } }
    ip.classList.remove('err'); var e = fl.querySelector('.er'); if (e) e.remove();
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
    ip.scrollIntoView({ block: 'center' });
    return false;
  }
  function loiDuoi(el, chu) {
    if (!el) return false;
    var n = el.nextElementSibling; if (n && n.classList.contains('er')) n.remove();
    el.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    el.scrollIntoView({ block: 'center' });
    return false;
  }
  /* Ô tải tệp chỉ nhận .pdf, 01 tệp: tệp mới thay tệp cũ; chọn ảnh thì báo sai định dạng */
  function ganPdf(scr) {
    [].forEach.call(scr.querySelectorAll('.khoi-tep[data-pdf]'), function (k) {
      var ds = k.querySelector('.kt-ds'); if (!ds || ds.dataset.qs) return; ds.dataset.qs = '1';
      new MutationObserver(function () {
        var rows = ds.querySelectorAll('.row'); if (!rows.length) return;
        var cuoi = rows[rows.length - 1], ten = (cuoi.querySelector('.r-n') || cuoi).textContent;
        var er = k.querySelector('.er.tep'); if (er) er.remove();
        if (!/\.pdf$/i.test(ten)) {
          cuoi.remove(); if (!ds.querySelector('.row')) ds.style.display = 'none';
          k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er tep"><i class="fa-solid fa-circle-exclamation"></i> Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.</div>');
          return;
        }
        if (rows.length > 1) [].slice.call(rows, 0, -1).forEach(function (r) { r.remove(); });
      }).observe(ds, { childList: true });
    });
  }
  function coTep(scr, sel) { var k = scr.querySelector(sel); return !!(k && k.querySelector('.kt-ds .row')); }
  function tenTep(scr, sel) { var k = scr.querySelector(sel), r = k && k.querySelector('.kt-ds .row .r-n'); return r ? [r.textContent, (k.querySelector('.kt-ds .row .r-p') || {}).textContent || ''] : null; }
  /* Chữ in hoa cho ô họ tên, tên tổ chức */
  function inHoa(scr) {
    [].forEach.call(scr.querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n'); if (!n || !/^(Họ và tên|Tên tổ chức|Tên Bên .+)$/.test(n.firstChild.textContent.replace('*', '').trim())) return;
      var o = fl.querySelector('input, textarea'); if (o) o.addEventListener('input', function () { var p = o.selectionStart; o.value = o.value.toLocaleUpperCase('vi'); o.setSelectionRange(p, p); });
    });
  }

  /* ---------- Màn tra cứu hồ sơ gốc (MH01) ---------- */
  function veTraCuu(tt, loi) {
    var h = tt.hoSoGoc, tc = tt.tcTD || {}, body = (loi ? khungLoi(MSG[loi] || MSG.k001) : '');
    if (h && !loi) {
      var goc = layGoc(tt), t = tde(tt.td && tt.td.goc === goc ? tt.td : moi(goc));
      body += '<div class="the-goc">' + nhom('Hồ sơ gốc đã chọn', [
        kv('Số đăng ký lần đầu', goc.soDK), kv('Mã hồ sơ', goc.ma), kv(goc.hinh === 'Hợp đồng' ? 'Loại hợp đồng' : 'Loại biện pháp', goc.loai),
        kv(t.bbd, goc.bbd[0].ten), kv('Tài sản', TEN_NGAN[goc.k]), kv('Trạng thái', tag('Hoàn thành'))]) + '</div>' +
        '<div style="text-align:center;margin:10px 0"><span class="lk">Chọn hồ sơ gốc khác</span></div>';
    } else {
      body += truong('Số đăng ký lần đầu', loi ? (tc.so || '1505156435') : '', { bb: 1, ph: 'Nhập số đăng ký lần đầu...' }) +
        truong('Mã số PIN xác thực', '', { bb: 1, mk: 1, so: 1, ph: 'Nhập mã PIN bảo mật...' }) +
        nhom('', [dong({ ic: 'fa-folder-open', mau: '#0E7490', chu: 'Chọn từ hồ sơ đã đăng ký', phu: 'Hồ sơ đã hoàn thành của tài khoản', cls: 'k-chon' })]);
    }
    return khung({ nav: nav({ tieuDe: 'Đăng ký thay đổi', lui: 'Trang chủ' }), body: body, duoi: btn('Hủy', 't') + btn('Kiểm tra thông tin', 'f') });
  }
  function kiemTraCuu() {
    var h = MB.tt.hoSoGoc, so, pin, goc, loi = null;
    if (MB.$('.the-goc')) { goc = layGoc(MB.tt); so = goc.soDK; loi = LOI_SO[so] || goc.loi || null; }
    else {
      if (!MB.kiem()) return;
      so = MB.giaTri('Số đăng ký lần đầu'); pin = MB.giaTri('Mã số PIN xác thực'); goc = timGoc(so);
      if (LOI_SO[so]) loi = LOI_SO[so];
      else if (/0000$/.test(so) || pin === '0000') loi = 'k001';
      else if (!goc) goc = gocGiaLap(so);
      else if (goc.loi) loi = goc.loi;
    }
    if (loi) { MB.tt.tcTD = { so: so, loi: loi }; MB.di('II.05-02'); return; }
    if (!h || h.soDK !== goc.soDK || !MB.tt.td || MB.tt.td.goc.soDK !== goc.soDK) datGoc(goc);
    MB.di('II.05-04');
  }
  var BAM_TC = [
    ['.btn', 'Kiểm tra thông tin', kiemTraCuu, '«Kiểm tra thông tin»', 'kiểm điều kiện hồ sơ gốc rồi sang Nhập thông tin thay đổi; lỗi thì hiện khung đỏ'],
    ['.btn', 'Hủy', 'II.03-01', '«Hủy»'],
    ['.k-chon', '?', 'II.05-03', 'Dòng «Chọn từ hồ sơ đã đăng ký»'],
    ['.lk', '?Chọn hồ sơ gốc khác', function () { delete MB.tt.hoSoGoc; delete MB.tt.td; MB.ve(); }, '«Chọn hồ sơ gốc khác»', 'bỏ hồ sơ đã chọn, hiện ô nhập Số đăng ký, PIN']
  ];

  /* ---------- Màn chọn hồ sơ gốc từ danh sách (bổ sung cho mobile) ---------- */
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
    if (LOI_SO[goc.soDK] || goc.loi) { MB.tt.tcTD = { so: goc.soDK, loi: LOI_SO[goc.soDK] || goc.loi }; MB.di('II.05-02'); return; }
    datGoc(goc); MB.di('II.05-04');
  }

  /* ---------- Phần 1: Người yêu cầu đăng ký, thông tin tham chiếu hồ sơ gốc (MH02 khối I, II) ---------- */
  function veNhap(tt, che) {
    var td = TD(tt), goc = td.goc, nhap = che === 'nhap', cs = td.th;
    td.nhap = nhap ? 1 : 0;
    var body = buoc6(0, td) +
      muc('Người yêu cầu đăng ký', 'fa-user-pen') +
      truong('Người yêu cầu đăng ký', td.nguoi, { bb: 1, ds: NGUOI_YC, nguon: 'Danh sách Người yêu cầu đăng ký theo SRS Đăng ký thay đổi', ph: 'Lựa chọn người yêu cầu đăng ký' }) +
      vung('th', false, nhanTruong('Trường hợp', 1) + '<div class="grp g-th">' + TRUONG_HOP.map(function (x, i) { return chon(x, '', cs === i); }).join('') + '</div><div style="height:12px"></div>') +
      vung('mstk', false, truong('Mã số tài khoản đăng ký trực tuyến của người được đại diện', esc(td.mstk || ''), { bb: 1, ph: 'Nhập mã số tài khoản',
        goiY: 'Thông tin biện pháp bảo đảm được cập nhật vào tài khoản của người được đại diện, không cập nhật vào tài khoản của người đại diện. Trường hợp này không phải tải văn bản về đại diện.' })) +
      vung('tepcm', false, khoiPdf(td.tepCM ? [td.tepCM] : [], 'Tải lên tài liệu chứng minh (định dạng PDF)', { bb: 1, ghi: 'Tên tài liệu: <b class="ten-tl">Tài liệu chứng minh</b>. Chỉ nhận 01 tệp định dạng .pdf. Dung lượng tệp tin tối đa 20MB.' }).replace('class="khoi-tep"', 'class="khoi-tep t-cm"')) +
      muc('Thông tin tham chiếu hồ sơ gốc', 'fa-file-lines') +
      nhom('', [kv('Trường hợp đăng ký', 'Đăng ký thay đổi'), kv('Số đăng ký lần đầu', goc.soDK), kv('Thời điểm đăng ký lần đầu', goc.tgDK), kv('Thời điểm có hiệu lực', goc.tgHL),
        dong({ ic: 'fa-file-pdf', mau: '#DC2626', chu: 'Xem hồ sơ gốc', cls: 'k-xgoc' })].concat(goc.lichSu ? [dong({ ic: 'fa-clock-rotate-left', mau: '#7C3AED', chu: 'Xem lịch sử thay đổi', phu: goc.lichSu.length + ' lần thay đổi đã hoàn thành', cls: 'k-ls' })] : []));
    return khung({ nav: navPhan(td, nhap ? 'Cập nhật hồ sơ nháp' : 'Người yêu cầu đăng ký'), body: body, duoi: btn(nhap ? 'Hủy' : 'Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function sauNhap(scr, tt) {
    var td = TD(tt);
    function ap() {
      var v = gtO(scr, 'Người yêu cầu đăng ký'), th = radioChon(scr.querySelector('.g-th')), cn = v === NGUOI_YC[5];
      td.nguoi = v; td.th = th;
      hien(scr, 'th', cn); hien(scr, 'mstk', cn && th === 2);
      var can = v === NGUOI_YC[4] || (cn && (th === 0 || th === 1)) ||
        ((v === 'Bên bảo đảm' || v === 'Bên bảo đảm mới') && ['Cầm cố', 'Đặt cọc', 'Ký cược', 'Ký quỹ'].indexOf(td.chung.loai) >= 0);
      hien(scr, 'tepcm', can);
      var ten = scr.querySelector('.ten-tl'); if (ten) ten.textContent = cn && th >= 0 && th < 2 ? TEN_TL[th] : 'Tài liệu chứng minh';
    }
    scr.addEventListener('mb-doi', ap); ap(); ganPdf(scr);
  }
  function kiemNguoi(scr) {
    var ok = MB.kiem(), v = gtO(scr, 'Người yêu cầu đăng ký');
    if (v === NGUOI_YC[5] && radioChon(scr.querySelector('.g-th')) < 0) ok = loiDuoi(scr.querySelector('.g-th'), 'Vui lòng chọn trường hợp: chi nhánh của pháp nhân hoặc người đại diện.') && ok;
    var mstk = timFl(scr, 'Mã số tài khoản đăng ký trực tuyến của người được đại diện');
    if (mstk && !gtO(scr, 'Mã số tài khoản đăng ký trực tuyến của người được đại diện')) { mstk.querySelector('.er').innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Vui lòng nhập Mã số tài khoản đăng ký trực tuyến của người được đại diện.'; }
    return ok;
  }
  function tiep1() {
    var scr = MB.scr(), td = TD(MB.tt);
    xoaLoi();
    if (!kiemNguoi(scr)) return;
    td.tepCM = scr.querySelector('.t-cm').offsetParent !== null ? tenTep(scr, '.t-cm') : null;
    td.mstk = gtO(scr, 'Mã số tài khoản đăng ký trực tuyến của người được đại diện') || td.mstk;
    MB.di('II.05-06');
  }
  /* «Lưu nháp» trên thanh điều hướng của mọi phần; hồ sơ nháp mở từ II.10 thì là «Cập nhật» */
  function luuNhap() {
    var scr = MB.scr(), td = TD(MB.tt), fl = timFl(scr, 'Người yêu cầu đăng ký'), v = fl ? gtO(scr, 'Người yêu cầu đăng ký') : td.nguoi;
    if (!v) {
      if (fl) loiO(scr, 'Người yêu cầu đăng ký', 'Vui lòng chọn Người yêu cầu trước khi lưu nháp.'); else baoLoi('Vui lòng chọn Người yêu cầu trước khi lưu nháp.');
      return;
    }
    if (td.nhap) { delete MB.tt.hoSoNhap; MB.bao('Cập nhật thông tin hồ sơ thành công.'); MB.di('II.10-01'); return; }
    MB.bao('Lưu hồ sơ nháp thành công.');
  }
  function xemLichSu() {
    var goc = TD(MB.tt).goc;
    MB.bang({ tieuDe: 'Lịch sử thay đổi', noiDung: nhom('', goc.lichSu.map(function (l) { return dong({ ic: 'fa-file-pen', mau: '#7C3AED', chu: l[2], phu: 'Số đăng ký ' + l[0] + ' · Hoàn thành ' + l[1], chev: false }); })) });
  }
  var BAM_THAM_CHIEU = [
    ['.k-xgoc', null, function () { MB.xemTep('Giay_chung_nhan_goc.pdf', { tieuDe: 'VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM' }); }, '«Xem hồ sơ gốc»', 'mở tệp PDF văn bản chứng nhận gốc'],
    ['.k-ls', '?', xemLichSu, '«Xem lịch sử thay đổi»', 'bảng các lần thay đổi đã hoàn thành']];
  function bamNhap(nhap) {
    var ve = nhap ? function () { delete MB.tt.hoSoNhap; MB.di('II.10-01'); } : function () { MB.di('II.05-05'); };
    return [['.bb .btn', 'Tiếp tục', tiep1, '«Tiếp tục»', 'kiểm trường bắt buộc rồi sang phần Thông tin chung'],
      ['.bb .btn', nhap ? 'Hủy' : 'Quay lại', ve, nhap ? '«Hủy»' : '«Quay lại»', nhap ? 'về Hồ sơ của tôi, không lưu' : 'hộp xác nhận quay lại bước 1 (Tra cứu hồ sơ)'],
      ['.nv-l, .nv-b', null, ve, 'Nút quay lại', nhap ? 'về Hồ sơ của tôi' : 'hộp xác nhận quay lại bước 1'],
      ['.nv-r .t-lk', null, luuNhap, nhap ? '«Cập nhật»' : '«Lưu nháp»', nhap ? 'lưu hồ sơ nháp, về Hồ sơ của tôi' : 'lưu hồ sơ ở trạng thái Lưu nháp']].concat(BAM_THAM_CHIEU);
  }

  /* ---------- Khối Thông tin chung và nghĩa vụ được bảo đảm ---------- */
  function veChung(tt) {
    var td = TD(tt), goc = td.goc, c = td.chung, t = tde(td), mo = td.mo, hd = goc.hinh === 'Hợp đồng';
    function o(x) { return mo ? x : { chiDoc: 1 }; }
    var body = buoc6(1, td) + (mo ? '' : btn('Mở khóa chỉnh sửa', 't', 'fa-lock-open') + '<div style="height:12px"></div>') +
      truong('Cơ quan tiếp nhận', c.coQuan, { bb: 1, ds: DM08, nguon: 'Danh mục Cơ quan tiếp nhận' }) +
      truong('Loại hình giao dịch', goc.hinh, { chiDoc: 1 }) +
      (hd ? truong('Loại hợp đồng', c.loai, o({ bb: 1, ds: DM03, nguon: 'Danh mục Loại hợp đồng' })) : truong('Loại biện pháp', c.loai, o({ bb: 1, ds: DM02, nguon: 'Danh mục Loại biện pháp bảo đảm' }))) +
      truong('Số hợp đồng', c.soHD, o({ bb: 1, ph: 'Nhập số hợp đồng hoặc «Không số»' })) +
      truong('Ngày có hiệu lực của hợp đồng', c.ngayHD, o({ bb: 1, ngay: 1 })) +
      truong('Giá trị khoản vay hoặc nghĩa vụ (VND)', mo ? c.giaTri : tien(c.giaTri), o({ so: 1, ph: 'Nhập giá trị' })) +
      truong('Quy mô', c.quyMo, o({ ds: DM12, nguon: 'Danh mục Quy mô', ph: 'Chọn quy mô' })) +
      (mo ? oCk('Chủ doanh nghiệp là nữ giới?', c.nu, 'nu') + oCk('Trường hợp được miễn nghĩa vụ nộp phí', c.mien, 'mien')
        : ckKhoa('Chủ doanh nghiệp là nữ giới?', c.nu) + ckKhoa('Trường hợp được miễn nghĩa vụ nộp phí', c.mien)) +
      vung('mien', mo && c.mien, '<div style="height:8px"></div>' + khoiPdf(c.tepMien ? [c.tepMien] : [], 'Tải tài liệu chứng minh miễn lệ phí (pdf)', { bb: 1, ghi: 'Chỉ nhận 01 tệp định dạng .pdf. Dung lượng tệp tin tối đa 20MB.' }).replace('class="khoi-tep"', 'class="khoi-tep t-mien"'));
    return khung({ nav: navPhan(td, 'Thông tin chung'), body: body, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function luuChung() {
    var scr = MB.scr(), td = TD(MB.tt), c = td.chung, goc = td.goc, hd = goc.hinh === 'Hợp đồng';
    if (!MB.kiem()) return;
    var m = { coQuan: gtO(scr, 'Cơ quan tiếp nhận') };
    if (td.mo) {
      m.loai = gtO(scr, hd ? 'Loại hợp đồng' : 'Loại biện pháp'); m.soHD = gtO(scr, 'Số hợp đồng'); m.ngayHD = gtO(scr, 'Ngày có hiệu lực của hợp đồng');
      m.giaTri = gtO(scr, 'Giá trị khoản vay hoặc nghĩa vụ (VND)').replace(/\./g, ''); m.quyMo = gtO(scr, 'Quy mô');
      m.nu = bat(scr.querySelector('.ck[data-k="nu"]')) ? 1 : 0; m.mien = bat(scr.querySelector('.ck[data-k="mien"]')) ? 1 : 0;
      if (soNgay(m.ngayHD) > NAY) { loiO(scr, 'Ngày có hiệu lực của hợp đồng', 'Ngày có hiệu lực không được lớn hơn ngày hiện tại'); return; }
      if (m.giaTri && !(+m.giaTri.replace(',', '.') > 0)) { loiO(scr, 'Giá trị khoản vay hoặc nghĩa vụ (VND)', 'Chỉ nhập giá trị là số thực >0'); return; }
      m.tepMien = m.mien ? tenTep(scr, '.t-mien') : 0;
    }
    Object.keys(m).forEach(function (k) { c[k] = m[k]; });
    td.doi.chung = ['coQuan', 'loai', 'soHD', 'ngayHD', 'giaTri', 'quyMo'].some(function (k) { return String(c[k] || '') !== String(goc[k] || ''); }) || !!c.nu || !!c.mien;
    MB.di('II.05-07');
  }

  /* ---------- Danh sách chủ thể (Bên bảo đảm, Bên nhận bảo đảm) ---------- */
  function nhanSo(lct) { return /^Tổ chức/.test(lct) ? 'Mã số thuế' : lct === 'Người nước ngoài' ? 'Số hộ chiếu' : /không quốc tịch/.test(lct) ? 'Số thẻ cư trú' : 'Số định danh'; }
  function theBen(s, i, loai, khoa) {
    var rut = s.bd === 'Rút bớt';
    return (khoa ? '<div class="card" style="border-left:4px solid #9CA3AF">' : '<div class="card vien v-' + (MAU_BD[s.bd] || 'neu') + '" data-ben="' + loai + '" data-i="' + i + '">') + '<div class="hs-1"><span class="hs-m"' + (rut ? ' style="text-decoration:line-through;color:var(--l2)"' : '') + '>' + esc(s.ten) + '</span>' + nhanBD(s.bd) + '</div>' +
      (s.lct ? '<div class="hs-p">' + s.lct + (s.so ? ' · ' + nhanSo(s.lct) + ' ' + esc(s.so) : '') + (s.ngs ? ' · Sinh ngày ' + s.ngs : '') + '</div>' : '') +
      '<div class="hs-p">' + esc(dc(s)) + '</div>' +
      (s.cu ? '<div class="hs-p" style="color:var(--orange)">Trước khi sửa: ' + esc(s.cu) + '</div>' : '') +
      (s.csdl ? '<div class="hs-p"><i class="fa-solid fa-lock"></i> Đã khớp Cơ sở dữ liệu quốc gia về dân cư, không sửa thông tin</div>' : '') + '</div>';
  }
  function veDsBen(tt, loai) {
    var td = TD(tt), t = tde(td), ten = t[loai], ds = td[loai], khoa = !(td.moBen || {})[loai];
    var body = buoc6(loai === 'bbd' ? 2 : 3, td) + (ds.some(con) ? '' : khungLoi('Hồ sơ phải còn ít nhất 01 ' + ten + ' còn hiệu lực. Vui lòng kiểm tra lại.')) +
      (khoa ? btn('Mở khóa chỉnh sửa', 't', 'fa-lock-open') + '<div style="height:12px"></div>'
        : '') +
      ds.map(function (s, i) { return theBen(s, i, loai, khoa); }).join('') +
      (khoa ? '' : '<div class="btn-de"><i class="fa-solid fa-plus"></i>Thêm ' + ten + '</div>' +
        (loai === 'bnbd' && !td.daThemTK ? btn('Thêm người đăng ký là ' + ten, 't', 'fa-user-plus') : ''));
    return khung({ nav: navPhan(td, ten), body: body, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function moKhoaBen(loai) { var td = TD(MB.tt); td.moBen = td.moBen || {}; td.moBen[loai] = 1; MB.ve(); }
  function tiepBen(loai) {
    var td = TD(MB.tt), t = tde(td);
    if (!td[loai].some(con)) { baoLoi('Hồ sơ phải còn ít nhất 01 ' + t[loai] + ' còn hiệu lực. Vui lòng kiểm tra lại.'); return; }
    MB.di(loai === 'bbd' ? 'II.05-09' : manTs());
  }
  function moTa(s) { return s.ten + (s.so ? ', ' + s.so : '') + ', ' + dc(s); }
  function thaoTacBen(el) {
    var loai = el.dataset.ben, i = +el.dataset.i, td = TD(MB.tt), s = td[loai][i], ds = [], dich = loai === 'bbd' ? 'II.05-08' : 'II.05-10';
    if (s.bd === 'Rút bớt') ds.push(['Hoàn tác', 'fa-rotate-left', function () { s.bd = s.bdCu || 'Đang bảo đảm'; delete s.bdCu; MB.ve(); }]);
    else {
      if (!s.csdl) ds.push(['Sửa thông tin', 'fa-pen', function () { td.sua = { loai: loai, i: i }; MB.di(dich); }]);
      if (s.bd === 'Sửa thông tin') ds.push(['Hoàn tác', 'fa-rotate-left', function () { var b = s.ban; Object.keys(s).forEach(function (k) { delete s[k]; }); Object.keys(b).forEach(function (k) { s[k] = b[k]; }); MB.ve(); }]);
      if (s.bd === 'Bổ sung mới') ds.push(['Xóa khỏi danh sách', 'fa-trash', function () { td[loai].splice(i, 1); MB.ve(); }, 'do']);
      else ds.push(['Rút bớt', 'fa-user-minus', function () { s.bdCu = s.bd; s.bd = 'Rút bớt'; MB.ve(); }, 'do']);
    }
    MB.hanhDong(s.ten, ds);
  }

  /* ---------- Form chủ thể ---------- */
  var NHOM_LCT = {
    'Công dân Việt Nam': [['Họ và tên', 'ten', { ph: 'Nhập họ và tên' }], ['Ngày tháng năm sinh', 'ngs', { ngay: 1 }], ['Số CMND/Căn cước công dân/Chứng minh quân đội', 'so', { so: 1, ph: 'Nhập 12 chữ số' }]],
    'Tổ chức có đăng ký kinh doanh trong nước': [['Tên tổ chức', 'ten', { ph: 'Nhập tên tổ chức' }], ['Mã số thuế', 'so', { so: 1, ph: 'Nhập mã số thuế' }]],
    'Người nước ngoài': [['Họ và tên', 'ten', { ph: 'Nhập họ và tên' }], ['Số Hộ chiếu', 'so', { ph: 'Nhập số hộ chiếu' }], ['Quốc gia cấp hộ chiếu', 'qghc', { ds: QUOC_GIA, nguon: 'Danh mục Quốc gia (bản dựng thử hiện một phần)', khong: 1 }]],
    'Tổ chức nước ngoài': [['Tên tổ chức', 'ten', { ph: 'Nhập tên tổ chức' }], ['Mã số thuế', 'so', { ph: 'Nhập mã số thuế' }]],
    'Tổ chức khác': [['Tên tổ chức', 'ten', { ph: 'Nhập tên tổ chức' }]],
    'Người không quốc tịch cư trú tại Việt Nam': [['Họ và tên', 'ten', { ph: 'Nhập họ và tên' }], ['Số thẻ cư trú', 'so', { ph: 'Nhập số thẻ cư trú' }]]
  };
  function oDiaChi(s) {
    return truong('Quốc gia', s.qg || 'Việt Nam', { bb: 1, ds: QUOC_GIA, nguon: 'Danh mục Quốc gia (bản dựng thử hiện một phần)' }) +
      truong('Tỉnh/Thành phố', s.tinh, { bb: 1, ds: TINH, nguon: 'Danh mục địa bàn hành chính (bản dựng thử hiện một phần)', ph: 'Vui lòng lựa chọn Tỉnh/Thành phố' }) +
      vung('px', (s.qg || 'Việt Nam') === 'Việt Nam', truong('Phường/Xã', s.px, { bb: 1, ds: PHUONG, nguon: 'Danh mục địa bàn hành chính (bản dựng thử hiện một phần)', ph: 'Vui lòng chọn Tỉnh/Thành phố trước' })) +
      truong('Địa chỉ chi tiết', s.ct, { bb: 1, ph: 'Số nhà, đường, thôn, xóm...' });
  }
  function docDiaChi(scr, r) { r.qg = gtO(scr, 'Quốc gia'); r.tinh = gtO(scr, 'Tỉnh/Thành phố'); r.px = r.qg === 'Việt Nam' ? gtO(scr, 'Phường/Xã') : ''; r.ct = gtO(scr, 'Địa chỉ chi tiết'); return r; }
  function dangSua(td, loai) { return td.sua && td.sua.loai === loai ? td[loai][td.sua.i] : null; }
  function veFormBbd(tt) {
    var td = TD(tt), t = tde(td), s = dangSua(td, 'bbd'), x = s || { lct: DM06[0], qg: 'Việt Nam' };
    var nhomHtml = DM06.map(function (l) {
      var ds = NHOM_LCT[l], cung = l === x.lct;
      return '<div data-lct="' + l + '"' + (cung ? '' : ' style="display:none"') + '>' +
        ds.map(function (f) { var o = {}; Object.keys(f[2]).forEach(function (k) { o[k] = f[2][k]; }); if (!o.khong) o.bb = 1; return truong(f[0], cung && x[f[1]] ? esc(x[f[1]]) : '', o); }).join('') + '</div>';
    }).join('');
    var body = truong('Loại chủ thể', x.lct, { bb: 1, ds: DM06, nguon: 'Danh mục Loại chủ thể' }) +
      nhom('', [dong({ ic: 'fa-magnifying-glass', mau: '#2563EB', chu: 'Tìm kiếm thông tin chủ thể', cls: 'k-tim' }), dong({ ic: 'fa-qrcode', mau: '#0E7490', chu: 'Quét mã QR trên thẻ căn cước', cls: 'k-quet' })]) +
      '<div style="height:12px"></div>' + nhomHtml +
      muc('Địa chỉ', 'fa-location-dot') + oDiaChi(x);
    return khung({ nav: nav({ tieuDe: s ? 'Sửa thông tin: ' + s.ten : 'Thêm ' + t.bbd, lui: 'Quay lại' }), body: body,
      duoi: s ? btn('Hủy', 't') + btn('Cập nhật', 'f') : btn('Thêm vào danh sách', 'f') });
  }
  function sauFormBen(scr) {
    function ap() {
      var lct = gtO(scr, 'Loại chủ thể'), qg = gtO(scr, 'Quốc gia');
      [].forEach.call(scr.querySelectorAll('[data-lct]'), function (n) { n.style.display = n.dataset.lct === lct ? '' : 'none'; });
      hien(scr, 'px', qg === 'Việt Nam');
      var qr = scr.querySelector('.k-quet'); if (qr) qr.style.display = lct === DM06[0] ? '' : 'none';
    }
    scr.addEventListener('mb-doi', ap); ap();
    inHoa(scr);
  }
  /* Điền form từ kết quả tra cứu hoặc từ mã QR căn cước */
  function dienForm(r) {
    var scr = MB.scr(), fl = timFl(scr, 'Loại chủ thể'), ip = fl.querySelector('.ip');
    datO(fl, r.lct); ip.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: r.lct }));
    var vg = scr.querySelector('[data-lct="' + r.lct + '"]');
    NHOM_LCT[r.lct].forEach(function (f) { if (r[f[1]]) datO(timFl(vg, f[0]), r[f[1]]); });
    ['Quốc gia', 'Tỉnh/Thành phố'].forEach(function (n, i) { datO(timFl(scr, n), [r.qg, r.tinh][i]); });
    timFl(scr, 'Quốc gia').querySelector('.ip').dispatchEvent(new CustomEvent('mb-doi', { bubbles: true }));
    datO(timFl(scr, 'Phường/Xã'), r.px); datO(timFl(scr, 'Địa chỉ chi tiết'), r.ct);
  }
  function mauKq(lct, q) {
    var ca = { lct: lct, qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', px: 'Phường Láng', ct: 'Số 12 phố Nguyễn Chí Thanh' };
    if (lct === DM06[0]) { ca.ten = 'NGUYỄN VĂN AN'; ca.so = q; ca.ngs = '21/07/1992'; }
    else if (/^Tổ chức/.test(lct)) { ca.ten = 'CÔNG TY CỔ PHẦN ĐẦU TƯ HÀ THÀNH'; ca.so = lct === 'Tổ chức khác' ? '' : q; if (lct === 'Tổ chức khác') ca.ten = q.toLocaleUpperCase('vi'); }
    else { ca.ten = 'KIM MIN JUN'; ca.so = q; ca.qghc = 'Hàn Quốc'; }
    return ca;
  }
  function moTraCuuCT() {
    MB.traChuThe({ ds: DM06, lct: gtO(MB.scr(), 'Loại chủ thể'), chon: function (r) { dienForm(r.goc); },
      tim: function (lct, q) {
        var r = mauKq(lct, q); if (lct === DM06[0] || lct === DM06[1]) DAN_CU[r.so] = r.ten;
        return [{ goc: r, ten: r.ten, so: r.so, ngs: r.ngs, qghc: lct === 'Người nước ngoài' ? r.qghc : '', dc: dc(r) }];
      } });
  }
  function quetCanCuoc() {
    MB.quet(function () {
      dienForm({ lct: DM06[0], ten: 'HOÀNG THU HÀ', ngs: '02/09/1990', so: '001190027345', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', px: 'Phường Cầu Giấy', ct: 'Số 21 ngõ 102 phố Trần Duy Hưng' });
      MB.bao('Đã đọc thông tin từ thẻ Căn cước.');
    }, { tieuDe: 'Quét mã QR căn cước', ghi: 'Đưa mã QR ở mặt trước thẻ Căn cước vào giữa khung' });
  }
  function luuBen(loai) {
    var scr = MB.scr(), td = TD(MB.tt), t = tde(td), sua = td.sua && td.sua.loai === loai ? td.sua : null, r = {};
    xoaLoi();
    if (!MB.kiem()) return;
    if (!MB.kiemDai([['Họ và tên', 255], ['Tên tổ chức', 255], ['Tên ' + t.bnbd, 255], ['Số Hộ chiếu', 50], ['Số thẻ cư trú', 255], ['Địa chỉ chi tiết', 500]], scr)) return;
    if (loai === 'bbd') {
      r.lct = gtO(scr, 'Loại chủ thể');
      var vg = scr.querySelector('[data-lct="' + r.lct + '"]');
      NHOM_LCT[r.lct].forEach(function (f) { r[f[1]] = gtO(vg, f[0]); });
      if (r.lct === DM06[0]) {
        if (!/^\d{12}$/.test(r.so)) { loiO(vg, 'Số CMND/Căn cước công dân/Chứng minh quân đội', 'Số CMND/Căn cước công dân/Chứng minh quân đội gồm 12 chữ số.'); return; }
        if (soNgay(r.ngs) > NAY) { loiO(vg, 'Ngày tháng năm sinh', 'Ngày nhập vào không được lớn hơn ngày hiện tại'); return; }
      }
      docDiaChi(scr, r);
      var nhanSoTr = { 'Công dân Việt Nam': 'Số CMND/Căn cước công dân/Chứng minh quân đội', 'Người nước ngoài': 'Số Hộ chiếu', 'Người không quốc tịch cư trú tại Việt Nam': 'Số thẻ cư trú' }[r.lct] || 'Mã số thuế';
      if (r.so && td.bbd.some(function (x, j) { return (!sua || j !== sua.i) && x.so === r.so; })) { baoLoi('Dữ liệu ' + nhanSoTr + " '" + esc(r.so) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return; }
      /* Đối chiếu dân cư: khớp thì lưu và khóa sửa; không khớp thì cảnh báo, người dùng xác nhận mới lưu */
      if (r.lct === DM06[0] || r.lct === DM06[1]) {
        var truoc = sua ? td[loai][sua.i] : null;
        if (truoc && truoc.so === r.so && truoc.ten === r.ten) r.csdl = truoc.csdl;
        else if (DAN_CU[r.so] === r.ten) r.csdl = 1;
        else {
          r.csdl = 0;
          MB.hoi('Xác nhận lưu thông tin', 'Thông tin Bên bảo đảm (' + (r.lct === DM06[0] ? 'Họ và tên, Số CMND/Căn cước công dân/Chứng minh quân đội' : 'Tên tổ chức, Mã số thuế') + ') không khớp hoặc không tồn tại trên Cơ sở dữ liệu Quốc gia về dân cư. Bạn có chắc chắn muốn tiếp tục lưu thông tin này không?',
            [['Không đồng ý'], ['Đồng ý', 'dam', function () { ghiBen(td, loai, sua, r); }]]);
          return;
        }
      }
    } else {
      r.ten = gtO(scr, 'Tên ' + t.bnbd); docDiaChi(scr, r);
      if (td.bnbd.some(function (x, j) { return (!sua || j !== sua.i) && x.ten === r.ten && dc(x) === dc(r); })) { baoLoi("Dữ liệu Tên và Địa chỉ '" + esc(r.ten + ', ' + dc(r)) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return; }
    }
    ghiBen(td, loai, sua, r);
  }
  function ghiBen(td, loai, sua, r) {
    if (sua) {
      var s = td[loai][sua.i];
      if (!s.ban) s.ban = sao(s);
      Object.keys(r).forEach(function (k) { s[k] = r[k]; });
      if (s.bd !== 'Bổ sung mới') { s.bd = 'Sửa thông tin'; s.cu = moTa(s.ban); }
    } else { r.bd = 'Bổ sung mới'; td[loai].push(r); }
    td.sua = null;
    MB.bao(sua ? 'Cập nhật thông tin thành công.' : 'Đã thêm vào danh sách.'); MB.lui();
  }
  function veFormBnbd(tt) {
    var td = TD(tt), t = tde(td), s = dangSua(td, 'bnbd'), x = s || { qg: 'Việt Nam' };
    var body = truong('Tên ' + t.bnbd, s ? esc(s.ten) : '', { bb: 1, ph: 'Nhập tên ' + t.bnbd.toLowerCase() }) + muc('Địa chỉ', 'fa-location-dot') + oDiaChi(x);
    return khung({ nav: nav({ tieuDe: s ? 'Sửa thông tin: ' + s.ten : 'Thêm ' + t.bnbd, lui: 'Quay lại' }), body: body, duoi: s ? btn('Hủy', 't') + btn('Cập nhật', 'f') : btn('Thêm vào danh sách', 'f') });
  }
  function themNguoiDangKy() {
    var td = TD(MB.tt), r = { ten: 'NGUYỄN THỊ LAN', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', px: 'Phường Cửa Nam', ct: 'Số 12 phố Tràng Thi', bd: 'Bổ sung mới' };
    if (td.bnbd.some(function (x) { return x.ten === r.ten && dc(x) === dc(r); })) { baoLoi("Dữ liệu Tên và Địa chỉ '" + r.ten + ', ' + dc(r) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return; }
    td.bnbd.push(r); td.daThemTK = 1; MB.ve(); MB.bao('Đã thêm người đăng ký vào danh sách.');
  }

  /* ---------- Tài sản bảo đảm theo loại ---------- */
  var TD_MUC = { xe: ['Số khung', 'fa-car'], thuy: ['Phương tiện', 'fa-ship'], quyen: ['Quyền tài sản', 'fa-scale-balanced'], dsk: ['Các động sản khác', 'fa-boxes-stacked'], cay: ['Cây hằng năm, công trình tạm', 'fa-seedling'], hang: ['Hàng hóa luân chuyển, kho hàng', 'fa-warehouse'], ck: ['Chứng khoán', 'fa-chart-line'] };
  function khoaLoai(td) { var r = {}; KTS.forEach(function (k) { var v = td.ts[k]; r[k] = Array.isArray(v) && v.some(function (x) { return x.bd === 'Đang xử lý tài sản'; }); }); return r; }
  function chonDuoc(x) { return ['Rút bớt', 'Đang xử lý tài sản', 'Đã hủy'].indexOf(x.bd) < 0; }
  function dongTb(x) { return [x.giay ? 'bản giấy' : '', x.dt ? 'bản điện tử' : ''].filter(Boolean).join(', '); }
  function ctTs(k, x) {
    var tb = dongTb(x);
    return (k === 'xe' ? ['Nhãn hiệu, màu sơn: ' + esc(x.nh || '---'), 'Số khung: ' + esc(x.sk || '---'), 'Số máy: ' + esc(x.sm || '---'), 'Biển số: ' + esc(x.bs || '---')]
      : ['Chủ sở hữu: ' + esc(x.chu || '---'), 'Số đăng ký, cơ quan cấp: ' + esc(x.sdk || '---'), 'Cấp phương tiện: ' + esc(x.cap || '---')])
      .concat(tb ? ['Thông báo ' + tb + ': ' + esc(x.cq || '---')] : []).map(function (c) { return '<div class="hs-p">' + c + '</div>'; }).join('') +
      (x.cu ? '<div class="hs-p" style="color:var(--orange)">Trước khi sửa: ' + esc(x.cu) + '</div>' : '');
  }
  /* che: 'sua' (có ô chọn, chạm mở thao tác), 'khoa' (chỉ đọc, có nhãn biến động), 'xem' (Xem lại: không nhãn, không ô chọn) */
  function theTs(k, x, i, che) {
    var rut = x.bd === 'Rút bớt';
    return '<div class="card' + (che === 'sua' ? ' vien v-' + (MAU_BD[x.bd] || 'neu') + '" data-ts="' + k + '" data-i="' + i + '"' : '"') +
      ' style="' + (che === 'sua' ? '' : 'border-left:4px solid ' + ({ ok: '#059669', err: '#DC2626', warn: '#D97706', neu: '#9CA3AF' }[MAU_BD[x.bd] || 'neu']) + ';') + (x.bd === 'Đã hủy' ? 'opacity:.62' : '') + '">' +
      '<div class="hs-1"' + (che === 'sua' && chonDuoc(x) ? ' style="gap:8px;justify-content:flex-start"' : '') + '>' +
      (che === 'sua' && chonDuoc(x) ? '<div class="ck chon-dong" style="flex:none"><i class="fa-regular fa-square"></i></div>' : '') +
      '<span class="hs-m" style="flex:1;min-width:0' + (rut ? ';text-decoration:line-through' + (che === 'xem' ? ';color:var(--red)' : '') : '') + '">' + (i + 1) + '. ' + esc(x.ten) + '</span>' + (che === 'xem' ? '' : nhanBD(x.bd)) + '</div>' + ctTs(k, x) + '</div>';
  }
  function khopLoc(k, x, loc) {
    if (!loc) return true;
    function co(a, b) { return !b || String(a || '').toLowerCase().indexOf(b.toLowerCase()) >= 0; }
    return k === 'xe' ? (!loc.ten || loc.ten === 'Tất cả' || x.ten === loc.ten) && co(x.sk, loc.sk) && co(x.sm, loc.sm) && co(x.bs, loc.bs) : co(x.ten, loc.ten) && co(x.chu, loc.chu) && co(x.sdk, loc.sdk);
  }
  /* Danh sách Số khung, Phương tiện: thêm, xóa theo ô chọn, tìm kiếm nhanh, chọn tất cả, gửi tệp tin */
  function khoiDong(td, k) {
    var ds = td.ts[k] || [], loc = (td.loc || {})[k], n = ds.filter(function (x) { return khopLoc(k, x, loc); }).length, x1 = k === 'xe', ten = x1 ? 'số khung' : 'phương tiện', duoi = x1 ? 'xe' : 'pt';
    return '<div style="display:flex;gap:10px;margin:6px 0 8px">' + btn('Thêm ' + ten, 't', 'fa-plus').replace('class="btn t"', 'class="btn t k-them-' + duoi + '" style="font-size:15px"') + btn('Xóa ' + ten, 'r', 'fa-trash').replace('class="btn r"', 'class="btn r k-xoa-' + duoi + '" style="font-size:15px"') + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin:2px 0 8px;font-size:14px"><span class="lk k-loc-' + duoi + '"><i class="fa-solid fa-filter"></i> Tìm kiếm ' + ten + '</span>' +
        (loc ? '<span class="hs-p">Đang hiển thị ' + n + '/' + ds.length + ' · <span class="lk k-xl-' + duoi + '">Xóa lọc</span></span>' : '<span class="hs-p">' + ds.length + ' ' + ten + '</span>') + '</div>' +
      (ds.some(function (x) { return chonDuoc(x) && khopLoc(k, x, loc); }) ? '<div class="ck chon-het" data-loai="' + k + '"><i class="fa-regular fa-square"></i>Chọn tất cả</div>' : '') +
      '<div class="ds-' + k + '">' + (n ? ds.map(function (x, i) { return khopLoc(k, x, loc) ? theTs(k, x, i, 'sua') : ''; }).join('') : trongKq('Chưa có dữ liệu.', x1 ? 'fa-car-side' : 'fa-ship')) + '</div>' +
      (x1 && td.canCM ? khoiPdf(td.tepCC ? [td.tepCC] : [], 'Tài liệu chứng minh quyền sở hữu phương tiện', { bb: 1, ghi: 'Chỉ nhận 01 tệp định dạng .pdf. Dung lượng tệp tin tối đa 20MB.' }).replace('class="khoi-tep"', 'class="khoi-tep t-cc"') + '<div style="height:10px"></div>' : '') +
      nhom('', [dong({ ic: 'fa-file-excel', mau: '#047857', chu: 'Gửi tệp tin danh sách ' + ten, phu: 'Tệp .xls, .xlsx theo file mẫu', cls: 'k-imp-' + duoi })]);
  }
  /* Nội dung chỉ đọc của một loại tài sản: dùng ở phần Tài sản khi chưa mở khóa và ở Xem lại */
  function docTsHtml(td, k, che) {
    var v = td.ts[k], cc = v.cc === 1;
    function gt(x) { return esc(x || '---'); }
    if (k === 'xe' || k === 'thuy') return v.map(function (x, i) { return che === 'xem' && x.bd === 'Đã hủy' ? '' : theTs(k, x, i, che); }).join('');
    if (k === 'quyen') return nhom('', [kv('Tên quyền tài sản được dùng để bảo đảm', gt(v.ten)), kv('Căn cứ phát sinh quyền', cc ? 'Quyền tài sản phát sinh từ căn cứ khác' : 'Quyền tài sản phát sinh từ hợp đồng')].concat(cc
      ? [kv('Tên căn cứ', gt(v.khTen)), kv('Tên chủ thể ban hành căn cứ', gt(v.khCq)), kv('Số căn cứ', gt(v.khSo)), kv('Thời điểm có hiệu lực hoặc thời điểm ký', gt(v.khNgay))]
      : [kv('Tên hợp đồng', gt(v.hdTen)), kv('Số hợp đồng', gt(v.hdSo)), kv('Thời điểm có hiệu lực', gt(v.hdNgay)), kv('Các bên tham gia xác lập hợp đồng', gt(v.hdBen))]));
    if (k === 'hang') return nhom('', [kv('Hàng hóa luân chuyển / Kho hàng', [v.lc ? 'Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh' : '', v.kho ? 'Kho hàng' : ''].filter(Boolean).join('; ') || '---')]
      .concat(v.lc ? [kv('Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', gt(v.ten))] : []).concat(v.kho ? [kv('Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', gt(v.dc))] : []));
    if (k === 'ck') return nhom('', [kv('Mô tả chứng khoán', gt(v.mo)), kv('Thời điểm đăng ký', (v.gio || '--') + ':' + (v.phut || '--') + ' ngày ' + (v.ngay || '--') + '/' + (v.thang || '--') + '/' + (v.nam || '----'))].concat([v.t1, v.t2].filter(Boolean).map(function (f) { return dongTep(f, false); })));
    return nhom('', [kv('Mô tả', gt(v.mo))]);
  }
  function khoiLoai(td, k) {
    var v = td.ts[k] || (k === 'xe' || k === 'thuy' ? [] : {}), on = td.chon.indexOf(k) >= 0, h = '';
    if (k === 'xe') h = muc('Số khung', 'fa-car') + luuY('Lưu ý: Để có đủ thông tin đáp ứng yêu cầu kết nối, chia sẻ dữ liệu với Cục CSGT, đề nghị người yêu cầu đăng ký kê khai Biển số của phương tiện theo Giấy chứng nhận nhưng không nhập thông tin "(T)" hoặc "(V)", nếu có trên Giấy chứng nhận.') + khoiDong(td, 'xe');
    else if (k === 'thuy') h = muc('Phương tiện', 'fa-ship') + khoiDong(td, 'thuy');
    else if (k === 'quyen') h = muc('Quyền tài sản', 'fa-scale-balanced') +
      truong('Tên quyền tài sản được dùng để bảo đảm', esc(v.ten || ''), { bb: 1, cao: 1, ph: 'Kê khai tên quyền cụ thể hoặc các, tất cả quyền tài sản.' }) +
      nhanTruong('Căn cứ phát sinh quyền', 1) + '<div class="grp g-cc">' + chon('Quyền tài sản phát sinh từ hợp đồng', '', v.cc === 0) + chon('Quyền tài sản phát sinh từ căn cứ khác', '', v.cc === 1) + '</div><div style="height:12px"></div>' +
      vung('cc0', v.cc === 0, truong('Tên hợp đồng', esc(v.hdTen || ''), { bb: 1, ph: 'Nhập tên hợp đồng' }) + truong('Số hợp đồng', esc(v.hdSo || ''), { ph: 'Nhập số hợp đồng' }) +
        truong('Thời điểm có hiệu lực', v.hdNgay || '', { bb: 1, ngay: 1 }) +
        truong('Các bên tham gia xác lập hợp đồng', esc(v.hdBen || ''), { bb: 1, cao: 1, ph: 'Nhập tên các bên tham gia' })) +
      vung('cc1', v.cc === 1, truong('Tên căn cứ', esc(v.khTen || ''), { bb: 1, ph: 'Nhập tên căn cứ' }) + truong('Tên chủ thể ban hành căn cứ', esc(v.khCq || ''), { bb: 1, ph: 'Nhập tên chủ thể ban hành' }) +
        truong('Số căn cứ', esc(v.khSo || ''), { ph: 'Nhập số căn cứ' }) +
        truong('Thời điểm có hiệu lực hoặc thời điểm ký', v.khNgay || '', { bb: 1, ngay: 1 }));
    else if (k === 'cay') h = muc('Cây hằng năm, công trình tạm', 'fa-seedling') + truong('Mô tả tài sản', esc(v.mo || ''), { bb: 1, cao: 1, ph: 'Mô tả tài sản bảo đảm' });
    else if (k === 'dsk') h = muc('Các động sản khác', 'fa-boxes-stacked') + truong('Mô tả tài sản', esc(v.mo || ''), { bb: 1, cao: 1, ph: 'Mô tả tài sản bảo đảm' });
    else if (k === 'hang') h = muc('Hàng hóa luân chuyển, kho hàng', 'fa-warehouse') + '<div class="g-hang">' + oCk('Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh', v.lc, 'lc') + oCk('Kho hàng', v.kho, 'kho') + '</div><div style="height:8px"></div>' +
      vung('hlc', v.lc, truong('Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', esc(v.ten || ''), { bb: 1, cao: 1, ph: 'Kê khai tên hàng hóa.' })) +
      vung('hkho', v.kho, truong('Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', esc(v.dc || ''), { bb: 1, cao: 1, ph: 'Nhập địa chỉ, số hiệu kho' }));
    else if (k === 'ck') h = muc('Chứng khoán', 'fa-chart-line') + truong('Mô tả chứng khoán', esc(v.mo || ''), { bb: 1, cao: 1, ph: 'Mô tả chứng khoán' }) +
      nhanTruong('Thời điểm đăng ký', 1) + '<div style="display:flex;gap:6px">' + [['Giờ', 'gio'], ['Phút', 'phut'], ['Ngày', 'ngay'], ['Tháng', 'thang'], ['Năm', 'nam']].map(function (p) {
        return '<div style="flex:' + (p[0] === 'Năm' ? 1.5 : 1) + ';min-width:0">' + truong(p[0], v[p[1]] || '', { bb: 1, so: 1, ph: p[0] === 'Năm' ? 'yyyy' : '--' }) + '</div>';
      }).join('') + '</div>' +
      khoiPdf(v.t1 ? [v.t1] : [], 'Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm khi trở thành chứng khoán không đăng ký tập trung', { bb: 1 }) +
      '<div style="height:10px"></div>' +
      khoiPdf(v.t2 ? [v.t2] : [], 'Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam cấp', { bb: 1,
        ghi: 'Hợp đồng bảo đảm: bản chính hoặc bản sao có chứng thực. Văn bản xác nhận do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam cấp: bản chính. Dung lượng mỗi tệp tin tối đa 20MB.' });
    return '<div data-khoi="' + k + '"' + (on ? '' : ' style="display:none"') + '>' + h + '</div>';
  }
  function veTS(tt, k) {
    var td = tdLoai(tt, k), t = tde(td), khoa = khoaLoai(td), hd = td.goc.hinh === 'Hợp đồng';
    if (!td.moTs) return khung({ nav: navPhan(td, hd ? 'Tài sản' : 'Tài sản bảo đảm'), duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f'),
      body: buoc6(4, td) + btn('Mở khóa chỉnh sửa', 't', 'fa-lock-open') + '<div style="height:12px"></div>' +
        muc('Loại tài sản', 'fa-list-check') + '<div class="card" style="padding:4px 14px">' + KTS.map(function (x, i) { return ckKhoa(TS7[i], td.chon.indexOf(x) >= 0); }).join('') + '</div>' +
        td.chon.map(function (x) { return muc(TD_MUC[x][0], TD_MUC[x][1]) + docTsHtml(td, x, 'khoa'); }).join('') });
    var ds = KTS.map(function (x, i) {
      var on = td.chon.indexOf(x) >= 0;
      if (khoa[x]) return '<div style="display:flex;gap:8px;align-items:flex-start;padding:7px 0;font-size:15px;line-height:20px;color:var(--l2)"><i class="fa-solid fa-square-check" style="margin-top:2px;color:var(--l3)"></i><div>' + TS7[i] +
        ' <i class="fa-solid fa-lock"></i><div class="hint">Tài sản đang thuộc thông báo xử lý; thực hiện Thay đổi/Xóa thông báo trước.</div></div></div>';
      return oCk(TS7[i], on, x);
    }).join('');
    var body = buoc6(4, td) +
      muc('Loại tài sản', 'fa-list-check') + '<div class="card g-loai" style="padding:4px 14px">' + ds + '</div>' +
      KTS.map(function (x) { return khoiLoai(td, x); }).join('');
    return khung({ nav: navPhan(td, hd ? 'Tài sản' : 'Tài sản bảo đảm'), body: body, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
  }
  function sauTS(scr, tt) {
    var td = TD(tt);
    if (!td.moTs) return;
    [].forEach.call(scr.querySelectorAll('.chon-het'), function (c) {
      var ds = scr.querySelectorAll('[data-ts="' + c.dataset.loai + '"] .chon-dong');
      function dat(o, on) { o.querySelector('i').className = on ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; }
      c.addEventListener('mb-doi', function (e) { [].forEach.call(ds, function (o) { dat(o, e.detail); }); });
      [].forEach.call(ds, function (o) { o.addEventListener('mb-doi', function () { dat(c, [].every.call(ds, bat)); }); });
    });
    scr.querySelector('.body').addEventListener('input', function () { td.doi.ts = 1; });
    scr.addEventListener('mb-doi', function (e) {
      if (e.target.closest && e.target.closest('.chon-dong, .chon-het')) return;
      var c = e.target.closest ? e.target.closest('.ck[data-k]') : null;
      if (c && KTS.indexOf(c.dataset.k) >= 0) {
        var k = c.dataset.k, on = !!e.detail, i = td.chon.indexOf(k);
        if (on && i < 0) td.chon.push(k); if (!on && i >= 0) td.chon.splice(i, 1);
        if (on && !td.ts[k]) td.ts[k] = k === 'xe' || k === 'thuy' ? [] : {};
        var b = scr.querySelector('[data-khoi="' + k + '"]'); if (b) b.style.display = on ? '' : 'none';
      }
      var g = scr.querySelector('.g-cc'); if (g) { var n = radioChon(g); hien(scr, 'cc0', n === 0); hien(scr, 'cc1', n === 1); }
      var gh = scr.querySelector('.g-hang'); if (gh) { hien(scr, 'hlc', bat(gh.querySelector('[data-k="lc"]'))); hien(scr, 'hkho', bat(gh.querySelector('[data-k="kho"]'))); }
      td.doi.ts = 1;
    });
    ganPdf(scr);
  }
  function thaoTacTS(el) {
    var k = el.dataset.ts, i = +el.dataset.i, td = TD(MB.tt), x = td.ts[k][i], ds = [], dich = k === 'xe' ? 'II.05-12' : 'II.05-14';
    if (x.bd === 'Đang xử lý tài sản') { MB.hoi('Tài sản đang xử lý', 'Tài sản đang thuộc thông báo xử lý; thực hiện Thay đổi/Xóa thông báo trước.', [['Đóng', 'dam']]); return; }
    if (x.bd === 'Đã hủy') { MB.hoi('Tài sản đã hủy', 'Tài sản đã bị hủy đăng ký, chỉ được xem, không thuộc phạm vi thay đổi.', [['Đóng', 'dam']]); return; }
    if (x.bd === 'Rút bớt') ds.push(['Hoàn tác', 'fa-rotate-left', function () { x.bd = x.bdCu || 'Đang bảo đảm'; delete x.bdCu; MB.ve(); }]);
    else {
      ds.push(['Sửa thông tin', 'fa-pen', function () { ghiTs(); td.suaTs = { k: k, i: i }; MB.di(dich); }]);
      if (x.bd === 'Sửa thông tin') ds.push(['Hoàn tác', 'fa-rotate-left', function () { var b = x.ban; Object.keys(x).forEach(function (z) { delete x[z]; }); Object.keys(b).forEach(function (z) { x[z] = b[z]; }); MB.ve(); }]);
      if (x.bd === 'Bổ sung mới') ds.push(['Xóa khỏi danh sách', 'fa-trash', function () { td.ts[k].splice(i, 1); MB.ve(); }, 'do']);
      else ds.push(['Rút bớt', 'fa-minus', function () { x.bdCu = x.bd; x.bd = 'Rút bớt'; MB.ve(); }, 'do']);
    }
    MB.hanhDong(k === 'xe' ? x.ten + ' ' + x.nh : x.ten, ds.map(function (d) { var f = d[2]; return [d[0], d[1], function () { ghiTs(); f(); }].concat(d.slice(3)); }));
  }
  /* Xóa theo ô chọn: tài sản đang có trong hồ sơ chuyển «Rút bớt», tài sản «Bổ sung mới» loại khỏi danh sách */
  function xoaDong(k) {
    var td = TD(MB.tt), chon = [], ten = k === 'xe' ? 'số khung' : 'phương tiện';
    [].forEach.call(MB.scr().querySelectorAll('[data-ts="' + k + '"]'), function (c) { if (bat(c.querySelector('.chon-dong'))) chon.push(+c.dataset.i); });
    if (!chon.length) { MB.hoi('Lỗi xóa ' + ten, 'Vui lòng tích chọn ít nhất một ' + ten + ' để thực hiện thao tác xóa.', [['Đóng', 'dam']]); return; }
    ghiTs();
    td.ts[k] = td.ts[k].filter(function (x, i) {
      if (chon.indexOf(i) < 0) return true;
      if (x.bd === 'Bổ sung mới') return false;
      x.bdCu = x.bd; x.bd = 'Rút bớt'; return true;
    });
    MB.xoaGt(); MB.ve(); MB.bao('Đã xóa ' + chon.length + ' ' + ten + '.');
  }
  function datLoc(k, l) { var td = TD(MB.tt); ghiTs(); td.loc = td.loc || {}; td.loc[k] = l; MB.xoaGt(); MB.ve(); }
  function moLoc(k) {
    var loc = (TD(MB.tt).loc || {})[k] || {}, x1 = k === 'xe';
    MB.bang({ tieuDe: x1 ? 'Tìm kiếm số khung' : 'Tìm kiếm phương tiện',
      noiDung: x1 ? truong('Tên phương tiện', loc.ten || 'Tất cả', { ds: ['Tất cả'].concat(DM41), nguon: 'Danh mục Tên phương tiện' }) + truong('Số khung', esc(loc.sk || ''), { ph: 'Nhập số khung...' }) + truong('Số máy', esc(loc.sm || ''), { ph: 'Nhập số máy...' }) + truong('Biển số', esc(loc.bs || ''), { ph: 'Nhập biển số...' })
        : truong('Tên phương tiện', esc(loc.ten || ''), { ph: 'Nhập tên phương tiện...' }) + truong('Tên chủ phương tiện', esc(loc.chu || ''), { ph: 'Nhập tên chủ phương tiện...' }) + truong('Số đăng ký', esc(loc.sdk || ''), { ph: 'Nhập số đăng ký...' }),
      duoi: btn('Xóa lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [['.btn', 'Xóa lọc', function () { MB.dong(); datLoc(k, null); }],
        ['.btn', 'Tìm kiếm', function (el) {
          var g = el.closest('.lop'), l = x1 ? { ten: gtO(g, 'Tên phương tiện'), sk: gtO(g, 'Số khung'), sm: gtO(g, 'Số máy'), bs: gtO(g, 'Biển số') } : { ten: gtO(g, 'Tên phương tiện'), chu: gtO(g, 'Tên chủ phương tiện'), sdk: gtO(g, 'Số đăng ký') };
          MB.dong(); datLoc(k, Object.keys(l).some(function (z) { return l[z] && l[z] !== 'Tất cả'; }) ? l : null);
        }]] });
  }
  /* Ghi giá trị đang nhập của các khối tài sản vào hồ sơ đang soạn */
  function ghiTs() {
    var scr = MB.scr(), td = TD(MB.tt), b;
    if (!td.moTs || !scr.querySelector('[data-khoi]')) return;
    function co(k) { return td.chon.indexOf(k) >= 0 ? scr.querySelector('[data-khoi="' + k + '"]') : null; }
    function doc(vg, nhan, cu) { return timFl(vg, nhan) ? gtO(vg, nhan) : (cu || ''); }
    if ((b = co('quyen'))) {
      var q = td.ts.quyen, n = radioChon(b.querySelector('.g-cc')); q.ten = doc(b, 'Tên quyền tài sản được dùng để bảo đảm', q.ten); if (n >= 0) q.cc = n;
      q.hdTen = doc(b, 'Tên hợp đồng', q.hdTen); q.hdSo = doc(b, 'Số hợp đồng', q.hdSo); q.hdNgay = doc(b, 'Thời điểm có hiệu lực', q.hdNgay); q.hdBen = doc(b, 'Các bên tham gia xác lập hợp đồng', q.hdBen);
      q.khTen = doc(b, 'Tên căn cứ', q.khTen); q.khCq = doc(b, 'Tên chủ thể ban hành căn cứ', q.khCq); q.khSo = doc(b, 'Số căn cứ', q.khSo); q.khNgay = doc(b, 'Thời điểm có hiệu lực hoặc thời điểm ký', q.khNgay);
    }
    ['cay', 'dsk'].forEach(function (k) { var bk = co(k); if (bk) td.ts[k].mo = gtO(bk, 'Mô tả tài sản'); });
    if ((b = co('hang'))) {
      var hh = td.ts.hang; hh.lc = bat(b.querySelector('[data-k="lc"]')) ? 1 : 0; hh.kho = bat(b.querySelector('[data-k="kho"]')) ? 1 : 0;
      hh.ten = doc(b, 'Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', hh.ten); hh.dc = doc(b, 'Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', hh.dc);
    }
    if ((b = co('ck'))) {
      var c = td.ts.ck; c.mo = gtO(b, 'Mô tả chứng khoán'); ['gio', 'phut', 'ngay', 'thang', 'nam'].forEach(function (p, i) { c[p] = gtO(b, ['Giờ', 'Phút', 'Ngày', 'Tháng', 'Năm'][i]); });
      var kt = b.querySelectorAll('.khoi-tep'); c.t1 = layTep(kt[0]); c.t2 = layTep(kt[1]);
    }
    if (scr.querySelector('.t-cc')) td.tepCC = tenTep(scr, '.t-cc');
  }
  function hopDo(chu) { return '<div style="text-align:center"><i class="fa-solid fa-circle-xmark" style="color:#DC2626;font-size:34px;margin-bottom:8px"></i><br>' + chu + '</div>'; }
  function luuTS() {
    var scr = MB.scr(), td = TD(MB.tt), ok = true, n;
    xoaLoi();
    if (!td.chon.length) { baoLoi('Cần chọn một hoặc nhiều tài sản bằng cách đánh dấu nhiều loại tài sản.'); return; }
    if (td.moTs) {
      ok = MB.kiem();
      var g = scr.querySelector('.g-cc');
      if (g && g.offsetParent !== null && radioChon(g) < 0) ok = loiDuoi(g, 'Vui lòng chọn căn cứ phát sinh quyền: từ hợp đồng hoặc từ căn cứ khác.') && ok;
      var gh = scr.querySelector('.g-hang');
      if (gh && gh.offsetParent !== null && !bat(gh.querySelector('[data-k="lc"]')) && !bat(gh.querySelector('[data-k="kho"]'))) ok = loiDuoi(gh, 'Vui lòng chọn ít nhất một: Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh hoặc Kho hàng.') && ok;
      ['xe', 'thuy'].forEach(function (k) {
        if (td.chon.indexOf(k) >= 0 && !(td.ts[k] || []).some(con)) ok = loiDuoi(scr.querySelector('.ds-' + k), 'Đây là trường bắt buộc') && ok;
      });
      if (!ok) return;
      if (!MB.kiemDai([['Tên quyền tài sản được dùng để bảo đảm', 2000], ['Tên hợp đồng', 500], ['Số hợp đồng', 100], ['Các bên tham gia xác lập hợp đồng', 2000], ['Tên căn cứ', 500], ['Tên chủ thể ban hành căn cứ', 500], ['Số căn cứ', 100], ['Mô tả tài sản', 2000], ['Mô tả chứng khoán', 2000],
        ['Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', 2000], ['Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', 2000]], scr)) return;
      for (n = 0; n < 2; n++) {
        var nh = ['Thời điểm có hiệu lực', 'Thời điểm có hiệu lực hoặc thời điểm ký'][n];
        if (soNgay(gtO(scr, nh)) > NAY) { loiO(scr, nh, nh + ' không được lớn hơn ngày hiện tại'); return; }
      }
      ghiTs();
    }
    if (!coDoi(td)) { baoLoi(MSG.k023); return; }
    /* Các trường hợp cảnh báo TH4 đến TH7 (dữ liệu mẫu nêu ở thuyết minh) */
    var co = function (k) { return td.chon.indexOf(k) >= 0; }, dsXe = co('xe') ? td.ts.xe.filter(con) : [];
    if (NGOAI_TQ.test([co('cay') ? td.ts.cay.mo : '', co('dsk') ? td.ts.dsk.mo : ''].join(' '))) { MB.hoi('Thông báo', hopDo('Tài sản không thuộc thẩm quyền đăng ký của Bộ Tư pháp'), [['Đóng', 'dam']]); return; }
    if (dsXe.some(function (x) { return KE_BIEN_SK.indexOf(x.sk) >= 0; }) || td.bbd.some(function (x) { return con(x) && KE_BIEN_SO.indexOf(x.so) >= 0; })) { MB.hoi('CẢNH BÁO KÊ BIÊN', hopDo('Tài sản hoặc Chủ thể đang nằm trong danh sách thi hành án'), [['Đóng', 'dam']]); return; }
    var maCK = co('ck') && VSDC.filter(function (m) { return new RegExp('\\b' + m + '\\b').test(td.ts.ck.mo); })[0];
    if (maCK) { MB.hoi('Thông báo', hopDo('Mã chứng khoán ' + maCK + ' đã được lưu ký tập trung'), [['Đóng', 'dam']]); return; }
    var kcc = dsXe.filter(function (x) { return KHONG_CHINH_CHU.indexOf(x.sk) >= 0; })[0];
    if (kcc && !td.tepCC) {
      MB.hoi('CẢNH BÁO', '<div style="text-align:center"><i class="fa-solid fa-triangle-exclamation" style="color:#D97706;font-size:34px;margin-bottom:8px"></i><br>Phương tiện có số khung ' + esc(kcc.sk) + ' không thuộc sở hữu của Bên bảo đảm theo dữ liệu đăng ký phương tiện. Vui lòng tải lên tài liệu chứng minh.</div>',
        [['Đóng', 'dam', function () { td.canCM = 1; td.moTs = 1; MB.xoaGt(); MB.ve(); MB.sau(function () { var e = MB.$('.t-cc'); if (e) e.scrollIntoView({ block: 'center' }); }, 300); }]]);
      return;
    }
    MB.di('II.05-21');
  }
  function layTep(k) { var r = k && k.querySelector('.kt-ds .row'); return r ? [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || {}).textContent || ''] : null; }

  /* Gửi tệp tin danh sách số khung, phương tiện */
  function moNhapTep(k) {
    var mau = k === 'xe' ? 'Mau_Import_SoKhung.xlsx' : 'Mau_Import_PhuongTien.xlsx', tep = k === 'xe' ? 'Danh_sach_so_khung.xlsx' : 'Danh_sach_phuong_tien.xlsx', chon = false;
    var nd = ghiNho('Chỉ nhận tệp Excel (.xls, .xlsx) theo file mẫu.') +
      nhom('', [dong({ ic: 'fa-file-excel', mau: '#047857', chu: 'Tải file mẫu', phu: mau, cls: 'k-mau' })]) +
      '<div class="tep-da" style="margin-top:12px"></div><div class="k-chon-tep" style="display:flex;margin-top:12px">' + btn('Chọn tệp tin', 't', 'fa-folder-open') + '</div><div class="kq-nhap"></div>';
    var d = MB.bang({ tieuDe: k === 'xe' ? 'Gửi tệp tin danh sách số khung' : 'Gửi tệp tin danh sách phương tiện', noiDung: nd, top: '220px',
      duoi: btn('Hủy', 't') + '<span class="btn f k-gui khoa">Gửi tệp tin</span>',
      bam: [
        ['.k-mau', null, function () { MB.chiaSe(mau); }],
        ['.k-chon-tep .btn', null, function (el) { chon = true; el.closest('.sheet').querySelector('.tep-da').innerHTML = '<div class="grp">' + dong({ ic: 'fa-file-excel', mau: '#047857', chu: tep, phu: '48 KB', chev: false }) + '</div>'; el.closest('.sheet').querySelector('.k-gui').classList.remove('khoa'); }],
        ['.sh-f .btn', 'Hủy', function () { MB.dong(); }],
        ['.k-gui', null, function (el) {
          if (!chon) return;
          var td = TD(MB.tt); ghiTs();
          if (!td.ts[k]) td.ts[k] = [];
          if (k === 'xe') { td.ts.xe.push(xe('Ô tô', 'Hyundai Accent', 'Đỏ', 'RLUAC41BP6N008214', 'G4LCN071826', '30L-215.08', 0, 0, '', 'Bổ sung mới')); td.ts.xe.push(xe('Mô tô', 'Honda Vision', 'Trắng', 'RLHJF6702PY402981', 'JF67E2084531', '29-K1 482.30', 0, 0, '', 'Bổ sung mới')); }
          else { var p = pt('Sà lan tự hành, hiệu Hoàng Gia', 'CÔNG TY TNHH THỦY SẢN BẠCH ĐẰNG', 'QN-1928', 'Sở Xây dựng tỉnh Quảng Ninh', 'VR-SI', 0, 0, ''); p.bd = 'Bổ sung mới'; td.ts.thuy.push(p); }
          var sh = el.closest('.sheet');
          sh.querySelector('.kq-nhap').innerHTML = '<div style="height:10px"></div>' + khungLoi('Đã nhập ' + (k === 'xe' ? '02/03' : '01/02') + ' dòng dữ liệu hợp lệ vào danh sách. Các dòng lỗi:', [k === 'xe' ? 'Dòng 6: Số khung bị trùng lặp.' : 'Dòng 5: Tên/Họ tên chủ phương tiện/chủ sở hữu không được để trống.']);
          sh.querySelector('.sh-f').innerHTML = '<span class="btn f k-dong">Đóng</span>';
          var b = sh.querySelector('.k-dong'); b.dataset.tt = '1'; b.addEventListener('click', function (e) { e.stopPropagation(); MB.dong(); MB.xoaGt(); MB.ve(); });
          MB.bao('Nhập thành công một phần dữ liệu từ tệp tin.');
        }]
      ] });
    return d;
  }

  /* ---------- Form số khung, phương tiện ---------- */
  function veFormXe(tt) {
    var td = TD(tt), s = td.suaTs && td.suaTs.k === 'xe' ? td.ts.xe[td.suaTs.i] : null, x = s || {};
    var body = truong('Tên phương tiện', x.ten, { bb: 1, ds: DM41, nguon: 'Danh mục Tên phương tiện' }) +
      truong('Nhãn hiệu, màu sơn', esc(x.nh || ''), { bb: 1, ph: 'Nhập nhãn hiệu, màu sơn' }) +
      truong('Số khung', esc(x.sk || ''), { bb: 1, quet: 1, ph: 'Nhập hoặc quét số khung' }) +
      truong('Số máy', esc(x.sm || ''), { ph: 'Nhập số máy' }) +
      truong('Biển số', esc(x.bs || ''), { ph: 'Nhập biển số theo Giấy chứng nhận' }) +
      muc('Yêu cầu thông báo thế chấp phương tiện', 'fa-bell') + oCk('Thông báo bản giấy', x.giay, 'giay') + oCk('Thông báo bản điện tử', x.dt, 'dt') + '<div style="height:8px"></div>' +
      truong('Tên và địa chỉ cơ quan tiếp nhận thông báo', esc(x.cq || ''), { bb: x.giay || x.dt, cao: 1, ph: 'Nhập tên và địa chỉ cơ quan tiếp nhận thông báo' });
    return khung({ nav: nav({ tieuDe: s ? 'Sửa số khung' : 'Thêm số khung', lui: 'Quay lại' }), body: body, duoi: s ? btn('Hủy', 't') + btn('Cập nhật', 'f') : btn('Thêm số khung', 'f') });
  }
  function veFormPt(tt) {
    var td = TD(tt), s = td.suaTs && td.suaTs.k === 'thuy' ? td.ts.thuy[td.suaTs.i] : null, x = s || {};
    var body = truong('Tên phương tiện, nhãn hiệu', esc(x.ten || ''), { bb: 1, ph: 'Nhập tên phương tiện, nhãn hiệu' }) +
      truong('Tên/Họ tên chủ phương tiện/chủ sở hữu', esc(x.chu || ''), { bb: 1, ph: 'Nhập tên chủ phương tiện, chủ sở hữu' }) +
      truong('Số đăng ký, Cơ quan cấp giấy chứng nhận', esc(x.sdk || ''), { ph: 'Nhập số đăng ký, cơ quan cấp' }) +
      truong('Cấp phương tiện', esc(x.cap || ''), { ph: 'Nhập cấp phương tiện' }) +
      muc('Yêu cầu thông báo thế chấp phương tiện', 'fa-bell') + oCk('Thông báo bản giấy', x.giay, 'giay') + oCk('Thông báo bản điện tử', x.dt, 'dt') + '<div style="height:8px"></div>' +
      truong('Tên và địa chỉ cơ quan tiếp nhận thông báo', esc(x.cq || ''), { bb: x.giay || x.dt, cao: 1, ph: 'Nhập tên và địa chỉ cơ quan tiếp nhận thông báo' });
    return khung({ nav: nav({ tieuDe: s ? 'Sửa phương tiện' : 'Thêm phương tiện', lui: 'Quay lại' }), body: body, duoi: s ? btn('Hủy', 't') + btn('Cập nhật', 'f') : btn('Thêm phương tiện', 'f') });
  }
  function sauFormTs(scr) {
    var fl = timFl(scr, 'Tên và địa chỉ cơ quan tiếp nhận thông báo');
    scr.addEventListener('mb-doi', function () {
      var can = bat(scr.querySelector('[data-k="giay"]')) || bat(scr.querySelector('[data-k="dt"]')), n = fl.querySelector('.fl-n'), sb0 = n.querySelector('.sao-bb');
      if (can && !sb0) n.insertAdjacentHTML('beforeend', '<span class="sao-bb">*</span>');
      if (!can && sb0) { sb0.remove(); datO(fl, gtO(scr, 'Tên và địa chỉ cơ quan tiếp nhận thông báo')); }
    });
    var sk = timFl(scr, 'Số khung'); if (sk) sk.querySelector('.ip').dataset.quet = 'RLHJF4401PY305218';
  }
  /* Giá trị cũ của đúng các ô bị sửa */
  function truocSua(k, s) {
    return (k === 'xe' ? [['ten', 'Tên phương tiện'], ['nh', 'Nhãn hiệu, màu sơn'], ['sk', 'Số khung'], ['sm', 'Số máy'], ['bs', 'Biển số'], ['cq', 'Cơ quan tiếp nhận thông báo']]
      : [['ten', 'Tên phương tiện, nhãn hiệu'], ['chu', 'Chủ sở hữu'], ['sdk', 'Số đăng ký, cơ quan cấp'], ['cap', 'Cấp phương tiện'], ['cq', 'Cơ quan tiếp nhận thông báo']])
      .filter(function (f) { return String(s[f[0]] || '') !== String(s.ban[f[0]] || ''); }).map(function (f) { return f[1] + ' ' + (s.ban[f[0]] || '---'); }).join('; ') || 'Yêu cầu thông báo ' + (dongTb(s.ban) || 'không có');
  }
  function luuTsForm(k) {
    var scr = MB.scr(), td = TD(MB.tt), sua = td.suaTs && td.suaTs.k === k ? td.suaTs : null, r, ten;
    xoaLoi();
    if (!MB.kiem()) return;
    if (!MB.kiemDai((k === 'xe' ? [['Nhãn hiệu, màu sơn', 255], ['Số khung', 50], ['Số máy', 50], ['Biển số', 50]] : [['Tên phương tiện, nhãn hiệu', 255], ['Tên/Họ tên chủ phương tiện/chủ sở hữu', 255], ['Cấp phương tiện', 50]]).concat([['Tên và địa chỉ cơ quan tiếp nhận thông báo', 500]]), scr)) return;
    var giay = bat(scr.querySelector('[data-k="giay"]')) ? 1 : 0, dt = bat(scr.querySelector('[data-k="dt"]')) ? 1 : 0, cq = gtO(scr, 'Tên và địa chỉ cơ quan tiếp nhận thông báo');
    if (k === 'xe') {
      r = { ten: gtO(scr, 'Tên phương tiện'), nh: gtO(scr, 'Nhãn hiệu, màu sơn'), sk: gtO(scr, 'Số khung'), sm: gtO(scr, 'Số máy'), bs: gtO(scr, 'Biển số') };
      if (!/^[A-Za-z0-9-]+$/.test(r.sk)) { loiO(scr, 'Số khung', 'Số khung chứa ký tự không hợp lệ.'); return; }
      if (r.sm && !/^[A-Za-z0-9-]+$/.test(r.sm)) { loiO(scr, 'Số máy', 'Số máy chứa ký tự không hợp lệ.'); return; }
      if (td.ts.xe.some(function (x, j) { return (!sua || j !== sua.i) && x.sk.toUpperCase() === r.sk.toUpperCase(); })) { baoLoi("Dữ liệu Số khung '" + esc(r.sk) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return; }
      if (/\(\s*[tv]\s*\)/i.test(r.bs)) { MB.hoi('Thông báo', 'Biển số "' + esc(r.bs) + '" không được chứa "(T)" hoặc "(V)".', [['Đóng', 'dam']]); timFl(scr, 'Biển số').querySelector('.ip').classList.add('err'); return; }
      ten = 'Số khung';
    } else {
      r = { ten: gtO(scr, 'Tên phương tiện, nhãn hiệu'), chu: gtO(scr, 'Tên/Họ tên chủ phương tiện/chủ sở hữu'), sdk: gtO(scr, 'Số đăng ký, Cơ quan cấp giấy chứng nhận'), cap: gtO(scr, 'Cấp phương tiện') };
      if (r.sdk && td.ts.thuy.some(function (x, j) { return (!sua || j !== sua.i) && x.sdk === r.sdk; })) { baoLoi("Dữ liệu Số đăng ký '" + esc(r.sdk) + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); return; }
      ten = 'Phương tiện';
    }
    if (cq && !giay && !dt) { baoLoi('Vui lòng chọn yêu cầu thông báo bằng bản giấy hoặc bản điện tử.'); return; }
    r.giay = giay; r.dt = dt; r.cq = cq;
    if (sua) {
      var s = td.ts[k][sua.i];
      if (!s.ban) s.ban = sao(s);
      Object.keys(r).forEach(function (z) { s[z] = r[z]; });
      if (s.bd !== 'Bổ sung mới') { s.bd = 'Sửa thông tin'; s.cu = s.bd === 'Sửa thông tin' ? truocSua(k, s) : ''; }
    } else { r.bd = 'Bổ sung mới'; td.ts[k].push(r); }
    td.suaTs = null;
    MB.bao(sua ? 'Cập nhật thông tin thành công.' : 'Đã thêm ' + ten.toLowerCase() + ' vào danh sách.'); MB.lui();
  }

  /* ---------- Xem trước thay đổi (MH03) ---------- */
  function noi(moiV, cuV) {
    if (String(moiV || '') === String(cuV || '')) return esc(moiV || '---');
    return '<span style="background:#FEF3C7;color:#92400E;border-radius:4px;padding:0 4px">' + esc(moiV || '---') + '</span><div class="r-p">Trước: ' + esc(cuV || '---') + '</div>';
  }
  function theXem(s, hien2) {
    var rut = s.bd === 'Rút bớt';
    return '<div class="card" style="border-left:4px solid ' + ({ ok: '#059669', err: '#DC2626', warn: '#D97706', neu: '#9CA3AF' }[MAU_BD[s.bd] || 'neu']) + '"><div class="hs-1"><span class="hs-m"' + (rut ? ' style="text-decoration:line-through;color:var(--red)"' : '') + '>' + esc(s.ten || s.mo || '') + '</span>' + nhanBD(s.bd) + '</div>' +
      (hien2 ? '<div class="hs-p">' + hien2 + '</div>' : '') + (s.cu ? '<div class="hs-p" style="color:var(--orange)">Trước khi sửa: ' + esc(s.cu) + '</div>' : '') + '</div>';
  }
  function veXem(tt) {
    var td = TD(tt), goc = td.goc, c = td.chung, t = tde(td), hd = goc.hinh === 'Hợp đồng';
    var tsHtml = td.chon.map(function (k) { return '<div class="fl-n" style="margin-top:8px">' + TS7[KTS.indexOf(k)] + '</div>' + docTsHtml(td, k, 'xem') + '<div style="height:6px"></div>'; }).join('');
    var p1 = td.nhap ? 'II.05-23' : 'II.05-04', cn = td.nguoi === NGUOI_YC[5] && td.th >= 0;
    var body = buoc6(5, td) +
      mucSua('Người yêu cầu đăng ký', 'fa-user-pen', p1) +
      nhom('', [kv('Người yêu cầu đăng ký', esc(td.nguoi || NGUOI_YC[0]))].concat(cn ? [kv('Trường hợp', TRUONG_HOP[td.th])] : []).concat(cn && td.th === 2 ? [kv('Mã số tài khoản đăng ký trực tuyến của người được đại diện', esc(td.mstk || '---'))] : [])
        .concat([kv('Họ và tên/Tên tổ chức', 'NGUYỄN THỊ LAN'), kv('Địa chỉ', 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội')])) +
      (td.tepCM ? '<div class="fl-n" style="margin-top:10px">' + (cn && td.th < 2 ? TEN_TL[td.th] : 'Tài liệu chứng minh') + '</div>' + nhom('', [dongTep(td.tepCM, false)]) : '') +
      muc('Thông tin tham chiếu hồ sơ gốc', 'fa-file-lines') +
      nhom('', [kv('Trường hợp đăng ký', 'Đăng ký thay đổi'), kv('Số đăng ký lần đầu', goc.soDK), kv('Thời điểm đăng ký lần đầu', goc.tgDK), kv('Thời điểm có hiệu lực', goc.tgHL), dongTep(['Giay_chung_nhan_goc.pdf', '312 KB'], false)]
        .concat(goc.lichSu ? [dong({ ic: 'fa-clock-rotate-left', mau: '#7C3AED', chu: 'Xem lịch sử thay đổi', cls: 'k-ls' })] : [])) +
      mucSua(t.chung, 'fa-file-contract', 'II.05-06') +
      nhom('', [kv('Cơ quan tiếp nhận', noi(c.coQuan, goc.coQuan)), kv('Loại hình giao dịch', goc.hinh), kv(hd ? 'Loại hợp đồng' : 'Loại biện pháp', noi(c.loai, goc.loai))]
        .concat([['Số hợp đồng', c.soHD, goc.soHD], ['Ngày hiệu lực hợp đồng', c.ngayHD, goc.ngayHD], ['Giá trị khoản vay hoặc nghĩa vụ (VND)', tien(c.giaTri), tien(goc.giaTri)], ['Quy mô', c.quyMo, goc.quyMo]]
          .filter(function (r) { return r[1]; }).map(function (r) { return kv(r[0], noi(r[1], r[2])); }))
        .concat(c.nu ? [kv('Chủ doanh nghiệp là nữ giới?', 'Có (Chủ doanh nghiệp nữ)')] : []).concat(c.mien ? [kv('Trường hợp được miễn nghĩa vụ nộp phí', 'Có (Được miễn nộp phí)')] : []).concat(c.mien && c.tepMien ? [dongTep(c.tepMien, false)] : [])) +
      mucSua(t.bbd, 'fa-user', 'II.05-07') + td.bbd.map(function (s) { return theXem(s, esc((s.so ? nhanSo(s.lct) + ' ' + s.so + ' · ' : '') + dc(s))); }).join('') +
      mucSua(t.bnbd, 'fa-building-columns', 'II.05-09') + td.bnbd.map(function (s) { return theXem(s, esc(dc(s))); }).join('') +
      mucSua(t.ts, 'fa-cubes', MAN_TS[goc.k]) + tsHtml;
    return khung({ nav: nav({ tieuDe: 'Xem lại thay đổi', lui: 'Quay lại' }), body: body, duoi: btn('Quay lại', 't') + btn('Lưu đăng ký', 'f') });
  }
  function luuDangKy() {
    var td = TD(MB.tt), ma = 'DK-2026-00905', so = td.goc.soDK + '-TĐ' + ((td.goc.lichSu || []).length + 1), ngay = '22/12/2026 10:15';
    td.kq = { ma: ma, so: so, ngay: ngay };
    MB.tt.hoSo = { ma: ma, loai: 'Đăng ký thay đổi', tt: td.chung.mien ? 'Chờ duyệt' : 'Chờ thanh toán', soDK: so, ngay: ngay };
    if (td.chung.mien) { MB.di('II.05-22'); return; }
    MB.tt.thanhToan = { loai: 'Đăng ký thay đổi', ma: ma, phi: 60000, sau: 'II.10-02', moi: 1, soDK: so,
      chiTiet: [['Số đăng ký lần đầu', td.goc.soDK], ['Loại hình giao dịch', td.goc.hinh]] };
    MB.di('TT-01');
  }
  function veKetQua(tt) {
    var td = TD(tt), kq = td.kq || { ma: 'DK-2026-00905', so: '1505156435-TĐ1', ngay: '22/12/2026 10:15' };
    var body = '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t">Gửi hồ sơ thành công</div>' +
      '<div class="c-p">Cảm ơn Quý khách đã gửi yêu cầu. Hồ sơ của Quý khách đã được tiếp nhận thành công và đang được xử lý.</div>' +
      nhom('', [kv('Số đăng ký thay đổi', kq.so), kv('Mã hồ sơ', kq.ma), kv('Thời điểm gửi', kq.ngay), kv('Trạng thái', tag('Chờ duyệt'))]) +
      '<div style="text-align:center;margin:14px 0"><span class="lk">Xem chi tiết hồ sơ</span></div>';
    return khung({ body: body, duoi: btn('Đồng ý', 'f') });
  }

  /* ---------- Khai báo phần ---------- */
  var GHI_TS = 'Mặc định chỉ đọc theo phiên bản hiện hành, «Mở khóa chỉnh sửa» mới cho sửa. Tích, bỏ tích loại tài sản (danh mục Loại tài sản [DM_07]) thì hiện, ẩn khối nhập của loại đó ngay bên dưới. Loại có tài sản «Đang xử lý tài sản» bị khóa, không bỏ tích được.';
  function manTS(ma, k, uc, ten, ghiRieng) {
    return { ma: ma, ten: ten, uc: uc, cha: 'II.05-09',
      ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối VI. Tài sản bảo đảm (tên động theo loại hợp đồng). Phần 5/6 của form, đi tuần tự.', GHI_TS].concat(ghiRieng).concat(['«Tiếp tục» kiểm trường bắt buộc, kiểm hồ sơ đã có nội dung thay đổi [MSG-ERR-DK-023] (khung đỏ đầu màn) rồi sang Xem trước (II.05-21); «Quay lại» về phần Bên nhận bảo đảm. Website nhập trực tiếp trên một trang; mobile tách khối riêng.']),
      ve: function (tt) { return veTS(tt, k); }, sau: sauTS,
      bam: bamPhan('II.05-09', luuTS, 'kiểm trường bắt buộc rồi sang Xem lại', [
        ['.card.vien[data-ts]', '?', thaoTacTS, 'Thẻ tài sản', 'bảng thao tác: Sửa thông tin, Rút bớt, Hoàn tác; tài sản đang xử lý hoặc đã hủy chỉ xem'],
        ['.body > .btn', '?Mở khóa chỉnh sửa', function () { TD(MB.tt).moTs = 1; MB.xoaGt(); MB.ve(); }, '«Mở khóa chỉnh sửa»', 'cho sửa loại tài sản và thông tin tài sản'],
        ['.k-them-xe', '?', function () { ghiTs(); TD(MB.tt).suaTs = null; MB.xoaGt('II.05-12'); MB.di('II.05-12'); }, '«Thêm số khung»'],
        ['.k-xoa-xe', '?', function () { xoaDong('xe'); }, '«Xóa số khung»', 'xóa các dòng đã tích, hoặc hộp «Lỗi xóa số khung»'],
        ['.k-loc-xe', '?', function () { moLoc('xe'); }, '«Tìm kiếm số khung»', 'bảng tiêu chí tìm kiếm nhanh'],
        ['.k-xl-xe', '?', function () { datLoc('xe', null); }, '«Xóa lọc»', 'hiện lại toàn bộ danh sách'],
        ['.k-them-pt', '?', function () { ghiTs(); TD(MB.tt).suaTs = null; MB.xoaGt('II.05-14'); MB.di('II.05-14'); }, '«Thêm phương tiện»'],
        ['.k-xoa-pt', '?', function () { xoaDong('thuy'); }, '«Xóa phương tiện»', 'xóa các dòng đã tích, hoặc hộp «Lỗi xóa phương tiện»'],
        ['.k-loc-pt', '?', function () { moLoc('thuy'); }, '«Tìm kiếm phương tiện»', 'bảng tiêu chí tìm kiếm nhanh'],
        ['.k-xl-pt', '?', function () { datLoc('thuy', null); }, '«Xóa lọc»', 'hiện lại toàn bộ danh sách'],
        ['.k-imp-xe', '?', function () { moNhapTep('xe'); }, '«Gửi tệp tin danh sách số khung»', 'bảng gửi tệp Excel theo file mẫu'],
        ['.k-imp-pt', '?', function () { moNhapTep('thuy'); }, '«Gửi tệp tin danh sách phương tiện»', 'bảng gửi tệp Excel theo file mẫu']
      ]) };
  }

  MB.phan({
    ma: 'II.05', ten: 'Đăng ký thay đổi biện pháp bảo đảm',
    uc: [['UC313', 'Đăng ký thay đổi BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)'],
      ['UC317', 'Đăng ký thay đổi BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt'],
      ['UC321', 'Đăng ký thay đổi BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản'],
      ['UC325', 'Đăng ký thay đổi BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...)'],
      ['UC329', 'Đăng ký thay đổi BPBĐ bằng Cây hằng năm, công trình tạm'],
      ['UC333', 'Đăng ký thay đổi BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ'],
      ['UC337', 'Đăng ký thay đổi BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung'],
      ['UC341', 'Đăng ký thay đổi BPBĐ bằng các loại Hợp đồng']],
    nguon: ['SRS Đăng ký thay đổi BPBĐ (UC0025: MH01, MH02, MH03)', 'SRS Đăng ký mới BPBĐ (tiêu đề động, popup Tra cứu thông tin chủ thể, popup gửi tệp tin số khung, phương tiện)',
      'SRS Quản lý yêu cầu đã đăng ký - Phiếu đăng ký (Thao tác khác)', 'Website khách hàng: tra_cuu_goc_thay_doi.html, dang_ky_thay_doi_main.html'],
    ghi: ['Một luồng chung cho 8 UC; UC khác nhau ở loại tài sản (màn II.05-11 đến II.05-19) và loại hình Hợp đồng (II.05-20).',
      'Mở từ chi tiết hồ sơ (II.10) với MB.tt.hoSoGoc: màn II.05-01 hiện sẵn hồ sơ gốc, không nhập lại Số đăng ký, PIN (SRS Quản lý yêu cầu, Thao tác khác).',
      'Lưu đăng ký: không miễn phí thì đặt MB.tt.thanhToan (phí 60.000 đồng theo trang Website) và MB.tt.hoSo rồi sang TT-01; miễn phí thì sang II.05-22.',
      'Cần BA xác nhận: SRS và Website không có bước «cam đoan» trước khi nộp nên bản dựng thử không thêm bước này.',
      'Cần BA xác nhận: mức phí đăng ký thay đổi (bản dựng thử dùng 60.000 đồng của trang Website); tiêu đề động khối III khi loại hình là Hợp đồng (bản dựng thử dùng «Thông tin chung»).',
      'Cần BA xác nhận: SRS dùng chữ in hoa cho tiêu đề «Gửi Hồ Sơ Thành Công» và nút «ĐỒNG Ý»; mobile viết hoa chữ đầu câu.'],
    man: [
      { ma: 'II.05-01', ten: 'Tra cứu hồ sơ gốc', uc: UC8, cha: 'II.03-01',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH01 Tra cứu hồ sơ. Màn bắt đầu của luồng, trước form nhập nhiều phần.',
          'Số đăng ký lần đầu*, Mã số PIN xác thực* (ô mật mã có nút ẩn, hiện). Bỏ trống: [MSG-ERR-VAL-001] dưới ô.',
          'Có MB.tt.hoSoGoc (mở từ II.10 hoặc đã chọn ở II.05-03): hiện thẻ «Hồ sơ gốc đã chọn», không yêu cầu nhập lại Số đăng ký, PIN; «Chọn hồ sơ gốc khác» bỏ hồ sơ đã chọn.',
          'Dữ liệu giả lập: Số đăng ký, PIN bất kỳ đều đi tiếp được (số lạ dùng nội dung của hồ sơ mẫu 1505156435); Số đăng ký kết thúc bằng 0000 hoặc PIN 0000 báo [MSG-ERR-DK-001].',
          'Khi chưa chọn hồ sơ: hồ sơ gốc phải ở trạng thái Hoàn thành.',
          'Số thử: 1505156435 PIN 4821 (ô tô, hồ sơ DK-2026-00871 dùng chung với II.03, II.10), 1505156438 PIN 5638 (có thông báo xử lý, 02 xe đang xử lý tài sản, thống nhất với II.09), 1505156444 PIN 5644 (tàu cá), 1505156445 PIN 5645 (quyền tài sản), 1505156446 PIN 5646 (động sản khác), 1505156448 PIN 5648 (cây hằng năm), 1505156449 PIN 5649 (hàng hóa, kho), 1505156450 PIN 5650 (chứng khoán), 1505156451 PIN 5651 (Hợp đồng cho thuê tài chính).',
          'Số thử lỗi: 1505156440 chưa hoàn thành [MSG-ERR-DK-002]; 1505156437 ngăn chặn [MSG-ERR-DK-003]; 1505156436 (có hồ sơ thay đổi Chờ duyệt ở II.10) và 1505156439 có hồ sơ liên quan chưa hoàn thành [MSG-ERR-DK-004]; 1505156442 đã xóa đăng ký [MSG-ERR-DK-018]; 1505156443 hủy toàn phần [MSG-ERR-DK-019]; 1505156438-TBXL số của thông báo xử lý [MSG-ERR-DK-021].',
          'Hồ sơ có thông báo xử lý tài sản còn hiệu lực không bị chặn; tài sản «Đang xử lý tài sản» bị khóa ở bước sau.',
          'Dòng «Chọn từ hồ sơ đã đăng ký» là chức năng bổ sung cho mobile (II.05-03).'],
        ve: function (tt) { return veTraCuu(tt, null); },
        sau: function (scr, tt) { if (tt.hoSoNhap && /thay đổi/.test(tt.hoSoNhap.loai || '') && !tt.hoSoNhap.mo) { tt.hoSoNhap.mo = 1; MB.sau(function () { MB.di('II.05-23'); }, 0); } },
        bam: BAM_TC },
      { ma: 'II.05-02', ten: 'Tra cứu hồ sơ gốc - thông tin không hợp lệ', uc: UC8, cha: 'II.05-01',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH01, các trường hợp TH2 đến TH8: thông báo hiện trong khung đỏ phía trên ô nhập, không chuyển bước.',
          'Nội dung theo mã lỗi: [MSG-ERR-DK-001], [MSG-ERR-DK-002], [MSG-ERR-DK-003], [MSG-ERR-DK-004], [MSG-ERR-DK-018], [MSG-ERR-DK-019], [MSG-ERR-DK-021]. Màn mẫu hiện [MSG-ERR-DK-001].',
          'Sửa số hoặc PIN rồi chọn «Kiểm tra thông tin» để kiểm lại.'],
        ve: function (tt) { return veTraCuu(tt, (tt.tcTD && tt.tcTD.loi) || 'k001'); }, bam: BAM_TC },
      { ma: 'II.05-03', ten: 'Chọn hồ sơ gốc từ danh sách', uc: UC8, them: true, cha: 'II.05-01',
        ghi: ['Bổ sung cho mobile: chọn hồ sơ gốc từ danh sách hồ sơ đăng ký lần đầu đã hoàn thành của tài khoản thay cho nhập Số đăng ký, PIN trên bàn phím điện thoại. Căn cứ: SRS Quản lý yêu cầu, Thao tác khác (kế thừa Số đăng ký, PIN).',
          'Chọn hồ sơ: đặt MB.tt.hoSoGoc, sang II.05-04. Hồ sơ 1505156436 có hồ sơ liên quan chưa hoàn thành nên chuyển sang II.05-02 với [MSG-ERR-DK-004].',
          'Ô tìm lọc ngay theo số đăng ký, tên chủ thể.'],
        ve: veChon, bam: [['.card.vien', null, chonTuDs, 'Thẻ hồ sơ', 'đặt hồ sơ gốc, sang Nhập thông tin thay đổi']] },
      { ma: 'II.05-04', ten: 'Nhập thông tin thay đổi', uc: UC8, cha: 'II.05-01',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối I, II. Phần 1/6 của form nhập; các phần đi tuần tự: Người yêu cầu, Thông tin chung, Bên bảo đảm, Bên nhận bảo đảm, Tài sản, Xem trước.',
          'Khối I: Người yêu cầu đăng ký* (7 giá trị theo SRS). «Chi nhánh của pháp nhân, người đại diện» hiện nhóm Trường hợp* (radio); trường hợp thứ ba hiện Mã số tài khoản đăng ký trực tuyến của người được đại diện*.',
          'Tài liệu chứng minh (PDF, 01 tệp, tối đa 20MB) hiện khi: Quản tài viên; Chi nhánh, người đại diện ở 2 trường hợp đầu; Bên bảo đảm hoặc Bên bảo đảm mới với loại biện pháp Cầm cố, Đặt cọc, Ký cược, Ký quỹ. Chọn ảnh thì báo [MSG-ERR-FILE-001].',
          'Khối II chỉ đọc; «Xem lịch sử thay đổi» chỉ hiện khi hồ sơ đã có lần thay đổi hoàn thành (ví dụ 1505156445).',
          'Website hiện cả 6 khối trên một trang; mobile tách thành các phần đi tuần tự, mỗi màn một phần, thanh bước ở đầu, thanh nút đáy «Quay lại», «Tiếp tục»; không có màn danh sách các phần.',
          '«Tiếp tục» của phần này: TH1 [MSG-ERR-VAL-001] dưới ô; hợp lệ sang Thông tin chung (II.05-06). TH2 [MSG-ERR-DK-022] kiểm ở phần Bên bảo đảm, Bên nhận bảo đảm; TH3 [MSG-ERR-DK-023] kiểm ở phần Tài sản. TH4 đến TH7 kiểm ở phần Tài sản, dữ liệu mẫu để xem: mô tả có «quyền sử dụng đất», «nhà ở», «tàu bay» (TH4); số khung RLHJF1840LY000888 hoặc số định danh 001088004567 (TH5); mô tả chứng khoán có mã HPG, VNM, MWG (TH6); số khung RLHJF1840LY777777 (TH7, yêu cầu tài liệu chứng minh).',
          '«Lưu nháp» trên thanh điều hướng của mọi phần: chưa chọn người yêu cầu thì báo lỗi; hợp lệ báo «Lưu hồ sơ nháp thành công.». «Quay lại» của phần đầu mở hộp xác nhận II.05-05.'],
        ve: function (tt) { return veNhap(tt, 'moi'); }, sau: sauNhap, bam: bamNhap(false) },
      { ma: 'II.05-05', ten: 'Xác nhận quay lại bước 1', uc: UC8, cha: 'II.05-04',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 chức năng QUAY LẠI: popup «Xác nhận», nút «Hủy bỏ» và «Đồng ý».', '«Đồng ý» về II.05-01 (màn Tra cứu hồ sơ), không lưu thông tin vừa soạn.'],
        ve: function (tt) { return phuLen(veNhap(tt, 'moi'), hopXacNhan('Xác nhận', 'Các thông tin vừa soạn thảo sẽ không được lưu. Bạn có muốn quay lại bước 1?', [['Hủy bỏ'], ['Đồng ý', 'dam']])); },
        bam: [['.al-f span', 'Hủy bỏ', 'lui', '«Hủy bỏ»'], ['.al-f span', 'Đồng ý', function () { delete MB.tt.td; MB.di('II.05-01'); }, '«Đồng ý»', 'về Tra cứu hồ sơ, bỏ thông tin vừa soạn']] },
      { ma: 'II.05-06', ten: 'Thông tin chung và nghĩa vụ được bảo đảm', uc: UC8, cha: 'II.05-04',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối III. Phần 2/6; «Tiếp tục» kiểm tra rồi sang Bên bảo đảm, «Quay lại» về Người yêu cầu đăng ký. Mặc định chỉ đọc theo phiên bản hiện hành; «Mở khóa chỉnh sửa» mở các trường khóa. Cơ quan tiếp nhận (danh mục [DM_08]) luôn sửa được.',
          'Loại biện pháp [DM_02] hoặc Loại hợp đồng [DM_03]: đổi giá trị thì tiêu đề khối IV, V, VI đổi theo. Quy mô theo [DM_12].',
          'Ngày có hiệu lực lớn hơn ngày hiện tại: «Ngày có hiệu lực không được lớn hơn ngày hiện tại». Giá trị không phải số lớn hơn 0: báo theo gợi ý dưới ô.',
          'Tích «Trường hợp được miễn nghĩa vụ nộp phí» thì bắt buộc tài liệu chứng minh (pdf); khi lưu đăng ký, hồ sơ bỏ qua thanh toán.'],
        ve: veChung,
        sau: function (scr) { scr.addEventListener('mb-doi', function () { hien(scr, 'mien', bat(scr.querySelector('.ck[data-k="mien"]'))); }); ganPdf(scr); },
        bam: bamPhan(phan1, luuChung, 'kiểm tra rồi sang phần Bên bảo đảm', [['.body > .btn', '?Mở khóa chỉnh sửa', function () { TD(MB.tt).mo = 1; MB.xoaGt(); MB.ve(); }, '«Mở khóa chỉnh sửa»', 'mở các trường đang khóa']]) },
      { ma: 'II.05-07', ten: 'Danh sách Bên bảo đảm (tiêu đề động)', uc: UC8, cha: 'II.05-06',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối IV. Phần 3/6. Tiêu đề động: Bên thế chấp, Bên cầm cố, Bên thuê tài chính...',
          'Mặc định chỉ đọc theo phiên bản hiện hành, «Mở khóa chỉnh sửa» cho thêm, sửa, rút bớt (giống khối III). «Tiếp tục» kiểm còn chủ thể còn hiệu lực rồi sang Bên nhận bảo đảm; «Quay lại» về Thông tin chung.',
          'Mỗi chủ thể một thẻ có nhãn biến động: Đang bảo đảm (xám), Bổ sung mới (xanh lá), Rút bớt (đỏ, gạch ngang), Sửa thông tin (vàng, kèm giá trị trước khi sửa). Website là lưới nhiều cột; mobile dùng thẻ.',
          'Chọn thẻ: Sửa thông tin, Rút bớt, Hoàn tác, Xóa khỏi danh sách (với dòng Bổ sung mới). Chủ thể đã khớp Cơ sở dữ liệu quốc gia về dân cư không sửa được thông tin.',
          'Không còn chủ thể còn hiệu lực: khung đỏ [MSG-ERR-DK-022].'],
        ve: function (tt) { return veDsBen(tt, 'bbd'); },
        bam: bamPhan('II.05-06', function () { tiepBen('bbd'); }, 'sang phần Bên nhận bảo đảm', [['.body > .btn', '?Mở khóa chỉnh sửa', function () { moKhoaBen('bbd'); }, '«Mở khóa chỉnh sửa»', 'cho thêm, sửa, rút bớt chủ thể'],
          ['.card.vien[data-ben]', '?', thaoTacBen, 'Thẻ chủ thể', 'bảng thao tác Sửa thông tin, Rút bớt, Hoàn tác'],
          ['.btn-de', '?', function () { TD(MB.tt).sua = null; MB.di('II.05-08'); }, '«Thêm Bên bảo đảm»', 'II.05-08 Thêm Bên bảo đảm']]) },
      { ma: 'II.05-08', ten: 'Thêm, sửa Bên bảo đảm', uc: UC8, cha: 'II.05-07',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối IV (form Thêm Bên bảo đảm mới, Sửa thông tin); popup Tra cứu thông tin chủ thể của SRS Đăng ký mới.',
          'Loại chủ thể* theo [DM_06], mặc định Công dân Việt Nam; trường hiện theo loại. Họ và tên, Tên tổ chức tự chuyển chữ in hoa. Địa chỉ: Quốc gia* (mặc định Việt Nam), Tỉnh/Thành phố*, Phường/Xã* (chỉ khi Việt Nam), Địa chỉ chi tiết*.',
          '«Tìm kiếm thông tin chủ thể»: bảng có Loại chủ thể, mặc định theo Loại chủ thể ở phiếu và chọn lại được ngay trên bảng; ô tìm kiếm đổi theo loại đúng SRS; «Chọn» điền vào phiếu, kể cả Loại chủ thể. Dữ liệu giả lập: nhập giá trị bất kỳ đều có kết quả; giá trị kết thúc bằng 0000 cho kết quả rỗng [MSG-INF-SYS-001].',
          'Bổ sung cho mobile: dòng «Quét mã QR trên thẻ căn cước» (chỉ hiện với Công dân Việt Nam) điền họ tên, ngày sinh, số định danh, địa chỉ.',
          'Kiểm tra: số định danh 12 chữ số; ngày sinh lớn hơn hôm nay [MSG-ERR-VAL-008]; trùng số giấy tờ [MSG-ERR-VAL-009].',
          'Đối chiếu dân cư khi là Công dân Việt Nam hoặc Tổ chức có đăng ký kinh doanh trong nước: khớp thì lưu và khóa sửa; không khớp hoặc không tồn tại thì hiện hộp xác nhận, «Đồng ý» vẫn lưu, «Không đồng ý» ở lại phiếu. Quy định riêng của ứng dụng di động (người dùng chốt 23/12/2026); Website giữ nguyên [BR-DK-031], [MSG-ERR-DK-009]: Công dân Việt Nam không khớp thì không cho lưu. Mẫu khớp: NGUYỄN THỊ LAN 001192031234, HOÀNG THU HÀ 001190027345, CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG 0105987421, hoặc chủ thể chọn từ bảng tra cứu.',
          'Nút: thêm mới «Thêm vào danh sách»; sửa «Hủy», «Cập nhật». Danh sách Quốc gia, địa bàn hiện một phần của danh mục hệ thống.'],
        ve: veFormBbd, sau: sauFormBen,
        bam: [['.k-tim', null, moTraCuuCT, '«Tìm kiếm thông tin chủ thể»', 'bảng Tra cứu thông tin chủ thể'],
          ['.k-quet', null, quetCanCuoc, '«Quét mã QR trên thẻ căn cước»', 'camera quét mã, tự điền form'],
          ['.bb .btn', '?Thêm vào danh sách', function () { luuBen('bbd'); }, '«Thêm vào danh sách»', 'kiểm tra, thêm chủ thể Bổ sung mới'],
          ['.bb .btn', '?Cập nhật', function () { luuBen('bbd'); }, '«Cập nhật»', 'kiểm tra, ghi nhận Sửa thông tin'],
          ['.bb .btn', '?Hủy', function () { TD(MB.tt).sua = null; MB.lui(); }, '«Hủy»', 'về danh sách, không lưu']] },
      { ma: 'II.05-09', ten: 'Danh sách Bên nhận bảo đảm (tiêu đề động)', uc: UC8, cha: 'II.05-07',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối V. Phần 4/6. Tiêu đề động: Bên nhận thế chấp, Bên nhận cầm cố, Bên cho thuê tài chính...',
          '«Tiếp tục» kiểm còn chủ thể còn hiệu lực rồi sang phần Tài sản theo loại tài sản của hồ sơ; «Quay lại» về Bên bảo đảm.',
          'Nút «Thêm người đăng ký là Bên nhận…» (tên động) sao chép thông tin tài khoản đang đăng nhập vào danh sách với nhãn Bổ sung mới rồi ẩn nút.',
          'Chọn thẻ: Sửa thông tin, Rút bớt, Hoàn tác như khối Bên bảo đảm. Không còn chủ thể còn hiệu lực: [MSG-ERR-DK-022].'],
        ve: function (tt) { return veDsBen(tt, 'bnbd'); },
        bam: bamPhan('II.05-07', function () { tiepBen('bnbd'); }, 'sang phần Tài sản bảo đảm', [['.body > .btn', '?Mở khóa chỉnh sửa', function () { moKhoaBen('bnbd'); }, '«Mở khóa chỉnh sửa»', 'cho thêm, sửa, rút bớt chủ thể'],
          ['.card.vien[data-ben]', '?', thaoTacBen, 'Thẻ chủ thể', 'bảng thao tác Sửa thông tin, Rút bớt, Hoàn tác'],
          ['.btn-de', '?', function () { TD(MB.tt).sua = null; MB.di('II.05-10'); }, '«Thêm Bên nhận bảo đảm»', 'II.05-10 Thêm Bên nhận bảo đảm'],
          ['.body > .btn', '?~Thêm người đăng ký là', themNguoiDangKy, '«Thêm người đăng ký là Bên nhận…»', 'sao chép thông tin tài khoản vào danh sách']]) },
      { ma: 'II.05-10', ten: 'Thêm, sửa Bên nhận bảo đảm', uc: UC8, cha: 'II.05-09',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 khối V: Tên Bên nhận bảo đảm* (tiêu đề động, chữ in hoa), Quốc gia*, Tỉnh/Thành phố*, Phường/Xã*, Địa chỉ chi tiết*.',
          'Trùng cả Tên và Địa chỉ với dòng đã có: [MSG-ERR-VAL-009] trong khung đỏ đầu màn.'],
        ve: veFormBnbd, sau: sauFormBen,
        bam: [['.bb .btn', '?Thêm vào danh sách', function () { luuBen('bnbd'); }, '«Thêm vào danh sách»'],
          ['.bb .btn', '?Cập nhật', function () { luuBen('bnbd'); }, '«Cập nhật»'],
          ['.bb .btn', '?Hủy', function () { TD(MB.tt).sua = null; MB.lui(); }, '«Hủy»']] },
      manTS('II.05-11', 'xe', 'UC313', 'Tài sản: phương tiện có số khung', ['Bảng Số khung* thành thẻ: tên phương tiện, nhãn hiệu, màu sơn, số khung, số máy, biển số, yêu cầu thông báo. Màu thẻ: thêm mới xanh, rút bớt đỏ, sửa vàng, đang xử lý tài sản có khóa, đã hủy mờ chỉ đọc.',
        'Dòng lưu ý Biển số nền vàng luôn hiện. Có tìm kiếm nhanh (Tên phương tiện, Số khung, Số máy, Biển số), «Chọn tất cả», «Xóa số khung» theo ô chọn: tài sản đang có chuyển Rút bớt, tài sản Bổ sung mới loại khỏi danh sách; chưa chọn thì hiện hộp «Lỗi xóa số khung». Tài sản đang xử lý, đã hủy, đã rút bớt không có ô chọn.', '«Gửi tệp tin danh sách số khung»: bảng có «Tải file mẫu» (Mau_Import_SoKhung.xlsx), chọn tệp .xls, .xlsx, «Gửi tệp tin» khóa mờ tới khi chọn tệp; kết quả liệt kê dòng lỗi.']),
      { ma: 'II.05-12', ten: 'Thêm, sửa số khung', uc: 'UC313, UC341', cha: 'II.05-11',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 Bảng thông tin Số khung: Tên phương tiện* (danh mục [DM_41]: Mô tô, Ô tô, Xe máy chuyên dùng), Nhãn hiệu, màu sơn* (một ô), Số khung*, Số máy, Biển số, Thông báo bản giấy, Thông báo bản điện tử, Tên và địa chỉ cơ quan tiếp nhận thông báo.',
          'Số khung, số máy chỉ gồm a-z, A-Z, 0-9 và dấu gạch ngang; trùng số khung trên danh sách [MSG-ERR-VAL-009]. Biển số chứa (T) hoặc (V): hộp thông báo theo SRS.',
          'Tích một trong hai ô thông báo thì Tên và địa chỉ cơ quan tiếp nhận thông báo thành bắt buộc; nhập cơ quan mà không tích ô nào: «Vui lòng chọn yêu cầu thông báo bằng bản giấy hoặc bản điện tử.» (Website ghi kèm «Dòng số [STT] trong bảng Số khung»; mobile nhập từng phương tiện nên bỏ phần này).',
          'Bổ sung cho mobile: biểu tượng camera ở ô Số khung để quét số khung.'],
        ve: veFormXe, sau: sauFormTs,
        bam: [['.bb .btn', '?Thêm số khung', function () { luuTsForm('xe'); }, '«Thêm số khung»'], ['.bb .btn', '?Cập nhật', function () { luuTsForm('xe'); }, '«Cập nhật»'],
          ['.bb .btn', '?Hủy', function () { TD(MB.tt).suaTs = null; MB.lui(); }, '«Hủy»']] },
      manTS('II.05-13', 'thuy', 'UC317', 'Tài sản: tàu cá, phương tiện thủy, đường sắt', ['Bảng Phương tiện thành thẻ: tên phương tiện, nhãn hiệu; chủ sở hữu; số đăng ký, cơ quan cấp giấy chứng nhận; cấp phương tiện; yêu cầu thông báo.',
        '«Gửi tệp tin danh sách phương tiện» dùng file mẫu Mau_Import_PhuongTien.xlsx.']),
      { ma: 'II.05-14', ten: 'Thêm, sửa phương tiện', uc: 'UC317', cha: 'II.05-13',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 Bảng thông tin Phương tiện: Tên phương tiện, nhãn hiệu*; Tên/Họ tên chủ phương tiện/chủ sở hữu*; Số đăng ký, Cơ quan cấp giấy chứng nhận (một ô nhập gộp); Cấp phương tiện; Thông báo bản giấy, bản điện tử; Tên và địa chỉ cơ quan tiếp nhận thông báo.',
          'Trùng Số đăng ký trên danh sách: [MSG-ERR-VAL-009]. Quy tắc cơ quan tiếp nhận thông báo giống bảng Số khung.'],
        ve: veFormPt, sau: sauFormTs,
        bam: [['.bb .btn', '?Thêm phương tiện', function () { luuTsForm('thuy'); }, '«Thêm phương tiện»'], ['.bb .btn', '?Cập nhật', function () { luuTsForm('thuy'); }, '«Cập nhật»'],
          ['.bb .btn', '?Hủy', function () { TD(MB.tt).suaTs = null; MB.lui(); }, '«Hủy»']] },
      manTS('II.05-15', 'quyen', 'UC321', 'Tài sản: quyền tài sản', ['Tên quyền tài sản được dùng để bảo đảm*; Căn cứ phát sinh quyền* (radio): từ hợp đồng (Tên hợp đồng*, Số hợp đồng, Thời điểm có hiệu lực*, Các bên tham gia xác lập hợp đồng*) hoặc từ căn cứ khác (Tên căn cứ*, Tên chủ thể ban hành căn cứ*, Số căn cứ, Thời điểm có hiệu lực hoặc thời điểm ký*).',
        'Chưa chọn căn cứ: «Vui lòng chọn căn cứ phát sinh quyền: từ hợp đồng hoặc từ căn cứ khác.».']),
      manTS('II.05-16', 'dsk', 'UC325', 'Tài sản: các động sản khác', ['Mô tả tài sản* kèm gợi ý phạm vi kê khai theo SRS.']),
      manTS('II.05-17', 'cay', 'UC329', 'Tài sản: cây hằng năm, công trình tạm', ['Mô tả tài sản* kèm gợi ý theo Luật Trồng trọt, Luật Xây dựng.']),
      manTS('II.05-18', 'hang', 'UC333', 'Tài sản: hàng hóa luân chuyển, kho hàng', ['Hai ô tích Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh, Kho hàng (chọn ít nhất một); Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa*; Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng*.']),
      manTS('II.05-19', 'ck', 'UC337', 'Tài sản: chứng khoán', ['Mô tả chứng khoán*; Thời điểm đăng ký (giờ, phút, ngày, tháng, năm); hai tài liệu bắt buộc định dạng .pdf: Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm, Văn bản xác nhận do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam cấp.',
        'Hồ sơ mẫu là biện pháp Cầm cố: khối I chọn Bên bảo đảm thì hiện tài liệu chứng minh bắt buộc.']),
      { ma: 'II.05-20', ten: 'Nhập thông tin thay đổi - hồ sơ Hợp đồng', uc: 'UC341', cha: 'II.05-01',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 với Loại hình giao dịch gốc là Hợp đồng: khối III hiện Loại hợp đồng [DM_03] thay cho Loại biện pháp.',
          'Hồ sơ mẫu Hợp đồng cho thuê tài chính 1505156451: tiêu đề động Bên thuê tài chính, Bên cho thuê tài chính, Tài sản cho thuê tài chính; có một máy đào ở trạng thái Đã hủy (chỉ xem).',
          'Các nút, kiểm tra giống II.05-04.'],
        ve: function (tt) { tdHopDong(tt); return veNhap(tt, 'moi'); }, sau: sauNhap, bam: bamNhap(false) },
      { ma: 'II.05-21', ten: 'Xem lại thay đổi', uc: UC8, cha: 'II.05-11',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH03. Phần 6/6 (Xem lại). Các khối I đến VI chỉ đọc, mỗi khối có «Sửa» mở đúng phần tương ứng; khối III tô nổi trường khác phiên bản hiện hành kèm giá trị trước; khối IV, V, VI là bản cuối, dòng rút bớt gạch ngang đỏ, dòng sửa kèm giá trị cũ; khối VI không hiện ô chọn, nhãn biến động. Trường không có giá trị ở khối III được ẩn.',
          '«Quay lại» về phần Tài sản bảo đảm, không hỏi. «Lưu đăng ký»: TH1 lỗi hệ thống [MSG-ERR-SYS-001]; TH2 kiểm lại hồ sơ gốc; TH3 tài sản đang xử lý bị sửa [MSG-ERR-DK-024] (mobile đã khóa tài sản đang xử lý từ bước trước nên không phát sinh).',
          'Hợp lệ, không miễn phí: trạng thái Chờ thanh toán, sinh Số đăng ký thay đổi (không cấp PIN mới), đặt MB.tt.thanhToan, MB.tt.hoSo rồi sang TT-01. Miễn phí: trạng thái Chờ duyệt, sang II.05-22.'],
        ve: veXem,
        bam: [['.bb .btn', 'Quay lại', function () { veLui(manTs()); }, '«Quay lại»', 'về phần Tài sản bảo đảm'], ['.nv-l, .nv-b', null, function () { veLui(manTs()); }, 'Nút quay lại', 'về phần Tài sản bảo đảm'],
          ['.sua', null, function (el) { MB.di(el.dataset.den); }, '«Sửa» ở từng phần', 'mở đúng phần đó; «Tiếp tục» đi tiếp theo thứ tự'],
          ['.bb .btn', 'Lưu đăng ký', luuDangKy, '«Lưu đăng ký»', 'TT-01 Thanh toán trực tuyến, hoặc II.05-22 khi miễn phí'],
          ['.k-ls', '?', xemLichSu, '«Xem lịch sử thay đổi»', 'bảng các lần thay đổi đã hoàn thành'],
          ['.tep-r', '?', function (el) { MB.xemTep(el.querySelector('.r-n').textContent); }, 'Dòng tệp', 'xem tệp']] },
      { ma: 'II.05-22', ten: 'Gửi hồ sơ thành công (miễn phí)', uc: UC8, cha: 'II.03-01',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH03 trường hợp được miễn nộp phí: modal «Gửi Hồ Sơ Thành Công», dòng Số đăng ký thay đổi, nút «ĐỒNG Ý» về Trang chủ. Hồ sơ ở trạng thái Chờ duyệt.',
          'Bổ sung cho mobile: liên kết «Xem chi tiết hồ sơ» mở II.10-02 với MB.tt.hoSo.'],
        ve: veKetQua,
        bam: [['.bb .btn', 'Đồng ý', function () { delete MB.tt.td; MB.di('II.03-01', 0); }, '«Đồng ý»', 'về Trang chủ'],
          ['.lk', 'Xem chi tiết hồ sơ', 'II.10-02', '«Xem chi tiết hồ sơ»']] },
      { ma: 'II.05-23', ten: 'Cập nhật hồ sơ nháp', uc: UC8, cha: 'II.10-01',
        ghi: ['Căn cứ: SRS Đăng ký thay đổi, MH02 chức năng CẬP NHẬT và HỦY, dùng khi sửa hồ sơ Lưu nháp mở từ Quản lý yêu cầu (II.10, MB.tt.hoSoNhap có loại «Đăng ký thay đổi»: II.05-01 tự chuyển sang màn này).',
          '«Cập nhật»: kiểm trường bắt buộc, báo «Cập nhật thông tin hồ sơ thành công.» rồi về Hồ sơ của tôi. «Hủy» và nút quay lại về danh sách, không lưu.'],
        ve: function (tt) { return veNhap(tt, 'nhap'); }, sau: sauNhap, bam: bamNhap(true) }
    ]
  });
})();
