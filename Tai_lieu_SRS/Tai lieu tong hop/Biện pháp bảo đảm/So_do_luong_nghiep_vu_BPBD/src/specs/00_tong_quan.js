// 00_Tong_quan_luong_BPBD.md - QT0.1 (ban do luong), QT0.2 (so do trang thai Phieu dang ky)
SPECS.push({
  id: '00_1_ban_do_luong', title: 'QT0.1. Bản đồ luồng nghiệp vụ Biện pháp bảo đảm',
  lanes: [{ name: 'Khách hàng (Website Khách hàng)' }, { name: 'Tiếp nhận, thu phí hồ sơ giấy' }, { name: 'Cán bộ xử lý' }, { name: 'Lãnh đạo ký đã chọn' }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'k1', lane: 0, row: 1, type: 'offpage', text: 'QT1.1, QT4.1. Lập, gửi Phiếu đăng ký, yêu cầu cung cấp thông tin, bản sao' },
    { id: 'k3', lane: 0, row: 3, type: 'offpage', text: 'QT8.1. Thanh toán, đối soát' },
    { id: 'g1', lane: 1, row: 1, type: 'offpage', text: 'QT2.1. Tiếp nhận, thu phí hồ sơ giấy' },
    { id: 'c1', lane: 2, row: 4, type: 'offpage', text: 'QT3.1. Phiếu đăng ký: nhập liệu, duyệt, trình ký' },
    { id: 'c2', lane: 2, row: 5, type: 'offpage', text: 'QT4.1, QT4.2. Cung cấp thông tin, bản sao: xử lý, trình ký' },
    { id: 'l1', lane: 3, row: 4, type: 'offpage', text: 'QT3.2. Ký số / Từ chối / Trả lại Phiếu đăng ký' },
    { id: 'l2', lane: 3, row: 5, type: 'offpage', text: 'QT4.3. Ký số / Ký duyệt / Từ chối / Trả lại yêu cầu' },
    { id: 'c3', lane: 2, row: 6, type: 'offpage', text: 'QT3.3. Cập nhật hồ sơ Bị trả lại' },
    { id: 'h1', lane: 4, row: 4, type: 'step', text: 'Hoàn thành: cập nhật hồ sơ gốc, tài sản; đồng bộ Website Khách hàng', hl: true },
    { id: 'h2', lane: 4, row: 6, type: 'step', text: 'Bị từ chối: hoàn tiền (trực tuyến), hoàn phí (giấy)', hl: true },
    { id: 'h3', lane: 4, row: 7, type: 'offpage', text: 'QT8.2. Hoàn tiền; QT2.2. Hoàn phí' },
    { id: 'c4', lane: 3, row: 8, type: 'offpage', text: 'QT5.1, QT5.2. Chỉnh lý, Hủy, Khôi phục đăng ký' },
    { id: 'E', lane: 4, row: 5, type: 'end', text: 'Kết thúc' },
    { id: 'nt', lane: 0, row: 8, type: 'note', text: 'Chức năng độc lập: QT6.1, QT6.2 Mã số sử dụng CSDL; QT7.1, QT7.2 Nhận dữ liệu cơ quan khác; QT9.1 Lọc phiếu trùng lặp', w: 200 }
  ],
  edges: [
    { from: 'S', to: 'k1' },
    { from: 'S', to: 'g1', label: 'Hồ sơ giấy' },
    { from: 'k1', to: 'k3', label: 'Phải nộp phí' },
    { from: 'k3', to: 'c1', label: 'Chờ duyệt' },
    { from: 'k3', to: 'c2' },
    { from: 'g1', to: 'c1', label: 'Chờ giải quyết' },
    { from: 'g1', to: 'c2' },
    { from: 'c1', to: 'l1', label: 'Chờ ký' },
    { from: 'c2', to: 'l2', label: 'Chờ ký' },
    { from: 'l1', to: 'h1' },
    { from: 'l2', to: 'E' },
    { from: 'h1', to: 'E' },
    { from: 'l1', to: 'c3', label: 'Trả lại', dashed: true },
    { from: 'l2', to: 'h2', label: 'Từ chối' },
    { from: 'h2', to: 'h3' },
    { from: 'h1', to: 'c4', label: 'Hồ sơ gốc Hoàn thành', dashed: true, fs: 'L', ts: 'R' }
  ]
});
SPECS.push({
  id: '00_2_trang_thai_phieu_dang_ky', title: 'QT0.2. Sơ đồ trạng thái Phiếu đăng ký', stateDiagram: true,
  lanes: [{ name: 'Website Khách hàng' }, { name: 'Hồ sơ giấy' }, { name: 'Cán bộ xử lý' }, { name: 'Lãnh đạo ký đã chọn' }, { name: 'Kết quả' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'LN', lane: 0, row: 1, type: 'step', text: 'Lưu nháp' },
    { id: 'CTT', lane: 0, row: 2, type: 'step', text: 'Chờ thanh toán' },
    { id: 'SL', lane: 0, row: 5, type: 'step', text: 'Sai lệch thanh toán' },
    { id: 'CTP', lane: 1, row: 1, type: 'step', text: 'Chờ thu phí' },
    { id: 'CGQ', lane: 1, row: 2, type: 'step', text: 'Chờ giải quyết' },
    { id: 'CD', lane: 2, row: 3, type: 'step', text: 'Chờ duyệt' },
    { id: 'DCK', lane: 2, row: 4, type: 'step', text: 'Duyệt chờ ký' },
    { id: 'BTL', lane: 2, row: 6, type: 'step', text: 'Bị trả lại' },
    { id: 'CK', lane: 3, row: 5, type: 'step', text: 'Chờ ký (Văn bản chứng nhận / Thông báo từ chối)' },
    { id: 'HT', lane: 4, row: 4, type: 'step', text: 'Hoàn thành', hl: true },
    { id: 'TC', lane: 4, row: 6, type: 'step', text: 'Bị từ chối', hl: true }
  ],
  edges: [
    { from: 'S', to: 'LN', label: 'Lưu nháp' },
    { from: 'S', to: 'CTP', label: 'Tiếp nhận hồ sơ giấy' },
    { from: 'LN', to: 'CTT', label: 'Gửi (phải nộp phí)' },
    { from: 'CTT', to: 'CD', label: 'Thanh toán thành công' },
    { from: 'LN', to: 'CD', label: 'Gửi (miễn phí)', fs: 'R', ts: 'T' },
    { from: 'CTT', to: 'SL', label: 'Đối soát: lệch số tiền' },
    { from: 'CTP', to: 'CGQ', label: 'Thu phí / miễn phí' },
    { from: 'CGQ', to: 'CD', label: 'Gửi duyệt' },
    { from: 'CD', to: 'DCK', label: 'Duyệt' },
    { from: 'DCK', to: 'CD', label: 'Hủy duyệt', dashed: true, fs: 'L', ts: 'L' },
    { from: 'CD', to: 'CK', label: 'Trình ký / Từ chối', fs: 'R' },
    { from: 'DCK', to: 'CK', label: 'Trình ký / Từ chối' },
    { from: 'CK', to: 'HT', label: 'Ký số Văn bản chứng nhận' },
    { from: 'CK', to: 'TC', label: 'Ký số Thông báo từ chối / Từ chối' },
    { from: 'CK', to: 'BTL', label: 'Trả lại (hồ sơ giấy)' },
    { from: 'BTL', to: 'CD', label: 'Gửi duyệt lại', dashed: true, fs: 'L', ts: 'L' },
    { from: 'BTL', to: 'TC', label: 'Từ chối', fs: 'B', ts: 'B' },
    { from: 'CGQ', to: 'TC', label: 'Từ chối hồ sơ giấy', dashed: true }
  ]
});
