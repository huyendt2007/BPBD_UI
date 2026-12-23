// 09 - 14: nghiep vu STP, dung chung, BTP, bao cao, cham diem, ho tro tu lieu, cau hinh
SPECS.push({
  id: '09_1_kien_nghi', title: 'QT9.1. Yêu cầu, kiến nghị các vụ việc BTNN - 04 chức năng kiến nghị, yêu cầu',
  lanes: [{ name: 'Cán bộ Sở Tư pháp', cols: 2 }, { name: 'Hệ thống', cols: 1 }, { name: 'Cơ quan nhận (ngoài hệ thống)', cols: 1 }, { name: 'Người dùng đơn vị khác', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, col: 0, row: 1, type: 'step', num: 1, text: 'Thêm mới, nhập văn bản đã gửi, Gửi kiến nghị / Gửi yêu cầu, xác nhận' },
    { id: 'n2', lane: 0, col: 1, row: 2, type: 'step', num: 2, text: 'Sửa / Xóa bản ghi Sở mình khi chưa có phản hồi' },
    { id: 'n3', lane: 0, col: 0, row: 3, type: 'step', num: 3, text: 'Cập nhật kết quả phản hồi (popup)' },
    { id: 's1', lane: 1, row: 1, type: 'step', text: 'Bản ghi', status: 'Đã gửi - Chờ phản hồi', hl: true },
    { id: 's3', lane: 1, row: 3, type: 'step', text: 'Kết quả', status: 'Đã phản hồi - Đang xử lý / Đã thực hiện / Không thực hiện', hl: true },
    { id: 'e', lane: 2, row: 2, type: 'note', text: 'Văn bản ký, gửi và phản hồi ngoài hệ thống' },
    { id: 'n4', lane: 3, row: 0, type: 'note', num: 4, text: 'Sở Tư pháp khác: không thấy bản ghi' },
    { id: 'n5', lane: 3, row: 1, type: 'note', num: 5, text: 'Bộ Tư pháp / Cục: xem mọi Sở, không thao tác' },
    { id: 'n6', lane: 3, row: 2, type: 'note', num: 6, text: 'Đơn vị khác: thông báo ngoài phạm vi dữ liệu' },
    { id: 'E', lane: 0, col: 1, row: 3, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 1, col: 0, row: 4, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'n1' }, { from: 'n1', to: 's1' },
    { from: 's1', to: 'n2', label: 'Chưa phản hồi', dashed: true, fs: 'B', ts: 'R' },
    { from: 's1', to: 'e', dashed: true, fs: 'R', ts: 'T' },
    { from: 'e', to: 'n3', label: 'Nhận phản hồi', dashed: true, fs: 'B', ts: 'T' },
    { from: 'n3', to: 's3' },
    { from: 'n2', to: 'E' },
    { from: 's3', to: 'E2' }
  ]
});
SPECS.push({
  id: '09_2_ho_tro', title: 'QT9.2. Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường',
  lanes: [{ name: 'Cán bộ Sở Tư pháp', cols: 1 }, { name: 'Hệ thống', cols: 1 }, { name: 'Người dùng chỉ xem', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n7', lane: 0, row: 1, type: 'step', num: 7, text: 'Thêm mới / Sửa / Xóa bản ghi hỗ trợ' },
    { id: 's', lane: 1, row: 1, type: 'step', text: 'Bản ghi lưu ngay, không có trạng thái xử lý', hl: true },
    { id: 'E', lane: 1, row: 2, type: 'end', text: 'Kết thúc' },
    { id: 'v1', lane: 2, row: 0, type: 'note', text: 'Bộ Tư pháp, Cục: xem mọi Sở' },
    { id: 'v2', lane: 2, row: 2, type: 'note', text: 'UBND cấp tỉnh: xem Sở trực thuộc' }
  ],
  edges: [
    { from: 'S', to: 'n7' }, { from: 'n7', to: 's' }, { from: 's', to: 'E' },
    { from: 's', to: 'v1', dashed: true, label: 'Xem' }, { from: 's', to: 'v2', dashed: true, label: 'Xem' }
  ]
});
SPECS.push({
  id: '10_1_huong_dan_khieu_nai', title: 'QT10.1. Hướng dẫn nghiệp vụ; Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN',
  lanes: [{ name: 'Cán bộ Bộ Tư pháp / Cục / Sở Tư pháp', cols: 1 }, { name: 'Hệ thống', cols: 1 }, { name: 'Người dùng chỉ xem', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Hướng dẫn nghiệp vụ: Thêm mới, Lưu thông tin' },
    { id: 'n3', lane: 0, row: 2, type: 'step', num: 3, text: 'Khiếu nại, tố cáo: Thêm mới, Lưu thông tin' },
    { id: 'n2', lane: 0, row: 3, type: 'step', num: 2, text: 'Cập nhật kết quả (Lưu thông tin); Hoàn thành khi đã có kết quả (xác nhận)' },
    { id: 'sD', lane: 1, row: 2, type: 'step', text: 'Đang xử lý', hl: true },
    { id: 'sH', lane: 1, row: 3, type: 'step', text: 'Hoàn thành', hl: true },
    { id: 'vB', lane: 2, row: 1, type: 'note', text: 'Bộ Tư pháp, Cục: xem hồ sơ của Sở, không thao tác' },
    { id: 'n7', lane: 2, row: 2, type: 'note', num: 7, text: 'UBND cấp tỉnh: chỉ xem Sở trực thuộc' },
    { id: 'E', lane: 1, col: 0, row: 4, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'sD' }, { from: 'n3', to: 'sD' },
    { from: 'sD', to: 'n2', fs: 'B', ts: 'T' }, { from: 'n2', to: 'sH' },
    { from: 'S', to: 'n3' },
    { from: 'sH', to: 'E' }
  ]
});
SPECS.push({
  id: '10_2_theo_doi_don_doc', title: 'QT10.2. Theo dõi, đôn đốc công tác BTNN',
  lanes: [{ name: 'Cán bộ Bộ Tư pháp / Cục / Sở Tư pháp', cols: 2 }, { name: 'Hệ thống', cols: 1 }, { name: 'Cơ quan được theo dõi / yêu cầu (ngoài hệ thống)', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n4', lane: 0, col: 1, row: 1, type: 'step', num: 4, text: 'Tab Theo dõi: Thêm mới, Lưu' },
    { id: 'n5', lane: 0, col: 0, row: 2, type: 'step', num: 5, text: 'Tab Yêu cầu báo cáo / Đôn đốc: nhập văn bản đã ban hành, Lưu' },
    { id: 'nR', lane: 0, col: 1, row: 3, type: 'step', text: 'Cập nhật phản hồi (bước 4, 5)' },
    { id: 'nH', lane: 0, col: 1, row: 4, type: 'step', text: 'Hoàn thành - 03 tab (bước 4, 5)' },
    { id: 's1', lane: 1, row: 1, type: 'step', text: 'Đang theo dõi', hl: true },
    { id: 's2', lane: 1, row: 2, type: 'step', text: 'Chờ phản hồi', hl: true },
    { id: 's3', lane: 1, row: 3, type: 'step', text: 'Đã có phản hồi', hl: true },
    { id: 'sH', lane: 1, row: 5, type: 'step', text: 'Hoàn thành', hl: true },
    { id: 'e', lane: 2, row: 2, type: 'note', text: 'Văn bản gửi, báo cáo / phản hồi nhận ngoài hệ thống' },
    { id: 'E', lane: 1, col: 0, row: 6, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'n4', fs: 'R', ts: 'T' }, { from: 'S', to: 'n5' },
    { from: 'n4', to: 's1' }, { from: 'n5', to: 's2' },
    { from: 's1', to: 'e', dashed: true }, { from: 's2', to: 'e', dashed: true },
    { from: 'e', to: 'nR', dashed: true, label: 'Nhận phản hồi', fs: 'B', ts: 'R' },
    { from: 'nR', to: 's3' }, { from: 's3', to: 'nH', fs: 'B', ts: 'R' }, { from: 'nH', to: 'sH', fs: 'B', ts: 'L' },
    { from: 'sH', to: 'E' }
  ]
});
SPECS.push({
  id: '10_3_kiem_tra', title: 'QT10.3. Kiểm tra công tác BTNN',
  lanes: [{ name: 'Cán bộ Bộ Tư pháp / Cục / Sở Tư pháp', cols: 1 }, { name: 'Hệ thống', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n6', lane: 0, row: 1, type: 'step', num: 6, text: 'Lập kế hoạch kiểm tra (Khối I, Đoàn kiểm tra), Lưu kế hoạch' },
    { id: 'nS', lane: 0, row: 2, type: 'step', text: 'Sửa kế hoạch (bước 6)' },
    { id: 'nK', lane: 0, row: 3, type: 'step', text: 'Cập nhật kết quả (Khối II), tải biên bản, kết luận (bước 6)' },
    { id: 's1', lane: 1, row: 1, type: 'step', text: 'Chờ kiểm tra', hl: true },
    { id: 's2', lane: 1, row: 3, type: 'step', text: 'Đã kiểm tra', hl: true },
    { id: 'E', lane: 1, col: 0, row: 4, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'n6' }, { from: 'n6', to: 's1' },
    { from: 's1', to: 'nS', fs: 'B', ts: 'R' }, { from: 'nS', to: 's1', fs: 'R', ts: 'B' },
    { from: 's1', to: 'nK', fs: 'B', ts: 'R' }, { from: 'nK', to: 's2' },
    { from: 's2', to: 'E' }
  ]
});
SPECS.push({
  id: '11_1_nghiep_vu_btp', title: 'QT11.1. Chức năng ghi nhận của Bộ Tư pháp (04 chức năng ghi nhận)',
  lanes: [{ name: 'Cán bộ Bộ Tư pháp', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Thêm mới / Sửa, Lưu thông tin' },
    { id: 'n2', lane: 0, row: 3, type: 'step', num: 2, text: 'Tiếp tục lưu tại popup cảnh báo trùng' },
    { id: 'n3', lane: 0, row: 5, type: 'step', num: 3, text: 'Xóa, xác nhận tại popup' },
    { id: 'dV', lane: 1, col: 0, row: 1, type: 'decision', text: 'Dữ liệu hợp lệ?' },
    { id: 'err', lane: 1, col: 1, row: 1, type: 'note', text: 'Báo lỗi dưới ô, không lưu' },
    { id: 'dT', lane: 1, col: 0, row: 2, type: 'decision', text: 'Trùng thông tin xác định bản ghi?' },
    { id: 'sL', lane: 1, col: 0, row: 4, type: 'step', text: 'Lưu, hiển thị trên danh sách', hl: true },
    { id: 'sX', lane: 1, col: 0, row: 5, type: 'step', text: 'Xóa bản ghi khỏi danh sách', hl: true },
    { id: 'E', lane: 1, col: 1, row: 4, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 1, col: 0, row: 6, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'n1' }, { from: 'n1', to: 'dV' },
    { from: 'dV', to: 'err', label: 'Không', fs: 'R' },
    { from: 'dV', to: 'dT', label: 'Có', fs: 'B' },
    { from: 'dT', to: 'n2', label: 'Có', fs: 'L' },
    { from: 'dT', to: 'sL', label: 'Không', fs: 'B' },
    { from: 'n2', to: 'sL' },
    { from: 'n3', to: 'sX' },
    { from: 'S', to: 'n3' },
    { from: 'sL', to: 'E' },
    { from: 'sX', to: 'E2' }
  ]
});
// 12_Bao_cao_cong_tac_BTNN.md - QT12.1 - QT12.3 (theo SRS sua ngay 06/11/2026, QDDA_018, QDDA_020: don vi bao cao la UBND tinh, luong ky 3 cap)
SPECS.push({
  id: '12_1_bao_cao_so', title: 'QT12.1. Báo cáo công tác BTNN - Cán bộ lập, trình ký số hoặc ban hành trực tiếp và gửi Bộ Tư pháp',
  lanes: [{ name: 'Cán bộ (Sở Tư pháp hoặc cơ quan trung ương)', cols: 2 }, { name: 'Lãnh đạo Cấp 1', cols: 1 }, { name: 'Lãnh đạo Cấp 2', cols: 1 }, { name: 'Lãnh đạo cấp cuối', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, col: 0, row: 1, type: 'step', num: 1, text: 'Tạo báo cáo của đơn vị gửi báo cáo: Năm, Loại kỳ (MH01, MH02)', status: 'Chờ nhập liệu' },
    { id: 'n2', lane: 0, col: 0, row: 2, type: 'step', num: 2, text: 'Nhập 04 tab; Đồng bộ dữ liệu; Xem trước PDF (MH03)' },
    { id: 'n3', lane: 0, col: 0, row: 3, type: 'step', num: 3, text: 'Gửi phê duyệt (MH04)' },
    { id: 'dK', lane: 0, col: 1, row: 3, type: 'decision', text: 'Hình thức ký?' },
    { id: 'n4', lane: 1, row: 3, type: 'step', num: 4, w: 110, text: 'Ký duyệt (ký nháy) / Từ chối cả 04 biểu mẫu (MH05)' },
    { id: 'n5', lane: 2, row: 3, type: 'step', num: 5, w: 110, text: 'Ký duyệt (ký nháy) / Từ chối cả 04 biểu mẫu (MH05)' },
    { id: 'n6', lane: 3, row: 3, type: 'step', num: 6, w: 110, text: 'Ký duyệt (ký số tại ô Thủ trưởng) / Từ chối (MH05)' },
    { id: 'o2', lane: 4, col: 0, row: 1, type: 'offpage', text: 'QT12.2. Sửa báo cáo đã gửi; QT12.3. Bộ Tư pháp phân công, tổng hợp' },
    { id: 'sB', lane: 4, col: 0, row: 2, type: 'step', text: 'Đã gửi BTP: lưu bản đã ký, thông báo Cán bộ lập báo cáo và Lãnh đạo cấp liền trước', hl: true },
    { id: 'dD', lane: 4, col: 0, row: 3, type: 'decision', text: 'Đóng dấu cơ quan?' },
    { id: 'sV', lane: 4, col: 0, row: 4, type: 'step', text: 'Ký số 04 biểu mẫu chưa có dấu; dòng phụ Báo cáo công tác BTNN - Chờ Văn thư ban hành', status: 'Chờ duyệt', hl: true, w: 200 },
    { id: 'oV', lane: 4, col: 0, row: 5, type: 'offpage', text: 'QT0.4. Văn thư: Đóng dấu, ban hành / Trả lại' },
    { id: 'n7', lane: 0, col: 0, row: 5, type: 'step', num: 7, text: 'Xem Lý do bị trả lại, cập nhật, gửi phê duyệt lại', status: 'Bị trả lại' },
    { id: 'n8', lane: 0, col: 1, row: 6, type: 'step', num: 8, text: 'Tải 04 tệp PDF đã ký, chọn Đơn vị báo cáo, Ban hành văn bản (MH04)' },
    { id: 'sK', lane: 4, col: 0, row: 6, type: 'step', text: 'Đã gửi BTP ngay, không qua Chờ duyệt; dòng phụ Ban hành trực tiếp (Ký ngoài); không gửi thông báo', hl: true, w: 200 },
    { id: 'o3', lane: 4, col: 1, row: 6, type: 'offpage', text: 'QT12.2; QT12.3' }
  ],
  edges: [
    { from: 'S', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' },
    { from: 'n3', to: 'dK' },
    { from: 'dK', to: 'n4', label: 'Ký số: Chờ duyệt' },
    { from: 'dK', to: 'n8', label: 'Ký ngoài', fs: 'B', ts: 'T' },
    { from: 'n4', to: 'n5', label: 'Ký duyệt' },
    { from: 'n5', to: 'n6', label: 'Ký duyệt' },
    { from: 'n6', to: 'dD', label: 'Cấp cuối Ký duyệt', fs: 'R', ts: 'L' },
    { from: 'dD', to: 'sB', label: 'Không', fs: 'T', ts: 'B' },
    { from: 'dD', to: 'sV', label: 'Có', fs: 'B', ts: 'T' },
    { from: 'sV', to: 'oV' },
    { from: 'oV', to: 'sB', label: 'Đóng dấu, ban hành', dashed: true, fs: 'R', ts: 'R' },
    { from: 'oV', to: 'n7', label: 'Văn thư Trả lại', dashed: true, fs: 'L', ts: 'R' },
    { from: 'n4', to: 'n7', label: 'Từ chối: Bị trả lại', fs: 'B', ts: 'R' },
    { from: 'n5', to: 'n7', label: 'Từ chối: Bị trả lại', fs: 'B' },
    { from: 'n6', to: 'n7', label: 'Từ chối: Bị trả lại', fs: 'B' },
    { from: 'n7', to: 'n3', label: 'Gửi lại', fs: 'T', ts: 'B' },
    { from: 'n8', to: 'sK', label: 'Ban hành', fs: 'R', ts: 'L' },
    { from: 'sK', to: 'o3' },
    { from: 'sB', to: 'o2', fs: 'T', ts: 'B' }
  ]
});
SPECS.push({
  id: '12_2_sua_bao_cao_da_gui', title: 'QT12.2. Báo cáo công tác BTNN - sửa báo cáo đã gửi Bộ Tư pháp',
  lanes: [{ name: 'Cán bộ (Sở Tư pháp hoặc cơ quan trung ương)', cols: 1 }, { name: 'Lãnh đạo các cấp trình ký', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'i1', lane: 0, row: 1, type: 'offpage', text: 'Từ QT12.1: báo cáo Đã gửi BTP' },
    { id: 'n9', lane: 0, row: 2, type: 'step', num: 9, text: 'Cập nhật (MH01) hoặc mở MH03: sửa số liệu 04 biểu mẫu' },
    { id: 'dC', lane: 0, row: 3, type: 'decision', text: 'Cách lưu?' },
    { id: 'sL', lane: 2, col: 1, row: 3, type: 'step', text: 'Lưu số liệu mới, giữ Đã gửi BTP; tệp báo cáo vẫn là bản đã ký', hl: true },
    { id: 'E1', lane: 2, col: 1, row: 4, type: 'end', text: 'Kết thúc' },
    { id: 'n10', lane: 0, row: 4, type: 'step', num: 10, text: 'Lưu và Trình phê duyệt lại: chọn Hình thức ký (MH04)' },
    { id: 'nH', lane: 1, row: 4, type: 'note', text: 'Hủy bỏ hoặc đóng MH04: không lưu, giữ Đã gửi BTP và bản đã ký' },
    { id: 'dK', lane: 0, row: 5, type: 'decision', text: 'Hình thức ký?' },
    { id: 'sR', lane: 2, col: 0, row: 5, type: 'step', text: 'Bản đã ký vào Các bản đã ký trước; lập lại bản Dự thảo; tính là chưa gửi', status: 'Chờ duyệt', hl: true, w: 210 },
    { id: 'n11', lane: 1, row: 6, type: 'step', num: 11, text: 'Ký duyệt lại đủ các cấp như QT12.1 (MH05)' },
    { id: 'sB', lane: 2, col: 0, row: 7, type: 'step', text: 'Đã gửi BTP: lưu bản đã ký mới, thông báo như lần gửi đầu; ngày gửi là ngày ban hành gần nhất', hl: true },
    { id: 'E2', lane: 2, col: 0, row: 8, type: 'end', text: 'Kết thúc' },
    { id: 'n12', lane: 0, row: 9, type: 'step', num: 12, text: 'Tải 04 tệp PDF đã ký mới, Ban hành văn bản (MH04)' },
    { id: 'sK', lane: 2, col: 1, row: 9, type: 'step', text: 'Bản đã ký cũ vào Các bản đã ký trước; giữ Đã gửi BTP, không qua Chờ duyệt; ngày gửi là lúc ban hành lại', hl: true },
    { id: 'E3', lane: 2, col: 1, row: 10, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'i1' }, { from: 'i1', to: 'n9' }, { from: 'n9', to: 'dC' },
    { from: 'dC', to: 'sL', label: 'Lưu (xác nhận cảnh báo)', fs: 'R', ts: 'L' },
    { from: 'sL', to: 'E1' },
    { from: 'dC', to: 'n10', label: 'Lưu và Trình phê duyệt lại', fs: 'B' },
    { from: 'n10', to: 'nH', label: 'Hủy bỏ', dashed: true, fs: 'R', ts: 'L' },
    { from: 'n10', to: 'dK' },
    { from: 'dK', to: 'sR', label: 'Ký số: trình thành công', fs: 'R', ts: 'L' },
    { from: 'sR', to: 'n11', fs: 'B', ts: 'R' },
    { from: 'n11', to: 'sB', label: 'Ban hành như QT12.1 (gồm bước Văn thư)', fs: 'B', ts: 'L' },
    { from: 'sB', to: 'E2' },
    { from: 'dK', to: 'n12', label: 'Ký ngoài', fs: 'B', ts: 'T' },
    { from: 'n12', to: 'sK', label: 'Ban hành', fs: 'R', ts: 'L' },
    { from: 'sK', to: 'E3' }
  ]
});
SPECS.push({
  id: '12_3_bao_cao_bo', title: 'QT12.3. Báo cáo công tác BTNN - Bộ Tư pháp phân công, rà soát, yêu cầu hiệu chỉnh và lập báo cáo tổng hợp', colW: 250,
  lanes: [{ name: 'Lãnh đạo Bộ Tư pháp (Phân công, Ký duyệt)', cols: 1 }, { name: 'Cán bộ chủ trì', cols: 1 }, { name: 'Người có quyền lập báo cáo tổng hợp', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 3, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'i1', lane: 3, col: 0, row: 1, type: 'offpage', text: 'Từ QT12.1, QT12.2, QT12.4: báo cáo của đơn vị Đã gửi BTP' },
    { id: 'sP', lane: 3, col: 0, row: 2, type: 'step', text: 'Báo cáo vào tab Xử lý báo cáo', status: 'Chờ phân công', hl: true },
    { id: 'n13', lane: 0, row: 2, type: 'step', num: 13, text: 'Phân công cho đơn vị cấp dưới (MH08, MH09)', status: 'Đang phân công' },
    { id: 'n14', lane: 0, row: 3, type: 'step', num: 14, text: 'Chuyển chuyên viên phụ trách trực tiếp (MH09)', status: 'Đã phân công' },
    { id: 'nP', lane: 0, row: 4, type: 'note', text: 'Giao lại: Thu hồi lượt gần nhất rồi Phân công, khi Đã phân công hoặc Bị trả lại' },
    { id: 'sC', lane: 3, col: 0, row: 4, type: 'step', text: 'Báo cáo ở tab con Chờ xử lý của cán bộ chủ trì và cán bộ phối hợp', status: 'Chưa rà soát', hl: true },
    { id: 'n15', lane: 1, col: 0, row: 5, type: 'step', num: 15, text: 'Rà soát số liệu, Click Đánh dấu đã rà soát, chọn kết quả (MH08)' },
    { id: 'dK', lane: 1, col: 0, row: 6, type: 'decision', text: 'Kết quả rà soát?' },
    { id: 'n16', lane: 1, col: 0, row: 7, type: 'step', num: 16, text: 'Chọn Đạt, nhập ý kiến, Đồng ý; được chọn nhiều báo cáo (MH08)' },
    { id: 'sDat', lane: 3, col: 0, row: 7, type: 'step', text: 'Không trình ký; báo cáo của đơn vị giữ Đã gửi BTP', status: 'Đạt', hl: true },
    { id: 'n17', lane: 1, row: 8, type: 'step', num: 17, text: 'Chọn Yêu cầu hiệu chỉnh, Tiếp tục: nhập nội dung, tải tệp (MH11)' },
    { id: 'dH', lane: 1, row: 9, type: 'decision', text: 'Hình thức ký?' },
    { id: 'sCd', lane: 3, col: 1, row: 9, type: 'step', text: 'Phiếu trình Loại trình Yêu cầu hiệu chỉnh báo cáo công tác BTNN', status: 'Chờ duyệt', hl: true },
    { id: 'n18', lane: 0, row: 10, type: 'step', num: 18, text: 'Ký duyệt hoặc Từ chối văn bản ở từng cấp (MH12)' },
    { id: 'sTl', lane: 3, col: 1, row: 11, type: 'step', text: 'Văn bản về cán bộ chủ trì để trình lại hoặc kết luận Đạt', status: 'Bị trả lại', hl: true },
    { id: 'sBh', lane: 3, col: 0, row: 12, type: 'step', text: 'Ban hành văn bản; báo cáo của đơn vị chuyển Yêu cầu hiệu chỉnh', status: 'Yêu cầu hiệu chỉnh', hl: true, w: 210 },
    { id: 'o1', lane: 3, col: 0, row: 13, type: 'offpage', text: 'Sang QT12.4: đơn vị hiệu chỉnh, gửi lại' },
    { id: 'S2', lane: 2, row: 14, type: 'start', text: 'Bắt đầu' },
    { id: 'n19', lane: 2, row: 15, type: 'step', num: 19, text: 'Lập báo cáo tổng hợp của kỳ (MH01, MH02), không cần được phân công' },
    { id: 'sT', lane: 3, col: 0, row: 15, type: 'step', text: 'Đặt danh sách đơn vị cần tổng hợp mặc định: theo kỳ trước cùng loại kỳ, chưa có thì theo đối tượng của công văn', hl: true, w: 220 },
    { id: 'n20', lane: 2, row: 16, type: 'step', num: 20, text: 'Nút Thiết lập đơn vị: chọn trên cây cơ cấu tổ chức (MH03, MH10)' },
    { id: 'n21', lane: 2, row: 17, type: 'step', num: 21, text: 'Nhập Mẫu 42; Đồng bộ số liệu từ các đơn vị; sửa, Lưu, kết xuất (MH03 - MH06)' },
    { id: 'sD', lane: 3, col: 0, row: 17, type: 'step', text: 'Lấy số liệu báo cáo Đã gửi BTP của đơn vị trong danh sách; không lấy báo cáo đang Yêu cầu hiệu chỉnh', hl: true, w: 220 },
    { id: 'n22', lane: 2, row: 18, type: 'step', num: 22, text: 'Xem Tình hình gửi báo cáo; lọc Đơn vị báo cáo, Ngày gửi BTP (MH07)' },
    { id: 'n23', lane: 0, row: 18, type: 'step', num: 23, text: 'Lãnh đạo Bộ: xem, kết xuất báo cáo tổng hợp; xem Tình hình gửi báo cáo' }
  ],
  edges: [
    { from: 'S', to: 'i1' }, { from: 'i1', to: 'sP' },
    { from: 'sP', to: 'n13', fs: 'L', ts: 'R' },
    { from: 'n13', to: 'n14', label: 'Đơn vị nhận giao chuyên viên' },
    { from: 'n14', to: 'nP', dashed: true },
    { from: 'n14', to: 'sC', fs: 'R', ts: 'L' },
    { from: 'sC', to: 'n15', fs: 'B', ts: 'R' },
    { from: 'n15', to: 'dK' },
    { from: 'dK', to: 'n16', label: 'Đạt' },
    { from: 'dK', to: 'n17', label: 'Phải hiệu chỉnh', fs: 'L', ts: 'L' },
    { from: 'n16', to: 'sDat', fs: 'R', ts: 'L' },
    { from: 'n17', to: 'dH' },
    { from: 'dH', to: 'sCd', label: 'Ký số: Trình Lãnh đạo', fs: 'R', ts: 'L' },
    { from: 'sCd', to: 'n18', fs: 'B', ts: 'R' },
    { from: 'n18', to: 'sTl', label: 'Từ chối', fs: 'R', ts: 'L' },
    { from: 'n18', to: 'sBh', label: 'Cấp cuối ký duyệt', fs: 'B', ts: 'L' },
    { from: 'dH', to: 'sBh', label: 'Ký ngoài: Ban hành văn bản', fs: 'B', ts: 'L' },
    { from: 'sBh', to: 'o1' },
    { from: 'S2', to: 'n19' },
    { from: 'n19', to: 'sT', fs: 'R', ts: 'L' },
    { from: 'sT', to: 'n20', label: 'Danh sách mặc định', fs: 'B', ts: 'R' },
    { from: 'n20', to: 'n21' },
    { from: 'n21', to: 'sD', fs: 'R', ts: 'L' },
    { from: 'n21', to: 'n22' }
  ]
});
SPECS.push({
  id: '12_4_hieu_chinh_bao_cao', title: 'QT12.4. Báo cáo công tác BTNN - đơn vị hiệu chỉnh báo cáo theo yêu cầu của Bộ Tư pháp và gửi lại',
  lanes: [{ name: 'Lãnh đạo có quyền Thu hồi, Phân công (đơn vị)', cols: 1 }, { name: 'Cán bộ chủ trì (đơn vị)', cols: 1 }, { name: 'Lãnh đạo các cấp trình ký', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 3, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'i1', lane: 3, col: 0, row: 1, type: 'offpage', text: 'Từ QT12.3: Bộ Tư pháp ban hành văn bản yêu cầu hiệu chỉnh' },
    { id: 'sY', lane: 3, col: 0, row: 2, type: 'step', text: 'Giao Cán bộ đã trình lần gần nhất; thông báo cho đơn vị', status: 'Yêu cầu hiệu chỉnh', hl: true },
    { id: 'dG', lane: 0, row: 3, type: 'decision', text: 'Giao người khác?' },
    { id: 'n24', lane: 0, row: 4, type: 'step', num: 24, text: 'Thu hồi lượt giao gần nhất rồi Phân công phòng hoặc cán bộ khác (MH01, MH08)' },
    { id: 'n25', lane: 1, row: 5, type: 'step', num: 25, text: 'Xem khối Yêu cầu hiệu chỉnh của Bộ Tư pháp, sửa số liệu, Lưu (MH03)' },
    { id: 'dK', lane: 1, row: 6, type: 'decision', text: 'Hình thức ký?' },
    { id: 'n26', lane: 1, row: 7, type: 'step', num: 26, text: 'Gửi phê duyệt, thiết lập các cấp trình ký (MH04)', status: 'Chờ duyệt' },
    { id: 'sQ', lane: 3, col: 1, row: 7, type: 'step', text: 'Bản đã ký trước vào Các bản đã ký trước; tính là chưa gửi Bộ Tư pháp', hl: true },
    { id: 'n27', lane: 2, row: 8, type: 'step', num: 27, text: 'Ký duyệt đủ các cấp như QT12.1 (MH05)' },
    { id: 'nT', lane: 2, row: 9, type: 'note', text: 'Từ chối hoặc Văn thư trả lại: Bị trả lại, Cán bộ trình lại như thường lệ' },
    { id: 'n28', lane: 1, row: 10, type: 'step', num: 28, text: 'Tải 04 tệp PDF đã ký, Ban hành văn bản (MH04)' },
    { id: 'sB', lane: 3, col: 0, row: 10, type: 'step', text: 'Ban hành lại, gửi Bộ Tư pháp; ngày gửi là ngày ban hành lại', status: 'Đã gửi BTP', hl: true },
    { id: 'o1', lane: 3, col: 0, row: 11, type: 'offpage', text: 'Sang QT12.3: Bộ Tư pháp rà soát lần gửi mới' }
  ],
  edges: [
    { from: 'S', to: 'i1' }, { from: 'i1', to: 'sY' },
    { from: 'sY', to: 'dG', fs: 'L', ts: 'R' },
    { from: 'dG', to: 'n24', label: 'Có' },
    { from: 'dG', to: 'n25', label: 'Không', fs: 'R', ts: 'T' },
    { from: 'n24', to: 'n25', fs: 'R', ts: 'L' },
    { from: 'n25', to: 'dK' },
    { from: 'dK', to: 'n26', label: 'Ký số' },
    { from: 'n26', to: 'sQ', fs: 'R', ts: 'L' },
    { from: 'sQ', to: 'n27', fs: 'B', ts: 'R' },
    { from: 'n27', to: 'nT', dashed: true },
    { from: 'n27', to: 'sB', label: 'Cấp cuối ký số', fs: 'R', ts: 'T' },
    { from: 'dK', to: 'n28', label: 'Ký ngoài', fs: 'L', ts: 'L' },
    { from: 'n28', to: 'sB', label: 'Ban hành', fs: 'R', ts: 'L' },
    { from: 'sB', to: 'o1' }
  ]
});
SPECS.push({
  id: '13_1_cham_diem', title: 'QT13.1. Quản lý chấm điểm công tác BTNN',
  lanes: [{ name: 'Cán bộ Bộ Tư pháp', cols: 1 }, { name: 'Cán bộ Sở Tư pháp', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Khởi tạo kỳ chấm điểm mới' },
    { id: 'n2', lane: 1, row: 2, type: 'step', num: 2, text: 'Mở bảng tự chấm (MH02)' },
    { id: 'n3', lane: 1, row: 3, type: 'step', num: 3, text: 'Tổng kết, cam đoan, Gửi Bộ Tư pháp duyệt' },
    { id: 'n4', lane: 0, row: 5, type: 'step', num: 4, text: 'Đánh giá, Hoàn thành đánh giá và xếp loại (MH03)' },
    { id: 's1', lane: 2, col: 0, row: 1, type: 'step', text: 'Chưa bắt đầu', hl: true },
    { id: 's2', lane: 2, col: 0, row: 2, type: 'step', text: 'Đang tự chấm (chưa lưu dữ liệu)', hl: true },
    { id: 'd', lane: 2, col: 0, row: 3, type: 'decision', text: 'Gửi trong thời hạn?' },
    { id: 's3', lane: 2, col: 0, row: 4, type: 'step', text: 'Đã gửi BTP', hl: true },
    { id: 's6', lane: 2, col: 1, row: 3, type: 'step', text: 'Không đánh giá', hl: true },
    { id: 's4', lane: 2, col: 0, row: 5, type: 'step', text: 'BTP đang đánh giá', hl: true },
    { id: 's5', lane: 2, col: 0, row: 6, type: 'step', text: 'Hoàn thành', hl: true },
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'E', lane: 2, col: 1, row: 4, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 2, col: 0, row: 7, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'n1', to: 's1' }, { from: 's1', to: 'n2' }, { from: 'n2', to: 's2' },
    { from: 's2', to: 'n3' }, { from: 'n3', to: 'd' },
    { from: 'd', to: 's3', label: 'Có', fs: 'B' },
    { from: 'd', to: 's6', label: 'Không', fs: 'R', dashed: true },
    { from: 's3', to: 'n4' },
    { from: 'n4', to: 's4', label: 'Mở đánh giá' },
    { from: 's4', to: 's5', label: 'Hoàn thành đánh giá' },
    { from: 'S', to: 'n1' },
    { from: 's6', to: 'E' },
    { from: 's5', to: 'E2' }
  ]
});
SPECS.push({
  id: '13_2_bao_cao_thong_ke', title: 'QT13.2. Báo cáo thống kê, Mẫu 01, Mẫu 03 và Dashboard',
  lanes: [{ name: 'Cán bộ nghiệp vụ / Lãnh đạo', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'n5', lane: 0, row: 1, type: 'step', num: 5, text: 'Báo cáo đánh giá xếp loại: lọc, Row click, Kết xuất' },
    { id: 'n6', lane: 0, row: 2, type: 'step', num: 6, text: 'Báo cáo quản lý BTNN: chọn kỳ, tra cứu, kết xuất' },
    { id: 'n7', lane: 0, row: 3, type: 'step', num: 7, text: 'Mẫu 01 / Mẫu 03: tổng hợp, hiệu chỉnh, kết xuất' },
    { id: 'n8', lane: 0, row: 4, type: 'step', num: 8, text: 'Dashboard: cấu hình hình thức hiển thị, xem phân tích' },
    { id: 'sT', lane: 1, col: 0, row: 2, type: 'step', text: 'Tổng hợp từ vụ việc, Quyết định, Kinh phí, Chấm điểm' },
    { id: 'dD', lane: 1, col: 0, row: 3, type: 'decision', text: 'Có dữ liệu?' },
    { id: 'sN', lane: 1, col: 1, row: 3, type: 'step', text: 'Thông báo không có dữ liệu' },
    { id: 'sY', lane: 1, col: 0, row: 4, type: 'step', text: 'Hiển thị bảng / biểu đồ, cho kết xuất', hl: true },
    { id: 'sM', lane: 1, col: 1, row: 2, type: 'note', text: 'Mẫu 03: kiểm tra công thức, cảnh báo ô lệch' },
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'E', lane: 1, col: 1, row: 4, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 1, col: 0, row: 5, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'n5', to: 'sT' }, { from: 'n6', to: 'sT' }, { from: 'n7', to: 'sT' }, { from: 'n8', to: 'sT' },
    { from: 'sT', to: 'dD' },
    { from: 'dD', to: 'sN', label: 'Không', fs: 'R' },
    { from: 'dD', to: 'sY', label: 'Có', fs: 'B' },
    { from: 'sT', to: 'sM', dashed: true, fs: 'R' },
    { from: 'S', to: 'n5' },
    { from: 'S', to: 'n6' },
    { from: 'S', to: 'n7' },
    { from: 'S', to: 'n8' },
    { from: 'sN', to: 'E' },
    { from: 'sY', to: 'E2' }
  ]
});
SPECS.push({
  id: '14_1_faq_vbqppl', title: 'QT14.1. Hỗ trợ tư liệu - FAQ và VBQPPL',
  lanes: [{ name: 'Cán bộ nghiệp vụ', cols: 1 }, { name: 'Hệ thống', cols: 1 }],
  nodes: [
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'FAQ: Thêm mới / Sửa, Lưu thông tin' },
    { id: 'n2', lane: 0, row: 2, type: 'step', num: 2, text: 'FAQ: Nhận Excel theo file mẫu' },
    { id: 'n3', lane: 0, row: 3, type: 'step', num: 3, text: 'VBQPPL: Thêm mới / Sửa / Xóa' },
    { id: 's', lane: 1, row: 2, type: 'step', text: 'Lưu, công khai / hiển thị ngay (không phê duyệt)', hl: true },
    { id: 'sX', lane: 1, row: 3, type: 'step', text: 'Xóa: popup xác nhận' },
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'E', lane: 1, col: 0, row: 4, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 1, col: 0, row: 5, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'n1', to: 's' }, { from: 'n2', to: 's' }, { from: 'n3', to: 's' },
    { from: 'n3', to: 'sX', label: 'Xóa', dashed: true },
    { from: 'S', to: 'n1' },
    { from: 'S', to: 'n2' },
    { from: 'S', to: 'n3' },
    { from: 's', to: 'E' },
    { from: 'sX', to: 'E2' }
  ]
});
SPECS.push({
  id: '14_2_cau_hinh_bao_cao', title: 'QT14.2. Cấu hình luồng báo cáo',
  lanes: [{ name: 'Cán bộ quản trị nghiệp vụ', cols: 1 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'n4', lane: 0, row: 1, type: 'step', num: 4, text: 'Tạo / Cập nhật cấu hình (MH02): biểu mẫu, đơn vị lập, đơn vị nhận, hiệu lực' },
    { id: 'n5', lane: 0, row: 3, type: 'step', num: 5, text: 'Đổi trạng thái cấu hình (MH01)' },
    { id: 'dT', lane: 1, col: 0, row: 1, type: 'decision', text: 'Trùng cấu hình?' },
    { id: 'err', lane: 1, col: 1, row: 1, type: 'note', text: 'Cảnh báo, không lưu' },
    { id: 'sL', lane: 1, col: 0, row: 2, type: 'step', text: 'Lưu cấu hình', hl: true },
    { id: 'sS', lane: 1, col: 0, row: 3, type: 'step', text: 'Hoạt động / Tạm ngưng', hl: true },
    { id: 'dK', lane: 1, col: 0, row: 4, type: 'decision', text: 'Khi tổng hợp kỳ: có cấu hình Hoạt động phù hợp?' },
    { id: 's1', lane: 1, col: 1, row: 4, type: 'step', text: 'Tổng hợp theo luồng động' },
    { id: 's2', lane: 1, col: 0, row: 5, type: 'step', text: 'Tổng hợp theo cây cấp đơn vị' },
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'E', lane: 1, col: 1, row: 2, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 1, col: 1, row: 5, type: 'end', text: 'Kết thúc' },
    { id: 'E3', lane: 1, col: 0, row: 6, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'n4', to: 'dT' },
    { from: 'dT', to: 'err', label: 'Có', fs: 'R' },
    { from: 'dT', to: 'sL', label: 'Không', fs: 'B' },
    { from: 'n5', to: 'sS' },
    { from: 'sS', to: 'dK', dashed: true },
    { from: 'dK', to: 's1', label: 'Có', fs: 'R' },
    { from: 'dK', to: 's2', label: 'Không', fs: 'B' },
    { from: 'S', to: 'n4' },
    { from: 'S', to: 'n5' },
    { from: 'sL', to: 'E' },
    { from: 's1', to: 'E2' },
    { from: 's2', to: 'E3' }
  ]
});
