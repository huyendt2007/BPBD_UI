/* Phần II.14 Quản lý kiểm tra và theo dõi thi hành pháp luật - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý kiểm tra và theo dõi thi hành pháp luật (SRS_Quan_ly_kiem_tra_theo_doi_thi_hanh_PL.md, MH01 đến MH08, Quy tắc chung 1 đến 13);
   trang Website quan_ly_kiem_tra_theo_doi.html. Mã UC theo danh sách UC v4: UC369 đến UC374.
   Ba đối tượng lồng nhau: Kế hoạch, Đợt thực hiện (mỗi đơn vị một đợt), Kết quả (mỗi đợt tối đa 01 kết quả, lưu trong khóa kq của đợt).
   Trạng thái dùng trong MB.tt: kh14 (danh sách sau khi thêm, sửa, xóa), iKh14 (kế hoạch đang xem), iDot14 (đợt đang xem), sua14 (đang sửa),
   nhap14 (giá trị đã nhập ở 04 bước của form kế hoạch, theo nhãn trường), doan14 (thành viên đoàn đang soạn), loc14 (bộ lọc tra cứu), loai14 (lọc nhanh loại hoạt động), lockq14 (lọc kết quả). */
(function () {
  var NAY = '22/12/2026', NAM = '2026', TOI = 'Trần Thu Hà';
  var LOAI_HD = ['Kiểm tra chuyên ngành', 'Theo dõi thi hành PL'];
  var TT_KH = ['Dự thảo', 'Đã ban hành', 'Đang thực hiện', 'Hoàn thành', 'Hủy'];
  var MAU_KH = { 'Dự thảo': 'neu', 'Đã ban hành': 'ok', 'Đang thực hiện': 'info', 'Hoàn thành': 'ok', 'Hủy': 'err' };
  var TT_DOT = ['Chưa thực hiện', 'Đang thực hiện', 'Hoàn thành', 'Hoãn', 'Hủy'];
  var MAU_DOT = { 'Chưa thực hiện': 'neu', 'Đang thực hiện': 'info', 'Hoàn thành': 'ok', 'Hoãn': 'warn', 'Hủy': 'err' };
  var DG = { 'Kiểm tra chuyên ngành': ['Tốt', 'Khá', 'Trung bình', 'Yếu', 'Vi phạm nghiêm trọng'], 'Theo dõi thi hành PL': ['Nghiêm túc', 'Cơ bản đáp ứng', 'Chưa đáp ứng'] };
  var MAU_DG = { 'Tốt': 'ok', 'Khá': 'info', 'Trung bình': 'warn', 'Yếu': 'warn', 'Vi phạm nghiêm trọng': 'err', 'Nghiêm túc': 'ok', 'Cơ bản đáp ứng': 'info', 'Chưa đáp ứng': 'warn' };
  var NHOM_DG = { 'Tốt / Nghiêm túc': ['Tốt', 'Nghiêm túc'], 'Khá / Cơ bản đáp ứng': ['Khá', 'Cơ bản đáp ứng'], 'Chưa đáp ứng / Yếu / Vi phạm': ['Trung bình', 'Yếu', 'Chưa đáp ứng', 'Vi phạm nghiêm trọng'] };
  var HT_XL = { 'Kiểm tra chuyên ngành': ['Nhắc nhở', 'Cảnh báo', 'Xử phạt HC', 'Kiến nghị thu hồi', 'Chuyển cơ quan có thẩm quyền'], 'Theo dõi thi hành PL': ['Kiến nghị chấn chỉnh', 'Kiến nghị sửa đổi VB', 'Không có kiến nghị'] };
  var TT_XL = ['Chưa xử lý', 'Đang xử lý', 'Đã khắc phục', 'Không khắc phục', 'Quá hạn'];
  var MAU_XL = { 'Chưa xử lý': 'neu', 'Đang xử lý': 'info', 'Đã khắc phục': 'ok', 'Không khắc phục': 'warn', 'Quá hạn': 'err' };
  var LOC_XL = ['Chưa xử lý', 'Đang xử lý', 'Đã khắc phục', 'Quá hạn'];
  var DOI_TUONG = ['Văn phòng Đăng ký đất đai', 'Tổ chức tín dụng', 'Tổ chức hành nghề công chứng', 'Cục Đăng ký GDBĐ khu vực', 'Khác'];
  var LOC_DT = ['VPĐK đất đai', 'Tổ chức tín dụng', 'Tổ chức hành nghề công chứng', 'Cục ĐKGDBĐ khu vực'];
  var LOAI_DV = ['VPĐK đất đai', 'Tổ chức tín dụng', 'Tổ chức hành nghề công chứng', 'Khác'];
  var CHU_TRI = ['Phòng Đăng ký biện pháp bảo đảm', 'Phòng Bồi thường nhà nước', 'Văn phòng Cục'];
  var LANH_DAO = ['Nguyễn Văn An - Cục trưởng', 'Lê Thị Hồng - Phó Cục trưởng', 'Đỗ Mạnh Cường - Phó Cục trưởng'];
  var VAI_TRO = ['Trưởng đoàn', 'Phó đoàn', 'Thành viên', 'Thư ký'];
  var TINH = ['Hà Nội', 'Huế', 'Lai Châu', 'Điện Biên', 'Sơn La', 'Lạng Sơn', 'Quảng Ninh', 'Thanh Hóa', 'Nghệ An', 'Hà Tĩnh', 'Cao Bằng', 'Tuyên Quang', 'Lào Cai', 'Thái Nguyên', 'Phú Thọ', 'Bắc Ninh', 'Hưng Yên',
    'Hải Phòng', 'Ninh Bình', 'Quảng Trị', 'Đà Nẵng', 'Quảng Ngãi', 'Gia Lai', 'Khánh Hòa', 'Lâm Đồng', 'Đắk Lắk', 'TP. Hồ Chí Minh', 'Đồng Nai', 'Tây Ninh', 'Cần Thơ', 'Vĩnh Long', 'Đồng Tháp', 'Cà Mau', 'An Giang'];
  var BUOC = ['Định danh kế hoạch', 'Phạm vi & Nội dung', 'Thành phần đoàn', 'Đính kèm tài liệu'];
  var TEP_KH = [['kh', 'Văn bản kế hoạch chính thức', '.pdf'], ['qd', 'Quyết định thành lập đoàn kiểm tra', '.pdf'], ['dc', 'Đề cương', '.pdf, .doc, .docx'], ['khac', 'Tài liệu khác', '.pdf, .doc, .docx']];

  /* ---------- Dữ liệu mẫu ---------- */
  function ls(cu, moi, tg) { return { ng: TOI, tg: tg, cu: cu, moi: moi }; }
  var KH = [
    { ma: 'KH-KT-2026-005', loai: 'Kiểm tra chuyên ngành', ten: 'Kế hoạch kiểm tra công tác đăng ký biện pháp bảo đảm tại Văn phòng Đăng ký đất đai năm 2026', nam: '2026', ngayTao: '05/02/2026',
      canCuBh: 'Quyết định số 668/QĐ-BTP quy định chức năng, nhiệm vụ của Cục', soQd: '102/QĐ-BTP', chuTri: 'Phòng Đăng ký biện pháp bảo đảm', lanhDao: 'Nguyễn Văn An - Cục trưởng', ngayBh: '15/02/2026',
      tt: 'Đang thực hiện', ghiChu: '', diaBan: ['Hà Nội', 'Hải Phòng', 'Quảng Ninh'], doiTuong: ['Văn phòng Đăng ký đất đai'], soDv: '4', bd: '01/03/2026', kt: '30/12/2026',
      canCuPl: 'Nghị định số 99/2022/NĐ-CP về đăng ký biện pháp bảo đảm', noiDung: 'Kiểm tra việc tiếp nhận, giải quyết hồ sơ đăng ký biện pháp bảo đảm bằng quyền sử dụng đất, tài sản gắn liền với đất.',
      mucTieu: 'Phát hiện, chấn chỉnh kịp thời sai sót trong thực hiện thủ tục đăng ký.',
      doan: [{ ten: 'Phạm Văn Phúc', cv: 'Phó Trưởng phòng', vt: 'Trưởng đoàn', dv: 'Phòng Đăng ký biện pháp bảo đảm', sdt: '0912345678' }, { ten: 'Trần Thu Hà', cv: 'Chuyên viên chính', vt: 'Thành viên', dv: 'Phòng Đăng ký biện pháp bảo đảm', sdt: '0988123456' },
        { ten: 'Lê Minh Đức', cv: 'Chuyên viên', vt: 'Thư ký', dv: 'Văn phòng Cục', sdt: '' }],
      tep: { kh: [['KH_kiem_tra_VPDK_2026.pdf', '1,2 MB']], qd: [['QD_thanh_lap_doan_kiem_tra.pdf', '0,5 MB']] },
      dot: [
        { ten: 'Văn phòng Đăng ký đất đai Hà Nội', loai: 'VPĐK đất đai', diaBan: 'Hà Nội', diaChi: 'Số 18 phố Huỳnh Thúc Kháng, phường Láng', dkBd: '10/03/2026', dkKt: '12/03/2026', ttBd: '10/03/2026', ttKt: '12/03/2026',
          tt: 'Hoàn thành', pt: 'Phạm Văn Phúc (Trưởng đoàn)', lyDo: '', dkLai: '', ghi: '', ls: [ls('Chưa thực hiện', 'Đang thực hiện', '10/03/2026 08:15'), ls('Đang thực hiện', 'Hoàn thành', '12/03/2026 17:05')],
          kq: { tu: '10/03/2026', den: '12/03/2026', dg: 'Khá', soVb: '120', soSp: '3', ndSp: 'Một số hồ sơ đăng ký được trả kết quả quá thời hạn quy định.', nn: 'Thiếu nhân lực trong thời gian cao điểm.',
            knDv: 'Rà soát quy trình tiếp nhận, bố trí đủ nhân lực tại bộ phận một cửa.', knCt: '', ht: ['Nhắc nhở'], hanKp: '30/06/2026', ttXl: 'Đã khắc phục', ghiXl: 'Đơn vị đã gửi báo cáo khắc phục ngày 20/06/2026.',
            soKl: '25/KL-ĐKGDBĐ', ngayKy: '25/03/2026', nguoiKy: 'Nguyễn Văn An - Cục trưởng', tep: { kl: [['Ket_luan_kiem_tra_VPDK_Ha_Noi.pdf', '0,9 MB']], bb: [['Bien_ban_lam_viec_10032026.pdf', '0,4 MB']], khac: [] } } },
        { ten: 'Chi nhánh Văn phòng Đăng ký đất đai Hải Phòng', loai: 'VPĐK đất đai', diaBan: 'Hải Phòng', diaChi: 'Số 6 đường Lạch Tray, phường Gia Viên', dkBd: '16/06/2026', dkKt: '18/06/2026', ttBd: '16/06/2026', ttKt: '18/06/2026',
          tt: 'Hoàn thành', pt: 'Phạm Văn Phúc (Trưởng đoàn)', lyDo: '', dkLai: '', ghi: '', ls: [ls('Chưa thực hiện', 'Hoàn thành', '18/06/2026 16:40')],
          kq: { tu: '16/06/2026', den: '18/06/2026', dg: 'Trung bình', soVb: '95', soSp: '6', ndSp: 'Chưa cập nhật kịp thời thông tin xóa đăng ký vào cơ sở dữ liệu; lưu trữ hồ sơ chưa đầy đủ.', nn: 'Quy trình nội bộ chưa phân công rõ trách nhiệm.',
            knDv: 'Ban hành quy trình nội bộ, cập nhật dữ liệu còn tồn.', knCt: 'Hướng dẫn thống nhất việc lưu trữ hồ sơ đăng ký.', ht: ['Cảnh báo', 'Kiến nghị thu hồi'], hanKp: '30/11/2026', ttXl: 'Quá hạn', ghiXl: '',
            soKl: '31/KL-ĐKGDBĐ', ngayKy: '02/07/2026', nguoiKy: 'Lê Thị Hồng - Phó Cục trưởng', tep: { kl: [['Ket_luan_kiem_tra_VPDK_Hai_Phong.pdf', '1,1 MB']], bb: [], khac: [] } } },
        { ten: 'Văn phòng Đăng ký đất đai Quảng Ninh', loai: 'VPĐK đất đai', diaBan: 'Quảng Ninh', diaChi: '', dkBd: '14/12/2026', dkKt: '18/12/2026', ttBd: '15/12/2026', ttKt: '',
          tt: 'Đang thực hiện', pt: 'Trần Thu Hà (Thành viên)', lyDo: '', dkLai: '', ghi: 'Đoàn làm việc thêm 02 ngày để đối chiếu hồ sơ lưu trữ.', ls: [ls('Chưa thực hiện', 'Đang thực hiện', '15/12/2026 08:30')] },
        { ten: 'Chi nhánh Văn phòng Đăng ký đất đai Hạ Long', loai: 'VPĐK đất đai', diaBan: 'Quảng Ninh', diaChi: '', dkBd: '21/12/2026', dkKt: '23/12/2026', ttBd: '', ttKt: '',
          tt: 'Hoãn', pt: '', lyDo: 'Đơn vị đang kiểm kê dữ liệu đất đai cuối năm, đề nghị lùi thời gian làm việc.', dkLai: '12/01/2027', ghi: '', ls: [ls('Chưa thực hiện', 'Hoãn', '18/12/2026 10:20')] }
      ] },
    { ma: 'KH-TD-2026-004', loai: 'Theo dõi thi hành PL', ten: 'Kế hoạch theo dõi tình hình thi hành pháp luật về bảo đảm thực hiện nghĩa vụ năm 2026', nam: '2026', ngayTao: '20/03/2026',
      canCuBh: 'Kế hoạch công tác năm 2026 của Bộ Tư pháp', soQd: '215/QĐ-BTP', chuTri: 'Phòng Đăng ký biện pháp bảo đảm', lanhDao: 'Lê Thị Hồng - Phó Cục trưởng', ngayBh: '01/04/2026',
      tt: 'Đang thực hiện', ghiChu: '', diaBan: ['TP. Hồ Chí Minh', 'Đồng Nai', 'Cần Thơ'], doiTuong: ['Tổ chức tín dụng', 'Tổ chức hành nghề công chứng'], soDv: '3', bd: '15/04/2026', kt: '31/12/2026',
      canCuPl: 'Bộ luật Dân sự năm 2015; Nghị định số 21/2021/NĐ-CP quy định thi hành Bộ luật Dân sự về bảo đảm thực hiện nghĩa vụ', noiDung: 'Theo dõi việc áp dụng quy định về xử lý tài sản bảo đảm tại tổ chức tín dụng, tổ chức hành nghề công chứng.',
      mucTieu: '', doan: [{ ten: 'Nguyễn Hoàng Nam', cv: 'Trưởng phòng', vt: 'Trưởng đoàn', dv: 'Phòng Đăng ký biện pháp bảo đảm', sdt: '0903456789' }],
      tep: { kh: [['KH_theo_doi_thi_hanh_PL_2026.pdf', '0,8 MB']] },
      dot: [
        { ten: 'Ngân hàng thương mại cổ phần Phát triển Phương Nam - Chi nhánh Đồng Nai', loai: 'Tổ chức tín dụng', diaBan: 'Đồng Nai', diaChi: '', dkBd: '10/09/2026', dkKt: '11/09/2026', ttBd: '10/09/2026', ttKt: '11/09/2026',
          tt: 'Hoàn thành', pt: 'Nguyễn Hoàng Nam (Trưởng đoàn)', lyDo: '', dkLai: '', ghi: '', ls: [ls('Chưa thực hiện', 'Hoàn thành', '11/09/2026 17:00')],
          kq: { tu: '10/09/2026', den: '11/09/2026', dg: 'Cơ bản đáp ứng', soVb: '60', soSp: '1', ndSp: 'Thông báo xử lý tài sản bảo đảm chưa gửi đủ cho bên bảo đảm.', nn: '',
            knDv: 'Hoàn thiện mẫu thông báo xử lý tài sản bảo đảm.', knCt: '', ht: ['Kiến nghị chấn chỉnh'], hanKp: '31/12/2026', ttXl: 'Đang xử lý', ghiXl: '',
            soKl: '12/BC-ĐKGDBĐ', ngayKy: '25/09/2026', nguoiKy: 'Lê Thị Hồng - Phó Cục trưởng', tep: { kl: [['Bao_cao_theo_doi_Dong_Nai.pdf', '0,7 MB']], bb: [], khac: [] } } },
        { ten: 'Văn phòng công chứng Bến Nghé', loai: 'Tổ chức hành nghề công chứng', diaBan: 'TP. Hồ Chí Minh', diaChi: '', dkBd: '15/12/2026', dkKt: '16/12/2026', ttBd: '15/12/2026', ttKt: '16/12/2026',
          tt: 'Hoàn thành', pt: 'Nguyễn Hoàng Nam (Trưởng đoàn)', lyDo: '', dkLai: '', ghi: 'Chưa nhập kết quả.', ls: [ls('Chưa thực hiện', 'Hoàn thành', '16/12/2026 16:10')] },
        { ten: 'Phòng công chứng số 1 thành phố Cần Thơ', loai: 'Tổ chức hành nghề công chứng', diaBan: 'Cần Thơ', diaChi: '', dkBd: '12/01/2027', dkKt: '13/01/2027', ttBd: '', ttKt: '',
          tt: 'Chưa thực hiện', pt: '', lyDo: '', dkLai: '', ghi: '', ls: [] }
      ] },
    { ma: 'KH-KT-2026-001', loai: 'Kiểm tra chuyên ngành', ten: 'Kế hoạch kiểm tra hoạt động đăng ký tại các Cục Đăng ký giao dịch bảo đảm khu vực', nam: '2026', ngayTao: '08/01/2026',
      canCuBh: '', soQd: '15/QĐ-BTP', chuTri: 'Văn phòng Cục', lanhDao: 'Nguyễn Văn An - Cục trưởng', ngayBh: '12/01/2026', tt: 'Hoàn thành', ghiChu: '',
      diaBan: ['Đà Nẵng', 'TP. Hồ Chí Minh'], doiTuong: ['Cục Đăng ký GDBĐ khu vực'], soDv: '2', bd: '01/02/2026', kt: '30/11/2026', canCuPl: 'Nghị định số 99/2022/NĐ-CP', noiDung: 'Kiểm tra việc thực hiện đăng ký trực tuyến và cung cấp thông tin.', mucTieu: '',
      doan: [{ ten: 'Đỗ Mạnh Cường', cv: 'Phó Cục trưởng', vt: 'Trưởng đoàn', dv: 'Lãnh đạo Cục', sdt: '0913222333' }], tep: { kh: [['KH_kiem_tra_Cuc_khu_vuc.pdf', '0,6 MB']] },
      dot: [
        { ten: 'Cục Đăng ký giao dịch bảo đảm khu vực Đà Nẵng', loai: 'Khác', diaBan: 'Đà Nẵng', diaChi: '', dkBd: '09/03/2026', dkKt: '10/03/2026', ttBd: '09/03/2026', ttKt: '10/03/2026', tt: 'Hoàn thành', pt: 'Đỗ Mạnh Cường (Trưởng đoàn)', lyDo: '', dkLai: '', ghi: '', ls: [],
          kq: { tu: '09/03/2026', den: '10/03/2026', dg: 'Tốt', soVb: '150', soSp: '0', ndSp: '', nn: '', knDv: '', knCt: '', ht: [], hanKp: '', ttXl: 'Đã khắc phục', ghiXl: '', soKl: '08/KL-ĐKGDBĐ', ngayKy: '20/03/2026', nguoiKy: 'Nguyễn Văn An - Cục trưởng', tep: { kl: [['Ket_luan_Cuc_khu_vuc_Da_Nang.pdf', '0,6 MB']], bb: [], khac: [] } } },
        { ten: 'Cục Đăng ký giao dịch bảo đảm khu vực TP. Hồ Chí Minh', loai: 'Khác', diaBan: 'TP. Hồ Chí Minh', diaChi: '', dkBd: '05/10/2026', dkKt: '07/10/2026', ttBd: '05/10/2026', ttKt: '07/10/2026', tt: 'Hoàn thành', pt: 'Đỗ Mạnh Cường (Trưởng đoàn)', lyDo: '', dkLai: '', ghi: '', ls: [],
          kq: { tu: '05/10/2026', den: '07/10/2026', dg: 'Yếu', soVb: '180', soSp: '9', ndSp: 'Cung cấp thông tin chậm so với thời hạn; một số đăng ký sai thông tin tài sản.', nn: 'Hệ thống phần mềm có thời điểm gián đoạn.',
            knDv: 'Kiểm tra lại toàn bộ đăng ký có sai sót, đính chính kịp thời.', knCt: '', ht: ['Cảnh báo'], hanKp: '15/11/2026', ttXl: 'Không khắc phục', ghiXl: 'Đơn vị chưa gửi báo cáo khắc phục.', soKl: '', ngayKy: '', nguoiKy: '', tep: { kl: [], bb: [], khac: [] } } }
      ] },
    { ma: 'KH-TD-2026-006', loai: 'Theo dõi thi hành PL', ten: 'Kế hoạch theo dõi thi hành pháp luật về đăng ký biện pháp bảo đảm bằng tàu bay, tàu biển', nam: '2026', ngayTao: '10/12/2026',
      canCuBh: '', soQd: '480/QĐ-BTP', chuTri: 'Phòng Đăng ký biện pháp bảo đảm', lanhDao: 'Lê Thị Hồng - Phó Cục trưởng', ngayBh: '', tt: 'Dự thảo', ghiChu: 'Đang xin ý kiến các phòng.',
      diaBan: ['Hải Phòng', 'Khánh Hòa'], doiTuong: ['Khác'], soDv: '2', bd: '15/12/2026', kt: '31/03/2027', canCuPl: '', noiDung: 'Theo dõi việc đăng ký biện pháp bảo đảm bằng tàu bay, tàu biển tại cơ quan đăng ký.', mucTieu: '', doan: [], tep: {}, dot: [] }
  ];

  /* ---------- Tiện ích cục bộ ---------- */
  function so(s) { var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function chep(o) { return JSON.parse(JSON.stringify(o)); }
  function tat(v) { return v === 'Tất cả' ? '' : v; }
  function tg2(t, m) { return '<span class="tg tg-' + m + '">' + t + '</span>'; }
  function veLai() { MB.di(MB.DM.cur, 0); }
  function oSo3(ds) { return oSo(ds).replace('class="tiles"', 'class="tiles" style="grid-template-columns:repeat(3,1fr)"'); }
  function theTT2(o, m) { return theTT(o).replace('the-tt t-' + mauTag(o.tt), 'the-tt t-' + m); }
  function kv2(n, g) { return kv(n, g || '-'); }
  function nhomKv(dau, ds) { return nhom(dau, ds.filter(Boolean)); }
  function flCua(goc, nhan) {
    var r = null;
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); if (!r && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl; });
    return r;
  }
  function doc(goc, nhan) { var fl = flCua(goc, nhan); if (!fl) return ''; var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)'); return o ? o.value.trim() : (s ? s.textContent.trim() : ''); }
  function datChu(ip, v) {
    var o = ip.querySelector('input, textarea'); if (o) { o.value = v; return; }
    var s = ip.querySelector(':scope > span'); if (!s) { s = document.createElement('span'); ip.insertBefore(s, ip.firstChild); }
    s.className = v ? '' : 'ph'; s.textContent = v || 'Chọn';
  }
  function datGt(goc, nhan, v) { var fl = flCua(goc, nhan); if (fl) datChu(fl.querySelector('.ip'), v); }
  function loi(goc, nhan, chu) {
    var fl = flCua(goc, nhan); if (!fl) { MB.bao(chu); return false; }
    var ip = fl.querySelector('.ip') || fl.querySelector('.card'), e = fl.querySelector('.er'); if (e) e.remove();
    if (ip.classList.contains('ip')) ip.classList.add('err');
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return false;
  }
  function loiTep(k, chu) {
    if (!k.querySelector('.er')) k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    k.scrollIntoView({ block: 'center', behavior: 'smooth' }); return false;
  }
  function tepCua(k) { return k ? [].map.call(k.querySelectorAll('.kt-ds .row'), function (r) { var p = r.querySelector('.r-p'); return [r.querySelector('.r-n').textContent, p ? p.textContent : '']; }) : []; }
  function tick(goc) { return [].filter.call(goc.querySelectorAll('.ck'), function (c) { return c.querySelector('.fa-square-check'); }).map(function (c) { return c.textContent.trim(); }); }
  function hien(goc, sel, on) { [].forEach.call(goc.querySelectorAll(sel), function (e) { e.style.display = on ? '' : 'none'; }); }
  function gio() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function ngan(ds) { return ds.length > 2 ? ds.slice(0, 2).join(', ') + ', +' + (ds.length - 2) + ' tỉnh' : ds.join(', '); }
  function nhomCk(nhan, ds, chon, bb, cls) {
    return '<div class="fl ' + (cls || '') + '"><div class="fl-n">' + nhan + (bb ? '<span class="sao-bb">*</span>' : '') + '</div><div class="card" style="padding:12px;margin:0">' +
      ds.map(function (v) { return oTich(v, chon.indexOf(v) >= 0); }).join('') + '</div></div>';
  }
  function chonNhieu(ip, nhan, ds, tatCa) {
    var s = ip.querySelector(':scope > span'), cu = s && !s.classList.contains('ph') ? s.textContent.split(', ') : [], d;
    d = MB.bang({ tieuDe: nhan, noiDung: (tatCa ? '<div class="hs-1" style="margin:6px 0 8px"><span class="lk">Chọn tất cả</span><span class="lk">Bỏ chọn tất cả</span></div>' : '') +
      '<div class="card">' + ds.map(function (v) { return oTich(v, cu.indexOf(v) >= 0); }).join('') + '</div>', duoi: btn('Xong', 'f'),
      bam: [['.lk', '?Chọn tất cả', function () { [].forEach.call(d.querySelectorAll('.ck i'), function (i) { i.className = 'fa-solid fa-square-check'; }); }],
        ['.lk', '?Bỏ chọn tất cả', function () { [].forEach.call(d.querySelectorAll('.ck i'), function (i) { i.className = 'fa-regular fa-square'; }); }],
        ['.sh-f .btn', 'Xong', function () {
          datChu(ip, tick(d).join(', ')); ip.classList.remove('err'); var e = ip.parentNode.querySelector('.er'); if (e) e.remove();
          MB.dong(); ip.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true }));
        }]] });
  }

  function dsKh(tt) { return tt.kh14 || KH; }
  function doanDang() { return MB.tt.doan14 || (MB.tt.sua14 ? chep(khDang(MB.tt).doan) : []); }
  function khDang(tt) { return dsKh(tt)[tt.iKh14 || 0]; }
  function doi(fn) { var l = chep(dsKh(MB.tt)); fn(l); MB.tt.kh14 = l; }
  function tienDo(k) { var n = k.dot.length, x = k.dot.filter(function (d) { return d.tt === 'Hoàn thành'; }).length; return { x: x, n: n, pt: n ? Math.round(x / n * 100) : 0 }; }
  function dsKq(k) { var r = []; k.dot.forEach(function (d, i) { if (d.kq) r.push({ d: d, i: i, kq: d.kq }); }); return r; }
  function soMoi(l, loai, nam) { var n = 0; l.forEach(function (k) { if (k.nam === nam) { var x = +k.ma.slice(-3); if (x > n) n = x; } }); return 'KH-' + (loai === LOAI_HD[1] ? 'TD' : 'KT') + '-' + nam + '-' + ('00' + (n + 1)).slice(-3); }
  function ngayTt(d) { return !d.ttBd ? 'Chưa diễn ra' : d.ttBd + ' — ' + (d.ttKt || 'đang thực hiện'); }

  /* ---------- II.14-01 Tra cứu tổng hợp ---------- */
  var LOC_MD = { nam: NAM, tt: '', diaBan: '', dt: '', ttDot: '', ttXl: '', dg: '', tu: '22/10/2026', den: NAY, tuKhoa: '' };
  function loc(tt) { return tt.loc14 || LOC_MD; }
  function khop(k, l, loai) {
    var kq = dsKq(k).map(function (x) { return x.kq; }), tk = (l.tuKhoa || '').toLowerCase();
    return (!loai || k.loai === loai) && k.nam === l.nam && (!l.tt || k.tt === l.tt) &&
      (!l.diaBan || l.diaBan.split(', ').some(function (t) { return k.diaBan.indexOf(t) >= 0; })) &&
      (!l.dt || k.doiTuong.some(function (x) { return x === l.dt || (l.dt === 'VPĐK đất đai' && x === DOI_TUONG[0]) || (l.dt === 'Cục ĐKGDBĐ khu vực' && x === DOI_TUONG[3]); })) &&
      (!l.ttDot || k.dot.some(function (d) { return d.tt === l.ttDot; })) && (!l.ttXl || kq.some(function (q) { return q.ttXl === l.ttXl; })) &&
      (!l.dg || kq.some(function (q) { return NHOM_DG[l.dg].indexOf(q.dg) >= 0; })) &&
      (!l.tu || so(k.kt) >= so(l.tu)) && (!l.den || so(k.bd) <= so(l.den)) &&
      (!tk || (k.ten + ' ' + k.ma + ' ' + k.dot.map(function (d) { return d.ten + ' ' + (d.kq ? d.kq.soKl + ' ' + d.kq.ndSp : ''); }).join(' ')).toLowerCase().indexOf(tk) >= 0);
  }
  function theKh(k, i) {
    var t = tienDo(k), m = MAU_KH[k.tt];
    return '<div class="card vien v-' + m + '" data-i="' + i + '"><div class="hs-1"><span class="hs-m">' + k.ma + '</span>' + tg2(k.tt, m) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + k.ten + '</div><div class="hs-p">' + k.loai + ' · ' + ngan(k.diaBan) + '</div>' +
      '<div class="pg p-ok"><i style="width:' + t.pt + '%"></i></div><div class="hs-1"><span class="hs-p">Tiến độ ' + t.x + '/' + t.n + ' đợt (' + t.pt + '%)</span><span class="hs-p">' + k.bd + ' — ' + k.kt + '</span></div></div>';
  }
  function veTraCuu(tt) {
    var l = loc(tt), loai = tt.loai14 || '', all = dsKh(tt), kq = [], c = [];
    all.forEach(function (k, i) { if (khop(k, l, loai)) kq.push(i); });
    var ks = kq.map(function (i) { return all[i]; }), ketQua = [].concat.apply([], ks.map(function (k) { return dsKq(k).map(function (x) { return x.kq; }); }));
    if (l.tuKhoa) c.push('Từ khóa: ' + l.tuKhoa); if (l.tt) c.push('Trạng thái: ' + l.tt); if (l.diaBan) c.push('Địa bàn: ' + l.diaBan); if (l.dt) c.push('Loại đối tượng: ' + l.dt);
    if (l.ttDot) c.push('Tình trạng đợt: ' + l.ttDot); if (l.ttXl) c.push('Trạng thái xử lý: ' + l.ttXl); if (l.dg) c.push('Đánh giá: ' + l.dg);
    return khung({ nav: nav({ tieuDe: 'Kiểm tra, theo dõi', lui: 'Nghiệp vụ', phai: ni('fa-plus') + nutLoc() }),
      body: seg(['Tất cả', 'Kiểm tra', 'Theo dõi'], Math.max(0, ['', LOAI_HD[0], LOAI_HD[1]].indexOf(loai))) +
        ghiNho('<i class="fa-solid fa-calendar"></i> Năm ' + l.nam + ' · Thời gian ' + (l.tu || '...') + ' — ' + (l.den || '...') + (c.length ? '<br><i class="fa-solid fa-filter"></i> ' + c.join('; ') : '') + ' · <span class="lk">Thiết lập lại</span>') +
        oSo3([['Tổng kế hoạch', ks.length, '#1E3A8A'], ['Đang thực hiện', ks.filter(function (k) { return k.tt === 'Đang thực hiện'; }).length, '#2563EB'], ['Hoàn thành', ks.filter(function (k) { return k.tt === 'Hoàn thành'; }).length, '#059669'],
          ['Tổng đơn vị', ks.reduce(function (s, k) { return s + k.dot.length; }, 0), '#6B7280'], ['Tổng sai phạm', ketQua.reduce(function (s, q) { return s + (+q.soSp || 0); }, 0), '#DC2626'],
          ['Chờ xử lý/Quá hạn', ketQua.filter(function (q) { return q.ttXl === 'Chưa xử lý' || q.ttXl === 'Quá hạn'; }).length, '#D97706']]) +
        '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + kq.length + '</b> kế hoạch</span><span class="lk"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</span></div>' +
        (kq.length ? kq.map(function (i) { return theKh(all[i], i); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function moLoc() {
    var l = loc(MB.tt), d;
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: truong('Từ khóa tìm kiếm', l.tuKhoa, { ph: 'Tên kế hoạch, số hiệu, đơn vị, kết luận...' }) +
      truong('Năm kế hoạch', l.nam, { bb: 1, ds: ['2026', '2025', '2024'] }) + truong('Trạng thái kế hoạch', l.tt || 'Tất cả', { ds: ['Tất cả'].concat(TT_KH) }) +
      '<div class="o-tinh">' + truong('Địa bàn', l.diaBan || 'Tất cả', { icon: 'fa-chevron-down' }) + '</div>' + truong('Loại đối tượng', l.dt || 'Tất cả', { ds: ['Tất cả'].concat(LOC_DT) }) +
      truong('Tình trạng thực hiện đợt', l.ttDot || 'Tất cả', { ds: ['Tất cả'].concat(TT_DOT) }) + truong('Trạng thái xử lý', l.ttXl || 'Tất cả', { ds: ['Tất cả'].concat(LOC_XL) }) +
      truong('Đánh giá kết quả', l.dg || 'Tất cả', { ds: ['Tất cả'].concat(Object.keys(NHOM_DG)) }) + truong('Từ ngày', l.tu, { ngay: 1 }) + truong('Đến ngày', l.den, { ngay: 1 }),
      duoi: btn('Thiết lập lại', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [['.o-tinh .ip', null, function (el) { chonNhieu(el, 'Địa bàn', TINH, true); }],
        ['.sh-f .btn', 'Thiết lập lại', function () { MB.tt.loc14 = null; MB.dong(); veLai(); MB.bao('Đã thiết lập lại bộ lọc.'); }],
        ['.sh-f .btn', 'Tìm kiếm', function () {
          var tu = doc(d, 'Từ ngày'), den = doc(d, 'Đến ngày'), db = doc(d, 'Địa bàn');
          if (tu && den && so(tu) > so(den)) return loi(d, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày');
          MB.tt.loc14 = { tuKhoa: doc(d, 'Từ khóa tìm kiếm'), nam: doc(d, 'Năm kế hoạch'), tt: tat(doc(d, 'Trạng thái kế hoạch')), diaBan: db === 'Tất cả' ? '' : db, dt: tat(doc(d, 'Loại đối tượng')),
            ttDot: tat(doc(d, 'Tình trạng thực hiện đợt')), ttXl: tat(doc(d, 'Trạng thái xử lý')), dg: tat(doc(d, 'Đánh giá kết quả')), tu: tu, den: den };
          var n = dsKh(MB.tt).filter(function (k) { return khop(k, MB.tt.loc14, MB.tt.loai14 || ''); }).length;
          MB.dong(); veLai(); MB.bao('Tìm thấy ' + n + ' kế hoạch phù hợp.');
        }]] });
  }
  function moXuat() {
    var l = loc(MB.tt), all = dsKh(MB.tt), ds = all.filter(function (k) { return khop(k, l, MB.tt.loai14 || ''); }), d;
    d = MB.bang({ tieuDe: 'Chọn kế hoạch kết xuất', noiDung: '<div class="card">' +
      (ds.length ? ds.map(function (k) { return oTich(k.ma + ' · ' + k.ten, false); }).join('') : '<div class="hs-p">Không có kế hoạch.</div>') + '</div>', duoi: btn('Kết xuất Excel', 'f', 'fa-file-excel'),
      bam: [['.sh-f .btn', null, function () { var n = tick(d).length; if (!n) { MB.bao('Vui lòng chọn ít nhất 1 kế hoạch để kết xuất.'); return; } MB.dong(); MB.bao('Đã xuất excel danh sách cho ' + n + ' kế hoạch được chọn.'); }]] });
  }

  /* ---------- II.14-02 Chi tiết kế hoạch ---------- */
  function veCtKh(tt) {
    var k = khDang(tt), t = tienDo(k), kq = dsKq(k), dg = DG[k.loai], kt = k.loai === LOAI_HD[0];
    var tep = TEP_KH.filter(function (x) { return k.tep[x[0]] && k.tep[x[0]].length; }).map(function (x) { return khoiTep(k.tep[x[0]], x[1], { chiXem: 1 }); }).join('');
    return khung({ nav: nav({ tieuDe: 'Chi tiết kế hoạch', lui: 'Tra cứu', phai: nutThem() }),
      body: theTT2({ tt: k.tt, ma: k.ma, phu: k.ten, ic: kt ? 'fa-clipboard-check' : 'fa-binoculars' }, MAU_KH[k.tt]) +
        nhomKv('A. Thông tin chung', [kv('Loại hoạt động', k.loai), kv('Năm kế hoạch', k.nam), kv2('Căn cứ ban hành', k.canCuBh), kv('Số QĐ/CV giao nhiệm vụ', k.soQd), kv('Đơn vị chủ trì', k.chuTri),
          kv('Lãnh đạo phụ trách', k.lanhDao), kv2('Ngày ban hành kế hoạch', k.ngayBh), kv('Phạm vi địa bàn', k.diaBan.join(', ')), kv('Loại đối tượng', k.doiTuong.join(', ')),
          kv2(kt ? 'Căn cứ pháp lý kiểm tra' : 'Căn cứ pháp lý theo dõi', k.canCuPl), kv('Nội dung', k.noiDung), kv('Thời gian dự kiến', k.bd + ' — ' + k.kt)]) +
        nhom('Thành phần đoàn', k.doan.length ? k.doan.map(function (m) { return dong({ ic: 'fa-user', mau: '#475569', chu: m.ten, phu: m.vt + (m.cv ? ' · ' + m.cv : '') + (m.dv ? ' · ' + m.dv : ''), chev: false }); }) : [kv('Thành viên', 'Chưa gán thành viên đoàn')]) +
        '<div class="gh">B. Tiến độ thực hiện</div><div class="card"><div class="hs-1"><span class="c-t2">Đã hoàn thành ' + t.x + '/' + t.n + ' đơn vị</span><b>' + t.pt + '%</b></div><div class="pg p-ok"><i style="width:' + t.pt + '%"></i></div>' +
        '<div class="hs-p">Tổng số đơn vị ' + t.n + ' · Đang thực hiện ' + k.dot.filter(function (d) { return d.tt === 'Đang thực hiện'; }).length + ' · Chưa thực hiện ' + k.dot.filter(function (d) { return d.tt === 'Chưa thực hiện'; }).length +
        ' · Hoãn / Hủy ' + k.dot.filter(function (d) { return d.tt === 'Hoãn' || d.tt === 'Hủy'; }).length + '</div></div>' +
        nhomKv('C. Kết quả thực hiện', [kv('Số đơn vị đã có kết quả', String(kq.length)), kv('Tổng sai phạm', String(kq.reduce(function (s, x) { return s + (+x.kq.soSp || 0); }, 0))),
          kv('Đã khắc phục xong', String(kq.filter(function (x) { return x.kq.ttXl === 'Đã khắc phục'; }).length)), kv('Chưa xử lý / Quá hạn', String(kq.filter(function (x) { return x.kq.ttXl === 'Chưa xử lý' || x.kq.ttXl === 'Quá hạn'; }).length))]) +
        (kq.length ? '<div style="height:10px"></div>' + cotNgang('Phân bố đánh giá', dg.map(function (g) { return [g, kq.filter(function (x) { return x.kq.dg === g; }).length]; }), 'Đơn vị tính: đơn vị') : '') +
        '<div class="gh">D. Tài liệu đính kèm</div>' + (tep || '<div class="hs-p" style="padding:0 16px">Không có tài liệu đính kèm</div>'),
      duoi: btn('Xem kết quả', 't') + btn('Cập nhật tiến độ', 'f') });
  }
  function menuKh() {
    var k = khDang(MB.tt);
    MB.hanhDong(k.ma, [
      ['Chỉnh sửa kế hoạch', 'fa-pen', function () { moFormKh(true); }],
      ['In kế hoạch', 'fa-print', function () { MB.xemTep('Ke_hoach_' + k.ma + '.pdf', { tieuDe: k.ten.toUpperCase(), ky: false }); }],
      ['Xóa kế hoạch', 'fa-trash', function () {
        MB.hoi('Xóa kế hoạch', 'Bạn có chắc chắn muốn xóa kế hoạch này cùng tất cả tiến độ đợt và kết quả đi kèm?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
          doi(function (l) { l.splice(MB.tt.iKh14 || 0, 1); }); MB.tt.iKh14 = 0; MB.bao('Đã xóa kế hoạch thành công.'); MB.di('II.14-01');
        }]]);
      }, 'do']]);
  }
  /* ---------- II.14-03 đến II.14-06 Thêm mới, cập nhật kế hoạch: 4 bước, mỗi bước một màn (quy tắc 5a) ----------
     Giá trị đã nhập ở các bước giữ trong MB.tt.nhap14 theo nhãn trường; tệp theo khóa 'tep:<nhãn>'. */
  var MA_B = ['II.14-03', 'II.14-04', 'II.14-05', 'II.14-06'];
  function thanhBuoc(ds, i) {
    return '<div style="margin-top:10px">' + buoc(ds, i).replace(/<div class="st /g, '<div style="flex:1 1 0;min-width:0" class="st ').replace(/<span class="st-l"><\/span>/g, '<span class="st-l" style="flex:0 0 6px"></span>') + '</div>';
  }
  function docMan(goc) {
    var v = {};
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n'); if (!n || !n.firstChild) return;
      var ten = n.firstChild.textContent.replace('*', '').trim();
      if (fl.querySelector('.ip')) v[ten] = doc(goc, ten); else if (fl.querySelector('.ck')) v[ten] = tick(fl);
    });
    [].forEach.call(goc.querySelectorAll('.khoi-tep'), function (k) { v['tep:' + k.querySelector('.fl-n').textContent.replace('*', '').trim()] = tepCua(k); });
    return v;
  }
  function moFormKh(sua) {
    var k = sua ? khDang(MB.tt) : null;
    MB.tt.sua14 = sua ? 1 : 0; MB.tt.nhap14 = null; MB.tt.doan14 = k ? chep(k.doan) : [];
    MA_B.forEach(function (m) { MB.xoaGt(m); }); MB.di(MA_B[0]);
  }
  function thanKh(j, tt) {
    var k = tt.sua14 ? khDang(tt) : null, d = tt.nhap14 || {}, tep = (k && k.tep) || {}, doan = tt.doan14 || (k ? k.doan : []);
    function g(nhan, md) { return d[nhan] !== undefined ? d[nhan] : (md || ''); }
    function r(x, md) { return k ? (k[x] || '') : (md || ''); }
    var loai = g('Loại hoạt động', r('loai', LOAI_HD[0])), kt = loai !== LOAI_HD[1];
    if (j === 0) return muc('Định danh kế hoạch', 'fa-id-card') +
      truong('Số hiệu kế hoạch', k ? k.ma : g('Số hiệu kế hoạch', soMoi(dsKh(tt), loai, NAM)), { chiDoc: 1, ph: 'Hệ thống tự động sinh khi ban hành' }) + truong('Ngày tạo', r('ngayTao', NAY), { chiDoc: 1 }) +
      truong('Loại hoạt động', loai, { bb: 1, ds: LOAI_HD }) + truong('Tên kế hoạch', g('Tên kế hoạch', r('ten')), { bb: 1, cao: 1, ph: 'Nhập tên kế hoạch...' }) +
      truong('Năm kế hoạch', g('Năm kế hoạch', r('nam', NAM)), { bb: 1, ds: ['2026', '2025', '2024'] }) + truong('Căn cứ ban hành', g('Căn cứ ban hành', r('canCuBh')), { ph: 'Căn cứ VB pháp lý ban hành...' }) +
      truong('Số QĐ/CV giao nhiệm vụ', g('Số QĐ/CV giao nhiệm vụ', r('soQd')), { bb: 1, ph: 'Số quyết định hoặc công văn...' }) + truong('Đơn vị chủ trì', g('Đơn vị chủ trì', r('chuTri', CHU_TRI[0])), { bb: 1, ds: CHU_TRI }) +
      truong('Lãnh đạo phụ trách ký KH', g('Lãnh đạo phụ trách ký KH', r('lanhDao', LANH_DAO[0])), { bb: 1, ds: LANH_DAO }) + truong('Ngày ban hành kế hoạch', g('Ngày ban hành kế hoạch', r('ngayBh')), { ngay: 1 }) +
      truong('Trạng thái kế hoạch', g('Trạng thái kế hoạch', r('tt', 'Dự thảo')), { bb: 1, ds: TT_KH.slice(0, 4) }) + truong('Ghi chú', g('Ghi chú', r('ghiChu')), { cao: 1, ph: 'Nhập ghi chú kế hoạch...' });
    if (j === 1) {
      var ccPl = kt ? 'Căn cứ pháp lý kiểm tra' : 'Căn cứ pháp lý theo dõi';
      return muc('Phạm vi & Nội dung', 'fa-map-location-dot') +
        '<div class="o-tinh">' + truong('Phạm vi địa bàn (Tỉnh/Thành)', g('Phạm vi địa bàn (Tỉnh/Thành)', k ? k.diaBan.join(', ') : ''), { bb: 1, ph: 'Chọn ít nhất 01 tỉnh, thành phố', icon: 'fa-chevron-down' }) + '</div>' +
        nhomCk('Loại đối tượng KT/TD', DOI_TUONG, g('Loại đối tượng KT/TD', k ? k.doiTuong : []), 1, 'o-dt') +
        truong('Số lượng đơn vị dự kiến', g('Số lượng đơn vị dự kiến', r('soDv', '1')), { so: 1 }) + truong('Thời gian dự kiến bắt đầu', g('Thời gian dự kiến bắt đầu', r('bd')), { bb: 1, ngay: 1 }) +
        truong('Thời gian dự kiến kết thúc', g('Thời gian dự kiến kết thúc', r('kt')), { bb: 1, ngay: 1 }) +
        truong(ccPl, g(ccPl, k && k.loai === loai ? k.canCuPl : ''), { ph: 'Nhập căn cứ pháp lý' }) +
        truong('Nội dung kiểm tra / theo dõi', g('Nội dung kiểm tra / theo dõi', r('noiDung')), { bb: 1, cao: 1, ph: 'Nội dung chuyên đề chi tiết...' }) +
        truong('Mục tiêu / Yêu cầu', g('Mục tiêu / Yêu cầu', r('mucTieu')), { cao: 1, ph: 'Mục tiêu hoặc yêu cầu cần đạt được...' });
    }
    if (j === 2) return muc('Danh sách thành viên đoàn kiểm tra / tổ công tác', 'fa-users') +
      '<div class="ds-doan">' + (doan.length ? nhom('', doan.map(function (m, i) {
        return dong({ ic: 'fa-user', mau: m.vt === 'Trưởng đoàn' ? '#1E3A8A' : '#475569', chu: (i + 1) + '. ' + m.ten, phu: m.vt + (m.cv ? ' · ' + m.cv : '') + (m.dv ? ' · ' + m.dv : '') + (m.sdt ? ' · ' + m.sdt : ''),
          chev: false, cls: 'tv-r', gt: '<i class="fa-solid fa-trash tv-x" style="color:var(--red)"></i>' });
      })) : ghiNho('Chưa có thành viên. ' + (kt ? 'Kế hoạch kiểm tra chuyên ngành bắt buộc có tối thiểu 01 Trưởng đoàn.' : 'Không bắt buộc với kế hoạch theo dõi thi hành pháp luật.'))) + '</div>' +
      '<div class="btn-de"><i class="fa-solid fa-plus"></i> Thêm thành viên</div>';
    return muc('Đính kèm tài liệu', 'fa-paperclip') + TEP_KH.filter(function (x) { return kt || x[0] !== 'qd'; }).map(function (x) {
      return khoiTep(g('tep:' + x[1], tep[x[0]] || []), x[1], { ghi: 'Định dạng ' + x[2] + ', .jpg, .jpeg, .png; tối đa 20MB.' });
    }).join('');
  }
  function toanBoKh() { var d = document.createElement('div'); d.innerHTML = BUOC.map(function (x, j) { return thanKh(j, MB.tt); }).join(''); return docMan(d); }
  function ghiNhapKh() { MB.tt.nhap14 = Object.assign({}, MB.tt.nhap14 || {}, docMan(MB.scr().querySelector('.body'))); }
  function veBuocKh(j) {
    return function (tt) {
      var sua = !!tt.sua14, cuoi = j === BUOC.length - 1;
      return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật kế hoạch' : 'Thêm mới kế hoạch', lui: j ? 'Bước ' + j : (sua ? 'Chi tiết' : 'Tra cứu') }),
        body: thanhBuoc(BUOC, j) + thanKh(j, tt),
        duoi: (j ? btn('Quay lại', 't') : '') + btn('Lưu nháp', 't') + (cuoi ? btn('Lưu & Hoàn thành', 'f').replace('class="btn', 'style="flex:1.8 1 0" class="btn') : btn('Tiếp tục', 'f')) });
    };
  }
  function luiKh(j) { ghiNhapKh(); MB.xoaGt(MA_B[j - 1]); MB.di(MA_B[j - 1], -1); }
  /* Kiểm một bước trên màn đang mở: 0 hợp lệ, 1 thiếu trường bắt buộc, 2 sai định dạng hoặc logic. nhap: chỉ kiểm định dạng (Lưu nháp). */
  function kiemBuoc(j, nhap) {
    var b = MB.scr().querySelector('.body'), V = toanBoKh(), kt = V['Loại hoạt động'] !== LOAI_HD[1];
    if (!nhap && !MB.kiem(b)) return 1;
    if (j === 0) { var bh = doc(b, 'Ngày ban hành kế hoạch'); if (bh && so(bh) > so(NAY)) { loi(b, 'Ngày ban hành kế hoạch', 'Ngày nhập vào không được lớn hơn ngày hiện tại'); return 2; } }
    if (j === 1) {
      if (!nhap && !tick(b.querySelector('.o-dt')).length) { loi(b, 'Loại đối tượng KT/TD', 'Đây là trường bắt buộc'); return 1; }
      var sl = doc(b, 'Số lượng đơn vị dự kiến'); if (sl && (!/^\d+$/.test(sl) || +sl < 1)) { loi(b, 'Số lượng đơn vị dự kiến', 'Dữ liệu nhập vào không hợp lệ. Vui lòng kiểm tra lại.'); return 2; }
      var bd = doc(b, 'Thời gian dự kiến bắt đầu'), ke = doc(b, 'Thời gian dự kiến kết thúc'); if (bd && ke && so(bd) > so(ke)) { loi(b, 'Thời gian dự kiến bắt đầu', 'Từ ngày không được lớn hơn Đến ngày'); return 2; }
    }
    if (j === 2 && !nhap && kt && !doanDang().some(function (m) { return m.vt === 'Trưởng đoàn'; })) {
      var ds = b.querySelector('.ds-doan'); if (!ds.querySelector('.er')) ds.insertAdjacentHTML('beforeend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Nghiệp vụ Kiểm tra chuyên ngành bắt buộc có tối thiểu 1 Trưởng đoàn công tác.</div>');
      ds.scrollIntoView({ block: 'center', behavior: 'smooth' }); return 1;
    }
    return 0;
  }
  function tiepKh(j) { if (kiemBuoc(j)) return; ghiNhapKh(); MB.xoaGt(MA_B[j + 1]); MB.di(MA_B[j + 1]); }
  /* Lưu nháp và Lưu & Hoàn thành kiểm lần lượt từng bước (mở màn của bước để hiện lỗi ngay dưới ô), dừng ở bước đầu tiên có lỗi. */
  function luuKh(hoanThanh) {
    var j0 = MA_B.indexOf(MB.DM.cur);
    ghiNhapKh();
    for (var j = 0; j < BUOC.length; j++) { if (j !== j0) MB.di(MA_B[j], 0); if (kiemBuoc(j, !hoanThanh)) return; }
    var V = toanBoKh(), loai = V['Loại hoạt động'], kt = loai !== LOAI_HD[1], sua = !!MB.tt.sua14;
    var v = { loai: loai, ten: V['Tên kế hoạch'], nam: V['Năm kế hoạch'], canCuBh: V['Căn cứ ban hành'], soQd: V['Số QĐ/CV giao nhiệm vụ'], chuTri: V['Đơn vị chủ trì'],
      lanhDao: V['Lãnh đạo phụ trách ký KH'], ngayBh: V['Ngày ban hành kế hoạch'], tt: V['Trạng thái kế hoạch'], ghiChu: V['Ghi chú'],
      diaBan: V['Phạm vi địa bàn (Tỉnh/Thành)'] ? V['Phạm vi địa bàn (Tỉnh/Thành)'].split(', ') : [], doiTuong: V['Loại đối tượng KT/TD'] || [], soDv: V['Số lượng đơn vị dự kiến'],
      bd: V['Thời gian dự kiến bắt đầu'], kt: V['Thời gian dự kiến kết thúc'], canCuPl: V[kt ? 'Căn cứ pháp lý kiểm tra' : 'Căn cứ pháp lý theo dõi'],
      noiDung: V['Nội dung kiểm tra / theo dõi'], mucTieu: V['Mục tiêu / Yêu cầu'], doan: chep(doanDang()), tep: {} };
    TEP_KH.forEach(function (x) { v.tep[x[0]] = x[0] === 'qd' && !kt ? [] : (V['tep:' + x[1]] || []); });
    if (!hoanThanh && !sua) v.tt = 'Dự thảo';
    doi(function (l) {
      if (sua) l[MB.tt.iKh14 || 0] = Object.assign({}, l[MB.tt.iKh14 || 0], v);
      else { v.ma = V['Số hiệu kế hoạch'] || soMoi(l, loai, v.nam); v.ngayTao = NAY; v.dot = []; l.unshift(v); MB.tt.iKh14 = 0; }
    });
    if (!hoanThanh) { MB.bao(sua ? 'Cập nhật dữ liệu thành công.' : 'Đã lưu nháp kế hoạch thành công (Trạng thái Dự thảo).'); MB.tt.sua14 = 1; MB.di(MA_B[j0], 0); return; }
    MB.bao(sua ? 'Cập nhật kế hoạch thành công.' : 'Tạo mới kế hoạch thành công.');
    MB.tt.nhap14 = null; MB.DM.ngan = MB.DM.ngan.filter(function (x) { return MA_B.indexOf(x) < 0; }); MB.di('II.14-02');
  }
  function moThanhVien(i) {
    var m = i >= 0 ? doanDang()[i] : { ten: '', cv: '', vt: 'Thành viên', dv: '', sdt: '' }, d;
    d = MB.bang({ tieuDe: i >= 0 ? 'Cập nhật thành viên' : 'Thêm thành viên', noiDung: truong('Họ và tên', m.ten, { bb: 1, ph: 'Họ và tên...' }) + truong('Chức vụ', m.cv, { ph: 'Chức vụ...' }) +
      truong('Vai trò trong đoàn', m.vt, { bb: 1, ds: VAI_TRO }) + truong('Đơn vị công tác', m.dv, { ph: 'Đơn vị...' }) + truong('Số điện thoại', m.sdt, { so: 1, ph: 'Số điện thoại...' }),
      duoi: btn('Lưu thành viên', 'f'),
      bam: [['.sh-f .btn', null, function () {
        if (!MB.kiem(d)) return;
        var sdt = doc(d, 'Số điện thoại');
        if (sdt && !/^(0|\+)\d{7,14}$/.test(sdt)) return loi(d, 'Số điện thoại', 'Số điện thoại không hợp lệ (độ dài 8-15 ký tự, bắt đầu bằng 0 hoặc +)');
        var v = { ten: doc(d, 'Họ và tên'), cv: doc(d, 'Chức vụ'), vt: doc(d, 'Vai trò trong đoàn'), dv: doc(d, 'Đơn vị công tác'), sdt: sdt };
        MB.tt.doan14 = doanDang().slice(); if (i >= 0) MB.tt.doan14[i] = v; else MB.tt.doan14.push(v);
        MB.dong(); MB.ve();
      }]] });
  }
  var GHI_B = [
    ['Căn cứ: MH03 bước 1. Số hiệu tự sinh theo Quy tắc chung số 8 (KH-KT hoặc KH-TD, năm, số thứ tự 03 chữ số), sinh lại khi đổi Loại hoạt động hoặc Năm kế hoạch ở lần thêm mới.',
      'Ngày ban hành kế hoạch sau ngày hiện tại: MSG-ERR-VAL-008. Thiếu trường bắt buộc: MSG-ERR-VAL-001 dưới ô.'],
    ['Căn cứ: MH03 bước 2. Phạm vi địa bàn chọn nhiều, có Chọn tất cả, Bỏ chọn tất cả; Loại đối tượng chọn ít nhất 01.',
      'Trường căn cứ pháp lý đổi theo Loại hoạt động đã chọn ở bước 1. Thời gian dự kiến bắt đầu lớn hơn kết thúc: MSG-ERR-VAL-007; Số lượng đơn vị dự kiến là số nguyên từ 1.'],
    ['Căn cứ: MH03 bước 3. Thêm, sửa thành viên trong bảng trượt; Số điện thoại sai: MSG-ERR-VAL-003; xóa thành viên không hỏi xác nhận.',
      'Kiểm tra chuyên ngành chưa có Trưởng đoàn: «Nghiệp vụ Kiểm tra chuyên ngành bắt buộc có tối thiểu 1 Trưởng đoàn công tác.».'],
    ['Căn cứ: MH03 bước 4. Tệp tối đa 20MB; Văn bản kế hoạch chính thức, Quyết định thành lập đoàn kiểm tra (chỉ khi Kiểm tra chuyên ngành) chỉ nhận .pdf (MSG-ERR-FILE-001, MSG-ERR-FILE-004).',
      'Lưu & Hoàn thành: kiểm cả 04 bước, mở bước đầu có lỗi; hợp lệ báo «Tạo mới kế hoạch thành công.» hoặc «Cập nhật kế hoạch thành công.» rồi mở II.14-02.']
  ];
  function manBuocKh(j) {
    var bam = [];
    if (j) bam.push(['.nv-l, .nv-b', '?', function () { luiKh(j); }, 'Nút lùi', MA_B[j - 1] + ' bước trước, giữ dữ liệu'], ['.bb .btn', 'Quay lại', function () { luiKh(j); }, '«Quay lại»', MA_B[j - 1] + ' bước trước, giữ dữ liệu']);
    if (j === 1) bam.push(['.o-tinh .ip', null, function (el) { chonNhieu(el, 'Phạm vi địa bàn (Tỉnh/Thành)', TINH, true); }, 'Ô Phạm vi địa bàn', 'bảng chọn nhiều tỉnh, thành phố']);
    if (j === 2) bam.push(
      ['.tv-x', '?', function (el) { var i = [].indexOf.call(MB.scr().querySelectorAll('.tv-x'), el); MB.tt.doan14 = doanDang().slice(); MB.tt.doan14.splice(i, 1); MB.ve(); }, 'Biểu tượng xóa thành viên', 'xóa ngay, không hỏi'],
      ['.tv-r', '?', function (el) { moThanhVien([].indexOf.call(MB.scr().querySelectorAll('.tv-r'), el)); }, 'Dòng thành viên', 'bảng sửa thành viên'],
      ['.btn-de', null, function () { moThanhVien(-1); }, '«Thêm thành viên»', 'bảng thêm thành viên']);
    bam.push(['.bb .btn', 'Lưu nháp', function () { luuKh(false); }, '«Lưu nháp»', 'kiểm định dạng 04 bước, lưu, ở lại bước đang mở']);
    if (j < BUOC.length - 1) bam.push(['.bb .btn', 'Tiếp tục', function () { tiepKh(j); }, '«Tiếp tục»', 'kiểm tra bước rồi sang ' + MA_B[j + 1]]);
    else bam.push(['.bb .btn', 'Lưu & Hoàn thành', function () { luuKh(true); }, '«Lưu & Hoàn thành»', 'kiểm 04 bước rồi mở II.14-02']);
    return { ma: MA_B[j], ten: 'Thêm mới, cập nhật kế hoạch - Bước ' + (j + 1) + ': ' + BUOC[j], uc: '', cha: j ? MA_B[j - 1] : 'II.14-01',
      ghi: GHI_B[j].concat(j ? [] : ['Form 04 bước đi tuần tự: mỗi bước một màn, «Tiếp tục» kiểm trường bắt buộc rồi sang bước sau, «Quay lại» về bước trước và giữ dữ liệu đã nhập; «Lưu nháp» có ở cả 04 bước, chỉ kiểm định dạng: «Đã lưu nháp kế hoạch thành công (Trạng thái Dự thảo).» hoặc MSG-SUC-SYS-002.']),
      ve: veBuocKh(j), bam: bam,
      sau: j ? null : function (scr) {
        var b = scr.querySelector('.body');
        b.addEventListener('mb-doi', function (e) {
          var fl = e.target && e.target.closest ? e.target.closest('.fl') : null; if (!fl || !fl.querySelector('.fl-n') || MB.tt.sua14) return;
          var ten = fl.querySelector('.fl-n').firstChild.textContent.replace('*', '').trim();
          if (ten === 'Loại hoạt động' || ten === 'Năm kế hoạch') datGt(b, 'Số hiệu kế hoạch', soMoi(dsKh(MB.tt), doc(b, 'Loại hoạt động'), doc(b, 'Năm kế hoạch')));
        });
      } };
  }

  /* ---------- II.14-07 Tiến độ thực hiện ---------- */
  function theDot(d, i) {
    var m = MAU_DOT[d.tt];
    return '<div class="card vien v-' + m + '" data-i="' + i + '"><div class="hs-1"><span class="hs-p">' + d.loai + ' · ' + d.diaBan + '</span>' + tg2(d.tt, m) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + d.ten + '</div><div class="hs-p">Dự kiến: ' + (d.dkBd || '-') + ' — ' + (d.dkKt || '-') + '</div>' +
      '<div class="hs-p">Thực tế: ' + ngayTt(d) + '</div><div class="hs-p">Phụ trách: ' + (d.pt ? d.pt.replace(/ \(.*\)$/, '') : '-') + (d.kq ? ' · Đã có kết quả' : '') + '</div>' +
      (d.tt === 'Hoãn' && d.dkLai ? '<div class="hs-p">Dự kiến thực hiện lại: ' + d.dkLai + '</div>' : '') + '</div>';
  }
  function veTienDo(tt) {
    var k = khDang(tt), dem = function (t) { return k.dot.filter(function (d) { return t.indexOf(d.tt) >= 0; }).length; };
    return khung({ nav: nav({ tieuDe: 'Tiến độ thực hiện', lui: 'Chi tiết' }),
      body: '<div class="hs-p" style="margin:10px 0 0">Cập nhật tiến độ đợt của kế hoạch: <b>' + k.ma + '</b> — ' + k.ten + '</div>' +
        oSo3([['Tổng đơn vị', k.dot.length, '#2563EB'], ['Hoàn thành', dem(['Hoàn thành']), '#059669'], ['Đang thực hiện', dem(['Đang thực hiện']), '#0369A1'], ['Chưa thực hiện', dem(['Chưa thực hiện']), '#6B7280'], ['Hoãn/Hủy', dem(['Hoãn', 'Hủy']), '#D97706']]) +
        (k.dot.length ? k.dot.map(theDot).join('') : trongKq('Chưa gán đơn vị thực hiện nào cho kế hoạch này. Chọn «Thêm đơn vị KT/TD» để bắt đầu.', 'fa-building-circle-exclamation')),
      duoi: btn('Xuất file tiến độ', 't') + btn('Thêm đơn vị KT/TD', 'f') });
  }
  function menuDot(i) {
    var k = khDang(MB.tt), d = k.dot[i], ds = [['Sửa tiến độ', 'fa-pen-to-square', function () { MB.tt.iDot14 = i; MB.tt.sua14 = 1; MB.xoaGt('II.14-08'); MB.di('II.14-08'); }]];
    if (d.kq) ds.push(['Xem kết quả', 'fa-square-poll-vertical', function () { MB.tt.iDot14 = i; MB.di('II.14-11'); }]);
    else if (d.tt === 'Hoàn thành') ds.push(['Thêm kết quả', 'fa-plus', function () { MB.tt.iDot14 = i; MB.tt.sua14 = 0; MB.xoaGt('II.14-10'); MB.di('II.14-10'); }]);
    ds.push(['Xóa đợt', 'fa-trash', function () {
      MB.hoi('Xóa đợt', 'Bạn có chắc chắn muốn xóa đợt thực hiện này?', [['Hủy bỏ'], ['Đồng ý', 'do', function () { doi(function (l) { l[MB.tt.iKh14 || 0].dot.splice(i, 1); }); MB.bao('Đã xóa đợt thực hiện.'); veLai(); }]]);
    }, 'do']);
    MB.hanhDong(d.ten, ds);
  }

  /* ---------- II.14-08 Thêm, cập nhật đợt ---------- */
  function veFormDot(tt) {
    var k = khDang(tt), sua = !!tt.sua14 && k.dot.length, d = sua ? k.dot[tt.iDot14 || 0] : null;
    function g(x, md) { return d ? (d[x] || '') : (md || ''); }
    var pt = ['-- Chọn người phụ trách --'].concat(k.doan.map(function (m) { return m.ten + ' (' + m.vt + ')'; }));
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật tiến độ đợt thực hiện' : 'Thêm đơn vị kiểm tra / theo dõi', lui: 'Tiến độ' }),
      body: '<div class="hs-p" style="margin:10px 0 4px">Kế hoạch: <b>' + k.ma + '</b></div>' + muc('Đơn vị được kiểm tra / theo dõi', 'fa-building') +
        truong('Tên đơn vị được KT/TD', g('ten'), { bb: 1, ph: 'Tên cơ quan, đơn vị, tổ chức...' }) + truong('Loại đơn vị', g('loai', LOAI_DV[0]), { bb: 1, ds: LOAI_DV }) +
        truong('Địa bàn (Tỉnh/Thành)', g('diaBan', k.diaBan[0] || ''), { bb: 1, ds: k.diaBan.length ? k.diaBan : TINH }) + truong('Địa chỉ cụ thể', g('diaChi'), { ph: 'Nhập địa chỉ cơ quan...' }) +
        muc('Thời gian và tình trạng', 'fa-calendar-days') +
        truong('Ngày dự kiến bắt đầu', g('dkBd', k.bd), { ngay: 1 }) + truong('Ngày dự kiến kết thúc', g('dkKt', k.kt), { ngay: 1 }) +
        truong('Ngày thực tế bắt đầu', g('ttBd'), { ngay: 1 }) + truong('Ngày thực tế kết thúc', g('ttKt'), { ngay: 1 }) +
        truong('Tình trạng thực hiện', g('tt', 'Chưa thực hiện'), { bb: 1, ds: TT_DOT }) + truong('Người phụ trách đợt', g('pt'), { ds: pt, ph: 'Chọn người phụ trách' }) +
        '<div class="dk-ly">' + truong('Lý do hoãn / hủy', g('lyDo'), { bb: 1, cao: 1, ph: 'Mô tả lý do hoãn hoặc hủy đợt kiểm tra...' }) + '</div>' +
        '<div class="dk-hoan">' + truong('Ngày dự kiến thực hiện lại', g('dkLai'), { ngay: 1 }) + '</div>' +
        truong('Ghi chú tiến độ', g('ghi'), { cao: 1, ph: 'Nhập ghi chú...' }) +
        (sua ? '<div class="gh">Lịch sử thay đổi tình trạng</div>' + (d.ls && d.ls.length ? '<div class="card tl">' + d.ls.slice().reverse().map(function (h) {
          return '<div class="tl-i"><span class="tl-d"></span><div><div class="hs-l"><b>' + h.cu + '</b> → <b>' + h.moi + '</b></div><div class="hs-p">' + h.ng + ' · ' + h.tg + '</div></div></div>';
        }).join('') + '</div>' : '<div class="hs-p" style="padding:0 16px">Chưa có thay đổi tình trạng.</div>') : ''),
      duoi: btn('Hủy bỏ', 't') + btn('Lưu', 'f', 'fa-floppy-disk') });
  }
  function luuDot() {
    var b = MB.scr().querySelector('.body');
    if (!MB.kiem()) return;
    var v = { ten: doc(b, 'Tên đơn vị được KT/TD'), loai: doc(b, 'Loại đơn vị'), diaBan: doc(b, 'Địa bàn (Tỉnh/Thành)'), diaChi: doc(b, 'Địa chỉ cụ thể'), dkBd: doc(b, 'Ngày dự kiến bắt đầu'),
      dkKt: doc(b, 'Ngày dự kiến kết thúc'), ttBd: doc(b, 'Ngày thực tế bắt đầu'), ttKt: doc(b, 'Ngày thực tế kết thúc'), tt: doc(b, 'Tình trạng thực hiện'), pt: doc(b, 'Người phụ trách đợt'), ghi: doc(b, 'Ghi chú tiến độ') };
    if (v.pt === '-- Chọn người phụ trách --') v.pt = '';
    v.lyDo = v.tt === 'Hoãn' || v.tt === 'Hủy' ? doc(b, 'Lý do hoãn / hủy') : ''; v.dkLai = v.tt === 'Hoãn' ? doc(b, 'Ngày dự kiến thực hiện lại') : '';
    if (v.dkBd && v.dkKt && so(v.dkBd) > so(v.dkKt)) return loi(b, 'Ngày dự kiến bắt đầu', 'Từ ngày không được lớn hơn Đến ngày');
    if (v.ttBd && so(v.ttBd) > so(NAY)) return loi(b, 'Ngày thực tế bắt đầu', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (v.ttKt && so(v.ttKt) > so(NAY)) return loi(b, 'Ngày thực tế kết thúc', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (v.ttBd && v.ttKt && so(v.ttBd) > so(v.ttKt)) return loi(b, 'Ngày thực tế bắt đầu', 'Từ ngày không được lớn hơn Đến ngày');
    var sua = !!MB.tt.sua14 && khDang(MB.tt).dot.length;
    doi(function (l) {
      var k = l[MB.tt.iKh14 || 0];
      if (sua) { var cu = k.dot[MB.tt.iDot14 || 0]; v.ls = (cu.ls || []).slice(); if (cu.tt !== v.tt) v.ls.push(ls(cu.tt, v.tt, NAY + ' ' + gio())); k.dot[MB.tt.iDot14 || 0] = Object.assign({}, cu, v); }
      else { v.ls = v.tt !== 'Chưa thực hiện' ? [ls('Chưa thực hiện', v.tt, NAY + ' ' + gio())] : []; k.dot.push(v); }
    });
    MB.bao(sua ? 'Cập nhật tiến độ đợt thành công.' : 'Thêm mới đợt thành công.'); MB.di('II.14-07');
  }

  /* ---------- II.14-09 Danh sách kết quả ---------- */
  function locKq(tt) { return tt.lockq14 || {}; }
  function veDsKq(tt) {
    var k = khDang(tt), l = locKq(tt), all = dsKq(k), ds = all.filter(function (x) { return (!l.dg || x.kq.dg === l.dg) && (!l.xl || x.kq.ttXl === l.xl); });
    var ch = ['Tất cả'].concat(LOC_XL), soKl = k.loai === LOAI_HD[0] ? 'Số kết luận' : 'Số báo cáo';
    return khung({ nav: nav({ tieuDe: 'Kết quả thực hiện', lui: 'Chi tiết', phai: nutLoc() }),
      body: '<div class="hs-p" style="margin:10px 0 0">Kết quả kiểm tra / theo dõi của kế hoạch: <b>' + k.ma + '</b> — ' + k.ten + '</div>' +
        oSo3([['Đã báo cáo (đợt)', ds.length, '#2563EB'], ['Đạt yêu cầu / Tốt', ds.filter(function (x) { return x.kq.dg === 'Tốt' || x.kq.dg === 'Nghiêm túc'; }).length, '#059669'],
          ['Tổng sai phạm (vụ)', ds.reduce(function (s, x) { return s + (+x.kq.soSp || 0); }, 0), '#DC2626']]) +
        chips(ch, Math.max(0, ch.indexOf(l.xl || 'Tất cả'))).replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"') +
        (l.dg ? ghiNho('<i class="fa-solid fa-filter"></i> Đánh giá: ' + l.dg + ' · <span class="lk">Xóa bộ lọc</span>') : '') +
        (!all.length ? trongKq('Chưa nhập kết quả nào cho kế hoạch này. Chọn «Thêm kết quả» để bắt đầu.', 'fa-clipboard')
          : ds.length ? ds.map(function (x) {
            var m = MAU_DG[x.kq.dg];
            return '<div class="card vien v-' + m + '" data-i="' + x.i + '"><div class="hs-1"><span class="hs-p">' + x.d.loai + ' · ' + x.d.diaBan + '</span>' + tg2(x.kq.dg, m) + '</div>' +
              '<div class="hs-l" style="font-weight:600">' + x.d.ten + '</div><div class="hs-1" style="margin-top:4px"><span class="hs-p">Sai phạm: <b' + (+x.kq.soSp > 0 ? ' style="color:var(--red)"' : '') + '>' + (x.kq.soSp || 0) + '</b> · ' + soKl + ': ' + (x.kq.soKl || 'Chưa ban hành') + '</span>' +
              tg2(x.kq.ttXl, MAU_XL[x.kq.ttXl]) + '</div></div>';
          }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      duoi: btn('Kết xuất', 't', 'fa-file-export') + btn('Thêm kết quả', 'f', 'fa-plus') });
  }

  /* ---------- II.14-10 Thêm, cập nhật kết quả ---------- */
  function dvChoKq(k, giu) { return k.dot.map(function (d, i) { return { d: d, i: i }; }).filter(function (x) { return x.d.tt === 'Hoàn thành' && (!x.d.kq || x.i === giu); }); }
  function veFormKq(tt) {
    var k = khDang(tt), kt = k.loai === LOAI_HD[0], sua = !!tt.sua14 && k.dot[tt.iDot14 || 0] && k.dot[tt.iDot14 || 0].kq, d = sua ? k.dot[tt.iDot14 || 0] : (tt.iDot14 !== undefined && k.dot[tt.iDot14] && !k.dot[tt.iDot14].kq ? k.dot[tt.iDot14] : null);
    var q = sua ? d.kq : {}, dv = dvChoKq(k, sua ? tt.iDot14 : -1).map(function (x) { return x.d.ten; }), t = q.tep || {};
    function g(x, md) { return q[x] !== undefined && q[x] !== '' ? String(q[x]) : (md || ''); }
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật kết quả' : 'Thêm mới kết quả', lui: 'Kết quả' }),
      body: muc('Kết quả kiểm tra / theo dõi chính', 'fa-clipboard-check') +
        truong('Đơn vị được kiểm tra / theo dõi', d ? d.ten : '', sua ? { bb: 1, chiDoc: 1 } : { bb: 1, ds: dv.length ? dv : ['-- Chọn đơn vị (Đã hoàn thành đợt) --'], ph: 'Chọn đơn vị (Đã hoàn thành đợt)' }) +
        truong('Từ ngày (thực tế)', g('tu', d ? d.ttBd || d.dkBd : ''), { ngay: 1 }) + truong('Đến ngày (thực tế)', g('den', d ? d.ttKt || d.dkKt : ''), { ngay: 1 }) +
        truong('Đánh giá tổng thể', g('dg', DG[k.loai][0]), { bb: 1, ds: DG[k.loai] }) +
        truong('Số văn bản / giao dịch được kiểm tra', g('soVb', '0'), { so: 1 }) + truong('Số tồn tại, sai phạm phát hiện', g('soSp', '0'), { so: 1 }) +
        truong('Nội dung tồn tại, sai phạm', g('ndSp'), { cao: 1, ph: 'Mô tả cụ thể các sai phạm...' }) + truong('Nguyên nhân sai phạm', g('nn'), { cao: 1, ph: 'Nguyên nhân khách quan và chủ quan...' }) +
        muc('Kiến nghị & Xử lý', 'fa-gavel') +
        truong('Kiến nghị với đơn vị được kiểm tra / theo dõi', g('knDv'), { cao: 1, ph: 'Nội dung kiến nghị khắc phục gửi đơn vị...' }) + truong('Kiến nghị với cơ quan cấp trên', g('knCt'), { cao: 1, ph: 'Kiến nghị cơ chế, chính sách...' }) +
        nhomCk('Hình thức xử lý', HT_XL[k.loai], q.ht || [], 0, 'o-ht') +
        truong('Thời hạn khắc phục', g('hanKp'), { ngay: 1 }) + truong('Trạng thái xử lý', g('ttXl', 'Chưa xử lý'), { bb: 1, ds: TT_XL }) + truong('Ghi chú xử lý', g('ghiXl'), { cao: 1, ph: 'Ghi chú chi tiết xử lý...' }) +
        muc(kt ? 'Văn bản kết luận' : 'Báo cáo theo dõi', 'fa-file-signature') +
        truong(kt ? 'Số kết luận kiểm tra' : 'Số báo cáo theo dõi', g('soKl'), { ph: 'Số hiệu văn bản...', goiY: 'Bắt buộc khi chọn Lưu.' }) + truong('Ngày ký văn bản', g('ngayKy'), { ngay: 1 }) +
        truong('Người ký văn bản', g('nguoiKy', LANH_DAO[0]), { ds: LANH_DAO }) +
        '<div class="tep-kl">' + khoiTep(t.kl || [], 'File văn bản kết luận / báo cáo chính thức', { bb: 1, mot: 1, ghi: 'Bắt buộc khi chọn Lưu. Chọn bản quét hoặc ảnh chụp có chữ ký; 01 tệp .pdf, .jpg, .jpeg, .png, tối đa 20MB.' }).replace(' data-bb="1"', '') + '</div>' +
        khoiTep(t.bb || [], 'File biên bản làm việc', { mot: 1, ghi: '01 tệp .pdf, .doc, .docx, .jpg, .jpeg, .png; tối đa 20MB.' }) + khoiTep(t.khac || [], 'Tài liệu thu thập liên quan khác', { ghi: 'Chọn nhiều tài liệu .pdf, .doc, .docx, .jpg, .jpeg, .png; tối đa 20MB mỗi tệp.' }),
      duoi: btn('Lưu nháp', 't') + btn('Lưu', 'f', 'fa-circle-check') });
  }
  function luuKq(nhap) {
    var b = MB.scr().querySelector('.body'), k = khDang(MB.tt), kt = k.loai === LOAI_HD[0], nhanSo = kt ? 'Số kết luận kiểm tra' : 'Số báo cáo theo dõi';
    var ten = doc(b, 'Đơn vị được kiểm tra / theo dõi'), di = k.dot.map(function (d) { return d.ten; }).indexOf(ten);
    if (!ten || di < 0) return loi(b, 'Đơn vị được kiểm tra / theo dõi', 'Đây là trường bắt buộc');
    if (!nhap && !MB.kiem()) return;
    var tu = doc(b, 'Từ ngày (thực tế)'), den = doc(b, 'Đến ngày (thực tế)'), nk = doc(b, 'Ngày ký văn bản');
    if (tu && den && so(tu) > so(den)) return loi(b, 'Từ ngày (thực tế)', 'Từ ngày không được lớn hơn Đến ngày');
    if (nk && so(nk) > so(NAY)) return loi(b, 'Ngày ký văn bản', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    var tKl = b.querySelector('.tep-kl .khoi-tep');
    if (!nhap) {
      var ok = true;
      if (!doc(b, nhanSo)) ok = loi(b, nhanSo, 'Đây là trường bắt buộc');
      if (!tKl.querySelector('.kt-ds .row')) ok = loiTep(tKl, 'Đây là trường bắt buộc') && ok;
      if (!ok) return;
    }
    var ks = b.querySelectorAll('.khoi-tep');
    var v = { tu: tu, den: den, dg: doc(b, 'Đánh giá tổng thể'), soVb: doc(b, 'Số văn bản / giao dịch được kiểm tra'), soSp: doc(b, 'Số tồn tại, sai phạm phát hiện'), ndSp: doc(b, 'Nội dung tồn tại, sai phạm'),
      nn: doc(b, 'Nguyên nhân sai phạm'), knDv: doc(b, 'Kiến nghị với đơn vị được kiểm tra / theo dõi'), knCt: doc(b, 'Kiến nghị với cơ quan cấp trên'), ht: tick(b.querySelector('.o-ht')),
      hanKp: doc(b, 'Thời hạn khắc phục'), ttXl: doc(b, 'Trạng thái xử lý'), ghiXl: doc(b, 'Ghi chú xử lý'), soKl: doc(b, nhanSo), ngayKy: nk, nguoiKy: doc(b, 'Người ký văn bản'),
      tep: { kl: tepCua(ks[0]), bb: tepCua(ks[1]), khac: tepCua(ks[2]) } };
    doi(function (l) { l[MB.tt.iKh14 || 0].dot[di].kq = v; });
    MB.tt.iDot14 = di;
    MB.bao(nhap ? 'Lưu nháp kết quả thành công.' : 'Lưu kết quả thành công.');
    MB.di('II.14-09');
  }

  /* ---------- II.14-11 Chi tiết kết quả ---------- */
  function veCtKq(tt) {
    var k = khDang(tt), ds = dsKq(k), x = ds.filter(function (y) { return y.i === tt.iDot14; })[0] || ds[0];
    if (!x) return khung({ nav: nav({ tieuDe: 'Chi tiết kết quả', lui: 'Kết quả' }), body: trongKq('Kế hoạch chưa có kết quả.', 'fa-clipboard') });
    var q = x.kq, kt = k.loai === LOAI_HD[0], t = q.tep || {}, tep = (t.kl || []).concat(t.bb || [], t.khac || []);
    return khung({ nav: nav({ tieuDe: 'Chi tiết kết quả', lui: 'Kết quả', phai: nutThem() }),
      body: theTT2({ tt: q.dg, ma: x.d.ten, phu: 'Thời gian thực tế: ' + (q.tu || '-') + ' - ' + (q.den || '-'), ic: 'fa-clipboard-check' }, MAU_DG[q.dg]) +
        nhomKv('Thông tin kết quả chính', [kv('Đơn vị', x.d.ten), kv('Thời gian thực tế', (q.tu || '-') + ' - ' + (q.den || '-')), kv('Đánh giá tổng thể', tg2(q.dg, MAU_DG[q.dg])),
          kv('Số VB kiểm tra', (q.soVb || 0) + ' văn bản'), kv('Số sai phạm phát hiện', '<b style="color:var(--red)">' + (q.soSp || 0) + '</b>'), kv2('Nội dung sai phạm', q.ndSp), kv2('Nguyên nhân', q.nn)]) +
        nhomKv('Kiến nghị & Xử lý', [kv2('Kiến nghị đơn vị', q.knDv), kv2('Kiến nghị cấp trên', q.knCt), kv2('Hình thức xử lý', (q.ht || []).join(', ')), kv('Thời hạn khắc phục', q.hanKp || 'Không yêu cầu'),
          kv('Trạng thái xử lý', tg2(q.ttXl, MAU_XL[q.ttXl])), kv2('Ghi chú xử lý', q.ghiXl)]) +
        nhomKv('Văn bản & Đính kèm', [kv(kt ? 'Số kết luận kiểm tra' : 'Số báo cáo theo dõi', q.soKl || 'Chưa có'), kv('Ngày ký / Người ký', (q.ngayKy || '-') + ' — ' + (q.nguoiKy ? q.nguoiKy.replace(/ - .*$/, '') : 'chưa ký'))]) +
        '<div style="height:12px"></div>' + khoiTep(tep, 'Tài liệu đính kèm', { chiXem: 1, ghi: tep.length ? '' : 'Không có tài liệu đính kèm' }),
      duoi: btn('In kết luận', 't', 'fa-print') + btn('Chỉnh sửa', 'f', 'fa-pen') });
  }

  MB.phan({
    ma: 'II.14', ten: 'Quản lý kiểm tra và theo dõi thi hành pháp luật',
    uc: [['UC369', 'Cập nhật tiến độ kiểm tra chuyên ngành về đăng ký BPBĐ'], ['UC370', 'Quản lý kết quả kiểm tra chuyên ngành về đăng ký BPBĐ'], ['UC371', 'Tra cứu thông tin kiểm tra chuyên ngành về đăng ký BPBĐ'],
      ['UC372', 'Cập nhật tiến độ theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'], ['UC373', 'Quản lý kết quả theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'],
      ['UC374', 'Tra cứu thông tin theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ']],
    nguon: ['SRS Quản lý kiểm tra và theo dõi thi hành pháp luật (MH01 đến MH08, Quy tắc chung 1 đến 13)', 'Website quản trị: quan_ly_kiem_tra_theo_doi.html'],
    ghi: ['Một bộ màn dùng chung cho hai loại hoạt động «Kiểm tra chuyên ngành» (UC369 đến UC371) và «Theo dõi thi hành PL» (UC372 đến UC374); nhãn, thang đánh giá và hình thức xử lý đổi theo loại hoạt động của kế hoạch.',
      'Cần BA xác nhận: danh sách UC v4 mục II không có UC lập kế hoạch (SRS UC224, UC228); bản dựng vẫn có các màn Thêm mới, cập nhật kế hoạch (II.14-03 đến II.14-06) để trọn luồng.',
      'Khác Website: thanh tab 4 tab (Tra cứu tổng hợp, Kế hoạch, Tiến độ thực hiện, Kết quả thực hiện) thay bằng điều hướng giữa các màn; popup MH05 thành màn riêng; dòng phụ danh sách đợt ở lưới MH01 chuyển vào màn Tiến độ.',
      'Danh sách tỉnh, thành phố lấy từ danh mục địa bàn cấp 1; tên trên màn là minh họa.'],
    man: [
      { ma: 'II.14-01', ten: 'Tra cứu tổng hợp kế hoạch kiểm tra, theo dõi', uc: 'UC371, UC374', cha: 'TC-04',
        ghi: ['Căn cứ: MH01. Lọc nhanh theo Loại hoạt động (nhãn rút gọn «Kiểm tra», «Theo dõi»); bộ lọc đủ: Từ khóa, Năm kế hoạch (bắt buộc, mặc định năm hiện tại), Trạng thái kế hoạch, Địa bàn (chọn nhiều), Loại đối tượng, Tình trạng thực hiện đợt, Trạng thái xử lý, Đánh giá kết quả, Từ ngày (mặc định lùi 02 tháng), Đến ngày (mặc định ngày hiện tại).',
          '06 ô số: Tổng kế hoạch, Đang thực hiện, Hoàn thành, Tổng đơn vị, Tổng sai phạm, Chờ xử lý/Quá hạn (Quy tắc chung số 6).',
          'Tìm kiếm: báo «Tìm thấy <n> kế hoạch phù hợp.»; Từ ngày lớn hơn Đến ngày báo MSG-ERR-VAL-007. Thiết lập lại: «Đã thiết lập lại bộ lọc.».',
          'Kết xuất Excel: chọn kế hoạch trong bảng; chưa chọn báo «Vui lòng chọn ít nhất 1 kế hoạch để kết xuất.»; hợp lệ báo «Đã xuất excel danh sách cho <n> kế hoạch được chọn.».',
          'Thẻ kế hoạch có thanh tiến độ theo Quy tắc chung số 7 (số đợt Hoàn thành trên tổng số đợt).'],
        ve: veTraCuu,
        bam: [
          ['.nv-r .ni:first-child', null, function () { moFormKh(false); }, 'Nút «+»', 'II.14-03 Thêm mới kế hoạch'],
          ['.nv-r .ni:last-child', null, moLoc, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.lk', 'Thiết lập lại', function () { MB.tt.loc14 = null; MB.tt.loai14 = ''; veLai(); MB.bao('Đã thiết lập lại bộ lọc.'); }, '«Thiết lập lại»'],
          ['.lk', '~Kết xuất Excel', moXuat, '«Kết xuất Excel»', 'bảng chọn kế hoạch'],
          ['.card.vien', '?', function (el) { MB.tt.iKh14 = +el.dataset.i; MB.di('II.14-02'); }, 'Thẻ kế hoạch', 'II.14-02 Chi tiết kế hoạch']
        ],
        sau: function (scr) { scr.querySelector('.body .seg').addEventListener('mb-doi', function (e) { MB.tt.loai14 = ['', LOAI_HD[0], LOAI_HD[1]][e.detail]; veLai(); }); } },

      { ma: 'II.14-02', ten: 'Chi tiết kế hoạch', uc: 'UC371, UC374', cha: 'II.14-01',
        ghi: ['Căn cứ: MH02. Bốn phần: A Thông tin chung (kèm Thành phần đoàn; chưa có thì ghi «Chưa gán thành viên đoàn»), B Tiến độ thực hiện, C Kết quả thực hiện kèm phân bố đánh giá, D Tài liệu đính kèm («Không có tài liệu đính kèm»).',
          'Nút Cập nhật tiến độ mở MH04; Xem kết quả mở MH06. Menu «…»: Chỉnh sửa kế hoạch (MH03), In kế hoạch, Xóa kế hoạch.',
          'Xóa: hỏi «Bạn có chắc chắn muốn xóa kế hoạch này cùng tất cả tiến độ đợt và kết quả đi kèm?», Đồng ý thì xóa cả đợt và kết quả, báo «Đã xóa kế hoạch thành công.».'],
        ve: veCtKh,
        bam: [
          ['.nv-r .ni', null, menuKh, 'Nút «…»', 'Chỉnh sửa, In, Xóa kế hoạch'],
          ['.bb .btn', 'Xem kết quả', function () { MB.tt.lockq14 = {}; MB.di('II.14-09'); }, '«Xem kết quả»', 'II.14-09 Kết quả thực hiện'],
          ['.bb .btn', 'Cập nhật tiến độ', 'II.14-07']
        ] },

      manBuocKh(0), manBuocKh(1), manBuocKh(2), manBuocKh(3),

      { ma: 'II.14-07', ten: 'Cập nhật tiến độ thực hiện', uc: 'UC369, UC372', cha: 'II.14-02',
        ghi: ['Căn cứ: MH04. Dải tiến độ chung 05 số: Tổng đơn vị, Hoàn thành, Đang thực hiện, Chưa thực hiện, Hoãn/Hủy. Mỗi đợt một thẻ: loại đơn vị, địa bàn, ngày dự kiến, ngày thực tế («Chưa diễn ra», «đang thực hiện»), tình trạng, người phụ trách.',
          'Bấm thẻ mở menu: Sửa tiến độ (MH05), Xem kết quả hoặc Thêm kết quả (đợt Hoàn thành), Xóa đợt («Bạn có chắc chắn muốn xóa đợt thực hiện này?», xong báo «Đã xóa đợt thực hiện.»; xóa cả kết quả của đợt).',
          'Xuất file tiến độ: chưa có đợt báo MSG-WRN-SYS-001; hợp lệ báo «Đã xuất excel bảng tiến độ của kế hoạch hiện tại.».'],
        ve: veTienDo,
        bam: [
          ['.card.vien', '?', function (el) { menuDot(+el.dataset.i); }, 'Thẻ đợt', 'menu Sửa tiến độ, Xem kết quả, Xóa đợt'],
          ['.bb .btn', 'Xuất file tiến độ', function () { if (!khDang(MB.tt).dot.length) MB.bao('Không có dữ liệu để xuất Excel.'); else MB.bao('Đã xuất excel bảng tiến độ của kế hoạch hiện tại.'); }, '«Xuất file tiến độ»'],
          ['.bb .btn', 'Thêm đơn vị KT/TD', function () { MB.tt.sua14 = 0; MB.xoaGt('II.14-08'); MB.di('II.14-08'); }, '«Thêm đơn vị KT/TD»', 'II.14-08 Thêm đơn vị']
        ] },

      { ma: 'II.14-08', ten: 'Thêm, cập nhật đơn vị kiểm tra, theo dõi (đợt)', uc: 'UC369, UC372', cha: 'II.14-07',
        ghi: ['Căn cứ: MH05 (Website là popup). Mặc định thêm mới: Loại đơn vị «VPĐK đất đai», Địa bàn là tỉnh đầu tiên của kế hoạch, ngày dự kiến theo thời gian dự kiến của kế hoạch, Tình trạng «Chưa thực hiện».',
          'Người phụ trách đợt chọn từ thành viên đoàn, dạng «Họ tên (Vai trò)». Lý do hoãn / hủy hiện và bắt buộc khi Hoãn hoặc Hủy; Ngày dự kiến thực hiện lại hiện khi Hoãn.',
          'Lưu: MSG-ERR-VAL-001; cặp ngày sai MSG-ERR-VAL-007; ngày thực tế sau hôm nay MSG-ERR-VAL-008. Hợp lệ: «Thêm mới đợt thành công.» hoặc «Cập nhật tiến độ đợt thành công.»; đổi tình trạng thì ghi một dòng lịch sử (Quy tắc chung số 4).'],
        ve: veFormDot,
        bam: [['.bb .btn', 'Hủy bỏ', 'lui'], ['.bb .btn', 'Lưu', luuDot, '«Lưu»', 'kiểm tra rồi về II.14-07']],
        sau: function (scr) {
          var b = scr.querySelector('.body');
          function cn() { var t = doc(b, 'Tình trạng thực hiện'); hien(b, '.dk-ly', t === 'Hoãn' || t === 'Hủy'); hien(b, '.dk-hoan', t === 'Hoãn'); }
          b.addEventListener('mb-doi', cn); cn();
        } },

      { ma: 'II.14-09', ten: 'Danh sách kết quả thực hiện', uc: 'UC370, UC373', cha: 'II.14-02',
        ghi: ['Căn cứ: MH06. Dải tóm tắt: Đã báo cáo (đợt), Đạt yêu cầu / Tốt (Tốt hoặc Nghiêm túc), Tổng sai phạm (vụ), tính theo kết quả đang hiển thị.',
          'Lọc nhanh Trạng thái xử lý bằng hàng chip; nút bộ lọc có thêm Lọc Đánh giá theo thang của loại hoạt động.',
          'Chưa có kết quả: «Chưa nhập kết quả nào cho kế hoạch này…»; lọc không có kết quả: MSG-INF-SYS-001.',
          'Báo cáo tổng hợp (Word): chưa có kết quả báo MSG-WRN-SYS-002; hợp lệ báo «Đang tạo báo cáo tổng hợp chuẩn Bộ Tư pháp định dạng DOCX...» rồi MSG-SUC-SYS-005. Kết xuất Excel: «Đã kết xuất Excel danh sách kết quả.».',
          'Thêm kết quả: chỉ cho đợt Hoàn thành chưa có kết quả; không còn đợt nào thì báo «Không có đơn vị đã hoàn thành đợt để thêm kết quả.» (Cần BA xác nhận câu thông báo).'],
        ve: veDsKq,
        bam: [
          ['.nv-r .ni', null, function () {
            var k = khDang(MB.tt), l = locKq(MB.tt), d;
            d = MB.bang({ tieuDe: 'Lọc kết quả', noiDung: truong('Lọc Đánh giá', l.dg || '-- Lọc Đánh giá --', { ds: ['-- Lọc Đánh giá --'].concat(DG[k.loai]) }) + truong('Lọc Trạng thái xử lý', l.xl || '-- Lọc Trạng thái xử lý --', { ds: ['-- Lọc Trạng thái xử lý --'].concat(LOC_XL) }),
              duoi: btn('Xóa bộ lọc', 't') + btn('Áp dụng', 'f'),
              bam: [['.sh-f .btn', 'Xóa bộ lọc', function () { MB.tt.lockq14 = {}; MB.dong(); veLai(); }],
                ['.sh-f .btn', 'Áp dụng', function () { var dg = doc(d, 'Lọc Đánh giá'), xl = doc(d, 'Lọc Trạng thái xử lý'); MB.tt.lockq14 = { dg: dg.indexOf('--') === 0 ? '' : dg, xl: xl.indexOf('--') === 0 ? '' : xl }; MB.dong(); veLai(); }]] });
          }, 'Nút bộ lọc', 'bảng Lọc Đánh giá, Lọc Trạng thái xử lý'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.lockq14 = {}; veLai(); }, '«Xóa bộ lọc»'],
          ['.card.vien', '?', function (el) { MB.tt.iDot14 = +el.dataset.i; MB.di('II.14-11'); }, 'Thẻ kết quả', 'II.14-11 Chi tiết kết quả'],
          ['.bb .btn', 'Kết xuất', function () {
            var k = khDang(MB.tt), n = dsKq(k).length;
            MB.hanhDong('Báo cáo, kết xuất', [['Báo cáo tổng hợp (Word)', 'fa-file-word', function () {
              if (!n) { MB.bao('Không có dữ liệu để kết xuất.'); return; }
              MB.bao('Đang tạo báo cáo tổng hợp chuẩn Bộ Tư pháp định dạng DOCX...'); MB.sau(function () { MB.bao('Kết xuất tệp thành công.'); MB.chiaSe('Bao_cao_tong_hop_' + k.ma + '.docx'); }, 1200);
            }], ['Kết xuất Excel', 'fa-file-excel', function () { if (!n) MB.bao('Không có dữ liệu để xuất Excel.'); else MB.bao('Đã kết xuất Excel danh sách kết quả.'); }]]);
          }, '«Kết xuất»', 'Báo cáo tổng hợp (Word), Kết xuất Excel'],
          ['.bb .btn', 'Thêm kết quả', function () {
            if (!dvChoKq(khDang(MB.tt), -1).length) { MB.bao('Không có đơn vị đã hoàn thành đợt để thêm kết quả.'); return; }
            MB.tt.sua14 = 0; MB.tt.iDot14 = undefined; MB.xoaGt('II.14-10'); MB.di('II.14-10');
          }, '«Thêm kết quả»', 'II.14-10 Thêm mới kết quả']
        ],
        sau: function (scr) { scr.querySelector('.body .chips').addEventListener('mb-doi', function (e) { var l = chep(locKq(MB.tt)); l.xl = e.detail ? LOC_XL[e.detail - 1] : ''; MB.tt.lockq14 = l; veLai(); }); } },

      { ma: 'II.14-10', ten: 'Thêm mới, cập nhật kết quả', uc: 'UC370, UC373', cha: 'II.14-09',
        ghi: ['Căn cứ: MH07. Ba nhóm: Kết quả kiểm tra / theo dõi chính; Kiến nghị & Xử lý; Văn bản kết luận / Báo cáo theo dõi. Nhãn, thang Đánh giá tổng thể và Hình thức xử lý theo loại hoạt động (Quy tắc chung số 5).',
          'Đơn vị chỉ gồm đợt Hoàn thành chưa có kết quả; chọn đơn vị thì điền Từ ngày, Đến ngày theo ngày thực tế (thiếu thì ngày dự kiến) của đợt; chế độ sửa khóa ô đơn vị.',
          'Lưu nháp: chỉ bắt buộc đơn vị; «Lưu nháp kết quả thành công.». Lưu: bắt buộc thêm Số kết luận kiểm tra (hoặc Số báo cáo theo dõi) và File văn bản kết luận; «Lưu kết quả thành công.». Ngày ký sau hôm nay: MSG-ERR-VAL-008.'],
        ve: veFormKq,
        bam: [['.bb .btn', 'Lưu nháp', function () { luuKq(true); }, '«Lưu nháp»', 'về II.14-09'], ['.bb .btn', 'Lưu', function () { luuKq(false); }, '«Lưu»', 'về II.14-09']],
        sau: function (scr) {
          var b = scr.querySelector('.body');
          b.addEventListener('mb-doi', function (e) {
            var fl = e.target && e.target.closest ? e.target.closest('.fl') : null; if (!fl || !fl.querySelector('.fl-n') || fl.querySelector('.fl-n').firstChild.textContent.replace('*', '').trim() !== 'Đơn vị được kiểm tra / theo dõi') return;
            var d = khDang(MB.tt).dot.filter(function (x) { return x.ten === doc(b, 'Đơn vị được kiểm tra / theo dõi'); })[0];
            if (d) { datGt(b, 'Từ ngày (thực tế)', d.ttBd || d.dkBd); datGt(b, 'Đến ngày (thực tế)', d.ttKt || d.dkKt); }
          });
        } },

      { ma: 'II.14-11', ten: 'Chi tiết kết quả', uc: 'UC370, UC373', cha: 'II.14-09',
        ghi: ['Căn cứ: MH08. Ba khối: Thông tin kết quả chính; Kiến nghị & Xử lý (không có thời hạn ghi «Không yêu cầu»); Văn bản & Đính kèm (chưa có số ghi «Chưa có»; chưa có người ký ghi «chưa ký»). Bấm tệp để xem, tải.',
          'In kết luận: báo «Đang kết xuất tệp PDF kết luận kiểm tra chuyên ngành...» rồi MSG-SUC-SYS-005 và mở bản xem PDF.',
          'Menu «…»: Tải file kết luận, Xóa kết quả («Bạn có chắc chắn muốn xóa báo cáo kết quả này?», xong báo «Đã xóa báo cáo kết quả.»). Chỉnh sửa mở MH07 ở chế độ sửa.'],
        ve: veCtKq,
        bam: [
          ['.nv-r .ni', '?', function () {
            var k = khDang(MB.tt), i = MB.tt.iDot14 !== undefined && k.dot[MB.tt.iDot14] && k.dot[MB.tt.iDot14].kq ? MB.tt.iDot14 : dsKq(k)[0].i, q = k.dot[i].kq;
            MB.hanhDong(k.dot[i].ten, [['Tải file kết luận', 'fa-download', function () { var t = (q.tep || {}).kl || []; if (!t.length) MB.bao('Kết quả chưa có file văn bản kết luận.'); else MB.chiaSe(t[0][0]); }],
              ['Xóa kết quả', 'fa-trash', function () {
                MB.hoi('Xóa kết quả', 'Bạn có chắc chắn muốn xóa báo cáo kết quả này?', [['Hủy bỏ'], ['Đồng ý', 'do', function () { doi(function (l) { delete l[MB.tt.iKh14 || 0].dot[i].kq; }); MB.bao('Đã xóa báo cáo kết quả.'); MB.di('II.14-09'); }]]);
              }, 'do']]);
          }, 'Nút «…»', 'Tải file, Xóa kết quả'],
          ['.bb .btn', 'In kết luận', function () {
            var k = khDang(MB.tt), ds = dsKq(k), x = ds.filter(function (y) { return y.i === MB.tt.iDot14; })[0] || ds[0];
            MB.bao(k.loai === LOAI_HD[0] ? 'Đang kết xuất tệp PDF kết luận kiểm tra chuyên ngành...' : 'Đang kết xuất tệp PDF báo cáo theo dõi thi hành pháp luật...');
            MB.sau(function () { MB.bao('Kết xuất tệp thành công.'); MB.xemTep('Ket_qua_' + k.ma + '.pdf', { tieuDe: (k.loai === LOAI_HD[0] ? 'KẾT LUẬN KIỂM TRA' : 'BÁO CÁO THEO DÕI') + ' - ' + x.d.ten.toUpperCase(), ky: false }); }, 1200);
          }, '«In kết luận»', 'bản xem PDF'],
          ['.bb .btn', 'Chỉnh sửa', function () { var k = khDang(MB.tt), ds = dsKq(k); if (MB.tt.iDot14 === undefined || !k.dot[MB.tt.iDot14] || !k.dot[MB.tt.iDot14].kq) MB.tt.iDot14 = ds[0].i; MB.tt.sua14 = 1; MB.xoaGt('II.14-10'); MB.di('II.14-10'); }, '«Chỉnh sửa»', 'II.14-10 Cập nhật kết quả']
        ] }
    ]
  });
})();
