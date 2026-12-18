/* =====================================================================
   QUY TẮC FONT CHỮ VÀ CỠ CHỮ CHUNG - WEBSITE QUẢN TRỊ (18/12/2026)
   Căn cứ: kg/ui-mau/QUY_TAC_FONT_CHU.md (quy tắc đã duyệt), Tai_lieu_thiet_ke/De_xuat_Quy_tac_Font_chu.md (hiện trạng, căn cứ tham chiếu)

   Khi trang hiển thị (và mỗi khi trang vẽ thêm nội dung), quy đổi cỡ chữ,
   độ đậm của chữ giao diện về bộ quy tắc chung:
   - Cỡ chữ: 12 · 14 · 16 · 20 · 28 px; 11px chỉ cho số đếm trong chấm tròn.
       ≤ 12 → 12 | 12 < x < 15 → 14 | 15 – 17 → 16 | 17 < x ≤ 23 → 20 | 23 < x ≤ 34 → 28 | > 34 giữ nguyên
   - Ô bảng, tiêu đề cột, nhãn trường, ô nhập, nút: tối thiểu 14px.
   - Tiêu đề popup (trong lớp phủ nổi): 20px đậm 600; form hiển thị dạng trang: 20px đậm 700.
   - Tiêu đề khối: 16px đậm 600.
   - Độ đậm: ≥ 800 → 700; ≤ 300 → 400.
   - Font Arial, Helvetica, Segoe UI, Roboto, system-ui → Inter.
   Bỏ qua: vùng xem trước văn bản, biểu mẫu (Times New Roman), icon (Font Awesome),
   SVG, biểu đồ, chữ chạy kỹ thuật (monospace chỉ quy đổi cỡ, giữ font).
   Gỡ áp dụng: xóa 2 dòng nạp quy_tac_font_chu.css / .js trong <head> của trang.
   ===================================================================== */
(function () {
    'use strict';
    if (window.__QUY_TAC_FONT_CHU__) return;
    window.__QUY_TAC_FONT_CHU__ = true;

    var FONT_CHUNG = '"Inter", "Segoe UI", Roboto, Arial, sans-serif';
    var BO_QUA_THE = { SCRIPT: 1, STYLE: 1, LINK: 1, META: 1, NOSCRIPT: 1, BR: 1, HR: 1, IMG: 1, CANVAS: 1, IFRAME: 1, VIDEO: 1, AUDIO: 1, TEMPLATE: 1 };
    var VAI_TRO_TOI_THIEU_14 = 'td,th,label,input,select,textarea,button,.form-label,.form-control,.form-select,.btn,.page-btn';
    var VAI_TRO_TIEU_DE_POPUP = '.modal-title,.modal-header h1,.modal-header h2,.modal-header h3,.modal-header h4';
    var VAI_TRO_TIEU_DE_KHOI = '.section-title,.form-section-title';
    var LA_BADGE = '.badge,[class*="badge"],[class*="counter"]';
    var FONT_DOI = /^(arial|helvetica|helvetica neue|segoe ui|roboto|system-ui|-apple-system|blinkmacsystemfont|sans-serif|tahoma|verdana)$/;

    var vungBoQua = (typeof WeakSet === 'function') ? new WeakSet() : null;

    function quyDoiCo(v) {
        if (v > 34) return v;
        if (v > 23) return 28;
        if (v > 17) return 20;
        if (v >= 15) return 16;
        if (v > 12) return 14;
        return 12;
    }

    function laSoDem(el, v) {
        if (v > 11.5) return false;
        if (el.children.length) return false;
        return /^\s*\d{1,3}\+?\s*$/.test(el.textContent || '');
    }

    // Vùng văn bản chỉ tính từ dưới <body>: <html> mặc định của trình duyệt là Times New Roman
    function trongVungBoQua(el) {
        if (!vungBoQua) return false;
        for (var p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
            if (vungBoQua.has(p)) return true;
        }
        return false;
    }

    function khop(el, sel) {
        try { return el.matches(sel); } catch (e) { return false; }
    }

    // Popup thật nằm trong lớp phủ cố định (position: fixed); form hiển thị dạng trang thì tiêu đề là tiêu đề trang
    function trongLopPhu(el) {
        for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            if (window.getComputedStyle(p).position === 'fixed') return true;
        }
        return false;
    }

    function xuLy(goc, chiGoc) {
        if (!goc || goc.nodeType !== 1) return;
        if (trongVungBoQua(goc)) return;
        var ds = [goc];
        if (!chiGoc) {
            var con = goc.getElementsByTagName('*');
            for (var i = 0; i < con.length; i++) ds.push(con[i]);
        }

        var keHoach = [];
        var gocBoQua = null;
        for (var k = 0; k < ds.length; k++) {
            var el = ds[k];
            if (gocBoQua && gocBoQua.contains(el)) continue;
            gocBoQua = null;
            if (BO_QUA_THE[el.tagName]) continue;
            if (typeof SVGElement !== 'undefined' && el instanceof SVGElement) { gocBoQua = el; continue; }

            var cs = window.getComputedStyle(el);
            var hoFont = (cs.fontFamily || '').toLowerCase();
            if (hoFont.indexOf('times') >= 0) {
                if (el === document.body || el === document.documentElement) continue;
                if (vungBoQua) vungBoQua.add(el);
                gocBoQua = el;
                continue;
            }
            if (/awesome|icon|glyph|material symbols/.test(hoFont)) continue;

            var v = parseFloat(cs.fontSize);
            var w = parseInt(cs.fontWeight, 10) || 400;
            if (!v) continue;

            var coMoi = quyDoiCo(v);
            var damMoi = w >= 800 ? 700 : (w <= 300 ? 400 : w);

            if (laSoDem(el, v)) {
                coMoi = 11;
            } else if (khop(el, VAI_TRO_TIEU_DE_POPUP)) {
                coMoi = 20; damMoi = trongLopPhu(el) ? 600 : 700;
            } else if (khop(el, VAI_TRO_TIEU_DE_KHOI)) {
                coMoi = 16; damMoi = 600;
            } else if (coMoi < 14 && khop(el, VAI_TRO_TOI_THIEU_14) && !khop(el, LA_BADGE)) {
                coMoi = 14;
            }

            if (Math.abs(coMoi - v) > 0.01) keHoach.push([el, 'font-size', coMoi + 'px']);
            if (damMoi !== w) keHoach.push([el, 'font-weight', String(damMoi)]);

            var fontDau = hoFont.split(',')[0].replace(/["']/g, '').trim();
            if (FONT_DOI.test(fontDau)) keHoach.push([el, 'font-family', FONT_CHUNG]);
        }
        for (var j = 0; j < keHoach.length; j++) {
            keHoach[j][0].style.setProperty(keHoach[j][1], keHoach[j][2], 'important');
        }
    }

    // Nội dung trang vẽ thêm (bảng, popup, tab…) được quy đổi theo lô ở khung hình kế tiếp
    var hangCho = [];      // phần tử mới thêm: quy đổi cả nhánh
    var hangChoMot = [];   // phần tử đổi chữ: chỉ quy đổi chính nó
    var daHen = false;
    function henXuLy() {
        if (daHen) return;
        daHen = true;
        (window.requestAnimationFrame || setTimeout)(function () {
            daHen = false;
            var lo = hangCho, loMot = hangChoMot;
            hangCho = []; hangChoMot = [];
            var daXuLy = (typeof Set === 'function') ? new Set() : null;
            for (var i = 0; i < lo.length; i++) {
                var n = lo[i];
                if (!n.isConnected) continue;
                if (daXuLy) {
                    var trung = false;
                    for (var p = n; p; p = p.parentElement) { if (daXuLy.has(p)) { trung = true; break; } }
                    if (trung) continue;
                    daXuLy.add(n);
                }
                xuLy(n, false);
            }
            for (var m = 0; m < loMot.length; m++) {
                if (loMot[m].isConnected && !(daXuLy && daXuLy.has(loMot[m]))) xuLy(loMot[m], true);
            }
        });
    }

    function batDau() {
        xuLy(document.body, false);
        if (typeof MutationObserver !== 'function') return;
        new MutationObserver(function (bienDong) {
            for (var i = 0; i < bienDong.length; i++) {
                // Đổi class (ví dụ khối tìm kiếm được gắn class chuẩn hóa) có thể đổi cỡ chữ cả nhánh
                if (bienDong[i].type === 'attributes') {
                    if (bienDong[i].target.nodeType === 1) hangCho.push(bienDong[i].target);
                    continue;
                }
                var them = bienDong[i].addedNodes;
                // Khối <style>, <link> chèn vào thân trang đổi kiểu của cả trang: quy đổi lại cả trang
                if (bienDong[i].target && bienDong[i].target.tagName === 'STYLE') { hangCho.push(document.body); continue; }
                for (var j = 0; j < them.length; j++) {
                    var n = them[j];
                    if (n.tagName === 'STYLE' || n.tagName === 'LINK') {
                        if (n.tagName === 'LINK') n.addEventListener('load', function () { hangCho.push(document.body); henXuLy(); });
                        hangCho.push(document.body);
                        continue;
                    }
                    if (n.nodeType === 1) hangCho.push(n);
                    else if (n.nodeType === 3 && n.parentElement) hangChoMot.push(n.parentElement);
                }
            }
            if (hangCho.length || hangChoMot.length) henXuLy();
        }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

        // Script của trang chèn thêm khối <style>, <link> vào <head> sau khi trang hiển thị
        // (ví dụ bpbd_dong_bo_giao_dien.js, admin-ui-standardizer.js) thì quy đổi lại cả trang
        function quetLai() { hangCho.push(document.body); henXuLy(); }
        if (document.head) {
            new MutationObserver(function (bienDong) {
                var co = false;
                for (var i = 0; i < bienDong.length; i++) {
                    var them = bienDong[i].addedNodes || [];
                    for (var j = 0; j < them.length; j++) {
                        if (them[j].tagName === 'LINK') them[j].addEventListener('load', quetLai);
                    }
                    co = true;
                }
                if (co) quetLai();
            }).observe(document.head, { childList: true, subtree: true, characterData: true });
        }
        // Tệp kiểu nạp chậm, font web nạp xong
        window.addEventListener('load', quetLai);
        // Phần tử có hiệu ứng chuyển động (transition) đổi cỡ chữ, độ đậm: lúc quy đổi mới đọc được giá trị giữa chừng,
        // nên kiểm lại khi hiệu ứng kết thúc
        document.addEventListener('transitionend', function (ev) {
            if (/^font/.test(ev.propertyName || '') && ev.target && ev.target.nodeType === 1) {
                hangChoMot.push(ev.target);
                henXuLy();
            }
        }, true);
    }

    window.QuyTacFontChu = { xuLy: xuLy, quyDoiCo: quyDoiCo };

    if (document.body) batDau();
    else document.addEventListener('DOMContentLoaded', batDau);
})();
