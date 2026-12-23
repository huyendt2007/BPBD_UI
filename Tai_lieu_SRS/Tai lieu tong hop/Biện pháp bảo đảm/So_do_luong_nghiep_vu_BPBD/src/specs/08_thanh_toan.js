// 08_Thanh_toan_doi_soat_hoan_tien.md - QT8.1 (buoc 1 - 2), QT8.2 (buoc 3 - 4); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '08_1_thanh_toan_doi_soat', title: 'QT8.1. Thanh toán trực tuyến, đối soát tự động',
  lanes: [{ name: 'Khách hàng' }, { name: 'Hệ thống' }, { name: 'Hệ thống - tác vụ đối soát' }, { name: 'Cán bộ thu phí' }],
  nodes: [
    { id: 'S', lane: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 1, row: 1, type: 'offpage', text: 'Từ QT1.1, QT4.1, QT6.2: hồ sơ / yêu cầu Chờ thanh toán' },
    { id: 'n1', lane: 0, row: 2, type: 'step', num: 1, text: 'Thanh toán: thanh toán trên Cổng thanh toán', status: 'Chờ thanh toán' },
    { id: 'dR', lane: 1, row: 3, type: 'decision', text: 'Kết quả Cổng trả về?' },
    { id: 'sOK', lane: 1, row: 4, type: 'step', text: 'Giao dịch Thành công; biên lai, email; Số đăng ký, Mã PIN (Đăng ký lần đầu)', status: 'Chờ duyệt', hl: true, w: 200 },
    { id: 'oX', lane: 1, row: 5, type: 'offpage', text: 'QT3.1, QT4.1. Hồ sơ Chờ duyệt' },
    { id: 'dJ', lane: 2, row: 2, type: 'decision', text: 'Kết quả đối soát theo lịch?' },
    { id: 'sSL', lane: 2, row: 5, type: 'step', text: 'Bản ghi tra soát Chờ xử lý; tạm khóa hồ sơ; email cảnh báo', status: 'Sai lệch thanh toán', hl: true },
    { id: 'n2', lane: 3, row: 6, type: 'step', num: 2, text: 'Xử lý bản ghi tra soát (Quản lý đối soát thanh toán)' },
    { id: 'nt', lane: 2, row: 7, type: 'note', text: 'SRS chưa quy định trạng thái hồ sơ sau khi xử lý tra soát' },
    { id: 'E', lane: 3, row: 7, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'n1', fs: 'L', ts: 'T' },
    { from: 'n1', to: 'dR', fs: 'B', ts: 'L' },
    { from: 'dR', to: 'sOK', label: 'Thành công', fs: 'B' },
    { from: 'dR', to: 'n1', label: 'Thất bại / hủy / hết hạn: Thanh toán lại', dashed: true, fs: 'L', ts: 'B' },
    { from: 'sOK', to: 'oX' },
    { from: 'a1', to: 'dJ', dashed: true, fs: 'R', ts: 'T' },
    { from: 'dJ', to: 'sOK', label: 'Khớp số tiền', fs: 'B', ts: 'R' },
    { from: 'dJ', to: 'sSL', label: 'Lệch số tiền / không thấy giao dịch', fs: 'R', ts: 'R' },
    { from: 'sSL', to: 'n2', fs: 'B', ts: 'L' },
    { from: 'n2', to: 'E' }
  ]
});
SPECS.push({
  id: '08_2_hoan_tien', title: 'QT8.2. Hoàn tiền hồ sơ trực tuyến bị từ chối',
  lanes: [{ name: 'Luồng / phân hệ khác' }, { name: 'Hệ thống', cols: 2 }, { name: 'Cán bộ thu phí' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 0, row: 1, type: 'offpage', text: 'Từ QT3.2, QT4.1: từ chối hồ sơ trực tuyến đã thanh toán' },
    { id: 's1', lane: 1, col: 0, row: 1, type: 'step', text: 'Tạo yêu cầu hoàn tiền', status: 'Chờ gửi yêu cầu hoàn tiền', hl: true },
    { id: 'dG', lane: 1, col: 0, row: 2, type: 'decision', text: 'Gửi được theo giao dịch gốc?' },
    { id: 's2', lane: 1, col: 0, row: 3, type: 'step', text: 'Gửi yêu cầu sang Cổng thanh toán', status: 'Đã gửi yêu cầu hoàn tiền', hl: true },
    { id: 'dK', lane: 1, col: 0, row: 4, type: 'decision', text: 'Cổng phản hồi?' },
    { id: 's3', lane: 1, col: 0, row: 5, type: 'step', text: 'Hoàn tiền xong', status: 'Hoàn tiền thành công', hl: true },
    { id: 's4', lane: 1, col: 1, row: 4, type: 'step', text: 'Hoàn tiền không thành công', status: 'Hoàn tiền thất bại', hl: true },
    { id: 's5', lane: 1, col: 1, row: 2, type: 'step', text: 'Không tìm thấy giao dịch gốc / Cổng không hỗ trợ / lỗi', status: 'Cần xử lý thủ công', hl: true },
    { id: 'n3', lane: 2, row: 4, type: 'step', num: 3, text: 'Gửi lại yêu cầu hoàn tiền (Quản lý đối soát thanh toán)' },
    { id: 'n4', lane: 2, row: 2, type: 'step', num: 4, text: 'Cập nhật xử lý thủ công, đính kèm chứng từ, Đóng xử lý' },
    { id: 'E', lane: 1, col: 0, row: 6, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 2, row: 1, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 's1' },
    { from: 's1', to: 'dG' },
    { from: 'dG', to: 's2', label: 'Có', fs: 'B' },
    { from: 'dG', to: 's5', label: 'Không', fs: 'R' },
    { from: 's2', to: 'dK' },
    { from: 'dK', to: 's3', label: 'Thành công', fs: 'B' },
    { from: 'dK', to: 's4', label: 'Thất bại', fs: 'R' },
    { from: 's3', to: 'E' },
    { from: 's4', to: 'n3' },
    { from: 's5', to: 'n4' },
    { from: 'n4', to: 'E2' },
    { from: 'n3', to: 's2', dashed: true, fs: 'B', ts: 'R' },
    { from: 's5', to: 'n3', label: 'Gửi lại', dashed: true, fs: 'B', ts: 'T' }
  ]
});
