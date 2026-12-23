// 06_Ma_so_su_dung_CSDL.md - QT6.1 (buoc 1 - 4), QT6.2 (so do trang thai); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '06_1_lap_cap_ma', title: 'QT6.1. Mã số sử dụng CSDL - Cán bộ lập yêu cầu, cấp mã',
  lanes: [{ name: 'Cán bộ nghiệp vụ', cols: 2 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, col: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, col: 1, row: 1, type: 'step', num: 1, text: 'Tạo mới yêu cầu (MH02): đối tượng, loại mã, phương thức' },
    { id: 'dS', lane: 0, col: 1, row: 2, type: 'decision', text: 'Lưu nháp hay Cấp mã?' },
    { id: 'n2', lane: 0, col: 0, row: 2, type: 'step', num: 2, text: 'Lưu nháp', status: 'Lưu nháp' },
    { id: 'dD', lane: 0, col: 0, row: 3, type: 'decision', text: 'Thao tác với yêu cầu nháp?' },
    { id: 'n4', lane: 0, col: 0, row: 4, type: 'step', num: 4, text: 'Xóa (MH07), xác nhận' },
    { id: 'E1', lane: 0, col: 0, row: 5, type: 'end', text: 'Kết thúc' },
    { id: 'n3', lane: 0, col: 1, row: 4, type: 'step', num: 3, text: 'Cấp mã (MH02)' },
    { id: 'sA', lane: 1, row: 4, type: 'step', text: 'Ngày cấp, Ngày hết hạn; ghi nhận đóng phí; email', status: 'Hoạt động', hl: true },
    { id: 'o2', lane: 1, row: 5, type: 'offpage', text: 'QT6.2. Vòng đời mã số' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'dS' },
    { from: 'dS', to: 'n2', label: 'Lưu nháp', fs: 'L' },
    { from: 'dS', to: 'n3', label: 'Cấp mã', fs: 'B' },
    { from: 'n2', to: 'dD' },
    { from: 'dD', to: 'n4', label: 'Xóa', fs: 'B' },
    { from: 'dD', to: 'n3', label: 'Sửa, Cấp mã', fs: 'R', ts: 'T' },
    { from: 'n4', to: 'E1' },
    { from: 'n3', to: 'sA' },
    { from: 'sA', to: 'o2' }
  ]
});
SPECS.push({
  id: '06_2_trang_thai_ma_so', title: 'QT6.2. Sơ đồ trạng thái yêu cầu và mã số sử dụng CSDL', stateDiagram: true,
  lanes: [{ name: 'Yêu cầu cấp mã', cols: 2 }, { name: 'Mã số', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'LN', lane: 0, col: 0, row: 1, type: 'step', text: 'Lưu nháp' },
    { id: 'CTT', lane: 0, col: 1, row: 1, type: 'step', text: 'Chờ thanh toán' },
    { id: 'BTC', lane: 0, col: 1, row: 3, type: 'step', text: 'Bị từ chối', hl: true },
    { id: 'HD', lane: 1, col: 0, row: 2, type: 'step', text: 'Hoạt động' },
    { id: 'KH', lane: 1, col: 1, row: 2, type: 'step', text: 'Khóa' },
    { id: 'HH', lane: 1, col: 0, row: 4, type: 'step', text: 'Hết hạn (mã thường xuyên)' },
    { id: 'DSD', lane: 1, col: 1, row: 4, type: 'step', text: 'Đã sử dụng (mã một lần)', hl: true },
    { id: 'nt', lane: 0, col: 0, row: 4, type: 'note', text: 'Ngưng sử dụng: SRS chưa đặc tả thao tác chuyển; trạng thái chỉ xem' }
  ],
  edges: [
    { from: 'S', to: 'LN', label: 'Cán bộ Lưu nháp' },
    { from: 'S', to: 'CTT', label: 'Khách hàng yêu cầu cấp mã' },
    { from: 'LN', to: 'HD', label: 'Cấp mã', fs: 'B', ts: 'L' },
    { from: 'CTT', to: 'HD', label: 'Thanh toán thành công / Kích hoạt', fs: 'B', ts: 'T' },
    { from: 'CTT', to: 'BTC', label: 'Từ chối', fs: 'R', ts: 'R' },
    { from: 'BTC', to: 'LN', label: 'Tạo bản sao (yêu cầu mới)', dashed: true, fs: 'L', ts: 'B' },
    { from: 'HD', to: 'KH', label: 'Khóa', fs: 'R', ts: 'L' },
    { from: 'KH', to: 'HD', label: 'Mở khóa', fs: 'T', ts: 'T' },
    { from: 'HD', to: 'HH', label: 'Qua ngày hết hạn' },
    { from: 'HH', to: 'HD', label: 'Gia hạn', fs: 'L', ts: 'L' },
    { from: 'HD', to: 'DSD', label: 'Tra cứu thành công', fs: 'B', ts: 'T' }
  ]
});
