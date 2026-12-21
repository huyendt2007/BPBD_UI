/* =====================================================================
   POPUP XÁC NHẬN DÙNG CHUNG - WEBSITE KHÁCH HÀNG
   Cùng giao diện với Popup Xác nhận của Bồi thường nhà nước (quan_ly_boi_thuong.html: confirmIsDelete,
   showConfirmModal, khung #customConfirmOverlay) và quy tắc 25 của skill /tao-ui:
   - Kiểu thường: icon dấu hỏi màu xanh, tiêu đề chữ đen đậm (mặc định «Xác nhận» hoặc tiêu đề riêng của thao tác),
     câu hỏi chữ Nội dung. Nút «Hủy bỏ» viền xanh bên trái, nút «Đồng ý» nền xanh (màu nút chính «Tìm kiếm»
     của Website khách hàng) bên phải. Không có dấu ×.
   - Kiểu xóa: tiêu đề hoặc câu hỏi là thao tác xóa, gỡ tệp (hoặc options.danger = true): icon chấm than,
     tiêu đề và nút «Đồng ý» màu đỏ, tiêu đề mặc định «Xác nhận xóa».
   - Nhãn nút luôn «Hủy bỏ» / «Đồng ý». «Hủy bỏ» (hoặc phím Esc) đóng popup, không làm gì; «Đồng ý» thực hiện thao tác.
   - Cỡ chữ theo kg/ui-mau/QUY_TAC_FONT_CHU.md: tiêu đề 20px đậm 600, câu hỏi 14px, nút 14px đậm 600.
   Cách gọi: khXacNhan(cauHoi, khiDongY, { title, danger, chiTiet: [[nhãn, giá trị], ...], khiHuy })
   Popup xác nhận có thêm ô nhập (ví dụ MH04 Quản lý tài khoản trực thuộc) dùng cùng các lớp CSS:
   confirm-modal-container (thêm cfm-co-o-nhap), confirm-modal-header, confirm-modal-body, confirm-modal-footer,
   is-danger, cfm-btn, cfm-no, cfm-yes.
   Đây là bản khXacNhan duy nhất của Website khách hàng: tệp này ghi đè khXacNhan của kh_hop_thoai.js
   (kh_hop_thoai.js vẫn giữ việc thay alert()). Tham số thứ ba nhận cả chuỗi, coi là tiêu đề.
   ===================================================================== */
(function () {
    'use strict';
    if (window.khXacNhan && window.khXacNhan.__chung) return;

    var CSS = [
        '.confirm-modal-overlay{position:fixed;left:0;top:0;width:100%;height:100%;background-color:rgba(0,0,0,0.4);display:none;align-items:center;justify-content:center;z-index:10000;padding:16px;box-sizing:border-box;opacity:0;transition:opacity .2s ease-out;}',
        '.confirm-modal-overlay.visible{opacity:1;}',
        '.confirm-modal-container{background-color:#fff;border-radius:8px;width:420px;max-width:100%;box-shadow:0 20px 25px -5px rgba(0,0,0,0.1),0 10px 10px -5px rgba(0,0,0,0.04);border:1px solid #E2E8F0;overflow:hidden;font-family:inherit;text-align:left;box-sizing:border-box;}',
        '.confirm-modal-overlay .confirm-modal-container{transform:scale(0.95);transition:transform .2s ease-out;}',
        '.confirm-modal-overlay.visible .confirm-modal-container{transform:scale(1);}',
        '.confirm-modal-container.cfm-co-o-nhap{width:520px;display:flex;flex-direction:column;max-height:90vh;}',
        '.confirm-modal-container .confirm-modal-header{display:flex;align-items:center;gap:10px;margin:0;padding:16px 20px;background-color:#fff;border-bottom:1px solid #E2E8F0;color:#1E293B;font-size:16px;font-weight:600;line-height:24px;flex-shrink:0;}',
        '.confirm-modal-container .confirm-modal-header i{color:#1E3A8A;font-size:22px;flex-shrink:0;}',
        '.confirm-modal-container.is-danger .confirm-modal-header,.confirm-modal-container.is-danger .confirm-modal-header i{color:#DC2626;}',
        '.confirm-modal-container .confirm-modal-body{padding:20px;font-size:14px;font-weight:400;color:#334155;line-height:1.5;overflow-wrap:anywhere;}',
        '.confirm-modal-container.cfm-co-o-nhap .confirm-modal-body{overflow-y:auto;flex:1 1 auto;}',
        '.confirm-modal-body .cfm-cau-hoi{white-space:pre-line;}',
        '.confirm-modal-body .cfm-chi-tiet{margin-top:6px;}',
        '.confirm-modal-body .cfm-chi-tiet strong{font-weight:600;color:#1E293B;}',
        '.confirm-modal-container .confirm-modal-footer{display:flex;justify-content:flex-end;align-items:center;gap:10px;padding:12px 20px;background-color:#fff;border-top:1px solid #E2E8F0;flex-shrink:0;}',
        '.confirm-modal-footer .cfm-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:88px;margin:0;padding:7px 16px;border-radius:6px;font-family:inherit;font-size:14px;font-weight:400;line-height:1.4;text-transform:none;cursor:pointer;box-shadow:none;transition:none;}',
        '.confirm-modal-footer .cfm-no{background-color:#fff;color:#1E3A8A;border:1px solid #1E3A8A;}',
        '.confirm-modal-footer .cfm-no:hover{background-color:#EFF6FF;}',
        '.confirm-modal-footer .cfm-yes{background-color:#1E3A8A;color:#fff;border:1px solid #1E3A8A;}',
        '.confirm-modal-footer .cfm-yes:hover{filter:brightness(1.12);}',
        '.confirm-modal-container.is-danger .confirm-modal-footer .cfm-yes{background-color:#DC2626;border-color:#DC2626;}',
        '.confirm-modal-footer .cfm-btn:focus-visible{outline:2px solid #93C5FD;outline-offset:2px;}'
    ].join('\n');

    // Popup xóa: tiêu đề hoặc câu hỏi có chữ «xóa», «gỡ» (giống confirmIsDelete của Bồi thường nhà nước)
    var CFM_XOA = /(^|[\s"'(«])(xóa|gỡ)(?=[\s"'.,?:)»]|$)/i;
    function confirmIsDelete(message, options) {
        options = options || {};
        if (options.danger === true) return true;
        if (options.danger === false) return false;
        return CFM_XOA.test(options.title || '') || CFM_XOA.test(String(message || ''));
    }

    function napCss() {
        if (document.getElementById('khPopupXacNhanCss')) return;
        var st = document.createElement('style');
        st.id = 'khPopupXacNhanCss';
        st.textContent = CSS;
        (document.head || document.documentElement).appendChild(st);
    }

    var khung = null, dangChoDongY = null, dangChoHuy = null, oTruoc = null;

    function dungKhung() {
        if (khung && document.body.contains(khung)) return khung;
        napCss();
        khung = document.createElement('div');
        khung.id = 'customConfirmOverlay';
        khung.className = 'confirm-modal-overlay';
        khung.setAttribute('role', 'dialog');
        khung.setAttribute('aria-modal', 'true');
        khung.setAttribute('aria-labelledby', 'customConfirmTitle');
        khung.innerHTML =
            '<div class="confirm-modal-container">' +
            '<div class="confirm-modal-header"><i class="fa-solid fa-circle-question" id="customConfirmIcon"></i> <span id="customConfirmTitle">Xác nhận</span></div>' +
            '<div class="confirm-modal-body"><div class="cfm-cau-hoi" id="customConfirmMessage"></div><div id="customConfirmDetail"></div></div>' +
            '<div class="confirm-modal-footer">' +
            '<button type="button" class="cfm-btn cfm-no" id="customConfirmBtnNo">Hủy bỏ</button>' +
            '<button type="button" class="cfm-btn cfm-yes" id="customConfirmBtnYes">Đồng ý</button>' +
            '</div></div>';
        document.body.appendChild(khung);
        khung.querySelector('#customConfirmBtnNo').addEventListener('click', function () { closeConfirmModal(false); });
        khung.querySelector('#customConfirmBtnYes').addEventListener('click', function () { closeConfirmModal(true); });
        document.addEventListener('keydown', function (e) {
            if ((e.key === 'Escape' || e.key === 'Esc') && khung && khung.classList.contains('visible')) {
                e.preventDefault();
                closeConfirmModal(false);
            }
        }, true);
        return khung;
    }

    // Trang nằm trong khung (iframe) cao hơn khung nhìn của trang cha: đặt lớp phủ vào phần khung đang nhìn thấy
    function vungNhin() {
        try {
            if (window.self !== window.top && window.frameElement && window.parent) {
                var cha = window.parent;
                var r = window.frameElement.getBoundingClientRect();
                var dau = cha.document.querySelector('.sticky-header-container');
                var dayDau = dau ? Math.max(0, dau.getBoundingClientRect().bottom) : 0;
                var tren = Math.max(r.top, dayDau, 0);
                var duoi = Math.min(r.bottom, cha.innerHeight);
                if (duoi > tren) {
                    var top = Math.max(0, tren - r.top);
                    return { top: top + 'px', height: Math.max(240, Math.min(window.innerHeight - top, duoi - tren)) + 'px' };
                }
            }
        } catch (e) { /* khác nguồn: dùng cả khung nhìn của trang */ }
        return { top: '', height: '' };
    }

    function showConfirmModal(message, callback, options) {
        if (typeof options === 'string') options = { title: options };
        options = options || {};
        var ov = dungKhung();
        var danger = confirmIsDelete(message, options);
        ov.querySelector('.confirm-modal-container').classList.toggle('is-danger', danger);
        ov.querySelector('#customConfirmIcon').className = danger ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-question';
        ov.querySelector('#customConfirmTitle').textContent = options.title || (danger ? 'Xác nhận xóa' : 'Xác nhận');
        ov.querySelector('#customConfirmMessage').textContent = String(message || '');
        var ct = ov.querySelector('#customConfirmDetail');
        ct.innerHTML = '';
        (options.chiTiet || []).forEach(function (dong) {
            var d = document.createElement('div');
            d.className = 'cfm-chi-tiet';
            var nhan = document.createElement('span');
            nhan.textContent = dong[0];
            var gt = document.createElement('strong');
            gt.textContent = dong[1] == null ? '' : String(dong[1]);
            d.appendChild(nhan);
            d.appendChild(document.createTextNode(' '));
            d.appendChild(gt);
            ct.appendChild(d);
        });
        dangChoDongY = typeof callback === 'function' ? callback : null;
        dangChoHuy = typeof options.khiHuy === 'function' ? options.khiHuy : null;
        var v = vungNhin();
        ov.style.top = v.top;
        ov.style.height = v.height;
        oTruoc = document.activeElement;
        ov.style.display = 'flex';
        setTimeout(function () {
            ov.classList.add('visible');
            var nut = ov.querySelector(danger ? '#customConfirmBtnNo' : '#customConfirmBtnYes');
            if (nut) nut.focus();
        }, 10);
    }

    function closeConfirmModal(result) {
        if (!khung) return;
        var ov = khung;
        var dongY = dangChoDongY, huy = dangChoHuy;
        dangChoDongY = null;
        dangChoHuy = null;
        ov.classList.remove('visible');
        setTimeout(function () {
            // Chỉ ẩn khung; giao diện được đặt lại ở lần mở sau
            if (!ov.classList.contains('visible')) ov.style.display = 'none';
        }, 200);
        if (oTruoc && typeof oTruoc.focus === 'function') { try { oTruoc.focus(); } catch (e) { /* bỏ qua */ } }
        if (result) { if (dongY) dongY(); }
        else if (huy) huy();
    }

    window.khConfirmIsDelete = confirmIsDelete;
    showConfirmModal.__chung = true;
    window.khXacNhan = showConfirmModal;
    window.khDongXacNhan = closeConfirmModal;

    // Nạp CSS ngay để popup xác nhận viết sẵn trong trang (ví dụ MH04) dùng được các lớp dùng chung
    napCss();
})();
