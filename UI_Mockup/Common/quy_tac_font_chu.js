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
   - Theo vai trò (rà soát 25/12/2026), xét bằng cấu trúc trang nên chạy lại nhiều lần cho cùng kết quả:
       tên bước của thanh bước 16px đậm 400, kể cả bước hiện tại (phân biệt bằng màu);
       tiêu đề khối, tiêu đề thẻ, tiêu đề khối tìm kiếm của trang 16px đậm 600; cùng loại nằm trong popup 14px đậm 600;
       tiêu đề popup 16px đậm 600, kể cả popup tự vẽ khung đầu;
       ô dữ liệu bảng 400, trừ hàng tổng, hàng tên nhóm, bảng lịch sử và chữ đậm trong câu;
       tiêu đề khối cảnh báo, «Lý do bị trả lại» 16px đậm 400; tiêu đề trang kết quả, số tiền nổi bật 24px đậm 400;
       phân trang, lịch chọn ngày 14px; chữ 15 – 20px không phải tiêu đề → 14px.
   - Font Inter, Helvetica, Segoe UI, Roboto, system-ui → Arial.
       Số PIN, mã khách hàng, số khung… đang dùng font mã lệnh → Arial.
   - Ô nhập, ô chọn, nút đang cao 34 – 44px → 32px (controlHeight); nút chỉ có icon → vuông 32px.
       Không đổi tab, mục menu, lịch chọn ngày, vùng văn bản nhiều dòng.
   Bỏ qua: vùng xem trước văn bản, biểu mẫu (Times New Roman; riêng ô chữ ký, dấu dùng Inter đổi sang Arial), icon (Font Awesome),
   SVG, biểu đồ; nội dung kỹ thuật (JSON, nhật ký, chuỗi khóa…) chỉ quy đổi cỡ, giữ font Consolas.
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
    var VAI_TRO_TIEU_DE_TRANG = 'h1,.page-title,.form-page-title,.page-heading h1,.page-heading h2,.page-header h1,.page-header h2,.bpbd-page-title';
    // Tiêu đề khối, tiêu đề thẻ của trang: 16px đậm 600; khối cùng loại nằm trong popup là tiêu đề nhóm con: 14px đậm 600
    var VAI_TRO_TIEU_DE_KHOI = '.section-title,.form-section-title,.detail-section-title,.bpbd-sec-title,.ro-card-h,.dtl-card-head,.kpdt-card-head,.qdtu-card-head,' +
        '.form-section-header > span,.sec-title,.emq-toolbar-title,.zone-head,.ctvv-hist-head,.info-group-title,.card-section > h3:first-child,.card-section > h4:first-child,.detail-block > h4,#btpEvalTitle,#gridTitleText,' +
        '.filter-header-title,.filter-head > span,.loc-nhan,.bpbd-filter-collapsed-label,.admin-compact-filter > h3,#search-card > h3,[id$="search-card"] > h3';
    // Khối con lồng trong thẻ đã có tiêu đề: tiêu đề nhóm con 14px đậm 600
    var VUNG_NHOM_CON = '.sub-form,.asset-sub-box,.review-block';
    // Khung đầu của popup: chữ đậm hoặc chữ lớn trong khung này là tiêu đề popup
    var KHUNG_DAU_POPUP = '.modal-header,.modal-head,.confirm-modal-header,.preview-header,.pdf-toolbar,.drawer-header,.ai-chatbot-title,#btnnDocViewer > div:first-child';
    // Phần nổi không phải popup: đầu trang, menu, chân trang, thông báo nổi, thanh nút dưới màn hình
    var NOI_KHONG_PHAI_POPUP = 'header,aside,nav,footer,.sidebar,[class*="toast"],[class*="footer"],[class*="simulator"],[class*="demo"],' +
        '.flatpickr-calendar,[role="listbox"],[class*="menu"],[class*="dropdown"],[class*="cbx"],[class*="tooltip"],[class*="popover"],[class*="chatbot-trigger"]';
    // Tên bước của thanh bước (Steps): 16px đậm 400, kể cả bước hiện tại; phân biệt bằng màu
    var TEN_BUOC = '.step-label,.stepper-label,.kcb-label,.ktl-step-title,.qdtu-step-title,.ptn-step-title,.kptb-step-title,.xs-step,.xs-step > span:not([class*="badge"]),' +
        '.bk-step,.bctt-step > div,.hst-st,.stepper > .step,.stepper > .st,.steps > .step,.hd-flow > .step';
    // Danh mục dọc các nhóm tiêu chí (tên dài cả câu) dùng chung class với thanh bước nhưng là mục chọn: 14px
    var KHONG_PHAI_BUOC = '.stepper-sidebar *';
    // Tiêu đề khối cảnh báo có mô tả (Alert): 16px đậm 400
    var TIEU_DE_CANH_BAO = '.alert-box h3,.alert-box h4,.alert-box.danger > div:first-child,.bctt-alert .t,.blocker-alert-title,.bctt-han-tt';
    var CHU_LY_DO_TRA_LAI = /^lý do bị (trả lại|từ chối)$/i;
    // Trang kết quả (Result): tiêu đề, mã số nổi bật 24px đậm 400
    var TIEU_DE_KET_QUA = '.success-title,.success-code-value,#resultStatusText,#disposalResultStatusText,' +
        // Số tiền nổi bật đặt trong ô riêng (Statistic)
        '.dtl-money-box .dtl-value,#vHistOfficerTotal,#vHistOfficerPaid,#vHistOfficerRemaining';
    // Tên thẻ thống kê trên Dashboard, dòng mô tả dưới tiêu đề màn chuyển hướng: 14px đậm 400
    var TEN_THE = '.kpi-title,.kpi-info h5,.th-nhan,.stat-card .label,.dash-title,.redirect-text *';
    // Nút trang của phân trang (Pagination): 14px, không phải nhãn trạng thái
    var PHAN_TRANG = '.page-item,.page-link,.page-nav-btn,.pagination-btn,.pagination *,[class*="pagination"] *';
    // Khối tên hệ thống (biểu tượng và tên Cục, tên cổng) ở đầu menu trái hoặc đầu trang: không phải tiêu đề trang
    var VUNG_TEN_HE_THONG = '.sidebar-brand,.header-logo,.logo-text,.header-titles';
    // Chữ phụ của menu trái: dòng dưới tên ở đầu menu («Cổng Quản trị Nghiệp vụ») và dòng bản quyền ở chân menu
    var VUNG_CHU_PHU_MENU = '.sidebar-brand,.sidebar-footer';
    // Tiêu đề cấp dưới (h3 trở xuống) lớn hơn 17px là tiêu đề khối, tiêu đề thẻ (Card title 16px)
    var VAI_TRO_TIEU_DE_CAP_DUOI = 'h3,h4,h5,h6';
    // Nhãn trạng thái (Tag), số đếm (Badge): giữ 12px, độ đậm 400
    var LA_NHAN = '.badge,[class*="badge"],[class*="counter"],[class*="tab-count"],.tag,[class*="-tag"],[class*="tag-"],[class*="pill"],[class*="chip"],.status,[class*="status-"],[class*="-status"],[class*="trang-thai"],[class*="nhan-"]';
    // Nhãn có class riêng và có nền bo tròn: 12px đậm 400 kể cả khi trang đang đặt 13 – 15px
    var LA_NHAN_CHAC = '.badge,[class*="-badge"],.tag,[class*="-tag"],[class*="pill"],[class*="tab-count"]';
    // Ant Design: nhãn trường, giá trị Descriptions, Button, Tabs, Menu, Breadcrumb dùng độ đậm 400
    var VAI_TRO_THUONG = 'label,.form-label,.info-label,.detail-label,.field-label,.info-value,.detail-value,.field-value,' +
        'button,.btn,.page-btn,.page-item,.tab-btn,.nav-tab,.tn-tab,[role="tab"],' +
        'nav,nav *,aside,aside *,.sidebar,.sidebar *,.menu-item,.nav-item,.breadcrumb,.breadcrumb *,' +
        // Ô nhập, chữ con của nút, tab, mục thao tác, thông báo nổi
        'input,select,textarea,button *,.btn *,a[class*="btn"],.tab-item,.dropdown-menu *,[class*="toast"],[class*="toast"] *,' +
        // Chữ con của nhãn trường và giá trị chỉ đọc
        'label *,.form-label *,[class$="-label"],[class*="-label "],[class$="-lbl"],[class*="-lbl "],[class*="-value"],[class*="-value"] *,' +
        '.info-item .k,.kv b,.kv strong,.detail-item > span,.info-item > strong,.meta-item strong,.bctt-meta strong,.kpdt-ro,.kpdt-ro *,.qdtu-ro,.qdtu-ro *,.ctqd-l,.scbf-l,.scbf-v,.ctqd-fn,' +
        // Dòng mô tả dưới tiêu đề trang, tên và chức vụ người dùng, liên kết thao tác với tệp, chữ báo lỗi dưới ô
        '.page-title p,.page-title p *,.page-header p,.page-heading p,.user-name,.user-role,.uploaded-file-actions a,.cl-link,.invalid-feedback,.field-error-msg *,[class*="file-name"],[class*="file-name"] *,[class*="fcard-name"],' +
        '.breadcrumb-nav,.breadcrumb-nav *,.detail-item > .value,[class*="upload-drop"] > *,#importDropzone > div,.upload-text';
    // Nhãn và giá trị chỉ đọc không theo class chuẩn (Descriptions): 400
    var LA_CHI_DOC = '.ktlv-l,.hdcv-l,.dcht-v,.dcht-v *,.gqld-row *,.htkd-row *,[class*="readonly-flat"],[class*="readonly-flat"] *,.asset-readonly-label b,.logged-contact-line strong,' +
        '.work-chips .muted,.th-han,#payOfficerDisplay,#payOfficerRemainingDisplay,#vHistOfficerPercent,#detailMaHoSo,#detailMaHoSoDvc,' +
        '#readOnlyClaimInfo [class*="grid-"] > div > span,#readOnlyClaimInfo [class*="grid-"] > div > strong';
    // Không coi là cặp nhãn, giá trị: câu cảnh báo, lịch sử xử lý, popup xác nhận
    var KHONG_PHAI_CAP = '[class*="hint"],[id*="Hint"],[class*="alert"],[class*="banner"],[class*="note"],[class*="warning"],[class*="hist"],[class*="-hv-"],#customConfirmMessage,.modal-content.confirm,#confirmModal,#deleteModal,#confirmDeleteModal';
    var CHU_LUU_Y = /^(lưu ý|chú ý|ghi chú|cảnh báo|hướng dẫn|quy tắc)/i;
    // Tên tệp đứng riêng một dòng: 400
    var LA_TEN_TEP = /^\S.{0,120}\.(pdf|docx?|xlsx?|jpe?g|png|zip|rar)$/i;
    // Liên kết ngoài tiêu đề (mã hồ sơ, «Xem file», «Tải xuống»…): 400
    var LA_LIEN_KET = 'a,a *';
    // Chữ đậm dùng class của nhãn trường nhưng là tiêu đề nhóm
    var KHONG_PHAI_NHAN_TRUONG = '.category-header,.category-header *,.bpbd-filter-collapsed-label';
    // Nội dung kỹ thuật (JSON, nhật ký, chuỗi khóa, mã truy vết, đường dẫn, mã biến) giữ font Consolas;
    // dữ liệu nghiệp vụ viết bằng font mã lệnh (số PIN, mã khách hàng, số khung, biển số, mã số CSDL…) về Arial
    var LA_KY_THUAT = 'pre,pre *,textarea,.tree-node-code,.tree-indent-line,[class*="mono"],[class*="trace"],.ma-vet,.vet,.ma-tt,.duong-dan,.ma-khoa,.ma-bien,.mo-ta-cat,' +
        '.the-api,.cn-the,.cn-the *,.khoi-json,[class*="nhat-ky"] code,#viewPath,#viewIcon,[class*="demo"] *,[class*="simulator"] *';
    // Hàng tổng, hàng tên nhóm của bảng giữ chữ đậm; ô dữ liệu khác theo Table: 400
    var HANG_NHOM = /(^|[\s_-])(tong|total|sum|summary|nhom|group|grp|bth-g|bc-tong|bc-nhom|g|t)([\s_-]|$)/i;
    var BANG_LICH_SU = '[class*="history"],[class*="hist-"],[class*="-hist"],[class*="lich-su"],[class*="timeline"]';
    // Ant Design: tiêu đề cột Table, trang đang chọn của Pagination dùng fontWeightStrong 600
    var VAI_TRO_DAM = 'th,th *,.page-btn.active,.page-item.active,.page-item.active *,.page-nav-btn.active,.pagination-btn.active,.tt-nut button.active,[aria-current="page"],.ky-the-tieu-de';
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

    var CO_CHU = /[0-9A-Za-zÀ-ỹ]/;
    var TRONG_TIEU_DE = [VAI_TRO_TIEU_DE_CAP_DUOI, 'h2', VAI_TRO_TIEU_DE_TRANG, VAI_TRO_TIEU_DE_KHOI, TEN_BUOC, TIEU_DE_CANH_BAO, KHUNG_DAU_POPUP, VUNG_TEN_HE_THONG].join(',');

    // Lớp phủ nổi (popup) chứa phần tử; đầu trang, menu, thông báo nổi, thanh nút dưới màn hình không phải popup
    function lopPhu(el, bo) {
        var qua = [], kq = null;
        for (var p = el; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
            if (bo.has(p)) { kq = bo.get(p); break; }
            qua.push(p);
            if (window.getComputedStyle(p).position === 'fixed') { kq = khop(p, NOI_KHONG_PHAI_POPUP) ? null : p; break; }
        }
        for (var i = 0; i < qua.length; i++) bo.set(qua[i], kq);
        return kq;
    }

    // Chữ đậm hoặc chữ lớn đứng đầu tiên trong popup (trong 8 đoạn chữ đầu)
    function chuDauPopup(phu) {
        var duyet = document.createTreeWalker(phu, 4), dem = 0;
        while (dem < 8 && duyet.nextNode()) {
            var cha = duyet.currentNode.parentElement;
            if (!CO_CHU.test(duyet.currentNode.data) || !cha || cha.closest('script,style,option,button,table,[class*="badge"]')) continue;
            dem++;
            var cs = window.getComputedStyle(cha);
            if ((parseInt(cs.fontWeight, 10) || 400) >= 550 || parseFloat(cs.fontSize) >= 15) return cha;
        }
        return null;
    }

    // Tiêu đề popup: chữ trong khung đầu popup, hoặc tiêu đề đứng đầu tiên trong popup không có khung đầu
    function laTieuDePopup(el, phu, v, w, bo) {
        if (el.tagName === 'BUTTON' || el.tagName === 'P' || el.tagName === 'SMALL' || khop(el, 'input,select,textarea,button *,.btn,.btn *,[class*="sub"],[class*="badge"],[class*="close"]')) return false;
        var dau = el.closest(KHUNG_DAU_POPUP);
        if (dau && phu.contains(dau)) return (w >= 550 || v >= 15) && CO_CHU.test(chuRieng(el));
        if (!bo.has(phu)) bo.set(phu, chuDauPopup(phu));
        var t = bo.get(phu);
        return !!t && (t === el || t.contains(el)) && (w >= 550 || v >= 15);
    }

    // Chữ in đậm nằm trong câu: phần tử cha có chữ riêng đứng cạnh
    function trongCau(el) {
        return /^(STRONG|B|EM|SPAN)$/.test(el.tagName) && !!el.parentElement && CO_CHU.test(chuRieng(el.parentElement));
    }

    // Cặp «Nhãn: giá trị» đặt trong hai phần tử cạnh nhau: nhãn và giá trị chỉ đọc 400
    function nutKe(el, huong) {
        var n = el[huong];
        while (n && (n.nodeType === 8 || (n.nodeType === 3 && !n.nodeValue.trim()) || (n.nodeType === 1 && n.tagName === 'I'))) n = n[huong];
        return n;
    }
    // Nhãn và giá trị trên cùng một dòng. Khối có nhiều chữ đậm thì chỉ áp dụng khi mọi chữ đậm đều là nhãn hoặc giá trị
    function capMotDong(el) {
        var t = (el.textContent || '').trim(), nTruoc = nutKe(el, 'previousSibling'), nSau = nutKe(el, 'nextSibling');
        // «Nhãn: <b>giá trị</b>»
        if (nTruoc && nTruoc.nodeType === 3 && /:\s*$/.test(nTruoc.nodeValue) && (!nSau || (nSau.nodeType === 1 && nSau.tagName === 'BR') || (nSau.nodeType === 3 && /^\s*\|/.test(nSau.nodeValue)))) return true;
        // «<b>Nhãn:</b> giá trị»
        return /:$/.test(t) && !CHU_LUU_Y.test(t) && /^(DIV|SPAN)$/.test(el.parentElement.tagName) && !!nSau && (!nTruoc || (nTruoc.nodeType === 1 && nTruoc.tagName === 'BR')) &&
            (nSau.nodeType === 3 || (nSau.nodeType === 1 && /^(SPAN|STRONG|B|A|EM|BR)$/.test(nSau.tagName)));
    }
    function laCapNhanGiaTri(el) {
        if (!/^(SPAN|STRONG|B|A|DIV)$/.test(el.tagName) || el.children.length > 1) return false;
        var t = (el.textContent || '').trim(), truoc = el.previousElementSibling, sau = el.nextElementSibling, cha = el.parentElement;
        if (t && cha && /^(STRONG|B|SPAN)$/.test(el.tagName) && !khop(el, '.active,.selected') && !el.closest(TRONG_TIEU_DE) && !el.closest(KHONG_PHAI_CAP)) {
            if (capMotDong(el) && [].every.call(cha.children, function (x) { return !/^(STRONG|B)$/.test(x.tagName) || !CO_CHU.test(x.textContent || '') || capMotDong(x); })) return true;
            // Hai dòng hoặc hai cột: «<span>Nhãn</span><b>giá trị</b>» là toàn bộ nội dung của ô
            if (cha.children.length === 2 && !CO_CHU.test(chuRieng(cha)) && /^(DIV|LI)$/.test(cha.tagName)) {
                var nhan = truoc || el, giaTri = truoc ? el : sau;
                if (nhan.tagName === 'SPAN' && !nhan.children.length && /[^\s\d.,:]{2,}/.test(nhan.textContent) && nhan.textContent.trim().length <= 45 && !khop(nhan, LA_NHAN) &&
                    !giaTri.children.length && (el === nhan ? /^(B|STRONG|H4|DIV)$/ : /^(B|STRONG)$/).test(giaTri.tagName)) return true;
            }
        }
        if (!t || trongCau(el) || (el.parentElement && khop(el.parentElement, VAI_TRO_TIEU_DE_KHOI))) return false;
        var NHO = /^(SPAN|STRONG|B|A|DIV|LABEL|EM)$/;
        if (/:$/.test(t) && el.tagName !== 'DIV') return !!sau && NHO.test(sau.tagName) && !sau.querySelector('table,input,select,textarea,label');
        return !!truoc && NHO.test(truoc.tagName) && !truoc.children.length && /:$/.test((truoc.textContent || '').trim());
    }

    // Ô dữ liệu của bảng (không phải hàng tổng, hàng tên nhóm, ô gộp cột, bảng lịch sử): độ đậm 400
    function laODuLieu(el, bo) {
        var o = el.closest('td');
        if (!o || o.colSpan > 1) return false;
        if (el !== o && (trongCau(el) || el.closest('h3,h4,h5,h6,[class*="tooltip"]'))) return false;
        var hang = o.parentElement;
        if (!bo.has(hang)) {
            var giu = !!hang.closest('tfoot') || HANG_NHOM.test(hang.className || '') || !!hang.closest(BANG_LICH_SU);
            if (!giu && !/tree-row|parent-row|clickable/.test(hang.className || '')) {
                // Hàng mà mọi ô có chữ đều đậm là hàng tổng, hàng tên nhóm
                var co = 0, dam = 0;
                for (var i = 0; i < hang.cells.length; i++) {
                    var c = hang.cells[i];
                    if (!CO_CHU.test(c.textContent || '')) continue;
                    co++;
                    var x = c;
                    while (x.children.length && !CO_CHU.test(chuRieng(x))) {
                        var con = null;
                        for (var k = 0; k < x.children.length; k++) if (CO_CHU.test(x.children[k].textContent || '')) { con = x.children[k]; break; }
                        if (!con) break;
                        x = con;
                    }
                    if ((parseInt(window.getComputedStyle(x).fontWeight, 10) || 400) >= 550) dam++;
                }
                giu = co > 1 && co === dam;
            }
            bo.set(hang, giu);
        }
        return !bo.get(hang);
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

    // Chữ nằm trong tiêu đề, tên bước (khi phần tử cha không thuộc lượt quy đổi đang chạy)
    function trongTieuDe(el, v) {
        var cha = el.parentElement;
        return !!cha && !!cha.closest(TRONG_TIEU_DE) && Math.abs(px(window.getComputedStyle(cha).fontSize) - v) < 0.01;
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
        // Ghi nhớ trong một lần quy đổi: lớp phủ của phần tử, tiêu đề của lớp phủ, loại hàng của bảng
        var nhoPhu = new Map(), nhoTieuDe = new Map(), nhoHang = new Map(), phu = null, chung = false;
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
            var chaDaXet = coDaXet && el.parentElement ? coDaXet.get(el.parentElement) : null;
            var theoCha = false;
            chung = false;
            // Chữ con thừa hưởng độ đậm của phần tử cha thì theo độ đậm mới của cha
            if (chaDaXet && chaDaXet[3] === w && chaDaXet[4] !== w && /^(SPAN|A|DIV|P|LI|EM|CODE|SMALL)$/.test(el.tagName)) damMoi = chaDaXet[4];

            if (laSoDem(el, v)) {
                coMoi = 12; damMoi = 400;
            } else if (el.closest && (el.closest(VUNG_TEN_HE_THONG) || el.closest(VUNG_CHU_PHU_MENU))) {
                // Tên hệ thống theo thang chung (13px → 14, 16px → 16, 18px → 20), không lên cỡ tiêu đề trang;
                // chữ phụ nhỏ (≤ 12,5px) ở đầu và chân menu trái giữ 12px, chữ nhỏ khác lên 14;
                // độ đậm theo quy tắc chung.
                coMoi = (v <= 12.5 && el.closest(VUNG_CHU_PHU_MENU)) ? 12 : Math.min(16, Math.max(14, quyDoiCo(v)));
            } else if (khop(el, TEN_BUOC) && !khop(el, KHONG_PHAI_BUOC)) {
                coMoi = 16; damMoi = 400;
            } else if (el.closest && el.closest('.flatpickr-calendar')) {
                coMoi = 14;
            } else if (khop(el, TIEU_DE_KET_QUA)) {
                coMoi = 24; damMoi = 400;
            } else if (khop(el, '.redirect-text') || (khop(el, TIEU_DE_CANH_BAO) && CO_CHU.test(chuRieng(el))) ||
                (CHU_LY_DO_TRA_LAI.test(chuRieng(el)) && !khop(el, VAI_TRO_THUONG) && !el.closest('table,[class*="section-title"],[class*="accordion"],' + KHUNG_DAU_POPUP))) {
                coMoi = 16; damMoi = 400;
            } else if (khop(el, TEN_THE)) {
                coMoi = 14; damMoi = 400;
            } else if ((w >= 550 || v > 14.5) && (phu = lopPhu(el, nhoPhu)) && laTieuDePopup(el, phu, v, w, nhoTieuDe)) {
                coMoi = 16; damMoi = 600;
            } else if (khop(el, VAI_TRO_TIEU_DE_POPUP)) {
                if (trongLopPhu(el)) { coMoi = 16; } else { coMoi = 20; }
                damMoi = 600;
            } else if (khop(el, VAI_TRO_TIEU_DE_TRANG)) {
                coMoi = 20; damMoi = 600;
            } else if (khop(el, VAI_TRO_TIEU_DE_KHOI) || (v > 14.5 && khop(el, VAI_TRO_TIEU_DE_CAP_DUOI) && (v > 17 || w >= 550))) {
                // Trong popup (tiêu đề popup đã là 16px) hoặc trong khối con: tiêu đề nhóm con 14px
                coMoi = (lopPhu(el, nhoPhu) || (el.closest(VUNG_NHOM_CON) && khop(el, VAI_TRO_TIEU_DE_CAP_DUOI))) ? 14 : 16;
                damMoi = 600;
            } else if (v > 19 && laSoLieu(el) && !khop(el, 'input,select,textarea')) {
                coMoi = 24; damMoi = 400;
            } else {
                chung = true;
                var cha = el.parentElement, coCha = coDaXet && cha ? coDaXet.get(cha) : null;
                if (coCha && Math.abs(coCha[0] - v) < 0.01 && coCha[1] !== quyDoiCo(v)) coMoi = coCha[1];
                var laPhu = false;
                var coChu = /[^\s×✕✖]/.test(chuRieng(el)) || khop(el, 'input,select,textarea');
                // Chữ 15 – 20px không phải tiêu đề, tên bước, số liệu: nội dung 14px; chữ đậm ngoài popup, ngoài bảng giữ vai trò tiêu đề khối 16px
                theoCha = coMoi > 14 && !khop(el, 'button,button *,.btn,.btn *') && (coCha ? (coCha[2] && coCha[1] === coMoi) : trongTieuDe(el, v));
                if (coMoi > 14 && coChu && !theoCha && !khop(el, '[class*="close"],[class*="avatar"]')) {
                    if (w < 550 || khop(el, VAI_TRO_THUONG) || el.closest('td') || lopPhu(el, nhoPhu) ||
                        (trongCau(el) && (coCha ? coCha[1] : px(window.getComputedStyle(cha).fontSize)) <= 14)) coMoi = 14;
                }
                // Nhãn trạng thái, số đếm trên tab đang đặt 13 – 15px về 12px
                if (coMoi === 14 && v < 15.5 && coChu && khop(el, LA_NHAN_CHAC) && !khop(el, 'button,a,td,th,label,li,[class*="tab "],[class*="title"]') &&
                    (khop(el, '[class*="tab-count"]') || laNhanNen(el, cs))) { coMoi = 12; damMoi = 400; }
                if (coMoi < 14) {
                    var laNhan = !khop(el, PHAN_TRANG) && el.tagName !== 'CODE' && (khop(el, LA_NHAN) || laNhanNen(el, cs));
                    laPhu = !laNhan && laChuPhuDuoiNhan(el, v);
                    if (!laPhu && (khop(el, VAI_TRO_TOI_THIEU_14) || !laNhan)) coMoi = 14;
                    if (laNhan && coMoi === 12) damMoi = 400;
                }
                if (khop(el, VAI_TRO_DAM)) damMoi = 600;
                else if (el.closest('h1,h2,h3,h4,h5,h6,' + VAI_TRO_TIEU_DE_KHOI) && !khop(el, 'button,button *,.btn,.btn *,[class*="badge"]') && w >= 400 && el.tagName === 'LABEL') damMoi = 600;
                else if ((khop(el, VAI_TRO_THUONG) && !khop(el, KHONG_PHAI_NHAN_TRUONG) && !(damMoi === 600 && /^(STRONG|B)$/.test(el.tagName) && trongCau(el))) || khop(el, LA_NHAN) || khop(el, LA_CHI_DOC)) damMoi = 400;
                else if (damMoi === 600 && (/^\s*\*\s*$/.test(chuRieng(el)) || (khop(el, LA_LIEN_KET) && !el.closest(TRONG_TIEU_DE)) || laODuLieu(el, nhoHang) || laCapNhanGiaTri(el) ||
                    (LA_TEN_TEP.test(chuRieng(el)) && !trongCau(el) && !el.closest(TRONG_TIEU_DE)))) damMoi = 400;
            }

            // Phần tử cha đổi cỡ, đổi độ đậm thì ghi rõ giá trị của chữ con, vì chữ con đang thừa hưởng giá trị cũ
            if (coDaXet) coDaXet.set(el, [v, coMoi, coMoi >= 16 && (!chung || theoCha), w, damMoi]);
            if (Math.abs(coMoi - v) > 0.01 || (chaDaXet && Math.abs(chaDaXet[0] - chaDaXet[1]) > 0.01)) keHoach.push([el, 'font-size', coMoi + 'px']);
            if (damMoi !== w || (chaDaXet && chaDaXet[3] !== chaDaXet[4])) keHoach.push([el, 'font-weight', String(damMoi)]);

            var fontDau = hoFont.split(',')[0].replace(/["']/g, '').trim();
            if (FONT_DOI.test(fontDau) || (/^(monospace|consolas|courier new|courier)$/.test(fontDau) && !khop(el, LA_KY_THUAT))) keHoach.push([el, 'font-family', FONT_CHUNG]);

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
