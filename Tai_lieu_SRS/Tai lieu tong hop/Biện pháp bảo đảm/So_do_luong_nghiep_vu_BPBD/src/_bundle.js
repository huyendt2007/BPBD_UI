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
// 04_Cung_cap_thong_tin_ban_sao.md - QT4.1 (buoc 1 - 6), QT4.2 (buoc 7 - 10), QT4.3 (buoc 11 - 16); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '04_1_yeu_cau_truc_tuyen', title: 'QT4.1. Yêu cầu cung cấp thông tin, bản sao trực tuyến - gửi, xử lý, trình ký',
  lanes: [{ name: 'Khách hàng' }, { name: 'Cán bộ xử lý', cols: 3 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, row: 1, type: 'step', num: 1, text: 'Gửi yêu cầu: cung cấp thông tin (01 tiêu chí); bản sao (Số đăng ký, Loại, Số lượng); bản sao kèm thông báo' },
    { id: 'dP', lane: 2, row: 1, type: 'decision', text: 'Phải nộp phí?' },
    { id: 'oP', lane: 2, row: 2, type: 'offpage', text: 'QT8.1. Thanh toán, đối soát', status: 'Chờ thanh toán' },
    { id: 'a2', lane: 2, row: 3, type: 'offpage', text: 'Từ QT8.1: thanh toán thành công' },
    { id: 'sC', lane: 2, row: 4, type: 'step', text: 'Hồ sơ tại Tab Hồ sơ chờ duyệt', status: 'Chờ duyệt', hl: true },
    { id: 'n2', lane: 1, col: 1, row: 5, type: 'step', num: 2, text: 'Xử lý hồ sơ (MH02): tự tra cứu theo tiêu chí / tra cứu hồ sơ gốc' },
    { id: 'dX', lane: 1, col: 1, row: 6, type: 'decision', text: 'Duyệt trước khi trình?' },
    { id: 'n3', lane: 1, col: 2, row: 7, type: 'step', num: 3, text: 'Duyệt chờ ký (MH02)', status: 'Duyệt chờ ký' },
    { id: 'dZ', lane: 1, col: 1, row: 8, type: 'decision', text: 'Trình ký hay Từ chối?' },
    { id: 'dY', lane: 1, col: 2, row: 8, type: 'decision', text: 'Thao tác tại Duyệt chờ ký?' },
    { id: 'n6', lane: 1, col: 0, row: 9, type: 'step', num: 6, text: 'Từ chối: Lý do, Xác nhận từ chối', status: 'Bị từ chối' },
    { id: 'n4', lane: 1, col: 1, row: 9, type: 'step', num: 4, text: 'Trình ký, chọn Lãnh đạo ký; sinh, khóa file theo loại hồ sơ', status: 'Chờ ký', w: 200 },
    { id: 'n5', lane: 1, col: 2, row: 9, type: 'step', num: 5, text: 'Hủy duyệt', status: 'Chờ duyệt' },
    { id: 'o6', lane: 1, col: 0, row: 10, type: 'offpage', text: 'QT8.2. Hoàn tiền' },
    { id: 'o4', lane: 1, col: 1, row: 10, type: 'offpage', text: 'QT4.3. Ký số / Ký duyệt' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'dP' },
    { from: 'dP', to: 'oP', label: 'Có', fs: 'B' },
    { from: 'dP', to: 'sC', label: 'Không', fs: 'L', ts: 'L' },
    { from: 'a2', to: 'sC' },
    { from: 'sC', to: 'n2', fs: 'B', ts: 'R' },
    { from: 'n2', to: 'dX' },
    { from: 'dX', to: 'n3', label: 'Có', fs: 'R', ts: 'T' },
    { from: 'dX', to: 'dZ', label: 'Không', fs: 'B' },
    { from: 'n3', to: 'dY' },
    { from: 'dY', to: 'dZ', label: 'Trình ký / Từ chối', fs: 'L', ts: 'R' },
    { from: 'dY', to: 'n5', label: 'Hủy duyệt', fs: 'B' },
    { from: 'n5', to: 'sC', dashed: true, fs: 'R', ts: 'B' },
    { from: 'dZ', to: 'n4', label: 'Trình ký', fs: 'B' },
    { from: 'dZ', to: 'n6', label: 'Từ chối', fs: 'L', ts: 'T' },
    { from: 'n4', to: 'o4' },
    { from: 'n6', to: 'o6' }
  ]
});
SPECS.push({
  id: '04_2_nhap_lieu_ho_so_giay', title: 'QT4.2. Yêu cầu cung cấp thông tin, bản sao - nhập liệu hồ sơ giấy',
  lanes: [{ name: 'Cán bộ xử lý', cols: 3 }, { name: 'Luồng / phân hệ khác' }],
  nodes: [
    { id: 'S', lane: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 1, row: 1, type: 'offpage', text: 'Từ QT2.1: hồ sơ giấy Chờ giải quyết' },
    { id: 'n7', lane: 0, col: 1, row: 1, type: 'step', num: 7, text: 'Tạo hồ sơ (MH03): thông tin: Người yêu cầu, tiêu chí; bản sao: Số đăng ký; Tra cứu', w: 190 },
    { id: 'dG', lane: 0, col: 1, row: 2, type: 'decision', text: 'Thao tác tiếp?' },
    { id: 'n8', lane: 0, col: 0, row: 3, type: 'step', num: 8, text: 'Từ chối (chỉ bản sao): Lý do, Xác nhận', status: 'Bị từ chối' },
    { id: 'n10', lane: 0, col: 1, row: 3, type: 'step', num: 10, text: 'Trình ký, chọn Lãnh đạo ký (bản sao: MH03a / MH03b)', status: 'Chờ ký' },
    { id: 'n9', lane: 0, col: 2, row: 3, type: 'step', num: 9, text: 'Duyệt chờ ký', status: 'Duyệt chờ ký' },
    { id: 'o8', lane: 0, col: 0, row: 4, type: 'offpage', text: 'QT2.2. Hoàn phí' },
    { id: 'o10', lane: 0, col: 1, row: 4, type: 'offpage', text: 'QT4.3. Ký số / Ký duyệt' },
    { id: 'o9', lane: 0, col: 2, row: 4, type: 'offpage', text: 'QT4.1 bước 4 - 6: thao tác tại Tab Hồ sơ duyệt chờ ký' },
    { id: 'nt', lane: 1, row: 3, type: 'note', text: 'Không qua Chờ duyệt, Chờ thanh toán; phí đã thu tại quầy' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'n7' },
    { from: 'n7', to: 'dG' },
    { from: 'dG', to: 'n8', label: 'Từ chối', fs: 'L', ts: 'T' },
    { from: 'dG', to: 'n10', label: 'Trình ký', fs: 'B' },
    { from: 'dG', to: 'n9', label: 'Duyệt chờ ký', fs: 'R', ts: 'T' },
    { from: 'n8', to: 'o8' },
    { from: 'n10', to: 'o10' },
    { from: 'n9', to: 'o9' }
  ]
});
SPECS.push({
  id: '04_3_ky_tra_ket_qua', title: 'QT4.3. Yêu cầu cung cấp thông tin, bản sao - ký số, ký duyệt, từ chối, trả lại, trả kết quả',
  lanes: [{ name: 'Cán bộ xử lý' }, { name: 'Lãnh đạo ký đã chọn', cols: 3 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 1, col: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'a1', lane: 1, col: 1, row: 1, type: 'offpage', text: 'Từ QT4.1, QT4.2: hồ sơ Chờ ký' },
    { id: 'dA', lane: 1, col: 1, row: 2, type: 'decision', text: 'Lãnh đạo xử lý?' },
    { id: 'n14', lane: 1, col: 0, row: 2, type: 'step', num: 14, text: 'Trả lại (MH05, chỉ hồ sơ giấy): Lý do trả lại', status: 'Bị trả lại' },
    { id: 'n13', lane: 1, col: 2, row: 2, type: 'step', num: 13, text: 'Từ chối (MH04, chỉ hồ sơ giấy): Lý do, Xác nhận', status: 'Bị từ chối' },
    { id: 'n15', lane: 0, row: 2, type: 'step', num: 15, text: 'Cập nhật (Tab Hồ sơ Bị trả lại): sửa, Tra cứu lại, Trình ký', status: 'Chờ ký' },
    { id: 'o15', lane: 0, row: 3, type: 'offpage', text: 'Về đầu QT4.3: hồ sơ Chờ ký, Lãnh đạo xử lý' },
    { id: 'sK', lane: 2, row: 2, type: 'step', text: 'Tạo khoản phải hoàn, thông báo kế toán', hl: true },
    { id: 'oH', lane: 2, row: 3, type: 'offpage', text: 'QT2.2. Hoàn phí' },
    { id: 'dT', lane: 1, col: 1, row: 3, type: 'decision', text: 'Loại hồ sơ?' },
    { id: 'n12', lane: 1, col: 0, row: 4, type: 'step', num: 12, text: 'Ký duyệt bản sao giấy (không ký số), xác nhận', status: 'Đã duyệt - chờ trả kết quả' },
    { id: 'n11', lane: 1, col: 1, row: 4, type: 'step', num: 11, text: 'Ký số (MH03): Kiểm tra chứng thư số, Ký số (01 / nhiều hồ sơ)' },
    { id: 'n16', lane: 0, row: 4, type: 'step', num: 16, text: 'Xác nhận trả kết quả bản sao giấy (MH05)', status: 'Hoàn thành' },
    { id: 'dK', lane: 1, col: 1, row: 5, type: 'decision', text: 'Ký thành công?' },
    { id: 'sH', lane: 2, row: 6, type: 'step', text: 'Đồng bộ trạng thái, file đã ký sang Website Khách hàng', status: 'Hoàn thành', hl: true },
    { id: 'E', lane: 2, row: 7, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'a1' },
    { from: 'a1', to: 'dA' },
    { from: 'dA', to: 'n14', label: 'Trả lại', fs: 'L' },
    { from: 'dA', to: 'n13', label: 'Từ chối', fs: 'R' },
    { from: 'dA', to: 'dT', label: 'Đồng ý', fs: 'B' },
    { from: 'n14', to: 'n15' },
    { from: 'n15', to: 'o15' },
    { from: 'n13', to: 'sK' },
    { from: 'sK', to: 'oH' },
    { from: 'dT', to: 'n11', label: 'Thông tin / bản sao điện tử', fs: 'B' },
    { from: 'dT', to: 'n12', label: 'Bản sao giấy', fs: 'L', ts: 'T' },
    { from: 'n12', to: 'n16' },
    { from: 'n16', to: 'E', fs: 'B', ts: 'L' },
    { from: 'n11', to: 'dK' },
    { from: 'dK', to: 'n11', label: 'Không: ký lại', dashed: true, fs: 'R', ts: 'R' },
    { from: 'dK', to: 'sH', label: 'Có', fs: 'B', ts: 'L' },
    { from: 'sH', to: 'E' }
  ]
});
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
// 06_Ma_so_su_dung_CSDL.md - QT6.1 (buoc 1 - 4), QT6.2 (so do trang thai); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '06_1_lap_cap_ma', title: 'QT6.1. Mã số sử dụng CSDL - Cán bộ lập yêu cầu, cấp mã',
  lanes: [{ name: 'Cán bộ nghiệp vụ', cols: 2 }, { name: 'Hệ thống' }],
  nodes: [
    { id: 'S', lane: 0, col: 1, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'n1', lane: 0, col: 1, row: 1, type: 'step', num: 1, text: 'Tạo mới yêu cầu (MH02): đối tượng, loại mã, phương thức' },
    { id: 'dS', lane: 0, col: 1, row: 2, type: 'decision', text: 'Lưu nháp hay Cấp mã?' },
    { id: 'n2', lane: 0, col: 0, row: 2, type: 'step', num: 2, text: 'Lưu nháp', status: 'Lưu nháp' },
    { id: 'dD', lane: 0, col: 0, row: 3, type: 'decision', text: 'Thao tác với yêu cầu nháp?' },
    { id: 'n4', lane: 0, col: 0, row: 4, type: 'step', num: 4, text: 'Xóa (MH07), xác nhận' },
    { id: 'E1', lane: 0, col: 0, row: 5, type: 'end', text: 'Kết thúc' },
    { id: 'n3', lane: 0, col: 1, row: 4, type: 'step', num: 3, text: 'Cấp mã (MH02)' },
    { id: 'sA', lane: 1, row: 4, type: 'step', text: 'Ngày cấp, Ngày hết hạn; ghi nhận đóng phí; email', status: 'Hoạt động', hl: true },
    { id: 'o2', lane: 1, row: 5, type: 'offpage', text: 'QT6.2. Vòng đời mã số' }
  ],
  edges: [
    { from: 'S', to: 'n1' },
    { from: 'n1', to: 'dS' },
    { from: 'dS', to: 'n2', label: 'Lưu nháp', fs: 'L' },
    { from: 'dS', to: 'n3', label: 'Cấp mã', fs: 'B' },
    { from: 'n2', to: 'dD' },
    { from: 'dD', to: 'n4', label: 'Xóa', fs: 'B' },
    { from: 'dD', to: 'n3', label: 'Sửa, Cấp mã', fs: 'R', ts: 'T' },
    { from: 'n4', to: 'E1' },
    { from: 'n3', to: 'sA' },
    { from: 'sA', to: 'o2' }
  ]
});
SPECS.push({
  id: '06_2_trang_thai_ma_so', title: 'QT6.2. Sơ đồ trạng thái yêu cầu và mã số sử dụng CSDL', stateDiagram: true,
  lanes: [{ name: 'Yêu cầu cấp mã', cols: 2 }, { name: 'Mã số', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'LN', lane: 0, col: 0, row: 1, type: 'step', text: 'Lưu nháp' },
    { id: 'CTT', lane: 0, col: 1, row: 1, type: 'step', text: 'Chờ thanh toán' },
    { id: 'BTC', lane: 0, col: 1, row: 3, type: 'step', text: 'Bị từ chối', hl: true },
    { id: 'HD', lane: 1, col: 0, row: 2, type: 'step', text: 'Hoạt động' },
    { id: 'KH', lane: 1, col: 1, row: 2, type: 'step', text: 'Khóa' },
    { id: 'HH', lane: 1, col: 0, row: 4, type: 'step', text: 'Hết hạn (mã thường xuyên)' },
    { id: 'DSD', lane: 1, col: 1, row: 4, type: 'step', text: 'Đã sử dụng (mã một lần)', hl: true },
    { id: 'nt', lane: 0, col: 0, row: 4, type: 'note', text: 'Ngưng sử dụng: SRS chưa đặc tả thao tác chuyển; trạng thái chỉ xem' }
  ],
  edges: [
    { from: 'S', to: 'LN', label: 'Cán bộ Lưu nháp' },
    { from: 'S', to: 'CTT', label: 'Khách hàng yêu cầu cấp mã' },
    { from: 'LN', to: 'HD', label: 'Cấp mã', fs: 'B', ts: 'L' },
    { from: 'CTT', to: 'HD', label: 'Thanh toán thành công / Kích hoạt', fs: 'B', ts: 'T' },
    { from: 'CTT', to: 'BTC', label: 'Từ chối', fs: 'R', ts: 'R' },
    { from: 'BTC', to: 'LN', label: 'Tạo bản sao (yêu cầu mới)', dashed: true, fs: 'L', ts: 'B' },
    { from: 'HD', to: 'KH', label: 'Khóa', fs: 'R', ts: 'L' },
    { from: 'KH', to: 'HD', label: 'Mở khóa', fs: 'T', ts: 'T' },
    { from: 'HD', to: 'HH', label: 'Qua ngày hết hạn' },
    { from: 'HH', to: 'HD', label: 'Gia hạn', fs: 'L', ts: 'L' },
    { from: 'HD', to: 'DSD', label: 'Tra cứu thành công', fs: 'B', ts: 'T' }
  ]
});
// 07_Nhan_du_lieu_co_quan_khac.md - QT7.1 (buoc 1 - 4), QT7.2 (buoc 5 - 6); so buoc khop cot STT cua Bang cac buoc
SPECS.push({
  id: '07_1_nhan_du_lieu', title: 'QT7.1. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - nhận từ Excel, thêm mới',
  lanes: [{ name: 'Người dùng nhận dữ liệu', cols: 2 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'dC', lane: 0, col: 0, row: 1, type: 'decision', text: 'Cách nhận?' },
    { id: 'n1', lane: 0, col: 0, row: 2, type: 'step', num: 1, text: 'Nhận từ Excel (MH02): Tải file mẫu, chọn tệp, tệp nén, công văn, Kiểm tra dữ liệu' },
    { id: 'n2', lane: 0, col: 1, row: 2, type: 'step', num: 2, text: 'Thêm mới (MH04): nhập, Lưu; cảnh báo chưa có hồ sơ gốc / trùng tài sản: Đồng ý' },
    { id: 's1', lane: 1, col: 0, row: 3, type: 'step', text: 'Kiểm tra từng hồ sơ; số liệu hợp lệ, lỗi; File kết quả khi có lỗi', hl: true },
    { id: 'd2', lane: 1, col: 0, row: 4, type: 'decision', text: 'Có hồ sơ hợp lệ?' },
    { id: 'n3', lane: 0, col: 1, row: 4, type: 'step', num: 3, text: 'Quay lại chọn tệp khác hoặc Hủy' },
    { id: 'n4', lane: 0, col: 0, row: 5, type: 'step', num: 4, text: 'Ghi nhận [N] hồ sơ, Đồng ý' },
    { id: 'sG', lane: 1, col: 0, row: 6, type: 'step', text: 'Ghi bản ghi; Mã lô LO-yyyy-xxxx (Nhận từ Excel); lịch sử', status: 'Hiệu lực', hl: true },
    { id: 'sT', lane: 1, col: 0, row: 7, type: 'step', text: 'Liên kết theo Số Giấy chứng nhận; tính lại tình trạng hồ sơ, tài sản', hl: true },
    { id: 'E', lane: 1, col: 1, row: 7, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'dC' },
    { from: 'dC', to: 'n1', label: 'Nhận từ Excel', fs: 'B' },
    { from: 'dC', to: 'n2', label: 'Thêm mới', fs: 'R', ts: 'T' },
    { from: 'n1', to: 's1', fs: 'B', ts: 'L' },
    { from: 's1', to: 'd2' },
    { from: 'd2', to: 'n3', label: 'Không', fs: 'L' },
    { from: 'n3', to: 'n1', dashed: true, fs: 'T', ts: 'R' },
    { from: 'd2', to: 'n4', label: 'Có', fs: 'B', ts: 'R' },
    { from: 'n4', to: 'sG', fs: 'B', ts: 'L' },
    { from: 'n2', to: 'sG', fs: 'R', ts: 'R' },
    { from: 'sG', to: 'sT' },
    { from: 'sT', to: 'E' }
  ]
});
SPECS.push({
  id: '07_2_sua_huy_ban_ghi', title: 'QT7.2. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - sửa, hủy bản ghi',
  lanes: [{ name: 'Người dùng nhận dữ liệu', cols: 2 }, { name: 'Hệ thống', cols: 2 }],
  nodes: [
    { id: 'S', lane: 0, col: 0, row: 0, type: 'start', text: 'Bắt đầu' },
    { id: 'dE', lane: 0, col: 0, row: 1, type: 'decision', text: 'Thao tác với bản ghi Hiệu lực?' },
    { id: 'n5', lane: 0, col: 0, row: 2, type: 'step', num: 5, text: 'Sửa (MH04): Lý do sửa, Lưu', status: 'Hiệu lực' },
    { id: 'n6', lane: 0, col: 1, row: 2, type: 'step', num: 6, text: 'Hủy bản ghi / Hủy bản ghi đã chọn (MH05): Lý do hủy' },
    { id: 'dV', lane: 1, col: 1, row: 2, type: 'decision', text: 'Đăng ký lần đầu còn bản ghi Hiệu lực khác?' },
    { id: 'sX', lane: 1, col: 1, row: 3, type: 'step', text: 'Báo lỗi, không hủy', hl: true },
    { id: 'sH', lane: 1, col: 0, row: 3, type: 'step', text: 'Lưu Lý do hủy', status: 'Đã hủy', hl: true },
    { id: 's5', lane: 1, col: 0, row: 4, type: 'step', text: 'Ghi lịch sử Sửa bản ghi hoặc Hủy bản ghi; tính lại tình trạng hồ sơ, tài sản', hl: true },
    { id: 'E', lane: 1, col: 1, row: 4, type: 'end', text: 'Kết thúc' }
  ],
  edges: [
    { from: 'S', to: 'dE' },
    { from: 'dE', to: 'n5', label: 'Sửa', fs: 'B' },
    { from: 'dE', to: 'n6', label: 'Hủy', fs: 'R', ts: 'T' },
    { from: 'n6', to: 'dV' },
    { from: 'dV', to: 'sX', label: 'Có', fs: 'B' },
    { from: 'dV', to: 'sH', label: 'Không', fs: 'L', ts: 'T' },
    { from: 'n5', to: 's5', fs: 'B', ts: 'L' },
    { from: 'sH', to: 's5' },
    { from: 's5', to: 'E' },
    { from: 'sX', to: 'E' }
  ]
});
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
