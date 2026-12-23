// 02_Tiep_nhan_thu_phi_ho_so_giay.md - QT2.1 (buoc 1 - 4), QT2.2 (buoc 5 - 6); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '02_1_tiep_nhan_thu_phi', title: 'QT2.1. Tiếp nhận, thu phí hồ sơ giấy',
  lanes: [{ name: 'Cán bộ tiếp nhận' }, { name: 'Cán bộ thu phí', cols: 2 }, { name: 'Hệ thống' }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Tiếp nhận mới (MH02): thông tin tiếp nhận, Loại đăng ký, tài liệu' },
    { id: 'n2', lane: 0, row: 2, type: 'step', num: 2, text: 'Hoàn tất tiếp nhận / Hoàn tất & In phiếu; in Tem hồ sơ' },
    { id: 's1', lane: 2, row: 2, type: 'step', text: 'Sinh Mã hồ sơ, mã QR; tạo khoản phải thu theo biểu phí', status: 'Chờ thu phí', hl: true },
    { id: 'dP', lane: 1, col: 0, row: 3, type: 'decision', text: 'Hình thức thu?' },
    { id: 'n3', lane: 1, col: 0, row: 4, type: 'step', num: 3, text: 'Xác nhận thu phí (tiền mặt / chuyển khoản), in biên lai (MH03)' },
    { id: 'n4', lane: 1, col: 1, row: 4, type: 'step', num: 4, text: 'Xác nhận miễn phí, nhập lý do (MH03)' },
    { id: 's2', lane: 2, row: 5, type: 'step', text: 'Khoản phải thu Đã thu / Miễn phí', status: 'Chờ giải quyết', hl: true },
    { id: 'dL', lane: 2, row: 6, type: 'decision', text: 'Phiếu đăng ký?' },
    { id: 'dM', lane: 2, row: 7, type: 'decision', text: 'Yêu cầu cung cấp thông tin?' },
    { id: 'o1', lane: 3, row: 6, type: 'offpage', text: 'QT3.1. Nhập liệu Phiếu đăng ký' },
    { id: 'o2', lane: 3, row: 7, type: 'offpage', text: 'QT4.2. Nhập liệu yêu cầu cung cấp thông tin' },
    { id: 'o3', lane: 3, row: 8, type: 'offpage', text: 'QT4.2. Nhập liệu yêu cầu cung cấp bản sao' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'n2' },
    { from: 'n2', to: 's1' },
    { from: 's1', to: 'dP', fs: 'B', ts: 'T' },
    { from: 'dP', to: 'n3', label: 'Thu tiền', fs: 'B' },
    { from: 'dP', to: 'n4', label: 'Miễn phí', fs: 'R', ts: 'T' },
    { from: 'n3', to: 's2', fs: 'B', ts: 'L' },
    { from: 'n4', to: 's2', fs: 'R', ts: 'T' },
    { from: 's2', to: 'dL' },
    { from: 'dL', to: 'o1', label: 'Có', fs: 'R' },
    { from: 'dL', to: 'dM', label: 'Không', fs: 'B' },
    { from: 'dM', to: 'o2', label: 'Có', fs: 'R' },
    { from: 'dM', to: 'o3', label: 'Không (bản sao)', fs: 'B', ts: 'L' }
  ]
});
SPECS.push({
  id: '02_2_hoan_phi', title: 'QT2.2. Hoàn phí hồ sơ giấy bị từ chối',
  lanes: [{ name: 'Luồng / phân hệ khác' }, { name: 'Hệ thống' }, { name: 'Cán bộ thu phí' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 0, row: 1, type: 'offpage', text: 'Từ QT3.1, QT3.2, QT3.3, QT4.2, QT4.3: hồ sơ giấy đã thu phí bị từ chối' },
    { id: 's1', lane: 1, row: 1, type: 'step', text: 'Tạo khoản phải hoàn, lý do theo lý do từ chối', status: 'Chờ hoàn phí', hl: true },
    { id: 'n5', lane: 2, row: 2, type: 'step', num: 5, text: 'Mở khoản phải hoàn, nhập thông tin hoàn (MH05)' },
    { id: 'dH', lane: 2, row: 3, type: 'decision', text: 'Xác nhận hoàn phí?' },
    { id: 'sN', lane: 1, row: 3, type: 'step', text: 'Lưu nháp: giữ khoản phải hoàn', status: 'Chờ hoàn phí', hl: true },
    { id: 'n6', lane: 2, row: 4, type: 'step', num: 6, text: 'Xác nhận hoàn phí, in chứng từ hoàn phí (MH05, MH06)' },
    { id: 's2', lane: 1, row: 5, type: 'step', text: 'Khoản phải hoàn; hồ sơ giữ Bị từ chối', status: 'Đã hoàn', hl: true },
    { id: 'E', lane: 1, row: 6, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 's1' },
    { from: 's1', to: 'n5', fs: 'R', ts: 'T' },
    { from: 'n5', to: 'dH' },
    { from: 'dH', to: 'n6', label: 'Có', fs: 'B' },
    { from: 'dH', to: 'sN', label: 'Lưu nháp', fs: 'L' },
    { from: 'sN', to: 'n5', dashed: true, fs: 'T', ts: 'L' },
    { from: 'n6', to: 's2', fs: 'B', ts: 'R' },
    { from: 's2', to: 'E' }
  ]
});
