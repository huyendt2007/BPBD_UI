/* =====================================================================
   POPUP XÁC NHẬN DÙNG CHUNG - WEBSITE QUẢN TRỊ, PHÂN HỆ BIỆN PHÁP BẢO ĐẢM
   Cùng giao diện Popup Xác nhận của phân hệ Bồi thường nhà nước (quan_ly_boi_thuong.html: showConfirmModal).
   - Kiểu thường: icon dấu hỏi (fa-circle-question) màu xanh, tiêu đề chữ đen đậm (mặc định "Xác nhận").
   - Kiểu xóa: icon cảnh báo (fa-circle-exclamation), tiêu đề và nút "Đồng ý" màu đỏ (mặc định "Xác nhận xóa").
     Popup là kiểu xóa khi tiêu đề hoặc nội dung là thao tác xóa, gỡ tệp; nơi gọi có thể chỉ định bằng tuyChon.xoa.
   - Luôn 02 nút: "Hủy bỏ" (viền xanh, bên trái) đóng popup, không làm gì;
     "Đồng ý" (nền xanh, cùng màu nút "Tìm kiếm", bên phải) đóng popup rồi thực hiện thao tác. Không có dấu ×. Phím Esc tương đương "Hủy bỏ".
   - Cỡ chữ theo Quy tắc font chữ (kg/ui-mau/QUY_TAC_FONT_CHU.md): tiêu đề 16px đậm 600, nội dung 14px, nút 14px chữ thường, icon 22px.
   Cách gọi:
     BpbdXacNhan.mo({ tieuDe, noiDung | html, xoa, dongY, huy, rong, truocDongY })
     bpbdXacNhan(noiDung, dongY, { tieuDe, html, xoa, huy, rong })
   ===================================================================== */
(function (global) {
    'use strict';
    if (global.BpbdXacNhan) return;

    // Thao tác xóa, gỡ (giống confirmIsDelete của BTNN): "xóa", "gỡ" đứng riêng thành từ
    var XOA = /(^|[\s"'(«])(xóa|gỡ)(?=[\s"'.,?:)»]|$)/i;
    var CSS = [
        '.bpbd-cfm-ov{position:fixed;inset:0;background:rgba(0,0,0,.4);display:none;align-items:center;justify-content:center;z-index:15000;opacity:0;transition:opacity .2s ease-out}',
        '.bpbd-cfm-ov.hien{opacity:1}',
        '.bpbd-cfm-box{background:#fff;border-radius:8px;width:420px;max-width:92vw;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 10px 10px -5px rgba(0,0,0,.04);transform:scale(.9);transition:transform .2s ease-out;font-family:var(--font-family-base,Arial,Helvetica,sans-serif);text-align:left}',
        '.bpbd-cfm-ov.hien .bpbd-cfm-box{transform:scale(1)}',
        '.bpbd-cfm-h{display:flex;align-items:center;gap:10px;padding:16px 20px;background:#fff;border-bottom:1px solid #E2E8F0;color:#1e293b;font-size:16px;font-weight:600;line-height:24px;margin:0}',
        '.bpbd-cfm-h i{color:#1e3a8a;font-size:22px;flex:0 0 auto}',
        '.bpbd-cfm-b{padding:20px;font-size:14px;font-weight:400;color:#334155;line-height:1.5;overflow:auto;white-space:normal;word-break:break-word}',
        '.bpbd-cfm-b.chu{white-space:pre-line}',
        '.bpbd-cfm-b p{margin:0 0 8px}.bpbd-cfm-b p:last-child{margin-bottom:0}',
        '.bpbd-cfm-b ul{margin:4px 0 10px 18px;padding:0}.bpbd-cfm-b li{margin-bottom:4px}',
        '.bpbd-cfm-f{display:flex;justify-content:flex-end;gap:10px;padding:12px 20px;background:#fff;border-top:1px solid #E2E8F0}',
        '.bpbd-cfm-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:88px;padding:7px 16px;border-radius:6px;font-family:inherit;font-size:14px;font-weight:400;line-height:normal;cursor:pointer;box-shadow:none;text-transform:none;margin:0}',
        '.bpbd-cfm-no{background:#fff;color:#1e3a8a;border:1px solid #1e3a8a}',
        '.bpbd-cfm-no:hover{background:#eff6ff}',
        '.bpbd-cfm-yes{background:#1e3a8a;color:#fff;border:1px solid #1e3a8a}',
        '.bpbd-cfm-yes:hover{filter:brightness(1.12)}',
        '.bpbd-cfm-box.is-danger .bpbd-cfm-h,.bpbd-cfm-box.is-danger .bpbd-cfm-h i{color:#dc2626}',
        '.bpbd-cfm-box.is-danger .bpbd-cfm-yes{background:#dc2626;border-color:#dc2626}'
    ].join('\n');

    var ov = null, dangMo = null;

    function chuTron(s) {
        return String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function laXoa(tieuDe, noiDung) {
        return XOA.test(chuTron(tieuDe)) || XOA.test(chuTron(noiDung));
    }

    function dung() {
        if (ov) return ov;
        if (!document.getElementById('bpbdCfmCss')) {
            var st = document.createElement('style');
            st.id = 'bpbdCfmCss';
            st.textContent = CSS;
            document.head.appendChild(st);
        }
        ov = document.createElement('div');
        ov.id = 'bpbdCfmOverlay';
        ov.className = 'bpbd-cfm-ov';
        ov.innerHTML = '<div class="bpbd-cfm-box" role="dialog" aria-modal="true" aria-labelledby="bpbdCfmTitle">' +
            '<div class="bpbd-cfm-h"><i class="fa-solid fa-circle-question" id="bpbdCfmIcon"></i><span id="bpbdCfmTitle">Xác nhận</span></div>' +
            '<div class="bpbd-cfm-b" id="bpbdCfmMessage"></div>' +
            '<div class="bpbd-cfm-f">' +
            '<button type="button" class="bpbd-cfm-btn bpbd-cfm-no" id="bpbdCfmBtnNo">Hủy bỏ</button>' +
            '<button type="button" class="bpbd-cfm-btn bpbd-cfm-yes" id="bpbdCfmBtnYes">Đồng ý</button>' +
            '</div></div>';
        document.body.appendChild(ov);
        ov.querySelector('#bpbdCfmBtnNo').addEventListener('click', function () { dong(false); });
        ov.querySelector('#bpbdCfmBtnYes').addEventListener('click', function () { dong(true); });
        // Esc tương đương Hủy bỏ; chặn lan truyền để không đóng luôn popup, màn hình phía sau
        window.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape' || !dangMo) return;
            e.preventDefault(); e.stopImmediatePropagation(); dong(false);
        }, true);
        return ov;
    }

    function dong(dongY) {
        if (!ov) return;
        // Popup có ô bắt buộc (ví dụ Lý do hủy): truocDongY trả về false thì giữ popup để người dùng nhập tiếp
        if (dongY && dangMo && typeof dangMo.truocDongY === 'function' && dangMo.truocDongY() === false) return;
        var tc = dangMo;
        dangMo = null;
        ov.classList.remove('hien');
        setTimeout(function () { if (!dangMo) ov.style.display = 'none'; }, 200);
        if (!tc) return;
        if (dongY) { if (typeof tc.dongY === 'function') tc.dongY(); }
        else if (typeof tc.huy === 'function') tc.huy();
    }

    // tuyChon: { tieuDe, noiDung (chữ thường), html (nội dung HTML), xoa (true/false, bỏ trống thì tự nhận), dongY, huy, rong,
    //            truocDongY (kiểm ô bắt buộc trong nội dung; trả về false thì không đóng popup) }
    function mo(tuyChon) {
        tuyChon = tuyChon || {};
        dung();
        var coHtml = tuyChon.html != null;
        var noiDung = coHtml ? tuyChon.html : tuyChon.noiDung;
        var xoa = tuyChon.xoa === true || (tuyChon.xoa !== false && laXoa(tuyChon.tieuDe, noiDung));
        var box = ov.querySelector('.bpbd-cfm-box');
        box.classList.toggle('is-danger', xoa);
        box.style.width = tuyChon.rong ? (typeof tuyChon.rong === 'number' ? tuyChon.rong + 'px' : tuyChon.rong) : '';
        ov.querySelector('#bpbdCfmIcon').className = xoa ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-question';
        ov.querySelector('#bpbdCfmTitle').textContent = tuyChon.tieuDe || (xoa ? 'Xác nhận xóa' : 'Xác nhận');
        var msg = ov.querySelector('#bpbdCfmMessage');
        msg.classList.toggle('chu', !coHtml);
        if (coHtml) msg.innerHTML = noiDung; else msg.textContent = noiDung == null ? '' : String(noiDung);
        dangMo = { dongY: tuyChon.dongY, huy: tuyChon.huy, truocDongY: tuyChon.truocDongY };
        ov.style.display = 'flex';
        setTimeout(function () { ov.classList.add('hien'); }, 10);
        return { dong: function () { dong(false); } };
    }

    global.BpbdXacNhan = { mo: mo, dong: function () { dong(false); }, laXoa: laXoa };
    global.bpbdXacNhan = function (noiDung, dongY, tuyChon) {
        tuyChon = tuyChon || {};
        var o = {};
        for (var k in tuyChon) if (Object.prototype.hasOwnProperty.call(tuyChon, k)) o[k] = tuyChon[k];
        if (o.html == null) o.noiDung = noiDung;
        o.dongY = dongY;
        return mo(o);
    };
})(window);
