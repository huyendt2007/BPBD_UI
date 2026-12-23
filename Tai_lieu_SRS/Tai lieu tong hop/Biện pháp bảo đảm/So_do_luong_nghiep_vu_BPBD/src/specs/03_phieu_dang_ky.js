// 03_Xu_ly_Phieu_dang_ky.md - QT3.1 (buoc 1 - 6), QT3.2 (buoc 7 - 9), QT3.3 (buoc 10 - 11); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '03_1_nhap_lieu_xu_ly', title: 'QT3.1. Phiếu đăng ký - nhập liệu hồ sơ giấy, duyệt, trình ký, từ chối',
  lanes: [{ name: 'Cán bộ xử lý', cols: 3 }, { name: 'Hệ thống' }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 2, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 2, row: 1, type: 'offpage', text: 'Từ QT2.1: hồ sơ giấy Chờ giải quyết' },
    { id: 'dG', lane: 0, col: 1, row: 1, type: 'decision', text: 'Hồ sơ giấy được nhập liệu?' },
    { id: 'n2', lane: 0, col: 0, row: 1, type: 'step', num: 2, text: 'Từ chối: Lý do từ chối, File căn cứ, Xác nhận', status: 'Bị từ chối' },
    { id: 'oR', lane: 0, col: 0, row: 2, type: 'offpage', text: 'QT2.2. Hoàn phí (đã thu phí)' },
    { id: 'n1', lane: 0, col: 1, row: 2, type: 'step', num: 1, text: 'Tạo hồ sơ (MH03): nhập liệu, Tra cứu hồ sơ tham chiếu, Tiếp tục, Gửi duyệt (MH04)', w: 190 },
    { id: 's1', lane: 1, row: 2, type: 'step', text: 'Cấp Số đăng ký, Mã PIN (Đăng ký lần đầu); Thời điểm đăng ký', hl: true },
    { id: 'sC', lane: 1, row: 3, type: 'step', text: 'Hồ sơ tại Tab Hồ sơ chờ duyệt', status: 'Chờ duyệt', hl: true },
    { id: 'a2', lane: 2, row: 3, type: 'offpage', text: 'Từ QT1.1, QT8.1: hồ sơ trực tuyến Chờ duyệt' },
    { id: 'a3', lane: 2, row: 4, type: 'offpage', text: 'Từ QT3.3: Gửi duyệt lại' },
    { id: 'dX', lane: 0, col: 1, row: 4, type: 'decision', text: 'Duyệt trước khi trình?' },
    { id: 'n3', lane: 0, col: 2, row: 5, type: 'step', num: 3, text: 'Duyệt (01 / nhiều hồ sơ)', status: 'Duyệt chờ ký' },
    { id: 'nt', lane: 0, col: 0, row: 5, type: 'note', text: 'Phiếu thuộc nhóm trùng lặp chưa rà soát: cảnh báo khi Duyệt, Trình ký, không chặn (QT9.1)' },
    { id: 'dZ', lane: 0, col: 1, row: 6, type: 'decision', text: 'Trình ký hay Từ chối?' },
    { id: 'dY', lane: 0, col: 2, row: 6, type: 'decision', text: 'Thao tác tại Duyệt chờ ký?' },
    { id: 'n6', lane: 0, col: 0, row: 7, type: 'step', num: 6, text: 'Từ chối (MH03): Lý do, xem dự thảo Thông báo từ chối, chọn Lãnh đạo ký', status: 'Chờ ký' },
    { id: 'n4', lane: 0, col: 1, row: 7, type: 'step', num: 4, text: 'Trình ký: xem dự thảo Văn bản chứng nhận, chọn Lãnh đạo ký', status: 'Chờ ký' },
    { id: 'n5', lane: 0, col: 2, row: 7, type: 'step', num: 5, text: 'Hủy duyệt', status: 'Chờ duyệt' },
    { id: 'oK', lane: 0, col: 1, row: 8, type: 'offpage', text: 'QT3.2. Ký duyệt Phiếu đăng ký' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'dG' },
    { from: 'dG', to: 'n1', label: 'Có', fs: 'B' },
    { from: 'dG', to: 'n2', label: 'Không', fs: 'L' },
    { from: 'n2', to: 'oR' },
    { from: 'n1', to: 's1' },
    { from: 's1', to: 'sC' },
    { from: 'a2', to: 'sC' },
    { from: 'a3', to: 'sC', fs: 'L', ts: 'B' },
    { from: 'sC', to: 'dX', fs: 'L', ts: 'T' },
    { from: 'dX', to: 'n3', label: 'Có', fs: 'R', ts: 'T' },
    { from: 'dX', to: 'dZ', label: 'Không', fs: 'B' },
    { from: 'n3', to: 'dY' },
    { from: 'dY', to: 'dZ', label: 'Trình ký / Từ chối', fs: 'L', ts: 'R' },
    { from: 'dY', to: 'n5', label: 'Hủy duyệt', fs: 'B' },
    { from: 'dZ', to: 'n4', label: 'Trình ký', fs: 'B' },
    { from: 'dZ', to: 'n6', label: 'Từ chối', fs: 'L', ts: 'T' },
    { from: 'n4', to: 'oK' },
    { from: 'n6', to: 'oK', fs: 'B', ts: 'L' },
    { from: 'n5', to: 'sC', dashed: true, fs: 'R', ts: 'B' }
  ]
});
SPECS.push({
  id: '03_2_ky_duyet', title: 'QT3.2. Phiếu đăng ký - Lãnh đạo ký số, từ chối, trả lại',
  lanes: [{ name: 'Lãnh đạo ký đã chọn', cols: 3 }, { name: 'Hệ thống' }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 0, col: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 0, col: 1, row: 1, type: 'offpage', text: 'Từ QT3.1: hồ sơ Chờ ký (Văn bản chứng nhận / Thông báo từ chối)' },
    { id: 'dA', lane: 0, col: 1, row: 2, type: 'decision', text: 'Lãnh đạo xử lý?' },
    { id: 'n9', lane: 0, col: 0, row: 2, type: 'step', num: 9, text: 'Trả lại (MH05, chỉ hồ sơ giấy): Lý do trả lại', status: 'Bị trả lại' },
    { id: 'o9', lane: 0, col: 0, row: 3, type: 'offpage', text: 'QT3.3. Cập nhật hồ sơ Bị trả lại' },
    { id: 'n8', lane: 0, col: 2, row: 2, type: 'step', num: 8, text: 'Từ chối (MH04): Lý do, xem dự thảo, ký số Thông báo từ chối' },
    { id: 'n7', lane: 0, col: 1, row: 3, type: 'step', num: 7, text: 'Ký số (MH03): Kiểm tra chứng thư số, Ký số (01 / nhiều hồ sơ)' },
    { id: 'dK', lane: 0, col: 1, row: 4, type: 'decision', text: 'Ký thành công?' },
    { id: 'dF', lane: 0, col: 1, row: 5, type: 'decision', text: 'Loại file chờ ký?' },
    { id: 'sT', lane: 1, row: 5, type: 'step', text: 'Trực tuyến: yêu cầu hoàn tiền; giấy: khoản phải hoàn', status: 'Bị từ chối', hl: true },
    { id: 'oH1', lane: 2, row: 5, type: 'offpage', text: 'QT8.2. Hoàn tiền (hồ sơ trực tuyến)' },
    { id: 'oH2', lane: 2, row: 6, type: 'offpage', text: 'QT2.2. Hoàn phí (hồ sơ giấy)' },
    { id: 'sH', lane: 1, row: 7, type: 'step', text: 'Cập nhật hồ sơ gốc, phiên bản, Mã PIN, tài sản; đồng bộ Website Khách hàng', status: 'Hoàn thành', hl: true, w: 200 },
    { id: 'E', lane: 2, row: 7, type: 'end', text: 'Kết thúc' },
    { id: 'nt', lane: 0, col: 0, row: 5, type: 'note', text: 'Ký theo lô: hồ sơ ký lỗi giữ Chờ ký, không dừng hồ sơ khác' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'dA' },
    { from: 'dA', to: 'n7', label: 'Ký số', fs: 'B' },
    { from: 'dA', to: 'n9', label: 'Trả lại', fs: 'L' },
    { from: 'dA', to: 'n8', label: 'Từ chối', fs: 'R' },
    { from: 'n9', to: 'o9' },
    { from: 'n7', to: 'dK' },
    { from: 'dK', to: 'n7', label: 'Không: ký lại', dashed: true, fs: 'L', ts: 'L' },
    { from: 'dK', to: 'dF', label: 'Có', fs: 'B' },
    { from: 'dF', to: 'sT', label: 'Thông báo từ chối', fs: 'R' },
    { from: 'dF', to: 'sH', label: 'Văn bản chứng nhận', fs: 'B', ts: 'L' },
    { from: 'n8', to: 'sT', fs: 'B', ts: 'T' },
    { from: 'sT', to: 'oH1' },
    { from: 'sT', to: 'oH2', fs: 'B', ts: 'L' },
    { from: 'sH', to: 'E' }
  ]
});
SPECS.push({
  id: '03_3_bi_tra_lai', title: 'QT3.3. Phiếu đăng ký - cập nhật hồ sơ Bị trả lại',
  lanes: [{ name: 'Cán bộ xử lý', cols: 2 }, { name: 'Hệ thống' }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 2, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 2, row: 1, type: 'offpage', text: 'Từ QT3.2: Lãnh đạo Trả lại (hồ sơ giấy)' },
    { id: 's0', lane: 1, row: 1, type: 'step', text: 'Hồ sơ tại Tab Hồ sơ Bị trả lại, khối Lý do trả lại', status: 'Bị trả lại', hl: true },
    { id: 'dB', lane: 0, col: 0, row: 2, type: 'decision', text: 'Xử lý hồ sơ?' },
    { id: 'n10', lane: 0, col: 0, row: 3, type: 'step', num: 10, text: 'Cập nhật: sửa dữ liệu, Tra cứu lại hồ sơ tham chiếu, Tiếp tục, Gửi duyệt' },
    { id: 'n11', lane: 0, col: 1, row: 2, type: 'step', num: 11, text: 'Từ chối: Lý do từ chối, File căn cứ, Xác nhận' },
    { id: 's2', lane: 1, row: 2, type: 'step', text: 'Khoản phải hoàn (đã thu phí)', status: 'Bị từ chối', hl: true },
    { id: 'o2', lane: 2, row: 2, type: 'offpage', text: 'QT2.2. Hoàn phí' },
    { id: 's1', lane: 1, row: 4, type: 'step', text: 'Giữ Số đăng ký, Mã PIN, Thời điểm đăng ký', status: 'Chờ duyệt', hl: true },
    { id: 'o1', lane: 2, row: 4, type: 'offpage', text: 'QT3.1. Duyệt, trình ký, từ chối hồ sơ Chờ duyệt' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 's0' },
    { from: 's0', to: 'dB', fs: 'L', ts: 'T' },
    { from: 'dB', to: 'n10', label: 'Cập nhật', fs: 'B' },
    { from: 'dB', to: 'n11', label: 'Từ chối', fs: 'R' },
    { from: 'n11', to: 's2' },
    { from: 's2', to: 'o2' },
    { from: 'n10', to: 's1', fs: 'B', ts: 'L' },
    { from: 's1', to: 'o1' }
  ]
});
