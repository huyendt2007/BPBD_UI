// 03_Giai_quyet_YCBT.md - QT3.3 (buoc 15 - 19); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '03_3_hoan_dinh_chi', title: 'QT3.3. Giải quyết YCBT - hoãn, tạm đình chỉ, đình chỉ, dừng, tiếp tục giải quyết',
  colW: 250,
  lanes: [{ name: 'Cán bộ được cử (Thao tác khác MH01 / thanh thao tác MH04)', cols: 2 }, { name: 'Hệ thống', cols: 1 }, { name: 'Luồng / phân hệ khác', cols: 1 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a', lane: 0, col: 0, row: 1, type: 'offpage', text: 'Từ QT3.2: vụ việc đang giải quyết' },
    { id: 'n15', lane: 0, col: 1, row: 3, type: 'step', num: 15, text: 'Hoãn giải quyết (Mẫu 22/BTNN): khi Xác minh, Thương lượng' },
    { id: 'n16', lane: 0, col: 1, row: 4, type: 'step', num: 16, text: 'Tạm đình chỉ (tải tệp): khi Xác minh, Thương lượng, Chờ ban hành QĐ' },
    { id: 'n17', lane: 0, col: 1, row: 5, type: 'step', num: 17, text: 'Đình chỉ (Mẫu 25/BTNN), Thu hồi / Không thu hồi: Cử người GQBT - Chờ chi trả; Hoàn thành có QĐ hủy' },
    { id: 'n18', lane: 0, col: 1, row: 6, type: 'step', num: 18, text: 'Dừng giải quyết (Mẫu 05/BTNN): từ Cử người GQBT đến Chờ ban hành QĐ' },
    { id: 'n19', lane: 0, col: 1, row: 2, type: 'step', num: 19, text: 'Tiếp tục giải quyết (Mẫu 23/BTNN): khi Hoãn giải quyết, Tạm đình chỉ' },
    { id: 'nt', lane: 0, col: 0, row: 7, type: 'note', w: 210, text: 'Mỗi thao tác: popup Bước 1 nhập nội dung; Ký số: Trình Lãnh đạo, ký duyệt / Bị trả lại tại QT3.7; Ký ngoài: Ban hành văn bản ngay' },
    { id: 'o7', lane: 0, col: 1, row: 7, type: 'offpage', text: 'QT3.7. Ký duyệt / Từ chối' },
    { id: 'r1', lane: 1, row: 3, type: 'step', text: 'Hoãn giải quyết; lưu trạng thái trước khi hoãn', hl: true },
    { id: 'r2', lane: 1, row: 4, type: 'step', text: 'Tạm đình chỉ; lưu trạng thái trước khi tạm đình chỉ', hl: true },
    { id: 'r3', lane: 1, row: 5, type: 'step', text: 'Đình chỉ giải quyết (kết thúc)', hl: true },
    { id: 'r4', lane: 1, row: 6, type: 'step', text: 'Dừng giải quyết (kết thúc)', hl: true },
    { id: 'r5', lane: 1, row: 2, type: 'step', text: 'Về trạng thái đã lưu khi hoãn / tạm đình chỉ', hl: true },
    { id: 'kp', lane: 2, row: 5, type: 'offpage', text: 'QT5.3. Kinh phí: chưa chi Đã hủy; đã chi theo Thu hồi / Không thu hồi' },
    { id: 'kp2', lane: 2, row: 6, type: 'offpage', text: 'QT5.3. Kinh phí: chỉ xét Tạm ứng; chưa chi Đã hủy, đã chi Chờ thu hồi' },
    { id: 'o2', lane: 2, row: 2, type: 'offpage', text: 'QT3.2: tiếp tục xử lý tại trạng thái đã lưu' }
  ],
  edges: [
    { from: 'S', to: 'a' },
    { from: 'a', to: 'n15', fs: 'B', ts: 'L' },
    { from: 'a', to: 'n16', fs: 'B', ts: 'L' },
    { from: 'a', to: 'n17', fs: 'B', ts: 'L' },
    { from: 'a', to: 'n18', fs: 'B', ts: 'L' },
    { from: 'n15', to: 'r1', label: 'Ban hành' },
    { from: 'n16', to: 'r2', label: 'Ban hành' },
    { from: 'n17', to: 'r3', label: 'Ban hành' },
    { from: 'n18', to: 'r4', label: 'Ban hành' },
    { from: 'n19', to: 'r5', label: 'Ban hành' },
    { from: 'r3', to: 'kp' },
    { from: 'r4', to: 'kp2' },
    { from: 'r5', to: 'o2' },
    { from: 'r1', to: 'n19', label: 'Tiếp tục', dashed: true, fs: 'R', ts: 'T' },
    { from: 'r2', to: 'n19', label: 'Tiếp tục', dashed: true, fs: 'R', ts: 'T' },
    { from: 'nt', to: 'o7', dashed: true }
  ]
});
