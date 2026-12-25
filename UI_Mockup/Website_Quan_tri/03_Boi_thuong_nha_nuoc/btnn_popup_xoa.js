/* Popup Xác nhận xóa hồ sơ của các màn Nghiệp vụ quản lý nhà nước về công tác BTNN [MSG-CFM-SYS-001]
 * Dùng popup Xác nhận chung (../02_Bien_phap_bao_dam/bpbd_popup_xac_nhan.js) [POPUP-CFM-001], kiểu xóa: nút Hủy bỏ / Đồng ý.
 * Trang nạp bpbd_popup_xac_nhan.js trước tệp này.
 * Dùng: BTNN_POPUP_XOA.open('KT-BTNN-2026-001', function () { ...xóa... });
 */
(function (w) {
    // code: Mã hồ sơ hiển thị trong câu hỏi; module không có mã hồ sơ thì truyền rỗng -> câu chung "…xóa hồ sơ này không?"
    // ok: hàm chạy khi bấm Đồng ý
    function open(code, ok) {
        w.BpbdXacNhan.mo({
            noiDung: code ? 'Bạn có chắc chắn muốn xóa hồ sơ ' + code + ' không?' : 'Bạn có chắc chắn muốn xóa hồ sơ này không?',
            xoa: true,
            dongY: ok
        });
    }
    w.BTNN_POPUP_XOA = { open: open };
})(window);
