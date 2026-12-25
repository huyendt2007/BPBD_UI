/* =====================================================================
   QUY TẮC FONT CHỮ VÀ CỠ CHỮ CHUNG - NỀN ANT DESIGN v6 (18/12/2026, chuyển nền Ant Design 21/12/2026)
   Căn cứ: kg/ui-mau/QUY_TAC_FONT_CHU.md (quy tắc đã duyệt), kg/ui-mau/NEN_ANT_DESIGN.md (giá trị của Ant Design)

   Khi trang hiển thị (và mỗi khi trang vẽ thêm nội dung), quy đổi cỡ chữ,
   độ đậm của chữ giao diện về bộ quy tắc chung:
   - Cỡ chữ: 12 · 14 · 16 · 20 · 24 px (fontSizeSM, fontSize, fontSizeLG, fontSizeHeading4, fontSizeHeading3).
       < 15 → 14 | 15 – 17 → 16 | > 17 → 20 | chữ chỉ gồm số (số liệu, số tiền, giờ) > 19 → 24 đậm 400 (Statistic)
   - 12px chỉ giữ ở nhãn trạng thái (Tag), số đếm (Badge), nhãn có nền bo tròn; chữ khác lên 14.
       Ngoại lệ (21/12/2026): chữ phụ dưới nhãn trạng thái trong ô cột «Trạng thái» của bảng (nhãn Loại trình)
       đang ≤ 12,5px thì giữ 12px (fontSizeSM), không lên 14; độ đậm giữ theo quy tắc chung (400 hoặc 600).
       Số trang của phân trang là nút, lên 14.
   - Tiêu đề popup (trong lớp phủ nổi): 16px đậm 600; tiêu đề trang: 20px đậm 600;
     tiêu đề khối, tiêu đề h3 trở xuống lớn hơn 17px: 16px đậm 600.
   - Khối tên hệ thống (biểu tượng và tên Cục ở đầu menu trái, tên cổng ở đầu trang Website khách hàng)
     không phải tiêu đề trang: tên theo thang chung (13px → 14, 16px → 16); chữ phụ ≤ 12,5px ở đầu menu trái
     (dòng dưới tên) và chân menu trái (dòng bản quyền) giữ 12px, chữ nhỏ khác lên 14;
     độ đậm theo quy tắc chung (21/12/2026).
   - Chữ con thừa hưởng cỡ của phần tử cha thì theo cỡ mới của cha.
   - Độ đậm chỉ 400 và 600: ≥ 550 → 600, < 550 → 400.
       Nhãn trường, giá trị xem chi tiết, nút, tab, menu, breadcrumb, nhãn trạng thái, số liệu thống kê → 400.
       Tiêu đề cột bảng, trang đang chọn của phân trang → 600.
   - Font Inter, Helvetica, Segoe UI, Roboto, system-ui → Arial.
   - Ô nhập, ô chọn, nút đang cao 34 – 44px → 32px (controlHeight); nút chỉ có icon → vuông 32px.
       Không đổi tab, mục menu, lịch chọn ngày, vùng văn bản nhiều dòng.
   Bỏ qua: vùng xem trước văn bản, biểu mẫu (Times New Roman; riêng ô chữ ký, dấu dùng Inter đổi sang Arial), icon (Font Awesome),
   SVG, biểu đồ, chữ chạy kỹ thuật (monospace chỉ quy đổi cỡ, giữ font).
   Gỡ áp dụng: xóa 2 dòng nạp quy_tac_font_chu.css / .js trong <head> của trang.
   ===================================================================== */
(function () {
    'use strict';
    if (window.__QUY_TAC_FONT_CHU__) return;
    window.__QUY_TAC_FONT_CHU__ = true;

    var FONT_CHUNG = 'Arial, Helvetica, sans-serif';
    var BO_QUA_THE = { SCRIPT: 1, STYLE: 1, LINK: 1, META: 1, NOSCRIPT: 1, BR: 1, HR: 1, IMG: 1, CANVAS: 1, IFRAME: 1, VIDEO: 1, AUDIO: 1, TEMPLATE: 1 };
    var VAI_TRO_TOI_THIEU_14 = 'td,th,label,input,select,textarea,button,.form-label,.form-control,.form-select,.btn,.page-btn';
    var VAI_TRO_TIEU_DE_POPUP = '.modal-title,.modal-header h1,.modal-header h2,.modal-header h3,.modal-header h4,.modal-header h5,.confirm-modal-header';
    var VAI_TRO_TIEU_DE_TRANG = 'h1,.page-title,.page-heading h1,.page-heading h2,.page-header h1,.page-header h2,.bpbd-page-title';
    var VAI_TRO_TIEU_DE_KHOI = '.section-title,.form-section-title';
    // Khối tên hệ thống (biểu tượng và tên Cục, tên cổng) ở đầu menu trái hoặc đầu trang: không phải tiêu đề trang
    var VUNG_TEN_HE_THONG = '.sidebar-brand,.header-logo,.logo-text,.header-titles';
    // Chữ phụ của menu trái: dòng dưới tên ở đầu menu («Cổng Quản trị Nghiệp vụ») và dòng bản quyền ở chân menu
    var VUNG_CHU_PHU_MENU = '.sidebar-brand,.sidebar-footer';
    // Tiêu đề cấp dưới (h3 trở xuống) lớn hơn 17px là tiêu đề khối, tiêu đề thẻ (Card title 16px)
    var VAI_TRO_TIEU_DE_CAP_DUOI = 'h3,h4,h5,h6';
    // Nhãn trạng thái (Tag), số đếm (Badge): giữ 12px, độ đậm 400
    var LA_NHAN = '.badge,[class*="badge"],[class*="counter"],.tab-count,.tag,[class*="-tag"],[class*="tag-"],[class*="pill"],[class*="chip"],.status,[class*="status-"],[class*="-status"],[class*="trang-thai"],[class*="nhan-"]';
    // Ant Design: nhãn trường, giá trị Descriptions, Button, Tabs, Menu, Breadcrumb dùng độ đậm 400
    var VAI_TRO_THUONG = 'label,.form-label,.info-label,.detail-label,.field-label,.info-value,.detail-value,.field-value,' +
        'button,.btn,.page-btn,.page-item,.tab-btn,.nav-tab,.tn-tab,[role="tab"],' +
        'nav,nav *,aside,aside *,.sidebar,.sidebar *,.menu-item,.nav-item,.breadcrumb,.breadcrumb *';
    // Ant Design: tiêu đề cột Table, trang đang chọn của Pagination dùng fontWeightStrong 600
    var VAI_TRO_DAM = 'th,th *,.page-btn.active,.page-item.active,.page-item.active *,[aria-current="page"]';
    var FONT_DOI = /^(inter|helvetica|helvetica neue|segoe ui|roboto|system-ui|-apple-system|blinkmacsystemfont|sans-serif|tahoma|verdana)$/;
    var LA_SO_LIEU = /^[+\-–]?[\d\s.,:%\/+\-–]*\d[\d\s.,:%\/]*(\s*(vnđ|vnd|đ|đồng|%|giờ|phút))?$/i;

    // Ô nhập, ô chọn, nút theo controlHeight 32px của Ant Design (Dev đo 32px): ô cao 34 – 44px về 32px
    var CAO_O = 32;
    var LA_O = 'input,select,.form-control,.form-select,.input-group-text';
    var LA_NUT = 'button,.btn,input[type="submit"],input[type="button"],input[type="reset"]';
    var LOAI_INPUT_BO = /^(checkbox|radio|file|range|color|hidden|image)$/;
    // Tab, mục menu, lịch chọn ngày, danh sách thả xuống có chiều cao riêng của Ant Design (Tabs, Menu, DatePicker)
    var VUNG_KHONG_DOI_CAO = 'nav,aside,.sidebar,[role="tablist"],.tabs,.nav-tabs,.tab-bar,.flatpickr-calendar,.dropdown-menu,.menu,[class*="menu-"],.segmented';
    var LA_TAB = '[role="tab"],.tab,.tab-btn,.nav-tab,.nav-link,.tn-tab,[class*="tab-item"],[class*="-tab-"],[class*="tab-button"]';

    var vungBoQua = (typeof WeakSet === 'function') ? new WeakSet() : null;

    function px(s) { var v = parseFloat(s); return isNaN(v) ? 0 : v; }

    // Chiều cao ô: phần tử đang hiện thì đo thật; đang ẩn (popup chưa mở) thì tính theo CSS
    function caoO(el, cs) {
        var r = el.getBoundingClientRect();
        if (r.height > 0) return r.height;
        if (/px$/.test(cs.height)) return px(cs.height);
        var lh = cs.lineHeight === 'normal' ? px(cs.fontSize) * 1.2 : px(cs.lineHeight);
        return lh + px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth);
    }

    function keHoachO(el, cs, keHoach) {
        if (el.tagName === 'TEXTAREA') return;
        var laNut = khop(el, LA_NUT);
        if (!laNut && !khop(el, LA_O)) return;
        if (el.tagName === 'INPUT' && LOAI_INPUT_BO.test((el.getAttribute('type') || 'text').toLowerCase())) return;
        if (el.tagName === 'SELECT' && (el.multiple || el.size > 1)) return;
        if (khop(el, LA_TAB) || (el.closest && el.closest(VUNG_KHONG_DOI_CAO))) return;
        var h = caoO(el, cs);
        if (h < 34 || h > 44) return;
        var chu = (el.tagName === 'INPUT' || el.tagName === 'SELECT') ? 'x' : (el.textContent || '').trim();
        if (laNut && !chu) {
            // Nút chỉ có icon: giữ hình vuông 32px như Button chỉ có icon của Ant Design
            var r = el.getBoundingClientRect();
            if (r.width > 0 && Math.abs(r.width - r.height) > 3) return;
            keHoach.push([el, 'width', CAO_O + 'px'], [el, 'min-width', CAO_O + 'px']);
        }
        keHoach.push([el, 'height', CAO_O + 'px'], [el, 'min-height', CAO_O + 'px'],
            [el, 'padding-top', '0px'], [el, 'padding-bottom', '0px'], [el, 'box-sizing', 'border-box']);
        var hienThi = cs.display || '';
        if (/flex/.test(hienThi)) keHoach.push([el, 'align-items', 'center']);
        else if (el.tagName !== 'INPUT' && el.tagName !== 'SELECT') {
            keHoach.push([el, 'line-height', (CAO_O - px(cs.borderTopWidth) - px(cs.borderBottomWidth)) + 'px']);
        }
    }

    function quyDoiCo(v) {
        if (v > 17) return 20;
        if (v >= 15) return 16;
        if (v > 12) return 14;
        return 12;
    }

    function chuRieng(el) {
        var s = '';
        for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) s += n.textContent;
        return s.replace(/\s+/g, ' ').trim();
    }

    // Số đếm trong chấm tròn (Badge); số trang của phân trang là nút, theo Pagination 14px
    function laSoDem(el, v) {
        if (v > 11.5) return false;
        if (el.children.length) return false;
        if (khop(el, VAI_TRO_TOI_THIEU_14) || khop(el, '.pagination *,[class*="pagination"] *,.page-link')) return false;
        return /^\s*\d{1,3}\+?\s*$/.test(el.textContent || '');
    }

    // Số liệu kiểu Statistic: chữ của phần tử chỉ gồm số, dấu phân cách, đơn vị tiền, giờ
    function laSoLieu(el) {
        var t = chuRieng(el);
        if (!t && el.children.length === 0) t = (el.textContent || '').trim();
        return !!t && t.length <= 24 && LA_SO_LIEU.test(t);
    }

    // Nhãn có nền bo tròn (nhãn trạng thái, số đếm tự vẽ)
    function laNhanNen(el, cs) {
        var nen = cs.backgroundColor || '';
        if (!nen || nen === 'transparent' || /rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(nen)) return false;
        if ((parseFloat(cs.borderTopLeftRadius) || 0) < 4) return false;
        var t = (el.textContent || '').trim();
        return !!t && t.length <= 40;
    }

    // Ô thuộc cột «Trạng thái» của bảng (theo tiêu đề cột cùng vị trí)
    function laOTrangThai(o) {
        var bang = o.closest('table'), hang = o.parentElement;
        if (!bang || !hang) return false;
        var vt = 0;
        for (var c = hang.firstElementChild; c && c !== o; c = c.nextElementSibling) vt += c.colSpan || 1;
        var tieuDe = bang.tHead ? bang.tHead.rows : null;
        if (!tieuDe || !tieuDe.length) return false;
        var dong = tieuDe[tieuDe.length - 1], dem = 0;
        for (var i = 0; i < dong.cells.length; i++) {
            if (dem === vt) return /^trạng thái/i.test((dong.cells[i].textContent || '').trim());
            dem += dong.cells[i].colSpan || 1;
        }
        return false;
    }

    // Chữ phụ dưới nhãn trạng thái (Tag) trong ô cột «Trạng thái»: nhãn Loại trình (Phiếu tiếp nhận, QĐ tạm ứng kinh phí…)
    // Giữ 12px (fontSizeSM của Ant Design) thay vì lên 14px như chữ thường; độ đậm theo quy tắc chung.
    function laChuPhuDuoiNhan(el, v) {
        if (v > 12.5 || !el.closest || khop(el, VAI_TRO_TOI_THIEU_14) || khop(el, LA_NHAN)) return false;
        var o = el.closest('td');
        if (!o || !laOTrangThai(o)) return false;
        var t = (el.textContent || '').trim();
        if (!t || t.length > 120 || el.querySelector('button,input,select,textarea')) return false;
        var ds = o.getElementsByTagName('*');
        for (var i = 0; i < ds.length; i++) {
            var n = ds[i];
            if (n === el || n.contains(el) || el.contains(n)) continue;
            // nhãn trạng thái phải đứng trước chữ phụ
            if (!(n.compareDocumentPosition(el) & 4)) continue;
            if (khop(n, LA_NHAN) || laNhanNen(n, window.getComputedStyle(n))) return true;
        }
        return false;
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

    // Ô chữ ký, dấu, nhãn nằm trong vùng văn bản: giữ cỡ và độ đậm, chỉ đổi Inter sang font chung
    function laInter(el) {
        if (typeof SVGElement !== 'undefined' && el instanceof SVGElement) return false;
        return /^["']?inter["']?\s*(,|$)/i.test(window.getComputedStyle(el).fontFamily || '');
    }
    function doiInterTrongVanBan(goc, chiGoc) {
        var ds = [goc];
        if (!chiGoc) ds = ds.concat(Array.prototype.slice.call(goc.getElementsByTagName('*')));
        ds.filter(laInter).forEach(function (el) { el.style.setProperty('font-family', FONT_CHUNG, 'important'); });
    }

    function xuLy(goc, chiGoc) {
        if (!goc || goc.nodeType !== 1) return;
        if (trongVungBoQua(goc)) { doiInterTrongVanBan(goc, chiGoc); return; }
        var ds = [goc];
        if (!chiGoc) {
            var con = goc.getElementsByTagName('*');
            for (var i = 0; i < con.length; i++) ds.push(con[i]);
        }

        var keHoach = [];
        var gocBoQua = null;
        // Cỡ cũ và cỡ mới của từng phần tử đã xét: chữ con thừa hưởng cỡ của phần tử cha thì theo cỡ mới của cha
        var coDaXet = (typeof Map === 'function') ? new Map() : null;
        for (var k = 0; k < ds.length; k++) {
            var el = ds[k];
            if (gocBoQua && gocBoQua.contains(el)) { if (laInter(el)) keHoach.push([el, 'font-family', FONT_CHUNG]); continue; }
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
            var damMoi = w >= 550 ? 600 : 400;

            if (laSoDem(el, v)) {
                coMoi = 12; damMoi = 400;
            } else if (el.closest && (el.closest(VUNG_TEN_HE_THONG) || el.closest(VUNG_CHU_PHU_MENU))) {
                // Tên hệ thống theo thang chung (13px → 14, 16px → 16, 18px → 20), không lên cỡ tiêu đề trang;
                // chữ phụ nhỏ (≤ 12,5px) ở đầu và chân menu trái giữ 12px, chữ nhỏ khác lên 14;
                // độ đậm theo quy tắc chung.
                coMoi = (v <= 12.5 && el.closest(VUNG_CHU_PHU_MENU)) ? 12 : Math.max(14, quyDoiCo(v));
            } else if (khop(el, VAI_TRO_TIEU_DE_POPUP)) {
                if (trongLopPhu(el)) { coMoi = 16; } else { coMoi = 20; }
                damMoi = 600;
            } else if (khop(el, VAI_TRO_TIEU_DE_TRANG)) {
                coMoi = 20; damMoi = 600;
            } else if (khop(el, VAI_TRO_TIEU_DE_KHOI) || (v > 17 && khop(el, VAI_TRO_TIEU_DE_CAP_DUOI))) {
                coMoi = 16; damMoi = 600;
            } else if (v > 19 && laSoLieu(el)) {
                coMoi = 24; damMoi = 400;
            } else {
                var cha = el.parentElement, coCha = coDaXet && cha ? coDaXet.get(cha) : null;
                if (coCha && Math.abs(coCha[0] - v) < 0.01 && coCha[1] !== quyDoiCo(v)) coMoi = coCha[1];
                var laPhu = false;
                if (coMoi < 14) {
                    var laNhan = khop(el, LA_NHAN) || laNhanNen(el, cs);
                    laPhu = !laNhan && laChuPhuDuoiNhan(el, v);
                    if (!laPhu && (khop(el, VAI_TRO_TOI_THIEU_14) || !laNhan)) coMoi = 14;
                    if (laNhan && coMoi === 12) damMoi = 400;
                }
                if (khop(el, VAI_TRO_DAM)) damMoi = 600;
                else if (khop(el, VAI_TRO_THUONG) || khop(el, LA_NHAN)) damMoi = 400;
            }

            if (coDaXet) coDaXet.set(el, [v, coMoi]);
            if (Math.abs(coMoi - v) > 0.01) keHoach.push([el, 'font-size', coMoi + 'px']);
            if (damMoi !== w) keHoach.push([el, 'font-weight', String(damMoi)]);

            var fontDau = hoFont.split(',')[0].replace(/["']/g, '').trim();
            if (FONT_DOI.test(fontDau)) keHoach.push([el, 'font-family', FONT_CHUNG]);

            keHoachO(el, cs, keHoach);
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
                // Đổi class (ví dụ tab được chọn, khối tìm kiếm được gắn class chuẩn hóa) có thể đổi cỡ chữ cả nhánh
                if (bienDong[i].type === 'attributes') {
                    var dich = bienDong[i].target;
                    if (dich.nodeType !== 1) continue;
                    // Khối ẩn được hiện ra bằng style (popup, khung lọc): quy đổi cả nhánh; bỏ qua lần ghi kiểu khác (kể cả của bộ quy đổi)
                    if (bienDong[i].attributeName === 'style') {
                        var cu = bienDong[i].oldValue || '', moi = dich.getAttribute('style') || '';
                        if (cu === moi || !/display|visibility/.test(cu + moi)) continue;
                    }
                    hangCho.push(dich);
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
        }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'style', 'hidden'] });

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
            if (/^(font|height|min-height|padding|line-height)/.test(ev.propertyName || '') && ev.target && ev.target.nodeType === 1) {
                hangChoMot.push(ev.target);
                henXuLy();
            }
        }, true);
    }

    window.QuyTacFontChu = { xuLy: xuLy, quyDoiCo: quyDoiCo };

    if (document.body) batDau();
    else document.addEventListener('DOMContentLoaded', batDau);
})();
