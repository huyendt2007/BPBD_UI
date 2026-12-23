// 01_Nop_ho_so_truc_tuyen.md - QT1.1 (buoc 1 - 4); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '01_1_lap_gui_phieu_dang_ky', title: 'QT1.1. Lập, gửi Phiếu đăng ký trên Website Khách hàng',
  lanes: [{ name: 'Khách hàng', cols: 3 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'dA', lane: 0, col: 0, row: 1, type: 'decision', text: 'Lưu nháp trước khi gửi?' },
    { id: 'n1', lane: 0, col: 1, row: 1, type: 'step', num: 1, text: 'Lưu nháp tại màn Nhập liệu', status: 'Lưu nháp' },
    { id: 'dB', lane: 0, col: 1, row: 2, type: 'decision', text: 'Thao tác với hồ sơ nháp?' },
    { id: 'n2', lane: 0, col: 2, row: 2, type: 'step', num: 2, text: 'Cập nhật hồ sơ nháp, Lưu nháp', status: 'Lưu nháp' },
    { id: 'n3', lane: 0, col: 1, row: 3, type: 'step', num: 3, text: 'Xóa hồ sơ nháp, xác nhận' },
    { id: 'E1', lane: 0, col: 2, row: 3, type: 'end', text: 'Kết thúc' },
    { id: 'n4', lane: 0, col: 0, row: 4, type: 'step', num: 4, text: 'Gửi hồ sơ tại màn Xem trước', w: 170 },
    { id: 'dC', lane: 1, col: 0, row: 4, type: 'decision', text: 'Phải nộp phí?' },
    { id: 'sD', lane: 1, col: 0, row: 5, type: 'step', text: 'Lưu hồ sơ, Nguồn tiếp nhận Trực tuyến', status: 'Chờ duyệt', hl: true },
    { id: 'sT', lane: 1, col: 1, row: 5, type: 'step', text: 'Lưu hồ sơ; Đăng ký thay đổi, Xóa đăng ký: sinh Số đăng ký', status: 'Chờ thanh toán', hl: true },
    { id: 'oX', lane: 1, col: 0, row: 6, type: 'offpage', text: 'QT3.1. Kiểm tra, duyệt, trình ký Phiếu đăng ký' },
    { id: 'oP', lane: 1, col: 1, row: 6, type: 'offpage', text: 'QT8.1. Thanh toán, đối soát' },
    { id: 'nt', lane: 0, col: 1, row: 5, type: 'note', text: 'Nút gửi: TIẾP TỤC (Đăng ký lần đầu), LƯU ĐĂNG KÝ (Đăng ký thay đổi), GỬI ĐĂNG KÝ (Xóa đăng ký), Tiếp tục (thông báo xử lý tài sản)', w: 200 }
  ],
  edges: [
    { from: 'S', to: 'dA' },
    { from: 'dA', to: 'n1', label: 'Có' },
    { from: 'dA', to: 'n4', label: 'Không', fs: 'B', ts: 'T' },
    { from: 'n1', to: 'dB' },
    { from: 'dB', to: 'n2', label: 'Cập nhật', fs: 'R' },
    { from: 'n2', to: 'n1', dashed: true, fs: 'T', ts: 'R' },
    { from: 'dB', to: 'n3', label: 'Xóa', fs: 'B' },
    { from: 'n3', to: 'E1' },
    { from: 'dB', to: 'n4', label: 'Gửi', fs: 'L' },
    { from: 'n4', to: 'dC' },
    { from: 'dC', to: 'sD', label: 'Không', fs: 'B' },
    { from: 'dC', to: 'sT', label: 'Có', fs: 'R', ts: 'T' },
    { from: 'sD', to: 'oX' },
    { from: 'sT', to: 'oP' }
  ]
});
