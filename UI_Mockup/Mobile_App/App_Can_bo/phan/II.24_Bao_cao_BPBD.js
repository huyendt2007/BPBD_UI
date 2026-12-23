/* Phần II.24 Báo cáo quản lý về BPBĐ - Ứng dụng Cán bộ.
   Căn cứ: SRS Báo cáo kết quả công tác nghiệp vụ chuyên ngành Biện pháp bảo đảm (SRS_Bao_cao_ket_qua_cong_tac_BPBD.md, MH01 đến MH09);
   trang Website 02_Bien_phap_bao_dam/bao_cao_ket_qua_cong_tac_bpbd.html (dữ liệu mẫu, tên công việc mẫu).
   Màn II.24-01 là gốc tab «Báo cáo»: mảng Biện pháp bảo đảm (8 báo cáo của phần này) và mảng Bồi thường nhà nước (lối vào phần II.25). */
(function () {
  'use strict';
  var NAY = new Date(2026, 11, 22);
  var TH = ['Hoàn thành đúng hạn', 'Hoàn thành quá hạn', 'Đang thực hiện, trong hạn', 'Đang thực hiện, quá hạn', 'Chưa thực hiện'];
  var MAU_TH = ['ok', 'warn', 'info', 'err', 'neu'];
  var KY_LOAI = ['Tháng', 'Quý', '6 tháng', '9 tháng', 'Năm', 'Tùy chọn khoảng thời gian'];
  var THANG = []; for (var t0 = 1; t0 <= 12; t0++) THANG.push('Tháng ' + t0);
  var QUY = ['Quý I', 'Quý II', 'Quý III', 'Quý IV'], KY6 = ['6 tháng đầu năm', '6 tháng cuối năm'];
  var NAM = ['2026', '2025'];   /* Từ năm hiện tại về năm có việc sớm nhất trên Hệ thống (dữ liệu mẫu bắt đầu năm 2025) */
  /* Văn phòng Cục và 3 giá trị Danh mục Trung tâm giao dịch bảo đảm */
  var DON_VI = ['Văn phòng Cục', 'Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', 'Trung tâm đăng ký, giao dịch tài sản tại TP Đà Nẵng', 'Trung tâm đăng ký, giao dịch tài sản tại TP HCM'];
  var CAN_BO = ['Nguyễn Thu Hà', 'Trần Minh Đức', 'Lê Ngọc Lan', 'Phạm Quang Huy', 'Vũ Thanh Tâm', 'Đặng Gia Linh', 'Bùi Hữu Nam', 'Hoàng Mai Anh'];
  var CAN_BO_SX = CAN_BO.slice().sort(function (a, b) { return a.split(' ').pop().localeCompare(b.split(' ').pop(), 'vi') || a.localeCompare(b, 'vi'); });
  var NGUOI = ['Nguyễn Văn Bình', 'Trần Thị Thảo', 'Lê Hoàng Long', 'Công ty TNHH Vận tải Bắc Nam', 'Phạm Thị Mai', 'Công ty Cổ phần Thiết bị Minh Long', 'Đỗ Quang Sơn', 'Hợp tác xã Nông sản Cửu Long'];
  var TT4 = [['Chưa thực hiện', 'chua'], ['Đang thực hiện', 'dang'], ['Đã hoàn thành', 'xong'], ['Hủy', 'huy']];
  var COT = [['tong', 'Tổng số'], ['truoc', 'Kỳ trước chuyển sang'], ['ps', 'Phát sinh trong kỳ'], ['ht', 'Đã hoàn thành'], ['htDung', 'Hoàn thành đúng hạn'], ['htQua', 'Hoàn thành quá hạn'],
    ['dang', 'Đang thực hiện'], ['dangTrong', 'Đang thực hiện trong hạn'], ['dangQua', 'Đang thực hiện quá hạn'], ['chua', 'Chưa thực hiện']];
  var NHAN_MD = { bd: 'Ngày bắt đầu', han: 'Hạn hoàn thành', ht: 'Ngày hoàn thành', ten: 'Tên công việc' };

  /* ---------- Cấu hình 7 báo cáo lĩnh vực (SRS MH02 đến MH08) ---------- */
  var BC = [
    { k: 'uc405', uc: 'UC405', man: 'II.24-03', ngan: 'Tham mưu văn bản', ic: 'fa-scale-balanced', mau: '#1E3A8A',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực tham mưu xây dựng văn bản quy phạm pháp luật; chương trình, kế hoạch công tác; rà soát, hệ thống hóa, hợp nhất văn bản quy phạm pháp luật và pháp điển hệ thống quy phạm pháp luật',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC THAM MƯU XÂY DỰNG VĂN BẢN QUY PHẠM PHÁP LUẬT; CHƯƠNG TRÌNH, KẾ HOẠCH CÔNG TÁC; RÀ SOÁT, HỆ THỐNG HÓA, HỢP NHẤT VĂN BẢN QUY PHẠM PHÁP LUẬT VÀ PHÁP ĐIỂN HỆ THỐNG QUY PHẠM PHÁP LUẬT',
      lv: 'Tham mưu xây dựng VBQPPL; chương trình, kế hoạch công tác; rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển',
      nguon: 'Quản lý tham mưu xây dựng VBQPPL, chương trình, kế hoạch công tác', c1: 'Nhóm công việc', c2: 'Loại văn bản, loại công việc', dvt: 'Việc', tep: 'BC_Tham_muu_xay_dung_van_ban',
      nhom: [
        { ten: 'Xây dựng văn bản quy phạm pháp luật', ngan: 'Xây dựng văn bản', tien: 'TMVB', han: [60, 240], con: ['Nghị định', 'Thông tư', 'Quyết định của Thủ tướng Chính phủ'],
          tt: [['Chưa thực hiện', 'chua'], ['Đang soạn thảo', 'dang'], ['Đang lấy ý kiến', 'dang'], ['Đang thẩm định', 'dang'], ['Đã ban hành', 'xong'], ['Dừng thực hiện', 'huy']],
          mau: [['Nghị định', 'Dự thảo Nghị định sửa đổi quy định về đăng ký biện pháp bảo đảm'], ['Thông tư', 'Dự thảo Thông tư hướng dẫn đăng ký biện pháp bảo đảm bằng phương tiện giao thông'], ['Thông tư', 'Dự thảo Thông tư hướng dẫn chế độ báo cáo thống kê về đăng ký biện pháp bảo đảm'], ['Quyết định của Thủ tướng Chính phủ', 'Dự thảo Quyết định về khai thác cơ sở dữ liệu biện pháp bảo đảm']] },
        { ten: 'Chương trình, kế hoạch công tác', ngan: 'Chương trình, kế hoạch', tien: 'TMKH', han: [30, 180], con: ['Kế hoạch năm', 'Kế hoạch chuyên đề', 'Chương trình công tác'],
          tt: [['Chưa thực hiện', 'chua'], ['Đang triển khai', 'dang'], ['Đã hoàn thành', 'xong'], ['Hủy', 'huy']],
          mau: [['Kế hoạch năm', 'Kế hoạch công tác năm về đăng ký biện pháp bảo đảm'], ['Kế hoạch chuyên đề', 'Kế hoạch triển khai thi hành Nghị định số 18/2026/NĐ-CP'], ['Chương trình công tác', 'Chương trình công tác quý của Cục'], ['Kế hoạch chuyên đề', 'Kế hoạch chuyển đổi số trong đăng ký biện pháp bảo đảm']] },
        { ten: 'Rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển', ngan: 'Rà soát, pháp điển', tien: 'TMRS', han: [30, 120], con: ['Rà soát', 'Hệ thống hóa', 'Hợp nhất', 'Pháp điển'],
          tt: [['Chưa thực hiện', 'chua'], ['Đang thực hiện', 'dang'], ['Đã hoàn thành', 'xong']],
          mau: [['Rà soát', 'Rà soát văn bản quy phạm pháp luật về đăng ký biện pháp bảo đảm'], ['Hệ thống hóa', 'Hệ thống hóa văn bản quy phạm pháp luật về giao dịch bảo đảm'], ['Hợp nhất', 'Hợp nhất văn bản quy định về đăng ký biện pháp bảo đảm'], ['Pháp điển', 'Pháp điển đề mục Giao dịch bảo đảm']] }
      ],
      chiSo: [{ ma: 'kienNghi', ten: 'Số văn bản kiến nghị sửa đổi, bổ sung, bãi bỏ', xong: 1 }],
      tinh: function (r, ri) { return { kienNghi: r.nhomI === 2 && r.cat === 'xong' ? ri(0, 4) : 0 }; } },

    { k: 'uc406', uc: 'UC406', man: 'II.24-04', ngan: 'Kiểm tra, theo dõi', ic: 'fa-magnifying-glass-chart', mau: '#0E7490',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực kiểm tra chuyên ngành về đăng ký BPBĐ; theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC KIỂM TRA CHUYÊN NGÀNH VỀ ĐĂNG KÝ BPBĐ; THEO DÕI VIỆC THI HÀNH PHÁP LUẬT VỀ BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BPBĐ',
      lv: 'Kiểm tra chuyên ngành về đăng ký BPBĐ; theo dõi thi hành pháp luật',
      nguon: 'Quản lý kiểm tra và theo dõi thi hành pháp luật', c1: 'Loại hoạt động', c2: 'Hình thức', dvt: 'Kế hoạch', tep: 'BC_Kiem_tra_theo_doi_thi_hanh',
      nhom: [
        { ten: 'Kiểm tra chuyên ngành về đăng ký biện pháp bảo đảm', ngan: 'Kiểm tra chuyên ngành', tien: 'KTCN', han: [20, 90], con: ['Kiểm tra theo kế hoạch', 'Kiểm tra đột xuất'],
          tt: [['Dự thảo', 'chua'], ['Đã ban hành', 'chua'], ['Đang thực hiện', 'dang'], ['Hoàn thành', 'xong'], ['Hủy', 'huy']],
          mau: [['Kiểm tra theo kế hoạch', 'Kiểm tra công tác đăng ký biện pháp bảo đảm năm 2026'], ['Kiểm tra theo kế hoạch', 'Kiểm tra việc thu phí đăng ký tại các Trung tâm'], ['Kiểm tra đột xuất', 'Kiểm tra đột xuất việc cung cấp thông tin về biện pháp bảo đảm'], ['Kiểm tra đột xuất', 'Kiểm tra theo phản ánh về thời hạn giải quyết hồ sơ']] },
        { ten: 'Theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm', ngan: 'Theo dõi thi hành', tien: 'TDTH', han: [30, 150], con: ['Theo dõi chung', 'Theo dõi chuyên đề'],
          tt: [['Dự thảo', 'chua'], ['Đã ban hành', 'chua'], ['Đang thực hiện', 'dang'], ['Hoàn thành', 'xong'], ['Hủy', 'huy']],
          mau: [['Theo dõi chung', 'Theo dõi tình hình thi hành pháp luật về bảo đảm thực hiện nghĩa vụ'], ['Theo dõi chuyên đề', 'Theo dõi thi hành quy định về đăng ký tàu bay, tàu biển'], ['Theo dõi chuyên đề', 'Theo dõi việc thi hành Nghị định số 18/2026/NĐ-CP'], ['Theo dõi chung', 'Thu thập thông tin thi hành pháp luật tại các tổ chức tín dụng']] }
      ],
      chiSo: [{ ma: 'soDv', ten: 'Số đơn vị được kiểm tra, theo dõi' }, { ma: 'saiPham', ten: 'Số sai phạm, tồn tại phát hiện', xong: 1 }, { ma: 'kienNghi', ten: 'Số kiến nghị xử lý', xong: 1 }],
      tinh: function (r, ri) { var sp = r.cat === 'xong' ? ri(0, 5) : 0; return { soDv: ri(1, 4), saiPham: sp, kienNghi: sp ? ri(1, sp) : 0 }; } },

    { k: 'uc407', uc: 'UC407', man: 'II.24-05', ngan: 'Hướng dẫn, thẩm định', ic: 'fa-book-open-reader', mau: '#7C3AED',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ; thẩm định, góp ý dự thảo đề án, dự án, văn bản',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC HƯỚNG DẪN CHUYÊN MÔN, NGHIỆP VỤ VỀ BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BPBĐ; THẨM ĐỊNH, GÓP Ý DỰ THẢO ĐỀ ÁN, DỰ ÁN, VĂN BẢN',
      lv: 'Hướng dẫn chuyên môn, nghiệp vụ; thẩm định, góp ý dự thảo',
      nguon: 'Quản lý hướng dẫn nghiệp vụ và thẩm định', c1: 'Nhóm công việc', c2: 'Loại hồ sơ', dvt: 'Hồ sơ', tep: 'BC_Huong_dan_tham_dinh',
      nhan: { bd: 'Ngày tiếp nhận', han: 'Hạn hoàn thành', ht: 'Ngày hoàn thành', ten: 'Tên công việc' },
      nhom: [
        { ten: 'Hướng dẫn chuyên môn, nghiệp vụ', ngan: 'Hướng dẫn nghiệp vụ', tien: 'HDNV', han: [10, 30], con: ['Trả lời vướng mắc', 'Văn bản hướng dẫn nghiệp vụ'],
          tt: [['Mới tiếp nhận', 'chua'], ['Chờ xử lý', 'chua'], ['Đang xử lý', 'dang'], ['Đã ban hành văn bản trả lời', 'xong']],
          mau: [['Trả lời vướng mắc', 'Trả lời vướng mắc về đăng ký thay đổi bên nhận bảo đảm'], ['Trả lời vướng mắc', 'Trả lời vướng mắc về xóa đăng ký khi tài sản đã bán'], ['Văn bản hướng dẫn nghiệp vụ', 'Hướng dẫn đăng ký biện pháp bảo đảm bằng quyền tài sản'], ['Văn bản hướng dẫn nghiệp vụ', 'Hướng dẫn thống nhất cách kê khai số khung phương tiện']] },
        { ten: 'Thẩm định, góp ý dự thảo đề án, dự án, văn bản', ngan: 'Thẩm định, góp ý', tien: 'TDGY', han: [7, 30], con: ['Thẩm định đề án', 'Góp ý dự thảo văn bản', 'Thẩm định dự án'],
          tt: [['Mới tiếp nhận', 'chua'], ['Đang thẩm định', 'dang'], ['Đã hoàn thành ban hành văn bản góp ý', 'xong']],
          mau: [['Thẩm định đề án', 'Thẩm định đề án nâng cấp hệ thống đăng ký trực tuyến'], ['Góp ý dự thảo văn bản', 'Góp ý dự thảo Thông tư về cho vay có bảo đảm'], ['Thẩm định dự án', 'Thẩm định dự án kết nối dữ liệu dân cư'], ['Góp ý dự thảo văn bản', 'Góp ý dự thảo luật sửa đổi quy định về giao dịch bảo đảm']] }
      ],
      chiSo: [], tinh: function () { return {}; } },

    { k: 'uc408', uc: 'UC408', man: 'II.24-06', ngan: 'Tập huấn, nghiên cứu', ic: 'fa-chalkboard-user', mau: '#D97706',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC TẬP HUẤN, HỘI NGHỊ, HỘI THẢO, TỌA ĐÀM; NGHIÊN CỨU KHOA HỌC TRONG LĨNH VỰC BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BPBĐ',
      lv: 'Tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học',
      nguon: 'Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học', c1: 'Nhóm công việc', c2: 'Phân loại', dvt: 'Việc', tep: 'BC_Tap_huan_nghien_cuu_khoa_hoc',
      nhom: [
        { ten: 'Tập huấn, hội nghị, hội thảo, tọa đàm', ngan: 'Tập huấn, hội nghị', tien: 'TH', han: [15, 60], con: ['Tập huấn', 'Hội nghị', 'Hội thảo', 'Tọa đàm'],
          tt: [['Chưa tổ chức', 'chua'], ['Đang chuẩn bị', 'dang'], ['Đã tổ chức', 'xong'], ['Hủy', 'huy']],
          mau: [['Tập huấn', 'Tập huấn nghiệp vụ đăng ký biện pháp bảo đảm cho cán bộ các Trung tâm'], ['Hội nghị', 'Hội nghị tổng kết công tác đăng ký biện pháp bảo đảm'], ['Hội thảo', 'Hội thảo hoàn thiện pháp luật về giao dịch bảo đảm'], ['Tọa đàm', 'Tọa đàm về đăng ký biện pháp bảo đảm bằng tài sản số'], ['Tập huấn', 'Tập huấn sử dụng hệ thống đăng ký trực tuyến cho tổ chức tín dụng']] },
        { ten: 'Nghiên cứu khoa học', ngan: 'Nghiên cứu khoa học', tien: 'NCKH', han: [180, 360], con: ['Đề tài cấp Bộ', 'Đề tài cấp cơ sở'],
          tt: [['Chưa triển khai', 'chua'], ['Đang nghiên cứu', 'dang'], ['Đã nghiệm thu', 'xong']],
          mau: [['Đề tài cấp Bộ', 'Nghiên cứu hoàn thiện cơ chế công khai thông tin về biện pháp bảo đảm'], ['Đề tài cấp cơ sở', 'Nghiên cứu kinh nghiệm quốc tế về đăng ký động sản'], ['Đề tài cấp cơ sở', 'Nghiên cứu giải pháp kết nối dữ liệu với cơ quan quản lý phương tiện']] }
      ],
      chiSo: [{ ma: 'nguoi', ten: 'Số lượt người tham dự', xong: 1 }, { ma: 'kinhPhi', ten: 'Kinh phí thực hiện (triệu đồng)', xong: 1 }],
      tinh: function (r, ri) { return { nguoi: r.nhomI === 0 && r.cat === 'xong' ? ri(40, 250) : 0, kinhPhi: r.cat === 'xong' ? ri(r.nhomI === 1 ? 80 : 15, r.nhomI === 1 ? 300 : 120) : 0 }; } },

    { k: 'uc409', uc: 'UC409', man: 'II.24-07', ngan: 'Tiếp dân, khiếu nại', ic: 'fa-people-arrows', mau: '#DC2626',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC TIẾP CÔNG DÂN, GIẢI QUYẾT KHIẾU NẠI, TỐ CÁO, KIẾN NGHỊ, PHẢN ÁNH TRONG ĐĂNG KÝ, CUNG CẤP THÔNG TIN VỀ BPBĐ',
      lv: 'Tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh',
      nguon: 'Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo', c1: 'Loại vụ việc', c2: 'Hình thức tiếp nhận', dvt: 'Vụ việc', tep: 'BC_Tiep_cong_dan_KNTC', soViec: 40, chiTrungTam: 1,
      nhan: { bd: 'Ngày tiếp nhận', han: 'Hạn giải quyết', ht: 'Ngày trả lời', ten: 'Người yêu cầu, nội dung' },
      hinhThuc: ['Trực tiếp tại trụ sở', 'Qua bưu điện', 'Qua email', 'Qua điện thoại'],
      nhom: [
        { ten: 'Khiếu nại', ngan: 'Khiếu nại', tien: 'TCD-KN', hanCoDinh: 30, mau: ['Khiếu nại việc từ chối đăng ký thay đổi', 'Khiếu nại về thời hạn giải quyết hồ sơ đăng ký', 'Khiếu nại việc thu phí cung cấp thông tin'] },
        { ten: 'Tố cáo', ngan: 'Tố cáo', tien: 'TCD-TC', hanCoDinh: 30, mau: ['Tố cáo cán bộ gây khó khăn khi tiếp nhận hồ sơ', 'Tố cáo hành vi kê khai gian dối tài sản bảo đảm'] },
        { ten: 'Kiến nghị', ngan: 'Kiến nghị', tien: 'TCD-KG', hanCoDinh: 20, mau: ['Kiến nghị bổ sung hướng dẫn kê khai số khung', 'Kiến nghị kéo dài thời gian tiếp nhận hồ sơ giấy'] },
        { ten: 'Phản ánh', ngan: 'Phản ánh', tien: 'TCD-PA', hanCoDinh: 20, mau: ['Phản ánh hệ thống đăng ký trực tuyến chậm', 'Phản ánh thông tin tra cứu chưa cập nhật'] },
        { ten: 'Yêu cầu cung cấp thông tin', ngan: 'Yêu cầu cung cấp thông tin', tien: 'TCD-YC', hanCoDinh: 10, mau: ['Yêu cầu cung cấp thông tin về biện pháp bảo đảm của phương tiện', 'Yêu cầu cấp bản sao văn bản chứng nhận nội dung đăng ký'] }
      ],
      chiSo: [{ ma: 'luot', ten: 'Số lượt tiếp công dân trực tiếp' }],
      tinh: function (r) { return { luot: r.loai === 'Trực tiếp tại trụ sở' ? 1 : 0 }; } },

    { k: 'uc410', uc: 'UC410', man: 'II.24-08', ngan: 'Hợp tác, cải cách', ic: 'fa-earth-asia', mau: '#059669',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC PHỐI HỢP CÔNG TÁC HỢP TÁC QUỐC TẾ, CẢI CÁCH HÀNH CHÍNH, CẢI CÁCH TƯ PHÁP TRONG LĨNH VỰC ĐĂNG KÝ BPBĐ',
      lv: 'Hợp tác quốc tế, cải cách hành chính, cải cách tư pháp',
      nguon: 'Quản lý hợp tác quốc tế, cải cách hành chính, cải cách tư pháp', c1: 'Nhóm công việc', c2: 'Loại hoạt động', dvt: 'Việc', tep: 'BC_Hop_tac_quoc_te_cai_cach',
      nhom: [
        { ten: 'Hợp tác quốc tế', ngan: 'Hợp tác quốc tế', tien: 'HTQT', han: [20, 120], tt: TT4, con: ['Hội nghị, hội thảo quốc tế', 'Đoàn ra', 'Đón đoàn vào', 'Dự án hợp tác, tài trợ'],
          mau: [['Hội nghị, hội thảo quốc tế', 'Hội thảo quốc tế về hệ thống đăng ký giao dịch bảo đảm'], ['Đoàn ra', 'Đoàn công tác khảo sát hệ thống đăng ký tài sản ở nước ngoài'], ['Đón đoàn vào', 'Đón đoàn chuyên gia quốc tế làm việc về đăng ký động sản'], ['Dự án hợp tác, tài trợ', 'Dự án hỗ trợ kỹ thuật hoàn thiện pháp luật giao dịch bảo đảm']] },
        { ten: 'Cải cách hành chính', ngan: 'Cải cách hành chính', tien: 'CCHC', han: [30, 180], tt: TT4, con: ['Rà soát, đơn giản hóa thủ tục hành chính', 'Ứng dụng công nghệ thông tin, chuyển đổi số', 'Kiểm soát thủ tục hành chính'],
          mau: [['Rà soát, đơn giản hóa thủ tục hành chính', 'Rà soát, đơn giản hóa thủ tục đăng ký thay đổi'], ['Ứng dụng công nghệ thông tin, chuyển đổi số', 'Cung cấp dịch vụ công trực tuyến toàn trình về đăng ký biện pháp bảo đảm'], ['Kiểm soát thủ tục hành chính', 'Công bố, công khai thủ tục hành chính về đăng ký biện pháp bảo đảm']] },
        { ten: 'Cải cách tư pháp', ngan: 'Cải cách tư pháp', tien: 'CCTP', han: [60, 240], tt: TT4, con: ['Nhiệm vụ cải cách tư pháp'],
          mau: [['Nhiệm vụ cải cách tư pháp', 'Thực hiện nhiệm vụ cải cách tư pháp về hoàn thiện pháp luật bảo đảm'], ['Nhiệm vụ cải cách tư pháp', 'Báo cáo kết quả thực hiện nhiệm vụ cải cách tư pháp']] }
      ],
      chiSo: [{ ma: 'kinhPhi', ten: 'Kinh phí thực hiện (triệu đồng)', xong: 1 }],
      tinh: function (r, ri) { return { kinhPhi: r.cat === 'xong' ? ri(0, 400) : 0 }; } },

    { k: 'uc411', uc: 'UC411', man: 'II.24-09', ngan: 'Công tác khác', ic: 'fa-list-check', mau: '#475569',
      ten: 'Báo cáo kết quả công tác theo lĩnh vực khác theo phân công của lãnh đạo đơn vị',
      bieu: 'BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC KHÁC THEO PHÂN CÔNG CỦA LÃNH ĐẠO ĐƠN VỊ',
      lv: 'Công tác khác theo phân công của lãnh đạo đơn vị',
      nguon: 'Quản lý công tác khác theo phân công', c1: 'Nguồn giao việc', c2: 'Lãnh đạo giao việc', dvt: 'Nhiệm vụ', tep: 'BC_Cong_tac_khac_phan_cong',
      nhan: { bd: 'Ngày giao nhiệm vụ', han: 'Hạn hoàn thành', ht: 'Ngày hoàn thành', ten: 'Tên công việc' },
      lanhDao: ['Cục trưởng', 'Phó Cục trưởng phụ trách'],
      nhom: [
        { ten: 'Giao theo văn bản chỉ đạo', ngan: 'Theo văn bản chỉ đạo', tien: 'PC-VB', han: [5, 45], tt: TT4, mau: ['Chuẩn bị báo cáo phục vụ đoàn giám sát', 'Tổng hợp số liệu đăng ký phục vụ họp báo của Bộ', 'Xây dựng tài liệu phục vụ hội nghị giao ban'] },
        { ten: 'Giao tại cuộc họp', ngan: 'Tại cuộc họp', tien: 'PC-CH', han: [5, 30], tt: TT4, mau: ['Chuẩn bị nội dung làm việc với Ngân hàng Nhà nước', 'Rà soát danh sách hồ sơ tồn đọng tại các Trung tâm'] },
        { ten: 'Giao trực tiếp', ngan: 'Giao trực tiếp', tien: 'PC-TT', han: [2, 15], tt: TT4, mau: ['Trả lời phỏng vấn báo chí về đăng ký biện pháp bảo đảm', 'Chuẩn bị bài phát biểu của Lãnh đạo Cục'] }
      ],
      chiSo: [], tinh: function () { return {}; } }
  ];
  BC.forEach(function (c) {
    if (c.k === 'uc409') c.nhom.forEach(function (n) { n.con = c.hinhThuc; n.tt = [['Mới tiếp nhận', 'chua'], ['Đang xử lý', 'dang'], ['Chờ bổ sung hồ sơ', 'dang'], ['Đã trả lời', 'xong'], ['Đã chuyển đơn', 'xong'], ['Không thụ lý', 'xong']]; });
    if (c.k === 'uc411') c.nhom.forEach(function (n) { n.con = c.lanhDao; });
  });
  /* MH01: báo cáo chung của 07 lĩnh vực */
  var MH01 = { k: 'uc404', uc: 'UC404', man: 'II.24-02', ngan: 'Tổng hợp lĩnh vực', ic: 'fa-layer-group', mau: '#B45309',
    ten: 'Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian',
    bieu: 'BÁO CÁO CÁC CÔNG TÁC XÂY DỰNG VÀ TỔ CHỨC THI HÀNH PHÁP LUẬT VỀ BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM THEO THỜI GIAN',
    nguon: 'các chức năng quản lý nghiệp vụ chuyên ngành của 07 lĩnh vực', c1: 'Lĩnh vực công tác', c2: 'Nhóm công việc', dvt: 'Việc', tep: 'BC_Xay_dung_thi_hanh_phap_luat', chiSo: [] };
  var TAT_CA_BC = [MH01].concat(BC), BCM = {};
  TAT_CA_BC.forEach(function (c) { BCM[c.k] = c; c.nhan = c.nhan || NHAN_MD; });

  /* ---------- Tiện ích ---------- */
  function d2s(d) { return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function s2d(s) { var p = String(s).split('/'); return new Date(+p[2], +p[1] - 1, +p[0]); }
  function so(n) { return Number(n || 0).toLocaleString('vi-VN'); }
  function tyLe(a, b) { return b ? (Math.round(a / b * 1000) / 10).toLocaleString('vi-VN') : '-'; }
  function thuong(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function tagL(chu, lop) { return '<span class="tg tg-' + lop + '">' + chu + '</span>'; }
  function taoRnd(seed) { var a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function nganNhan(v) { return String(v).replace('Trung tâm đăng ký, giao dịch tài sản tại ', 'Trung tâm '); }
  function nhanCot(k) { var c = COT.filter(function (x) { return x[0] === k; })[0]; return c ? c[1] : 'Tổng số'; }
  /* Đọc giá trị ô theo nhãn trong một vùng (bảng trượt); caAn: đọc cả ô đang ẩn (khối Tham số mở rộng giữ giá trị khi ẩn) */
  function doc(goc, nhan, caAn) {
    var r = '';
    [].some.call(goc.querySelectorAll('.fl'), function (fl) {
      var n = fl.querySelector('.fl-n');
      if (!n || !n.firstChild || n.firstChild.textContent.replace('*', '').trim() !== nhan || (!caAn && fl.offsetParent === null)) return false;
      var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)');
      r = o ? o.value.trim() : (s ? s.textContent.trim() : ''); return true;
    });
    return r;
  }
  function baoLoi(ip, chu) {
    if (!ip) return;
    ip.classList.add('err'); var cu = ip.parentNode.querySelector('.er'); if (cu) cu.remove();
    ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }

  /* ---------- Sinh dữ liệu mẫu cố định (mỗi việc là một bản ghi của chức năng nguồn) ---------- */
  var MA = {}, TAT_CA_VIEC = [];
  BC.forEach(function (c, ci) {
    var rnd = taoRnd(2026 + ci * 131), dem = {}, n = c.soViec || 34, ds = [];
    function mot(a) { return a[Math.floor(rnd() * a.length)]; }
    function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
    for (var i = 0; i < n; i++) {
      var nhI = Math.floor(rnd() * c.nhom.length), nh = c.nhom[nhI], m = mot(nh.mau);
      var loai = c.hinhThuc ? mot(c.hinhThuc) : c.lanhDao ? mot(c.lanhDao) : m[0];
      var tenCv = typeof m === 'string' ? m : m[1];
      var bd = new Date(2025, 0, 6 + ri(0, 707));
      var thoiHan = nh.hanCoDinh || ri(nh.han[0], nh.han[1]);
      var han = new Date(bd.getFullYear(), bd.getMonth(), bd.getDate() + thoiHan);
      var tuoi = (NAY - bd) / 864e5, ht = null, cat = '';
      if (rnd() < 0.05 && nh.tt.some(function (x) { return x[1] === 'huy'; })) cat = 'huy';
      else if (rnd() < Math.min(0.9, tuoi / (thoiHan * 1.1))) {
        var d = new Date(bd.getFullYear(), bd.getMonth(), bd.getDate() + Math.max(1, Math.round(thoiHan * (0.5 + rnd() * 0.75))));
        if (d <= NAY) { ht = d; cat = 'xong'; }
      }
      if (!cat) cat = (tuoi < thoiHan * 0.3 && rnd() < 0.6) ? 'chua' : 'dang';
      var dsTt = nh.tt.filter(function (x) { return x[1] === cat; });
      var ten = c.hinhThuc ? ((nhI === 1 && rnd() < 0.5 ? 'Người tố cáo (đã bảo mật)' : mot(NGUOI)) + ': ' + tenCv) : tenCv;
      var r = { bc: c.k, lv: c.lv, nhomI: nhI, nhom: nh.ten, tien: nh.tien, loai: loai, ten: ten, bd: bd, han: han, ht: ht, cat: cat, tt: mot(dsTt)[0],
        donVi: c.chiTrungTam ? mot(DON_VI.slice(1)) : mot(DON_VI), canBo: mot(CAN_BO) };
      r.so = c.tinh(r, ri);
      ds.push(r);
    }
    ds.sort(function (a, b) { return a.bd - b.bd; });
    ds.forEach(function (r) { var y = r.bd.getFullYear(), kh = r.tien + y; dem[kh] = (dem[kh] || 0) + 1; r.ma = r.tien + '-' + y + '-' + ('00' + dem[kh]).slice(-3); MA[r.ma] = r; });
    c.ds = ds; TAT_CA_VIEC = TAT_CA_VIEC.concat(ds);
  });
  TAT_CA_VIEC.sort(function (a, b) { return a.bd - b.bd; });
  MH01.ds = TAT_CA_VIEC;

  /* ---------- Kỳ báo cáo (SRS Quy tắc chung số 3) ---------- */
  function datKy(loai, nam, phu, tu, den) {
    var k = { loai: loai, nam: nam, phu: phu || '' }, i;
    if (loai === 'Tháng') { i = THANG.indexOf(phu); k.tu = new Date(nam, i, 1); k.den = new Date(nam, i + 1, 0); k.ten = phu + ' năm ' + nam; }
    else if (loai === 'Quý') { i = QUY.indexOf(phu); k.tu = new Date(nam, i * 3, 1); k.den = new Date(nam, i * 3 + 3, 0); k.ten = phu + ' năm ' + nam; }
    else if (loai === '6 tháng') { i = KY6.indexOf(phu); k.tu = new Date(nam, i * 6, 1); k.den = new Date(nam, i * 6 + 6, 0); k.ten = phu + ' ' + nam; }
    else if (loai === '9 tháng') { k.tu = new Date(nam, 0, 1); k.den = new Date(nam, 9, 0); k.ten = '9 tháng năm ' + nam; }
    else if (loai === 'Năm') { k.tu = new Date(nam, 0, 1); k.den = new Date(nam, 11, 31); k.ten = 'Năm ' + nam; }
    else { k.tu = tu; k.den = den; k.nam = tu.getFullYear(); k.ten = 'Từ ngày ' + d2s(tu) + ' đến ngày ' + d2s(den); }
    return k;
  }
  function kyMacDinh() { return datKy('Năm', 2026); }
  var KY_RONG = datKy(KY_LOAI[5], 0, '', new Date(2024, 0, 1), new Date(2024, 11, 31));
  function buocKy(k, b) {
    var ds = k.loai === 'Tháng' ? THANG : k.loai === 'Quý' ? QUY : k.loai === '6 tháng' ? KY6 : null;
    if (!ds) return datKy(k.loai, k.nam + b);
    var i = ds.indexOf(k.phu) + b, y = k.nam;
    if (i < 0) { i = ds.length - 1; y--; } else if (i >= ds.length) { i = 0; y++; }
    return datKy(k.loai, y, ds[i]);
  }
  function coKy(k) { return NAM.indexOf(String(k.nam)) >= 0; }
  function ngayChot(k) { return k.den > NAY ? NAY : k.den; }

  /* ---------- Tính số liệu (SRS Quy tắc chung số 4, 5, 6) ---------- */
  function locMacDinh(c) { return { theo: c.c1, c1: 'Tất cả', c2: 'Tất cả', donVi: 'Tất cả', canBo: 'Tất cả', th: 'Tất cả', tk: '' }; }
  function layST(tt, k) { tt.bpSt = tt.bpSt || {}; if (!tt.bpSt[k]) tt.bpSt[k] = { ky: kyMacDinh(), loc: locMacDinh(BCM[k]) }; return tt.bpSt[k]; }
  function giaC1(c, r) { return c.k === 'uc404' ? r.lv : r.nhom; }
  function giaC2(c, r) { return c.k === 'uc404' ? r.nhom : r.loai; }
  function gtC1(c) {
    if (c.k === 'uc404') return BC.map(function (b) { return { ten: b.lv, ngan: b.ngan, con: b.nhom.map(function (n) { return n.ten; }) }; });
    return c.nhom.map(function (n) { return { ten: n.ten, ngan: n.ngan, con: n.con }; });
  }
  function gtC2(c) { var r = []; gtC1(c).forEach(function (g) { g.con.forEach(function (x) { if (r.indexOf(x) < 0) r.push(x); }); }); return r; }
  function dsDonVi(c) { return c.chiTrungTam ? DON_VI.slice(1) : DON_VI; }
  function tinhKy(r, ky) {
    if (r.cat === 'huy' || r.bd > ky.den || (r.ht && r.ht < ky.tu)) return null;
    var chot = ngayChot(ky), th;
    if (r.ht && r.ht <= chot) th = r.ht <= r.han ? TH[0] : TH[1];
    else if (r.cat === 'chua') th = TH[4];
    else th = r.han >= chot ? TH[2] : TH[3];
    return { r: r, truoc: r.bd < ky.tu, th: th };
  }
  function locViec(c, ky, loc) {
    var q = (loc.tk || '').toLowerCase(), kq = [];
    c.ds.forEach(function (r) {
      var x = tinhKy(r, ky); if (!x) return;
      if (loc.c1 !== 'Tất cả' && giaC1(c, r) !== loc.c1) return;
      if (loc.c2 !== 'Tất cả' && giaC2(c, r) !== loc.c2) return;
      if (loc.donVi !== 'Tất cả' && r.donVi !== loc.donVi) return;
      if (loc.canBo !== 'Tất cả' && r.canBo !== loc.canBo) return;
      if (loc.th !== 'Tất cả' && x.th !== loc.th) return;
      if (q && (r.ma + ' ' + r.ten).toLowerCase().indexOf(q) < 0) return;
      kq.push(x);
    });
    return kq;
  }
  function khopCot(x, k) {
    switch (k) {
      case 'truoc': return x.truoc; case 'ps': return !x.truoc;
      case 'ht': return x.th === TH[0] || x.th === TH[1]; case 'htDung': return x.th === TH[0]; case 'htQua': return x.th === TH[1];
      case 'dang': return x.th === TH[2] || x.th === TH[3]; case 'dangTrong': return x.th === TH[2]; case 'dangQua': return x.th === TH[3];
      case 'chua': return x.th === TH[4]; default: return true;
    }
  }
  function tong(c, ds) {
    var t = { cs: {} };
    COT.forEach(function (col) { t[col[0]] = ds.filter(function (x) { return khopCot(x, col[0]); }).length; });
    (BCM[c.k].chiSo || []).forEach(function (cs) {
      t.cs[cs.ma] = ds.reduce(function (s, x) { return s + (cs.xong && !khopCot(x, 'ht') ? 0 : (x.r.so[cs.ma] || 0)); }, 0);
    });
    return t;
  }
  function thangCua(r) { return 'Tháng ' + (r.bd.getMonth() + 1) + '/' + r.bd.getFullYear(); }
  function nhomDong(c, ds, theo) {
    if (theo === c.c1) {
      return gtC1(c).map(function (g, i) {
        var dg = ds.filter(function (x) { return giaC1(c, x.r) === g.ten; });
        var con = g.con.length >= 2 ? g.con.map(function (s, j) {
          return { stt: '', ten: s, ngan: s, khoa: { loai: 'c2', gt: s, cha: g.ten }, ds: dg.filter(function (x) { return giaC2(c, x.r) === s; }) };
        }) : [];
        return { stt: '', ten: g.ten, ngan: g.ngan, khoa: { loai: 'c1', gt: g.ten }, ds: dg, con: con };
      });
    }
    var key = theo === 'Đơn vị thực hiện' ? 'donVi' : theo === 'Cán bộ phụ trách' ? 'canBo' : 'thang', gia = {}, ds2 = [];
    ds.forEach(function (x) { var v = key === 'thang' ? thangCua(x.r) : x.r[key]; if (!gia[v]) { gia[v] = []; ds2.push({ v: v, r: x.r }); } gia[v].push(x); });
    if (key === 'donVi') ds2.sort(function (a, b) { return DON_VI.indexOf(a.v) - DON_VI.indexOf(b.v); });
    else if (key === 'canBo') ds2.sort(function (a, b) { return CAN_BO_SX.indexOf(a.v) - CAN_BO_SX.indexOf(b.v); });
    else ds2.sort(function (a, b) { return (a.r.bd.getFullYear() * 12 + a.r.bd.getMonth()) - (b.r.bd.getFullYear() * 12 + b.r.bd.getMonth()); });
    return ds2.map(function (o, i) { return { stt: String(i + 1), ten: o.v, ngan: nganNhan(o.v), khoa: { loai: key, gt: o.v }, ds: gia[o.v], con: [] }; });
  }
  function khopDong(c, x, k) {
    if (!k) return true;
    if (k.loai === 'c1') return giaC1(c, x.r) === k.gt;
    if (k.loai === 'c2') return giaC1(c, x.r) === k.cha && giaC2(c, x.r) === k.gt;
    if (k.loai === 'thang') return thangCua(x.r) === k.gt;
    return x.r[k.loai] === k.gt;
  }
  function vachChong(t) {
    if (!t.tong) return '<div class="pg"></div>';
    return '<div class="pg" style="display:flex"><i style="width:' + (t.ht / t.tong * 100) + '%;background:#059669;border-radius:0"></i><i style="width:' + (t.dang / t.tong * 100) + '%;background:#2563EB;border-radius:0"></i><i style="width:' + (t.chua / t.tong * 100) + '%;background:#9CA3AF;border-radius:0"></i></div>';
  }
  function phamVi(c, loc) {
    var r = [];
    if (loc.c1 !== 'Tất cả') r.push(c.c1 + ': ' + loc.c1);
    if (loc.c2 !== 'Tất cả') r.push(c.c2 + ': ' + loc.c2);
    r.push('Đơn vị thực hiện: ' + (loc.donVi === 'Tất cả' ? 'Tất cả đơn vị' : loc.donVi));
    if (loc.canBo !== 'Tất cả') r.push('Cán bộ phụ trách: ' + loc.canBo);
    if (loc.th !== 'Tất cả') r.push('Tình hình thực hiện: ' + loc.th);
    if (loc.tk) r.push('Từ khóa: ' + esc(loc.tk));
    return r;
  }
  function coLoc(loc) { return loc.c1 !== 'Tất cả' || loc.c2 !== 'Tất cả' || loc.donVi !== 'Tất cả' || loc.canBo !== 'Tất cả' || loc.th !== 'Tất cả' || !!loc.tk; }

  /* ---------- Vẽ màn báo cáo (dùng chung cho 8 báo cáo) ---------- */
  function dauBC(chu) { return '<div style="position:relative;z-index:1;padding:0 16px 12px;font-size:13px;line-height:18px;color:rgba(255,255,255,.88)">' + chu + '</div>'; }
  function theDong(c, g, i) {
    var t = tong(c, g.ds), lop = !t.tong ? 'neu' : t.dangQua ? 'err' : t.ht === t.tong ? 'ok' : 'info';
    return '<div class="card vien v-' + lop + ' bp-dong" data-i="' + i + '"><div class="hs-1" style="align-items:flex-start"><span style="flex:1;min-width:0;font-size:15px;line-height:20px;font-weight:600">' + (g.stt ? g.stt + '. ' : '') + g.ten + '</span>' +
      '<b style="flex:none;color:var(--tint)">' + (t.tong ? tyLe(t.ht, t.tong) + '%' : '-') + '</b></div>' + vachChong(t) +
      '<div class="hs-p">Tổng số ' + so(t.tong) + ' · Đã hoàn thành ' + so(t.ht) + ' · Đang thực hiện ' + so(t.dang) + ' · Chưa thực hiện ' + so(t.chua) + '</div>' +
      (t.dangQua ? '<div style="margin-top:6px">' + tagL('Đang thực hiện, quá hạn: ' + t.dangQua, 'err') + '</div>' : '') + '</div>';
  }
  function veBC(k, tt) {
    var c = BCM[k], s = layST(tt, k), ky = s.ky, ds = locViec(c, ky, s.loc), t = tong(c, ds), rows = nhomDong(c, ds, s.loc.theo);
    var dvtl = c.dvt.toLowerCase(), chot = ngayChot(ky), tc = ky.loai === KY_LOAI[5];
    var coLui = !tc && coKy(buocKy(ky, -1)), coToi = !tc && coKy(buocKy(ky, 1));
    function mui(huong, co) { return '<i class="fa-solid fa-chevron-' + huong + (co ? (huong === 'left' ? ' bk-lui' : ' bk-toi') : '') + '"' + (co ? '' : ' style="opacity:.25"') + '></i>'; }
    var kyH = '<div class="card bp-ky" style="margin-top:12px;padding:8px 10px 10px"><div class="ky">' + (tc ? '<span></span>' : mui('left', coLui)) + '<b>' + (tc ? KY_LOAI[5] : ky.ten) + '</b>' + (tc ? '<span></span>' : mui('right', coToi)) + '</div>' +
      '<div class="r-p" style="text-align:center">Từ ngày ' + d2s(ky.tu) + ' đến ngày ' + d2s(ky.den) + '</div><div style="text-align:center;margin-top:4px"><span class="lk bp-doi-ky">Đổi kỳ báo cáo</span></div></div>';
    var pv = '<div class="hs-p" style="margin:0 2px 8px"><i class="fa-solid fa-filter" style="font-size:11px"></i> ' + phamVi(c, s.loc).join('; ') + (coLoc(s.loc) ? ' · <span class="lk bp-xoa">Xóa bộ lọc</span>' : '') + '</div>';
    var hang = [['truoc', 'Kỳ trước chuyển sang', 'fa-clock-rotate-left', '#64748B'], ['ps', 'Phát sinh trong kỳ', 'fa-plus', '#2563EB'], ['htDung', 'Hoàn thành đúng hạn', 'fa-circle-check', '#059669'],
      ['htQua', 'Hoàn thành quá hạn', 'fa-circle-exclamation', '#D97706'], ['dangTrong', 'Đang thực hiện, trong hạn', 'fa-hourglass-half', '#2563EB'], ['dangQua', 'Đang thực hiện, quá hạn', 'fa-triangle-exclamation', '#DC2626']];
    var body = kyH + pv +
      '<div class="c-t2" style="margin:2px 2px 0">Có <b>' + so(t.tong) + '</b> ' + dvtl + ' trong kỳ báo cáo</div>' +
      '<div class="bp-tiles">' + oSo([['Tổng số', so(t.tong)], ['Đã hoàn thành', so(t.ht), '#059669'], ['Đang thực hiện', so(t.dang), '#2563EB'], ['Chưa thực hiện', so(t.chua), '#6B7280']]) + '</div>' +
      '<div class="card"><div class="hs-1"><span class="c-t2">Tỷ lệ hoàn thành</span><b style="font-size:20px;line-height:26px;color:#059669">' + (t.tong ? tyLe(t.ht, t.tong) + '%' : '-') + '</b></div>' + vachChong(t) +
      '<div class="hs-p">Xanh lá: đã hoàn thành · Xanh dương: đang thực hiện · Xám: chưa thực hiện</div></div>' +
      (t.tong ? nhom('', [dong({ ic: 'fa-list-ul', mau: '#0E7490', chu: 'Danh sách chi tiết', phu: 'Các ' + dvtl + ' tạo nên số liệu của báo cáo', so: so(t.tong), cls: 'bp-ds' })])
        : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')) +
      nhom('Tình hình thực hiện', hang.map(function (h) { var n = t[h[0]]; return dong({ ic: h[2], mau: h[3], chu: h[1], so: so(n), soDo: h[0] === 'dangQua' && n > 0, chev: n > 0, cls: 'bp-cot bc-' + h[0] }); })) +
      (c.chiSo.length ? nhom('Chỉ số riêng', c.chiSo.map(function (cs) { return kv(cs.ten, so(t.cs[cs.ma])); })) : '') +
      '<div style="height:12px"></div>' + cotNgang('Số ' + dvtl + ' theo ' + thuong(s.loc.theo), rows.map(function (g) { return [g.ngan, g.ds.length]; }), 'Đơn vị tính: ' + c.dvt) +
      muc('Theo ' + thuong(s.loc.theo), 'fa-table-list') + (rows.length ? rows.map(function (g, i) { return theDong(c, g, i); }).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')) +
      ghiNho('<b>Ghi chú:</b><br>- Số liệu gồm các ' + dvtl + ' còn thực hiện trong kỳ: bắt đầu trước hoặc trong kỳ, chưa hoàn thành trước ngày đầu kỳ. ' + c.dvt + ' đã hủy hoặc dừng thực hiện không tính.' +
        '<br>- Đúng hạn, quá hạn tính theo ' + c.nhan.han + ', đến ngày ' + d2s(chot) + (ky.den > NAY ? ' (kỳ báo cáo chưa kết thúc)' : '') + '.');
    return khung({ nav: nav({ tieuDe: c.ngan, lui: 'Báo cáo', phai: nutLoc() + nutChiaSe() }), dau: dauBC(c.ten), body: body,
      duoi: btn('Kết xuất', 't', 'fa-file-export') + btn('Bản đầy đủ', 'f', 'fa-file-lines') });
  }
  function rongBC(k) { var s = layST(MB.tt, k); return !locViec(BCM[k], s.ky, s.loc).length; }
  function baoRong(k) { if (rongBC(k)) MB.bao('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.'); }
  function tenTep(k, duoi) { var s = layST(MB.tt, k); return BCM[k].tep + '_' + d2s(s.ky.tu).replace(/\//g, '') + '_' + d2s(s.ky.den).replace(/\//g, '') + '.' + duoi; }
  function moDs(k, ct) { MB.tt.bpBc = k; MB.tt.bpCt = ct || {}; MB.tt.bpSoDong = 10; MB.di('II.24-10'); }
  function moCot(k, cot) { var s = layST(MB.tt, k), t = tong(BCM[k], locViec(BCM[k], s.ky, s.loc)); if (!t[cot]) return; moDs(k, { cot: cot, nhanDong: 'Tổng cộng', nhanCot: nhanCot(cot) }); }
  function ketXuat(k) {
    MB.hanhDong('Kết xuất báo cáo', [
      ['Kết xuất Excel', 'fa-file-excel', function () { xuat(k, 'xlsx'); }],
      ['Xuất PDF', 'fa-file-pdf', function () { xuat(k, 'pdf'); }],
      ['In báo cáo', 'fa-print', function () {
        if (rongBC(k)) { MB.bao('Không có dữ liệu để kết xuất.'); return; }
        MB.hoi('In báo cáo', 'Hệ thống in biểu báo cáo khổ A4 nằm ngang, gồm Phần I, ghi chú, toàn bộ danh sách chi tiết và khối ký.', [['Hủy'], ['In', 'dam', function () { MB.bao('Đã gửi lệnh in tới máy in đang kết nối.'); }]]);
      }]
    ]);
  }
  function xuat(k, duoi) {
    if (rongBC(k)) { MB.bao('Không có dữ liệu để kết xuất.'); return; }
    MB.tt.bpBc = k; MB.tt.bpXuat = { tieuDe: duoi === 'xlsx' ? 'Đang kết xuất tệp Excel' : 'Đang xuất PDF', tep: tenTep(k, duoi) };
    MB.di('II.24-16');
  }
  function chiaSeBC(k) { if (rongBC(k)) { MB.bao('Không có dữ liệu để kết xuất.'); return; } MB.chiaSe(tenTep(k, 'pdf')); }
  function xemBC(k) { MB.xemTep(tenTep(k, 'pdf'), { tieuDe: BCM[k].bieu, ky: false }); }

  /* ---------- Bộ lọc (SRS MH01 khối Bộ lọc tìm kiếm, khối Tham số mở rộng) ---------- */
  function noiDungLoc(c, loc) {
    var mr = loc.c2 !== 'Tất cả' || loc.canBo !== 'Tất cả' || loc.th !== 'Tất cả' || !!loc.tk;
    return truong('Thống kê theo', loc.theo, { bb: 1, ds: [c.c1, 'Đơn vị thực hiện', 'Cán bộ phụ trách', 'Tháng'] }) +
      truong(c.c1, loc.c1, { ds: ['Tất cả'].concat(gtC1(c).map(function (g) { return g.ten; })) }) +
      truong('Đơn vị thực hiện', loc.donVi, { ds: ['Tất cả'].concat(dsDonVi(c)), nguon: c.chiTrungTam ? 'Danh mục Trung tâm giao dịch bảo đảm' : 'Văn phòng Cục và Danh mục Trung tâm giao dịch bảo đảm' }) +
      '<div class="lk bp-mr" style="display:flex;align-items:center;gap:8px;margin:2px 0 10px"><i class="fa-solid fa-sliders"></i><span>Tham số mở rộng</span><i class="fa-solid fa-chevron-' + (mr ? 'up' : 'down') + ' bp-mr-i"></i></div>' +
      '<div class="bp-mr-k"' + (mr ? '' : ' style="display:none"') + '>' + truong(c.c2, loc.c2, { ds: ['Tất cả'].concat(gtC2(c)) }) +
      truong('Cán bộ phụ trách', loc.canBo, { ds: ['Tất cả'].concat(CAN_BO_SX) }) + truong('Tình hình thực hiện', loc.th, { ds: ['Tất cả'].concat(TH) }) +
      truong('Từ khóa', loc.tk ? esc(loc.tk) : '', { ph: 'Nhập mã hồ sơ hoặc tên công việc...' }) + '</div>';
  }
  function docLoc(g, c) {
    return { theo: doc(g, 'Thống kê theo', 1) || c.c1, c1: doc(g, c.c1, 1) || 'Tất cả', c2: doc(g, c.c2, 1) || 'Tất cả', donVi: doc(g, 'Đơn vị thực hiện', 1) || 'Tất cả',
      canBo: doc(g, 'Cán bộ phụ trách', 1) || 'Tất cả', th: doc(g, 'Tình hình thực hiện', 1) || 'Tất cả', tk: doc(g, 'Từ khóa', 1) };
  }
  function bcHt() { return MB.tt.bpBc && BCM[MB.tt.bpBc] ? MB.tt.bpBc : 'uc404'; }
  /* bam dùng chung cho bộ lọc: layK() trả mã báo cáo; goc() trả vùng bảng trượt; xong() đóng bảng trượt và vẽ lại báo cáo */
  function bamLoc(layK, goc, xong) {
    return [
      ['.bp-mr', null, function (el) { var kh = el.nextElementSibling, mo = kh.style.display === 'none'; kh.style.display = mo ? '' : 'none'; el.querySelector('.bp-mr-i').className = 'fa-solid fa-chevron-' + (mo ? 'up' : 'down') + ' bp-mr-i'; }, '«Tham số mở rộng»', 'hiện hoặc ẩn khối tham số mở rộng'],
      ['.btn', 'Tìm kiếm', function () { var g = goc(), k = layK(); if (!MB.kiem(g)) return; layST(MB.tt, k).loc = docLoc(g, BCM[k]); MB.tt.bpCt = {}; xong(); baoRong(k); }, '«Tìm kiếm»', 'tính lại báo cáo'],
      ['.btn', 'Xóa bộ lọc', function () { var k = layK(), s = layST(MB.tt, k); s.loc = locMacDinh(BCM[k]); s.ky = kyMacDinh(); MB.tt.bpCt = {}; xong(); }, '«Xóa bộ lọc»', 'về giá trị mặc định']
    ];
  }
  function moLoc(k) {
    var d = MB.bang({ tieuDe: 'Bộ lọc báo cáo', top: '56px', noiDung: noiDungLoc(BCM[k], layST(MB.tt, k).loc), duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: bamLoc(function () { return k; }, function () { return d; }, function () { MB.dong(); MB.ve(); }) });
  }

  /* ---------- Chọn kỳ báo cáo (SRS MH01 các trường Kỳ báo cáo, Năm, Tháng, quý, Từ ngày, Đến ngày) ---------- */
  function noiDungKy(ky) {
    var tc = ky.loai === KY_LOAI[5], nam = String(tc ? 2026 : ky.nam);
    function an(v) { return v ? '' : ' style="display:none"'; }
    return truong('Kỳ báo cáo', ky.loai, { bb: 1, ds: KY_LOAI }) +
      '<div data-v="nam"' + an(!tc) + '>' + truong('Năm', nam, { bb: 1, ds: NAM }) + '</div>' +
      '<div data-v="nam-k"' + an(tc) + '>' + truong('Năm', nam, { chiDoc: 1 }) + '</div>' +
      '<div data-v="thang"' + an(ky.loai === 'Tháng') + '>' + truong('Tháng', ky.loai === 'Tháng' ? ky.phu : 'Tháng 12', { bb: 1, ds: THANG }) + '</div>' +
      '<div data-v="quy"' + an(ky.loai === 'Quý') + '>' + truong('Quý', ky.loai === 'Quý' ? ky.phu : 'Quý IV', { bb: 1, ds: QUY }) + '</div>' +
      '<div data-v="ky6"' + an(ky.loai === '6 tháng') + '>' + truong('Kỳ 6 tháng', ky.loai === '6 tháng' ? ky.phu : '6 tháng cuối năm', { bb: 1, ds: KY6 }) + '</div>' +
      '<div data-v="tq"' + an(['9 tháng', 'Năm', KY_LOAI[5]].indexOf(ky.loai) >= 0) + '>' + truong('Tháng, quý', '', { chiDoc: 1, ph: '' }) + '</div>' +
      '<div data-v="td"' + an(!tc) + '>' + truong('Từ ngày', d2s(ky.tu), { bb: 1, chiDoc: 1, icon: 'fa-calendar' }) + truong('Đến ngày', d2s(ky.den), { bb: 1, chiDoc: 1, icon: 'fa-calendar' }) + '</div>' +
      '<div data-v="tc"' + an(tc) + '>' + truong('Từ ngày', tc ? d2s(ky.tu) : '', { bb: 1, ngay: 1 }) + truong('Đến ngày', tc ? d2s(ky.den) : '', { bb: 1, ngay: 1 }) + '</div>' +
      ghiNho('Kỳ báo cáo gồm cả ngày Từ ngày và ngày Đến ngày. Khi Đến ngày sau ngày hiện tại, số liệu đúng hạn, quá hạn tính tới ngày hiện tại.');
  }
  function kyTuGoc(g) {
    var loai = doc(g, 'Kỳ báo cáo'), nam = +doc(g, 'Năm') || 2026;
    var phu = loai === 'Tháng' ? doc(g, 'Tháng') : loai === 'Quý' ? doc(g, 'Quý') : loai === '6 tháng' ? doc(g, 'Kỳ 6 tháng') : '';
    return datKy(loai, nam, phu);
  }
  function capNhatKy(g) {
    var loai = doc(g, 'Kỳ báo cáo'), tc = loai === KY_LOAI[5];
    function hien(v, on) { var e = g.querySelector('[data-v="' + v + '"]'); if (e) e.style.display = on ? '' : 'none'; }
    hien('nam', !tc); hien('nam-k', tc); hien('thang', loai === 'Tháng'); hien('quy', loai === 'Quý'); hien('ky6', loai === '6 tháng');
    hien('tq', ['9 tháng', 'Năm', KY_LOAI[5]].indexOf(loai) >= 0); hien('td', !tc); hien('tc', tc);
    if (!tc) { var k = kyTuGoc(g), sp = g.querySelectorAll('[data-v="td"] .ip > span'); if (sp[0]) sp[0].textContent = d2s(k.tu); if (sp[1]) sp[1].textContent = d2s(k.den); }
  }
  function apKy(g, k) {
    var loai = doc(g, 'Kỳ báo cáo'), ky;
    if (loai === KY_LOAI[5]) {
      if (!MB.kiem(g)) return false;
      var tu = s2d(doc(g, 'Từ ngày')), den = s2d(doc(g, 'Đến ngày'));
      if (tu > den) { baoLoi(g.querySelector('[data-v="tc"] .ip'), 'Từ ngày không được lớn hơn Đến ngày'); return false; }
      ky = datKy(loai, 0, '', tu, den);
    } else ky = kyTuGoc(g);
    layST(MB.tt, k).ky = ky; MB.tt.bpCt = {};
    return true;
  }
  function moKy(k) {
    var d = MB.bang({ tieuDe: 'Kỳ báo cáo', top: '56px', noiDung: noiDungKy(layST(MB.tt, k).ky), duoi: btn('Áp dụng', 'f'),
      bam: [['.btn', 'Áp dụng', function () { if (apKy(d, k)) { MB.dong(); MB.ve(); baoRong(k); } }]],
      sau: function (el) { el.addEventListener('mb-doi', function () { capNhatKy(el); }); } });
  }

  /* ---------- bam của màn báo cáo ---------- */
  function bamBC(k) {
    return [
      ['.nv-r .ni', null, function (el, i) { if (i === 0) moLoc(k); else chiaSeBC(k); }, 'Nút lọc, nút chia sẻ', 'bảng Bộ lọc báo cáo; chia sẻ tệp PDF'],
      ['.bk-lui', '?', function () { var s = layST(MB.tt, k); s.ky = buocKy(s.ky, -1); MB.tt.bpCt = {}; MB.ve(); baoRong(k); }, 'Mũi tên trái', 'kỳ trước'],
      ['.bk-toi', '?', function () { var s = layST(MB.tt, k); s.ky = buocKy(s.ky, 1); MB.tt.bpCt = {}; MB.ve(); baoRong(k); }, 'Mũi tên phải', 'kỳ sau'],
      ['.bp-ky b', null, function () { moKy(k); }, 'Tên kỳ báo cáo', 'bảng Kỳ báo cáo'],
      ['.bp-doi-ky', null, function () { moKy(k); }, '«Đổi kỳ báo cáo»', 'bảng Kỳ báo cáo'],
      ['.bp-xoa', '?', function () { var s = layST(MB.tt, k); s.loc = locMacDinh(BCM[k]); s.ky = kyMacDinh(); MB.tt.bpCt = {}; MB.ve(); }, '«Xóa bộ lọc»', 'về giá trị mặc định'],
      ['.bp-tiles .tile', null, function (el, i) { moCot(k, ['tong', 'ht', 'dang', 'chua'][i]); }, 'Ô số liệu', 'II.24-10 Danh sách chi tiết theo cột'],
      ['.bp-ds', '?', function () { moDs(k, {}); }, '«Danh sách chi tiết»', 'II.24-10 Danh sách chi tiết'],
      ['.bp-cot', null, function (el) { moCot(k, (el.className.match(/bc-(\w+)/) || [])[1]); }, 'Dòng tình hình thực hiện', 'II.24-10 Danh sách chi tiết theo cột'],
      ['.bp-dong', '?', function (el) { MB.tt.bpBc = k; MB.tt.bpDong = +el.dataset.i; MB.di('II.24-12'); }, 'Thẻ một dòng số liệu', 'II.24-12 Số liệu chi tiết một dòng'],
      ['.btn', 'Kết xuất', function () { ketXuat(k); }, '«Kết xuất»', 'Kết xuất Excel, Xuất PDF, In báo cáo'],
      ['.btn', 'Bản đầy đủ', function () { xemBC(k); }, '«Bản đầy đủ»', 'xem biểu báo cáo dạng PDF']
    ];
  }
  function manBC(c) {
    var ghiChung = c.k === 'uc404'
      ? ['Căn cứ: SRS Báo cáo kết quả công tác BPBĐ, MH01 (Website: UC292). Báo cáo chung của 07 lĩnh vực: dòng lớn là lĩnh vực công tác, dòng con là nhóm công việc; số liệu mỗi lĩnh vực bằng số liệu của báo cáo lĩnh vực tương ứng.']
      : ['Căn cứ: SRS Báo cáo kết quả công tác BPBĐ, MH' + ('0' + (BC.indexOf(c) + 2)).slice(-2) + '. Chiều thứ nhất «' + c.c1 + '», chiều thứ hai «' + c.c2 + '», đơn vị đếm «' + c.dvt + '». Bố cục, quy tắc giống MH01.'];
    return { ma: c.man, ten: c.ten, uc: c.uc, cha: 'II.24-01',
      ghi: ghiChung.concat([
        'Mở từ màn Báo cáo: bộ lọc về giá trị mặc định (Kỳ báo cáo Năm, năm hiện tại; Thống kê theo chiều thứ nhất; các trường khác Tất cả).',
        'Thẻ kỳ: mũi tên chuyển kỳ trước, kỳ sau (bổ sung cho mobile); chạm tên kỳ hoặc «Đổi kỳ báo cáo» mở bảng Kỳ báo cáo (II.24-14).',
        'Ô số, dòng tình hình (cột 3 đến 12 của Phần I) mở Phần II đã lọc theo ô (Quy tắc chung số 7); ô bằng 0 không mở được. Thẻ dòng mở II.24-12.',
        'Phần I trên mobile: 4 ô số, tỷ lệ hoàn thành, 6 dòng tình hình, chỉ số riêng' + (c.chiSo.length ? ' (' + c.chiSo.map(function (x) { return x.ten; }).join('; ') + ')' : ' (không có)') + ', biểu đồ cột và thẻ theo từng dòng thay bảng 13 cột của Website.',
        'Kết xuất theo [BR-EXP-041]: chỉ Excel và PDF; tên tệp ' + c.tep + '_ddmmyyyy_ddmmyyyy. Không có dữ liệu: [MSG-WRN-SYS-002]. Thành công: [MSG-SUC-SYS-005]. Nút chia sẻ trên thanh tiêu đề là bổ sung cho mobile.',
        'Không có dữ liệu (TH4): Phần I hiện các dòng lớn bằng 0, Phần II hiện [MSG-INF-SYS-001], kèm thông báo dạng Toast.'
      ]),
      ve: function (tt) { return veBC(c.k, tt); }, bam: bamBC(c.k), sau: function (scr, tt) { tt.bpBc = c.k; } };
  }
  function moBC(k) { MB.tt.bpSt = MB.tt.bpSt || {}; delete MB.tt.bpSt[k]; MB.tt.bpCt = {}; MB.tt.bpRongDat = 0; MB.tt.bpBc = k; MB.di(BCM[k].man); }

  /* ---------- Danh sách chi tiết (Phần II) ---------- */
  var SAP = [['bd', 1], ['bd', -1], ['ma', 1], ['ma', -1], ['han', 1], ['han', -1]];
  function nhanSap(c, i) { var s = SAP[i]; return (s[0] === 'bd' ? c.nhan.bd : s[0] === 'han' ? c.nhan.han : 'Mã hồ sơ') + (s[1] > 0 ? ' tăng dần' : ' giảm dần'); }
  function theCv(c, x) {
    var r = x.r, i = TH.indexOf(x.th);
    return '<div class="card vien v-' + MAU_TH[i] + '" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + tagL(x.th, MAU_TH[i]) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + r.ten + '</div><div class="hs-p">' + (c.k === 'uc404' ? r.nhom : r.loai) + '</div>' +
      '<div class="hs-p">' + r.canBo + ' · ' + nganNhan(r.donVi) + '</div>' +
      '<div class="hs-p">' + c.nhan.bd + ' ' + d2s(r.bd) + ' · ' + c.nhan.han + ' ' + d2s(r.han) + '</div></div>';
  }
  function dsChiTiet(tt) {
    var k = tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404', c = BCM[k], s = layST(tt, k), ct = tt.bpCt || {};
    var ds = locViec(c, s.ky, s.loc).filter(function (x) { return khopDong(c, x, ct.dong) && khopCot(x, ct.cot || 'tong'); });
    var sp = SAP[tt.bpSap || 0];
    ds.sort(function (a, b) { var va = sp[0] === 'ma' ? a.r.ma : a.r[sp[0]], vb = sp[0] === 'ma' ? b.r.ma : b.r[sp[0]]; return (va > vb ? 1 : va < vb ? -1 : 0) * sp[1]; });
    return { k: k, c: c, s: s, ct: ct, ds: ds };
  }
  function bieuDo(tt) {
    var x = dsChiTiet(tt), c = x.c, n = Math.min(x.ds.length, tt.bpSoDong || 10), dvtl = c.dvt.toLowerCase();
    var dai = (x.ct.cot || x.ct.dong) ? '<div class="note" style="margin-top:12px"><i class="fa-solid fa-filter"></i><div style="flex:1">Đang xem chi tiết: <b>' + (x.ct.nhanDong || 'Tổng cộng') + ' - ' + (x.ct.nhanCot || 'Tổng số') + '</b> (' + so(x.ds.length) + ' ' + dvtl + ')</div><span class="lk bp-tat-ca" style="flex:none">Xem tất cả</span></div>' : '<div style="height:12px"></div>';
    var body = dai + tim('Tìm theo mã hồ sơ hoặc tên công việc') +
      '<div class="hs-p" style="margin:0 2px 8px">' + c.ngan + ' · ' + x.s.ky.ten + ' · Sắp xếp: ' + nhanSap(c, tt.bpSap || 0) + '</div>' +
      (x.ds.length ? x.ds.slice(0, n).map(function (y) { return theCv(c, y); }).join('') +
        '<div class="hs-p" style="text-align:center;margin:6px 0">Hiển thị 1-' + n + ' trong tổng số ' + so(x.ds.length) + ' bản ghi</div>' + (n < x.ds.length ? btn('Xem thêm', 't', 'fa-angles-down') : '')
        : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass'));
    return khung({ nav: nav({ tieuDe: 'Danh sách chi tiết', lui: 'Báo cáo', phai: ni('fa-arrow-down-wide-short') }), body: body });
  }

  /* ---------- Chi tiết công việc (MH09) ---------- */
  function viecMau(tt) {
    if (tt.bpCv && MA[tt.bpCv]) return MA[tt.bpCv];
    var ky = kyMacDinh(), r = null;
    TAT_CA_VIEC.some(function (v) { var x = tinhKy(v, ky); if (x && x.th === TH[3] && v.bc === 'uc406') { r = v; return true; } return false; });
    return r || TAT_CA_VIEC[0];
  }
  function veViec(tt) {
    var r = viecMau(tt), k = tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404', c = BCM[k], cl = BCM[r.bc], s = layST(tt, k);
    var x = tinhKy(r, s.ky) || tinhKy(r, kyMacDinh()) || { th: TH[2] }, chot = ngayChot(s.ky), i = TH.indexOf(x.th);
    var xong = r.ht && r.ht <= chot, nhomTt = r.cat === 'chua' ? 'neu' : r.cat === 'xong' ? 'ok' : 'info';
    var dau = theTT({ tt: x.th + ' (tính đến ' + d2s(chot) + ')', ma: r.ma, phu: r.lv, ic: i < 2 ? 'fa-circle-check' : i === 3 ? 'fa-triangle-exclamation' : 'fa-hourglass-half' }).replace(/the-tt t-\w+/, 'the-tt t-' + MAU_TH[i]);
    return khung({ nav: nav({ tieuDe: 'Thông tin chi tiết', lui: 'Danh sách' }),
      body: dau + nhom('Thông tin công việc', [kv('Mã hồ sơ', r.ma), kv(cl.nhan.ten, r.ten), kv(c.c1, giaC1(c, r)), kv(c.c2, giaC2(c, r)), kv('Đơn vị thực hiện', r.donVi), kv('Cán bộ phụ trách', r.canBo)]) +
        nhom('Thời hạn và tình hình', [kv(cl.nhan.bd, d2s(r.bd)), kv(cl.nhan.han, d2s(r.han)), kv(cl.nhan.ht, xong ? d2s(r.ht) : 'Chưa hoàn thành'),
          kv('Trạng thái hiện tại', tagL(r.tt, nhomTt)), kv('Tình hình thực hiện', x.th + ' (tính đến ' + d2s(chot) + ')')]) +
        (cl.chiSo.length ? nhom('Chỉ số riêng', cl.chiSo.map(function (cs) { return kv(cs.ten, so(r.so[cs.ma])); })) : '') + '<div style="height:8px"></div>',
      duoi: btn('Đóng', 't') });
  }

  /* ---------- Số liệu chi tiết một dòng ---------- */
  function dongHt(tt) {
    var k = tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404', c = BCM[k], s = layST(tt, k), rows = nhomDong(c, locViec(c, s.ky, s.loc), s.loc.theo);
    return { k: k, c: c, s: s, g: rows[tt.bpDong || 0] || rows[0] };
  }
  function veDong(tt) {
    var x = dongHt(tt), c = x.c, g = x.g, dvtl = c.dvt.toLowerCase();
    if (!g) return khung({ nav: nav({ tieuDe: 'Số liệu chi tiết', lui: 'Báo cáo' }), body: trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass') });
    var t = tong(c, g.ds);
    return khung({ nav: nav({ tieuDe: 'Số liệu chi tiết', lui: 'Báo cáo' }),
      body: theTT({ tt: 'Tỷ lệ hoàn thành ' + (t.tong ? tyLe(t.ht, t.tong) + '%' : '-'), ma: (g.stt ? g.stt + '. ' : '') + g.ngan, phu: g.ten + ' · ' + x.s.ky.ten, ic: 'fa-chart-pie' }) +
        nhom('Tổng hợp kết quả thực hiện (' + dvtl + ')', COT.map(function (col) { var n = t[col[0]]; return dong({ chu: col[1], so: so(n), chev: n > 0, cls: 'bp-cot2 bc-' + col[0] }); })) +
        (c.chiSo.length ? nhom('Chỉ số riêng', c.chiSo.map(function (cs) { return kv(cs.ten, so(t.cs[cs.ma])); })) : '') +
        (g.con.length ? nhom('Theo ' + thuong(c.c2), g.con.map(function (sb) { var ts = tong(c, sb.ds); return dong({ chu: (sb.stt ? sb.stt + ' ' : '') + sb.ten, phu: 'Đã hoàn thành ' + ts.ht + ' · Đang thực hiện ' + ts.dang + ' · Chưa thực hiện ' + ts.chua, so: so(ts.tong), chev: ts.tong > 0, cls: 'bp-con' }); })) : '') +
        '<div style="height:8px"></div>' });
  }

  /* ---------- Kết xuất: màn chờ ---------- */
  function veXuat(tt) {
    var x = tt.bpXuat || { tieuDe: 'Đang kết xuất tệp Excel' }, nen = veBC(tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404', tt);
    return phuLen(nen, '<div class="dim" style="background:rgba(0,0,0,.55)"></div><div class="al" style="width:292px;padding:22px 18px 18px;text-align:center">' +
      '<i class="fa-solid fa-spinner fa-spin" style="font-size:34px;color:#1E3A8A"></i><div class="al-t" style="padding:12px 0 6px">' + x.tieuDe + '</div>' +
      '<div class="pg" style="margin:8px 4px"><i style="width:62%"></i></div><div class="al-m" style="padding:4px 0">Đang tạo Phần I, ghi chú và danh sách chi tiết</div>' +
      '<div class="al-m" style="padding:4px 0 0;font-weight:600">Vui lòng chờ, không thao tác trong lúc hệ thống kết xuất.</div></div>');
  }

  /* ---------- Bảng trượt minh họa (màn tĩnh cho trang xem) ---------- */
  function veLocTinh(tt) {
    var k = tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404';
    return phuLen(veBC(k, tt), sheet({ tieuDe: 'Bộ lọc báo cáo', top: 110, noiDung: noiDungLoc(BCM[k], layST(tt, k).loc), duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f') }));
  }
  function veKyTinh(tt) {
    var k = tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404';
    return phuLen(veBC(k, tt), sheet({ tieuDe: 'Kỳ báo cáo', top: 120, noiDung: noiDungKy(layST(tt, k).ky), duoi: btn('Áp dụng', 'f') }));
  }
  var HUY_SHEET = [['.sh-l', '?', 'lui', '«Hủy bỏ»'], ['.sh-h .fa-xmark', '?', 'lui', 'Nút đóng']];

  /* ---------- Gốc tab Báo cáo ---------- */
  var BT6 = [['Thống kê số lượng vụ việc YCBT theo thời gian', 'Xu hướng thụ lý, giải quyết theo tháng, quý trong kỳ báo cáo', 'fa-chart-line', '#2563EB'],
    ['Thống kê chi tiết vụ việc YCBT theo các cấp', 'Theo loại cơ quan báo cáo', 'fa-sitemap', '#0E7490'],
    ['Thống kê chi tiết vụ việc YCBT theo phạm vi trách nhiệm bồi thường', 'Theo 06 lĩnh vực phát sinh thiệt hại', 'fa-scale-balanced', '#7C3AED'],
    ['Thống kê chi tiết vụ việc YCBT theo cơ quan giải quyết bồi thường', 'Theo từng cơ quan, đơn vị giải quyết bồi thường', 'fa-building-columns', '#059669'],
    ['Thống kê kết quả giải quyết yêu cầu bồi thường tại địa phương', 'Chỉ tiêu Mẫu số 03/BTNN theo từng tỉnh, thành phố', 'fa-map-location-dot', '#D97706'],
    ['Xem báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước', 'Kết quả chấm điểm, xếp loại của các Sở Tư pháp', 'fa-ranking-star', '#DC2626']];
  function veGoc(tt) {
    var seg0 = tt.bpSeg || 0, c = MH01, ky = kyMacDinh(), ds = locViec(c, ky, locMacDinh(c)), t = tong(c, ds);
    var bp = '<div class="khoi-bp"' + (seg0 ? ' style="display:none"' : '') + '>' + muc('Tổng quan năm 2026', 'fa-chart-pie') +
      oSo([['Tổng số việc', so(t.tong)], ['Đã hoàn thành', so(t.ht), '#059669'], ['Đang thực hiện, quá hạn', so(t.dangQua), '#DC2626'], ['Tỷ lệ hoàn thành', tyLe(t.ht, t.tong) + '%', '#B45309']]) +
      (t.dangQua ? canh({ ic: 'fa-triangle-exclamation', tieu: 'Có ' + t.dangQua + ' việc đang thực hiện, quá hạn', phu: 'Năm 2026, tính đến ngày ' + d2s(NAY) }) : '') +
      nhom('Báo cáo kết quả công tác', TAT_CA_BC.map(function (b) {
        var n = locViec(b, ky, locMacDinh(b)).length;
        return dong({ ic: b.ic, mau: b.mau, chu: b.ngan, phu: b.ten, so: so(n), cls: 'bp-bc' });
      })) + '</div>';
    var bt = '<div class="khoi-bt"' + (seg0 ? '' : ' style="display:none"') + '><div style="height:4px"></div>' +
      ghiNho('Số tiền tính bằng nghìn đồng.') +
      nhom('Báo cáo quản lý BTNN<span class="sua lk">Xem tất cả</span>', BT6.map(function (b) { return dong({ ic: b[2], mau: b[3], chu: b[0], phu: b[1], cls: 'bt-bc' }); })) + '</div>';
    return khung({ nav: nav({ tieuDe: 'Báo cáo', lon: 1 }), dau: seg(['Biện pháp bảo đảm', 'Bồi thường nhà nước'], seg0), body: bp + bt + '<div style="height:8px"></div>', tab: 3 });
  }

  MB.phan({
    ma: 'II.24', ten: 'Báo cáo quản lý về BPBĐ',
    uc: [['UC404', 'Xem báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian'],
      ['UC405', 'Xem báo cáo kết quả công tác theo lĩnh vực tham mưu xây dựng văn bản quy phạm pháp luật; chương trình, kế hoạch công tác; rà soát, hệ thống hóa, hợp nhất văn bản quy phạm pháp luật và pháp điển hệ thống quy phạm pháp luật'],
      ['UC406', 'Xem báo cáo kết quả công tác theo lĩnh vực kiểm tra chuyên ngành về đăng ký BPBĐ; theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'],
      ['UC407', 'Xem báo cáo kết quả công tác theo lĩnh vực hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ; thẩm định, góp ý dự thảo đề án, dự án, văn bản'],
      ['UC408', 'Xem báo cáo kết quả công tác theo lĩnh vực tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'],
      ['UC409', 'Xem báo cáo kết quả công tác theo lĩnh vực tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ'],
      ['UC410', 'Xem báo cáo kết quả công tác theo lĩnh vực phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ'],
      ['UC411', 'Xem báo cáo kết quả công tác theo lĩnh vực khác theo phân công của lãnh đạo đơn vị']],
    nguon: ['SRS Báo cáo kết quả công tác nghiệp vụ chuyên ngành Biện pháp bảo đảm (SRS_Bao_cao_ket_qua_cong_tac_BPBD.md, MH01 đến MH09)', 'Website quản trị: 02_Bien_phap_bao_dam/bao_cao_ket_qua_cong_tac_bpbd.html'],
    ghi: ['8 tính năng UC404 đến UC411 ứng với 8 báo cáo MH01 đến MH08 của SRS Báo cáo kết quả công tác BPBĐ (trên Website là UC292 đến UC299). SRS Báo cáo quản lý BPBĐ và bản bổ sung là các báo cáo thống kê hồ sơ đăng ký, không thuộc 8 tính năng này. Cần BA xác nhận căn cứ này.',
      'Màn II.24-01 là gốc tab «Báo cáo»: nút phân đoạn chọn Biện pháp bảo đảm hoặc Bồi thường nhà nước; mảng Bồi thường nhà nước mở các báo cáo của phần II.25.',
      'Dữ liệu mẫu cố định, sinh theo quy tắc trạng thái của SRS; ngày hiện tại 22/12/2026 nên kỳ năm 2026 chưa kết thúc, ngày chốt số liệu là 22/12/2026.',
      'Cần BA xác nhận: tên Trung tâm lấy đúng Danh mục Trung tâm giao dịch bảo đảm [DM_08] («Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội»), khác cách ghi trên Website («Trung tâm Đăng ký giao dịch, tài sản tại Hà Nội»).',
      'Trên mobile, Phần I trình bày bằng ô số, dòng và thẻ; Phần II là danh sách thẻ có «Xem thêm» thay thanh phân trang 10, 20, 50, 100 dòng.'],
    man: [
      { ma: 'II.24-01', ten: 'Báo cáo (gốc tab)', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411',
        ghi: ['Gốc tab «Báo cáo» (nút tab thứ 4). Nút phân đoạn: «Biện pháp bảo đảm» liệt kê 8 báo cáo: dòng chính là tên ngắn, dòng phụ là tên đầy đủ đúng tên tính năng, số bên phải là số việc của năm 2026; «Bồi thường nhà nước» liệt kê 6 báo cáo của phần II.25, «Xem tất cả» mở II.25-01.',
          'Khối «Tổng quan năm 2026» lấy số liệu của báo cáo chung 07 lĩnh vực (MH01) với tham số mặc định; ô số mở Phần II đã lọc, thẻ vàng mở danh sách việc đang thực hiện, quá hạn. Đây là phần bổ sung cho mobile để cán bộ nắm nhanh tình hình.',
          'Chạm một báo cáo: mở màn báo cáo với bộ lọc mặc định (SRS chức năng «Mở màn hình»).'],
        ve: veGoc,
        bam: [
          ['.khoi-bp .tile', null, function (el, i) { if (i === 3) { moBC('uc404'); return; } moBC('uc404'); moCot('uc404', ['tong', 'ht', 'dangQua'][i]); }, 'Ô số tổng quan', 'Phần II đã lọc hoặc báo cáo chung'],
          ['.khoi-bp .canh', '?', function () { moBC('uc404'); moCot('uc404', 'dangQua'); }, 'Thẻ việc quá hạn', 'II.24-10 việc đang thực hiện, quá hạn'],
          ['.khoi-bp .bp-bc', null, function (el, i) { moBC(TAT_CA_BC[i].k); }, 'Một báo cáo Biện pháp bảo đảm', 'II.24-02 đến II.24-09'],
          ['.khoi-bt .bt-bc', null, function (el, i) { MB.tt.btSt = {}; MB.tt.btGop = 0; MB.tt.btChuoi = 0; MB.tt.xlSeg = 0; delete MB.tt.btXL; MB.tt.btBc = ['uc511', 'uc512', 'uc513', 'uc514', 'uc515', 'uc516'][i]; MB.di('II.25-0' + (i + 2)); }, 'Một báo cáo Bồi thường nhà nước', 'II.25-02 đến II.25-07'],
          ['.khoi-bt .lk', null, 'II.25-01', '«Xem tất cả»']
        ],
        sau: function (scr) {
          var sg = scr.querySelector('.dau .seg');
          if (sg) sg.addEventListener('mb-doi', function (e) { MB.tt.bpSeg = e.detail; scr.querySelector('.khoi-bp').style.display = e.detail ? 'none' : ''; scr.querySelector('.khoi-bt').style.display = e.detail ? '' : 'none'; });
        } },
      manBC(MH01)
    ].concat(BC.map(manBC)).concat([
      { ma: 'II.24-10', ten: 'Danh sách chi tiết (Phần II)', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-02',
        ghi: ['Căn cứ: SRS MH01 khối Phần II - Danh sách chi tiết, Quy tắc chung số 7 (dùng chung cho 8 báo cáo).',
          'Mở từ ô số, dòng tình hình hoặc dòng con: hiện dải «Đang xem chi tiết: <tên dòng> - <tên cột> (<số> <đơn vị đếm>)» và «Xem tất cả» để bỏ lọc chi tiết.',
          'Mỗi thẻ là một việc: Mã hồ sơ, tên công việc, nhóm hoặc loại, cán bộ phụ trách, đơn vị thực hiện, ngày bắt đầu, hạn hoàn thành; nhãn màu theo Tình hình thực hiện (xanh lá đúng hạn, cam hoàn thành quá hạn, xanh dương trong hạn, đỏ quá hạn, xám chưa thực hiện). MH06 dùng nhãn Ngày tiếp nhận, Hạn giải quyết; tố cáo có bảo vệ người tố cáo ghi «Người tố cáo (đã bảo mật)».',
          'Nút sắp xếp: theo Mã hồ sơ, ngày bắt đầu, hạn hoàn thành, tăng hoặc giảm dần; mặc định ngày bắt đầu tăng dần. Ô tìm lọc ngay các thẻ đang hiện.',
          'Không có dữ liệu: [MSG-INF-SYS-001]. Mỗi lần hiện 10 thẻ, «Xem thêm» thêm 10 thẻ (thay thanh phân trang của Website).'],
        ve: bieuDo,
        bam: [
          ['.nv-r .ni', null, function () { var c = dsChiTiet(MB.tt).c; MB.hanhDong('Sắp xếp danh sách', SAP.map(function (s, i) { return [nhanSap(c, i), 'fa-arrow-down-wide-short', function () { MB.tt.bpSap = i; MB.ve(); }]; })); }, 'Nút sắp xếp', 'bảng chọn cách sắp xếp'],
          ['.bp-tat-ca', '?', function () { MB.tt.bpCt = {}; MB.tt.bpSoDong = 10; MB.ve(); }, '«Xem tất cả»', 'bỏ lọc chi tiết'],
          ['.card.vien', '?', function (el) { MB.tt.bpCv = el.dataset.ma; MB.di('II.24-11'); }, 'Thẻ một việc', 'II.24-11 Thông tin chi tiết công việc'],
          ['.btn', '?Xem thêm', function () { MB.tt.bpSoDong = (MB.tt.bpSoDong || 10) + 10; MB.ve(); }, '«Xem thêm»', 'thêm 10 thẻ']
        ] },
      { ma: 'II.24-11', ten: 'Thông tin chi tiết công việc', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-10',
        ghi: ['Căn cứ: SRS MH09 Popup Thông tin chi tiết công việc; trên mobile là màn riêng, chỉ xem.',
          'Thẻ đầu màn ghi Tình hình thực hiện theo mẫu «<nhóm tình hình> (tính đến <ngày chốt số liệu>)», màu theo nhóm tình hình.',
          'Nhãn chiều thứ nhất, chiều thứ hai theo báo cáo đang xem; Ngày hoàn thành ghi «Chưa hoàn thành» khi việc chưa hoàn thành tại ngày chốt số liệu. Chỉ số riêng lấy theo báo cáo lĩnh vực của việc.',
          '«Đóng»: quay lại danh sách, giữ nguyên bộ lọc đang xem.'],
        ve: veViec, bam: [['.btn', 'Đóng', 'lui', '«Đóng»']] },
      { ma: 'II.24-12', ten: 'Số liệu chi tiết một dòng', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-02',
        ghi: ['Mở từ thẻ một dòng của Phần I. Thẻ dòng lớn và dòng con không đánh số thứ tự (Website đánh I, II và 1.1, 1.2). Thay cho một hàng của bảng Phần I trên Website: đủ 10 cột số liệu (3) đến (12), chỉ số riêng và tỷ lệ hoàn thành.',
          'Mỗi dòng số liệu lớn hơn 0 mở Phần II đã lọc theo dòng và cột (Quy tắc chung số 7). Khối dòng con chỉ có khi dòng lớn có từ 02 nhóm con trở lên.'],
        ve: veDong,
        bam: [
          ['.bp-cot2', null, function (el) { var x = dongHt(MB.tt), cot = (el.className.match(/bc-(\w+)/) || [])[1], t = tong(x.c, x.g.ds); if (!t[cot]) return; moDs(x.k, { dong: x.g.khoa, cot: cot, nhanDong: x.g.ten, nhanCot: nhanCot(cot) }); }, 'Dòng số liệu', 'II.24-10 Danh sách chi tiết đã lọc'],
          ['.bp-con', '?', function (el, i) { var x = dongHt(MB.tt), sb = x.g.con[i]; if (!sb.ds.length) return; moDs(x.k, { dong: sb.khoa, cot: 'tong', nhanDong: sb.ten, nhanCot: 'Tổng số' }); }, 'Dòng con', 'II.24-10 Danh sách chi tiết đã lọc']
        ] },
      { ma: 'II.24-13', ten: 'Bộ lọc báo cáo', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-02',
        ghi: ['Màn minh họa bảng trượt mở từ nút lọc của màn báo cáo. Căn cứ: SRS MH01 khối I Bộ lọc tìm kiếm và khối I.1 Tham số mở rộng.',
          'Trường: Thống kê theo (bắt buộc, mặc định chiều thứ nhất), chiều thứ nhất, Đơn vị thực hiện; «Tham số mở rộng» (mặc định ẩn, giữ giá trị khi ẩn): chiều thứ hai, Cán bộ phụ trách (theo thứ tự chữ cái), Tình hình thực hiện, Từ khóa.',
          'Đơn vị thực hiện: Tất cả, Văn phòng Cục và các Trung tâm theo [DM_08]; MH06 chỉ có các Trung tâm. Cán bộ thuộc Trung tâm thì trường này đặt sẵn Trung tâm của người dùng và khóa (Quy tắc chung số 1); bản dựng thử minh họa tài khoản thuộc Cục.',
          '«Tìm kiếm»: tính lại Phần I, Phần II; không có dữ liệu thì báo [MSG-INF-SYS-001] dạng Toast. «Xóa bộ lọc»: đưa mọi trường, cả kỳ báo cáo, về giá trị mặc định.'],
        ve: veLocTinh,
        bam: HUY_SHEET.concat(bamLoc(bcHt, function () { return MB.$('.sheet'); }, function () { MB.lui(); })) },
      { ma: 'II.24-14', ten: 'Chọn kỳ báo cáo', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-02',
        ghi: ['Màn minh họa bảng trượt mở từ thẻ kỳ của màn báo cáo. Căn cứ: SRS Quy tắc chung số 3, chức năng «Chọn kỳ báo cáo».',
          'Kỳ báo cáo (bắt buộc, mặc định Năm): Tháng, Quý, 6 tháng, 9 tháng, Năm, Tùy chọn khoảng thời gian. Trường thứ ba đổi nhãn theo kỳ (Tháng, Quý, Kỳ 6 tháng); với 9 tháng, Năm, Tùy chọn thì nhãn «Tháng, quý», để trống và khóa.',
          'Từ ngày, Đến ngày tự điền và khóa; chỉ mở khi chọn Tùy chọn khoảng thời gian (khi đó Năm khóa). Bỏ trống: [MSG-ERR-VAL-001] dưới ô. Từ ngày sau Đến ngày: [MSG-ERR-VAL-007] dưới ô Từ ngày. Ô ngày chọn bằng lịch nên không phát sinh sai định dạng (TH2).',
          'Năm gồm các năm từ năm hiện tại về năm có việc sớm nhất trên Hệ thống (dữ liệu mẫu: 2026, 2025).'],
        ve: veKyTinh,
        bam: HUY_SHEET.concat([['.btn', 'Áp dụng', function () { var tt = MB.tt, k = tt.bpBc && BCM[tt.bpBc] ? tt.bpBc : 'uc404'; if (apKy(MB.$('.sheet'), k)) { MB.lui(); baoRong(k); } }, '«Áp dụng»', 'quay lại báo cáo với kỳ mới']]),
        sau: function (scr) { var sh = scr.querySelector('.sheet'); if (sh) sh.addEventListener('mb-doi', function () { capNhatKy(sh); }); } },
      { ma: 'II.24-15', ten: 'Kỳ báo cáo không có dữ liệu', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-01',
        ghi: ['Minh họa TH4 của chức năng «Tìm kiếm» trên báo cáo chung 07 lĩnh vực, kỳ Tùy chọn từ 01/01/2024 đến 31/12/2024 (chưa có việc nào).',
          'Phần I vẫn hiện dòng tổng và các dòng lớn của chiều thứ nhất với số liệu bằng 0 (Quy tắc chung số 9); Phần II hiện «Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.» [MSG-INF-SYS-001], kèm Toast.',
          'Kết xuất Excel, Xuất PDF, In báo cáo, Chia sẻ: báo «Không có dữ liệu để kết xuất.» [MSG-WRN-SYS-002], không tạo tệp.'],
        ve: function (tt) { tt.bpSt = tt.bpSt || {}; if (!tt.bpRongDat) { tt.bpRongDat = 1; tt.bpSt.uc404 = { ky: KY_RONG, loc: locMacDinh(MH01) }; } return veBC('uc404', tt); },
        bam: bamBC('uc404'), sau: function (scr, tt) { tt.bpBc = 'uc404'; } },
      { ma: 'II.24-16', ten: 'Đang kết xuất tệp', uc: 'UC404, UC405, UC406, UC407, UC408, UC409, UC410, UC411', cha: 'II.24-02',
        ghi: ['Căn cứ: SRS Quy tắc chung số 10. Màn chờ phủ toàn màn: vòng tròn quay, tiêu đề «Đang kết xuất tệp Excel» hoặc «Đang xuất PDF», thanh tiến độ, bước đang làm và câu «Vui lòng chờ, không thao tác trong lúc hệ thống kết xuất.».',
          'Xong: quay lại báo cáo, báo «Kết xuất tệp thành công.» [MSG-SUC-SYS-005] và mở bảng chia sẻ của máy (Lưu về máy, In, Gửi qua ứng dụng khác) thay cho tải tệp của trình duyệt.',
          'Tệp gồm phần đầu biểu, tiêu đề, dòng kỳ, dòng phạm vi, Phần I, ghi chú, toàn bộ Phần II (không phân trang, không theo lọc chi tiết) và khối ký; Excel phông Times New Roman cỡ 12; PDF khổ A4 nằm ngang, lề 12 mm.'],
        ve: veXuat,
        sau: function (scr, tt) { tt.bpBc = tt.bpBc || 'uc404'; MB.sau(function () { var x = MB.tt.bpXuat; MB.lui(); MB.bao('Kết xuất tệp thành công.'); if (x && x.tep) MB.chiaSe(x.tep); }, 1600); } }
    ])
  });
})();
