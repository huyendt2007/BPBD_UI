// 09_Loc_phieu_trung_lap.md - QT9.1 (buoc 1 - 3); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '09_1_loc_phieu_trung_lap', title: 'QT9.1. Lọc phiếu trùng lặp - rà soát nhóm phiếu',
  lanes: [{ name: 'Hệ thống' }, { name: 'Cán bộ xử lý / Lãnh đạo ký đã chọn', cols: 2 }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 's1', lane: 0, row: 1, type: 'step', text: 'Phiếu sang Chờ duyệt: đối chiếu tài sản, tạo hoặc bổ sung nhóm', status: 'Chưa rà soát', hl: true, w: 200 },
    { id: 'n1', lane: 1, col: 0, row: 2, type: 'step', num: 1, text: 'Xem nhóm trùng lặp (MH01, MH02), Xem so sánh' },
    { id: 'dX', lane: 1, col: 0, row: 3, type: 'decision', text: 'Kết quả rà soát?' },
    { id: 'n2', lane: 1, col: 0, row: 4, type: 'step', num: 2, text: 'Đánh dấu đã rà soát (MH03): Kết quả rà soát, Ghi chú rà soát', status: 'Đã rà soát' },
    { id: 'n3', lane: 1, col: 1, row: 3, type: 'step', num: 3, text: 'Lập đề nghị Hủy đăng ký (phiếu Hoàn thành)' },
    { id: 'o3', lane: 2, row: 3, type: 'offpage', text: 'QT5.1. Lập, duyệt đề nghị' },
    { id: 's2', lane: 0, row: 4, type: 'step', text: 'Không hiển thị nhãn Có hồ sơ trùng, không cảnh báo khi Duyệt / Trình ký', hl: true },
    { id: 'E', lane: 0, row: 5, type: 'end', text: 'Kết thúc' },
    { id: 'nt', lane: 1, col: 1, row: 5, type: 'note', text: 'Nhóm có phiếu mới: tự về Chưa rà soát. Nhóm còn dưới 02 phiếu: đóng nhóm, giữ lịch sử' }
  ],
  edges: [
    { from: 'S', to: 's1' },
    { from: 's1', to: 'n1', fs: 'R', ts: 'T' },
    { from: 'n1', to: 'dX' },
    { from: 'dX', to: 'n2', label: 'Đã rà soát', fs: 'B' },
    { from: 'dX', to: 'n3', label: 'Cần hủy đăng ký', fs: 'R' },
    { from: 'n3', to: 'o3' },
    { from: 'n2', to: 's2' },
    { from: 's2', to: 'E' }
  ]
});
