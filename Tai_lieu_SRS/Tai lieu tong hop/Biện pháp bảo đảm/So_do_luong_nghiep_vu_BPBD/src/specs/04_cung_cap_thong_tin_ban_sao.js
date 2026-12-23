// 04_Cung_cap_thong_tin_ban_sao.md - QT4.1 (buoc 1 - 6), QT4.2 (buoc 7 - 10), QT4.3 (buoc 11 - 16); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '04_1_yeu_cau_truc_tuyen', title: 'QT4.1. Yêu cầu cung cấp thông tin, bản sao trực tuyến - gửi, xử lý, trình ký',
  lanes: [{ name: 'Khách hàng' }, { name: 'Cán bộ xử lý', cols: 3 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Gửi yêu cầu: cung cấp thông tin (01 tiêu chí); bản sao (Số đăng ký, Loại, Số lượng); bản sao kèm thông báo' },
    { id: 'dP', lane: 2, row: 1, type: 'decision', text: 'Phải nộp phí?' },
    { id: 'oP', lane: 2, row: 2, type: 'offpage', text: 'QT8.1. Thanh toán, đối soát', status: 'Chờ thanh toán' },
    { id: 'a2', lane: 2, row: 3, type: 'offpage', text: 'Từ QT8.1: thanh toán thành công' },
    { id: 'sC', lane: 2, row: 4, type: 'step', text: 'Hồ sơ tại Tab Hồ sơ chờ duyệt', status: 'Chờ duyệt', hl: true },
    { id: 'n2', lane: 1, col: 1, row: 5, type: 'step', num: 2, text: 'Xử lý hồ sơ (MH02): tự tra cứu theo tiêu chí / tra cứu hồ sơ gốc' },
    { id: 'dX', lane: 1, col: 1, row: 6, type: 'decision', text: 'Duyệt trước khi trình?' },
    { id: 'n3', lane: 1, col: 2, row: 7, type: 'step', num: 3, text: 'Duyệt chờ ký (MH02)', status: 'Duyệt chờ ký' },
    { id: 'dZ', lane: 1, col: 1, row: 8, type: 'decision', text: 'Trình ký hay Từ chối?' },
    { id: 'dY', lane: 1, col: 2, row: 8, type: 'decision', text: 'Thao tác tại Duyệt chờ ký?' },
    { id: 'n6', lane: 1, col: 0, row: 9, type: 'step', num: 6, text: 'Từ chối: Lý do, Xác nhận từ chối', status: 'Bị từ chối' },
    { id: 'n4', lane: 1, col: 1, row: 9, type: 'step', num: 4, text: 'Trình ký, chọn Lãnh đạo ký; sinh, khóa file theo loại hồ sơ', status: 'Chờ ký', w: 200 },
    { id: 'n5', lane: 1, col: 2, row: 9, type: 'step', num: 5, text: 'Hủy duyệt', status: 'Chờ duyệt' },
    { id: 'o6', lane: 1, col: 0, row: 10, type: 'offpage', text: 'QT8.2. Hoàn tiền' },
    { id: 'o4', lane: 1, col: 1, row: 10, type: 'offpage', text: 'QT4.3. Ký số / Ký duyệt' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'dP' },
    { from: 'dP', to: 'oP', label: 'Có', fs: 'B' },
    { from: 'dP', to: 'sC', label: 'Không', fs: 'L', ts: 'L' },
    { from: 'a2', to: 'sC' },
    { from: 'sC', to: 'n2', fs: 'B', ts: 'R' },
    { from: 'n2', to: 'dX' },
    { from: 'dX', to: 'n3', label: 'Có', fs: 'R', ts: 'T' },
    { from: 'dX', to: 'dZ', label: 'Không', fs: 'B' },
    { from: 'n3', to: 'dY' },
    { from: 'dY', to: 'dZ', label: 'Trình ký / Từ chối', fs: 'L', ts: 'R' },
    { from: 'dY', to: 'n5', label: 'Hủy duyệt', fs: 'B' },
    { from: 'n5', to: 'sC', dashed: true, fs: 'R', ts: 'B' },
    { from: 'dZ', to: 'n4', label: 'Trình ký', fs: 'B' },
    { from: 'dZ', to: 'n6', label: 'Từ chối', fs: 'L', ts: 'T' },
    { from: 'n4', to: 'o4' },
    { from: 'n6', to: 'o6' }
  ]
});
SPECS.push({
  id: '04_2_nhap_lieu_ho_so_giay', title: 'QT4.2. Yêu cầu cung cấp thông tin, bản sao - nhập liệu hồ sơ giấy',
  lanes: [{ name: 'Cán bộ xử lý', cols: 3 }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 1, row: 1, type: 'offpage', text: 'Từ QT2.1: hồ sơ giấy Chờ giải quyết' },
    { id: 'n7', lane: 0, col: 1, row: 1, type: 'step', num: 7, text: 'Tạo hồ sơ (MH03): thông tin: Người yêu cầu, tiêu chí; bản sao: Số đăng ký; Tra cứu', w: 190 },
    { id: 'dG', lane: 0, col: 1, row: 2, type: 'decision', text: 'Thao tác tiếp?' },
    { id: 'n8', lane: 0, col: 0, row: 3, type: 'step', num: 8, text: 'Từ chối (chỉ bản sao): Lý do, Xác nhận', status: 'Bị từ chối' },
    { id: 'n10', lane: 0, col: 1, row: 3, type: 'step', num: 10, text: 'Trình ký, chọn Lãnh đạo ký (bản sao: MH03a / MH03b)', status: 'Chờ ký' },
    { id: 'n9', lane: 0, col: 2, row: 3, type: 'step', num: 9, text: 'Duyệt chờ ký', status: 'Duyệt chờ ký' },
    { id: 'o8', lane: 0, col: 0, row: 4, type: 'offpage', text: 'QT2.2. Hoàn phí' },
    { id: 'o10', lane: 0, col: 1, row: 4, type: 'offpage', text: 'QT4.3. Ký số / Ký duyệt' },
    { id: 'o9', lane: 0, col: 2, row: 4, type: 'offpage', text: 'QT4.1 bước 4 - 6: thao tác tại Tab Hồ sơ duyệt chờ ký' },
    { id: 'nt', lane: 1, row: 3, type: 'note', text: 'Không qua Chờ duyệt, Chờ thanh toán; phí đã thu tại quầy' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'n7' },
    { from: 'n7', to: 'dG' },
    { from: 'dG', to: 'n8', label: 'Từ chối', fs: 'L', ts: 'T' },
    { from: 'dG', to: 'n10', label: 'Trình ký', fs: 'B' },
    { from: 'dG', to: 'n9', label: 'Duyệt chờ ký', fs: 'R', ts: 'T' },
    { from: 'n8', to: 'o8' },
    { from: 'n10', to: 'o10' },
    { from: 'n9', to: 'o9' }
  ]
});
SPECS.push({
  id: '04_3_ky_tra_ket_qua', title: 'QT4.3. Yêu cầu cung cấp thông tin, bản sao - ký số, ký duyệt, từ chối, trả lại, trả kết quả',
  lanes: [{ name: 'Cán bộ xử lý' }, { name: 'Lãnh đạo ký đã chọn', cols: 3 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 1, col: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 1, col: 1, row: 1, type: 'offpage', text: 'Từ QT4.1, QT4.2: hồ sơ Chờ ký' },
    { id: 'dA', lane: 1, col: 1, row: 2, type: 'decision', text: 'Lãnh đạo xử lý?' },
    { id: 'n14', lane: 1, col: 0, row: 2, type: 'step', num: 14, text: 'Trả lại (MH05, chỉ hồ sơ giấy): Lý do trả lại', status: 'Bị trả lại' },
    { id: 'n13', lane: 1, col: 2, row: 2, type: 'step', num: 13, text: 'Từ chối (MH04, chỉ hồ sơ giấy): Lý do, Xác nhận', status: 'Bị từ chối' },
    { id: 'n15', lane: 0, row: 2, type: 'step', num: 15, text: 'Cập nhật (Tab Hồ sơ Bị trả lại): sửa, Tra cứu lại, Trình ký', status: 'Chờ ký' },
    { id: 'o15', lane: 0, row: 3, type: 'offpage', text: 'Về đầu QT4.3: hồ sơ Chờ ký, Lãnh đạo xử lý' },
    { id: 'sK', lane: 2, row: 2, type: 'step', text: 'Tạo khoản phải hoàn, thông báo kế toán', hl: true },
    { id: 'oH', lane: 2, row: 3, type: 'offpage', text: 'QT2.2. Hoàn phí' },
    { id: 'dT', lane: 1, col: 1, row: 3, type: 'decision', text: 'Loại hồ sơ?' },
    { id: 'n12', lane: 1, col: 0, row: 4, type: 'step', num: 12, text: 'Ký duyệt bản sao giấy (không ký số), xác nhận', status: 'Đã duyệt - chờ trả kết quả' },
    { id: 'n11', lane: 1, col: 1, row: 4, type: 'step', num: 11, text: 'Ký số (MH03): Kiểm tra chứng thư số, Ký số (01 / nhiều hồ sơ)' },
    { id: 'n16', lane: 0, row: 4, type: 'step', num: 16, text: 'Xác nhận trả kết quả bản sao giấy (MH05)', status: 'Hoàn thành' },
    { id: 'dK', lane: 1, col: 1, row: 5, type: 'decision', text: 'Ký thành công?' },
    { id: 'sH', lane: 2, row: 6, type: 'step', text: 'Đồng bộ trạng thái, file đã ký sang Website Khách hàng', status: 'Hoàn thành', hl: true },
    { id: 'E', lane: 2, row: 7, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'dA' },
    { from: 'dA', to: 'n14', label: 'Trả lại', fs: 'L' },
    { from: 'dA', to: 'n13', label: 'Từ chối', fs: 'R' },
    { from: 'dA', to: 'dT', label: 'Đồng ý', fs: 'B' },
    { from: 'n14', to: 'n15' },
    { from: 'n15', to: 'o15' },
    { from: 'n13', to: 'sK' },
    { from: 'sK', to: 'oH' },
    { from: 'dT', to: 'n11', label: 'Thông tin / bản sao điện tử', fs: 'B' },
    { from: 'dT', to: 'n12', label: 'Bản sao giấy', fs: 'L', ts: 'T' },
    { from: 'n12', to: 'n16' },
    { from: 'n16', to: 'E', fs: 'B', ts: 'L' },
    { from: 'n11', to: 'dK' },
    { from: 'dK', to: 'n11', label: 'Không: ký lại', dashed: true, fs: 'R', ts: 'R' },
    { from: 'dK', to: 'sH', label: 'Có', fs: 'B', ts: 'L' },
    { from: 'sH', to: 'E' }
  ]
});
