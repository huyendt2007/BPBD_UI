/* Phần II.13 Quản lý tham mưu xây dựng văn bản quy phạm pháp luật, chương trình, kế hoạch công tác - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý tham mưu VBQPPL và kế hoạch công tác (Quan_ly_tham_muu_VBQPPL_va_ke_hoach_cong_tac.md):
   UC231, UC232 (Xây dựng VBQPPL), UC233, UC234 (Chương trình, kế hoạch công tác), UC235, UC236 (Rà soát, hệ thống hóa, hợp nhất, pháp điển);
   trang Website quan_ly_tham_muu_cong_tac.html. Mã UC theo danh sách UC v4: UC363 đến UC368.
   Trạng thái dùng trong MB.tt: vb13, kh13, hs13 (danh sách sau khi thêm, sửa, xóa), iVb13, iKh13, iHs13 (bản ghi đang xem),
   sua13 (đang sửa), loc13a, loc13b, loc13c (bộ lọc), nhap13 (giá trị đã nhập ở 6 bước của form hồ sơ, theo nhãn trường). */
(function () {
  var NAY = '22/12/2026', NAM = '2026', TOI = 'Trần Thu Hà';
  var DON_VI = ['Phòng Quản lý nghiệp vụ', 'Phòng Thanh tra pháp chế', 'Phòng Hướng dẫn chuyên môn', 'Phòng Công nghệ thông tin', 'Văn phòng Cục'];
  var CAN_BO = ['Trần Thu Hà', 'Nguyễn Hoàng Nam', 'Phạm Thị Lan', 'Lê Anh Tuấn', 'Đặng Quốc Việt'];
  /* Tab 1 - Xây dựng văn bản QPPL */
  var LOAI_VB = ['Luật', 'Nghị định', 'Thông tư', 'Quyết định', 'Nghị quyết', 'Chỉ thị', 'Thông tư liên tịch', 'Khác'];
  var VAI_TRO = ['Chủ trì soạn thảo', 'Phối hợp soạn thảo'];
  var TT_VB = ['Đang soạn thảo', 'Đang lấy ý kiến', 'Đang thẩm định', 'Đang trình ký', 'Đã ban hành', 'Tạm dừng/Hủy bỏ'];
  var MAU_VB = { 'Đang soạn thảo': 'info', 'Đang lấy ý kiến': 'info', 'Đang thẩm định': 'warn', 'Đang trình ký': 'warn', 'Đã ban hành': 'ok', 'Tạm dừng/Hủy bỏ': 'neu' };
  /* Tab 2 - Chương trình, kế hoạch công tác */
  var TT_KH = ['Chưa thực hiện', 'Đang triển khai', 'Đã hoàn thành', 'Tạm dừng/Hủy bỏ'];
  var MAU_KH = { 'Chưa thực hiện': 'neu', 'Đang triển khai': 'info', 'Đã hoàn thành': 'ok', 'Tạm dừng/Hủy bỏ': 'err' };
  var LOAI_KH = ['Năm', 'Quý', 'Tháng', 'Chuyên đề'];
  /* Tab 3 - Rà soát, hệ thống hóa, hợp nhất, pháp điển */
  var LOAI_TM = ['Rà soát', 'Hệ thống hóa', 'Hợp nhất', 'Pháp điển'];
  var LINH_VUC = ['Giao dịch bảo đảm', 'Bồi thường nhà nước', 'Hộ tịch', 'Thi hành án dân sự', 'Khác'];
  var LOAI_VB3 = ['Luật', 'Nghị định', 'Thông tư', 'Thông tư liên tịch', 'Quyết định', 'Nghị quyết'];
  var CQ_BH = ['Quốc hội', 'Ủy ban Thường vụ Quốc hội', 'Chính phủ', 'Thủ tướng Chính phủ', 'Bộ trưởng Bộ Tư pháp'];
  var HIEU_LUC = ['Còn hiệu lực', 'Hết hiệu lực', 'Hết hiệu lực một phần'];
  var KQ_RS = ['Còn phù hợp', 'Cần sửa đổi', 'Cần thay thế', 'Cần bãi bỏ', 'Cần đình chỉ thi hành', 'Cần ban hành mới'];
  var KIEN_NGHI = ['Giữ nguyên', 'Sửa đổi, bổ sung', 'Thay thế', 'Bãi bỏ toàn bộ hoặc một phần', 'Đình chỉ thi hành hoặc ngưng hiệu lực', 'Hợp nhất', 'Ban hành mới'];
  var CQ_XL = ['Quốc hội', 'Chính phủ', 'Thủ tướng Chính phủ', 'Bộ trưởng Bộ Tư pháp'];
  var UU_TIEN = ['Khẩn cấp', 'Cần thiết', 'Theo kế hoạch'];
  var KY_HTH = ['Kỳ 2019-2023', 'Kỳ 2024-2028'];
  var XEP_LOAI = ['Còn hiệu lực toàn bộ', 'Còn hiệu lực một phần', 'Hết hiệu lực toàn bộ', 'Hết hiệu lực một phần', 'Ngưng hiệu lực toàn bộ', 'Ngưng hiệu lực một phần'];
  var DM_RA = ['1. Danh mục văn bản còn hiệu lực (bao gồm cả văn bản hết hiệu lực/ngưng hiệu lực một phần)', '2. Danh mục văn bản hết hiệu lực, ngưng hiệu lực toàn bộ hoặc một phần',
    '3. Danh mục văn bản cần sửa đổi, bổ sung, thay thế, bãi bỏ hoặc ban hành mới'];
  var CQ_HTH = ['Bộ Tư pháp', 'Bộ chủ quản', 'UBND tỉnh'];
  var HT_PD = ['Pháp điển đề mục mới', 'Cập nhật đề mục đã công bố'];
  var DE_MUC = { 'Dân sự': [['Giao dịch bảo đảm', '11.04'], ['Đăng ký biện pháp bảo đảm', '11.05']], 'Ngân hàng, tiền tệ': [['Tổ chức tín dụng', '20.02']], 'Tư pháp': [['Bồi thường nhà nước', '28.03'], ['Công chứng', '28.05']] };
  var CHU_DE = Object.keys(DE_MUC), TEN_DM = [].concat.apply([], CHU_DE.map(function (c) { return DE_MUC[c].map(function (d) { return d[0]; }); }));
  var CQ_PD = ['Bộ Tư pháp', 'Ngân hàng Nhà nước Việt Nam', 'Bộ Tài chính'];
  var TT_HS = ['Mới tạo', 'Đang thực hiện', 'Hoàn thành'];
  var MAU_HS = { 'Mới tạo': 'neu', 'Đang thực hiện': 'info', 'Hoàn thành': 'ok' };
  var CAN_CU = ['Kế hoạch công tác', 'Chỉ đạo lãnh đạo', 'Yêu cầu Bộ', 'Chương trình XDVB'];
  var GIAI_DOAN = ['Thu thập', 'Phân tích', 'Dự thảo báo cáo', 'Hoàn thành'];
  var BUOC = ['Định danh hồ sơ', 'Thông tin văn bản QPPL', 'Kết quả rà soát và đánh giá', 'Hệ thống hóa, hợp nhất, pháp điển', 'Tiến độ thực hiện', 'Đính kèm tài liệu'];
  var TEP_HS = [['goc', 'File văn bản gốc'], ['phieu', 'Phiếu rà soát/đánh giá'], ['baoCao', 'Báo cáo kết quả rà soát'], ['toTrinh', 'Tờ trình / Công văn liên quan'], ['dauRa', 'File văn bản hợp nhất/pháp điển đầu ra'], ['khac', 'Tài liệu khác']];

  /* ---------- Dữ liệu mẫu ---------- */
  var VB = [
    { ma: 'TM-VB-2026-0005', ten: 'Quyết định ban hành Quy chế cung cấp thông tin về biện pháp bảo đảm', loai: 'Quyết định', vaiTro: 'Chủ trì soạn thảo', chuTri: 'Phòng Quản lý nghiệp vụ', phoiHop: 'Phòng Công nghệ thông tin',
      canBo: 'Trần Thu Hà', batDau: '02/06/2026', hoanThanh: '31/12/2026', banHanh: '', tt: 'Đang trình ký', ghiChu: 'Đã tiếp thu ý kiến góp ý của các phòng, đang trình Lãnh đạo Cục ký ban hành.',
      tep: [['Du_thao_Quy_che_cung_cap_thong_tin.docx', '420 KB'], ['To_trinh_ban_hanh_Quy_che.pdf', '615 KB']] },
    { ma: 'TM-VB-2026-0004', ten: 'Thông tư quy định mẫu đơn, văn bản trong lĩnh vực đăng ký biện pháp bảo đảm', loai: 'Thông tư', vaiTro: 'Chủ trì soạn thảo', chuTri: 'Phòng Hướng dẫn chuyên môn',
      phoiHop: 'Phòng Quản lý nghiệp vụ, Phòng Thanh tra pháp chế', canBo: 'Phạm Thị Lan', batDau: '05/01/2026', hoanThanh: '30/11/2026', banHanh: '10/11/2026', tt: 'Đã ban hành', ghiChu: '',
      tep: [['Thong_tu_mau_don_van_ban.pdf', '1,6 MB'], ['Bao_cao_tong_hop_y_kien.docx', '284 KB']] },
    { ma: 'TM-VB-2026-0003', ten: 'Thông tư hướng dẫn đăng ký biện pháp bảo đảm trực tuyến bằng động sản', loai: 'Thông tư', vaiTro: 'Phối hợp soạn thảo', chuTri: 'Phòng Hướng dẫn chuyên môn',
      phoiHop: 'Phòng Công nghệ thông tin', canBo: 'Lê Anh Tuấn', batDau: '10/02/2026', hoanThanh: '31/01/2027', banHanh: '', tt: 'Đang thẩm định', ghiChu: 'Hồ sơ đã gửi thẩm định ngày 15/12/2026.',
      tep: [['Du_thao_Thong_tu_dang_ky_truc_tuyen.docx', '512 KB']] },
    { ma: 'TM-VB-2026-0002', ten: 'Nghị định quy định chi tiết Luật Đăng ký biện pháp bảo đảm', loai: 'Nghị định', vaiTro: 'Chủ trì soạn thảo', chuTri: 'Phòng Quản lý nghiệp vụ',
      phoiHop: 'Phòng Hướng dẫn chuyên môn', canBo: 'Nguyễn Hoàng Nam', batDau: '01/03/2026', hoanThanh: '31/03/2027', banHanh: '', tt: 'Đang soạn thảo', ghiChu: '', tep: [] },
    { ma: 'TM-VB-2026-0001', ten: 'Luật Đăng ký biện pháp bảo đảm bằng động sản', loai: 'Luật', vaiTro: 'Chủ trì soạn thảo', chuTri: 'Phòng Quản lý nghiệp vụ', phoiHop: 'Phòng Thanh tra pháp chế',
      canBo: 'Trần Thu Hà', batDau: '15/01/2026', hoanThanh: '30/06/2027', banHanh: '', tt: 'Đang lấy ý kiến', ghiChu: 'Đăng tải dự thảo lấy ý kiến rộng rãi trong 60 ngày.',
      tep: [['Duthao_Luat_Dangky_BPBD_V1.pdf', '2,4 MB'], ['Totrinh_soan_thao.docx', '356 KB']] }
  ];
  var KH = [
    { ma: 'KH-CT-2026-0011', ten: 'Kế hoạch triển khai đăng ký biện pháp bảo đảm trên ứng dụng di động', noiDung: 'Xây dựng, thử nghiệm và đưa vào sử dụng ứng dụng di động phục vụ đăng ký, tra cứu biện pháp bảo đảm.',
      chuTri: 'Phòng Công nghệ thông tin', thucHien: 'Phòng Công nghệ thông tin', soQd: '', ngayBh: '', batDau: '15/12/2026', han: '30/06/2027', pt: 0, thucTe: '', tt: 'Chưa thực hiện', loai: 'Chuyên đề', tep: [] },
    { ma: 'KH-CT-2026-0008', ten: 'Kế hoạch tập huấn, bồi dưỡng nghiệp vụ cho đăng ký viên giao dịch bảo đảm năm 2026', noiDung: 'Tổ chức 04 lớp tập huấn nghiệp vụ đăng ký biện pháp bảo đảm cho đăng ký viên tại các khu vực.',
      chuTri: 'Phòng Hướng dẫn chuyên môn', thucHien: 'Phòng Hướng dẫn chuyên môn', soQd: '112/QĐ-BTP', ngayBh: '20/03/2026', batDau: '01/04/2026', han: '31/12/2026', pt: 75, thucTe: '', tt: 'Đang triển khai', loai: 'Năm',
      tep: [['QD_112_ke_hoach_tap_huan.pdf', '730 KB']] },
    { ma: 'KH-CT-2026-0005', ten: 'Kế hoạch rà soát văn bản quy phạm pháp luật về đăng ký biện pháp bảo đảm năm 2026', noiDung: 'Rà soát toàn bộ văn bản quy phạm pháp luật về đăng ký biện pháp bảo đảm, đề xuất sửa đổi, bổ sung.',
      chuTri: 'Phòng Quản lý nghiệp vụ', thucHien: 'Phòng Thanh tra pháp chế', soQd: '56/QĐ-BTP', ngayBh: '25/02/2026', batDau: '02/03/2026', han: '30/11/2026', pt: 100, thucTe: '25/11/2026', tt: 'Đã hoàn thành', loai: 'Chuyên đề',
      tep: [['QD_56_ke_hoach_ra_soat.pdf', '540 KB'], ['Bao_cao_ket_qua_ra_soat_2026.docx', '1,1 MB']] },
    { ma: 'KH-CT-2026-0003', ten: 'Kế hoạch khảo sát thực tiễn đăng ký biện pháp bảo đảm tại các tỉnh miền núi phía Bắc', noiDung: 'Khảo sát thực tiễn đăng ký tại 05 tỉnh để phục vụ sửa đổi quy định.',
      chuTri: 'Phòng Thanh tra pháp chế', thucHien: 'Phòng Thanh tra pháp chế', soQd: '41/QĐ-BTP', ngayBh: '10/02/2026', batDau: '01/03/2026', han: '30/09/2026', pt: 20, thucTe: '', tt: 'Tạm dừng/Hủy bỏ', loai: 'Chuyên đề', tep: [] },
    { ma: 'KH-CT-2026-0001', ten: 'Chương trình công tác trọng tâm năm 2026 của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', noiDung: 'Các nhiệm vụ trọng tâm về xây dựng thể chế, đăng ký trực tuyến, kiểm tra và hướng dẫn nghiệp vụ năm 2026.',
      chuTri: 'Văn phòng Cục', thucHien: 'Phòng Quản lý nghiệp vụ', soQd: '24/QĐ-BTP', ngayBh: '10/01/2026', batDau: '15/01/2026', han: '31/12/2026', pt: 85, thucTe: '', tt: 'Đang triển khai', loai: 'Năm',
      tep: [['QD_24_chuong_trinh_cong_tac_2026.pdf', '880 KB']] }
  ];
  var HS = [
    { ma: 'HS-2026-0005', ngayLap: '18/12/2026', loai: 'Rà soát', linhVuc: 'Giao dịch bảo đảm', nam: '2026', canCuKh: 'KH-CT-2026-0005', donVi: 'Phòng Quản lý nghiệp vụ', canBo: 'Trần Thu Hà', ghiDd: '',
      tenVb: 'Quyết định về Quy chế phối hợp cung cấp thông tin về tài sản bảo đảm', soKh: '1250/QĐ-BTP', loaiVb: 'Quyết định', cqBh: 'Bộ trưởng Bộ Tư pháp', ngayBh: '12/06/2019', ngayHl: '12/06/2019', ngayHhl: '', hieuLuc: 'Còn hiệu lực', vbLq: '', tomTat: 'Quy định trách nhiệm phối hợp cung cấp thông tin giữa các cơ quan đăng ký.',
      kq: 'Cần bãi bỏ', ndSd: '', mauThuan: 'Một số nội dung chồng chéo với quy định cung cấp thông tin tại Nghị định số 99/2022/NĐ-CP.', batCap: '', kienNghi: 'Bãi bỏ toàn bộ hoặc một phần', cqXl: 'Bộ trưởng Bộ Tư pháp', uuTien: 'Cần thiết', hanXl: '31/03/2027',
      ttHs: 'Mới tạo', canCu: 'Kế hoạch công tác', giaiDoan: 'Thu thập', ngayBd: '18/12/2026', ngayDk: '15/02/2027', ngayTt: '', ghiTd: '', tep: { goc: [['QD_1250_2019_QD-BTP.pdf', '640 KB']] } },
    { ma: 'HS-2026-0004', ngayLap: '06/07/2026', loai: 'Pháp điển', linhVuc: 'Giao dịch bảo đảm', nam: '2026', canCuKh: '', donVi: 'Phòng Hướng dẫn chuyên môn', canBo: 'Phạm Thị Lan', ghiDd: '',
      tenVb: 'Nghị định về đăng ký biện pháp bảo đảm', soKh: '99/2022/NĐ-CP', loaiVb: 'Nghị định', cqBh: 'Chính phủ', ngayBh: '30/11/2022', ngayHl: '15/01/2023', ngayHhl: '', hieuLuc: 'Còn hiệu lực', vbLq: '', tomTat: '',
      kq: 'Còn phù hợp', ndSd: '', mauThuan: '', batCap: '', kienNghi: 'Giữ nguyên', cqXl: 'Chính phủ', uuTien: 'Theo kế hoạch', hanXl: '',
      htPd: 'Cập nhật đề mục đã công bố', deMucCn: 'Đăng ký biện pháp bảo đảm', chuDe: 'Dân sự', deMuc: 'Đăng ký biện pháp bảo đảm', maDm: '11.05', viTri: 'Chương II, Mục 1', cqPd: 'Bộ Tư pháp', ngayPd: '',
      ttHs: 'Đang thực hiện', canCu: 'Chương trình XDVB', giaiDoan: 'Dự thảo báo cáo', ngayBd: '06/07/2026', ngayDk: '15/01/2027', ngayTt: '', ghiTd: 'Đang cập nhật quy phạm vào đề mục.', tep: { goc: [['ND_99_2022_ND-CP.pdf', '1,8 MB']] } },
    { ma: 'HS-2026-0003', ngayLap: '12/01/2026', loai: 'Hợp nhất', linhVuc: 'Giao dịch bảo đảm', nam: '2026', canCuKh: '', donVi: 'Phòng Quản lý nghiệp vụ', canBo: 'Nguyễn Hoàng Nam', ghiDd: '',
      tenVb: 'Nghị định sửa đổi, bổ sung một số điều của Nghị định số 99/2022/NĐ-CP', soKh: '18/2026/NĐ-CP', loaiVb: 'Nghị định', cqBh: 'Chính phủ', ngayBh: '12/01/2026', ngayHl: '15/01/2026', ngayHhl: '', hieuLuc: 'Còn hiệu lực', vbLq: '99/2022/NĐ-CP', tomTat: '',
      kq: 'Còn phù hợp', ndSd: '', mauThuan: '', batCap: '', kienNghi: 'Hợp nhất', cqXl: 'Bộ trưởng Bộ Tư pháp', uuTien: 'Khẩn cấp', hanXl: '',
      vbGoc: 'Nghị định số 99/2022/NĐ-CP', vbSd: 'Nghị định số 18/2026/NĐ-CP', soHn: '05/VBHN-BTP', ngayKyHn: '19/01/2026', nguoiKy: 'Lê Quang Minh - Thứ trưởng', hanHn: '19/01/2026', ghiHn: '',
      ttHs: 'Hoàn thành', canCu: 'Yêu cầu Bộ', giaiDoan: 'Hoàn thành', ngayBd: '12/01/2026', ngayDk: '20/01/2026', ngayTt: '19/01/2026', ghiTd: '',
      tep: { goc: [['ND_18_2026_ND-CP.pdf', '920 KB']], dauRa: [['VBHN_05_VBHN-BTP.pdf', '1,4 MB']] } },
    { ma: 'HS-2026-0002', ngayLap: '04/03/2026', loai: 'Hệ thống hóa', linhVuc: 'Bồi thường nhà nước', nam: '2026', canCuKh: '', donVi: 'Phòng Thanh tra pháp chế', canBo: 'Lê Anh Tuấn', ghiDd: '',
      tenVb: 'Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước', soKh: '68/2018/NĐ-CP', loaiVb: 'Nghị định', cqBh: 'Chính phủ', ngayBh: '15/05/2018', ngayHl: '01/07/2018', ngayHhl: '', hieuLuc: 'Còn hiệu lực', vbLq: '', tomTat: '',
      kq: 'Cần thay thế', ndSd: '', mauThuan: '', batCap: 'Một số quy định chưa phù hợp với Luật sửa đổi, bổ sung Luật Trách nhiệm bồi thường của Nhà nước.', kienNghi: 'Thay thế', cqXl: 'Chính phủ', uuTien: 'Cần thiết', hanXl: '30/06/2027',
      ky: 'Kỳ 2024-2028', thoiDiem: '31/12/2028', xepLoai: 'Còn hiệu lực toàn bộ', dmRa: DM_RA[2], cqHth: 'Bộ Tư pháp', qdCb: '2150/QĐ-BTP', ngayCb: '20/11/2026',
      ttHs: 'Đang thực hiện', canCu: 'Kế hoạch công tác', giaiDoan: 'Phân tích', ngayBd: '04/03/2026', ngayDk: '31/12/2026', ngayTt: '', ghiTd: '', tep: { goc: [['ND_68_2018_ND-CP.pdf', '1,1 MB']], phieu: [['Phieu_ra_soat_ND68.docx', '96 KB']] } },
    { ma: 'HS-2026-0001', ngayLap: '02/03/2026', loai: 'Rà soát', linhVuc: 'Giao dịch bảo đảm', nam: '2026', canCuKh: 'KH-CT-2026-0005', donVi: 'Phòng Quản lý nghiệp vụ', canBo: 'Trần Thu Hà', ghiDd: '',
      tenVb: 'Nghị định về đăng ký biện pháp bảo đảm', soKh: '99/2022/NĐ-CP', loaiVb: 'Nghị định', cqBh: 'Chính phủ', ngayBh: '30/11/2022', ngayHl: '15/01/2023', ngayHhl: '', hieuLuc: 'Còn hiệu lực', vbLq: '18/2026/NĐ-CP', tomTat: 'Quy định về đăng ký, cung cấp thông tin về biện pháp bảo đảm.',
      kq: 'Cần sửa đổi', ndSd: 'Sửa đổi quy định về đăng ký thay đổi nội dung biện pháp bảo đảm cho phù hợp với đăng ký trực tuyến.', mauThuan: '', batCap: 'Thủ tục đăng ký thay đổi còn yêu cầu nộp nhiều giấy tờ.', kienNghi: 'Sửa đổi, bổ sung', cqXl: 'Chính phủ', uuTien: 'Cần thiết', hanXl: '31/03/2027',
      ttHs: 'Đang thực hiện', canCu: 'Kế hoạch công tác', giaiDoan: 'Dự thảo báo cáo', ngayBd: '02/03/2026', ngayDk: '30/12/2026', ngayTt: '', ghiTd: 'Đã tổng hợp ý kiến của các phòng.',
      tep: { goc: [['ND_99_2022_ND-CP.pdf', '1,8 MB']], phieu: [['Phieu_ra_soat_ND99.docx', '120 KB']] } }
  ];

  /* ---------- Tiện ích cục bộ ---------- */
  function so(s) { var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function chep(o) { return JSON.parse(JSON.stringify(o)); }
  function tat(v) { return v === 'Tất cả' ? '' : v; }
  function tg2(t, m) { return '<span class="tg tg-' + m + '">' + t + '</span>'; }
  function veLai() { MB.di(MB.DM.cur, 0); }
  function chipsCuon(ds, on) { return chips(ds, on).replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"'); }
  function theTT2(o, m) { return theTT(o).replace('the-tt t-' + mauTag(o.tt), 'the-tt t-' + m); }
  function kvCo(n, g) { return g ? kv(n, g) : ''; }
  function nhomKv(dau, ds) { ds = ds.filter(Boolean); return ds.length ? nhom(dau, ds) : ''; }
  function navPhai() { return ni('fa-plus') + nutLoc(); }
  /* Thẻ danh sách có vạch màu theo trạng thái; o = { ma, tt, mau, tieu, phu[], pt, i, k } */
  function theDs(o) {
    return '<div class="card vien v-' + o.mau + '" data-i="' + o.i + '"' + (o.k ? ' data-k="' + o.k + '"' : '') + '><div class="hs-1"><span class="hs-m">' + o.ma + '</span>' + tg2(o.tt, o.mau) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + o.tieu + '</div>' + (o.pt !== undefined ? '<div class="pg p-' + o.mau + '"><i style="width:' + o.pt + '%"></i></div>' : '') +
      (o.phu || []).map(function (p) { return '<div class="hs-p">' + p + '</div>'; }).join('') + '</div>';
  }
  function dongDem(n, ten, lk) { return '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + n + '</b> ' + ten + '</span>' + (lk ? '<span class="lk"><i class="fa-solid fa-file-export"></i> ' + lk + '</span>' : '') + '</div>'; }
  function dangLoc(c) { return c.length ? ghiNho('<i class="fa-solid fa-filter"></i> Đang lọc: ' + c.join('; ') + ' · <span class="lk">Xóa bộ lọc</span>') : ''; }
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
    var ip = fl.querySelector('.ip'), e = fl.querySelector('.er'); if (e) e.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
    return false;
  }
  function loiTep(k, chu) {
    if (!k.querySelector('.er')) k.querySelector('.fl-n').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    k.scrollIntoView({ block: 'center', behavior: 'smooth' }); return false;
  }
  function tepCua(k) { return k ? [].map.call(k.querySelectorAll('.kt-ds .row'), function (r) { var p = r.querySelector('.r-p'); return [r.querySelector('.r-n').textContent, p ? p.textContent : '']; }) : []; }
  function hien(goc, sel, on) { [].forEach.call(goc.querySelectorAll(sel), function (e) { e.style.display = on ? '' : 'none'; }); }
  /* Chọn nhiều giá trị cho một ô (Đơn vị phối hợp) */
  function chonNhieu(ip, nhan, ds) {
    var s = ip.querySelector(':scope > span'), cu = s && !s.classList.contains('ph') ? s.textContent.split(', ') : [], d;
    d = MB.bang({ tieuDe: nhan, noiDung: '<div class="card">' + ds.map(function (v) { return oTich(v, cu.indexOf(v) >= 0); }).join('') + '</div>', duoi: btn('Xong', 'f'),
      bam: [['.sh-f .btn', 'Xong', function () {
        var chon = [].filter.call(d.querySelectorAll('.ck'), function (c) { return c.querySelector('.fa-square-check'); }).map(function (c) { return c.textContent.trim(); });
        datChu(ip, chon.join(', ')); MB.dong();
      }]] });
  }
  /* Bảng bộ lọc: ap(d) trả false khi có lỗi */
  function moLoc(noiDung, ap, lamLai) {
    MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: noiDung, duoi: btn('Thiết lập lại', 't') + btn('Áp dụng', 'f'),
      bam: [['.sh-f .btn', 'Thiết lập lại', function () { lamLai(); MB.dong(); veLai(); }],
        ['.sh-f .btn', 'Áp dụng', function (el) { if (ap(el.closest('.lop')) === false) return; MB.dong(); veLai(); }]] });
  }
  function maMoi(l, tien) { var n = 0; l.forEach(function (r) { var k = +r.ma.slice(-4); if (k > n) n = k; }); return tien + ('000' + (n + 1)).slice(-4); }
  function congNgayLv(s, n) {
    if (!so(s)) return '';
    var p = s.split('/'), d = new Date(+p[2], +p[1] - 1, +p[0]);
    while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) n--; }
    return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
  }

  function dsVb(tt) { return tt.vb13 || VB; }
  function dsKh(tt) { return tt.kh13 || KH; }
  function dsHs(tt) { return tt.hs13 || HS; }
  function dem(l, k, v) { return l.filter(function (r) { return r[k] === v; }).length; }

  /* ---------- II.13-01 Lối vào ---------- */
  function veVao(tt) {
    var vb = dsVb(tt), kh = dsKh(tt), hs = dsHs(tt), han = so('05/02/2027'), viec = [];
    vb.forEach(function (r, i) { if (['Đã ban hành', 'Tạm dừng/Hủy bỏ'].indexOf(r.tt) < 0 && so(r.hoanThanh) <= han) viec.push(theDs({ ma: r.ma, tt: r.tt, mau: MAU_VB[r.tt], tieu: r.ten, phu: ['Xây dựng VBQPPL · Hoàn thành dự kiến ' + r.hoanThanh], i: i, k: 'vb' })); });
    kh.forEach(function (r, i) { if (r.tt === 'Đang triển khai' && so(r.han) <= han) viec.push(theDs({ ma: r.ma, tt: r.tt, mau: MAU_KH[r.tt], tieu: r.ten, pt: r.pt, phu: ['Kế hoạch công tác · ' + r.pt + '% · Hạn hoàn thành ' + r.han], i: i, k: 'kh' })); });
    hs.forEach(function (r, i) { if (r.ttHs !== 'Hoàn thành' && so(r.ngayDk) <= han) viec.push(theDs({ ma: r.ma, tt: r.ttHs, mau: MAU_HS[r.ttHs], tieu: r.tenVb, phu: [r.loai + ' · Hoàn thành dự kiến ' + r.ngayDk], i: i, k: 'hs' })); });
    return khung({ nav: nav({ tieuDe: 'Tham mưu xây dựng VBQPPL', lui: 'Nghiệp vụ' }),
      body: '<div style="height:4px"></div>' +
        oSo([['Dự thảo đang xây dựng', vb.filter(function (r) { return ['Đã ban hành', 'Tạm dừng/Hủy bỏ'].indexOf(r.tt) < 0; }).length, '#2563EB'], ['Kế hoạch đang triển khai', dem(kh, 'tt', 'Đang triển khai'), '#7C3AED'],
          ['Hồ sơ rà soát chưa hoàn thành', hs.filter(function (r) { return r.ttHs !== 'Hoàn thành'; }).length, '#0E7490'], ['Việc sắp đến hạn', viec.length, '#D97706']]) +
        nhom('Nghiệp vụ tham mưu', [
          dong({ ic: 'fa-scale-balanced', mau: '#1E3A8A', chu: 'Xây dựng văn bản quy phạm pháp luật', phu: 'Theo dõi tiến độ soạn thảo dự thảo văn bản', so: vb.length }),
          dong({ ic: 'fa-calendar-check', mau: '#7C3AED', chu: 'Chương trình, kế hoạch công tác', phu: 'Theo dõi tỉ lệ hoàn thành kế hoạch', so: kh.length }),
          dong({ ic: 'fa-magnifying-glass-chart', mau: '#0E7490', chu: 'Rà soát, hệ thống hóa, hợp nhất, pháp điển', phu: 'Hồ sơ tham mưu rà soát văn bản', so: hs.length })]) +
        '<div class="gh">Việc sắp đến hạn (trong 45 ngày)</div>' + (viec.length ? viec.join('') : trongKq('Không có việc sắp đến hạn', 'fa-circle-check')),
      tab: 2 });
  }

  /* ---------- Tab 1: Xây dựng văn bản QPPL ---------- */
  function locVb(tt) { return tt.loc13a || {}; }
  function khopVb(r, l) { return (!l.loai || r.loai === l.loai) && (!l.tt || r.tt === l.tt) && (!l.cb || r.canBo === l.cb) && (!l.tu || so(r.batDau) >= so(l.tu)) && (!l.den || so(r.batDau) <= so(l.den)); }
  function veDsVb(tt) {
    var all = dsVb(tt), l = locVb(tt), kq = [], c = [];
    all.forEach(function (r, i) { if (khopVb(r, l)) kq.push(theDs({ ma: r.ma, tt: r.tt, mau: MAU_VB[r.tt], tieu: r.ten, phu: [r.loai + ' · ' + r.vaiTro, 'Phụ trách: ' + r.canBo + ' · Hoàn thành dự kiến ' + r.hoanThanh], i: i })); });
    if (l.loai) c.push('Loại văn bản: ' + l.loai); if (l.cb) c.push('Người phụ trách: ' + l.cb); if (l.tu || l.den) c.push('Ngày bắt đầu ' + (l.tu || '...') + ' - ' + (l.den || '...'));
    var ch = ['Tất cả'].concat(TT_VB);
    return khung({ nav: nav({ tieuDe: 'Xây dựng VBQPPL', lui: 'Tham mưu', phai: navPhai() }),
      body: oSo([['Tổng số dự thảo', all.length, '#1E3A8A'], ['Đang soạn thảo', dem(all, 'tt', 'Đang soạn thảo'), '#2563EB'], ['Đã ban hành', dem(all, 'tt', 'Đã ban hành'), '#059669']]) +
        tim('Nhập mã hồ sơ hoặc tên văn bản') + chipsCuon(ch, Math.max(0, ch.indexOf(l.tt || 'Tất cả'))) + dangLoc(c) + dongDem(kq.length, 'hồ sơ', 'Kết xuất Excel') +
        (kq.length ? kq.join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function locVbMo() {
    var l = locVb(MB.tt);
    moLoc(truong('Loại văn bản', l.loai || 'Tất cả', { ds: ['Tất cả'].concat(LOAI_VB), nguon: 'Danh mục Loại văn bản quy phạm pháp luật' }) +
      truong('Trạng thái tiến độ', l.tt || 'Tất cả', { ds: ['Tất cả'].concat(TT_VB) }) + truong('Người phụ trách', l.cb || 'Tất cả', { ds: ['Tất cả'].concat(CAN_BO) }) +
      '<div class="c-t2" style="margin:2px 0 8px">Khoảng thời gian bắt đầu</div>' + truong('Từ ngày', l.tu || '', { ngay: 1 }) + truong('Đến ngày', l.den || '', { ngay: 1 }),
      function (d) {
        var tu = doc(d, 'Từ ngày'), den = doc(d, 'Đến ngày');
        if (tu && den && so(tu) > so(den)) return loi(d, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày');
        MB.tt.loc13a = { loai: tat(doc(d, 'Loại văn bản')), tt: tat(doc(d, 'Trạng thái tiến độ')), cb: tat(doc(d, 'Người phụ trách')), tu: tu, den: den };
      }, function () { MB.tt.loc13a = {}; });
  }
  function veCtVb(tt) {
    var r = dsVb(tt)[tt.iVb13 || 0], m = MAU_VB[r.tt], tre = ['Đã ban hành', 'Tạm dừng/Hủy bỏ'].indexOf(r.tt) < 0 && so(r.hoanThanh) < so(NAY);
    return khung({ nav: nav({ tieuDe: 'Chi tiết tham mưu', lui: 'Danh sách' }),
      body: theTT2({ tt: r.tt, ma: r.ma, phu: r.ten, ic: 'fa-file-signature' }, m) +
        (tre ? '<div class="note"><i class="fa-solid fa-triangle-exclamation"></i><span>Đã quá Ngày hoàn thành dự kiến ' + r.hoanThanh + '.</span></div>' : '') +
        '<div style="text-align:right;margin:8px 0 0"><span class="lk"><i class="fa-solid fa-arrows-rotate"></i> Cập nhật nhanh trạng thái tiến độ</span></div>' +
        nhomKv('Thông tin chung', [kv('Loại văn bản', r.loai), kv('Vai trò của Cục', r.vaiTro), kv('Đơn vị chủ trì soạn thảo', r.chuTri), kvCo('Đơn vị phối hợp', r.phoiHop)]) +
        nhomKv('Quản lý tiến độ', [kv('Cán bộ tham mưu phụ trách', r.canBo), kv('Ngày bắt đầu thực hiện', r.batDau), kv('Ngày hoàn thành dự kiến', r.hoanThanh), kvCo('Ngày ban hành thực tế', r.banHanh), kvCo('Ghi chú hồ sơ', r.ghiChu)]) +
        '<div style="height:12px"></div>' + khoiTep(r.tep, 'Danh sách tệp đính kèm', { chiXem: 1, ghi: r.tep.length ? '' : 'Chưa có tệp đính kèm.' }),
      duoi: btn('Xóa', 'r', 'fa-trash') + btn('Cập nhật', 'f', 'fa-pen') });
  }
  function capNhatNhanhVb() {
    var l = dsVb(MB.tt), i = MB.tt.iVb13 || 0, r = l[i], d;
    d = MB.bang({ tieuDe: 'Cập nhật trạng thái tiến độ', noiDung: truong('Trạng thái tiến độ', r.tt, { bb: 1, ds: TT_VB }) + '<div class="dk-bh">' + truong('Ngày ban hành thực tế', r.banHanh, { ngay: 1 }) + '</div>',
      duoi: btn('Lưu', 'f'),
      bam: [['.sh-f .btn', 'Lưu', function () {
        var t = doc(d, 'Trạng thái tiến độ'), bh = t === 'Đã ban hành' ? doc(d, 'Ngày ban hành thực tế') : '';
        if (t === 'Đã ban hành' && (!bh || so(bh) < so(r.batDau))) return loi(d, 'Ngày ban hành thực tế', 'Ngày ban hành thực tế bắt buộc nhập và phải lớn hơn hoặc bằng Ngày bắt đầu thực hiện');
        if (bh && so(bh) > so(NAY)) return loi(d, 'Ngày ban hành thực tế', 'Ngày ban hành thực tế phải nhỏ hơn hoặc bằng ngày hiện tại');
        l = l.slice(); l[i] = Object.assign({}, r, { tt: t, banHanh: bh }); MB.tt.vb13 = l;
        MB.dong(); MB.bao('Cập nhật thông tin tham mưu thành công'); veLai();
      }]],
      sau: function (el) { function cn() { hien(el, '.dk-bh', doc(el, 'Trạng thái tiến độ') === 'Đã ban hành'); } el.addEventListener('mb-doi', cn); cn(); } });
  }
  function veFormVb(tt) {
    var sua = !!tt.sua13, r = sua ? dsVb(tt)[tt.iVb13 || 0] : null;
    function g(k, md) { return r ? (r[k] || '') : (md || ''); }
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật tham mưu' : 'Thêm mới tham mưu', lui: sua ? 'Chi tiết' : 'Danh sách' }),
      body: muc('Thông tin chung', 'fa-file-lines') +
        truong('Mã hồ sơ tham mưu', g('ma'), { chiDoc: 1, ph: 'Hệ thống tự sinh khi lưu' }) +
        truong('Tên văn bản/dự thảo', g('ten'), { bb: 1, cao: 1, ph: 'Nhập tên đầy đủ của dự thảo văn bản' }) +
        truong('Loại văn bản', g('loai'), { bb: 1, ds: LOAI_VB, nguon: 'Danh mục Loại văn bản quy phạm pháp luật' }) +
        truong('Vai trò của Cục', g('vaiTro', 'Chủ trì soạn thảo'), { bb: 1, ds: VAI_TRO }) +
        truong('Đơn vị chủ trì soạn thảo', g('chuTri'), { bb: 1, ds: DON_VI, ph: 'Lựa chọn đơn vị soạn thảo', nguon: 'Danh mục các đơn vị trên hệ thống' }) +
        '<div class="o-nhieu">' + truong('Đơn vị phối hợp', g('phoiHop'), { ph: 'Chọn một hoặc nhiều đơn vị', icon: 'fa-chevron-down' }) + '</div>' +
        muc('Quản lý tiến độ', 'fa-chart-line') +
        truong('Cán bộ tham mưu phụ trách', g('canBo', TOI), { bb: 1, ds: CAN_BO }) +
        truong('Ngày bắt đầu thực hiện', g('batDau', NAY), { bb: 1, ngay: 1 }) +
        truong('Ngày hoàn thành dự kiến', g('hoanThanh'), { bb: 1, ngay: 1 }) +
        truong('Trạng thái tiến độ', g('tt', 'Đang soạn thảo'), { bb: 1, ds: TT_VB }) +
        '<div class="dk-bh">' + truong('Ngày ban hành thực tế', g('banHanh'), { ngay: 1 }) + '</div>' +
        muc('Tài liệu đính kèm', 'fa-paperclip') +
        khoiTep(r ? r.tep : [], 'Danh sách tệp đính kèm', { ghi: 'Tờ trình, dự thảo văn bản, bản tổng hợp ý kiến, báo cáo thẩm định. Định dạng .pdf, .doc, .docx, .zip, .rar, .xls, .xlsx, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp.' }) +
        truong('Ghi chú hồ sơ', g('ghiChu'), { cao: 1, ph: 'Nhập ghi chú về tiến độ hoặc khó khăn, vướng mắc' }),
      duoi: btn('Hủy', 't') + btn('Lưu', 'f') });
  }
  function luuVb() {
    var b = MB.scr().querySelector('.body');
    if (!MB.kiem()) return;
    var v = { ten: doc(b, 'Tên văn bản/dự thảo'), loai: doc(b, 'Loại văn bản'), vaiTro: doc(b, 'Vai trò của Cục'), chuTri: doc(b, 'Đơn vị chủ trì soạn thảo'), phoiHop: doc(b, 'Đơn vị phối hợp'),
      canBo: doc(b, 'Cán bộ tham mưu phụ trách'), batDau: doc(b, 'Ngày bắt đầu thực hiện'), hoanThanh: doc(b, 'Ngày hoàn thành dự kiến'), tt: doc(b, 'Trạng thái tiến độ'),
      banHanh: doc(b, 'Ngày ban hành thực tế'), ghiChu: doc(b, 'Ghi chú hồ sơ'), tep: tepCua(b.querySelector('.khoi-tep')) };
    var l = dsVb(MB.tt).slice(), sua = !!MB.tt.sua13, i = MB.tt.iVb13 || 0;
    if (l.some(function (x, j) { return x.ten.toLowerCase() === v.ten.toLowerCase() && !(sua && j === i); })) return loi(b, 'Tên văn bản/dự thảo', 'Tên văn bản/dự thảo đã tồn tại trên hệ thống. Vui lòng nhập tên khác.');
    if (so(v.hoanThanh) < so(v.batDau)) return loi(b, 'Ngày hoàn thành dự kiến', 'Ngày hoàn thành dự kiến phải lớn hơn hoặc bằng Ngày bắt đầu thực hiện');
    if (v.tt === 'Đã ban hành' && (!v.banHanh || so(v.banHanh) < so(v.batDau))) return loi(b, 'Ngày ban hành thực tế', 'Ngày ban hành thực tế bắt buộc nhập và phải lớn hơn hoặc bằng Ngày bắt đầu thực hiện');
    if (so(v.batDau) > so(NAY)) return loi(b, 'Ngày bắt đầu thực hiện', 'Ngày bắt đầu thực hiện phải nhỏ hơn hoặc bằng ngày hiện tại');
    if (v.tt === 'Đã ban hành' && so(v.banHanh) > so(NAY)) return loi(b, 'Ngày ban hành thực tế', 'Ngày ban hành thực tế phải nhỏ hơn hoặc bằng ngày hiện tại');
    if (v.tt !== 'Đã ban hành') v.banHanh = '';
    if (sua) l[i] = Object.assign({}, l[i], v); else { v.ma = maMoi(l, 'TM-VB-' + NAM + '-'); l.unshift(v); MB.tt.iVb13 = 0; }
    MB.tt.vb13 = l; MB.tt.loc13a = {};
    MB.bao(sua ? 'Cập nhật thông tin tham mưu thành công' : 'Thêm mới thông tin tham mưu thành công');
    MB.di('II.13-02');
  }
  function veXoa(tt, loaiHs) {
    var vb = loaiHs === 'vb', r = vb ? dsVb(tt)[tt.iVb13 || 0] : dsKh(tt)[tt.iKh13 || 0];
    return khung({ nav: nav({ tieuDe: vb ? 'Xóa hồ sơ tham mưu' : 'Xóa kế hoạch công tác', lui: 'Chi tiết' }),
      body: '<div class="note" style="margin-top:10px"><i class="fa-solid fa-triangle-exclamation"></i><span>Bản ghi bị xóa sẽ không còn hiển thị trong danh sách tra cứu. Vui lòng nhập lý do trước khi xác nhận xóa.</span></div>' +
        nhom(vb ? 'Hồ sơ cần xóa' : 'Kế hoạch cần xóa', vb ? [kv('Mã hồ sơ tham mưu', r.ma), kv('Tên văn bản/dự thảo', r.ten), kv('Trạng thái tiến độ', tg2(r.tt, MAU_VB[r.tt]))]
          : [kv('Mã chương trình/kế hoạch', r.ma), kv('Tên Chương trình/kế hoạch', r.ten), kv('Trạng thái', tg2(r.tt, MAU_KH[r.tt]))]) +
        '<div style="height:12px"></div>' + truong('Lý do xóa', '', { bb: 1, cao: 1, ph: 'Nhập lý do thực hiện xóa' }),
      duoi: btn('Hủy', 't') + btn('Xác nhận xóa', 'r') });
  }
  function xacNhanXoa(loaiHs) {
    var b = MB.scr().querySelector('.body');
    if (!doc(b, 'Lý do xóa')) return loi(b, 'Lý do xóa', 'Lý do xóa là trường bắt buộc');
    if (loaiHs === 'vb') { var l = dsVb(MB.tt).slice(); l.splice(MB.tt.iVb13 || 0, 1); MB.tt.vb13 = l; MB.bao('Xóa hồ sơ thành công'); MB.di('II.13-02'); }
    else { var k = dsKh(MB.tt).slice(); k.splice(MB.tt.iKh13 || 0, 1); MB.tt.kh13 = k; MB.bao('Xóa kế hoạch công tác thành công'); MB.di('II.13-06'); }
  }
  function xuatExcel(n, ten, chu) { if (!n) { MB.bao(chu || 'Không có dữ liệu để kết xuất Excel'); return; } MB.chiaSe(ten); }

  /* ---------- Tab 2: Chương trình, kế hoạch công tác ---------- */
  function locKh(tt) { return tt.loc13b || { nam: NAM }; }
  function khopKh(r, l) { return (!l.loai || r.loai === l.loai) && (!l.tt || r.tt === l.tt) && (!l.dv || r.chuTri === l.dv) && (!l.nam || r.batDau.slice(-4) === l.nam); }
  function veDsKh(tt) {
    var all = dsKh(tt), l = locKh(tt), kq = [], c = [];
    all.forEach(function (r, i) { if (khopKh(r, l)) kq.push(theDs({ ma: r.ma, tt: r.tt, mau: MAU_KH[r.tt], tieu: r.ten, pt: r.pt, phu: [r.pt + '% · Hạn hoàn thành ' + r.han + (r.soQd ? ' · ' + r.soQd : ''), 'Chủ trì: ' + r.chuTri], i: i })); });
    if (l.loai) c.push('Loại kế hoạch: ' + l.loai); if (l.dv) c.push('Đơn vị chủ trì: ' + l.dv);
    var ch = ['Tất cả'].concat(TT_KH), nam = all.filter(function (r) { return !l.nam || r.batDau.slice(-4) === l.nam; });
    return khung({ nav: nav({ tieuDe: 'Kế hoạch công tác', lui: 'Tham mưu', phai: navPhai() }),
      body: '<div class="hs-p" style="margin:10px 0 0">Năm thực hiện: <b>' + (l.nam || 'Tất cả') + '</b></div>' +
        oSo([['Tổng số kế hoạch', nam.length, '#1E3A8A'], ['Đang triển khai', dem(nam, 'tt', 'Đang triển khai'), '#2563EB'], ['Đã hoàn thành', dem(nam, 'tt', 'Đã hoàn thành'), '#059669']]) +
        tim('Nhập tên kế hoạch hoặc số quyết định') + chipsCuon(ch, Math.max(0, ch.indexOf(l.tt || 'Tất cả'))) + dangLoc(c) + dongDem(kq.length, 'kế hoạch', 'Kết xuất Excel') +
        (kq.length ? kq.join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function locKhMo() {
    var l = locKh(MB.tt);
    moLoc(truong('Năm thực hiện', l.nam || NAM, { bb: 1, ds: ['2026', '2025', '2024'] }) + truong('Loại kế hoạch', l.loai || 'Tất cả', { ds: ['Tất cả'].concat(LOAI_KH) }) +
      truong('Trạng thái thực hiện', l.tt || 'Tất cả', { ds: ['Tất cả'].concat(TT_KH) }) + truong('Đơn vị chủ trì', l.dv || 'Tất cả', { ds: ['Tất cả'].concat(DON_VI) }),
      function (d) { MB.tt.loc13b = { nam: doc(d, 'Năm thực hiện'), loai: tat(doc(d, 'Loại kế hoạch')), tt: tat(doc(d, 'Trạng thái thực hiện')), dv: tat(doc(d, 'Đơn vị chủ trì')) }; },
      function () { MB.tt.loc13b = { nam: NAM }; });
  }
  function veCtKh(tt) {
    var r = dsKh(tt)[tt.iKh13 || 0], m = MAU_KH[r.tt];
    return khung({ nav: nav({ tieuDe: 'Chi tiết kế hoạch', lui: 'Danh sách' }),
      body: theTT2({ tt: r.tt, ma: r.ma, phu: r.ten, ic: 'fa-calendar-check' }, m) +
        '<div class="card" style="margin-top:12px"><div class="hs-1"><span class="c-t2">Tỉ lệ hoàn thành</span><b>' + r.pt + '%</b></div><div class="pg p-' + m + '"><i style="width:' + r.pt + '%"></i></div>' +
        '<div class="hs-1"><span class="hs-p">Bắt đầu ' + r.batDau + ' · Hạn ' + r.han + '</span><span class="lk">Cập nhật tiến độ</span></div></div>' +
        nhomKv('Thông tin chung kế hoạch', [kv('Nội dung chương trình/kế hoạch', r.noiDung), kv('Đơn vị chủ trì', r.chuTri), kv('Đơn vị thực hiện', r.thucHien)]) +
        nhomKv('Thời gian và tiến độ', [kvCo('Số Quyết định', r.soQd), kvCo('Ngày ban hành', r.ngayBh), kv('Ngày bắt đầu triển khai', r.batDau), kv('Hạn hoàn thành', r.han), kvCo('Ngày thực tế hoàn thành', r.thucTe)]) +
        '<div style="height:12px"></div>' + khoiTep(r.tep, 'Tài liệu đính kèm', { chiXem: 1, ghi: r.tep.length ? '' : 'Chưa có tệp đính kèm.' }),
      duoi: btn('Xóa', 'r', 'fa-trash') + btn('Cập nhật', 'f', 'fa-pen') });
  }
  function kiemTienDo(goc, batDau) {
    var pt = doc(goc, 'Tỉ lệ hoàn thành (%)'), t = doc(goc, 'Trạng thái'), tht = doc(goc, 'Ngày thực tế hoàn thành');
    if (!/^\d+$/.test(pt) || +pt > 100) return loi(goc, 'Tỉ lệ hoàn thành (%)', 'Tỉ lệ hoàn thành phải là số nguyên từ 0 đến 100');
    if (t === 'Đã hoàn thành' && tht && so(tht) > so(NAY)) return loi(goc, 'Ngày thực tế hoàn thành', 'Ngày thực tế hoàn thành phải nhỏ hơn hoặc bằng ngày hiện tại');
    if (t === 'Đã hoàn thành' && (!tht || so(tht) < so(batDau))) return loi(goc, 'Ngày thực tế hoàn thành', 'Ngày thực tế hoàn thành bắt buộc nhập và phải lớn hơn hoặc bằng Ngày bắt đầu triển khai');
    return true;
  }
  function capNhatNhanhKh() {
    var l = dsKh(MB.tt), i = MB.tt.iKh13 || 0, r = l[i], d;
    d = MB.bang({ tieuDe: 'Cập nhật tiến độ kế hoạch', noiDung: truong('Tỉ lệ hoàn thành (%)', String(r.pt), { bb: 1, so: 1 }) + truong('Trạng thái', r.tt, { bb: 1, ds: TT_KH }) +
      '<div class="dk-ht">' + truong('Ngày thực tế hoàn thành', r.thucTe, { ngay: 1 }) + '</div>', duoi: btn('Lưu', 'f'),
      bam: [['.sh-f .btn', 'Lưu', function () {
        if (!MB.kiem(d) || !kiemTienDo(d, r.batDau)) return;
        var t = doc(d, 'Trạng thái');
        l = l.slice(); l[i] = Object.assign({}, r, { pt: +doc(d, 'Tỉ lệ hoàn thành (%)'), tt: t, thucTe: t === 'Đã hoàn thành' ? doc(d, 'Ngày thực tế hoàn thành') : '' }); MB.tt.kh13 = l;
        MB.dong(); MB.bao('Cập nhật chương trình, kế hoạch công tác thành công'); veLai();
      }]],
      sau: function (el) { function cn() { hien(el, '.dk-ht', doc(el, 'Trạng thái') === 'Đã hoàn thành'); } el.addEventListener('mb-doi', cn); cn(); } });
  }
  function veFormKh(tt) {
    var sua = !!tt.sua13, r = sua ? dsKh(tt)[tt.iKh13 || 0] : null;
    function g(k, md) { return r ? String(r[k] === undefined ? '' : r[k]) : (md || ''); }
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật kế hoạch' : 'Lập kế hoạch mới', lui: sua ? 'Chi tiết' : 'Danh sách' }),
      body: muc('Thông tin chung kế hoạch', 'fa-calendar-check') +
        truong('Mã chương trình/kế hoạch', g('ma'), { chiDoc: 1, ph: 'Hệ thống tự sinh khi lưu' }) +
        truong('Tên Chương trình/kế hoạch', g('ten'), { bb: 1, cao: 1, ph: 'Nhập tên chính thức của chương trình, kế hoạch' }) +
        truong('Nội dung chương trình/kế hoạch', g('noiDung'), { bb: 1, cao: 1, ph: 'Nhập nội dung chi tiết hoặc mục tiêu thực hiện' }) +
        truong('Đơn vị chủ trì', g('chuTri'), { bb: 1, ds: DON_VI, ph: 'Lựa chọn đơn vị', nguon: 'Danh mục các đơn vị trên hệ thống' }) +
        truong('Đơn vị thực hiện', g('thucHien'), { bb: 1, ds: DON_VI, ph: 'Lựa chọn đơn vị', nguon: 'Danh mục các đơn vị trên hệ thống' }) +
        muc('Thời gian và tiến độ', 'fa-chart-line') +
        truong('Số Quyết định', g('soQd'), { ph: 'Nhập số hiệu quyết định' }) +
        truong('Ngày ban hành', g('ngayBh'), { ngay: 1 }) +
        truong('Ngày bắt đầu triển khai', g('batDau', NAY), { bb: 1, ngay: 1 }) +
        truong('Hạn hoàn thành', g('han'), { bb: 1, ngay: 1 }) +
        truong('Tỉ lệ hoàn thành (%)', g('pt', '0'), { bb: 1, so: 1 }) +
        truong('Trạng thái', g('tt', 'Chưa thực hiện'), { bb: 1, ds: TT_KH }) +
        '<div class="dk-ht">' + truong('Ngày thực tế hoàn thành', g('thucTe'), { ngay: 1 }) + '</div>' +
        muc('Tài liệu đính kèm', 'fa-paperclip') +
        khoiTep(r ? r.tep : [], 'Tài liệu đính kèm', { anNhan: 1, ghi:'Quyết định ban hành, kế hoạch chi tiết, đề án. Định dạng .pdf, .doc, .docx, .zip, .rar, .xls, .xlsx, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp.' }),
      duoi: btn('Hủy', 't') + btn('Lưu', 'f') });
  }
  function luuKh() {
    var b = MB.scr().querySelector('.body');
    if (!MB.kiem()) return;
    var v = { ten: doc(b, 'Tên Chương trình/kế hoạch'), noiDung: doc(b, 'Nội dung chương trình/kế hoạch'), chuTri: doc(b, 'Đơn vị chủ trì'), thucHien: doc(b, 'Đơn vị thực hiện'), soQd: doc(b, 'Số Quyết định'),
      ngayBh: doc(b, 'Ngày ban hành'), batDau: doc(b, 'Ngày bắt đầu triển khai'), han: doc(b, 'Hạn hoàn thành'), tt: doc(b, 'Trạng thái'), thucTe: doc(b, 'Ngày thực tế hoàn thành'), tep: tepCua(b.querySelector('.khoi-tep')) };
    var l = dsKh(MB.tt).slice(), sua = !!MB.tt.sua13, i = MB.tt.iKh13 || 0;
    if (l.some(function (x, j) { return x.ten.toLowerCase() === v.ten.toLowerCase() && !(sua && j === i); })) return loi(b, 'Tên Chương trình/kế hoạch', 'Tên chương trình/kế hoạch đã tồn tại trên hệ thống. Vui lòng nhập tên khác.');
    if (so(v.han) < so(v.batDau)) return loi(b, 'Hạn hoàn thành', 'Hạn hoàn thành phải lớn hơn hoặc bằng Ngày bắt đầu triển khai');
    if (v.ngayBh && so(v.ngayBh) > so(NAY)) return loi(b, 'Ngày ban hành', 'Ngày ban hành phải nhỏ hơn hoặc bằng ngày hiện tại');
    if (so(v.batDau) > so(NAY)) return loi(b, 'Ngày bắt đầu triển khai', 'Ngày bắt đầu triển khai phải nhỏ hơn hoặc bằng ngày hiện tại');
    if (!kiemTienDo(b, v.batDau)) return;
    v.pt = +doc(b, 'Tỉ lệ hoàn thành (%)'); if (v.tt !== 'Đã hoàn thành') v.thucTe = '';
    v.loai = sua ? l[i].loai : 'Chuyên đề';
    if (sua) l[i] = Object.assign({}, l[i], v); else { v.ma = maMoi(l, 'KH-CT-' + NAM + '-'); l.unshift(v); MB.tt.iKh13 = 0; }
    MB.tt.kh13 = l;
    MB.bao(sua ? 'Cập nhật chương trình, kế hoạch công tác thành công' : 'Thêm mới kế hoạch công tác thành công');
    MB.di('II.13-06');
  }

  /* ---------- Tab 3: Rà soát, hệ thống hóa, hợp nhất, pháp điển ---------- */
  function locHs(tt) { return tt.loc13c || {}; }
  function khopHs(r, l) {
    return (!l.loai || r.loai === l.loai) && (!l.lv || r.linhVuc === l.lv) && (!l.kq || r.kq === l.kq) && (!l.tt || r.ttHs === l.tt) && (!l.nam || r.nam === l.nam) &&
      (!l.tu || so(r.ngayBh) >= so(l.tu)) && (!l.den || so(r.ngayBh) <= so(l.den));
  }
  function veDsHs(tt) {
    var all = dsHs(tt), l = locHs(tt), kq = [], c = [];
    all.forEach(function (r, i) { if (khopHs(r, l)) kq.push(theDs({ ma: r.ma, tt: r.ttHs, mau: MAU_HS[r.ttHs], tieu: r.tenVb + ' (' + r.soKh + ')', phu: [r.loai + ' · ' + r.linhVuc + ' · ' + r.kq, 'Phụ trách: ' + r.canBo + ' · Hoàn thành dự kiến ' + r.ngayDk], i: i })); });
    if (l.lv) c.push('Lĩnh vực: ' + l.lv); if (l.kq) c.push('Kết quả rà soát: ' + l.kq); if (l.tt) c.push('Trạng thái: ' + l.tt); if (l.nam) c.push('Năm: ' + l.nam);
    if (l.tu || l.den) c.push('Ngày ban hành ' + (l.tu || '...') + ' - ' + (l.den || '...'));
    var ch = ['Tất cả'].concat(LOAI_TM);
    return khung({ nav: nav({ tieuDe: 'Rà soát, pháp điển', lui: 'Tham mưu', phai: navPhai() }),
      body: oSo([['Tổng hồ sơ', all.length, '#1E3A8A'], ['Hoàn thành', dem(all, 'ttHs', 'Hoàn thành'), '#059669'], ['Cần sửa đổi', dem(all, 'kq', 'Cần sửa đổi'), '#D97706'], ['Cần bãi bỏ', dem(all, 'kq', 'Cần bãi bỏ'), '#DC2626']]) +
        tim('Nhập số hiệu hồ sơ hoặc tên văn bản') + chipsCuon(ch, Math.max(0, ch.indexOf(l.loai || 'Tất cả'))) + dangLoc(c) + dongDem(kq.length, 'hồ sơ', 'Kết xuất') +
        (kq.length ? kq.join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function locHsMo() {
    var l = locHs(MB.tt);
    moLoc(truong('Loại tham mưu', l.loai || 'Tất cả', { ds: ['Tất cả'].concat(LOAI_TM) }) + truong('Lĩnh vực pháp luật', l.lv || 'Tất cả', { ds: ['Tất cả'].concat(LINH_VUC) }) +
      truong('Kết quả rà soát', l.kq || 'Tất cả', { ds: ['Tất cả'].concat(KQ_RS) }) + truong('Trạng thái hồ sơ', l.tt || 'Tất cả', { ds: ['Tất cả'].concat(TT_HS) }) +
      truong('Năm thực hiện', l.nam || 'Tất cả', { ds: ['Tất cả', '2026', '2025', '2024'] }) +
      '<div class="c-t2" style="margin:2px 0 8px">Ngày ban hành văn bản</div>' + truong('Từ ngày', l.tu || '', { ngay: 1 }) + truong('Đến ngày', l.den || '', { ngay: 1 }),
      function (d) {
        var tu = doc(d, 'Từ ngày'), den = doc(d, 'Đến ngày');
        if (tu && den && so(tu) > so(den)) return loi(d, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày');
        MB.tt.loc13c = { loai: tat(doc(d, 'Loại tham mưu')), lv: tat(doc(d, 'Lĩnh vực pháp luật')), kq: tat(doc(d, 'Kết quả rà soát')), tt: tat(doc(d, 'Trạng thái hồ sơ')), nam: tat(doc(d, 'Năm thực hiện')), tu: tu, den: den };
      }, function () { MB.tt.loc13c = {}; });
  }
  /* Kết xuất danh sách hồ sơ: Excel cả danh sách; Word, PDF theo hồ sơ được chọn */
  function moXuatHs() {
    var all = dsHs(MB.tt), l = locHs(MB.tt), kq = all.filter(function (r) { return khopHs(r, l); }), d;
    d = MB.bang({ tieuDe: 'Kết xuất hồ sơ tham mưu', noiDung: seg(['Excel', 'Word', 'PDF'], 0) +
      '<div class="hs-p" style="margin-bottom:6px">Bắt buộc chọn hồ sơ khi kết xuất Word, PDF.</div>' +
      '<div class="card">' + (kq.length ? kq.map(function (r) { return oTich(r.ma + ' · ' + r.tenVb, false); }).join('') : '<div class="hs-p">Không có hồ sơ.</div>') + '</div>',
      duoi: btn('Kết xuất', 'f', 'fa-file-export'),
      bam: [['.sh-f .btn', 'Kết xuất', function () {
        var k = [].indexOf.call(d.querySelector('.seg').children, d.querySelector('.seg .on')), dinh = ['Excel', 'Word', 'PDF'][k];
        var chon = [].filter.call(d.querySelectorAll('.ck'), function (c) { return c.querySelector('.fa-square-check'); }).length;
        if (k === 0) { if (!kq.length) { MB.bao('Không có dữ liệu để xuất Excel.'); return; } MB.dong(); MB.chiaSe('Danh_sach_ho_so_tham_muu.xlsx'); return; }
        if (!chon) { MB.bao('Vui lòng chọn ít nhất một hồ sơ để kết xuất ' + dinh + '.'); return; }
        MB.dong(); MB.chiaSe('Ho_so_tham_muu_' + chon + '_ho_so.' + (k === 1 ? 'docx' : 'pdf'));
      }]] });
  }
  function veCtHs(tt) {
    var r = dsHs(tt)[tt.iHs13 || 0], t = r.tep || {};
    var bon = r.loai === 'Hệ thống hóa' ? nhomKv('Hệ thống hóa', [kv('Tên kỳ hệ thống hóa', r.ky), kv('Thời điểm hệ thống hóa', r.thoiDiem), kv('Kết quả xếp loại trong danh mục', r.xepLoai), kv('Loại danh mục đầu ra', r.dmRa),
      kv('Cơ quan chủ trì hệ thống hóa', r.cqHth), kvCo('Quyết định công bố kết quả', r.qdCb), kvCo('Ngày công bố kết quả', r.ngayCb)])
      : r.loai === 'Pháp điển' ? nhomKv('Pháp điển', [kv('Hình thức thực hiện pháp điển', r.htPd), kvCo('Đề mục cần cập nhật', r.htPd === HT_PD[1] ? r.deMucCn : ''), kv('Chủ đề pháp điển', r.chuDe), kv('Tên đề mục pháp điển', r.deMuc),
        kv('Mã đề mục', r.maDm), kvCo('Vị trí trong đề mục', r.viTri), kv('Bộ/cơ quan thực hiện pháp điển', r.cqPd), kvCo('Ngày hoàn thành pháp điển', r.ngayPd)])
      : r.loai === 'Hợp nhất' ? nhomKv('Hợp nhất', [kv('Văn bản gốc được hợp nhất', r.vbGoc), kv('Văn bản sửa đổi, bổ sung qua từng lần', r.vbSd), kv('Số, ký hiệu văn bản hợp nhất', r.soHn), kv('Ngày ký văn bản hợp nhất', r.ngayKyHn),
        kv('Người ký', r.nguoiKy), kv('Thời hạn hoàn thành hợp nhất theo quy định', r.hanHn), kvCo('Ghi chú nội dung hợp nhất', r.ghiHn)]) : '';
    var tep = TEP_HS.filter(function (x) { return t[x[0]] && t[x[0]].length; }).map(function (x) { return khoiTep(t[x[0]], x[1], { chiXem: 1 }); }).join('');
    return khung({ nav: nav({ tieuDe: 'Chi tiết hồ sơ tham mưu', lui: 'Danh sách', phai: nutThem() }),
      body: theTT2({ tt: r.ttHs, ma: r.ma, phu: r.loai + ' · ' + r.tenVb, ic: 'fa-magnifying-glass-chart' }, MAU_HS[r.ttHs]) +
        nhomKv('Định danh hồ sơ', [kv('Ngày lập hồ sơ', r.ngayLap), kv('Loại tham mưu', r.loai), kv('Lĩnh vực pháp luật', r.linhVuc), kv('Năm thực hiện', r.nam), kvCo('Số/Kế hoạch căn cứ thực hiện', r.canCuKh),
          kv('Đơn vị chủ trì', r.donVi), kv('Cán bộ phụ trách', r.canBo), kvCo('Ghi chú định danh', r.ghiDd)]) +
        nhomKv('Thông tin văn bản QPPL', [kv('Tên văn bản', r.tenVb), kv('Số, ký hiệu văn bản', r.soKh), kv('Loại văn bản', r.loaiVb), kv('Cơ quan ban hành', r.cqBh), kv('Ngày ban hành', r.ngayBh),
          kv('Ngày có hiệu lực', r.ngayHl), kvCo('Ngày hết hiệu lực', r.ngayHhl), kv('Hiệu lực hiện tại', r.hieuLuc), kvCo('Văn bản thay thế/sửa đổi liên quan', r.vbLq), kvCo('Tóm tắt nội dung văn bản', r.tomTat)]) +
        nhomKv('Kết quả rà soát và đánh giá', [kv('Kết quả rà soát', r.kq), kvCo('Nội dung cụ thể cần sửa đổi/bổ sung', r.ndSd), kvCo('Mâu thuẫn/chồng chéo với văn bản khác', r.mauThuan),
          kvCo('Bất cập, vướng mắc trong thực tiễn thi hành', r.batCap), kv('Kiến nghị xử lý', r.kienNghi), kv('Cơ quan có thẩm quyền xử lý', r.cqXl), kv('Mức độ ưu tiên', r.uuTien), kvCo('Thời hạn xử lý kiến nghị', r.hanXl)]) +
        bon +
        nhomKv('Tiến độ thực hiện', [kv('Căn cứ thực hiện', r.canCu), kv('Giai đoạn hiện tại', r.giaiDoan), kv('Ngày bắt đầu rà soát', r.ngayBd), kv('Ngày hoàn thành dự kiến', r.ngayDk), kvCo('Ngày hoàn thành thực tế', r.ngayTt), kvCo('Ghi chú tiến độ', r.ghiTd)]) +
        '<div class="gh">Tài liệu đính kèm</div>' + (tep || '<div class="hs-p" style="padding:0 16px">Chưa có tệp đính kèm.</div>'),
      duoi: btn('Xóa', 'r', 'fa-trash') + btn('Chỉnh sửa', 'f', 'fa-pen') });
  }
  function xoaHs() {
    var l = dsHs(MB.tt), i = MB.tt.iHs13 || 0, r = l[i], d;
    d = MB.bang({ tieuDe: 'Xóa hồ sơ tham mưu', noiDung: nhom('', [kv('Số hiệu hồ sơ', r.ma), kv('Tên văn bản', r.tenVb), kv('Trạng thái hồ sơ', tg2(r.ttHs, MAU_HS[r.ttHs]))]) +
      '<div style="height:12px"></div>' + truong('Lý do xóa', '', { bb: 1, cao: 1, ph: 'Nhập lý do thực hiện xóa' }), duoi: btn('Hủy', 't') + btn('Xóa', 'r'),
      bam: [['.sh-f .btn', 'Hủy', MB.dong], ['.sh-f .btn', 'Xóa', function () {
        if (!doc(d, 'Lý do xóa')) return loi(d, 'Lý do xóa', 'Lý do xóa là trường bắt buộc');
        l = l.slice(); l.splice(i, 1); MB.tt.hs13 = l; MB.dong(); MB.bao('Xóa hồ sơ tham mưu thành công'); MB.di('II.13-10');
      }]] });
  }
  /* ---------- II.13-12 đến II.13-17 Thêm mới, cập nhật hồ sơ rà soát: 6 bước, mỗi bước một màn (quy tắc 5a) ----------
     Giá trị đã nhập ở các bước giữ trong MB.tt.nhap13 theo nhãn trường; tệp theo khóa 'tep:<nhãn>'. */
  var MA_H = ['II.13-12', 'II.13-13', 'II.13-14', 'II.13-15', 'II.13-16', 'II.13-17'];
  function thanhBuoc(ds, i) {
    return '<div style="margin-top:10px">' + buoc(ds, i).replace(/<div class="st /g, '<div style="flex:1 1 0;min-width:0" class="st ').replace(/<span class="st-l"><\/span>/g, '<span class="st-l" style="flex:0 0 4px"></span>') + '</div>';
  }
  function docMan(goc) {
    var v = {};
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n'); if (!n || !n.firstChild || !fl.querySelector('.ip')) return;
      var ten = n.firstChild.textContent.replace('*', '').trim(); v[ten] = doc(goc, ten);
    });
    [].forEach.call(goc.querySelectorAll('.khoi-tep'), function (k) { v['tep:' + k.querySelector('.fl-n').textContent.replace('*', '').trim()] = tepCua(k); });
    return v;
  }
  function moFormHs(sua) { MB.tt.sua13 = sua ? 1 : 0; MB.tt.nhap13 = null; MA_H.forEach(function (m) { MB.xoaGt(m); }); MB.di(MA_H[0]); }
  function thanHs(j, tt) {
    var r = tt.sua13 ? dsHs(tt)[tt.iHs13 || 0] : null, d = tt.nhap13 || {}, t = (r && r.tep) || {};
    function g(nhan, k, md) { return d[nhan] !== undefined ? d[nhan] : (r ? (r[k] || '') : (md || '')); }
    function tp(x) { return d['tep:' + x[1]] !== undefined ? d['tep:' + x[1]] : (t[x[0]] || []); }
    var loai = g('Loại tham mưu', 'loai');
    if (j === 0) return muc('Định danh hồ sơ', 'fa-id-card') +
      truong('Số hiệu hồ sơ', r ? r.ma : '', { chiDoc: 1, ph: 'Hệ thống tự sinh khi lưu' }) + truong('Ngày lập hồ sơ', r ? r.ngayLap : NAY, { chiDoc: 1 }) +
      truong('Loại tham mưu', loai, { bb: 1, ds: LOAI_TM }) + truong('Lĩnh vực pháp luật', g('Lĩnh vực pháp luật', 'linhVuc'), { bb: 1, ds: LINH_VUC }) +
      truong('Năm thực hiện', g('Năm thực hiện', 'nam', NAM), { bb: 1, so: 1, ph: 'Ví dụ: 2026' }) + truong('Số/Kế hoạch căn cứ thực hiện', g('Số/Kế hoạch căn cứ thực hiện', 'canCuKh'), { ph: 'Nhập số hiệu hoặc tên kế hoạch căn cứ' }) +
      truong('Đơn vị chủ trì', g('Đơn vị chủ trì', 'donVi'), { bb: 1, ds: DON_VI, nguon: 'Danh mục đơn vị trên hệ thống' }) + truong('Cán bộ phụ trách', g('Cán bộ phụ trách', 'canBo', TOI), { bb: 1, ds: CAN_BO }) +
      truong('Ghi chú định danh', g('Ghi chú định danh', 'ghiDd'), { cao: 1, ph: 'Nhập ghi chú về định danh hồ sơ' });
    if (j === 1) return muc('Thông tin văn bản QPPL', 'fa-book-open') +
      truong('Tên văn bản', g('Tên văn bản', 'tenVb'), { bb: 1, cao: 1, ph: 'Nhập tên đầy đủ của văn bản' }) + truong('Số, ký hiệu văn bản', g('Số, ký hiệu văn bản', 'soKh'), { bb: 1, ph: 'Ví dụ: 99/2022/NĐ-CP' }) +
      truong('Loại văn bản', g('Loại văn bản', 'loaiVb'), { bb: 1, ds: LOAI_VB3, nguon: 'Danh mục loại văn bản QPPL' }) + truong('Cơ quan ban hành', g('Cơ quan ban hành', 'cqBh'), { bb: 1, ds: CQ_BH, nguon: 'Danh mục cơ quan ban hành văn bản' }) +
      truong('Ngày ban hành', g('Ngày ban hành', 'ngayBh'), { bb: 1, ngay: 1 }) + truong('Ngày có hiệu lực', g('Ngày có hiệu lực', 'ngayHl'), { bb: 1, ngay: 1 }) + truong('Ngày hết hiệu lực', g('Ngày hết hiệu lực', 'ngayHhl'), { ngay: 1 }) +
      truong('Hiệu lực hiện tại', g('Hiệu lực hiện tại', 'hieuLuc', 'Còn hiệu lực'), { bb: 1, ds: HIEU_LUC }) + truong('Văn bản thay thế/sửa đổi liên quan', g('Văn bản thay thế/sửa đổi liên quan', 'vbLq'), { ph: 'Nhập số hiệu văn bản liên quan (nếu có)' }) +
      truong('Tóm tắt nội dung văn bản', g('Tóm tắt nội dung văn bản', 'tomTat'), { cao: 1, ph: 'Nhập tóm tắt nội dung chính' });
    if (j === 2) return muc('Kết quả rà soát và đánh giá', 'fa-list-check') +
      truong('Kết quả rà soát', g('Kết quả rà soát', 'kq'), { bb: 1, ds: KQ_RS }) +
      '<div class="dk-sd">' + truong('Nội dung cụ thể cần sửa đổi/bổ sung', g('Nội dung cụ thể cần sửa đổi/bổ sung', 'ndSd'), { bb: 1, cao: 1, ph: 'Nhập nội dung cần sửa đổi, bổ sung' }) + '</div>' +
      truong('Mâu thuẫn/chồng chéo với văn bản khác', g('Mâu thuẫn/chồng chéo với văn bản khác', 'mauThuan'), { cao: 1, ph: 'Nhập nội dung mâu thuẫn, chồng chéo (nếu có)' }) +
      truong('Bất cập, vướng mắc trong thực tiễn thi hành', g('Bất cập, vướng mắc trong thực tiễn thi hành', 'batCap'), { cao: 1, ph: 'Nhập bất cập, vướng mắc (nếu có)' }) +
      truong('Kiến nghị xử lý', g('Kiến nghị xử lý', 'kienNghi'), { bb: 1, ds: KIEN_NGHI }) + truong('Cơ quan có thẩm quyền xử lý', g('Cơ quan có thẩm quyền xử lý', 'cqXl'), { bb: 1, ds: CQ_XL, nguon: 'Danh mục cơ quan giải quyết kiến nghị' }) +
      truong('Mức độ ưu tiên', g('Mức độ ưu tiên', 'uuTien', 'Theo kế hoạch'), { bb: 1, ds: UU_TIEN }) + truong('Thời hạn xử lý kiến nghị', g('Thời hạn xử lý kiến nghị', 'hanXl'), { ngay: 1 });
    if (j === 3) {
      if (!loai) return ghiNho('Vui lòng chọn Loại tham mưu tại Bước 1 để hiển thị thông tin của bước này.');
      if (loai === 'Rà soát') return ghiNho('Loại tham mưu «Rà soát» không có thông tin hệ thống hóa, hợp nhất, pháp điển. Chọn Tiếp tục để sang bước sau.');
      if (loai === 'Hệ thống hóa') return muc('Hệ thống hóa', 'fa-layer-group') +
        truong('Tên kỳ hệ thống hóa', g('Tên kỳ hệ thống hóa', 'ky'), { bb: 1, ds: KY_HTH }) + truong('Thời điểm hệ thống hóa', g('Thời điểm hệ thống hóa', 'thoiDiem'), { chiDoc: 1, ph: 'Tự động tính theo kỳ đã chọn' }) +
        truong('Kết quả xếp loại trong danh mục', g('Kết quả xếp loại trong danh mục', 'xepLoai'), { bb: 1, ds: XEP_LOAI }) + truong('Loại danh mục đầu ra', g('Loại danh mục đầu ra', 'dmRa'), { bb: 1, ds: DM_RA }) +
        truong('Cơ quan chủ trì hệ thống hóa', g('Cơ quan chủ trì hệ thống hóa', 'cqHth', 'Bộ Tư pháp'), { bb: 1, ds: CQ_HTH }) +
        truong('Quyết định công bố kết quả hệ thống hóa của Bộ trưởng Bộ Tư pháp', g('Quyết định công bố kết quả hệ thống hóa của Bộ trưởng Bộ Tư pháp', 'qdCb'), { bb: 1, ph: 'Nhập số quyết định công bố' }) +
        truong('Ngày công bố kết quả', g('Ngày công bố kết quả', 'ngayCb'), { bb: 1, ngay: 1 });
      if (loai === 'Pháp điển') {
        var cd = g('Chủ đề pháp điển', 'chuDe'), dm = cd && DE_MUC[cd] ? DE_MUC[cd].map(function (x) { return x[0]; }) : TEN_DM;
        return muc('Pháp điển', 'fa-book') +
          truong('Hình thức thực hiện pháp điển', g('Hình thức thực hiện pháp điển', 'htPd'), { bb: 1, ds: HT_PD }) +
          '<div class="dk-cn">' + truong('Đề mục cần cập nhật', g('Đề mục cần cập nhật', 'deMucCn'), { bb: 1, ds: TEN_DM, nguon: 'Danh mục đề mục đã công bố' }) + '</div>' +
          truong('Chủ đề pháp điển', cd, { bb: 1, ds: CHU_DE, nguon: 'Danh mục 45 chủ đề pháp điển' }) + truong('Tên đề mục pháp điển', g('Tên đề mục pháp điển', 'deMuc'), { bb: 1, ds: dm, nguon: 'Danh mục 265 đề mục thuộc chủ đề được chọn' }) +
          truong('Mã đề mục', g('Mã đề mục', 'maDm'), { chiDoc: 1, ph: 'Tự sinh theo chủ đề và đề mục' }) + truong('Vị trí trong đề mục', g('Vị trí trong đề mục', 'viTri'), { ph: 'Phần, Chương, Mục, Tiểu mục, Điều, Điểm' }) +
          truong('Bộ/cơ quan thực hiện pháp điển', g('Bộ/cơ quan thực hiện pháp điển', 'cqPd', 'Bộ Tư pháp'), { bb: 1, ds: CQ_PD, nguon: 'Danh mục cơ quan thực hiện pháp điển' }) +
          truong('Ngày hoàn thành pháp điển', g('Ngày hoàn thành pháp điển', 'ngayPd'), { ngay: 1 });
      }
      var bh = g('Ngày ban hành', 'ngayBh');
      return muc('Hợp nhất', 'fa-object-group') +
        truong('Danh sách văn bản gốc được hợp nhất', g('Danh sách văn bản gốc được hợp nhất', 'vbGoc'), { bb: 1, cao: 1, ph: 'Nhập số hiệu, tên văn bản gốc' }) +
        truong('Danh sách văn bản sửa đổi, bổ sung qua từng lần', g('Danh sách văn bản sửa đổi, bổ sung qua từng lần', 'vbSd'), { bb: 1, cao: 1, ph: 'Nhập số hiệu, tên các văn bản sửa đổi' }) +
        truong('Số, ký hiệu văn bản hợp nhất', g('Số, ký hiệu văn bản hợp nhất', 'soHn'), { bb: 1, ph: 'Ví dụ: 02/VBHN-BTP' }) + truong('Ngày ký văn bản hợp nhất', g('Ngày ký văn bản hợp nhất', 'ngayKyHn'), { bb: 1, ngay: 1 }) +
        truong('Người ký', g('Người ký', 'nguoiKy'), { bb: 1, ph: 'Họ tên, chức danh người ký' }) +
        truong('Thời hạn hoàn thành hợp nhất theo quy định', bh ? congNgayLv(bh, 5) : '', { chiDoc: 1, ph: 'Tự động tính' }) +
        truong('Ghi chú nội dung hợp nhất', g('Ghi chú nội dung hợp nhất', 'ghiHn'), { cao: 1, ph: 'Nhập ghi chú về nội dung hợp nhất' });
    }
    if (j === 4) return muc('Tiến độ thực hiện', 'fa-chart-line') +
      truong('Trạng thái hồ sơ', g('Trạng thái hồ sơ', 'ttHs', 'Mới tạo'), { bb: 1, ds: TT_HS }) + truong('Căn cứ thực hiện', g('Căn cứ thực hiện', 'canCu'), { bb: 1, ds: CAN_CU }) +
      truong('Giai đoạn hiện tại', g('Giai đoạn hiện tại', 'giaiDoan', 'Thu thập'), { bb: 1, ds: GIAI_DOAN }) + truong('Ngày bắt đầu rà soát', g('Ngày bắt đầu rà soát', 'ngayBd', NAY), { bb: 1, ngay: 1 }) +
      truong('Ngày hoàn thành dự kiến', g('Ngày hoàn thành dự kiến', 'ngayDk'), { bb: 1, ngay: 1 }) +
      truong('Ngày hoàn thành thực tế', g('Ngày hoàn thành thực tế', 'ngayTt'), { ngay: 1, goiY: 'Bắt buộc khi Trạng thái hồ sơ là «Hoàn thành».' }) +
      truong('Ghi chú tiến độ', g('Ghi chú tiến độ', 'ghiTd'), { cao: 1, ph: 'Nhập ghi chú về tiến độ thực hiện' });
    var dauRa = loai === 'Hợp nhất' || loai === 'Pháp điển';
    return muc('Đính kèm tài liệu', 'fa-paperclip') +
      khoiTep(tp(TEP_HS[0]), TEP_HS[0][1], { bb: 1, ghi: 'Định dạng .pdf, .doc, .docx, .zip, .rar, .jpg, .jpeg, .png; tối đa 20MB.' }) +
      khoiTep(tp(TEP_HS[1]), TEP_HS[1][1], { ghi: 'Định dạng .pdf, .doc, .docx, .jpg, .jpeg, .png; tối đa 20MB.' }) +
      khoiTep(tp(TEP_HS[2]), TEP_HS[2][1], { ghi: 'Định dạng .pdf, .doc, .docx, .jpg, .jpeg, .png; tối đa 20MB.' }) +
      khoiTep(tp(TEP_HS[3]), TEP_HS[3][1], { ghi: 'Định dạng .pdf, .doc, .docx, .jpg, .jpeg, .png; tối đa 20MB.' }) +
      '<div class="tep-dau-ra">' + khoiTep(tp(TEP_HS[4]), TEP_HS[4][1], { bb: dauRa, ghi: 'Bắt buộc khi Loại tham mưu là Hợp nhất hoặc Pháp điển. Định dạng .pdf, .doc, .docx, .zip, .jpg, .jpeg, .png; tối đa 20MB.' }) + '</div>' +
      khoiTep(tp(TEP_HS[5]), TEP_HS[5][1], { ghi: 'Định dạng .pdf, .doc, .docx, .zip, .rar, .jpg, .jpeg, .png; tối đa 20MB.' });
  }
  function toanBoHs() { var d = document.createElement('div'); d.innerHTML = BUOC.map(function (x, j) { return thanHs(j, MB.tt); }).join(''); return docMan(d); }
  function ghiNhapHs() { MB.tt.nhap13 = Object.assign({}, MB.tt.nhap13 || {}, docMan(MB.scr().querySelector('.body'))); }
  function buocNgan(tt) {
    var loai = (tt.nhap13 || {})['Loại tham mưu'] || (tt.sua13 ? dsHs(tt)[tt.iHs13 || 0].loai : '');
    return ['Định danh', 'Văn bản', 'Rà soát', ['Hệ thống hóa', 'Hợp nhất', 'Pháp điển'].indexOf(loai) >= 0 ? loai : 'Hợp nhất, pháp điển', 'Tiến độ', 'Tài liệu'];
  }
  function veBuocHs(j) {
    return function (tt) {
      var sua = !!tt.sua13, cuoi = j === BUOC.length - 1;
      return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật hồ sơ tham mưu' : 'Thêm mới hồ sơ tham mưu', lui: j ? 'Bước ' + j : (sua ? 'Chi tiết' : 'Danh sách') }),
        body: thanhBuoc(buocNgan(tt), j) + thanHs(j, tt),
        duoi: (j ? btn('Quay lại', 't') : '') + btn('Lưu nháp', 't') + btn(cuoi ? 'Lưu' : 'Tiếp tục', 'f') });
    };
  }
  function luiHs(j) { ghiNhapHs(); MB.xoaGt(MA_H[j - 1]); MB.di(MA_H[j - 1], -1); }
  function capNhatHs(scr, e) {
    var b = scr.querySelector('.body');
    hien(b, '.dk-sd', doc(b, 'Kết quả rà soát') === 'Cần sửa đổi'); hien(b, '.dk-cn', doc(b, 'Hình thức thực hiện pháp điển') === HT_PD[1]);
    var fl = e && e.target && e.target.closest ? e.target.closest('.fl') : null; if (!fl || !fl.querySelector('.fl-n')) return;
    var ten = fl.querySelector('.fl-n').firstChild.textContent.replace('*', '').trim();
    if (ten === 'Tên kỳ hệ thống hóa') { var m = /(\d{4})$/.exec(doc(b, ten)); datGt(b, 'Thời điểm hệ thống hóa', m ? '31/12/' + m[1] : ''); }
    if (ten === 'Chủ đề pháp điển') { var ip = flCua(b, 'Tên đề mục pháp điển').querySelector('.ip'); ip.dataset.ds = JSON.stringify(DE_MUC[doc(b, ten)].map(function (x) { return x[0]; })); datChu(ip, ''); datGt(b, 'Mã đề mục', ''); }
    if (ten === 'Tên đề mục pháp điển') { var cd = DE_MUC[doc(b, 'Chủ đề pháp điển')] || [].concat.apply([], CHU_DE.map(function (c) { return DE_MUC[c]; })), f = cd.filter(function (x) { return x[0] === doc(b, ten); })[0]; datGt(b, 'Mã đề mục', f ? f[1] : ''); }
  }
  /* Kiểm một bước trên màn đang mở: 0 hợp lệ, 1 thiếu trường bắt buộc, 2 sai logic ngày hoặc định dạng */
  function kiemBuoc(j) {
    var b = MB.scr().querySelector('.body'), sai = 'Dữ liệu nhập vào không hợp lệ. Vui lòng kiểm tra lại.', V = toanBoHs();
    function gt(nhan) { return flCua(b, nhan) ? doc(b, nhan) : (V[nhan] || ''); }
    var loai = gt('Loại tham mưu');
    if (!MB.kiem(b)) return 1;
    if (j === 0 && !/^\d{4}$/.test(doc(b, 'Năm thực hiện'))) { loi(b, 'Năm thực hiện', sai); return 2; }
    if (j === 1) {
      var bh = doc(b, 'Ngày ban hành'), hl = doc(b, 'Ngày có hiệu lực'), hhl = doc(b, 'Ngày hết hiệu lực');
      if (so(bh) > so(NAY)) { loi(b, 'Ngày ban hành', sai); return 2; }
      if (so(hl) < so(bh)) { loi(b, 'Ngày có hiệu lực', sai); return 2; }
      if (hhl && so(hhl) < so(hl)) { loi(b, 'Ngày hết hiệu lực', sai); return 2; }
    }
    if (j === 2) { var hx = doc(b, 'Thời hạn xử lý kiến nghị'); if (hx && so(hx) < so(gt('Ngày lập hồ sơ'))) { loi(b, 'Thời hạn xử lý kiến nghị', sai); return 2; } }
    if (j === 3 && loai === 'Hệ thống hóa' && so(doc(b, 'Ngày công bố kết quả')) > so(NAY)) { loi(b, 'Ngày công bố kết quả', sai); return 2; }
    if (j === 3 && loai === 'Pháp điển') { var pd = doc(b, 'Ngày hoàn thành pháp điển'); if (pd && so(pd) < so(gt('Ngày bắt đầu rà soát'))) { loi(b, 'Ngày hoàn thành pháp điển', sai); return 2; } }
    if (j === 4) {
      var bd = doc(b, 'Ngày bắt đầu rà soát'), dk = doc(b, 'Ngày hoàn thành dự kiến'), tht = doc(b, 'Ngày hoàn thành thực tế');
      if (so(dk) < so(bd)) { loi(b, 'Ngày hoàn thành dự kiến', 'Ngày hoàn thành dự kiến phải lớn hơn hoặc bằng Ngày bắt đầu rà soát.'); return 2; }
      if (doc(b, 'Trạng thái hồ sơ') === 'Hoàn thành' && (!tht || so(tht) < so(bd) || so(tht) > so(NAY))) { loi(b, 'Ngày hoàn thành thực tế', 'Ngày hoàn thành thực tế bắt buộc nhập, phải lớn hơn hoặc bằng Ngày bắt đầu rà soát và nhỏ hơn hoặc bằng ngày hiện tại.'); return 2; }
    }
    return 0;
  }
  function tiepHs(j) { if (kiemBuoc(j)) return; ghiNhapHs(); MB.xoaGt(MA_H[j + 1]); MB.di(MA_H[j + 1]); }
  var F_HS = { ngayLap: 'Ngày lập hồ sơ', loai: 'Loại tham mưu', linhVuc: 'Lĩnh vực pháp luật', nam: 'Năm thực hiện', canCuKh: 'Số/Kế hoạch căn cứ thực hiện', donVi: 'Đơn vị chủ trì', canBo: 'Cán bộ phụ trách',
    ghiDd: 'Ghi chú định danh', tenVb: 'Tên văn bản', soKh: 'Số, ký hiệu văn bản', loaiVb: 'Loại văn bản', cqBh: 'Cơ quan ban hành', ngayBh: 'Ngày ban hành', ngayHl: 'Ngày có hiệu lực', ngayHhl: 'Ngày hết hiệu lực',
    hieuLuc: 'Hiệu lực hiện tại', vbLq: 'Văn bản thay thế/sửa đổi liên quan', tomTat: 'Tóm tắt nội dung văn bản', kq: 'Kết quả rà soát', ndSd: 'Nội dung cụ thể cần sửa đổi/bổ sung',
    mauThuan: 'Mâu thuẫn/chồng chéo với văn bản khác', batCap: 'Bất cập, vướng mắc trong thực tiễn thi hành', kienNghi: 'Kiến nghị xử lý', cqXl: 'Cơ quan có thẩm quyền xử lý', uuTien: 'Mức độ ưu tiên',
    hanXl: 'Thời hạn xử lý kiến nghị', ky: 'Tên kỳ hệ thống hóa', thoiDiem: 'Thời điểm hệ thống hóa', xepLoai: 'Kết quả xếp loại trong danh mục', dmRa: 'Loại danh mục đầu ra', cqHth: 'Cơ quan chủ trì hệ thống hóa',
    qdCb: 'Quyết định công bố kết quả hệ thống hóa của Bộ trưởng Bộ Tư pháp', ngayCb: 'Ngày công bố kết quả', htPd: 'Hình thức thực hiện pháp điển', deMucCn: 'Đề mục cần cập nhật', chuDe: 'Chủ đề pháp điển',
    deMuc: 'Tên đề mục pháp điển', maDm: 'Mã đề mục', viTri: 'Vị trí trong đề mục', cqPd: 'Bộ/cơ quan thực hiện pháp điển', ngayPd: 'Ngày hoàn thành pháp điển', vbGoc: 'Danh sách văn bản gốc được hợp nhất',
    vbSd: 'Danh sách văn bản sửa đổi, bổ sung qua từng lần', soHn: 'Số, ký hiệu văn bản hợp nhất', ngayKyHn: 'Ngày ký văn bản hợp nhất', nguoiKy: 'Người ký', hanHn: 'Thời hạn hoàn thành hợp nhất theo quy định',
    ghiHn: 'Ghi chú nội dung hợp nhất', ttHs: 'Trạng thái hồ sơ', canCu: 'Căn cứ thực hiện', giaiDoan: 'Giai đoạn hiện tại', ngayBd: 'Ngày bắt đầu rà soát', ngayDk: 'Ngày hoàn thành dự kiến',
    ngayTt: 'Ngày hoàn thành thực tế', ghiTd: 'Ghi chú tiến độ' };
  /* Lưu nháp chỉ cần Loại tham mưu; Lưu kiểm lần lượt từng bước (mở màn của bước để hiện lỗi ngay dưới ô), dừng ở bước đầu tiên có lỗi. */
  function luuHs(nhap) {
    var j0 = MA_H.indexOf(MB.DM.cur), V;
    ghiNhapHs(); V = toanBoHs();
    if (nhap) {
      if (!V['Loại tham mưu']) { if (j0) MB.di(MA_H[0], 0); loi(MB.scr().querySelector('.body'), 'Loại tham mưu', 'Thông tin định danh hồ sơ không được để trống.'); return; }
    } else {
      for (var j = 0; j < BUOC.length; j++) {
        if (j !== j0) MB.di(MA_H[j], 0);
        var k = kiemBuoc(j); if (k) { if (k === 1) MB.bao('Vui lòng hoàn thiện đầy đủ thông tin bắt buộc tại các bước trước khi Lưu.'); return; }
      }
    }
    var v = {}, l = dsHs(MB.tt).slice(), sua = !!MB.tt.sua13, i = MB.tt.iHs13 || 0;
    Object.keys(F_HS).forEach(function (x) { v[x] = V[F_HS[x]] || ''; });
    v.tep = {}; TEP_HS.forEach(function (x) { v.tep[x[0]] = V['tep:' + x[1]] || []; });
    if (sua) l[i] = Object.assign({}, l[i], v); else { v.ngayLap = NAY; v.ma = maMoi(l, 'HS-' + NAM + '-'); l.unshift(v); MB.tt.iHs13 = 0; }
    MB.tt.hs13 = l; MB.tt.nhap13 = null;
    MB.bao(nhap ? 'Lưu nháp hồ sơ thành công' : (sua ? 'Cập nhật hồ sơ tham mưu thành công' : 'Thêm mới hồ sơ tham mưu thành công'));
    MB.DM.ngan = MB.DM.ngan.filter(function (x) { return MA_H.indexOf(x) < 0; }); MB.di('II.13-10');
  }
  var GHI_H = [
    ['Căn cứ: UC235.MH01 bước 1. Số hiệu hồ sơ tự sinh khi lưu; Năm thực hiện phải đủ 04 chữ số.'],
    ['Căn cứ: UC235.MH01 bước 2. Ngày ban hành lớn hơn ngày hiện tại, Ngày có hiệu lực nhỏ hơn Ngày ban hành, Ngày hết hiệu lực nhỏ hơn Ngày có hiệu lực: «Dữ liệu nhập vào không hợp lệ. Vui lòng kiểm tra lại.».'],
    ['Căn cứ: UC235.MH01 bước 3. «Nội dung cụ thể cần sửa đổi/bổ sung» chỉ hiện và bắt buộc khi Kết quả rà soát là «Cần sửa đổi»; Thời hạn xử lý kiến nghị không nhỏ hơn Ngày lập hồ sơ.'],
    ['Căn cứ: UC235.MH01 bước 4. Nội dung theo Loại tham mưu đã chọn ở bước 1: Hệ thống hóa, Pháp điển hoặc Hợp nhất; Loại «Rà soát» không có thông tin của bước này. Nhãn bước trên thanh bước đổi theo Loại tham mưu.',
      'Tự tính: Thời điểm hệ thống hóa (31/12 năm cuối kỳ); Mã đề mục theo chủ đề và đề mục; Thời hạn hoàn thành hợp nhất. Cần BA xác nhận: mốc tính thời hạn hợp nhất (bản dựng lấy Ngày ban hành ở bước 2 cộng 5 ngày làm việc), cách xác định văn bản phức tạp, định dạng mã đề mục.'],
    ['Căn cứ: UC235.MH01 bước 5. Ngày hoàn thành dự kiến nhỏ hơn Ngày bắt đầu rà soát, Ngày hoàn thành thực tế thiếu hoặc sai khi Trạng thái hồ sơ là «Hoàn thành»: báo lỗi dưới ô theo SRS.'],
    ['Căn cứ: UC235.MH01 bước 6. Tệp tối đa 20MB; File văn bản hợp nhất/pháp điển đầu ra bắt buộc khi Loại tham mưu là Hợp nhất hoặc Pháp điển.',
      'Lưu: kiểm tra lần lượt cả 6 bước, mở bước đầu tiên có lỗi và báo «Vui lòng hoàn thiện đầy đủ thông tin bắt buộc tại các bước trước khi Lưu.»; hợp lệ báo «Thêm mới hồ sơ tham mưu thành công» hoặc «Cập nhật hồ sơ tham mưu thành công», về danh sách.']
  ];
  function manBuocHs(j) {
    var bam = [];
    if (j) bam.push(['.nv-l, .nv-b', '?', function () { luiHs(j); }, 'Nút lùi', MA_H[j - 1] + ' bước trước, giữ dữ liệu'], ['.bb .btn', 'Quay lại', function () { luiHs(j); }, '«Quay lại»', MA_H[j - 1] + ' bước trước, giữ dữ liệu']);
    bam.push(['.bb .btn', 'Lưu nháp', function () { luuHs(true); }, '«Lưu nháp»', 'lưu tạm rồi về II.13-10']);
    if (j < BUOC.length - 1) bam.push(['.bb .btn', 'Tiếp tục', function () { tiepHs(j); }, '«Tiếp tục»', 'kiểm tra bước rồi sang ' + MA_H[j + 1]]);
    else bam.push(['.bb .btn', 'Lưu', function () { luuHs(false); }, '«Lưu»', 'kiểm tra 6 bước rồi về II.13-10']);
    return { ma: MA_H[j], ten: 'Thêm mới, cập nhật hồ sơ rà soát - Bước ' + (j + 1) + ': ' + BUOC[j], uc: 'UC367', cha: j ? MA_H[j - 1] : 'II.13-10',
      ghi: GHI_H[j].concat(j ? [] : ['Form 6 bước đi tuần tự: mỗi bước một màn, thanh bước ở đầu; «Tiếp tục» kiểm trường bắt buộc của bước (MSG-ERR-VAL-001) và định dạng rồi sang bước sau; «Quay lại» về bước trước, giữ dữ liệu đã nhập.',
        'Lưu nháp có ở cả 6 bước: thiếu Loại tham mưu thì mở bước 1 và báo «Thông tin định danh hồ sơ không được để trống.»; hợp lệ báo «Lưu nháp hồ sơ thành công». Khác Website: nút Hủy dùng nút quay lại ở bước 1.']),
      ve: veBuocHs(j), bam: bam,
      sau: function (scr) { var b = scr.querySelector('.body'); b.addEventListener('mb-doi', function (e) { capNhatHs(scr, e); }); capNhatHs(scr); } };
  }


  MB.phan({
    ma: 'II.13', ten: 'Quản lý tham mưu xây dựng VBQPPL, chương trình, kế hoạch công tác',
    uc: [['UC363', 'Nhập thông tin tham mưu xây dựng văn bản QPPL'], ['UC364', 'Tra cứu thông tin tham mưu xây dựng văn bản QPPL'],
      ['UC365', 'Nhập thông tin tham mưu về chương trình, kế hoạch công tác'], ['UC366', 'Tra cứu thông tin tham mưu về chương trình, kế hoạch công tác'],
      ['UC367', 'Nhập thông tin tham mưu rà soát, hệ thống hóa, hợp nhất VB QPPL và pháp điển hệ thống QPPL'], ['UC368', 'Tra cứu thông tin tham mưu rà soát, hệ thống hóa, hợp nhất VB QPPL và pháp điển hệ thống QPPL']],
    nguon: ['SRS Quản lý tham mưu VBQPPL và kế hoạch công tác (UC231 đến UC236, mỗi UC các màn MH01 đến MH04)', 'Website quản trị: quan_ly_tham_muu_cong_tac.html'],
    ghi: ['SRS dùng mã UC231 đến UC236; danh sách UC v4 dùng UC363 đến UC368. Cần BA xác nhận: thống nhất mã UC trong SRS.',
      'Ba tab của trang Website tách thành ba nhóm màn, vào từ màn II.13-01.',
      'Bản dựng thử coi người dùng có quyền thao tác; trường hợp không có quyền theo SRS ghi trong ghi chú từng màn.',
      'Danh mục cơ quan ban hành, cơ quan giải quyết kiến nghị, 45 chủ đề và 265 đề mục pháp điển chưa có trong danh mục dùng chung: giá trị trên màn là minh họa. Cần BA xác nhận nguồn danh mục.'],
    man: [
      { ma: 'II.13-01', ten: 'Tham mưu xây dựng VBQPPL (lối vào)', uc: 'UC364, UC366, UC368', cha: 'TC-04',
        ghi: ['Lối vào phân hệ từ tab Nghiệp vụ. Ba dòng mở ba danh sách tương ứng ba tab của Website.',
          'Khối «Việc sắp đến hạn» là chức năng bổ sung cho mobile: liệt kê dự thảo, kế hoạch, hồ sơ rà soát chưa hoàn thành có hạn trong 45 ngày tới hoặc đã quá hạn.'],
        ve: veVao,
        bam: [
          ['.grp .row', 'Xây dựng văn bản quy phạm pháp luật', 'II.13-02'],
          ['.grp .row', 'Chương trình, kế hoạch công tác', 'II.13-06'],
          ['.grp .row', 'Rà soát, hệ thống hóa, hợp nhất, pháp điển', 'II.13-10'],
          ['.card.vien', '?', function (el) { var k = el.dataset.k, i = +el.dataset.i; if (k === 'vb') { MB.tt.iVb13 = i; MB.di('II.13-03'); } else if (k === 'kh') { MB.tt.iKh13 = i; MB.di('II.13-07'); } else { MB.tt.iHs13 = i; MB.di('II.13-11'); } }, 'Thẻ việc sắp đến hạn', 'màn chi tiết tương ứng']
        ] },

      { ma: 'II.13-02', ten: 'Tra cứu tham mưu xây dựng VBQPPL', uc: 'UC364', cha: 'II.13-01',
        ghi: ['Căn cứ: UC232.MH01. Ba ô số theo khối Thống kê KPI: Tổng số dự thảo, Đang soạn thảo, Đã ban hành.',
          'Ô tìm theo Từ khóa (mã hồ sơ hoặc tên văn bản); hàng lọc nhanh theo Trạng thái tiến độ; nút bộ lọc mở đủ tiêu chí: Loại văn bản, Trạng thái tiến độ, Người phụ trách, khoảng Ngày bắt đầu thực hiện.',
          'Bấm thẻ mở chi tiết (MH03); nút «+» mở Thêm mới (MH01). Kết xuất Excel: không có dữ liệu thì báo «Không có dữ liệu để kết xuất Excel».',
          'Khác Website: lưới 12 cột thay bằng thẻ; cột Thao tác (Xem, Cập nhật, Xóa) chuyển vào màn chi tiết.'],
        ve: veDsVb,
        bam: [
          ['.nv-r .ni:first-child', null, function () { MB.tt.sua13 = 0; MB.di('II.13-04'); }, 'Nút «+»', 'II.13-04 Thêm mới tham mưu'],
          ['.nv-r .ni:last-child', null, locVbMo, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.lk', '~Kết xuất Excel', function () { var l = locVb(MB.tt); xuatExcel(dsVb(MB.tt).filter(function (r) { return khopVb(r, l); }).length, 'Danh_sach_tham_muu_VBQPPL.xlsx'); }, '«Kết xuất Excel»', 'bảng chia sẻ tệp Excel'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.loc13a = {}; veLai(); }, '«Xóa bộ lọc»'],
          ['.card.vien', '?', function (el) { MB.tt.iVb13 = +el.dataset.i; MB.di('II.13-03'); }, 'Thẻ hồ sơ', 'II.13-03 Chi tiết']
        ],
        sau: function (scr) { scr.querySelector('.body .chips').addEventListener('mb-doi', function (e) { var l = chep(locVb(MB.tt)); l.tt = e.detail ? TT_VB[e.detail - 1] : ''; MB.tt.loc13a = l; veLai(); }); } },

      { ma: 'II.13-03', ten: 'Chi tiết tham mưu xây dựng VBQPPL', uc: 'UC363, UC364', cha: 'II.13-02',
        ghi: ['Căn cứ: UC231.MH03. Thông tin chỉ đọc theo hai khối Thông tin chung, Quản lý tiến độ; bấm tệp để xem.',
          'Nút Cập nhật mở MH02; nút Xóa mở MH04.',
          'Bổ sung cho mobile: «Cập nhật nhanh trạng thái tiến độ» mở bảng chọn trạng thái; chọn «Đã ban hành» thì nhập Ngày ban hành thực tế, kiểm tra theo TH4, TH6 của MH01.',
          'Không có quyền thì hệ thống báo «Bạn không có quyền chỉnh sửa hồ sơ này» hoặc «Bạn không có quyền xóa hồ sơ này».'],
        ve: veCtVb,
        bam: [
          ['.lk', '~Cập nhật nhanh', capNhatNhanhVb, '«Cập nhật nhanh trạng thái tiến độ»', 'bảng cập nhật trạng thái'],
          ['.bb .btn', 'Cập nhật', function () { MB.tt.sua13 = 1; MB.di('II.13-04'); }, '«Cập nhật»', 'II.13-04 Cập nhật tham mưu'],
          ['.bb .btn', 'Xóa', 'II.13-05']
        ] },

      { ma: 'II.13-04', ten: 'Thêm mới, cập nhật tham mưu xây dựng VBQPPL', uc: 'UC363', cha: 'II.13-02',
        ghi: ['Căn cứ: UC231.MH01 (Thêm mới), UC231.MH02 (Cập nhật). Mặc định: Vai trò của Cục «Chủ trì soạn thảo», Cán bộ tham mưu phụ trách là cán bộ đang đăng nhập, Ngày bắt đầu thực hiện là ngày hiện tại, Trạng thái tiến độ «Đang soạn thảo».',
          'Ngày ban hành thực tế chỉ hiện khi Trạng thái tiến độ là «Đã ban hành». Đơn vị phối hợp chọn nhiều giá trị.',
          'Lưu: TH1 thiếu trường bắt buộc (MSG-ERR-VAL-001); TH2 trùng tên; TH3 Ngày hoàn thành dự kiến nhỏ hơn Ngày bắt đầu; TH4 thiếu hoặc sai Ngày ban hành thực tế; TH5, TH6 ngày lớn hơn ngày hiện tại. Hợp lệ: báo «Thêm mới thông tin tham mưu thành công» hoặc «Cập nhật thông tin tham mưu thành công», về danh sách.',
          'Tệp: .pdf, .doc, .docx, .zip, .rar, .xls, .xlsx; tối đa 25MB. Loại văn bản lấy theo danh mục Loại văn bản QPPL (SRS ghi mã danh mục riêng, bản dựng dùng các giá trị của danh mục dùng chung). Cần BA xác nhận mã danh mục.'],
        ve: veFormVb,
        bam: [
          ['.o-nhieu .ip', null, function (el) { chonNhieu(el, 'Đơn vị phối hợp', DON_VI); }, 'Ô Đơn vị phối hợp', 'bảng chọn nhiều đơn vị'],
          ['.bb .btn', 'Hủy', 'lui'],
          ['.bb .btn', 'Lưu', luuVb, '«Lưu»', 'kiểm tra rồi về II.13-02']
        ],
        sau: function (scr) { var b = scr.querySelector('.body'); function cn() { hien(b, '.dk-bh', doc(b, 'Trạng thái tiến độ') === 'Đã ban hành'); } b.addEventListener('mb-doi', cn); cn(); } },

      { ma: 'II.13-05', ten: 'Xóa tham mưu xây dựng VBQPPL', uc: 'UC363', cha: 'II.13-03',
        ghi: ['Căn cứ: UC231.MH04. Hiển thị mã, tên, trạng thái và ô Lý do xóa (bắt buộc, tối đa 500 ký tự).',
          'Bỏ trống lý do: báo «Lý do xóa là trường bắt buộc». Hợp lệ: xóa logic, báo «Xóa hồ sơ thành công», về danh sách. Hủy: quay lại chi tiết.'],
        ve: function (tt) { return veXoa(tt, 'vb'); },
        bam: [['.bb .btn', 'Hủy', 'lui'], ['.bb .btn', 'Xác nhận xóa', function () { xacNhanXoa('vb'); }, '«Xác nhận xóa»', 'về II.13-02']] },

      { ma: 'II.13-06', ten: 'Tra cứu chương trình, kế hoạch công tác', uc: 'UC366', cha: 'II.13-01',
        ghi: ['Căn cứ: UC234.MH01. Ba ô số: Tổng số kế hoạch, Đang triển khai, Đã hoàn thành (theo Năm thực hiện, mặc định năm hiện tại). Mỗi thẻ có thanh tiến độ theo Tỉ lệ hoàn thành.',
          'Bộ lọc: Năm thực hiện (bắt buộc), Loại kế hoạch, Trạng thái thực hiện, Đơn vị chủ trì; ô tìm theo tên kế hoạch hoặc số quyết định.',
          'Cần BA xác nhận: SRS ghi Loại kế hoạch «năm, quý, tháng, chuyên đề» nhưng form Nhập không có trường Loại kế hoạch; Trạng thái thực hiện ghi «Đang triển khai, Hoàn thành, Trễ hạn...» khác danh sách trạng thái của form.'],
        ve: veDsKh,
        bam: [
          ['.nv-r .ni:first-child', null, function () { MB.tt.sua13 = 0; MB.di('II.13-08'); }, 'Nút «+»', 'II.13-08 Lập kế hoạch mới'],
          ['.nv-r .ni:last-child', null, locKhMo, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.lk', '~Kết xuất Excel', function () { var l = locKh(MB.tt); xuatExcel(dsKh(MB.tt).filter(function (r) { return khopKh(r, l); }).length, 'Danh_sach_ke_hoach_cong_tac.xlsx'); }, '«Kết xuất Excel»', 'bảng chia sẻ tệp Excel'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.loc13b = { nam: NAM }; veLai(); }, '«Xóa bộ lọc»'],
          ['.card.vien', '?', function (el) { MB.tt.iKh13 = +el.dataset.i; MB.di('II.13-07'); }, 'Thẻ kế hoạch', 'II.13-07 Chi tiết']
        ],
        sau: function (scr) { scr.querySelector('.body .chips').addEventListener('mb-doi', function (e) { var l = chep(locKh(MB.tt)); l.tt = e.detail ? TT_KH[e.detail - 1] : ''; MB.tt.loc13b = l; veLai(); }); } },

      { ma: 'II.13-07', ten: 'Chi tiết chương trình, kế hoạch công tác', uc: 'UC365, UC366', cha: 'II.13-06',
        ghi: ['Căn cứ: UC233.MH03. Thẻ tỉ lệ hoàn thành, hai khối thông tin, tài liệu đính kèm; nút Cập nhật (MH02), Xóa (MH04).',
          'Bổ sung cho mobile: «Cập nhật tiến độ» trong thẻ tỉ lệ mở bảng nhập Tỉ lệ hoàn thành, Trạng thái, Ngày thực tế hoàn thành; kiểm tra theo TH6, TH7, TH8 của MH02, báo «Cập nhật chương trình, kế hoạch công tác thành công».'],
        ve: veCtKh,
        bam: [
          ['.lk', 'Cập nhật tiến độ', capNhatNhanhKh, '«Cập nhật tiến độ»', 'bảng cập nhật tiến độ'],
          ['.bb .btn', 'Cập nhật', function () { MB.tt.sua13 = 1; MB.di('II.13-08'); }, '«Cập nhật»', 'II.13-08 Cập nhật kế hoạch'],
          ['.bb .btn', 'Xóa', 'II.13-09']
        ] },

      { ma: 'II.13-08', ten: 'Lập mới, cập nhật chương trình, kế hoạch công tác', uc: 'UC365', cha: 'II.13-06',
        ghi: ['Căn cứ: UC233.MH01, UC233.MH02. Mặc định: Ngày bắt đầu triển khai là ngày hiện tại, Tỉ lệ hoàn thành 0, Trạng thái «Chưa thực hiện». Ngày thực tế hoàn thành chỉ hiện khi Trạng thái là «Đã hoàn thành».',
          'Lưu: TH1 thiếu trường bắt buộc; TH2 trùng tên; TH3 Hạn hoàn thành nhỏ hơn Ngày bắt đầu triển khai; TH4 Ngày ban hành, TH5 Ngày bắt đầu triển khai, TH6 Ngày thực tế hoàn thành lớn hơn ngày hiện tại; TH7 thiếu hoặc sai Ngày thực tế hoàn thành; TH8 tỉ lệ không phải số nguyên từ 0 đến 100.',
          'Hợp lệ: «Thêm mới kế hoạch công tác thành công» hoặc «Cập nhật chương trình, kế hoạch công tác thành công», về danh sách. Tệp tối đa 25MB.'],
        ve: veFormKh,
        bam: [['.bb .btn', 'Hủy', 'lui'], ['.bb .btn', 'Lưu', luuKh, '«Lưu»', 'kiểm tra rồi về II.13-06']],
        sau: function (scr) { var b = scr.querySelector('.body'); function cn() { hien(b, '.dk-ht', doc(b, 'Trạng thái') === 'Đã hoàn thành'); } b.addEventListener('mb-doi', cn); cn(); } },

      { ma: 'II.13-09', ten: 'Xóa chương trình, kế hoạch công tác', uc: 'UC365', cha: 'II.13-07',
        ghi: ['Căn cứ: UC233.MH04. Bỏ trống lý do: «Lý do xóa là trường bắt buộc». Hợp lệ: «Xóa kế hoạch công tác thành công», về danh sách. Hủy: quay lại chi tiết.'],
        ve: function (tt) { return veXoa(tt, 'kh'); },
        bam: [['.bb .btn', 'Hủy', 'lui'], ['.bb .btn', 'Xác nhận xóa', function () { xacNhanXoa('kh'); }, '«Xác nhận xóa»', 'về II.13-06']] },

      { ma: 'II.13-10', ten: 'Tra cứu hồ sơ rà soát, hệ thống hóa, hợp nhất, pháp điển', uc: 'UC368', cha: 'II.13-01',
        ghi: ['Căn cứ: UC236.MH01. Bốn ô số: Tổng hồ sơ, Hoàn thành, Cần sửa đổi, Cần bãi bỏ. Lọc nhanh theo Loại tham mưu; bộ lọc đủ: Loại tham mưu, Lĩnh vực pháp luật, Kết quả rà soát, Trạng thái hồ sơ, Năm thực hiện, khoảng Ngày ban hành.',
          '«Kết xuất» mở bảng chọn Excel, Word hoặc PDF. Excel không có dữ liệu: «Không có dữ liệu để xuất Excel.»; Word, PDF chưa chọn hồ sơ: «Vui lòng chọn ít nhất một hồ sơ để kết xuất Word.» (hoặc PDF).',
          'Khác Website: ô chọn nhiều trên lưới chuyển vào bảng Kết xuất; nút Cập nhật và Tải file chuyển vào màn chi tiết.'],
        ve: veDsHs,
        bam: [
          ['.nv-r .ni:first-child', null, function () { moFormHs(false); }, 'Nút «+»', 'II.13-12 Thêm mới hồ sơ'],
          ['.nv-r .ni:last-child', null, locHsMo, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.lk', '~Kết xuất', moXuatHs, '«Kết xuất»', 'bảng chọn định dạng và hồ sơ'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.loc13c = {}; veLai(); }, '«Xóa bộ lọc»'],
          ['.card.vien', '?', function (el) { MB.tt.iHs13 = +el.dataset.i; MB.di('II.13-11'); }, 'Thẻ hồ sơ', 'II.13-11 Chi tiết']
        ],
        sau: function (scr) { scr.querySelector('.body .chips').addEventListener('mb-doi', function (e) { var l = chep(locHs(MB.tt)); l.loai = e.detail ? LOAI_TM[e.detail - 1] : ''; MB.tt.loc13c = l; veLai(); }); } },

      { ma: 'II.13-11', ten: 'Chi tiết hồ sơ rà soát, hệ thống hóa, hợp nhất, pháp điển', uc: 'UC367, UC368', cha: 'II.13-10',
        ghi: ['Căn cứ: UC235.MH03. Các khối I đến VI; trường trống thì ẩn; khối IV hiện theo Loại tham mưu.',
          'Menu «…»: In hồ sơ (PDF) mở bản xem; Tải file kết quả đầu ra: hồ sơ chưa có tệp đầu ra thì báo «Hồ sơ chưa có tệp đính kèm kết quả đầu ra để tải xuống.».',
          'Xóa: bảng xác nhận có Lý do xóa (bắt buộc); hợp lệ báo «Xóa hồ sơ tham mưu thành công», về danh sách.'],
        ve: veCtHs,
        bam: [
          ['.nv-r .ni', null, function () {
            var r = dsHs(MB.tt)[MB.tt.iHs13 || 0];
            MB.hanhDong(r.ma, [['In hồ sơ (PDF)', 'fa-print', function () { MB.xemTep('Ho_so_tham_muu_' + r.ma + '.pdf', { tieuDe: 'HỒ SƠ THAM MƯU ' + r.loai.toUpperCase(), ky: false }); }],
              ['Tải file kết quả đầu ra', 'fa-download', function () { var d = (r.tep || {}).dauRa || []; if (!d.length) MB.bao('Hồ sơ chưa có tệp đính kèm kết quả đầu ra để tải xuống.'); else MB.chiaSe(d[0][0]); }]]);
          }, 'Nút «…»', 'In hồ sơ, Tải file kết quả'],
          ['.bb .btn', 'Chỉnh sửa', function () { moFormHs(true); }, '«Chỉnh sửa»', 'II.13-12 Cập nhật hồ sơ'],
          ['.bb .btn', 'Xóa', xoaHs, '«Xóa»', 'bảng xác nhận xóa có lý do']
        ] },

      manBuocHs(0), manBuocHs(1), manBuocHs(2), manBuocHs(3), manBuocHs(4), manBuocHs(5)
    ]
  });
})();
