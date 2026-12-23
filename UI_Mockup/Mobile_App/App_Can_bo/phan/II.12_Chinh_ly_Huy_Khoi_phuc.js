/* Phần II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký - Ứng dụng Cán bộ.
   Phần thuộc mục «Phần đã ghi Bỏ» của danh sách tính năng Mobile (nghiệp vụ làm trên Website), vẫn dựng đủ để BA cân nhắc.
   Căn cứ:
   - SRS Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký biện pháp bảo đảm (SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md, MH01 đến MH03);
   - SRS Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký (SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md, MH01, MH02, MH04, MH05);
   - trang Website: lap_de_nghi_chinh_ly.html, chinh_ly_common.js (dữ liệu mẫu).
   Trên ứng dụng chỉ có bước 1: Lập đề nghị, Duyệt hoặc Từ chối đề nghị (không ký số). Bước 2 (Thực hiện chỉnh lý, hủy, khôi phục;
   Trình ký; Lãnh đạo ký số văn bản) làm trên Website Quản trị, ứng dụng chỉ hiện trạng thái để theo dõi.
   Form nhiều phần đi tuần tự (hướng dẫn mục 5a): Lập đề nghị 4 màn (II.12-03 đến 06).
   Thành phần cục bộ đề xuất đưa vào dùng chung: khoi (khối thu gọn), theDn (thẻ hồ sơ nhiều nút), nhanTag (nhãn tự chọn màu),
   loiThe, tinThe (thẻ báo lỗi, thẻ thông tin trong màn), doc (đọc ô theo nhãn trong một vùng),
   dongTG (dòng thời gian lịch sử), thanhBuoc (thanh bước co theo số bước), mucSua (tiêu đề phần có nút Sửa), veLai (vẽ lại không khôi phục giá trị). */
(function () {
  /* ======================= Mã màn ======================= */
  var M = { vao: 'II.12-01', ds: 'II.12-02', l1: 'II.12-03', l2: 'II.12-04', l3: 'II.12-05', l4: 'II.12-06', goc: 'II.12-07', gd: 'II.12-08',
    ct: 'II.12-09', ls: 'II.12-10', dsLd: 'II.12-11', ctLd: 'II.12-12', duyet: 'II.12-13', tuChoi: 'II.12-14' };

  /* ======================= Hằng số, danh mục ======================= */
  var GIO = '22/12/2026 10:30';
  var DV = 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hà Nội';
  var CB = 'Phạm Quốc Huy';
  var LDDN = 'Lê Hoàng Long';
  var CHUC_VU = { 'Lê Hoàng Long': 'Phó Giám đốc Trung tâm', 'Trần Đình Hưng': 'Giám đốc Trung tâm', 'Vũ Minh Châu': 'Phó Giám đốc Trung tâm',
    'Phạm Quốc Huy': 'Chuyên viên', 'Trần Thị Bích': 'Chuyên viên', 'Lê Văn Thành': 'Chuyên viên', 'Đỗ Thu Hà': 'Chuyên viên', 'Nguyễn Văn An': 'Chuyên viên' };
  var CAN_BO = ['Phạm Quốc Huy', 'Trần Thị Bích', 'Lê Văn Thành', 'Đỗ Thu Hà', 'Nguyễn Văn An'];
  var LOAI = ['Chỉnh lý thông tin sai sót', 'Hủy đăng ký (Toàn phần)', 'Hủy đăng ký (Một phần)', 'Khôi phục hủy đăng ký'];
  var LOAI_DK = ['Đăng ký lần đầu', 'Đăng ký thay đổi', 'Thông báo xử lý tài sản bảo đảm lần đầu', 'Thay đổi thông báo xử lý tài sản bảo đảm'];
  var TIEU_VB = ['VĂN BẢN CHỈNH LÝ THÔNG TIN CÓ SAI SÓT', 'VĂN BẢN XÁC NHẬN HỦY ĐĂNG KÝ', 'VĂN BẢN XÁC NHẬN HỦY ĐĂNG KÝ', 'QUYẾT ĐỊNH KHÔI PHỤC ĐĂNG KÝ'];
  var TEN_TAB = ['Tất cả', 'Chờ xử lý', 'Chờ duyệt đề nghị', 'Chờ ký số'];
  var TT_TAB = [null, ['Bị từ chối đề nghị', 'Chờ thực hiện', 'Bị trả lại'], ['Chờ duyệt đề nghị'], ['Chờ ký số']];
  var TT_ALL = ['Chờ duyệt đề nghị', 'Bị từ chối đề nghị', 'Chờ thực hiện', 'Chờ ký số', 'Bị trả lại', 'Hoàn thành'];
  var B_LAP = ['Đề nghị', 'Nội dung đề xuất', 'Tài liệu', 'Xem lại'];
  var DM41 = ['Mô tô', 'Ô tô', 'Xe máy chuyên dùng'];
  var LTS = {
    sk: 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)',
    pt: 'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt',
    quyen: 'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản',
    cay: 'Cây hằng năm, công trình tạm',
    kho: 'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ',
    ck: 'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung',
    ds: 'Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)' };
  var THU_TU_TS = ['sk', 'pt', 'quyen', 'cay', 'kho', 'ck', 'ds'];
  var COT = { bbd: ['Loại chủ thể', 'Số giấy tờ chứng minh tư cách pháp lý', 'Tên', 'Địa chỉ'], bnbd: ['Tên', 'Địa chỉ'],
    sk: ['Tên phương tiện', 'Nhãn hiệu, màu sơn', 'Số khung', 'Số máy', 'Biển số'],
    pt: ['Tên phương tiện, nhãn hiệu', 'Tên/Họ tên chủ phương tiện/chủ sở hữu', 'Số đăng ký', 'Cơ quan cấp giấy chứng nhận', 'Cấp phương tiện'],
    ck: ['Giờ', 'Phút', 'Ngày', 'Tháng', 'Năm', 'Đính kèm file .PDF'] };
  var TD_BEN = ['Bên thế chấp', 'Bên nhận thế chấp'];
  var DK005 = 'Hồ sơ đã được thay đổi trạng thái xử lý, không thể thực hiện thao tác lúc này. Vui lòng tải lại trang.';
  var VAL001 = 'Đây là trường bắt buộc';

  /* ======================= Dữ liệu mẫu: hồ sơ đăng ký ======================= */
  function hs(o) { o.tt = o.tt || 'Hoàn thành'; o.gd = 'Biện pháp bảo đảm'; o.bp = o.bp || 'Thế chấp'; o.tg = o.tg || o.tgDau; o.hl = o.hl || o.tg; o.sk = o.sk || []; o.pt = o.pt || []; o.ck = o.ck || []; o.qm = o.qm || ''; o.nu = o.nu || 'Không'; return o; }
  var HS = {};
  HS['2300123456-TĐ1'] = hs({ loaiDK: 'Đăng ký thay đổi', soDau: '2300123456', tgDau: '14/03/2023 09:12:40', tg: '05/06/2025 14:20:15', maKH: 'KH0012587',
    soHD: '125/2023/HĐTC-VCB', ngayHD: '10/03/2023', gt: '8.500.000.000', qm: 'Bên bảo đảm là công ty có từ 10 đến 299 nhân viên',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0102345678', 'Công ty Cổ phần Thương mại Hà Thành', 'Số 18 phố Lê Văn Lương, Phường Thanh Xuân, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Ngoại thương Việt Nam - Chi nhánh Thành Công', 'Số 7 phố Láng Hạ, Phường Giảng Võ, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Toyota Vios, màu trắng', 'RLHBT1F3XPY012345', '2NRX123456', '30K-125.68'], ['Ô tô', 'Ford Ranger, màu xám', 'MNCLS4D20PW765432', 'P5AT2210987', '30K-342.15'], ['Ô tô', 'Hyundai Porter, màu xanh', 'KMFWBX7HAPU901234', 'D4CBP445566', '29H-578.90']],
    ds: 'Máy móc, thiết bị văn phòng gồm 12 bộ máy tính để bàn và 02 máy chủ đặt tại trụ sở công ty.' });
  HS['2300123456'] = hs(Object.assign({}, HS['2300123456-TĐ1'], { loaiDK: 'Đăng ký lần đầu', tg: '14/03/2023 09:12:40', hl: '14/03/2023 09:12:40' }));
  HS['2300554433'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2300554433', tgDau: '21/08/2023 10:05:12', maKH: 'KH0020931',
    soHD: '0821/2023/HĐTC-SEAB', ngayHD: '18/08/2023', gt: '12.000.000.000', qm: 'Bên bảo đảm là công ty có ít hơn 10 nhân viên',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0105678912', 'Doanh nghiệp tư nhân Vận tải Hoàng Long', 'Số 45 đường Nguyễn Văn Linh, Phường Long Biên, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Đông Nam Á - Chi nhánh Long Biên', 'Số 2 đường Nguyễn Văn Cừ, Phường Bồ Đề, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Hino FC9JLTC, màu trắng', 'JHHFC9JL5PK104512', 'J05ETB12345', '29C-451.20'], ['Ô tô', 'Hino FC9JLTC, màu trắng', 'JHHFC9JL5PK104513', 'J05ETB12346', '29C-451.21'],
      ['Ô tô', 'Isuzu NQR75L, màu trắng', 'JAANQR75LP7100236', '4HK1T556677', '29C-512.08'], ['Ô tô', 'Isuzu NQR75L, màu xanh', 'JAANQR75LP7100237', '4HK1T556678', '29C-512.09'],
      ['Xe máy chuyên dùng', 'Komatsu PC200, màu vàng', 'KMTPC200A01234567', 'SAA6D107E1', '']],
    ck: [['09', '30', '15', '08', '2023', 'XN_VSDC_150823.pdf']],
    ds: 'Hàng hóa gồm 200 tấn thép xây dựng tại kho số 3 đường Nguyễn Văn Linh, Phường Long Biên, Thành phố Hà Nội.' });
  HS['2200554433'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2200554433', tgDau: '07/04/2022 15:40:08', maKH: 'KH0009412',
    soHD: '0407/2022/HĐTC-TCB', ngayHD: '05/04/2022', gt: '3.200.000.000', qm: 'Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân',
    bbd: [['Công dân Việt Nam', '001082004567', 'Trần Văn Hoàng', 'Số 12 ngõ 105 phố Bạch Mai, Phường Bạch Mai, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Kỹ thương Việt Nam - Chi nhánh Hai Bà Trưng', 'Số 191 phố Bà Triệu, Phường Hai Bà Trưng, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Mazda CX-5, màu đỏ', 'RP8KF2W70NA204511', 'PY2045110', '30H-224.57'], ['Ô tô', 'Kia Carnival, màu đen', 'RNYKA8D19NC300122', 'G6DN300122', '30H-361.42'], ['Mô tô', 'Honda SH 160i, màu trắng', 'RLHKF2400NY101234', 'KF24E1101234', '29G1-678.90']],
    ck: [['14', '05', '07', '04', '2022', 'XN_VSDC_070422.pdf']], daHuy: ['sk1', 'ck0'] });
  HS['2400556677'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2400556677', tgDau: '12/02/2024 08:55:31', maKH: 'KH0031208',
    soHD: '0212/2024/HĐTC-MB', ngayHD: '09/02/2024', gt: '4.500.000.000', qm: 'Bên bảo đảm là công ty có ít hơn 10 nhân viên', nu: 'Có',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0108765432', 'Công ty TNHH Thương mại Minh Phát', 'Số 88 phố Trần Duy Hưng, Phường Yên Hòa, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Quân đội - Chi nhánh Thăng Long', 'Số 3 phố Liễu Giai, Phường Ngọc Hà, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Toyota Innova, màu bạc', 'MHFZR69G4P3012876', '2TRA987654', '30L-221.09'], ['Ô tô', 'Mitsubishi Xpander, màu trắng', 'MK2NCWHANPJ003456', '4A91AB3456', '30L-305.77']] });
  HS['2300445566'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2300445566', tgDau: '03/07/2023 14:12:09', maKH: 'KH0018845',
    soHD: '0307/2023/HĐTC-CTG', ngayHD: '30/06/2023', gt: '15.000.000.000', qm: 'Bên bảo đảm là công ty có từ 10 đến 299 nhân viên',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0201234567', 'Công ty TNHH Vận tải thủy và Thương mại Nam Việt', 'Số 25 đường Lạch Tray, Phường Ngô Quyền, Thành phố Hải Phòng, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Công Thương Việt Nam - Chi nhánh Hải Phòng', 'Số 36 phố Điện Biên Phủ, Phường Hồng Bàng, Thành phố Hải Phòng, Việt Nam']],
    pt: [['Tàu hàng Nam Việt 18', 'Công ty TNHH Vận tải thủy Nam Việt', 'HP-2156', 'Sở Xây dựng Thành phố Hải Phòng', 'VR-SI'], ['Sà lan Nam Việt 26', 'Công ty TNHH Vận tải thủy và Thương mại Nam Việt', 'HP-2217', 'Sở Xây dựng Thành phố Hải Phòng', 'VR-SB']] });
  HS['2300332211'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2300332211', tgDau: '19/05/2023 10:22:47', maKH: 'KH0016320',
    soHD: '1905/2023/HĐTC-SHB', ngayHD: '17/05/2023', gt: '1.800.000.000', qm: 'Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân',
    bbd: [['Công dân Việt Nam', '001085012345', 'Đỗ Anh Tuấn', 'Số 9 ngõ 46 phố Đội Cấn, Phường Ba Đình, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Sài Gòn - Hà Nội - Chi nhánh Ba Đình', 'Số 77 phố Trần Huy Liệu, Phường Giảng Võ, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Honda CR-V, màu xanh', 'MRHRW1830PP100457', 'L15BZ100457', '30G-881.26']],
    pt: [['Ca nô Sông Hồng 05', 'Đỗ Anh Tuấn', 'HN-0518', 'Sở Xây dựng Thành phố Hà Nội', 'VR-SI']] });
  HS['2300776655'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2300776655', tgDau: '28/09/2023 16:30:02', maKH: 'KH0022754',
    soHD: '2809/2023/HĐTC-VIB', ngayHD: '26/09/2023', gt: '6.000.000.000',
    bbd: [['Công dân Việt Nam', '001190023456', 'Vũ Thị Hằng Nga', 'Số 31 phố Hàng Bông, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Quốc tế Việt Nam - Chi nhánh Hoàn Kiếm', 'Số 16 phố Phan Chu Trinh, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam']],
    quyen: ['Quyền đòi nợ theo Hợp đồng mua bán hàng hóa số 15/2023/HĐMB', 'Hợp đồng mua bán hàng hóa số 15/2023/HĐMB ngày 10/09/2023 giữa bà Vũ Thị Hằng Nga và Công ty Cổ phần Nội thất Phương Đông'],
    kho: ['Kho hàng', 'Đồ gỗ nội thất thành phẩm, trị giá khoảng 2.000.000.000 đồng', 'Lô B2 Khu công nghiệp Quang Minh, Xã Quang Minh, Thành phố Hà Nội, Việt Nam', 'Kho số 05'] });
  HS['2400778899'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2400778899', tgDau: '06/03/2024 09:18:44', maKH: 'KH0033617',
    soHD: '0603/2024/HĐTC-TPB', ngayHD: '04/03/2024', gt: '9.600.000.000', qm: 'Bên bảo đảm là công ty có từ 10 đến 299 nhân viên',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0109876543', 'Công ty Cổ phần Logistics Sao Việt', 'Số 120 đường Giải Phóng, Phường Tương Mai, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Tiên Phong - Chi nhánh Hoàn Kiếm', 'Số 57 phố Lý Thường Kiệt, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Hyundai Mighty, màu trắng', 'KMFGA17BPPC123401', 'D4GA123401', '29H-610.11'], ['Ô tô', 'Hyundai Mighty, màu trắng', 'KMFGA17BPPC123402', 'D4GA123402', '29H-610.12'],
      ['Ô tô', 'Thaco Ollin, màu xanh', 'RNHOL720PNC045601', 'YN4100045601', '29H-733.45'], ['Ô tô', 'Thaco Ollin, màu xanh', 'RNHOL720PNC045602', 'YN4100045602', '29H-733.46']] });
  HS['2400112233'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2400112233', tgDau: '15/01/2024 11:02:19', maKH: 'KH0029874',
    soHD: '1501/2024/HĐTC-ACB', ngayHD: '12/01/2024', gt: '950.000.000', qm: 'Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân',
    bbd: [['Công dân Việt Nam', '001189034567', 'Nguyễn Thị Mai', 'Số 5 ngõ 82 phố Chùa Láng, Phường Láng, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Á Châu - Chi nhánh Đống Đa', 'Số 160 phố Tôn Đức Thắng, Phường Đống Đa, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Kia Morning, màu đỏ', 'RNYTA5AA1PC204118', 'G4LA204118', '30K-778.21']] });
  HS['2400331122'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2400331122', tgDau: '22/05/2024 08:41:57', maKH: 'KH0035102',
    soHD: '2205/2024/HĐTC-AGR', ngayHD: '20/05/2024', gt: '7.200.000.000', qm: 'Bên bảo đảm là công ty có từ 10 đến 299 nhân viên',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0500123987', 'Công ty TNHH Nông sản Hòa Bình', 'Số 66 đường Quang Trung, Phường Hà Đông, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng Nông nghiệp và Phát triển Nông thôn Việt Nam - Chi nhánh Hà Đông', 'Số 2 đường Quang Trung, Phường Hà Đông, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Isuzu QKR, màu trắng', 'JAAQKR77LN7200511', '4JH1N200511', '29E-301.45'], ['Ô tô', 'Isuzu QKR, màu trắng', 'JAAQKR77LN7200512', '4JH1N200512', '29E-301.46'], ['Xe máy chuyên dùng', 'Toyota 8FD25, màu cam', 'TY8FD25A0K1203344', '1DZ1203344', '']],
    ds: 'Dây chuyền sấy và đóng gói nông sản công suất 5 tấn/giờ đặt tại nhà xưởng của công ty.' });
  HS['2400220033'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2400220033', tgDau: '11/04/2024 14:26:03', maKH: 'KH0034416',
    soHD: '1104/2024/HĐTC-BIDV', ngayHD: '09/04/2024', gt: '2.400.000.000', qm: 'Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân',
    bbd: [['Công dân Việt Nam', '001087045678', 'Trương Minh Đức', 'Số 21 phố Trần Thái Tông, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Cầu Giấy', 'Số 263 phố Cầu Giấy, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam']],
    sk: [['Ô tô', 'Toyota Corolla Cross, màu trắng', 'MR0BA3FS7P0102231', '2ZRX102231', '30L-412.36'], ['Ô tô', 'VinFast Lux A2.0, màu xám', 'RLLV3A2E5NV012790', 'N20A012790', '30L-509.18']], daHuy: ['sk1'] });
  HS['2300887766'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2300887766', tgDau: '16/10/2023 09:33:50', maKH: 'KH0024567', huyTP: true,
    soHD: '1610/2023/HĐTC-MSB', ngayHD: '13/10/2023', gt: '22.000.000.000', qm: 'Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0200987654', 'Công ty TNHH Vận tải biển Biển Đông', 'Số 10 đường Lê Hồng Phong, Phường Lê Chân, Thành phố Hải Phòng, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Hàng Hải Việt Nam - Chi nhánh Hải Phòng', 'Số 5 đường Lạch Tray, Phường Ngô Quyền, Thành phố Hải Phòng, Việt Nam']],
    pt: [['Tàu hàng Biển Đông 09', 'Công ty TNHH Vận tải biển Biển Đông', 'HP-3301', 'Sở Xây dựng Thành phố Hải Phòng', 'VR-SII']] });
  HS['2300999888'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2300999888', tgDau: '21/12/2026 16:45:10', tt: 'Chờ duyệt', maKH: 'KH0041120',
    bbd: [['Tổ chức có đăng ký kinh doanh trong nước', '0104455667', 'Công ty TNHH Dịch vụ An Phú', 'Số 3 phố Nguyễn Chí Thanh, Phường Láng, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Bưu điện Liên Việt - Chi nhánh Hà Nội', 'Số 109 phố Trần Hưng Đạo, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam']] });
  HS['2100445500'] = hs({ loaiDK: 'Đăng ký lần đầu', soDau: '2100445500', tgDau: '08/09/2021 10:10:10', xoa: true, maKH: 'KH0004418',
    bbd: [['Công dân Việt Nam', '001080056789', 'Lê Quang Vinh', 'Số 8 phố Hàng Gà, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam']],
    bnbd: [['Ngân hàng TMCP Việt Nam Thịnh Vượng - Chi nhánh Hà Nội', 'Số 89 phố Láng Hạ, Phường Đống Đa, Thành phố Hà Nội, Việt Nam']] });

  /* Giao dịch hủy đăng ký đã thực hiện (Số đăng ký hủy) */
  var GDH = {
    H26000456: { soDau: '2200554433', tp: false, maDn: 'ĐN-2026/00112', th: 'Trần Thị Bích', ky: 'Trần Đình Hưng', tgHuy: '15/10/2026 10:25:31', vb: 'XNH_H26000456.pdf',
      ld: 'Quyết định số 112/2026/QĐ-ST ngày 28/09/2026 của Tòa án nhân dân khu vực 2 - Hà Nội tuyên hủy một phần hợp đồng thế chấp đối với xe ô tô biển số 30H-361.42 và chứng khoán đăng ký tập trung.',
      tep: [['QD_112_2026_TA.pdf', '524 KB']] },
    H26000450: { soDau: '2300887766', tp: true, daKP: true, maDn: 'ĐN-2026/00098', th: 'Nguyễn Văn An', ky: 'Trần Đình Hưng', tgHuy: '02/10/2026 14:05:12', vb: 'XNH_H26000450.pdf',
      ld: 'Bản án số 61/2026/KDTM-ST ngày 15/09/2026 của Tòa án nhân dân Thành phố Hải Phòng quyết định hủy toàn bộ nội dung đã đăng ký.',
      tep: [['Ban_an_61_2026.pdf', '1,3 MB']] },
    H26000488: { soDau: '2400220033', tp: false, maDn: 'ĐN-2026/00117', th: 'Lê Văn Thành', ky: 'Lê Hoàng Long', tgHuy: '30/10/2026 09:40:20', vb: 'XNH_H26000488.pdf',
      ld: 'Quyết định số 77/2026/QĐ-ST ngày 20/10/2026 của Tòa án nhân dân khu vực 3 - Hà Nội tuyên hủy nội dung đã đăng ký đối với xe ô tô biển số 30L-509.18.',
      tep: [['QD_77_2026_TA.pdf', '476 KB']] },
    H26000512: { soDau: '2400112233', tp: true, maDn: 'ĐN-2026/00104', th: 'Phạm Quốc Huy', ky: 'Trần Đình Hưng', tgHuy: '04/12/2026 16:05:44', vb: 'XNH_H26000512.pdf',
      ld: 'Bản án số 140/2026/DS-PT ngày 18/11/2026 của Tòa án nhân dân Thành phố Hà Nội quyết định hủy toàn bộ nội dung đã đăng ký.',
      tep: [['Ban_an_140_2026.pdf', '980 KB']] }
  };

  /* ======================= Dữ liệu mẫu: đề nghị ======================= */
  var KT = 'Kính trình Lãnh đạo xem xét, ký duyệt.';
  var DN0 = [
    { ma: 'ĐN-2026/00131', loai: 0, so: '2300123456-TĐ1', tt: 'Chờ thực hiện', lap: 'Trần Thị Bích', tgLap: '16/12/2026 15:05', gui: '16/12/2026 15:10',
      nd: { ss: 'Số khung của xe ô tô Toyota Vios biển số 30K-125.68 ghi «RLHBT1F3XPY012345», không khớp Giấy chứng nhận đăng ký xe ghi «RLHBT1F3XPY012354».',
        cl: 'Sửa Số khung của xe ô tô biển số 30K-125.68 thành «RLHBT1F3XPY012354».',
        ld: 'Cơ quan đăng ký nhập đảo vị trí hai ký tự cuối của Số khung khi chuyển dữ liệu từ hồ sơ nộp trực tiếp.' },
      tep: [['GCN_xe_30K-12568.pdf', '412 KB'], ['Don_de_nghi_HT.pdf', '236 KB']], tuChoi: [], traLai: [],
      pd: { ai: 'Lê Hoàng Long', luc: '17/12/2026 08:45', th: 'Phạm Quốc Huy', han: '24/12/2026', yk: 'Đối chiếu bản gốc Giấy chứng nhận đăng ký xe trước khi chỉnh lý.' },
      ls: [['16/12/2026 15:10', 'Trần Thị Bích', 'Lập và gửi đề nghị'], ['17/12/2026 08:45', 'Lê Hoàng Long', 'Phê duyệt đề nghị, phân công Phạm Quốc Huy thực hiện', 'Đối chiếu bản gốc Giấy chứng nhận đăng ký xe trước khi chỉnh lý.']] },
    { ma: 'ĐN-2026/00132', loai: 2, so: '2300554433', tt: 'Chờ thực hiện', lap: 'Phạm Quốc Huy', tgLap: '18/12/2026 09:12', gui: '18/12/2026 09:20',
      nd: { ld: 'Bản án số 186/2026/KDTM-PT ngày 05/12/2026 của Tòa án nhân dân Thành phố Hà Nội có hiệu lực pháp luật, quyết định cơ quan đăng ký hủy nội dung đã đăng ký đối với 02 xe ô tô tải biển số 29C-451.20 và 29C-451.21.' },
      chon: ['sk0', 'sk1'], tep: [['Ban_an_186_2026.pdf', '1,1 MB']], tuChoi: [], traLai: [],
      pd: { ai: 'Lê Hoàng Long', luc: '19/12/2026 14:00', th: 'Phạm Quốc Huy', han: '24/12/2026', yk: '' },
      ls: [['18/12/2026 09:20', 'Phạm Quốc Huy', 'Lập và gửi đề nghị'], ['19/12/2026 14:00', 'Lê Hoàng Long', 'Phê duyệt đề nghị, phân công Phạm Quốc Huy thực hiện']] },
    { ma: 'ĐN-2026/00133', loai: 3, so: 'H26000456', tt: 'Chờ duyệt đề nghị', lap: 'Phạm Quốc Huy', tgLap: '22/12/2026 08:05', gui: '22/12/2026 08:15',
      nd: { ld: 'Quyết định số 112/2026/QĐ-ST làm căn cứ hủy đăng ký đã bị hủy bỏ theo Quyết định giám đốc thẩm số 08/2026/DS-GĐT ngày 10/12/2026 của Tòa án nhân dân tối cao.' },
      tep: [['QD_GDT_08_2026.pdf', '688 KB']], tuChoi: [], traLai: [],
      ls: [['22/12/2026 08:15', 'Phạm Quốc Huy', 'Lập và gửi đề nghị']] },
    { ma: 'ĐN-2026/00134', loai: 1, so: '2400556677', tt: 'Chờ duyệt đề nghị', lap: 'Đỗ Thu Hà', tgLap: '22/12/2026 08:50', gui: '22/12/2026 09:05',
      nd: { ld: 'Phán quyết trọng tài số 15/2026/PQTT ngày 15/12/2026 có hiệu lực pháp luật, quyết định cơ quan đăng ký hủy toàn bộ nội dung đã đăng ký của hợp đồng thế chấp số 0212/2024/HĐTC-MB.' },
      tep: [['PQTT_15_2026.pdf', '842 KB']], tuChoi: [], traLai: [],
      ls: [['22/12/2026 09:05', 'Đỗ Thu Hà', 'Lập và gửi đề nghị']] },
    { ma: 'ĐN-2026/00128', loai: 0, so: '2300445566', tt: 'Bị từ chối đề nghị', lap: 'Phạm Quốc Huy', tgLap: '19/12/2026 16:10', gui: '19/12/2026 16:20',
      nd: { ss: 'Tên chủ phương tiện của tàu hàng Nam Việt 18 ghi «Công ty TNHH Vận tải thủy Nam Việt», thiếu cụm từ «và Thương mại».',
        cl: 'Sửa tên chủ phương tiện của tàu hàng Nam Việt 18 thành «Công ty TNHH Vận tải thủy và Thương mại Nam Việt».',
        ld: 'Cơ quan đăng ký nhập thiếu tên chủ phương tiện khi chuyển dữ liệu từ hồ sơ nộp qua dịch vụ bưu chính.' },
      tep: [['Don_de_nghi_NV.pdf', '198 KB']], traLai: [],
      tuChoi: [{ ai: 'Lê Hoàng Long', luc: '20/12/2026 10:30', ld: 'Chưa có tài liệu chứng minh tên chủ phương tiện. Đề nghị bổ sung bản chụp Giấy chứng nhận đăng ký phương tiện.', guiLai: '' }],
      ls: [['19/12/2026 16:20', 'Phạm Quốc Huy', 'Lập và gửi đề nghị'], ['20/12/2026 10:30', 'Lê Hoàng Long', 'Từ chối đề nghị', 'Chưa có tài liệu chứng minh tên chủ phương tiện. Đề nghị bổ sung bản chụp Giấy chứng nhận đăng ký phương tiện.']] },
    { ma: 'ĐN-2026/00125', loai: 1, so: '2300332211', tt: 'Bị trả lại', lap: 'Trần Thị Bích', tgLap: '18/12/2026 10:20', gui: '21/12/2026 14:05',
      nd: { ld: 'Bản án số 92/2026/DS-ST ngày 25/11/2026 của Tòa án nhân dân khu vực 1 - Hà Nội có hiệu lực pháp luật, quyết định cơ quan đăng ký hủy toàn bộ nội dung đã đăng ký.' },
      tep: [['Ban_an_92_2026.pdf', '954 KB']], tuChoi: [],
      pd: { ai: 'Trần Đình Hưng', luc: '19/12/2026 09:15', th: 'Phạm Quốc Huy', han: '23/12/2026', yk: 'Thực hiện trong ngày.' },
      trinh: { ai: 'Phạm Quốc Huy', luc: '21/12/2026 14:05', cap: [{ ld: 'Trần Đình Hưng', nhay: false, so: true, dat: true, co: 1 }], hien: 0, dvbh: DV, dau: false, nd: KT },
      traLai: [{ ai: 'Trần Đình Hưng', luc: '21/12/2026 16:40', ld: 'Dự thảo văn bản xác nhận hủy ghi sai số hiệu bản án làm căn cứ hủy. Đề nghị kiểm tra và trình lại.', trinhLai: '' }],
      ls: [['18/12/2026 10:30', 'Trần Thị Bích', 'Lập và gửi đề nghị'], ['19/12/2026 09:15', 'Trần Đình Hưng', 'Phê duyệt đề nghị, phân công Phạm Quốc Huy thực hiện', 'Thực hiện trong ngày.'],
        ['21/12/2026 14:05', 'Phạm Quốc Huy', 'Trình ký đến Trần Đình Hưng', KT], ['21/12/2026 16:40', 'Trần Đình Hưng', 'Từ chối - trả lại cán bộ trình', 'Dự thảo văn bản xác nhận hủy ghi sai số hiệu bản án làm căn cứ hủy. Đề nghị kiểm tra và trình lại.']] },
    { ma: 'ĐN-2026/00121', loai: 0, so: '2300776655', tt: 'Chờ ký số', lap: 'Trần Thị Bích', tgLap: '17/12/2026 09:30', gui: '22/12/2026 07:50',
      nd: { ss: 'Địa chỉ kho hàng ghi «Lô B2», trong khi Hợp đồng thế chấp ghi «Lô B12».',
        cl: 'Sửa địa chỉ kho hàng thành «Lô B12 Khu công nghiệp Quang Minh, Xã Quang Minh, Thành phố Hà Nội, Việt Nam».',
        ld: 'Cơ quan đăng ký nhập thiếu ký tự khi chuyển dữ liệu từ hồ sơ nộp trực tiếp, căn cứ Hợp đồng thế chấp số 2809/2023/HĐTC-VIB.' },
      tep: [['HD_the_chap_VIB.pdf', '1,4 MB']], tuChoi: [], traLai: [],
      pd: { ai: 'Lê Hoàng Long', luc: '18/12/2026 10:00', th: 'Trần Thị Bích', han: '23/12/2026', yk: '' },
      trinh: { ai: 'Trần Thị Bích', luc: '22/12/2026 07:50', cap: [{ ld: 'Lê Hoàng Long', nhay: false, so: true, dat: true, co: 1 }], hien: 0, dvbh: DV, dau: true, nd: KT },
      vaSua: { kho: { 2: 'Lô B12 Khu công nghiệp Quang Minh, Xã Quang Minh, Thành phố Hà Nội, Việt Nam' } },
      ls: [['17/12/2026 09:35', 'Trần Thị Bích', 'Lập và gửi đề nghị'], ['18/12/2026 10:00', 'Lê Hoàng Long', 'Phê duyệt đề nghị, phân công Trần Thị Bích thực hiện'], ['22/12/2026 07:50', 'Trần Thị Bích', 'Trình ký đến Lê Hoàng Long', KT]] },
    { ma: 'ĐN-2026/00119', loai: 2, so: '2400778899', tt: 'Chờ ký số', lap: 'Lê Văn Thành', tgLap: '15/12/2026 14:00', gui: '21/12/2026 15:30',
      nd: { ld: 'Bản án số 205/2026/KDTM-ST ngày 01/12/2026 của Tòa án nhân dân khu vực 5 - Hà Nội có hiệu lực pháp luật, quyết định cơ quan đăng ký hủy nội dung đã đăng ký đối với 02 xe ô tô Thaco Ollin biển số 29H-733.45 và 29H-733.46.' },
      chon: ['sk2', 'sk3'], tep: [['Ban_an_205_2026.pdf', '1,2 MB']], tuChoi: [], traLai: [],
      pd: { ai: 'Trần Đình Hưng', luc: '16/12/2026 08:30', th: 'Lê Văn Thành', han: '22/12/2026', yk: '' },
      trinh: { ai: 'Lê Văn Thành', luc: '21/12/2026 15:30', cap: [{ ld: 'Lê Hoàng Long', nhay: true, so: false, dat: true, co: 1 }, { ld: 'Trần Đình Hưng', nhay: false, so: true, dat: true, co: 1 }], hien: 0, dvbh: DV, dau: false, nd: KT },
      ls: [['15/12/2026 14:05', 'Lê Văn Thành', 'Lập và gửi đề nghị'], ['16/12/2026 08:30', 'Trần Đình Hưng', 'Phê duyệt đề nghị, phân công Lê Văn Thành thực hiện'], ['21/12/2026 15:30', 'Lê Văn Thành', 'Trình ký đến Lê Hoàng Long', KT]] },
    { ma: 'ĐN-2026/00109', loai: 3, so: 'H26000450', tt: 'Hoàn thành', lap: 'Nguyễn Văn An', tgLap: '09/12/2026 15:00', gui: '12/12/2026 10:15', xong: '12/12/2026 15:20',
      nd: { ld: 'Bản án số 61/2026/KDTM-ST làm căn cứ hủy đăng ký đã bị hủy theo Bản án phúc thẩm số 118/2026/KDTM-PT ngày 01/12/2026 của Tòa án nhân dân cấp cao tại Hà Nội.' },
      tep: [['Ban_an_PT_118_2026.pdf', '1,0 MB']], tuChoi: [], traLai: [],
      pd: { ai: 'Trần Đình Hưng', luc: '10/12/2026 09:00', th: 'Nguyễn Văn An', han: '15/12/2026', yk: '' },
      trinh: { ai: 'Nguyễn Văn An', luc: '12/12/2026 10:15', cap: [{ ld: 'Trần Đình Hưng', nhay: false, so: true, dat: true, co: 1 }], hien: 0, dvbh: DV, dau: true, nd: KT },
      ls: [['09/12/2026 15:05', 'Nguyễn Văn An', 'Lập và gửi đề nghị'], ['10/12/2026 09:00', 'Trần Đình Hưng', 'Phê duyệt đề nghị, phân công Nguyễn Văn An thực hiện'], ['12/12/2026 10:15', 'Nguyễn Văn An', 'Trình ký đến Trần Đình Hưng', KT], ['12/12/2026 15:20', 'Trần Đình Hưng', 'Ký duyệt']] },
    { ma: 'ĐN-2026/00104', loai: 1, so: '2400112233', tt: 'Hoàn thành', lap: 'Phạm Quốc Huy', tgLap: '01/12/2026 16:00', gui: '04/12/2026 09:30', xong: '04/12/2026 16:05', soHuy: 'H26000512',
      nd: { ld: 'Bản án số 140/2026/DS-PT ngày 18/11/2026 của Tòa án nhân dân Thành phố Hà Nội quyết định hủy toàn bộ nội dung đã đăng ký.' },
      tep: [['Ban_an_140_2026.pdf', '980 KB']], tuChoi: [], traLai: [],
      pd: { ai: 'Trần Đình Hưng', luc: '02/12/2026 08:30', th: 'Phạm Quốc Huy', han: '05/12/2026', yk: '' },
      trinh: { ai: 'Phạm Quốc Huy', luc: '04/12/2026 09:30', cap: [{ ld: 'Trần Đình Hưng', nhay: false, so: true, dat: true, co: 1 }], hien: 0, dvbh: DV, dau: true, nd: KT },
      ls: [['01/12/2026 16:05', 'Phạm Quốc Huy', 'Lập và gửi đề nghị'], ['02/12/2026 08:30', 'Trần Đình Hưng', 'Phê duyệt đề nghị, phân công Phạm Quốc Huy thực hiện'], ['04/12/2026 09:30', 'Phạm Quốc Huy', 'Trình ký đến Trần Đình Hưng', KT], ['04/12/2026 16:05', 'Trần Đình Hưng', 'Ký duyệt']] }
  ];

  /* ======================= Tiện ích ======================= */
  function sao(o) { return JSON.parse(JSON.stringify(o)); }
  function bo(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim(); }
  function co(a, b) { return bo(a).indexOf(bo(b)) >= 0; }
  function soTG(s) { var m = /(\d\d)\/(\d\d)\/(\d{4})(?: (\d\d):(\d\d))?/.exec(s || ''); return m ? +(m[3] + m[2] + m[1] + (m[4] || '00') + (m[5] || '00')) : 0; }
  function giam(a, b) { return soTG(b.gui) - soTG(a.gui); }
  function tang(a, b) { return soTG(a.gui) - soTG(b.gui); }
  /* Vẽ lại màn đang mở theo MB.tt, không khôi phục giá trị đã lưu */
  function veLai(ma) { MB.xoaGt(ma); MB.di(ma, 0); }
  /* Sang phần sau, về phần trước của form nhiều phần: vẽ phần đích theo MB.tt */
  function diToi(ma) { MB.xoaGt(ma); MB.di(ma); }
  function veLui(ma) { MB.xoaGt(ma); MB.di(ma, -1); }
  /* Về danh sách đề nghị (Hủy bỏ): lùi về danh sách nếu có trong ngăn, không thì quay lại màn trước */
  function veDsHoacLui() { if (MB.DM.ngan.indexOf(M.ds) >= 0) MB.di(M.ds, -1); else MB.lui(); }
  /* Đọc giá trị ô theo nhãn trong một vùng (thân màn hoặc bảng trượt) */
  function doc(goc, nhan) {
    var r = null;
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) {
      if (r !== null) return;
      var n = fl.querySelector('.fl-n'); if (!n || !n.firstChild) return;
      if (n.firstChild.textContent.replace('*', '').trim() !== nhan) return;
      var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)');
      r = o ? o.value.trim().replace(/\s+/g, ' ') : (s ? s.textContent.trim() : '');
    });
    return r === null ? '' : r;
  }
  function docTep(goc) { return [].map.call(goc.querySelectorAll('.kt-ds .tep-r'), function (r) { var p = r.querySelector('.r-p'); return [r.querySelector('.r-n').textContent, p ? p.textContent : '']; }); }
  function nhanTag(chu, mau) { return '<span class="tg tg-' + mau + '">' + chu + '</span>'; }
  function loiThe(chu) { return '<div class="note" style="background:rgba(239,68,68,.12);margin:8px 0"><i class="fa-solid fa-circle-exclamation" style="color:var(--red)"></i><div>' + chu + '</div></div>'; }
  function tinThe(chu, ic) { return '<div class="note" style="margin:8px 0"><i class="fa-solid ' + (ic || 'fa-circle-info') + '"></i><div>' + chu + '</div></div>'; }
  function erDong(chu) { return '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'; }
  function khChu(nhan, chu, mau) { return '<div class="card" style="padding:10px 14px"><div class="hs-p">' + nhan + '</div><div class="hs-l"' + (mau ? ' style="color:' + mau + '"' : '') + '>' + esc(chu || '-') + '</div></div>'; }
  function kvc(n, g, cls) { return '<div class="row kv' + (cls ? ' ' + cls : '') + '"><span class="kv-n">' + n + '</span><span class="kv-g">' + g + '</span></div>'; }
  function kvDoc(n, g, cls) { return '<div class="row' + (cls ? ' ' + cls : '') + '" style="display:block"><div class="kv-n">' + n + '</div><div style="font-size:15px;line-height:20px;margin-top:2px">' + g + '</div></div>'; }
  /* Thanh bước co theo số bước */
  function thanhBuoc(ds, i) {
    var w = Math.min(98, Math.floor(320 / ds.length)), s = buoc(ds, i);
    if (w < 98) s = s.replace(/<div class="st /g, '<div style="flex:0 0 ' + w + 'px" class="st ');
    if (ds.length > 4) s = s.replace(/<span class="st-n">/g, '<span class="st-n" style="font-size:11px;line-height:13px">');
    return s;
  }
  /* Tiêu đề một phần ở màn Xem lại, kèm nút Sửa mở đúng phần đó */
  function mucSua(chu, ic, den) {
    return '<div class="muc"><i class="fa-solid ' + ic + '"></i><span style="flex:1">' + chu + '</span>' +
      (den ? '<span class="sua" data-den="' + den + '" style="font-size:14px;font-weight:600;color:var(--tint)"><i class="fa-solid fa-pen"></i> Sửa</span>' : '') + '</div>';
  }
  var BAM_SUA = ['.sua', '?', function (el) { diToi(el.dataset.den); }, '«Sửa»', 'Mở đúng phần cần sửa, «Tiếp tục» đi tiếp theo thứ tự'];
  /* Khối thu gọn, mở rộng: bấm tiêu đề để đổi */
  function khoi(id, tieu, ic, noiDung, mo, mau) {
    return '<div class="cl-k" data-k="' + id + '"><div class="muc cl-kd"' + (mau ? ' style="color:' + mau + '"' : '') + '><i class="fa-solid ' + ic + '"></i><span style="flex:1">' + tieu + '</span>' +
      '<i class="fa-solid fa-chevron-' + (mo ? 'up' : 'down') + ' cl-mui" style="font-size:12px"></i></div><div class="cl-kn"' + (mo ? '' : ' style="display:none"') + '>' + noiDung + '</div></div>';
  }
  var BAM_KHOI = ['.cl-kd', '?', function (el) {
    var n = el.nextElementSibling, mo = n.style.display === 'none', m = el.querySelector('.cl-mui');
    n.style.display = mo ? '' : 'none'; m.className = 'fa-solid fa-chevron-' + (mo ? 'up' : 'down') + ' cl-mui';
  }, 'Tiêu đề khối', 'Thu gọn hoặc mở rộng khối'];
  function hinhHuy(tp) { return tp ? 'Hủy đăng ký toàn phần' : 'Hủy đăng ký một phần'; }
  function icTT(t) { return { 'Hoàn thành': 'fa-circle-check', 'Bị từ chối đề nghị': 'fa-circle-xmark', 'Bị trả lại': 'fa-rotate-left', 'Chờ ký số': 'fa-file-signature', 'Chờ thực hiện': 'fa-hourglass-half' }[t] || 'fa-clock'; }

  /* ======================= Truy vấn dữ liệu ======================= */
  function dsDn(tt) { if (!tt.clDs) tt.clDs = sao(DN0); return tt.clDs; }
  function layDn(tt, ma) { var l = dsDn(tt); for (var i = 0; i < l.length; i++) if (l[i].ma === ma) return l[i]; return l[0]; }
  function dnHien(tt, mac) { return layDn(tt, tt.clMa || mac); }
  function soDauCua(d) { return d.loai === 3 ? GDH[d.so].soDau : HS[d.so].soDau; }
  function hsGoc(d) { return d.loai === 3 ? HS[GDH[d.so].soDau] : HS[d.so]; }
  function benBD(h) { return h.bbd.map(function (x) { return x[2]; }).join('; '); }
  function benNBD(h) { return h.bnbd.map(function (x) { return x[0]; }).join('; '); }
  function demTT(l, ds) { return l.filter(function (d) { return ds.indexOf(d.tt) >= 0; }).length; }
  function dsLd(tt) { return dsDn(tt).filter(function (d) { return d.tt === 'Chờ duyệt đề nghị'; }); }
  function daHuyTP(tt, soDau) {
    var l = dsDn(tt);
    var huy = (HS[soDau] && HS[soDau].huyTP) || l.some(function (d) { return d.loai === 1 && d.tt === 'Hoàn thành' && d.so === soDau; });
    var kp = l.some(function (d) { return d.loai === 3 && d.tt === 'Hoàn thành' && GDH[d.so].soDau === soDau && GDH[d.so].tp; });
    return huy && !kp;
  }
  function daKP(tt, soHuy) { return !!GDH[soHuy].daKP || dsDn(tt).some(function (d) { return d.loai === 3 && d.tt === 'Hoàn thành' && d.so === soHuy; }); }
  /* Danh sách tài sản của hồ sơ, mỗi tài sản một mã: sk0, pt0, ck0, quyen, kho, cay, ds */
  function dsTS(h) {
    var r = [];
    h.sk.forEach(function (x, i) { r.push({ k: 'sk' + i, chu: x[0] + ' ' + x[1], phu: 'Số khung ' + x[2] + (x[4] ? ' · Biển số ' + x[4] : '') }); });
    h.pt.forEach(function (x, i) { r.push({ k: 'pt' + i, chu: x[0], phu: 'Số đăng ký ' + x[2] + ' · ' + x[1] }); });
    if (h.quyen) r.push({ k: 'quyen', chu: h.quyen[0], phu: 'Quyền tài sản' });
    if (h.cay) r.push({ k: 'cay', chu: 'Cây hằng năm, công trình tạm', phu: h.cay });
    if (h.kho) r.push({ k: 'kho', chu: h.kho[1], phu: h.kho[0] });
    h.ck.forEach(function (x, i) { r.push({ k: 'ck' + i, chu: 'Chứng khoán đăng ký tập trung', phu: 'Đăng ký lúc ' + x[0] + ':' + x[1] + ' ngày ' + x[2] + '/' + x[3] + '/' + x[4] }); });
    if (h.ds) r.push({ k: 'ds', chu: 'Các động sản khác', phu: h.ds });
    r.forEach(function (t) { t.huy = (h.daHuy || []).indexOf(t.k) >= 0; });
    return r;
  }
  function conHL(h) { return dsTS(h).filter(function (t) { return !t.huy; }).map(function (t) { return t.k; }); }
  /* Tài sản đề nghị hủy của một đề nghị */
  function keysHuy(d) {
    if (d.loai === 2) return (d.chon || []).slice();
    if (d.loai === 1) return conHL(HS[d.so]);
    if (d.loai === 3) { var g = GDH[d.so], h = HS[g.soDau]; return g.tp ? dsTS(h).map(function (t) { return t.k; }) : (h.daHuy || []).slice(); }
    return [];
  }

  /* Tra cứu Số đăng ký khi lập đề nghị: dừng ở trường hợp vi phạm đầu tiên (TH1 đến TH8 của chức năng Tra cứu) */
  /* Số đăng ký giả lập bất kỳ: dùng nội dung của hồ sơ mẫu; số kết thúc bằng 0000 coi như không tồn tại */
  function themGiaLap(loai, so) {
    if (/0000$/.test(so)) return;
    if (loai < 3) { HS[so] = Object.assign({}, HS['2400331122'], { soDau: so }); return; }
    var soDau = '24003' + ('00000' + so.replace(/\D/g, '')).slice(-5);
    HS[soDau] = Object.assign({}, HS['2400220033'], { soDau: soDau }); GDH[so] = Object.assign({}, GDH.H26000488, { soDau: soDau });
  }
  function traCuu(tt, loai, so, boMa) {
    so = (so || '').trim();
    if (!so) return { loi: VAL001 };
    if (!HS[so] && !GDH[so]) themGiaLap(loai, so);
    var h = HS[so], g = GDH[so];
    if (!h && !g) return { loi: 'Số đăng ký không tồn tại trên hệ thống. Vui lòng kiểm tra lại.' };
    if (loai === 0 && (g || LOAI_DK.indexOf(h.loaiDK) < 0)) return { loi: 'Số đăng ký ' + so + ' thuộc phiên bản ' + (g ? 'Hủy đăng ký' : h.loaiDK) + ', không thuộc phạm vi chỉnh lý thông tin. Chỉ được chỉnh lý phiên bản Đăng ký lần đầu, Đăng ký thay đổi, Thông báo xử lý tài sản bảo đảm lần đầu hoặc Thay đổi thông báo xử lý tài sản bảo đảm.' };
    if ((loai === 1 || loai === 2) && (g || h.soDau !== so)) return { loi: 'Số đăng ký ' + so + ' không phải Số đăng ký lần đầu. Vui lòng nhập Số đăng ký lần đầu của hồ sơ cần hủy.' };
    if (loai === 3 && !g) return { loi: 'Số đăng ký ' + so + ' không phải Số đăng ký hủy. Vui lòng nhập Số đăng ký hủy cần khôi phục.' };
    var soDau = g ? g.soDau : h.soDau, goc = HS[soDau];
    if (goc.tt !== 'Hoàn thành') return { loi: 'Hồ sơ chưa ở trạng thái Hoàn thành, không được phép lập đề nghị.' };
    if (goc.xoa) return { loi: 'Hồ sơ đã được xóa đăng ký, không được phép lập đề nghị.' };
    if (loai < 3 && daHuyTP(tt, soDau)) return { loi: 'Hồ sơ đã bị hủy đăng ký toàn phần, không được phép lập đề nghị chỉnh lý thông tin hoặc hủy đăng ký.' };
    if (loai === 3 && daKP(tt, so)) return { loi: 'Số đăng ký hủy đã được khôi phục, không được phép lập đề nghị khôi phục hủy đăng ký.' };
    var dang = dsDn(tt).filter(function (d) { return d.ma !== boMa && d.tt !== 'Hoàn thành' && soDauCua(d) === soDau; })[0];
    if (dang) return { loi: 'Hồ sơ đang có đề nghị ' + dang.ma + ' chưa hoàn thành xử lý, không được phép lập đề nghị mới.' };
    return { ok: true };
  }
  /* Điều kiện của hồ sơ khi Lãnh đạo duyệt đề nghị */
  function lyDoKhongDuDK(tt, d) {
    var soDau = soDauCua(d);
    if (HS[soDau].xoa) return 'đã bị xóa đăng ký';
    if (d.loai < 3 && daHuyTP(tt, soDau)) return 'đã bị hủy đăng ký toàn phần';
    if (d.loai === 3 && daKP(tt, d.so)) return 'Số đăng ký hủy đã được khôi phục';
    return '';
  }

  /* ======================= Bộ lọc danh sách ======================= */
  function locDn(l, f) {
    return l.filter(function (d) {
      var h = hsGoc(d);
      if (f.ma && !co(d.ma, f.ma)) return false;
      if (f.kh && !co(h.maKH, f.kh)) return false;
      if (f.so && !co([d.so, d.soHuy || '', soDauCua(d)].join(' '), f.so)) return false;
      if (f.loai && f.loai !== 'Tất cả' && LOAI[d.loai] !== f.loai) return false;
      if (f.loaiDK && f.loaiDK !== 'Tất cả' && h.loaiDK !== f.loaiDK) return false;
      if (f.tt && f.tt !== 'Tất cả' && d.tt !== f.tt) return false;
      if (f.bbd && !co(benBD(h), f.bbd)) return false;
      if (f.bnbd && !co(benNBD(h), f.bnbd)) return false;
      if (f.lap && f.lap !== 'Tất cả' && !co(d.lap, f.lap)) return false;
      if (f.xl && f.xl !== 'Tất cả' && !(d.pd && co(d.pd.th, f.xl))) return false;
      var t = soTG(d.gui.slice(0, 10));
      if (f.tu && t < soTG(f.tu)) return false;
      if (f.den && t > soTG(f.den)) return false;
      return true;
    });
  }
  function demLoc(f) {
    var n = 0;
    ['ma', 'kh', 'so', 'loai', 'loaiDK', 'tt', 'bbd', 'bnbd', 'lap', 'xl'].forEach(function (k) { if (f[k] && f[k] !== 'Tất cả') n++; });
    if (f.tu && f.tu !== '22/09/2026') n++;
    if (f.den && f.den !== '22/12/2026') n++;
    return n;
  }
  /* Bảng trượt Bộ lọc tìm kiếm. ld: danh sách đề nghị chờ duyệt của Lãnh đạo */
  function boLoc(ma, ld) {
    var tt = MB.tt, k = ld ? 'clLocLd' : 'clLoc', f = tt[k] || {}, tab = tt.clTab || 0, all = ld ? dsLd(tt) : dsDn(tt);
    var dsTT = ['Tất cả'].concat(tab === 0 ? TT_ALL : (TT_TAB[tab] || []));
    var dsLap = ['Tất cả'], dsXl = ['Tất cả'];
    all.forEach(function (d) { if (dsLap.indexOf(d.lap) < 0) dsLap.push(d.lap); if (d.pd && dsXl.indexOf(d.pd.th) < 0) dsXl.push(d.pd.th); });
    var nd = truong('Mã đề nghị', esc(f.ma || ''), { ph: 'Nhập mã đề nghị...' }) +
      (ld ? '' : truong('Mã khách hàng', esc(f.kh || ''), { ph: 'Nhập mã khách hàng...' })) +
      truong('Số đăng ký', esc(f.so || ''), { ph: 'Nhập số đăng ký...' }) +
      truong('Loại đề nghị', f.loai || 'Tất cả', { ds: ['Tất cả'].concat(LOAI) }) +
      truong('Loại đăng ký', f.loaiDK || 'Tất cả', { ds: ['Tất cả'].concat(LOAI_DK) }) +
      (!ld && tab < 2 ? truong('Trạng thái', f.tt || 'Tất cả', { ds: dsTT }) : '') +
      truong('Tên bên bảo đảm', esc(f.bbd || ''), { ph: 'Nhập tên bên bảo đảm...' }) +
      truong('Tên bên nhận bảo đảm', esc(f.bnbd || ''), { ph: 'Nhập tên bên nhận bảo đảm...' }) +
      (ld ? truong('Cán bộ lập đề nghị', f.lap || 'Tất cả', { ds: dsLap }) + truong('Cán bộ xử lý', f.xl || 'Tất cả', { ds: dsXl })
        : truong('Cán bộ lập đề nghị', esc(f.lap || ''), { ph: 'Nhập tên cán bộ lập đề nghị...' }) + truong('Cán bộ xử lý', esc(f.xl || ''), { ph: 'Nhập tên cán bộ xử lý...' })) +
      '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Từ ngày', f.tu || '22/09/2026', { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Đến ngày', f.den || '22/12/2026', { ngay: 1 }) + '</div></div>';
    MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', top: '70px', noiDung: nd, duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [['.sh-f .btn', 'Xóa bộ lọc', function () { delete MB.tt[k]; MB.dong(); veLai(ma); }],
        ['.sh-f .btn', 'Tìm kiếm', function (el) {
          var g = el.closest('.lop'), tu = doc(g, 'Từ ngày'), den = doc(g, 'Đến ngày');
          if (tu && den && soTG(tu) > soTG(den)) {
            var ip = g.querySelectorAll('.ip[data-ngay]')[0];
            ip.classList.add('err');
            if (!ip.parentNode.querySelector('.er')) ip.insertAdjacentHTML('afterend', erDong('Từ ngày không được lớn hơn Đến ngày'));
            return;
          }
          MB.tt[k] = { ma: doc(g, 'Mã đề nghị'), kh: ld ? '' : doc(g, 'Mã khách hàng'), so: doc(g, 'Số đăng ký'), loai: doc(g, 'Loại đề nghị'), loaiDK: doc(g, 'Loại đăng ký'),
            tt: ld ? '' : doc(g, 'Trạng thái'), bbd: doc(g, 'Tên bên bảo đảm'), bnbd: doc(g, 'Tên bên nhận bảo đảm'), lap: doc(g, 'Cán bộ lập đề nghị'), xl: doc(g, 'Cán bộ xử lý'), tu: tu, den: den };
          MB.dong(); veLai(ma);
        }]] });
  }

  /* ======================= Thành phần hiển thị ======================= */
  /* Thẻ đề nghị trong danh sách: nut = chữ nút hoặc [[chữ, kiểu]] */
  function theDn(d, nut) {
    var h = hsGoc(d), ds = Array.isArray(nut) ? nut : (nut ? [[nut, 'f']] : []);
    return '<div class="card vien v-' + mauTag(d.tt) + '" data-ma="' + d.ma + '">' +
      '<div class="hs-1"><span class="hs-m">' + d.ma + '</span>' + tag(d.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + LOAI[d.loai] + '</div>' +
      '<div class="hs-p">Số đăng ký: ' + d.so + ' · ' + h.loaiDK + '</div>' +
      '<div class="hs-p">Bên bảo đảm: ' + benBD(h) + '</div>' +
      '<div class="hs-p">Bên nhận bảo đảm: ' + benNBD(h) + '</div>' +
      '<div class="hs-p">Cán bộ lập đề nghị: ' + d.lap + ' · Cán bộ xử lý: ' + (d.pd ? d.pd.th : '-') + '</div>' +
      '<div class="hs-p">Mã khách hàng: ' + h.maKH + ' · Gửi lúc ' + d.gui + '</div>' +
      (ds.length ? '<div class="hs-nut" style="gap:8px">' + ds.map(function (x) { return btn(x[0], x[1]); }).join('') + '</div>' : '') + '</div>';
  }
  function tomHs(h, so) {
    return '<div class="card"><div class="hs-1"><span class="hs-m">' + so + '</span>' + tag(h.tt) + '</div><div class="hs-p">' + h.loaiDK + ' · Đăng ký lúc ' + h.tg + '</div>' +
      '<div class="hs-p">Bên bảo đảm: ' + benBD(h) + '</div><div class="hs-p">Bên nhận bảo đảm: ' + benNBD(h) + '</div></div>';
  }
  function tomGd(so) {
    var g = GDH[so], h = HS[g.soDau];
    return '<div class="card"><div style="font-weight:600">Hủy đăng ký - Trạng thái: Hoàn thành</div><div class="hs-p">Số đăng ký: ' + so + ' | Thời điểm đăng ký: ' + g.tgHuy + '</div>' +
      '<div class="hs-p">Hình thức hủy: ' + hinhHuy(g.tp) + ' · Số đăng ký lần đầu: ' + g.soDau + '</div><div class="hs-p">Bên bảo đảm: ' + benBD(h) + '</div></div>';
  }
  /* Thông tin chung của hồ sơ gốc (dạng nhãn, giá trị) */
  function chungKv(h, so, laHuy) {
    var r = [kvc('Số đăng ký', so), kvc('Thời điểm đăng ký', h.tg), kvc('Thời điểm có hiệu lực', h.hl)];
    if (laHuy) r.push(kvc('Số đăng ký lần đầu', h.soDau), kvc('Thời điểm đăng ký lần đầu', h.tgDau));
    return r.concat(chungHd(h));
  }
  function chungHd(h) {
    return [kvc('Loại hình giao dịch', h.gd), kvc('Loại biện pháp', h.bp), kvc('Số hợp đồng', h.soHD || '-'), kvc('Ngày có hiệu lực của hợp đồng', h.ngayHD || '-'),
      kvc('Giá trị khoản vay hoặc nghĩa vụ (VND)', h.gt || '-'), kvDoc('Quy mô', h.qm || '-'), kvc('Chủ doanh nghiệp là nữ giới?', h.nu)];
  }
  function veBen(ds, laBD) {
    return ds.map(function (x) {
      return '<div class="card" style="padding:10px 14px"><div style="font-weight:600">' + esc(laBD ? x[2] : x[0]) + '</div>' +
        (laBD ? '<div class="hs-p">Loại chủ thể: ' + esc(x[0]) + '</div><div class="hs-p">Số giấy tờ chứng minh tư cách pháp lý: ' + esc(x[1]) + '</div>' : '') +
        '<div class="hs-p">Địa chỉ: ' + esc(laBD ? x[3] : x[1]) + '</div></div>';
    }).join('') || trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.');
  }
  /* Thẻ một dòng tài sản chỉ đọc */
  function theTS(lt, v, nhan) {
    var tieu = lt === 'sk' ? v[0] + ' ' + v[1] : lt === 'pt' ? v[0] : 'Đăng ký lúc ' + v[0] + ':' + v[1] + ' ngày ' + v[2] + '/' + v[3] + '/' + v[4];
    var cot = COT[lt].map(function (c, j) {
      if ((lt === 'sk' && j < 2) || (lt === 'pt' && j === 0) || (lt === 'ck' && j < 5)) return '';
      if (lt === 'ck') return '<div class="hs-p">' + c + ': <span class="lk cl-xem" data-tep="' + v[5] + '">Xem file</span></div>';
      return '<div class="hs-p">' + c + ': ' + esc(v[j] || '-') + '</div>';
    }).join('');
    return '<div class="card" style="padding:10px 14px;margin-left:10px"><div class="hs-1"><span style="font-weight:600">' + esc(tieu) + '</span><span>' + (nhan || '') + '</span></div>' + cot + '</div>';
  }
  function txtTS(h, lt) {
    if (lt === 'quyen' && h.quyen) return '<div class="hs-p">Tên quyền: ' + esc(h.quyen[0]) + '</div><div class="hs-p">Căn cứ phát sinh quyền: ' + esc(h.quyen[1]) + '</div>';
    if (lt === 'kho' && h.kho) return '<div class="hs-p">Hàng hóa luân chuyển / Kho hàng: ' + h.kho[0] + '</div><div class="hs-p">Giá trị hàng hóa/Tên, loại hàng hóa: ' + esc(h.kho[1]) + '</div>' +
      (h.kho[0] === 'Kho hàng' ? '<div class="hs-p">Địa chỉ kho hàng: ' + esc(h.kho[2]) + '</div><div class="hs-p">Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng: ' + esc(h.kho[3]) + '</div>' : '');
    if ((lt === 'ds' || lt === 'cay') && h[lt]) return '<div class="hs-p">Mô tả: ' + esc(h[lt]) + '</div>';
    return '';
  }
  function khopLoc(lt, v, f) {
    if (!f) return true;
    if (lt === 'sk') return (!f['Tên phương tiện'] || v[0] === f['Tên phương tiện']) && (!f['Số khung'] || co(v[2], f['Số khung'])) && (!f['Số máy'] || co(v[3], f['Số máy'])) && (!f['Biển số'] || co(v[4], f['Biển số']));
    return (!f['Tên phương tiện'] || co(v[0], f['Tên phương tiện'])) && (!f['Tên chủ phương tiện'] || co(v[1], f['Tên chủ phương tiện'])) && (!f['Số đăng ký'] || co(v[2], f['Số đăng ký']));
  }
  /* Tài sản bảo đảm chỉ đọc. o = { huy: mã tài sản đề nghị hủy, chi: chỉ hiện tài sản đề nghị hủy, daHuy: mã tài sản gắn nhãn Đã hủy, tim: có tìm nhanh, loc } */
  function veTSDoc(h, o) {
    o = o || {};
    var b = '', daHuy = o.daHuy || h.daHuy || [], huy = o.huy || [];
    function nhan(k) { return (daHuy.indexOf(k) >= 0 ? nhanTag('Đã hủy', 'neu') : '') + (huy.indexOf(k) >= 0 ? ' ' + nhanTag('Đề nghị hủy', 'err') : ''); }
    function hien(k) { return !o.chi || huy.indexOf(k) >= 0; }
    THU_TU_TS.forEach(function (lt) {
      if (lt === 'sk' || lt === 'pt' || lt === 'ck') {
        var rows = '', dem = 0, tong = 0, f = o.loc && o.loc[lt];
        h[lt].forEach(function (v, i) { var k = lt + i; if (!hien(k)) return; tong++; if (!khopLoc(lt, v, f)) return; dem++; rows += theTS(lt, v, nhan(k)); });
        if (!tong) return;
        b += '<div class="card" style="padding:10px 14px"><div class="hs-l" style="font-weight:600">' + LTS[lt] + '</div>' +
          (o.tim && lt !== 'ck' ? '<div class="hs-p" style="margin-top:6px"><span class="lk cl-tim" data-n="' + lt + '"><i class="fa-solid fa-magnifying-glass"></i> Tìm nhanh</span>' +
            (f ? ' · Đang hiển thị ' + dem + '/' + tong + ' · <span class="lk cl-boloc" data-n="' + lt + '">Xóa lọc</span>' : '') + '</div>' : '') + '</div>' +
          (rows || trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass'));
      } else {
        var tx = txtTS(h, lt); if (!tx || !hien(lt)) return;
        b += '<div class="card" style="padding:10px 14px"><div class="hs-l" style="font-weight:600">' + LTS[lt] + '</div>' + (nhan(lt) ? '<div style="margin:4px 0">' + nhan(lt) + '</div>' : '') + tx + '</div>';
      }
    });
    return b || trongKq('Không có tài sản.');
  }
  function ndTheoLoai(loai, n) {
    n = n || {};
    if (loai === 0) return khChu('Nội dung sai sót', n.ss) + khChu('Nội dung đề nghị chỉnh lý', n.cl) + khChu('Căn cứ &amp; Lý do sai sót', n.ld);
    if (loai === 3) return khChu('Căn cứ &amp; Lý do đề nghị khôi phục việc đăng ký', n.ld);
    return '<div class="card" style="padding:10px 14px"><div class="hs-p">Hình thức hủy</div><div style="margin-top:4px">' + nhanTag(hinhHuy(loai === 1), 'info') + '</div></div>' + khChu('Căn cứ &amp; Lý do đề nghị hủy', n.ld);
  }
  function ndDeXuat(d) { return ndTheoLoai(d.loai, d.nd); }
  function khoiTuChoi(d, mo) {
    return khoi('tc', 'Thông tin từ chối đề nghị', 'fa-circle-xmark', d.tuChoi.slice().reverse().map(function (x) {
      return '<div class="card" style="padding:0;border:1px solid rgba(239,68,68,.5)">' + kvc('Người từ chối', x.ai) + kvc('Thời điểm từ chối', x.luc) +
        kvDoc('Lý do từ chối', '<span style="color:var(--red)">' + esc(x.ld) + '</span>') + kvc('Thời điểm gửi lại', x.guiLai || '-') + '</div>';
    }).join(''), mo, '#DC2626');
  }
  function khoiTraLai(d, mo) {
    return khoi('tl', 'Lý do bị trả lại', 'fa-rotate-left', d.traLai.slice().reverse().map(function (x) {
      return '<div class="card" style="padding:0;border:1px solid rgba(239,68,68,.5)">' + kvc('Người trả lại', x.ai) + kvc('Thời điểm trả lại', x.luc) +
        kvDoc('Lý do trả lại', '<span style="color:var(--red)">' + esc(x.ld) + '</span>') + kvc('Thời điểm trình ký lại', x.trinhLai || '-') + '</div>';
    }).join(''), mo, '#DC2626');
  }
  function khoiPheDuyet(d) {
    return khoi('pd', 'Thông tin phê duyệt và phân công', 'fa-user-check', '<div class="card" style="padding:0">' + kvc('Người phê duyệt', d.pd.ai) + kvc('Thời điểm phê duyệt', d.pd.luc) +
      kvc('Người thực hiện được phân công', d.pd.th) + kvc('Hạn hoàn thành', d.pd.han) + kvDoc('Ý kiến chỉ đạo', esc(d.pd.yk || '-')) + '</div>', true);
  }
  /* Dòng thời gian: ls = [[thời điểm, người, hành động, nội dung]] */
  function mauLs(h) { return /Từ chối/.test(h) ? '#DC2626' : /Ký duyệt$|Ký duyệt và/.test(h) ? '#059669' : /Chờ ký duyệt/.test(h) ? '#D97706' : /Trình ký/.test(h) ? '#7C3AED' : '#2563EB'; }
  function dongTG(ls) {
    return '<div class="tl">' + ls.map(function (x) {
      var cho = !x[0];
      return '<div class="tl-i"><span class="tl-d" style="background:' + (cho && !x[2] ? 'var(--fb)' : mauLs(x[2])) + '"></span><div style="flex:1;min-width:0">' +
        '<div style="font-weight:600;font-size:15px;line-height:20px">' + (x[2] || x[1]) + '</div>' +
        '<div class="hs-p">' + (x[2] ? x[1] + ' · ' : '') + CHUC_VU[x[1]] + ' - ' + DV + (x[0] ? ' · ' + x[0] : '') + '</div>' +
        (x[3] ? '<div class="ghi-nho" style="margin:6px 0 0">' + esc(x[3]) + '</div>' : '') + '</div></div>';
    }).join('') + '</div>';
  }
  function xemTepCL(el) {
    var ten = el.querySelector('.r-n').textContent, d = layDn(MB.tt, MB.tt.clMa || 'ĐN-2026/00121');
    if (/^(VBCL|VBXN|QDKP)_/.test(ten)) MB.xemTep(ten, { tieuDe: TIEU_VB[d.loai], ky: d.tt === 'Hoàn thành' });
    else if (/^XNH_/.test(ten)) MB.xemTep(ten, { tieuDe: 'VĂN BẢN XÁC NHẬN HỦY ĐĂNG KÝ' });
    else if (/^VBKQ_/.test(ten)) MB.xemTep(ten, { tieuDe: 'VĂN BẢN KẾT QUẢ ĐĂNG KÝ' });
    else MB.xemTep(ten, { ky: false });
  }
  var BAM_TEP = ['.tep-r', '?', xemTepCL, 'Dòng tệp', 'Xem tệp toàn màn'];
  function veDs() { [M.l1, M.l2, M.l3, M.l4, M.ds].forEach(MB.xoaGt); MB.nhay(M.vao); MB.di(M.ds, 0); }
  function veDsLd() { MB.xoaGt(M.dsLd); MB.nhay(M.vao); MB.di(M.dsLd, 0); }
  function moDn(ma) { MB.tt.clMa = ma; MB.di(M.ct); }
  function moHsGoc(d, chiHuy) { MB.tt.clXemHs = { so: d.loai === 3 ? GDH[d.so].soDau : d.so, loai: d.loai, huy: keysHuy(d), chi: !!chiHuy }; delete MB.tt.clTimTS; MB.di(M.goc); }
  function moGd(so) { MB.tt.clXemGd = so; MB.di(M.gd); }

  /* ======================= Lập đề nghị (4 phần tuần tự) ======================= */
  function nhanSo(loai) { return loai === 0 ? 'Số đăng ký phiên bản sai sót' : loai === 3 ? 'Số đăng ký hủy' : 'Số đăng ký lần đầu'; }
  function phSo(loai) { return loai === 0 ? 'Nhập số đăng ký cần chỉnh lý...' : loai === 3 ? 'Nhập số đăng ký hủy cần khôi phục...' : 'Nhập số đăng ký lần đầu cần hủy...'; }
  function maMoi(tt) { var m = 0; dsDn(tt).forEach(function (d) { m = Math.max(m, +d.ma.slice(-5)); }); return 'ĐN-2026/' + ('0000' + (m + 1)).slice(-5); }
  function lapMoi(tt) { return { loai: 0, so: '', soTC: null, kq: null, nd: {}, chon: [], tep: [], tb: '', loiGui: '', sua: '', ma: maMoi(tt), tg: GIO, lap: CB }; }
  /* Dữ liệu mẫu khi mở thẳng các phần sau của form (xem bản dựng thử) */
  function lapMau(tt) {
    var L = lapMoi(tt);
    L.loai = 2; L.so = L.soTC = '2400331122'; L.kq = { ok: true }; L.chon = ['sk2'];
    L.nd = { ld: 'Bản án số 214/2026/KDTM-PT ngày 08/12/2026 của Tòa án nhân dân Thành phố Hà Nội có hiệu lực pháp luật, quyết định cơ quan đăng ký hủy nội dung đã đăng ký đối với xe nâng Toyota 8FD25.' };
    L.tep = [['Ban_an_214_2026.pdf', '1,0 MB']];
    return L;
  }
  function layLap(tt, mau) { return tt.clLap || (tt.clLap = mau ? lapMau(tt) : lapMoi(tt)); }
  function batDauLap() { MB.tt.clLap = lapMoi(MB.tt); diToi(M.l1); }
  function capNhatDn(ma) {
    var tt = MB.tt, d = layDn(tt, ma);
    tt.clMa = ma;
    tt.clLap = { loai: d.loai, so: d.so, soTC: d.so, kq: traCuu(tt, d.loai, d.so, d.ma), nd: sao(d.nd || {}), chon: (d.chon || []).slice(), tep: sao(d.tep || []), tb: '', loiGui: '', sua: d.ma, ma: d.ma, tg: d.tgLap, lap: d.lap };
    diToi(M.l1);
  }
  function tieuLap(L) { return L.sua ? 'Cập nhật đề nghị' : 'Lập đề nghị'; }
  function dongNgu(L) { return '<div class="hs-p" style="margin:2px 2px 4px">' + L.ma + ' · ' + LOAI[L.loai] + (L.so ? ' · Số đăng ký ' + esc(L.so) : '') + '</div>'; }
  function demChon(so, tong) { return 'Hủy đăng ký một phần: đã chọn ' + so + '/' + tong + ' tài sản còn hiệu lực.'; }
  function chonTS(h, L, loi) {
    var ts = dsTS(h), con = ts.filter(function (t) { return !t.huy; }), so = L.chon.length;
    return '<div class="fl-n" style="margin-top:12px">Tài sản đề nghị hủy<span class="sao-bb">*</span></div><div class="card cl-chon" style="padding:2px 14px">' +
      '<div class="ck cl-ck" data-k="all" style="padding:10px 0;font-weight:600"><i class="fa-' + (so && so === con.length ? 'solid fa-square-check' : 'regular fa-square') + '"></i>Chọn tất cả</div>' +
      ts.map(function (t) {
        if (t.huy) return '<div style="display:flex;gap:10px;padding:10px 0;border-top:.5px solid var(--sep);opacity:.65"><i class="fa-solid fa-lock" style="margin-top:3px;width:16px;color:var(--l2)"></i>' +
          '<div style="flex:1;min-width:0"><div style="font-weight:600">' + esc(t.chu) + '</div><div class="hs-p">' + esc(t.phu) + '</div></div>' + nhanTag('Đã hủy', 'neu') + '</div>';
        var on = L.chon.indexOf(t.k) >= 0;
        return '<div class="ck cl-ck" data-k="' + t.k + '" style="display:flex;gap:4px;padding:10px 0;border-top:.5px solid var(--sep)"><i class="fa-' + (on ? 'solid fa-square-check' : 'regular fa-square') + '" style="margin-top:3px"></i>' +
          '<div style="flex:1;min-width:0"><div style="font-weight:600">' + esc(t.chu) + '</div><div class="hs-p">' + esc(t.phu) + '</div></div></div>';
      }).join('') + '</div>' + (loi ? erDong(VAL001).replace('class="er"', 'class="er cl-er-chon"') : '') + '<div class="hint cl-dem">' + demChon(so, con.length) + '</div>';
  }
  /* Kết quả tra cứu hợp lệ: thông tin hồ sơ gốc hoặc giao dịch hủy, chọn tài sản khi hủy một phần */
  function ketQuaTC(L, loiChon) {
    if (L.loai === 3) return muc('Thông tin giao dịch hủy đã thực hiện trước đây', 'fa-clock-rotate-left') + tomGd(L.so) +
      nhom(null, [dong({ ic: 'fa-magnifying-glass', mau: '#0E7490', chu: 'Xem thông tin giao dịch hủy' })]);
    var h = HS[L.so], b = muc('Thông tin hồ sơ gốc', 'fa-folder-tree') + tomHs(h, L.so) + nhom(null, [dong({ ic: 'fa-magnifying-glass', mau: '#0E7490', chu: 'Xem toàn bộ thông tin hồ sơ gốc' })]);
    if (L.loai === 2) b += chonTS(h, L, loiChon);
    if (L.loai === 1) b += (L.tb ? tinThe(L.tb) : '') + '<div class="hint" style="margin-top:8px">Hủy đăng ký toàn phần: hủy toàn bộ ' + conHL(h).length + ' tài sản còn hiệu lực của hồ sơ.</div>';
    return b;
  }
  function luu1(L) {
    var b = MB.$('.body'); if (!b) return;
    L.so = doc(b, nhanSo(L.loai));
    if (L.loai === 2 && b.querySelector('.cl-ck')) L.chon = [].filter.call(b.querySelectorAll('.cl-ck[data-k]'), function (c) { return c.dataset.k !== 'all' && c.querySelector('i').classList.contains('fa-square-check'); }).map(function (c) { return c.dataset.k; });
  }
  function luu2(L) {
    var b = MB.$('.body'); if (!b) return;
    L.nd = L.nd || {};
    if (L.loai === 0) { L.nd.ss = doc(b, 'Nội dung sai sót'); L.nd.cl = doc(b, 'Nội dung đề nghị chỉnh lý'); L.nd.ld = doc(b, 'Căn cứ & Lý do sai sót'); }
    else if (L.loai === 3) L.nd.ld = doc(b, 'Căn cứ & Lý do đề nghị khôi phục việc đăng ký');
    else L.nd.ld = doc(b, 'Căn cứ & Lý do đề nghị hủy');
  }
  function luu3(L) { var b = MB.$('.body'); if (b) L.tep = docTep(b); }
  function traCuuLap() {
    var tt = MB.tt, L = layLap(tt);
    luu1(L);
    var doi = L.so !== L.soTC;
    L.kq = traCuu(tt, L.loai, L.so, L.sua); L.soTC = L.so; L.tb = ''; L.loiChon = false;
    if (!L.kq.ok || doi) L.chon = [];
    veLai(M.l1);
  }
  function tiep1() {
    var tt = MB.tt, L = layLap(tt);
    luu1(L); L.loiChon = false;
    if (!L.kq || !L.kq.ok || L.so !== L.soTC) {
      L.kq = traCuu(tt, L.loai, L.so, L.sua); L.soTC = L.so; L.chon = []; L.tb = '';
      if (!L.kq.ok || L.loai === 2) { veLai(M.l1); return; }
    }
    if (L.loai === 2 && !L.chon.length) { L.loiChon = true; veLai(M.l1); return; }
    diToi(M.l2);
  }
  function guiLap() {
    var tt = MB.tt, L = layLap(tt, true);
    var kq = traCuu(tt, L.loai, L.so, L.sua);
    if (!kq.ok) { L.loiGui = kq.loi; veLai(M.l4); return; }
    var d;
    if (L.sua) {
      d = layDn(tt, L.sua);
      var tc = d.tuChoi[d.tuChoi.length - 1]; if (tc) tc.guiLai = GIO;
      d.ls.push([GIO, CB, 'Cập nhật và gửi lại đề nghị']);
    } else {
      d = { ma: L.ma, lap: CB, tgLap: L.tg, tuChoi: [], traLai: [], ls: [[GIO, CB, 'Lập và gửi đề nghị']] };
      dsDn(tt).push(d);
    }
    d.loai = L.loai; d.so = L.so; d.nd = sao(L.nd); d.tep = sao(L.tep); d.chon = L.loai === 2 ? L.chon.slice() : []; d.tt = 'Chờ duyệt đề nghị'; d.gui = GIO; delete d.pd;
    delete tt.clLap;
    veDs(); MB.bao('Gửi đề nghị thành công. Mã đề nghị: ' + d.ma);
  }
  function huyLap() { delete MB.tt.clLap; [M.l1, M.l2, M.l3, M.l4].forEach(MB.xoaGt); veDsHoacLui(); }

  /* ======================= Duyệt đề nghị của Lãnh đạo (không ký số) ======================= */
  function hanhDongLd(ma, chu) {
    var d = layDn(MB.tt, ma);
    if (d.tt !== 'Chờ duyệt đề nghị') { MB.hoi('Không thể thực hiện', DK005, [['Đóng', 'dam']]); return; }
    MB.tt.clMa = ma; delete MB.tt.clLoiLd; diToi(chu === 'Duyệt đề nghị' ? M.duyet : M.tuChoi);
  }
  /* Chi tiết đề nghị (cán bộ và Lãnh đạo dùng chung) */
  function veCT(d) {
    var h = hsGoc(d), b = theTT({ tt: d.tt, ma: d.ma, phu: LOAI[d.loai] + ' · Số đăng ký ' + d.so, ic: icTT(d.tt) });
    if (d.tuChoi && d.tuChoi.length) b += khoiTuChoi(d, d.tt === 'Bị từ chối đề nghị');
    if (d.traLai && d.traLai.length) b += khoiTraLai(d, d.tt === 'Bị trả lại');
    if (d.pd) b += khoiPheDuyet(d);
    b += muc('Thông tin chung', 'fa-circle-info') + '<div class="grp">' + kvc('Mã đề nghị', d.ma) + kvc('Cán bộ lập đề nghị', d.lap) + kvDoc('Đơn vị công tác', DV) + kvc('Thời điểm lập', d.tgLap) +
      kvc('Trạng thái', tag(d.tt)) + kvc('Loại đề nghị', LOAI[d.loai]) + kvc('Số đăng ký', d.so) + '</div>';
    b += muc('Căn cứ và nội dung đề xuất', 'fa-file-pen') + ndDeXuat(d);
    b += muc('Tài liệu đính kèm', 'fa-paperclip') + khoiTep(d.tep || [], 'Tài liệu đính kèm', { chiXem: true, anNhan: true });
    if (d.loai === 3) b += khoi('gd', 'Thông tin giao dịch hủy đã thực hiện trước đây', 'fa-clock-rotate-left', tomGd(d.so) + nhom(null, [dong({ ic: 'fa-magnifying-glass', mau: '#0E7490', chu: 'Xem thông tin giao dịch hủy' })]), false);
    else b += khoi('hs', 'Thông tin hồ sơ gốc', 'fa-folder-tree', tomHs(h, d.so) + (d.loai ? '<div class="hint" style="margin:-4px 0 8px">Tài sản đề nghị hủy: ' + keysHuy(d).length + ' tài sản.</div>' : '') +
      nhom(null, [dong({ ic: 'fa-magnifying-glass', mau: '#0E7490', chu: 'Xem toàn bộ thông tin hồ sơ gốc' })]), false);
    b += nhom(null, [dong({ ic: 'fa-clock-rotate-left', mau: '#6B7280', chu: 'Lịch sử xử lý đề nghị', phu: d.ls.length + ' sự kiện' })]);
    return b;
  }
  function bamCT(ma) {
    return [BAM_KHOI, BAM_TEP,
      ['.row', '?Xem toàn bộ thông tin hồ sơ gốc', function () { moHsGoc(dnHien(MB.tt, ma), true); }, '«Xem toàn bộ thông tin hồ sơ gốc»', M.goc + ' Thông tin hồ sơ gốc'],
      ['.row', '?Xem thông tin giao dịch hủy', function () { moGd(dnHien(MB.tt, ma).so); }, '«Xem thông tin giao dịch hủy»', M.gd + ' Thông tin giao dịch hủy'],
      ['.row', '?Xem chi tiết đề nghị', M.ct, '«Xem chi tiết đề nghị»'],
      ['.row', '?Lịch sử xử lý đề nghị', M.ls, '«Lịch sử xử lý đề nghị»']];
  }

  /* ======================= Khai báo phần ======================= */
  MB.phan({
    ma: 'II.12', ten: 'Chỉnh lý thông tin/Hủy/Khôi phục đăng ký', boTruoc: true,
    uc: [['UC357', 'Lập đề nghị chỉnh lý thông tin có sai sót trong nội dung đã đăng ký'], ['UC358', 'Phê duyệt đề nghị chỉnh lý thông tin có sai sót trong nội dung đã đăng ký'],
      ['UC359', 'Lập đề nghị hủy thông tin đăng ký'], ['UC360', 'Phê duyệt đề nghị hủy thông tin đăng ký'],
      ['UC361', 'Lập đề nghị khôi phục việc đăng ký đã bị hủy'], ['UC362', 'Phê duyệt đề nghị khôi phục việc đăng ký đã bị hủy']],
    nguon: ['SRS Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký biện pháp bảo đảm (MH01 đến MH03)',
      'SRS Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký (MH01, MH02, MH04, MH05)',
      'Danh mục và phụ lục: MSG-ERR-CLDK-001 đến 011, MSG-INF-CLDK-001, MSG-SUC-CLDK-001 đến 003, MSG-ERR-DK-005, MSG-CFM-SYS-001',
      'Trang Website: lap_de_nghi_chinh_ly.html, chinh_ly_common.js'],
    ghi: ['Phần thuộc mục «Phần đã ghi Bỏ» của danh sách tính năng Mobile (nghiệp vụ làm trên Website). Bản dựng thử vẫn dựng đủ 6 UC để BA cân nhắc.',
      'Lối vào II.12-01 mở từ màn Nghiệp vụ (TC-04). Bản dựng thử hiện cả nhóm Quản lý đề nghị (cán bộ Phạm Quốc Huy) và nhóm Duyệt đề nghị (Lãnh đạo Lê Hoàng Long). Ứng dụng thật chỉ hiện nhóm theo quyền của tài khoản.',
      'Phạm vi trên ứng dụng (BA chốt ngày 22/12/2026, theo danh sách UC v4): chỉ bước 1 gồm Lập đề nghị (UC357, UC359, UC361) và Phê duyệt đề nghị (UC358, UC360, UC362), không ký số. Bước 2 gồm Thực hiện chỉnh lý, hủy, khôi phục, Trình ký và Lãnh đạo ký số văn bản làm trên Website Quản trị; ứng dụng chỉ hiện các trạng thái đó để theo dõi.',
      'Form nhiều phần đi tuần tự (hướng dẫn mục 5a): Lập đề nghị gồm Đề nghị, Nội dung đề xuất, Tài liệu, Xem lại (II.12-03 đến 06).',
      'Dữ liệu giả lập: nhập Số đăng ký bất kỳ đều tra cứu được (dùng nội dung của hồ sơ mẫu); số kết thúc bằng 0000 báo không tồn tại.',
      'Số đăng ký để thử Tra cứu. Hợp lệ: 2400331122 (Chỉnh lý, Hủy), 2400220033 (Hủy một phần, có tài sản đã hủy), H26000488 hoặc H26000512 (Khôi phục).',
      'Số đăng ký để thử lỗi: 9900000000 (CLDK-001), H26000456 khi Chỉnh lý (CLDK-008), 2300123456-TĐ1 khi Hủy (CLDK-009), 2300554433 khi Khôi phục (CLDK-010), 2300999888 (CLDK-002), 2100445500 (CLDK-004), 2400112233 khi Chỉnh lý hoặc Hủy (CLDK-005), H26000450 khi Khôi phục (CLDK-007), 2300554433 hoặc 2300123456 khi Hủy (CLDK-006).',
      'Cần BA xác nhận: Tài liệu đính kèm trên điện thoại lấy tên tệp làm «Tên tài liệu, văn bản», chưa có ô sửa tên; lỗi định dạng (CLDK-003) và dung lượng (FILE-004) chưa minh họa vì bảng chọn tệp chung chỉ có tệp hợp lệ. Ô chọn có tìm kiếm (Người thực hiện) dùng danh sách chọn chung chưa có ô tìm.'],
    man: [
      /* ---------- II.12-01 Lối vào ---------- */
      { ma: M.vao, ten: 'Chỉnh lý, hủy, khôi phục đăng ký', uc: 'UC357, UC358, UC359, UC360, UC361, UC362', cha: 'TC-04', them: true,
        ghi: ['Màn bổ sung của mobile: gom hai menu Website (Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký; Ký duyệt hồ sơ, tab Chỉnh lý/Hủy/Khôi phục đăng ký) vào một lối vào.',
          'Căn cứ: SRS Quản lý CLDK mục Mục đích, Badge menu (MH01); SRS Ký duyệt CLDK Badge tab (MH01).',
          'Ô số liệu đếm theo trạng thái; bấm ô mở Danh sách đề nghị ở tab tương ứng (ô Hoàn thành mở tab Tất cả, lọc trạng thái Hoàn thành).',
          'Dòng Quản lý đề nghị có số bằng Badge tab Chờ xử lý; dòng Duyệt đề nghị có số bằng số đề nghị Chờ duyệt đề nghị của đơn vị.'],
        ve: function (tt) {
          var l = dsDn(tt), d1 = demTT(l, TT_TAB[1]), d2 = demTT(l, TT_TAB[2]), d3 = demTT(l, TT_TAB[3]), ht = demTT(l, ['Hoàn thành']), ld = dsLd(tt).length;
          var cho = l.filter(function (d) { return TT_TAB[1].indexOf(d.tt) >= 0; }).sort(giam).slice(0, 3);
          return khung({ nav: nav({ tieuDe: 'Chỉnh lý, hủy, khôi phục', lui: 'Nghiệp vụ' }),
            body: '<div style="height:4px"></div>' +
              oSo([['Chờ xử lý', d1, '#D97706'], ['Chờ duyệt đề nghị', d2, '#1E3A8A'], ['Chờ ký số', d3, '#0E7490'], ['Hoàn thành', ht, '#059669']]) +
              nhom('Chức năng', [dong({ ic: 'fa-folder-open', mau: '#1E3A8A', chu: 'Quản lý đề nghị', phu: 'Lập và theo dõi đề nghị', so: d1 || '' }),
                dong({ ic: 'fa-file-signature', mau: '#7C3AED', chu: 'Duyệt đề nghị', phu: 'Phê duyệt hoặc từ chối đề nghị', so: ld || '', soDo: true })]) +
              muc('Đề nghị chờ xử lý', 'fa-list-check') + (cho.length ? cho.map(function (d) { return theDn(d); }).join('') : trongKq('Không có đề nghị chờ xử lý.')),
            duoi: btn('Lập đề nghị mới', 'f', 'fa-plus'), tab: 2 });
        },
        bam: [['.tile', null, function (el, i) { MB.tt.clTab = [1, 2, 3, 0][i]; if (i === 3) MB.tt.clLoc = { tt: 'Hoàn thành' }; else delete MB.tt.clLoc; MB.xoaGt(M.ds); MB.di(M.ds); }, 'Ô số liệu', M.ds + ' Danh sách đề nghị'],
          ['.row', 'Quản lý đề nghị', function () { MB.tt.clTab = 0; MB.xoaGt(M.ds); MB.di(M.ds); }, '«Quản lý đề nghị»', M.ds + ' Danh sách đề nghị'],
          ['.row', 'Duyệt đề nghị', M.dsLd, '«Duyệt đề nghị»'],
          ['.card.vien', '?', function (el) { moDn(el.dataset.ma); }, 'Thẻ đề nghị', M.ct + ' Chi tiết đề nghị'],
          ['.btn', 'Lập đề nghị mới', batDauLap, '«Lập đề nghị mới»', M.l1 + ' Lập đề nghị']] },

      /* ---------- II.12-02 Danh sách đề nghị ---------- */
      { ma: M.ds, ten: 'Danh sách đề nghị', uc: 'UC357, UC359, UC361', cha: M.vao,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH01 Màn hình Danh sách đề nghị chỉnh lý, hủy và khôi phục đăng ký.',
          'Lọc nhanh bằng chips theo 4 tab: Tất cả; Chờ xử lý (Bị từ chối đề nghị, Chờ thực hiện, Bị trả lại); Chờ duyệt đề nghị; Chờ ký số. Số trên chips ẩn khi bằng 0.',
          'Bộ lọc nhiều tiêu chí trong bảng trượt mở từ nút lọc: Mã đề nghị, Mã khách hàng, Số đăng ký, Loại đề nghị, Loại đăng ký, Trạng thái (ẩn ở tab Chờ duyệt đề nghị, Chờ ký số), Tên bên bảo đảm, Tên bên nhận bảo đảm, Cán bộ lập đề nghị, Cán bộ xử lý, Từ ngày (mặc định 22/09/2026), Đến ngày (mặc định 22/12/2026).',
          'TH1 Từ ngày lớn hơn Đến ngày: báo MSG-ERR-VAL-007 dưới ô Từ ngày, không tìm. TH2 không có dữ liệu: MSG-INF-SYS-001. Sắp xếp Thời điểm gửi giảm dần.',
          'Nút trên thẻ: Cập nhật đề nghị (Bị từ chối đề nghị). Đề nghị Chờ thực hiện, Bị trả lại, Chờ ký số, Hoàn thành chỉ xem trên ứng dụng; việc thực hiện, trình ký và ký số văn bản làm trên Website Quản trị.',
          'Bấm thẻ: mở Chi tiết đề nghị (II.12-09).',
          'Nút Thêm trên thanh tiêu đề mở Kết xuất Excel (tệp Danh_sach_de_nghi_chinh_ly_huy_khoi_phuc_ddmmyyyy.xlsx). Nút Lập đề nghị mới chỉ ở tab Tất cả và Chờ xử lý.',
          'Khác Website: bảng 12 cột thay bằng thẻ có vạch màu; không phân trang, cuộn liên tục.'],
        ve: function (tt) {
          var tab = tt.clTab || 0, l = dsDn(tt), f = tt.clLoc || {}, n = demLoc(f);
          var ds = locDn(l.filter(function (d) { return !tab || TT_TAB[tab].indexOf(d.tt) >= 0; }), f).sort(giam);
          var chip = TEN_TAB.map(function (t, i) { var c = i ? demTT(l, TT_TAB[i]) : l.length; return t + (c ? ' ' + c : ''); });
          function nut(d) { return tab < 2 && d.tt === 'Bị từ chối đề nghị' ? 'Cập nhật đề nghị' : ''; }
          return khung({ nav: nav({ tieuDe: 'Quản lý đề nghị', lui: '', phai: ni(AND() ? 'fa-filter' : 'fa-sliders', n || '') + nutThem() }),
            dau: tim('Nhập mã đề nghị...') + chips(chip, tab).replace('class="chips"', 'class="chips" style="flex-wrap:wrap"'),
            body: (n ? '<div class="hint" style="margin:8px 2px">Đang lọc theo ' + n + ' tiêu chí. <span class="lk">Xóa bộ lọc</span></div>' : '<div style="height:8px"></div>') +
              (ds.length ? ds.map(function (d) { return theDn(d, nut(d)); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
            duoi: tab < 2 ? btn('Lập đề nghị mới', 'f', 'fa-plus') : '' });
        },
        bam: [['.nv-r .ni', null, function (el, i) {
            if (i === 0) boLoc(M.ds, false);
            else MB.hanhDong('', [['Kết xuất Excel', 'fa-file-excel', function () { MB.chiaSe('Danh_sach_de_nghi_chinh_ly_huy_khoi_phuc_22122026.xlsx'); }]]);
          }, 'Nút lọc; nút Thêm', 'Bảng trượt Bộ lọc tìm kiếm; Kết xuất Excel'],
          ['.hs-nut .btn', '?', function (el) { capNhatDn(el.closest('.card').dataset.ma); }, '«Cập nhật đề nghị»', M.l1 + ' Lập đề nghị (chế độ Cập nhật)'],
          ['.card.vien', '?', function (el) { moDn(el.dataset.ma); }, 'Thẻ đề nghị', M.ct + ' Chi tiết đề nghị'],
          ['.lk', '?Xóa bộ lọc', function () { delete MB.tt.clLoc; veLai(M.ds); }, '«Xóa bộ lọc»', 'Đưa bộ lọc về mặc định'],
          ['.btn', '?Lập đề nghị mới', batDauLap, '«Lập đề nghị mới»', M.l1 + ' Lập đề nghị']],
        sau: function (scr) {
          scr.querySelector('.dau .chips').addEventListener('mb-doi', function (e) {
            MB.tt.clTab = e.detail; var f = MB.tt.clLoc;
            if (f && f.tt && f.tt !== 'Tất cả' && e.detail && TT_TAB[e.detail].indexOf(f.tt) < 0) f.tt = 'Tất cả';
            veLai(M.ds);
          });
        } },

      /* ---------- II.12-03 Lập đề nghị: Phần 1 Đề nghị ---------- */
      { ma: M.l1, ten: 'Lập đề nghị: Thông tin đề nghị (phần 1/4)', uc: 'UC357, UC359, UC361', cha: M.ds,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH02 Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký: Khối I, ô Số đăng ký, nút Tra cứu, Khối IV Thông tin hồ sơ gốc hoặc Khối Thông tin giao dịch hủy, bảng chọn tài sản khi hủy một phần. Cả Chế độ Cập nhật đề nghị (hiện Khối Thông tin từ chối đề nghị).',
          'Loại đề nghị mặc định «Chỉnh lý thông tin sai sót». Nhãn, gợi ý của ô Số đăng ký đổi theo Loại đề nghị. Đổi Loại đề nghị thì xóa trắng Số đăng ký và kết quả tra cứu; riêng chuyển giữa Hủy (Toàn phần) và Hủy (Một phần) sau khi tra cứu hợp lệ thì giữ dữ liệu (sang Một phần: chưa tích tài sản nào).',
          'Tra cứu dừng ở lỗi đầu tiên, lỗi hiện dưới ô Số đăng ký: TH1 MSG-ERR-VAL-001; TH2 CLDK-001; TH3 CLDK-008, 009, 010 theo loại; TH4 CLDK-002; TH5 CLDK-004; TH6 CLDK-005; TH7 CLDK-007; TH8 CLDK-006 (không tính chính đề nghị đang cập nhật).',
          'Hủy (Một phần): chọn tài sản, bắt buộc ít nhất 01 (MSG-ERR-VAL-001); tài sản đã hủy trước đây bị khóa, gắn nhãn Đã hủy; tích toàn bộ tài sản còn hiệu lực thì tự chuyển sang Hủy (Toàn phần), ẩn ô chọn và hiện thẻ MSG-INF-CLDK-001.',
          'Tiếp tục: chưa tra cứu hoặc Số đăng ký đổi thì tra cứu trước; hợp lệ thì sang phần 2 (Hủy một phần phải chọn tài sản trước). Hủy bỏ: về danh sách, không lưu.',
          'Khác Website: một trang dài chia thành 4 phần đi tuần tự; toàn bộ hồ sơ gốc xem ở II.12-07, giao dịch hủy ở II.12-08.'],
        ve: function (tt) {
          var L = tt.clLap || lapMoi(tt), ok = L.kq && L.kq.ok && L.so === L.soTC, d = L.sua ? layDn(tt, L.sua) : null;
          var b = thanhBuoc(B_LAP, 0) + (d && d.tuChoi.length ? khoiTuChoi(d, true) : '') +
            muc('Thông tin chung đề nghị', 'fa-circle-info') +
            '<div class="grp">' + kvc('Mã đề nghị', L.ma) + kvc('Cán bộ lập đề nghị', L.lap) + kvDoc('Đơn vị công tác', DV) + kvc('Thời điểm lập', L.tg) + '</div><div style="height:12px"></div>' +
            truong('Loại đề nghị', LOAI[L.loai], { bb: 1, ds: LOAI }) +
            truong(nhanSo(L.loai), esc(L.so), { bb: 1, ph: phSo(L.loai), err: L.kq && L.kq.loi ? L.kq.loi : '' }) +
            btn('Tra cứu', 't', 'fa-magnifying-glass') + (ok ? ketQuaTC(L, L.loiChon) : '');
          return khung({ nav: nav({ tieuDe: tieuLap(L), lui: '' }), body: b, duoi: btn('Hủy bỏ', 't') + btn('Tiếp tục', 'f') });
        },
        bam: [BAM_KHOI,
          ['.btn', 'Tra cứu', traCuuLap, '«Tra cứu»', 'Kiểm tra Số đăng ký, hiện lỗi dưới ô hoặc hiện thông tin hồ sơ'],
          ['.row', '?Xem toàn bộ thông tin hồ sơ gốc', function () {
            var L = layLap(MB.tt); luu1(L);
            MB.tt.clXemHs = { so: L.soTC, loai: L.loai, huy: L.loai === 1 ? conHL(HS[L.soTC]) : L.chon.slice() }; delete MB.tt.clTimTS; MB.di(M.goc);
          }, '«Xem toàn bộ thông tin hồ sơ gốc»', M.goc + ' Thông tin hồ sơ gốc'],
          ['.row', '?Xem thông tin giao dịch hủy', function () { var L = layLap(MB.tt); luu1(L); moGd(L.soTC); }, '«Xem thông tin giao dịch hủy»', M.gd + ' Thông tin giao dịch hủy'],
          ['.btn', 'Hủy bỏ', huyLap, '«Hủy bỏ»', 'Về danh sách, không lưu'],
          ['.btn', 'Tiếp tục', tiep1, '«Tiếp tục»', 'Tra cứu nếu cần, kiểm tra, sang ' + M.l2]],
        sau: function (scr) {
          var b = scr.querySelector('.body');
          b.addEventListener('mb-doi', function (e) {
            var L = layLap(MB.tt), t = e.target;
            if (t.classList.contains('ip')) {
              var fn = t.closest('.fl').querySelector('.fl-n');
              if (!fn || fn.firstChild.textContent.trim() !== 'Loại đề nghị') return;
              var moi = LOAI.indexOf(e.detail); if (moi < 0 || moi === L.loai) return;
              luu1(L);
              if (L.kq && L.kq.ok && L.so === L.soTC && (L.loai === 1 || L.loai === 2) && (moi === 1 || moi === 2)) { L.loai = moi; L.chon = []; L.tb = ''; L.loiChon = false; }
              else { L.loai = moi; L.so = ''; L.soTC = null; L.kq = null; L.nd = {}; L.chon = []; L.tb = ''; L.loiChon = false; }
              veLai(M.l1); return;
            }
            if (t.classList.contains('cl-ck')) {
              var tat = [].filter.call(b.querySelectorAll('.cl-ck[data-k]'), function (c) { return c.dataset.k !== 'all'; });
              if (t.dataset.k === 'all') tat.forEach(function (c) { c.querySelector('i').className = e.detail ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; });
              var so = tat.filter(function (c) { return c.querySelector('i').classList.contains('fa-square-check'); }).length;
              if (tat.length && so === tat.length) {
                luu1(L); L.loai = 1; L.chon = []; L.loiChon = false;
                L.tb = 'Đã tích chọn toàn bộ tài sản. Hệ thống tự động chuyển Loại đề nghị sang Hủy đăng ký (Toàn phần).';
                veLai(M.l1); return;
              }
              var all = b.querySelector('.cl-ck[data-k="all"] i'); if (all) all.className = 'fa-regular fa-square';
              var dm = b.querySelector('.cl-dem'); if (dm) dm.textContent = demChon(so, tat.length);
              var er = b.querySelector('.cl-er-chon'); if (er && so) er.remove();
            }
          });
        } },

      /* ---------- II.12-04 Lập đề nghị: Phần 2 Nội dung đề xuất ---------- */
      { ma: M.l2, ten: 'Lập đề nghị: Căn cứ và nội dung đề xuất (phần 2/4)', uc: 'UC357, UC359, UC361', cha: M.l1,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH02 Khối II Căn cứ và nội dung đề xuất.',
          'Trường theo Loại đề nghị, đều bắt buộc: Chỉnh lý gồm Nội dung sai sót, Nội dung đề nghị chỉnh lý, Căn cứ &amp; Lý do sai sót; Hủy gồm Căn cứ &amp; Lý do đề nghị hủy; Khôi phục gồm Căn cứ &amp; Lý do đề nghị khôi phục việc đăng ký.',
          'Tiếp tục: thiếu trường bắt buộc báo MSG-ERR-VAL-001 dưới ô; đủ thì sang phần 3. Quay lại: về phần 1, giữ nội dung đã nhập.'],
        ve: function (tt) {
          var L = layLap(tt, true), n = L.nd || {}, b = thanhBuoc(B_LAP, 1) + dongNgu(L) + muc('Căn cứ và nội dung đề xuất', 'fa-file-pen');
          if (L.loai === 0) b += truong('Nội dung sai sót', esc(n.ss || ''), { bb: 1, cao: 1, ph: 'Nhập chi tiết thông tin bị sai sót trong phiên bản đã đăng ký...' }) +
            truong('Nội dung đề nghị chỉnh lý', esc(n.cl || ''), { bb: 1, cao: 1, ph: 'Nhập chi tiết nội dung đề xuất sửa đổi...' }) +
            truong('Căn cứ &amp; Lý do sai sót', esc(n.ld || ''), { bb: 1, cao: 1, ph: 'Nhập nguyên nhân dẫn đến sai sót...' });
          else if (L.loai === 3) b += truong('Căn cứ &amp; Lý do đề nghị khôi phục việc đăng ký', esc(n.ld || ''), { bb: 1, cao: 1, ph: 'Nhập căn cứ pháp lý và lý do đề nghị khôi phục hiệu lực việc đăng ký...' });
          else b += '<div class="fl"><div class="fl-n">Hình thức hủy</div>' + nhanTag(hinhHuy(L.loai === 1), 'info') + '</div>' +
            truong('Căn cứ &amp; Lý do đề nghị hủy', esc(n.ld || ''), { bb: 1, cao: 1, ph: 'Nhập căn cứ pháp lý và lý do hủy hồ sơ...' });
          return khung({ nav: nav({ tieuDe: tieuLap(L), lui: '' }), body: b, duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
        },
        bam: [['.btn', 'Quay lại', function () { luu2(layLap(MB.tt, true)); veLui(M.l1); }, '«Quay lại»', M.l1 + ' Phần 1'],
          ['.btn', 'Tiếp tục', function () { var L = layLap(MB.tt, true); luu2(L); if (!MB.kiem()) return; diToi(M.l3); }, '«Tiếp tục»', 'Kiểm tra bắt buộc, sang ' + M.l3]] },

      /* ---------- II.12-05 Lập đề nghị: Phần 3 Tài liệu đính kèm ---------- */
      { ma: M.l3, ten: 'Lập đề nghị: Tài liệu đính kèm (phần 3/4)', uc: 'UC357, UC359, UC361', cha: M.l2,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH02 Khối III Tài liệu đính kèm: bắt buộc ít nhất 01 tài liệu; định dạng .pdf, .doc, .docx, .png, .jpg; dung lượng tối đa 20MB (MSG-ERR-CLDK-003, MSG-ERR-FILE-004).',
          'Chọn tệp hoặc Chụp ảnh để thêm; bấm dòng để xem; thùng rác để xóa (có hộp xác nhận).',
          'Tiếp tục: chưa có tài liệu báo MSG-ERR-VAL-001; có thì sang Xem lại. Quay lại: về phần 2, giữ tài liệu đã chọn.',
          'Khác Website: không có ô «Tên tài liệu, văn bản»; tên tài liệu lấy theo tên tệp (Cần BA xác nhận).'],
        ve: function (tt) {
          var L = layLap(tt, true);
          return khung({ nav: nav({ tieuDe: tieuLap(L), lui: '' }),
            body: thanhBuoc(B_LAP, 2) + dongNgu(L) + khoiTep(L.tep || [], 'Tài liệu đính kèm', { bb: 1 }),
            duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
        },
        bam: [['.btn', 'Quay lại', function () { luu3(layLap(MB.tt, true)); veLui(M.l2); }, '«Quay lại»', M.l2 + ' Phần 2'],
          ['.btn', 'Tiếp tục', function () { var L = layLap(MB.tt, true); luu3(L); if (!MB.kiem()) return; L.loiGui = ''; diToi(M.l4); }, '«Tiếp tục»', 'Kiểm tra bắt buộc, sang ' + M.l4]] },

      /* ---------- II.12-06 Lập đề nghị: Phần 4 Xem lại ---------- */
      { ma: M.l4, ten: 'Lập đề nghị: Xem lại và gửi (phần 4/4)', uc: 'UC357, UC359, UC361', cha: M.l3,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH02 chức năng Gửi đề nghị (TH1 đến TH4).',
          'Xem lại toàn bộ nội dung 3 phần; nút Sửa ở tiêu đề mỗi phần mở đúng phần đó, «Tiếp tục» đi tiếp theo thứ tự rồi về lại màn này.',
          'Gửi đề nghị: TH2 kiểm lại điều kiện TH3 đến TH8 của Tra cứu, vi phạm thì hiện thẻ lỗi đầu màn; TH3 thành công chuyển «Chờ duyệt đề nghị», về danh sách, báo MSG-SUC-CLDK-001; TH4 Chế độ Cập nhật giữ Mã đề nghị, ghi Thời điểm gửi lại.',
          'Khác Website: màn Xem lại là phần cuối của form tuần tự trên mobile (hướng dẫn mục 5a).'],
        ve: function (tt) {
          var L = layLap(tt, true), b = thanhBuoc(B_LAP, 3) + (L.loiGui ? loiThe(esc(L.loiGui)) : '');
          b += mucSua('Thông tin đề nghị', 'fa-circle-info', M.l1) + '<div class="grp">' + kvc('Mã đề nghị', L.ma) + kvc('Cán bộ lập đề nghị', L.lap) + kvc('Thời điểm lập', L.tg) +
            kvc('Loại đề nghị', LOAI[L.loai]) + kvc(nhanSo(L.loai), esc(L.so)) + '</div><div style="height:10px"></div>';
          if (L.loai === 3) b += tomGd(L.so);
          else {
            var h = HS[L.so];
            b += tomHs(h, L.so);
            if (L.loai) {
              var huy = L.loai === 1 ? conHL(h) : L.chon;
              b += '<div class="card" style="padding:10px 14px"><div class="hs-p">Tài sản đề nghị hủy (' + huy.length + ')</div>' + dsTS(h).filter(function (t) { return huy.indexOf(t.k) >= 0; }).map(function (t) {
                return '<div style="margin-top:6px"><div style="font-weight:600">' + esc(t.chu) + '</div><div class="hs-p">' + esc(t.phu) + '</div></div>';
              }).join('') + '</div>';
            }
          }
          b += mucSua('Căn cứ và nội dung đề xuất', 'fa-file-pen', M.l2) + ndTheoLoai(L.loai, L.nd);
          b += mucSua('Tài liệu đính kèm', 'fa-paperclip', M.l3) + khoiTep(L.tep || [], 'Tài liệu đính kèm', { chiXem: true, anNhan: true });
          return khung({ nav: nav({ tieuDe: tieuLap(L), lui: '' }), body: b, duoi: btn('Quay lại', 't') + btn('Gửi đề nghị', 'f') });
        },
        bam: [BAM_SUA, BAM_TEP,
          ['.btn', 'Quay lại', function () { veLui(M.l3); }, '«Quay lại»', M.l3 + ' Phần 3'],
          ['.btn', 'Gửi đề nghị', guiLap, '«Gửi đề nghị»', 'Kiểm tra lại, lưu đề nghị «Chờ duyệt đề nghị», về ' + M.ds]] },

      /* ---------- II.12-07 Thông tin hồ sơ gốc ---------- */
      { ma: M.goc, ten: 'Thông tin hồ sơ gốc', uc: 'UC357, UC359', cha: M.l1,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH02 khối IV Thông tin hồ sơ gốc; MH03 khối IV (với Hủy chỉ hiện tài sản đề nghị hủy).',
          'Chỉ đọc: 1 Thông tin chung hồ sơ gốc (với Hủy có thêm Số đăng ký lần đầu, Thời điểm đăng ký lần đầu), 2 Bên thế chấp, 3 Bên nhận thế chấp, 4 Tài sản bảo đảm theo loại tài sản. Tiêu đề bên đổi theo Loại biện pháp.',
          'Tài sản đã hủy ở giao dịch hủy một phần trước đây gắn nhãn Đã hủy; tài sản đề nghị hủy gắn nhãn Đề nghị hủy.',
          'Tìm nhanh trong bảng trượt, mỗi tiêu chí một ô: Số khung (Tên phương tiện theo danh mục Tên phương tiện, Số khung, Số máy, Biển số); Phương tiện (Tên phương tiện, Tên chủ phương tiện, Số đăng ký). Bấm Tìm kiếm mới lọc; Xóa lọc hiện lại toàn bộ.',
          'Khác Website: các bảng tài sản thay bằng thẻ, mỗi dòng một thẻ.'],
        ve: function (tt) {
          var x = tt.clXemHs || { so: '2300123456-TĐ1', loai: 0, huy: [] }, h = HS[x.so], laHuy = x.loai === 1 || x.loai === 2;
          var b = tomHs(h, x.so) + muc('1. Thông tin chung hồ sơ gốc', 'fa-circle-info') + '<div class="grp">' + chungKv(h, x.so, laHuy).join('') + '</div>' +
            muc('2. ' + TD_BEN[0], 'fa-user-tie') + veBen(h.bbd, true) + muc('3. ' + TD_BEN[1], 'fa-building-columns') + veBen(h.bnbd, false) +
            muc('4. Tài sản bảo đảm', 'fa-box') + (x.chi ? '<div class="hint" style="margin:-4px 0 8px">Chỉ hiển thị tài sản đề nghị hủy.</div>' : '') +
            veTSDoc(h, { huy: laHuy ? x.huy : [], chi: x.chi, tim: true, loc: tt.clTimTS });
          return khung({ nav: nav({ tieuDe: 'Thông tin hồ sơ gốc', lui: '' }), body: b });
        },
        bam: [['.cl-tim', '?', function (el) {
            var n = el.dataset.n, cu = (MB.tt.clTimTS || {})[n] || {}, tc = n === 'sk' ? ['Tên phương tiện', 'Số khung', 'Số máy', 'Biển số'] : ['Tên phương tiện', 'Tên chủ phương tiện', 'Số đăng ký'];
            MB.bang({ tieuDe: n === 'sk' ? 'Tìm nhanh số khung' : 'Tìm nhanh phương tiện',
              noiDung: tc.map(function (c, j) { return n === 'sk' && j === 0 ? truong(c, cu[c] || 'Tất cả', { ds: ['Tất cả'].concat(DM41) }) : truong(c, esc(cu[c] || ''), { ph: 'Nhập ' + c.charAt(0).toLowerCase() + c.slice(1) + '...' }); }).join(''),
              duoi: btn('Xóa lọc', 't') + btn('Tìm kiếm', 'f'),
              bam: [['.sh-f .btn', 'Xóa lọc', function () { if (MB.tt.clTimTS) delete MB.tt.clTimTS[n]; MB.dong(); veLai(M.goc); }],
                ['.sh-f .btn', 'Tìm kiếm', function (b2) {
                  var g = b2.closest('.lop'), f = {}, cof = false;
                  tc.forEach(function (c) { var v = doc(g, c); if (v && v !== 'Tất cả') { f[c] = v; cof = true; } });
                  MB.tt.clTimTS = MB.tt.clTimTS || {};
                  if (cof) MB.tt.clTimTS[n] = f; else delete MB.tt.clTimTS[n];
                  MB.dong(); veLai(M.goc);
                }]] });
          }, '«Tìm nhanh»', 'Bảng trượt tìm nhanh trong bảng tài sản'],
          ['.cl-boloc', '?', function (el) { delete MB.tt.clTimTS[el.dataset.n]; veLai(M.goc); }, '«Xóa lọc»', 'Hiện lại toàn bộ dòng'],
          ['.cl-xem', '?', function (el) { MB.xemTep(el.dataset.tep, { tieuDe: 'XÁC NHẬN ĐĂNG KÝ CHỨNG KHOÁN' }); }, '«Xem file»', 'Xem tệp xác nhận đăng ký chứng khoán']] },

      /* ---------- II.12-08 Thông tin giao dịch hủy ---------- */
      { ma: M.gd, ten: 'Thông tin giao dịch hủy đã thực hiện trước đây', uc: 'UC361', cha: M.l1,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH02 Khối Thông tin giao dịch hủy đã thực hiện trước đây (chỉ khi Loại đề nghị là Khôi phục hủy đăng ký).',
          'Tiêu đề 2 dòng: «Hủy đăng ký - Trạng thái: [Trạng thái]» và «Số đăng ký: [Số đăng ký hủy] | Thời điểm đăng ký: [Thời điểm thực hiện hủy]».',
          'Các khối chỉ đọc: 1 Thông tin hồ sơ (kèm Văn bản xác nhận hủy), 2 Thông tin hủy đăng ký (Mã đề nghị hủy, Hình thức hủy, Người thực hiện hủy, Người ký duyệt, Lý do đã hủy trước đây, Tệp tin đính kèm của đề nghị hủy), 3 Thông tin chung và Nghĩa vụ được bảo đảm, 4 Bên thế chấp, 5 Bên nhận thế chấp, 6 Tài sản bảo đảm tại thời điểm hủy (tài sản đã hủy gắn nhãn Đã hủy).',
          'Khác Website: bảng thay bằng thẻ; Xem file và Tải xuống gộp vào màn xem tệp (nút chia sẻ có Lưu về máy).'],
        ve: function (tt) {
          var so = tt.clXemGd || 'H26000456', g = GDH[so], h = HS[g.soDau], huy = g.tp ? dsTS(h).map(function (t) { return t.k; }) : (h.daHuy || []);
          var b = '<div class="card"><div style="font-weight:600">Hủy đăng ký - Trạng thái: Hoàn thành</div><div class="hs-p">Số đăng ký: ' + so + ' | Thời điểm đăng ký: ' + g.tgHuy + '</div></div>' +
            muc('1. Thông tin hồ sơ', 'fa-folder') + '<div class="grp">' + kvc('Loại đăng ký', 'Hủy đăng ký') + kvc('Số đăng ký hủy', so) + kvc('Thời điểm thực hiện hủy', g.tgHuy) +
            kvc('Trạng thái hồ sơ', tag('Hoàn thành')) + kvc('Số đăng ký lần đầu', g.soDau) + kvc('Thời điểm đăng ký lần đầu', h.tgDau) + '</div>' +
            nhom('Văn bản xác nhận hủy', [dongTep([g.vb, '298 KB'], false)]) +
            muc('2. Thông tin hủy đăng ký', 'fa-ban') + '<div class="grp">' + kvc('Mã đề nghị hủy', g.maDn) + kvc('Hình thức hủy', nhanTag(hinhHuy(g.tp), 'info')) + kvc('Người thực hiện hủy', g.th) + kvc('Người ký duyệt', g.ky) + '</div>' +
            '<div style="height:10px"></div>' + khChu('Lý do đã hủy trước đây', g.ld) + khoiTep(g.tep, 'Tệp tin đính kèm của đề nghị hủy', { chiXem: true }) +
            muc('3. Thông tin chung &amp; Nghĩa vụ được bảo đảm', 'fa-file-contract') + '<div class="grp">' + chungHd(h).join('') + '</div>' +
            muc('4. ' + TD_BEN[0], 'fa-user-tie') + veBen(h.bbd, true) + muc('5. ' + TD_BEN[1], 'fa-building-columns') + veBen(h.bnbd, false) +
            muc('6. Tài sản bảo đảm', 'fa-box') + veTSDoc(h, { daHuy: huy });
          return khung({ nav: nav({ tieuDe: 'Giao dịch hủy', lui: '' }), body: b });
        },
        bam: [BAM_TEP, ['.cl-xem', '?', function (el) { MB.xemTep(el.dataset.tep, { tieuDe: 'XÁC NHẬN ĐĂNG KÝ CHỨNG KHOÁN' }); }, '«Xem file»', 'Xem tệp xác nhận đăng ký chứng khoán']] },

      /* ---------- II.12-09 Chi tiết đề nghị ---------- */
      { ma: M.ct, ten: 'Chi tiết đề nghị', uc: 'UC357, UC359, UC361', cha: M.ds,
        ghi: ['Căn cứ: SRS Quản lý CLDK MH03 Màn hình Xem chi tiết đề nghị.',
          'Mở đầu bằng thẻ trạng thái. Khối Thông tin từ chối đề nghị (viền đỏ, mở sẵn khi đang Bị từ chối đề nghị, mỗi lần từ chối: Người từ chối, Thời điểm từ chối, Lý do từ chối chữ đỏ, Thời điểm gửi lại). Khối Lý do bị trả lại. Khối Thông tin phê duyệt và phân công.',
          'Các khối: Thông tin chung; Căn cứ và nội dung đề xuất theo loại (Hủy có Hình thức hủy); Tài liệu đính kèm (bấm dòng xem tệp, nút chia sẻ để tải); Thông tin giao dịch hủy (Khôi phục) hoặc Thông tin hồ sơ gốc, mặc định thu gọn.',
          'Nút theo trạng thái: Cập nhật lại đề nghị (Bị từ chối đề nghị); trạng thái khác chỉ xem. Với Chờ thực hiện, Bị trả lại, Chờ ký số, đầu màn có dòng ghi việc thực hiện, trình ký và ký số văn bản làm trên Website Quản trị.',
          'Khác Website: nút Đóng thay bằng nút quay lại trên thanh tiêu đề; có thêm dòng mở Lịch sử xử lý đề nghị (II.12-10).'],
        ve: function (tt) {
          var d = dnHien(tt, 'ĐN-2026/00128'), nut = d.tt === 'Bị từ chối đề nghị' ? 'Cập nhật lại đề nghị' : '';
          var web = ['Chờ thực hiện', 'Bị trả lại', 'Chờ ký số'].indexOf(d.tt) >= 0 ? tinThe('Việc thực hiện đề nghị, trình ký và ký số văn bản được thực hiện trên Website Quản trị.', 'fa-desktop') : '';
          return khung({ nav: nav({ tieuDe: 'Chi tiết đề nghị', lui: '' }), body: web + veCT(d), duoi: nut ? btn(nut, 'f') : '' });
        },
        bam: bamCT('ĐN-2026/00128').concat([['.btn', '?Cập nhật lại đề nghị', function () { capNhatDn(dnHien(MB.tt, 'ĐN-2026/00128').ma); }, '«Cập nhật lại đề nghị»', M.l1 + ' Lập đề nghị (chế độ Cập nhật)']]) },

      /* ---------- II.12-10 Lịch sử xử lý đề nghị ---------- */
      { ma: M.ls, ten: 'Lịch sử xử lý đề nghị', uc: 'UC357, UC358, UC359, UC360, UC361, UC362', cha: M.ct, them: true,
        ghi: ['Màn bổ sung cho mobile. Căn cứ: SRS Quản lý CLDK ghi «ghi lịch sử xử lý và Audit log» ở các bước Gửi đề nghị, Duyệt, Từ chối, Trình ký, Ký duyệt; SRS Ký duyệt hồ sơ mô tả Lịch sử trình ký.',
          'Dòng thời gian giảm dần theo thời điểm: hành động, người thực hiện, chức vụ, đơn vị, thời điểm và nội dung (lý do, ý kiến, nội dung trình) nếu có.',
          'Cần BA xác nhận: SRS chưa có màn hiển thị lịch sử xử lý của đề nghị.'],
        ve: function (tt) {
          var d = dnHien(tt, 'ĐN-2026/00125'), ls = d.ls.slice().sort(function (a, b) { return soTG(b[0]) - soTG(a[0]); });
          return khung({ nav: nav({ tieuDe: 'Lịch sử xử lý', lui: '' }),
            body: theTT({ tt: d.tt, ma: d.ma, phu: LOAI[d.loai] + ' · Số đăng ký ' + d.so, ic: icTT(d.tt) }) + muc('Các bước đã xử lý', 'fa-clock-rotate-left') + '<div class="card" style="padding:6px 0">' + dongTG(ls) + '</div>' });
        } },

      /* ---------- II.12-11 Danh sách đề nghị chờ duyệt ---------- */
      { ma: M.dsLd, ten: 'Danh sách đề nghị chờ duyệt', uc: 'UC358, UC360, UC362', cha: M.vao,
        ghi: ['Căn cứ: SRS Ký duyệt CLDK MH01 Màn hình Danh sách đề nghị chờ ký duyệt (phần đề nghị «Chờ duyệt đề nghị»).',
          'Hiển thị đề nghị «Chờ duyệt đề nghị» thuộc đơn vị, sắp xếp Thời điểm gửi tăng dần. Ứng dụng không có hồ sơ «Chờ ký số» vì Lãnh đạo ký số văn bản trên Website Quản trị.',
          'Bộ lọc trong bảng trượt: Mã đề nghị, Số đăng ký, Loại đề nghị, Loại đăng ký, Tên bên bảo đảm, Tên bên nhận bảo đảm, Cán bộ lập đề nghị và Cán bộ xử lý (danh sách chọn), Từ ngày, Đến ngày; TH1 MSG-ERR-VAL-007; TH2 MSG-INF-SYS-001.',
          'Nút trên thẻ: Từ chối đề nghị, Duyệt đề nghị. Đề nghị đã đổi trạng thái: hộp báo MSG-ERR-DK-005, không mở màn. Bấm thẻ mở Chi tiết đề nghị chờ duyệt (II.12-12).',
          'Khác Website: tab trong màn Ký duyệt hồ sơ chung của Website thành màn riêng; bảng thay bằng thẻ.'],
        ve: function (tt) {
          var f = tt.clLocLd || {}, n = demLoc(f), ds = locDn(dsLd(tt), f).sort(tang);
          return khung({ nav: nav({ tieuDe: 'Duyệt đề nghị', lui: '', phai: ni(AND() ? 'fa-filter' : 'fa-sliders', n || '') }),
            dau: tim('Nhập mã đề nghị...'),
            body: (n ? '<div class="hint" style="margin:8px 2px">Đang lọc theo ' + n + ' tiêu chí. <span class="lk">Xóa bộ lọc</span></div>' : '<div style="height:8px"></div>') +
              (ds.length ? ds.map(function (d) { return theDn(d, [['Từ chối đề nghị', 'r'], ['Duyệt đề nghị', 'f']]); }).join('')
                : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')) });
        },
        bam: [['.nv-r .ni', null, function () { boLoc(M.dsLd, true); }, 'Nút lọc', 'Bảng trượt Bộ lọc tìm kiếm'],
          ['.hs-nut .btn', '?', function (el) { hanhDongLd(el.closest('.card').dataset.ma, el.textContent.trim()); }, '«Từ chối đề nghị», «Duyệt đề nghị»', M.tuChoi + ', ' + M.duyet],
          ['.card.vien', '?', function (el) { MB.tt.clMa = el.dataset.ma; MB.di(M.ctLd); }, 'Thẻ đề nghị', M.ctLd + ' Chi tiết đề nghị chờ duyệt'],
          ['.lk', '?Xóa bộ lọc', function () { delete MB.tt.clLocLd; veLai(M.dsLd); }, '«Xóa bộ lọc»', 'Đưa bộ lọc về mặc định']] },

      /* ---------- II.12-12 Chi tiết đề nghị chờ duyệt ---------- */
      { ma: M.ctLd, ten: 'Chi tiết đề nghị chờ duyệt', uc: 'UC358, UC360, UC362', cha: M.dsLd,
        ghi: ['Căn cứ: SRS Ký duyệt CLDK MH02 Màn hình Xem chi tiết đề nghị chờ duyệt (khối I đến IV của MH03 Quản lý CLDK, chỉ đọc).',
          'Nút Từ chối đề nghị mở II.12-14; Duyệt đề nghị mở II.12-13. TH1 đề nghị không còn «Chờ duyệt đề nghị»: hộp báo MSG-ERR-DK-005, không mở màn.',
          'Khác Website: nút Đóng thay bằng nút quay lại.'],
        ve: function (tt) { var d = dnHien(tt, 'ĐN-2026/00133'); return khung({ nav: nav({ tieuDe: 'Đề nghị chờ duyệt', lui: '' }), body: veCT(d), duoi: btn('Từ chối đề nghị', 'r') + btn('Duyệt đề nghị', 'f') }); },
        bam: bamCT('ĐN-2026/00133').concat([['.btn', 'Từ chối đề nghị', function () { hanhDongLd(dnHien(MB.tt, 'ĐN-2026/00133').ma, 'Từ chối đề nghị'); }, '«Từ chối đề nghị»', M.tuChoi + ' Từ chối đề nghị'],
          ['.btn', 'Duyệt đề nghị', function () { hanhDongLd(dnHien(MB.tt, 'ĐN-2026/00133').ma, 'Duyệt đề nghị'); }, '«Duyệt đề nghị»', M.duyet + ' Duyệt đề nghị']]) },

      /* ---------- II.12-13 Duyệt đề nghị và phân công ---------- */
      { ma: M.duyet, ten: 'Duyệt đề nghị và phân công người thực hiện', uc: 'UC358, UC360, UC362', cha: M.ctLd,
        ghi: ['Căn cứ: SRS Ký duyệt CLDK MH04 Popup Duyệt đề nghị và Phân công người thực hiện (tiêu đề «Phê duyệt đề nghị: [Mã đề nghị]»).',
          'Trường: Mã đề nghị, Loại đề nghị, Cán bộ lập đề nghị (chỉ đọc); Người thực hiện (bắt buộc, danh sách người dùng nghiệp vụ cùng đơn vị, mặc định Cán bộ lập đề nghị); Hạn hoàn thành (mặc định ngày hiện tại cộng 3 ngày: 25/12/2026); Ý kiến chỉ đạo.',
          'Xác nhận duyệt: TH1 thiếu Người thực hiện báo MSG-ERR-VAL-001; TH2 hồ sơ không còn đủ điều kiện báo MSG-ERR-CLDK-011 (thẻ lỗi trong màn); TH3 đề nghị đã đổi trạng thái báo MSG-ERR-DK-005; hợp lệ chuyển «Chờ thực hiện», về danh sách chờ duyệt, báo MSG-SUC-CLDK-002. Hủy bỏ: quay lại.',
          'Khác Website: popup thành màn riêng; ô chọn có tìm kiếm dùng danh sách chọn chung.'],
        ve: function (tt) {
          var d = dnHien(tt, 'ĐN-2026/00133');
          return khung({ nav: nav({ tieuDe: 'Phê duyệt đề nghị', lui: '' }),
            body: muc('Phê duyệt đề nghị: ' + d.ma, 'fa-user-check') + '<div class="grp">' + kvc('Mã đề nghị', d.ma) + kvc('Loại đề nghị', LOAI[d.loai]) + kvc('Cán bộ lập đề nghị', d.lap) + '</div><div style="height:12px"></div>' +
              (tt.clLoiLd ? loiThe(tt.clLoiLd) : '') +
              truong('Người thực hiện', d.lap, { bb: 1, ds: CAN_BO }) + truong('Hạn hoàn thành', '25/12/2026', { ngay: 1 }) +
              truong('Ý kiến chỉ đạo', '', { cao: 1, ph: 'Nhập ý kiến chỉ đạo...' }),
            duoi: btn('Hủy bỏ', 't') + btn('Xác nhận duyệt', 'f') });
        },
        bam: [['.btn', 'Hủy bỏ', function () { delete MB.tt.clLoiLd; MB.lui(); }, '«Hủy bỏ»', 'Quay lại, giữ trạng thái'],
          ['.btn', 'Xác nhận duyệt', function () {
            var tt = MB.tt, d = dnHien(tt, 'ĐN-2026/00133'), b = MB.$('.body');
            if (!MB.kiem()) return;
            if (d.tt !== 'Chờ duyệt đề nghị') { tt.clLoiLd = DK005; veLai(M.duyet); return; }
            var ly = lyDoKhongDuDK(tt, d);
            if (ly) { tt.clLoiLd = 'Hồ sơ ' + d.so + ' không còn đủ điều kiện thực hiện đề nghị ' + d.ma + ' do ' + ly + '.'; veLai(M.duyet); return; }
            var th = doc(b, 'Người thực hiện'), yk = doc(b, 'Ý kiến chỉ đạo');
            d.pd = { ai: LDDN, luc: GIO, th: th, han: doc(b, 'Hạn hoàn thành'), yk: yk }; d.tt = 'Chờ thực hiện';
            d.ls.push([GIO, LDDN, 'Phê duyệt đề nghị, phân công ' + th + ' thực hiện', yk]);
            delete tt.clLoiLd; veDsLd(); MB.bao('Đã phê duyệt đề nghị và chuyển giao cho ' + th + ' thực hiện.');
          }, '«Xác nhận duyệt»', 'Chuyển «Chờ thực hiện», về ' + M.dsLd]] },

      /* ---------- II.12-14 Từ chối đề nghị ---------- */
      { ma: M.tuChoi, ten: 'Từ chối phê duyệt đề nghị', uc: 'UC358, UC360, UC362', cha: M.ctLd,
        ghi: ['Căn cứ: SRS Ký duyệt CLDK MH05 Popup Từ chối đề nghị (tiêu đề «Từ chối phê duyệt đề nghị: [Mã đề nghị]»).',
          'Trường: Mã đề nghị, Cán bộ lập đề nghị (chỉ đọc); Lý do từ chối (bắt buộc, tự bỏ dấu cách thừa).',
          'Xác nhận từ chối: TH1 thiếu lý do báo MSG-ERR-VAL-001; TH2 đề nghị đã đổi trạng thái báo MSG-ERR-DK-005; hợp lệ lưu lịch sử từ chối, chuyển «Bị từ chối đề nghị», về danh sách, báo MSG-SUC-CLDK-003.'],
        ve: function (tt) {
          var d = dnHien(tt, 'ĐN-2026/00133');
          return khung({ nav: nav({ tieuDe: 'Từ chối đề nghị', lui: '' }),
            body: muc('Từ chối phê duyệt đề nghị: ' + d.ma, 'fa-circle-xmark') + '<div class="grp">' + kvc('Mã đề nghị', d.ma) + kvc('Cán bộ lập đề nghị', d.lap) + '</div><div style="height:12px"></div>' +
              (tt.clLoiLd ? loiThe(tt.clLoiLd) : '') + truong('Lý do từ chối', '', { bb: 1, cao: 1, ph: 'Nhập chi tiết lý do từ chối đề nghị...' }),
            duoi: btn('Hủy bỏ', 't') + btn('Xác nhận từ chối', 'r') });
        },
        bam: [['.btn', 'Hủy bỏ', function () { delete MB.tt.clLoiLd; MB.lui(); }, '«Hủy bỏ»', 'Quay lại, giữ trạng thái'],
          ['.btn', 'Xác nhận từ chối', function () {
            var tt = MB.tt, d = dnHien(tt, 'ĐN-2026/00133');
            if (!MB.kiem()) return;
            if (d.tt !== 'Chờ duyệt đề nghị') { tt.clLoiLd = DK005; veLai(M.tuChoi); return; }
            var ly = doc(MB.$('.body'), 'Lý do từ chối');
            d.tuChoi = d.tuChoi || []; d.tuChoi.push({ ai: LDDN, luc: GIO, ld: ly, guiLai: '' }); d.tt = 'Bị từ chối đề nghị';
            d.ls.push([GIO, LDDN, 'Từ chối đề nghị', ly]);
            delete tt.clLoiLd; veDsLd(); MB.bao('Đã từ chối phê duyệt đề nghị ' + d.ma + '.');
          }, '«Xác nhận từ chối»', 'Chuyển «Bị từ chối đề nghị», về ' + M.dsLd]] },

    ]
  });
})();
