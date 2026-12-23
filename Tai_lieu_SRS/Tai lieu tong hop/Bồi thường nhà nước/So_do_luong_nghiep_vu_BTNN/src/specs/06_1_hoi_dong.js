// 06_Xem_xet_hoan_tra.md - QT6.1 (buoc 1 - 4, 6), QT6.3 (buoc 5) va QT6.4 (buoc 10)
SPECS.push({
  id: '06_1_hoi_dong_qd_hoan_tra', title: 'QT6.1. Xem xét hoàn trả - Hội đồng, ý kiến Hội đồng, Quyết định hoàn trả', rowH: 140,
  lanes: [{ name: 'Đơn vị tạo Hội đồng', cols: 1 }, { name: 'Lãnh đạo được giao', cols: 1 }, { name: 'Hệ thống', cols: 2 }, { name: 'Đơn vị ban hành QĐ hoàn trả', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Lập hồ sơ hoàn trả mới, chọn vụ việc (MH01, MH02)' },
    { id: 'n2', lane: 0, row: 2, type: 'step', num: 2, text: 'Trình ký / ban hành QĐ thành lập Hội đồng' },
    { id: 'n4', lane: 0, row: 5, type: 'step', num: 4, text: 'Thêm người thi hành công vụ, Lưu ý kiến Hội đồng' },
    { id: 'o4', lane: 0, row: 6, type: 'offpage', text: 'QT6.4 Chấm dứt việc xem xét hoàn trả' },
    { id: 'nKL', lane: 0, row: 7, type: 'note', text: 'Cán bộ có Mức độ lỗi Không có lỗi: Không xem xét TNHT (kết thúc), không vào phần đơn vị' },
    { id: 'n3', lane: 1, row: 2, type: 'step', num: 3, w: 140, text: 'Ký duyệt / Từ chối Quyết định (mọi Loại trình)' },
    { id: 's0', lane: 2, col: 0, row: 1, type: 'step', text: 'Hồ sơ chưa thành lập Hội đồng', status: 'Chờ xử lý' },
    { id: 'dD', lane: 2, col: 0, row: 3, type: 'decision', text: 'Đóng dấu cơ quan?' },
    { id: 'oV', lane: 1, row: 3, type: 'offpage', w: 200, text: 'Chờ Văn thư ban hành: QT0.4. Văn thư Đóng dấu, ban hành / Trả lại', status: 'Chờ duyệt' },
    { id: 's3', lane: 2, col: 0, row: 4, type: 'step', text: 'Họp hội đồng', hl: true },
    { id: 'o3', lane: 2, col: 1, row: 4, type: 'offpage', text: 'QT6.3 Đình chỉ cả hồ sơ' },
    { id: 's5', lane: 2, col: 0, row: 5, type: 'step', text: 'Chia phần đơn vị', status: 'Chờ ban hành QĐ hoàn trả', hl: true },
    { id: 'dY', lane: 2, col: 0, row: 6, type: 'decision', text: 'Ý kiến Hội đồng với cán bộ?' },
    { id: 'sMien', lane: 2, col: 1, row: 6, type: 'step', text: 'Miễn hoàn trả (kết thúc)', hl: true },
    { id: 'sThu', lane: 2, col: 0, row: 7, type: 'step', text: 'Thu tiền hoàn trả (sang QT6.2)', hl: true },
    { id: 'nCD', lane: 2, col: 1, row: 8, type: 'note', text: 'Cán bộ Đã chết: khi ban hành QĐ hoàn trả chuyển Chấm dứt hoàn trả (kết thúc, không thu tiền)' },
    { id: 'n6', lane: 3, row: 5, type: 'step', num: 6, text: 'Trình ký / ban hành QĐ hoàn trả của phần đơn vị' },
    { id: 'nV', lane: 3, row: 2, type: 'note', text: 'Ký duyệt QĐ hoàn trả, QĐ đình chỉ, QĐ chấm dứt: như bước 3 (gồm nhánh Đóng dấu cơ quan)' },
    { id: 'E', lane: 2, col: 1, row: 7, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 2, col: 0, row: 8, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'n1' }, { from: 'n1', to: 's0' },
    { from: 'n3', to: 'n2', label: 'Từ chối: Bị trả lại, cập nhật QĐ, trình lại', fs: 'B', ts: 'R' },
    { from: 's0', to: 'n2', fs: 'B', ts: 'T' },
    { from: 'n2', to: 'n3', label: 'Ký số' },
    { from: 'n3', to: 'dD', label: 'Cấp cuối Ký duyệt', fs: 'R', ts: 'T' },
    { from: 'dD', to: 's3', label: 'Không', fs: 'B', ts: 'T' },
    { from: 'dD', to: 'oV', label: 'Có', fs: 'L', ts: 'R' },
    { from: 'oV', to: 's3', label: 'Đóng dấu, ban hành', dashed: true, fs: 'B', ts: 'T' },
    { from: 'oV', to: 'n2', label: 'Văn thư Trả lại', dashed: true, fs: 'L', ts: 'B' },
    { from: 'n2', to: 's3', label: 'Ký ngoài', fs: 'L', ts: 'L' },
    { from: 's3', to: 'n4', fs: 'B', ts: 'T' },
    { from: 's3', to: 'o3', label: 'Đình chỉ', dashed: true, fs: 'R', ts: 'L' },
    { from: 's5', to: 'o3', label: 'Đình chỉ (Bước 3)', dashed: true, fs: 'R', ts: 'B' },
    { from: 'n4', to: 's5' },
    { from: 'n4', to: 'o4', label: 'Không xác định được người / không còn người phải hoàn trả', dashed: true, fs: 'B', ts: 'T' },
    { from: 's5', to: 'n6' },
    { from: 'n6', to: 'dY', label: 'Ban hành', ts: 'T' },
    { from: 'dY', to: 'sThu', label: 'Không giảm / Giảm mức', fs: 'B' },
    { from: 'dY', to: 'sMien', label: 'Miễn', fs: 'R' },
    { from: 'sMien', to: 'E' },
    { from: 'sThu', to: 'E2' }
  ]
});
SPECS.push({
  id: '06_3_dinh_chi', title: 'QT6.3. Xem xét hoàn trả - đình chỉ cả hồ sơ',
  lanes: [{ name: 'Đơn vị tạo Hội đồng', cols: 1 }, { name: 'Lãnh đạo được giao', cols: 1 }, { name: 'Hệ thống', cols: 3 }],
  nodes: [
    { id: 'a', lane: 0, row: 1, type: 'offpage', text: 'Từ QT6.1: Bước 1, Bước 2 hoặc Bước 3, chưa có QĐ hoàn trả nào của hồ sơ được ban hành' },
    { id: 'n5', lane: 0, row: 2, type: 'step', num: 5, text: 'Đình chỉ cả hồ sơ: trình 01 QĐ đình chỉ (Mẫu 39/BTNN) cho mọi cán bộ chưa kết thúc' },
    { id: 'dL', lane: 1, row: 3, type: 'decision', text: 'Ký duyệt? (Ký ngoài: ban hành ngay)' },
    { id: 'tl', lane: 1, row: 4, type: 'note', text: 'Từ chối / Văn thư Trả lại: QĐ đình chỉ Bị trả lại, đơn vị tạo Hội đồng trình ký lại' },
    { id: 'dD', lane: 2, col: 1, row: 3, type: 'decision', text: 'Đóng dấu cơ quan?' },
    { id: 'oV', lane: 2, col: 1, row: 4, type: 'offpage', text: 'Chờ Văn thư ban hành: QT0.4. Văn thư Đóng dấu, ban hành / Trả lại', status: 'Chờ duyệt' },
    { id: 'dP', lane: 2, col: 2, row: 3, type: 'decision', text: 'Đình chỉ tại Bước 3?' },
    { id: 'sDC', lane: 2, col: 2, row: 2, type: 'step', text: 'Hồ sơ: Đình chỉ xem xét hoàn trả (kết thúc)', hl: true },
    { id: 'sDCcb', lane: 2, col: 2, row: 5, type: 'step', text: 'Mọi cán bộ chưa kết thúc, mọi phần đơn vị: Đình chỉ hoàn trả; hồ sơ: Đình chỉ xem xét hoàn trả (kết thúc)', hl: true },
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'E', lane: 2, col: 2, row: 1, type: 'end', text: 'Kết thúc' },
    { id: 'E2', lane: 2, col: 2, row: 6, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'a', to: 'n5' },
    { from: 'n5', to: 'dL', fs: 'B', ts: 'L' },
    { from: 'dL', to: 'tl', label: 'Từ chối', fs: 'B' },
    { from: 'dL', to: 'dD', label: 'Ban hành', fs: 'R', ts: 'L' },
    { from: 'dD', to: 'dP', label: 'Không', fs: 'R', ts: 'L' },
    { from: 'dD', to: 'oV', label: 'Có', fs: 'B', ts: 'T' },
    { from: 'oV', to: 'dP', label: 'Đóng dấu, ban hành', dashed: true, fs: 'R', ts: 'B' },
    { from: 'oV', to: 'tl', label: 'Trả lại', dashed: true, fs: 'L', ts: 'R' },
    { from: 'dP', to: 'sDC', label: 'Không (Bước 1, 2)', fs: 'T' },
    { from: 'dP', to: 'sDCcb', label: 'Có', fs: 'R', ts: 'R' },
    { from: 'S', to: 'a' },
    { from: 'sDC', to: 'E', fs: 'T', ts: 'B' },
    { from: 'sDCcb', to: 'E2', fs: 'B', ts: 'T' }
  ]
});
SPECS.push({
  id: '06_4_cham_dut', title: 'QT6.4. Xem xét hoàn trả - chấm dứt việc xem xét trách nhiệm hoàn trả',
  lanes: [{ name: 'Đơn vị tạo Hội đồng', cols: 1 }, { name: 'Lãnh đạo được giao', cols: 1 }, { name: 'Hệ thống', cols: 3 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a', lane: 0, row: 1, type: 'offpage', text: 'Từ QT6.1: Lưu ý kiến Hội đồng, không xác định được người hoặc không còn người phải hoàn trả' },
    { id: 'sC', lane: 2, col: 0, row: 1, type: 'step', text: 'Hồ sơ: Chờ chấm dứt (không chia phần đơn vị, không mở Bước 3)', hl: true },
    { id: 'n10', lane: 0, row: 2, type: 'step', num: 10, text: 'Trình ký QĐ chấm dứt (Mẫu 39/BTNN, chế độ chấm dứt)', status: 'Chờ duyệt' },
    { id: 'dL', lane: 1, row: 3, type: 'decision', text: 'Ký duyệt? (Ký ngoài: ban hành ngay)' },
    { id: 'tl', lane: 1, row: 4, type: 'note', text: 'Từ chối / Văn thư Trả lại: Bị trả lại (QĐ chấm dứt), đơn vị tạo Hội đồng trình ký lại' },
    { id: 'dD', lane: 2, col: 1, row: 3, type: 'decision', text: 'Đóng dấu cơ quan?' },
    { id: 'oV', lane: 2, col: 1, row: 4, type: 'offpage', text: 'Chờ Văn thư ban hành: QT0.4. Văn thư Đóng dấu, ban hành / Trả lại', status: 'Chờ duyệt' },
    { id: 'sCD', lane: 2, col: 2, row: 3, type: 'step', text: 'Hồ sơ: Chấm dứt hoàn trả (kết thúc)', hl: true },
    { id: 'E', lane: 2, col: 2, row: 2, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a' },
    { from: 'a', to: 'sC', fs: 'R', ts: 'L' },
    { from: 'sC', to: 'n10', fs: 'B', ts: 'R' },
    { from: 'n10', to: 'dL', fs: 'B', ts: 'L' },
    { from: 'dL', to: 'tl', label: 'Từ chối', fs: 'B' },
    { from: 'dL', to: 'dD', label: 'Cấp cuối Ký duyệt / Ký ngoài', fs: 'R', ts: 'L' },
    { from: 'dD', to: 'sCD', label: 'Không', fs: 'R', ts: 'L' },
    { from: 'dD', to: 'oV', label: 'Có', fs: 'B', ts: 'T' },
    { from: 'oV', to: 'sCD', label: 'Đóng dấu, ban hành', dashed: true, fs: 'R', ts: 'B' },
    { from: 'oV', to: 'tl', label: 'Trả lại', dashed: true, fs: 'L', ts: 'R' },
    { from: 'sCD', to: 'E', fs: 'T', ts: 'B' }
  ]
});
