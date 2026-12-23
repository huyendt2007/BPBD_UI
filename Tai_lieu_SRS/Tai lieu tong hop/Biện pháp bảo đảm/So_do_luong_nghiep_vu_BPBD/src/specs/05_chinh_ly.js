// 05_Chinh_ly_Huy_Khoi_phuc.md - QT5.1 (buoc 1 - 5), QT5.2 (buoc 6 - 10); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '05_1_lap_duyet_de_nghi', title: 'QT5.1. Chỉnh lý, Hủy, Khôi phục đăng ký - lập và duyệt đề nghị',
  lanes: [{ name: 'Cán bộ lập đề nghị', cols: 2 }, { name: 'Lãnh đạo duyệt đề nghị', cols: 2 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, col: 0, row: 1, type: 'step', num: 1, text: 'Lập đề nghị mới (MH02): Loại đề nghị, Tra cứu Số đăng ký, căn cứ, lý do, tài sản (Hủy một phần)' },
    { id: 'a1', lane: 0, col: 1, row: 1, type: 'offpage', text: 'Từ QT9.1: Lập đề nghị Hủy đăng ký' },
    { id: 'n2', lane: 0, col: 0, row: 2, type: 'step', num: 2, text: 'Gửi đề nghị' },
    { id: 's1', lane: 2, row: 2, type: 'step', text: 'Kiểm tra lại hồ sơ gốc; sinh Mã đề nghị ĐN-YYYY/STT', status: 'Chờ duyệt đề nghị', hl: true },
    { id: 'dA', lane: 1, col: 1, row: 3, type: 'decision', text: 'Lãnh đạo duyệt?' },
    { id: 'n4', lane: 1, col: 0, row: 3, type: 'step', num: 4, text: 'Từ chối đề nghị (MH05): Lý do, Xác nhận từ chối', status: 'Bị từ chối đề nghị' },
    { id: 'n5', lane: 0, col: 1, row: 3, type: 'step', num: 5, text: 'Cập nhật đề nghị, Tra cứu lại' },
    { id: 'n3', lane: 1, col: 1, row: 4, type: 'step', num: 3, text: 'Duyệt đề nghị (MH04): Người thực hiện, Hạn hoàn thành, Ý kiến chỉ đạo', status: 'Chờ thực hiện', w: 200 },
    { id: 'o3', lane: 1, col: 1, row: 5, type: 'offpage', text: 'QT5.2. Thực hiện, ký số' },
    { id: 'nt', lane: 2, row: 4, type: 'note', text: 'Hồ sơ gốc không còn đủ điều kiện khi duyệt: báo lỗi, giữ Chờ duyệt đề nghị; Lãnh đạo Từ chối đề nghị' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'n2' },
    { from: 'a1', to: 'n2', fs: 'B', ts: 'R' },
    { from: 'n2', to: 's1' },
    { from: 's1', to: 'dA', fs: 'B', ts: 'R' },
    { from: 'dA', to: 'n3', label: 'Duyệt', fs: 'B' },
    { from: 'dA', to: 'n4', label: 'Từ chối', fs: 'L' },
    { from: 'n4', to: 'n5' },
    { from: 'n5', to: 'n2', dashed: true, fs: 'B', ts: 'B' },
    { from: 'n3', to: 'o3' }
  ]
});
SPECS.push({
  id: '05_2_thuc_hien_ky_so', title: 'QT5.2. Chỉnh lý, Hủy, Khôi phục đăng ký - thực hiện, trình ký, ký số',
  lanes: [{ name: 'Người thực hiện được phân công', cols: 2 }, { name: 'Lãnh đạo ký đã chọn', cols: 2 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 0, col: 0, row: 1, type: 'offpage', text: 'Từ QT5.1: đề nghị Chờ thực hiện' },
    { id: 'n6', lane: 0, col: 0, row: 2, type: 'step', num: 6, text: 'Thực hiện đề nghị (MH04): cập nhật dữ liệu (Chỉnh lý); Hủy, Khôi phục chỉ đọc' },
    { id: 'n7', lane: 0, col: 0, row: 3, type: 'step', num: 7, text: 'Trình ký (MH06): chọn Lãnh đạo ký, Xác nhận trình ký', status: 'Chờ ký số' },
    { id: 's7', lane: 2, row: 3, type: 'step', text: 'Đóng băng phiên bản; PDF Văn bản chỉnh lý / xác nhận hủy / Quyết định khôi phục', hl: true },
    { id: 'dA', lane: 1, col: 1, row: 4, type: 'decision', text: 'Lãnh đạo xử lý?' },
    { id: 'n9', lane: 1, col: 0, row: 4, type: 'step', num: 9, text: 'Trả lại hồ sơ (MH06): Lý do, Xác nhận trả lại', status: 'Bị trả lại' },
    { id: 'n10', lane: 0, col: 1, row: 4, type: 'step', num: 10, text: 'Sửa hồ sơ trình ký, Trình ký lại', status: 'Chờ ký số' },
    { id: 'n8', lane: 1, col: 1, row: 5, type: 'step', num: 8, text: 'Ký số (MH07): Kiểm tra chứng thư số, Ký số' },
    { id: 'dK', lane: 1, col: 1, row: 6, type: 'decision', text: 'Ký thành công, hồ sơ còn đủ điều kiện?' },
    { id: 'sH', lane: 2, row: 7, type: 'step', text: 'Chỉnh lý: cập nhật dữ liệu; Hủy: Số đăng ký hủy, tài sản Đã hủy; Khôi phục: khôi phục tài sản', status: 'Hoàn thành', hl: true, w: 200 },
    { id: 'E', lane: 2, row: 8, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'n6' },
    { from: 'n6', to: 'n7' },
    { from: 'n7', to: 's7' },
    { from: 's7', to: 'dA', fs: 'B', ts: 'T' },
    { from: 'dA', to: 'n8', label: 'Ký số', fs: 'B' },
    { from: 'dA', to: 'n9', label: 'Trả lại', fs: 'L' },
    { from: 'n9', to: 'n10' },
    { from: 'n10', to: 'n7', dashed: true, fs: 'T', ts: 'R' },
    { from: 'n8', to: 'dK' },
    { from: 'dK', to: 'dA', label: 'Không: ký lại / Trả lại', dashed: true, fs: 'R', ts: 'R' },
    { from: 'dK', to: 'sH', label: 'Có', fs: 'B', ts: 'L' },
    { from: 'sH', to: 'E' }
  ]
});
