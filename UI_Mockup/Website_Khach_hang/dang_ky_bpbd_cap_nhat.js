/*
 * dang_ky_bpbd_cap_nhat.js - Chế độ Cập nhật hồ sơ (mở từ màn Danh sách yêu cầu đã đăng ký)
 * Dùng chung cho 3 màn nhập liệu Website Khách hàng: Đăng ký mới (UC024), Đăng ký thay đổi (UC025), Xóa đăng ký (UC026).
 *
 * Cách mở chế độ Cập nhật: thêm tham số URL vào màn nhập liệu
 *   ?mode=edit&id=<Số đăng ký/Mã hồ sơ>&status=<Trạng thái hồ sơ>
 *   VD: dang_ky_bpbd_main.html?mode=edit&id=HS-2026-0001&status=Lưu nháp
 *   - status: trạng thái hồ sơ (mặc định "Lưu nháp" khi không truyền).
 *   - Có thể dùng regNum thay cho id.
 * Quy tắc hiển thị nút (theo SRS):
 *   - Cập nhật, Hủy: chỉ khi hồ sơ ở trạng thái Lưu nháp.
 *   - Ở chế độ Cập nhật, ẩn các nút của luồng nộp mới (Quay lại, Lưu nháp, Tiếp tục).
 */
(function () {
    'use strict';
    var qs = new URLSearchParams(window.location.search);
    var isEdit = qs.get('mode') === 'edit';
    var maHoSo = qs.get('id') || qs.get('regNum') || '';
    var chuanHoa = function (s) {
        return String(s || '').normalize('NFC').trim().toLowerCase();
    };
    var trangThai = qs.get('status') || 'Lưu nháp';
    var tt = chuanHoa(trangThai);
    var laTrangThai = function (ds) {
        return ds.some(function (x) { return chuanHoa(x) === tt; });
    };
    var hienCapNhat = isEdit && laTrangThai(['Lưu nháp', 'luu_nhap']);
    var hienHuy = isEdit && laTrangThai(['Lưu nháp', 'luu_nhap']);

    var THONG_BAO_THANH_CONG = 'Cập nhật thông tin hồ sơ thành công.';

    var cuaSoCha = function () {
        try {
            if (window.top !== window.self && typeof window.top.showScreen === 'function') return window.top;
        } catch (e) { /* khác nguồn */ }
        return null;
    };

    var veDanhSach = function () {
        var cha = cuaSoCha();
        if (cha) {
            cha.showScreen('registered-requests');
            return true;
        }
        return false;
    };

    var thongBao = function (msg) {
        var cha = cuaSoCha();
        if (cha && typeof cha.showToast === 'function') {
            cha.showToast(msg, 'success');
        } else {
            alert(msg);
        }
    };

    var api = {
        isEdit: isEdit,
        maHoSo: maHoSo,
        trangThai: trangThai,
        hienCapNhat: hienCapNhat,
        hienHuy: hienHuy,
        THONG_BAO_THANH_CONG: THONG_BAO_THANH_CONG,
        /*
         * opts: {
         *   footer: phần tử thanh nút cuối màn hình,
         *   an: [các phần tử ẩn khi Cập nhật],
         *   nhan: { huy: 'HỦY', capNhat: 'CẬP NHẬT' },
         *   lopNut: { huy: 'btn btn-outline-primary', capNhat: 'btn btn-primary' },
         *   noiDat: phần tử chứa nút (mặc định footer),
         *   onCapNhat: hàm kiểm tra dữ liệu và gọi CapNhatHoSoKH.hoanTat() khi hợp lệ
         * }
         */
        init: function (opts) {
            if (!isEdit || !opts || !opts.footer) return;
            document.body.classList.add('che-do-cap-nhat');
            (opts.an || []).forEach(function (el) { if (el) el.style.display = 'none'; });
            var noiDat = opts.noiDat || opts.footer;
            var nhan = opts.nhan || {};
            var lop = opts.lopNut || {};
            if (hienHuy) {
                var btnHuy = document.createElement('button');
                btnHuy.type = 'button';
                btnHuy.id = 'btnHuyCapNhat';
                btnHuy.className = lop.huy || 'btn btn-outline-primary';
                btnHuy.innerHTML = nhan.huy || 'HỦY';
                btnHuy.addEventListener('click', api.huy);
                noiDat.appendChild(btnHuy);
            }
            if (hienCapNhat) {
                var btnCapNhat = document.createElement('button');
                btnCapNhat.type = 'button';
                btnCapNhat.id = 'btnCapNhatHoSo';
                btnCapNhat.className = lop.capNhat || 'btn btn-primary';
                btnCapNhat.innerHTML = nhan.capNhat || 'CẬP NHẬT';
                btnCapNhat.addEventListener('click', function () {
                    if (typeof opts.onCapNhat === 'function') opts.onCapNhat();
                });
                noiDat.appendChild(btnCapNhat);
            }
        },
        // Lưu cập nhật thành công: thông báo và quay về Danh sách yêu cầu đã đăng ký
        hoanTat: function () {
            api.daCapNhat = true;
            thongBao(THONG_BAO_THANH_CONG);
            veDanhSach();
        },
        // Hủy: đóng màn Cập nhật, về Danh sách yêu cầu đã đăng ký, không lưu
        huy: function () {
            api.daHuy = true;
            if (!veDanhSach()) {
                if (window.history.length > 1) window.history.back();
            }
        }
    };
    window.CapNhatHoSoKH = api;
})();
