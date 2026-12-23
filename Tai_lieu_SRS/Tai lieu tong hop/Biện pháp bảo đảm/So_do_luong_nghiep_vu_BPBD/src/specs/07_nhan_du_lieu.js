// 07_Nhan_du_lieu_co_quan_khac.md - QT7.1 (buoc 1 - 4), QT7.2 (buoc 5 - 6); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '07_1_nhan_du_lieu', title: 'QT7.1. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - nhận từ Excel, thêm mới',
  lanes: [{ name: 'Người dùng nhận dữ liệu', cols: 2 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'dC', lane: 0, col: 0, row: 1, type: 'decision', text: 'Cách nhận?' },
    { id: 'n1', lane: 0, col: 0, row: 2, type: 'step', num: 1, text: 'Nhận từ Excel (MH02): Tải file mẫu, chọn tệp, tệp nén, công văn, Kiểm tra dữ liệu' },
    { id: 'n2', lane: 0, col: 1, row: 2, type: 'step', num: 2, text: 'Thêm mới (MH04): nhập, Lưu; cảnh báo chưa có hồ sơ gốc / trùng tài sản: Đồng ý' },
    { id: 's1', lane: 1, col: 0, row: 3, type: 'step', text: 'Kiểm tra từng hồ sơ; số liệu hợp lệ, lỗi; File kết quả khi có lỗi', hl: true },
    { id: 'd2', lane: 1, col: 0, row: 4, type: 'decision', text: 'Có hồ sơ hợp lệ?' },
    { id: 'n3', lane: 0, col: 1, row: 4, type: 'step', num: 3, text: 'Quay lại chọn tệp khác hoặc Hủy' },
    { id: 'n4', lane: 0, col: 0, row: 5, type: 'step', num: 4, text: 'Ghi nhận [N] hồ sơ, Đồng ý' },
    { id: 'sG', lane: 1, col: 0, row: 6, type: 'step', text: 'Ghi bản ghi; Mã lô LO-yyyy-xxxx (Nhận từ Excel); lịch sử', status: 'Hiệu lực', hl: true },
    { id: 'sT', lane: 1, col: 0, row: 7, type: 'step', text: 'Liên kết theo Số Giấy chứng nhận; tính lại tình trạng hồ sơ, tài sản', hl: true },
    { id: 'E', lane: 1, col: 1, row: 7, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'dC' },
    { from: 'dC', to: 'n1', label: 'Nhận từ Excel', fs: 'B' },
    { from: 'dC', to: 'n2', label: 'Thêm mới', fs: 'R', ts: 'T' },
    { from: 'n1', to: 's1', fs: 'B', ts: 'L' },
    { from: 's1', to: 'd2' },
    { from: 'd2', to: 'n3', label: 'Không', fs: 'L' },
    { from: 'n3', to: 'n1', dashed: true, fs: 'T', ts: 'R' },
    { from: 'd2', to: 'n4', label: 'Có', fs: 'B', ts: 'R' },
    { from: 'n4', to: 'sG', fs: 'B', ts: 'L' },
    { from: 'n2', to: 'sG', fs: 'R', ts: 'R' },
    { from: 'sG', to: 'sT' },
    { from: 'sT', to: 'E' }
  ]
});
SPECS.push({
  id: '07_2_sua_huy_ban_ghi', title: 'QT7.2. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - sửa, hủy bản ghi',
  lanes: [{ name: 'Người dùng nhận dữ liệu', cols: 2 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'dE', lane: 0, col: 0, row: 1, type: 'decision', text: 'Thao tác với bản ghi Hiệu lực?' },
    { id: 'n5', lane: 0, col: 0, row: 2, type: 'step', num: 5, text: 'Sửa (MH04): Lý do sửa, Lưu', status: 'Hiệu lực' },
    { id: 'n6', lane: 0, col: 1, row: 2, type: 'step', num: 6, text: 'Hủy bản ghi / Hủy bản ghi đã chọn (MH05): Lý do hủy' },
    { id: 'dV', lane: 1, col: 1, row: 2, type: 'decision', text: 'Đăng ký lần đầu còn bản ghi Hiệu lực khác?' },
    { id: 'sX', lane: 1, col: 1, row: 3, type: 'step', text: 'Báo lỗi, không hủy', hl: true },
    { id: 'sH', lane: 1, col: 0, row: 3, type: 'step', text: 'Lưu Lý do hủy', status: 'Đã hủy', hl: true },
    { id: 's5', lane: 1, col: 0, row: 4, type: 'step', text: 'Ghi lịch sử Sửa bản ghi hoặc Hủy bản ghi; tính lại tình trạng hồ sơ, tài sản', hl: true },
    { id: 'E', lane: 1, col: 1, row: 4, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'dE' },
    { from: 'dE', to: 'n5', label: 'Sửa', fs: 'B' },
    { from: 'dE', to: 'n6', label: 'Hủy', fs: 'R', ts: 'T' },
    { from: 'n6', to: 'dV' },
    { from: 'dV', to: 'sX', label: 'Có', fs: 'B' },
    { from: 'dV', to: 'sH', label: 'Không', fs: 'L', ts: 'T' },
    { from: 'n5', to: 's5', fs: 'B', ts: 'L' },
    { from: 'sH', to: 's5' },
    { from: 's5', to: 'E' },
    { from: 'sX', to: 'E' }
  ]
});
