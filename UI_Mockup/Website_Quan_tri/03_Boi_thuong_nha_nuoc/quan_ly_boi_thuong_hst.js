/*
 * Nhập hồ sơ tồn (prefix hst) - Giải quyết yêu cầu bồi thường. Chốt với BA 19/11/2026 (bản xem trước xem_truoc_nhap_ho_so_ton.html).
 * 1. Nút "Nhập hồ sơ tồn" trên lưới (cạnh "Tạo yêu cầu"): mở form Nhập liệu hồ sơ vụ việc ở chế độ hồ sơ tồn
 *    - Khối "Trạng thái hiện tại của hồ sơ" (sau Loại yêu cầu): Trạng thái Giải quyết YCBT / Trạng thái trước khi hoãn, tạm đình chỉ, đình chỉ, dừng giải quyết /
 *      Hình thức tạo hồ sơ (chỉ PHDD) / Trạng thái Phục hồi danh dự + Bước phục hồi danh dự hiện tại; Ngày tiếp nhận, Mã hồ sơ DVC.
 *    - Nguồn hồ sơ chọn được (nguồn gốc thật của hồ sơ giấy), Hình thức tiếp nhận đủ giá trị.
 *    - Cuối form: tab "Chi tiết giải quyết bồi thường" / "Phục hồi danh dự" gồm các khối của bước đã làm xong trên giấy (nhãn "Hồ sơ tồn").
 *      Văn bản đã ban hành trên giấy: Số, Ngày, Người ký không bắt buộc (19/11 tối), Đơn vị ban hành với QĐ GQBT; tệp đã ký ở dòng 1 bảng Tài liệu đính kèm (bắt buộc); không nhãn Ký ngoài.
 *      Thông báo tổ chức thực hiện phục hồi danh dự: Số, Ngày, Người ký không bắt buộc. Mọi bảng Tài liệu đính kèm có dòng 1 ghi sẵn tên, nhãn Bắt buộc
 *      (trừ Chứng từ chi trả của hồ sơ Chờ chi trả). Không nhập Thành phần tham gia.
 *    - Xác minh, Thương lượng nhập đủ (theo từng thiệt hại) khi trạng thái Thương lượng, Chờ ban hành QĐ, Hoãn, Tạm đình chỉ;
 *      Chờ chi trả, Hoàn thành, Đình chỉ, Dừng: chỉ thông tin chung và tài liệu.
 *      [ctxm] Chi tiết quá trình xác minh: Cách thức xác minh là nhóm Checkbox (khoản 1 Điều 18 dự thảo Nghị định + «Khác»), xem ctHtml.
 *    - Lưu hồ sơ tồn: không trình, không ký duyệt; hồ sơ vào thẳng trạng thái đã chọn, bước tiếp theo xử lý như hồ sơ thường.
 * 2. Lưới: dòng phụ "Hồ sơ tồn" dưới Mã hồ sơ; ô lọc "Hồ sơ tồn" (sửa trực tiếp quan_ly_boi_thuong.html).
 * 3. Xem chi tiết: dải thông tin Hồ sơ tồn đầu tab Chi tiết giải quyết bồi thường (19/11 tối: bỏ nhãn trên tiêu đề khối).
 * 4. Dữ liệu mẫu (prefix HST_, Mã hồ sơ BT-2025-901..905) dựng bằng sxmBuild (seedxm).
 */
var HST_VERSION = '20261119hst1';
(function () {
    'use strict';
    var H = window.HST = {};
    var on = false, hook = null;
    function el(id) { return document.getElementById(id); }
    function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    // ------------------------------------------------------------------ Danh mục trạng thái
    var STEPS = ['Thụ lý', 'Cử người giải quyết', 'Xác minh thiệt hại', 'Thương lượng', 'Quyết định GQBT', 'Chi trả'];
    // done: số bước đã làm xong trên giấy (nhập tại form); prev: chọn «Trạng thái trước khi …» (TRUOC_OF); doc: văn bản kết thúc / tạm dừng
    var ST = [
        { v: 'CN', t: 'Cử người giải quyết bồi thường', done: 1 },
        { v: 'XM', t: 'Xác minh thiệt hại', done: 2 },
        { v: 'TL', t: 'Thương lượng', done: 3 },
        { v: 'QD', t: 'Chờ ban hành QĐ', done: 4 },
        { v: 'CT', t: 'Chờ chi trả', done: 5 },
        { v: 'HT', t: 'Hoàn thành', done: 6 },
        { v: 'HO', t: 'Hoãn giải quyết', prev: true, doc: 'Quyết định hoãn giải quyết bồi thường (Mẫu 22/BTNN)' },
        { v: 'TD', t: 'Tạm đình chỉ', prev: true, doc: 'Quyết định tạm đình chỉ giải quyết yêu cầu bồi thường' },
        { v: 'DC', t: 'Đình chỉ giải quyết', prev: true, doc: 'Quyết định đình chỉ giải quyết yêu cầu bồi thường (Mẫu 25/BTNN)' },
        { v: 'DG', t: 'Dừng giải quyết', prev: true, doc: 'Thông báo dừng giải quyết yêu cầu bồi thường (Mẫu 05/BTNN)' },
        { v: 'KT', t: 'Không thụ lý', done: 0, doc: 'Thông báo không thụ lý hồ sơ (Mẫu 04/BTNN)' }
        // 25/11: bỏ «Đã chuyển CQGQBT»: hồ sơ giấy đã chuyển do cơ quan nhận nhập với nguồn «Chuyển CQGQBT», tránh trùng vụ việc
    ];
    var PH_STEPS = ['Thông báo', 'Ý kiến phản hồi của người yêu cầu', 'Thực hiện', 'Hoàn thành'];
    var PH_CHON = [
        { v: 'CN', t: 'Cử người phục hồi danh dự', cdpd: true },
        { v: 'DG', t: 'Đang phục hồi danh dự' },
        { v: 'HO', t: 'Hoãn phục hồi danh dự' },
        { v: 'TU', t: 'Từ chối phục hồi danh dự' },
        { v: 'HT', t: 'Hoàn thành' }
    ];
    var PHS = [
        { v: 'CN', done: 0 }, { v: 'TB', done: 0 }, { v: 'PH', done: 1 }, { v: 'TC', done: 2 },
        { v: 'HO', done: 2, yk: 2 }, { v: 'TU', done: 2, yk: 3 }, { v: 'HT', done: 3 }
    ];
    // 01/12 (BA): thêm «Ý kiến khác» như luồng Phục hồi danh dự thường (ô «Nội dung ý kiến của người bị thiệt hại» bắt buộc, chuyển bước Tổ chức thực hiện)
    var YK = ['Đồng ý thực hiện phục hồi danh dự (Khoản 2 Điều 57)', 'Không đồng ý, đề xuất điều chỉnh (Khoản 3 Điều 57)', 'Đề nghị chưa thực hiện (Khoản 4 Điều 57)', 'Từ chối quyền được phục hồi danh dự (Khoản 5 Điều 57)', 'Ý kiến khác'];
    var YK_KHAC = 4;
    // Giá trị ý kiến lưu vào hồ sơ như luồng thường (tab Phục hồi danh dự của màn Xem chi tiết đọc theo giá trị này)
    var YK_GT = ['Đồng ý thực hiện', 'Không đồng ý', 'Đề nghị tạm hoãn', 'Từ chối', 'Ý kiến khác'];
    // Bước phục hồi danh dự đã nhập -> bước của tiến trình phục hồi danh dự trên màn Xem chi tiết
    var PH_DET = { TB: 'Đang thực hiện', PH: 'Chờ phản hồi', TC: 'Chờ thực thi', HO: 'Hoãn phục hồi danh dự', TU: 'Từ chối phục hồi danh dự', HT: 'Hoàn thành' };
    var TT_TL = ['Người yêu cầu bồi thường từ chối thương lượng', 'Người yêu cầu bồi thường hai lần từ chối nhận giấy mời tham gia thương lượng', 'Người yêu cầu bồi thường hai lần không đến địa điểm thương lượng khi đã nhận giấy mời mà không có lý do chính đáng', 'Đồng ý thương lượng'];
    var TL_TEN = ['Văn bản từ chối thương lượng của người yêu cầu bồi thường', 'Biên bản giao giấy mời có xác nhận của bưu tá/chính quyền địa phương', 'Biên bản xác nhận vắng mặt 02 lần'];
    // Trạng thái vụ việc sau khi lưu
    var ST_CASE = { CN: 'Cử người giải quyết bồi thường', XM: 'Xác minh thiệt hại', TL: 'Thương lượng', QD: 'Chờ ban hành QĐ', CT: 'Chờ chi trả', HT: 'Hoàn thành', HO: 'Hoãn giải quyết', TD: 'Tạm đình chỉ', DC: 'Đình chỉ giải quyết', DG: 'Dừng giải quyết', KT: 'Không thụ lý', CQ: 'Đã chuyển CQGQBT' };
    // 26/11 (BA chốt): Hoãn giải quyết / Tạm đình chỉ chọn thẳng «Trạng thái trước khi hoãn / tạm đình chỉ» theo luồng chính;
    // số bước đã làm xong = các bước đứng trước trạng thái đó
    // 26/11 (BA yêu cầu): Đình chỉ giải quyết / Dừng giải quyết cũng chọn «Trạng thái trước khi đình chỉ / dừng giải quyết»
    // theo đúng các trạng thái luồng Giải quyết YCBT cho phép (thay ô «Bước đã thực hiện trước đó»)
    var TRUOC_OF = { HO: ['XM', 'TL'], TD: ['XM', 'TL', 'QD'], DC: ['CN', 'XM', 'TL', 'QD', 'CT', 'HT'], DG: ['CN', 'XM', 'TL', 'QD'] };
    var TRUOC_DONE = { CN: 1, XM: 2, TL: 3, QD: 4, CT: 5, HT: 6 };
    var TRUOC_NHAN = { HO: 'Trạng thái trước khi hoãn / tạm đình chỉ', TD: 'Trạng thái trước khi hoãn / tạm đình chỉ', DC: 'Trạng thái trước khi đình chỉ', DG: 'Trạng thái trước khi dừng giải quyết' };
    // Dữ liệu cũ lưu «Bước đã thực hiện trước đó» (số bước đã xong) -> trạng thái trước tương ứng
    var PREV_TRUOC = ['', 'CN', 'XM', 'TL', 'QD'];
    var PH_CASE = { CN: 'Cử người phục hồi danh dự', DG: 'Đang phục hồi danh dự', HO: 'Hoãn phục hồi danh dự', TU: 'Từ chối phục hồi danh dự', HT: 'Hoàn thành' };
    // Trạng thái vụ việc hiển thị sau khi lưu (cùng quy tắc lưới Giải quyết YCBT: gqldCaseStatus / getClaimCaseStatus)
    function vvTrangThai(c) {
        try { if (typeof gqldCaseStatus === 'function') return gqldCaseStatus(c); } catch (e) { }
        return c ? c.status : '';
    }
    // Khối chi tiết (accHead_*) tương ứng bước đã nhập
    var ACC_OF_DONE = ['thuly', 'thuly', 'xacminh', 'thuongluong', 'quyetdinh', 'thucthi'];

    // ------------------------------------------------------------------ CSS (chỉ áp trong vùng hồ sơ tồn)
    function css() {
        if (el('hstCss')) return;
        var s = document.createElement('style');
        s.id = 'hstCss';
        s.textContent = [
            '.hst-top{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:14px 16px;margin-bottom:20px}',
            // 26/11 (BA yêu cầu): form Nhập / Cập nhật hồ sơ tồn - thanh nút cuối form luôn cố định dưới màn hình
            '#inlineClaimFormPanel.hst-on .inline-form-footer{position:sticky;bottom:0;z-index:30;box-shadow:0 -6px 12px -6px rgba(15,23,42,.18)}',
            '.hst-top .hst-h{font-size:13px;font-weight:700;color:#1e3a8a;text-transform:uppercase;margin-bottom:12px;display:flex;align-items:center;gap:8px}',
            '.hst-note{font-size:12px;color:#64748b;margin-top:4px}',
            '.hst-wrap .hst-grid,.hst-top .hst-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 16px}',
            '.hst-wrap .hst-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 16px}',
            '.hst-grid>div,.hst-grid2>div{display:flex;flex-direction:column;position:relative}',
            '.hst-grid>div>*,.hst-grid2>div>*{order:2}',
            '.hst-grid>div>.form-label,.hst-grid2>div>.form-label{order:0;margin-top:auto}',
            '.hst-grid>div>.hst-note,.hst-grid2>div>.hst-note{order:1;margin:-2px 0 6px}',
            '.hst-grid>div>.hst-err{order:3;position:absolute;top:100%;left:0}',
            '.hst-grid>div>.hst-loi{order:3;position:absolute;top:100%;left:0;white-space:nowrap}',
            '.hst-grid>div.hst-ph{display:block}',
            '.hst-full{grid-column:1/-1}',
            '.hst-err{display:none;color:#dc2626;font-size:12px;margin-top:4px}',
            '.hst-req{color:#ef4444;margin-left:2px}',
            '.hst-wrap{margin-top:8px}',
            '.hst-tabs{display:flex;gap:4px;border-bottom:1px solid #e2e8f0;margin:6px 0 14px}',
            '.hst-tab{padding:10px 16px;cursor:pointer;color:#64748b;font-weight:600;border-bottom:2px solid transparent;font-size:13.5px}',
            '.hst-tab.on{color:#1e3a8a;border-color:#1e3a8a}',
            '.hst-blk{border:1px solid #e2e8f0;border-radius:8px;margin-bottom:12px;background:#fff}',
            '.hst-blk-h{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#f8fafc;border-bottom:1px solid #e2e8f0;border-radius:8px 8px 0 0;font-weight:600;color:#1e293b;font-size:13.5px}',
            '.hst-blk-b{padding:14px}',
            '.hst-paper{display:inline-flex;align-items:center;gap:5px;background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;border-radius:4px;padding:2px 8px;font-size:11px;font-weight:600;white-space:nowrap}',
            '.hst-kn{border:1px dashed #cbd5e1;border-radius:6px;padding:12px;margin-top:8px;background:#fcfcfd}',
            '.hst-grid+.hst-kn{margin-top:24px}',
            '.hst-kn-h{font-size:12.5px;font-weight:600;color:#334155;margin-bottom:10px;display:flex;gap:8px;align-items:center}',
            '.hst-kn-tag{background:#fef3c7;color:#b45309;border-radius:4px;padding:1px 6px;font-size:10.5px}',
            '.hst-ph{background:repeating-linear-gradient(45deg,#f8fafc,#f8fafc 8px,#f1f5f9 8px,#f1f5f9 16px);border:1px solid #e2e8f0;border-radius:6px;padding:12px;color:#475569;font-size:12.5px}',
            '.hst-stepper{display:flex;margin:6px 0 10px;flex-wrap:wrap}',
            '.hst-st{flex:1;min-width:110px;text-align:center;font-size:11.5px;color:#94a3b8;position:relative;padding-top:26px}',
            '.hst-st::before{content:attr(data-n);position:absolute;top:0;left:50%;transform:translateX(-50%);width:22px;height:22px;border-radius:50%;background:#e2e8f0;color:#64748b;font-weight:700;line-height:22px;font-size:11px}',
            '.hst-st.done{color:#475569}.hst-st.done::before{background:#64748b;color:#fff;content:"\\2713"}',
            '.hst-st.cur{color:#1e3a8a;font-weight:400}.hst-st.cur::before{background:#1e3a8a;color:#fff}',
            '.hst-alert{border-radius:6px;padding:10px 12px;font-size:13px;margin-bottom:12px;display:flex;gap:8px;line-height:1.5}',
            '.hst-alert.i{background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a}.hst-alert.w{background:#fffbeb;border:1px solid #fde68a;color:#92400e}.hst-alert.o{background:#f0fdf4;border:1px solid #bbf7d0;color:#166534}',
            '.hst-radios{display:flex;flex-direction:column;gap:7px;font-size:13px}',
            '.hst-radios label,.hst-checks label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}',
            '.hst-checks{display:flex;flex-wrap:wrap;gap:8px 24px;font-size:13px}',
            // [ctxm] Cách thức xác minh: nhóm Checkbox mỗi lựa chọn 01 dòng, khung viền như ô nhập; thiếu thì viền đỏ
            '.hst-ct-ds{display:flex;flex-direction:column;gap:6px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;padding:8px 10px;font-size:13px}',
            '.hst-ct-ds>label{display:flex;gap:8px;align-items:flex-start;cursor:pointer;line-height:1.45}.hst-ct-ds>label input{margin-top:3px;flex-shrink:0}',
            '.hst-ct-v.is-invalid~.hst-ct-ds{border-color:#dc2626;background:#fef2f2}.hst-ct-khac textarea{font-family:inherit;font-size:13px}',
            '.hst-sub-g{font-size:13px;font-weight:600;color:#166534;margin:16px 0 8px}',
            // 08/12/2026: bảng Danh sách cán bộ giải quyết bồi thường (gqfx-bordered) theo CSS của popup Cử người giải quyết bồi thường, không nhận 03 luật dưới
            '.hst-wrap table:not(.gqfx-bordered){width:100%;border-collapse:collapse;font-size:13px}',
            '.hst-wrap table:not(.gqfx-bordered) th{background:#f8fafc;text-align:left;padding:9px 10px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#334155;white-space:nowrap}',
            '.hst-wrap table:not(.gqfx-bordered) td{padding:8px 10px;border-bottom:1px solid #e2e8f0;vertical-align:middle}',
            '#hstSteps .gqx-sec{margin:12px 0 0}',
            '.hst-tl-wrap{border:1px solid #e2e8f0;border-radius:8px;padding:12px;background:#fff}',
            '.hst-tl{border:1px solid #e2e8f0;border-radius:6px;border-collapse:separate!important;border-spacing:0;overflow:hidden;margin-bottom:10px}',
            '.hst-tl th{text-align:center!important}.hst-tl th:nth-child(2){text-align:left!important}',
            '.hst-tl td:first-child,.hst-tl td:nth-child(3),.hst-tl td:nth-child(4){text-align:center}',
            '.hst-btn-tai{background:#1e3a8a;color:#fff;border:none;border-radius:4px;padding:7px 14px;font-weight:600;font-size:12px;cursor:pointer}',
            '.hst-ic{width:32px;height:32px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;border:1px solid #e2e8f0;background:#fff;margin:0 2px;cursor:pointer}',
            '.hst-ic.eye{color:#cbd5e1}.hst-ic.del{color:#dc2626;background:#fef2f2;border-color:#fecaca}',
            // 07/12/2026: icon Xóa của bảng Cán bộ được cử giải quyết mờ khi bảng chỉ còn 01 dòng
            '.hst-ic.del.off{opacity:.35;cursor:not-allowed}',
            '.hst-cb-tu{margin-left:6px}',
            '.hst-bb{background:#fee2e2;color:#b91c1c;font-size:10.5px;font-weight:600;border-radius:10px;padding:1px 7px;margin-left:6px}',
            '.hst-kq td:first-child,.hst-kq th:first-child{min-width:320px}',
            '.hst-kq tr.grp td{background:#f8fafc;font-weight:600}.hst-kq td.num{text-align:right;white-space:nowrap}.hst-kq tr.tong td{font-weight:700;border-top:2px solid #cbd5e1}',
            '.hst-badge{display:inline-block;white-space:nowrap;background:#e5e7eb;color:#374151;border-radius:4px;padding:2px 6px;font-size:10.5px;font-weight:600;margin-top:4px}',
            // 03/12/2026 (BA chốt «Thêm nhãn»): nhãn «Hồ sơ tồn» ở dòng tiêu đề màn Chi tiết, ngay trước nhãn trạng thái (góc phải), cùng kiểu nhãn ở lưới
            '.hst-head-tag{margin-left:auto;margin-right:8px;display:inline-block;white-space:nowrap;background:#e5e7eb;color:#374151;border-radius:4px;padding:5px 10px;font-size:11px;font-weight:600;cursor:default}',
            '.hst-acc-tag{margin-left:auto;margin-right:10px;display:inline-flex;align-items:center;gap:5px;background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;border-radius:4px;padding:2px 8px;font-size:11px;font-weight:600}',
            '.hst-det-note{background:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid #64748b;border-radius:6px;padding:10px 14px;margin:0 0 14px;font-size:13px;color:#334155;display:flex;gap:8px;align-items:flex-start}',
            '@media(max-width:1100px){.hst-wrap .hst-grid,.hst-top .hst-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'
        ].join('\n');
        document.head.appendChild(s);
    }

    // ------------------------------------------------------------------ Thành phần dùng chung
    var R = '<span class="hst-req">*</span>';
    function fld(nhan, ctl, bb, note) { return '<div><label class="form-label">' + nhan + (bb ? R : '') + '</label>' + (note ? '<div class="hst-note">' + note + '</div>' : '') + ctl + '</div>'; }
    function inp(ph, v, extra) { return '<input class="form-control" placeholder="' + (ph || '') + '"' + (v != null ? ' value="' + v + '"' : '') + (extra || '') + '>'; }
    function date() { return inp('dd/mm/yyyy'); }
    function dateId(id) { return inp('dd/mm/yyyy', null, ' id="' + id + '"'); }
    function ta(ph) { return '<textarea class="form-control" rows="2" placeholder="' + ph + '"></textarea>'; }
    // 26/11 (BA yêu cầu): Không thụ lý - Lý do theo danh mục DM_55 (bắt buộc) và Diễn giải (không bắt buộc), như Không thụ lý của luồng thường
    function ktlLyDoDs() {
        try { return (window.BTNN_WF && BTNN_WF.getKtlReasons) ? BTNN_WF.getKtlReasons() : []; } catch (e) { return []; }
    }
    function ktlKhoi() {
        var cu = el('hstKtlLyDo') ? el('hstKtlLyDo').value : '', dg = el('hstKtlDg') ? el('hstKtlDg').value : '';
        return '<div class="hst-grid" style="margin-bottom:8px"><div class="hst-full"><label class="form-label">Lý do không thụ lý' + R + '</label>'
            + '<select class="form-control" id="hstKtlLyDo"><option value="">-- Chọn lý do không thụ lý --</option>'
            + ktlLyDoDs().map(function (r) { return '<option value="' + esc(r.code) + '"' + (r.code === cu ? ' selected' : '') + '>' + esc(r.name) + '</option>'; }).join('') + '</select></div>'
            + '<div class="hst-full"><label class="form-label">Diễn giải</label><textarea class="form-control" id="hstKtlDg" rows="3" maxlength="500" placeholder="Nhập nội dung diễn giải..." oninput="document.getElementById(\'hstKtlDgDem\').textContent=this.value.length">' + esc(dg) + '</textarea>'
            + '<div style="text-align:right;font-size:12px;color:#64748b;margin-top:4px"><span id="hstKtlDgDem">' + dg.length + '</span>/500 ký tự</div></div></div>';
    }
    function blk(no, title, body) {
        return '<div class="hst-blk"><div class="hst-blk-h"><span>' + no + '. ' + title + '</span></div><div class="hst-blk-b">' + body + '</div></div>';
    }
    // Bảng Tài liệu đính kèm dùng chung: rows [{ten, co_dinh}], o.bb bắt buộc, o.goiY câu gợi ý
    function tlDong(r, i) {
        var ten = r.co_dinh ? '<div style="display:flex;align-items:center">' + r.ten + '<span class="hst-bb">Bắt buộc</span></div>'
            : '<input class="form-control" placeholder="Nhập tên tài liệu, văn bản" value="' + (r.ten || '') + '">';
        return '<tr><td>' + (i + 1) + '</td><td>' + ten + '</td><td><button type="button" class="hst-btn-tai"><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button></td>'
            + '<td style="white-space:nowrap"><span class="hst-ic eye" title="Xem file"><i class="fa-solid fa-eye"></i></span>' + (r.co_dinh ? '' : '<span class="hst-ic del" title="Xóa" onclick="HST.tlXoa(this)"><i class="fa-solid fa-trash"></i></span>') + '</td></tr>';
    }
    function tlBang(rows, o) {
        o = o || {};
        return '<div class="hst-tl-wrap"><label class="form-label" style="display:flex;align-items:center;gap:6px"><i class="fa-solid fa-paperclip"></i> ' + (o.nhan || 'Tài liệu đính kèm') + (o.bb ? R : '') + '</label>'
            + '<div style="overflow-x:auto"><table class="hst-tl"><thead><tr><th style="width:56px">STT</th><th>Tên tài liệu, văn bản</th><th style="width:170px">File đính kèm</th><th style="width:100px">Thao tác</th></tr></thead><tbody>'
            + (rows && rows.length ? rows : [{}]).map(tlDong).join('') + '</tbody></table></div>'
            + '<button type="button" class="btn btn-secondary btn-sm" onclick="HST.tlThem(this)"><i class="fa-solid fa-plus"></i> Thêm tài liệu</button>'
            + '<div class="hst-note"><i class="fa-solid fa-circle-info"></i> Chấp nhận tệp .pdf, .doc, .docx, .jpg, .jpeg, .png (tối đa 50MB/tệp)' + (o.goiY ? '; ' + o.goiY : '') + '.</div></div>';
    }
    function tlCoDinh(tens, goiY) {
        return tlBang(tens.map(function (t) { return { ten: t, co_dinh: true }; }).concat([{}]), { bb: true, goiY: goiY || (tens.length > 1 ? 'các dòng ' + tens.join(', ') + ': mỗi dòng 01 tệp .pdf' : 'dòng ' + tens[0] + ': 01 tệp .pdf') });
    }
    H.tlThem = function (btn) { var tb = btn.closest('.hst-tl-wrap').querySelector('tbody'); tb.insertAdjacentHTML('beforeend', tlDong({}, tb.rows.length)); };
    H.tlXoa = function (x) { var tb = x.closest('tbody'); x.closest('tr').remove(); Array.prototype.forEach.call(tb.rows, function (r, i) { r.cells[0].textContent = i + 1; }); };
    // Văn bản đã ban hành trên giấy: Số, Ngày, Người ký (không bắt buộc), Đơn vị ban hành (QĐ GQBT), tệp đã ký ở dòng 1 bảng Tài liệu đính kèm
    function kn(title, o) {
        o = o || {};
        var ten = title.replace(/ \(Mẫu [^)]*\)$/, '');
        var rq = ''; // hồ sơ tồn: Số, Ngày, Người ký không bắt buộc, tệp văn bản đã ký bắt buộc
        var unit = o.unit ? '<div><label class="form-label">Đơn vị ban hành' + R + '</label><select class="form-control"><option>' + esc(H.unitName()) + '</option></select></div>' : '<div></div>';
        return '<div class="hst-kn"><div class="hst-kn-h"><i class="fa-solid fa-file-signature"></i> ' + title + '</div><div class="hst-grid">'
            + '<div><label class="form-label">Số văn bản' + rq + '</label>' + inp('Nhập số, ký hiệu văn bản') + '</div>'
            + '<div><label class="form-label">Ngày văn bản' + rq + '</label>' + (o.ngayId ? dateId(o.ngayId) : date()) + '</div>'
            + '<div><label class="form-label">Người ký' + rq + '</label>' + inp('Nhập họ tên, chức vụ người ký') + '</div>' + unit
            + '<div class="hst-full">' + tlCoDinh([ten].concat(o.them || [])) + '</div></div></div>';
    }
    H.unitName = function () { try { return (typeof cdpdLoginRootName === 'function' && cdpdLoginRootName()) || 'Sở Tư pháp Thành phố Hà Nội'; } catch (e) { return 'Sở Tư pháp Thành phố Hà Nội'; } };

    // ------------------------------------------------------------------ Khối Xác minh, Thương lượng
    var gon = false; // hồ sơ Chờ chi trả / đã kết thúc: nhập gọn
    function grpRow(ten, dem, de, xm, mo, cot) { return '<tr class="grp"><td><i class="fa-solid fa-chevron-' + (mo ? 'down' : 'right') + '" style="font-size:10px;margin-right:6px"></i>' + ten + ' <span style="color:#64748b;font-weight:400">(' + dem + ')</span></td><td class="num">' + de + '</td><td class="num">' + xm + '</td>' + new Array(cot - 2).join('<td></td>') + '</tr>'; }
    // [ctxm] Ô Cách thức xác minh: nhóm Checkbox theo danh sách dùng chung xmCtDs() của quan_ly_boi_thuong.html (08 cách thức khoản 1 Điều 18 dự thảo Nghị định + «Khác»),
    // mỗi lựa chọn 01 dòng; tích «Khác» hiện ô «Nội dung cách thức khác» (bắt buộc khi hiện), bỏ tích thì ẩn và xóa nội dung.
    // Ô ẩn .hst-ct-v (class form-control) đứng ở chỗ ô «Cách thức xác minh» cũ trong ảnh chụp theo thứ tự ô, giá trị JSON {m: [mã], k: nội dung Khác},
    // rỗng khi chưa chọn (kiemKhoi báo bắt buộc). Ô tích và ô nội dung có data-hst-rieng (không vào ảnh chụp).
    // Hồ sơ tồn lưu trước khi đổi (chữ tự do ở vị trí này): tích «Khác», nội dung cũ điền vào «Nội dung cách thức khác» (ctTra).
    function ctHtml() {
        var ds = typeof xmCtDs === 'function' ? xmCtDs() : [];
        return '<div class="hst-ct"><label class="form-label">Cách thức xác minh' + R + '</label>'
            + '<input type="hidden" class="form-control hst-ct-v" value="">'
            + '<div class="hst-ct-ds" style="order:1">'
            + ds.map(function (o) {
                return '<label><input type="checkbox" data-hst-rieng="1" value="' + esc(o.code) + '"' + (o.khac ? ' data-khac="1"' : '') + ' onchange="HST.ctDoi(this)"> <span>' + esc(o.name) + '</span></label>'
                    + (o.khac ? '<div class="hst-ct-khac" style="display:none;margin-left:22px"><label class="form-label">Nội dung cách thức khác' + R + '</label>'
                        + '<textarea class="form-control" data-hst-rieng="1" rows="2" maxlength="2000" placeholder="Nhập cách thức xác minh khác..." oninput="HST.ctGhi(this)"></textarea></div>' : '');
            }).join('')
            + '</div></div>';
    }
    // Đồng bộ ô ẩn theo ô tích; đã chọn thì bỏ lỗi bắt buộc của nhóm
    function ctDong(o) {
        if (!o) return;
        var v = o.querySelector('.hst-ct-v'), kh = o.querySelector('[data-khac]'), ta = o.querySelector('.hst-ct-khac textarea');
        var m = Array.prototype.map.call(o.querySelectorAll('.hst-ct-ds input[type=checkbox]:checked'), function (x) { return x.value; });
        v.value = m.length ? JSON.stringify({ m: m, k: kh && kh.checked && ta ? ta.value.trim() : '' }) : '';
        if (m.length && v.classList.contains('is-invalid')) {
            v.classList.remove('is-invalid');
            var n = v.nextElementSibling;
            if (n && n.classList.contains('hst-loi')) n.remove();
        }
    }
    H.ctDoi = function (cb) {
        var o = cb.closest('.hst-ct'); if (!o) return;
        if (cb.hasAttribute('data-khac')) {
            var w = o.querySelector('.hst-ct-khac'), ta = w && w.querySelector('textarea');
            if (w) w.style.display = cb.checked ? '' : 'none';
            if (ta && !cb.checked) {
                ta.value = ''; ta.classList.remove('is-invalid');
                var n = ta.nextElementSibling; if (n && n.classList.contains('hst-loi')) n.remove();
            }
            if (ta && cb.checked) ta.focus();
        }
        ctDong(o);
    };
    H.ctGhi = function (ta) { ctDong(ta.closest('.hst-ct')); };
    // Sau khi trả ảnh chụp (Cập nhật hồ sơ tồn): dựng lại ô tích từ ô ẩn (JSON) hoặc dữ liệu cũ (chữ tự do -> «Khác»)
    function ctTra() {
        document.querySelectorAll('#hstSteps .hst-ct').forEach(function (o) {
            var v = o.querySelector('.hst-ct-v'), s = String(v.value || '').trim(), d = null, kh = o.querySelector('[data-khac]');
            if (!s) return;
            try { d = s.charAt(0) === '{' ? JSON.parse(s) : null; } catch (e) { d = null; }
            if (!d) d = { m: kh ? [kh.value] : [], k: s };
            o.querySelectorAll('.hst-ct-ds input[type=checkbox]').forEach(function (x) { x.checked = (d.m || []).indexOf(x.value) >= 0; });
            var w = o.querySelector('.hst-ct-khac'), ta = w && w.querySelector('textarea');
            if (ta) ta.value = kh && kh.checked ? (d.k || '') : '';
            if (w) w.style.display = kh && kh.checked ? '' : 'none';
            ctDong(o);
        });
    }
    var NHOM = [['I. Thiệt hại do tài sản bị xâm phạm (Điều 23)', '0/8'], ['II. Thiệt hại do thu nhập thực tế bị mất hoặc bị giảm sút (Điều 24)', '1/4'], ['III. Thiệt hại về vật chất do người bị thiệt hại chết (Điều 25)', '0/5'], ['IV. Thiệt hại về vật chất do sức khỏe bị xâm phạm (Điều 26)', '0/5'], ['V. Thiệt hại về tinh thần (Điều 27)', '0/10'], ['VI. Các chi phí khác được bồi thường (Điều 28)', '0/4'], ['VII. Các thiệt hại khác', '0 dòng']];
    function xmKhoi() {
        var tl = '<div style="margin-top:12px">' + tlCoDinh(['Báo cáo xác minh thiệt hại']) + '</div>';
        if (gon) return '<div class="hst-note" style="margin:0 0 4px">Hồ sơ đã ban hành Quyết định giải quyết bồi thường hoặc đã kết thúc: không nhập chi tiết theo từng thiệt hại.</div>' + tl;
        var coPh = H.loai() !== 'money';
        // [ctxm] Bố cục như Khối Chi tiết quá trình xác minh của form Cập nhật kết quả xác minh: 02 cột, Cách thức xác minh là nhóm Checkbox
        var ct = '<tr><td colspan="5" style="background:#fbfdff"><div class="hst-grid2" style="padding:4px 0 4px 34px;align-items:start">' + fld('Ngày tiến hành', date(), true) + fld('Địa điểm', inp('Nhập địa điểm...'), true) + ctHtml() + fld('Cách tính', inp('Nhập cách tính...'), true) + '</div></td></tr>';
        var it = function (ten, de, chon) {
            return '<tr><td style="padding-left:34px"><label style="display:flex;gap:8px"><input type="checkbox"' + (chon ? ' checked' : '') + '> ' + ten + '</label></td><td class="num">' + de + '</td>'
                + '<td>' + (chon ? inp('', '150.000.000', ' style="text-align:right;min-width:130px"') : '') + '</td><td>' + (chon ? inp('Nhập nội dung diễn giải...', null, ' style="min-width:160px"') : '') + '</td>'
                + '<td>' + (chon ? '<button type="button" class="btn btn-secondary btn-sm"><i class="fa-solid fa-chevron-up"></i> Chi tiết</button>' : '') + '</td></tr>' + (chon ? ct : '');
        };
        var rows = NHOM.map(function (g, i) {
            if (i !== 1) return grpRow(g[0], g[1], '0 đ', '0 đ', false, 5);
            return grpRow(g[0], g[1], '160.000.000 đ', '150.000.000 đ', true, 5)
                + it('1. Thu nhập ổn định từ tiền lương, tiền công bị mất hoặc bị giảm sút của cá nhân', '160.000.000 đ', true)
                + it('2. Thu nhập không ổn định từ tiền lương, tiền công bị mất hoặc bị giảm sút của cá nhân', '-', false);
        }).join('');
        return '<div class="hst-sub-g" style="margin-top:0">Tổng số tiền theo từng hạng mục</div>'
            + '<div class="hst-note" style="margin:-4px 0 8px">Danh sách thiệt hại lấy theo Thiệt hại yêu cầu bồi thường của hồ sơ. Tích mục, nhập Mức xác minh, Nội dung diễn giải và Chi tiết quá trình xác minh từng mục như khối Xác minh thiệt hại thực tế; kết quả dùng cho bước Thương lượng, Quyết định giải quyết bồi thường trên hệ thống.</div>'
            + '<div style="overflow-x:auto"><table class="hst-kq"><thead><tr><th>Thiệt hại yêu cầu bồi thường</th><th style="text-align:right">Mức đề xuất (đ)</th><th>Mức xác minh (đ)' + R + '</th><th>Nội dung diễn giải</th><th>Chi tiết</th></tr></thead><tbody>'
            + rows + '<tr><td colspan="5" style="padding-left:34px"><button type="button" class="btn btn-secondary btn-sm"><i class="fa-solid fa-plus"></i> Thêm thiệt hại khác</button></td></tr>'
            + '<tr class="tong"><td style="text-align:right">TỔNG CỘNG:</td><td class="num">160.000.000 đ</td><td class="num">150.000.000 đ</td><td></td><td></td></tr></tbody></table></div>'
            + '<div style="margin-top:12px"><label style="display:flex;gap:8px;font-size:13px"><input type="checkbox"' + (coPh ? ' checked disabled' : '') + '> Yêu cầu phục hồi danh dự</label></div>'
            + '<div class="hst-radios" style="margin-top:8px"><label><input type="checkbox" onchange="this.closest(\'.hst-blk-b\').querySelector(\'.hstXmKd\').style.display=this.checked?\'\':\'none\'"> Thỏa thuận việc kéo dài thời gian xác minh</label></div>'
            + '<div class="hst-grid hstXmKd" style="display:none;margin:8px 0 0 24px">' + fld('Từ ngày', date(), true) + fld('Đến ngày', date()) + '</div>'
            + '<div class="hst-grid" style="margin-top:12px"><div class="hst-full"><label class="form-label">Các nội dung khác liên quan đến quá trình xác minh thiệt hại</label>' + ta('Nhập các nội dung khác liên quan đến quá trình xác minh thiệt hại (nếu có)...') + '</div></div>' + tl;
    }
    function tlKhoi() {
        return '<label class="form-label">Tình trạng tham gia thương lượng' + R + '</label><div class="hst-radios">'
            + TT_TL.map(function (t, i) { return '<label><input type="radio" name="hstTtl" value="' + i + '"' + (i === 3 ? ' checked' : '') + ' onchange="HST.tlDoi()"> ' + (i + 1) + '. ' + t + '</label>'; }).join('')
            + '</div><div id="hstTlNd" style="margin-top:12px"></div>';
    }
    H.tlDoi = function () {
        var r = document.querySelector('input[name=hstTtl]:checked'); if (!r) return;
        var v = +r.value, coPh = H.loai() !== 'money';
        var phdd = '<div style="margin-top:12px"><label style="display:flex;gap:8px;font-size:13px"><input type="checkbox"' + (coPh ? ' checked disabled' : '') + '> Yêu cầu phục hồi danh dự</label></div>';
        if (v < 3) { el('hstTlNd').innerHTML = '<div class="hst-grid"><div class="hst-full"><label class="form-label">Lý do / Diễn giải chi tiết</label>' + ta('Nhập lý do, diễn giải chi tiết (nếu có)...') + '</div></div><div style="margin-top:12px">' + tlCoDinh([TL_TEN[v]]) + '</div>' + phdd; return; }
        var it = function (ten, de, xm, chon) {
            return '<tr><td style="padding-left:34px"><label style="display:flex;gap:8px"><input type="checkbox"' + (chon ? ' checked' : '') + '> ' + ten + '</label></td><td class="num">' + de + '</td><td class="num">' + xm + '</td>'
                + '<td>' + (chon ? inp('', xm.replace(' đ', ''), ' style="text-align:right;min-width:120px"') : '') + '</td>'
                + '<td>' + (chon ? '<select class="form-control" style="min-width:150px"><option>-- Chọn --</option><option selected>Thành công</option><option>Không thành công</option><option>Không tiếp tục thương lượng</option></select>' : '') + '</td>'
                + '<td>' + (chon ? '<textarea class="form-control" rows="1" placeholder="Nhập lý do diễn giải..." style="min-width:150px"></textarea>' : '') + '</td></tr>';
        };
        var bang = gon ? '' : '<div class="hst-sub-g">Kết quả thương lượng theo từng thiệt hại yêu cầu bồi thường</div>'
            + '<div class="hst-note" style="margin:-4px 0 8px">Danh sách thiệt hại lấy theo kết quả Xác minh thiệt hại. Trạng thái thương lượng bắt buộc trên từng dòng được tích; chỉ mục Thành công nhập Mức tiền bồi thường và được tính vào tổng; Lý do diễn giải bắt buộc khi Không thành công hoặc Không tiếp tục thương lượng.</div>'
            + '<div style="overflow-x:auto"><table class="hst-kq"><thead><tr><th>Thiệt hại yêu cầu bồi thường</th><th style="text-align:right">Mức đề xuất</th><th style="text-align:right">Mức xác minh</th><th>Mức tiền bồi thường' + R + '</th><th>Trạng thái thương lượng' + R + '</th><th>Lý do diễn giải</th></tr></thead><tbody>'
            + NHOM.map(function (g, i) {
                if (i !== 1) return grpRow(g[0], g[1], '0 đ', '0 đ', false, 6);
                return grpRow(g[0], g[1], '160.000.000 đ', '150.000.000 đ', true, 6) + it('1. Thu nhập ổn định từ tiền lương, tiền công bị mất hoặc bị giảm sút của cá nhân', '160.000.000 đ', '150.000.000 đ', true) + it('2. Thu nhập không ổn định từ tiền lương, tiền công bị mất hoặc bị giảm sút của cá nhân', '-', '-', false);
            }).join('')
            + '<tr class="tong"><td style="text-align:right">TỔNG CỘNG:</td><td class="num">160.000.000 đ</td><td class="num">150.000.000 đ</td><td class="num">150.000.000 đ</td><td></td><td></td></tr></tbody></table></div>';
        el('hstTlNd').innerHTML = '<div class="hst-grid2">' + fld('Ngày thương lượng', date(), true) + fld('Địa điểm thương lượng', inp('Nhập địa điểm thương lượng...'), true) + '</div>'
            + bang + phdd
            + '<div class="hst-sub-g">Phương thức chi trả tiền bồi thường</div><div class="hst-grid">'
            + fld('Phương thức chi trả tiền bồi thường', '<select class="form-control" id="hstTlPt" onchange="HST.tlPtDoi()"><option>Nhận tiền mặt</option><option>Nhận qua chuyển khoản</option></select>', true)
            + fld('Họ và tên người nhận tiền', inp('Nhập họ và tên người nhận tiền'), true) + fld('Số giấy tờ thân nhân người nhận', inp('Nhập số giấy tờ thân nhân'), true) + '<div></div>'
            + '<div class="hst-full"><label class="form-label">Địa chỉ chi tiết người nhận' + R + '</label>' + inp('Nhập địa chỉ chi tiết người nhận') + '</div>'
            + '<div class="hstCk" style="display:none"><label class="form-label">Chủ tài khoản' + R + '</label>' + inp('Nhập tên chủ tài khoản...') + '</div>'
            + '<div class="hstCk" style="display:none"><label class="form-label">Số tài khoản' + R + '</label>' + inp('Nhập số tài khoản...') + '</div>'
            + '<div class="hstCk" style="display:none"><label class="form-label">Tên ngân hàng' + R + '</label>' + inp('Nhập tên ngân hàng...') + '</div>'
            + '<div class="hstCk" style="display:none"><label class="form-label">Chi nhánh ngân hàng</label>' + inp('Nhập chi nhánh ngân hàng (nếu có)...') + '</div></div>'
            + '<div class="hst-sub-g">Thông tin thỏa thuận khác</div>'
            + '<div class="hst-radios"><label><input type="checkbox" onchange="el_(\'hstTlKd\',this.checked)"> Thỏa thuận kéo dài thương lượng</label></div>'
            + '<div class="hst-grid" id="hstTlKd" style="display:none;margin:8px 0 0 24px">' + fld('Từ ngày', date(), true) + fld('Đến ngày', date()) + '</div>'
            + '<div class="hst-radios" style="margin-top:8px"><label><input type="checkbox" onchange="el_(\'hstTlHl\',this.checked)"> Thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường</label></div>'
            + '<div id="hstTlHl" style="display:none;margin:8px 0 0 24px">' + ta('Nhập nội dung thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường...') + '</div>'
            + '<div class="hst-grid" style="margin-top:12px"><div class="hst-full"><label class="form-label">Khôi phục quyền, lợi ích hợp pháp khác (nếu có)</label>' + ta('Nhập nội dung khôi phục quyền, lợi ích hợp pháp khác (nếu có)...') + '</div>'
            + '<div class="hst-full"><label class="form-label">Các nội dung khác</label>' + ta('Nhập các nội dung khác (nếu có)...') + '</div></div>'
            + '<div style="margin-top:12px">' + tlCoDinh(['Biên bản kết quả thương lượng việc giải quyết bồi thường']) + '</div>';
    };
    window.el_ = function (id, show) { var x = el(id); if (x) x.style.display = show ? '' : 'none'; };
    H.tlPtDoi = function () { var ck = el('hstTlPt').value === 'Nhận qua chuyển khoản'; document.querySelectorAll('#hstTlNd .hstCk').forEach(function (e) { e.style.display = ck ? '' : 'none'; }); };
    // 25/11: khối Tạm ứng hiện khi tích «Có đề nghị tạm ứng kinh phí bồi thường (Điều 44)»; ô «Số tiền đã tạm ứng» của khối Chi trả lấy từ khối Tạm ứng (0 khi không có khối)
    H.coDeNghiTu = function () { var c = el('claimNeedAdvance'); return !!(c && c.checked); };
    H.tuDoi = function () { var v = el('hstTuSo') ? el('hstTuSo').value.trim() : ''; ['hstHtTu', 'hstCtTu'].forEach(function (id) { if (el(id)) el(id).value = v || '0'; }); if (el('hstCtTb')) H.ctTinh(); };
    H.tuVe = function () { var co = el('hstTuCo').value === '1'; document.querySelectorAll('.hstTu1').forEach(function (e) { e.style.display = co ? '' : 'none'; }); };

    // ------------------------------------------------------------------ Nhánh Phục hồi danh dự
    function phMa() { return el('hstPh').value === 'DG' ? el('hstPhB').value : el('hstPh').value; }
    function phBlocks(loai, cd, nx) {
        var ma = phMa(), p = PHS.filter(function (x) { return x.v === ma; })[0] || PHS[2];
        var shown = p.v === 'HT' ? 4 : p.done;
        el('hstStepperPh').innerHTML = PH_STEPS.map(function (t, i) { return '<div class="hst-st ' + (i < shown ? 'done' : (i === p.done && p.yk == null && p.v !== 'CN' ? 'cur' : '')) + '" data-n="' + (i + 1) + '">' + t + '</div>'; }).join('');
        var nt = { CN: 'Hồ sơ cán bộ chủ động đã được phê duyệt, chờ Lãnh đạo phân công trên hệ thống.', TB: 'Thông báo tổ chức thực hiện phục hồi danh dự lập và trình ký trên hệ thống như hồ sơ thường.', PH: 'Thông báo đã ban hành trên giấy; nhập ý kiến phản hồi đã nhận của người bị thiệt hại.', TC: 'Người bị thiệt hại đã đồng ý, không đồng ý và đề xuất điều chỉnh, hoặc có ý kiến khác; ghi nhận kết quả tổ chức thực hiện trên hệ thống.', HO: 'Khi lưu, hệ thống ghi 01 lần hoãn. Cán bộ «Tiếp tục thực hiện phục hồi danh dự» trên hệ thống khi có căn cứ.', TU: 'Nhánh Phục hồi danh dự kết thúc ở «Từ chối phục hồi danh dự».', HT: 'Đã tổ chức thực hiện xong; nhánh Phục hồi danh dự «Hoàn thành».' }[p.v];
        el('hstPhNote').innerHTML = '<div class="hst-alert i"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div>' + nt + ' Người bị thiệt hại «Đã chết» thì không có bước Ý kiến phản hồi.</div></div>';
        var h = '';
        if (loai === 'honor') {
            var canBo = p.v === 'CN' ? '' : '<div class="hst-grid" style="margin-top:12px"><div><label class="form-label">Cán bộ phục hồi danh dự' + R + '</label><div class="hst-note">Tài khoản trên hệ thống, nhận hồ sơ để xử lý tiếp.</div><select class="form-control"><option>' + esc(H.me()) + '</option></select></div></div>';
            h += cd ? blk(nx(), 'Phê duyệt chủ động phục hồi danh dự', kn('Văn bản phê duyệt chủ động phục hồi danh dự') + canBo)
                : blk(nx(), 'Tiếp nhận hồ sơ - Thụ lý', '<div class="hst-grid">' + fld('Ngày thụ lý', dateId('hstNgayTl'), true) + '</div>' + kn('Thông báo thụ lý hồ sơ (Mẫu 04/BTNN)', { ngayId: 'hstNgayTbTl' }) + canBo);
        }
        if (p.done >= 1) h += blk(nx(), 'Thông báo tổ chức phục hồi danh dự', '<div class="hst-grid">'
            + '<div class="hst-full"><label class="form-label">Cơ quan thực hiện việc phục hồi danh dự' + R + '</label>' + inp('Nhập tên cơ quan thực hiện việc phục hồi danh dự') + '</div>'
            + '<div class="hst-full"><label class="form-label">Hình thức phục hồi danh dự (Điều 56)' + R + '</label><div class="hst-checks"><label><input type="checkbox" checked> Trực tiếp xin lỗi và cải chính công khai tại nơi cư trú / trụ sở (Điều 58)</label><label><input type="checkbox"> Đăng báo xin lỗi và cải chính công khai (Điều 59)</label></div></div>'
            + '<div class="hst-full"><label class="form-label">Nội dung tổ chức thực hiện phục hồi danh dự</label>' + ta('Dự kiến thời gian, địa điểm... theo văn bản đã ban hành') + '</div></div>'
            + kn('Thông báo tổ chức thực hiện phục hồi danh dự'));
        // 20/11 (Cách A): Bước 2 hiện khối Ý kiến phản hồi để nhập
        // 01/12 (PM-527, theo Phục hồi danh dự chốt 26/11): «Không đồng ý, đề xuất điều chỉnh» chuyển thẳng bước Tổ chức thực hiện như «Đồng ý»,
        // nên Bước 3 / Hoàn thành chọn được 01 trong 02 ý kiến này (02 ý kiến còn lại khóa); chọn «Không đồng ý» thì bắt buộc «Nội dung đề xuất điều chỉnh»
        // 01/12 (BA): thêm «Ý kiến khác» (cũng chuyển thẳng bước Tổ chức thực hiện): Bước 2 chọn được 05 ý kiến; Bước 3 / Hoàn thành chọn được
        // Đồng ý, Không đồng ý, Ý kiến khác (Khoản 4, Khoản 5 khóa); chọn «Ý kiến khác» thì bắt buộc «Nội dung ý kiến của người bị thiệt hại».
        // Radio «Ý kiến khác» và ô nội dung có data-hst-rieng: không nằm trong ảnh chụp theo thứ tự ô (giữ khớp hồ sơ tồn đã lưu trước), lưu riêng ở hst.yk
        if (p.done >= 2 || p.v === 'PH') {
            var sel = p.yk != null ? p.yk : 0, khoa = p.v === 'TC' || p.v === 'HT';
            var khoaO = function (i) { return khoa && (i === 2 || i === 3); };
            h += blk(nx(), 'Ý kiến phản hồi của người yêu cầu', '<div class="hst-grid">'
                + '<div class="hst-full"><label class="form-label">Ý kiến của người bị thiệt hại' + R + '</label><div class="hst-radios">' + YK.map(function (t, i) { return '<label' + (khoaO(i) ? ' style="opacity:.5;cursor:not-allowed"' : '') + '><input type="radio" name="hstYk"' + (i === sel ? ' checked' : '') + (khoaO(i) ? ' disabled' : '') + (i === YK_KHAC ? ' data-hst-rieng="1"' : '') + ' onchange="HST.ykDoi()"> ' + t + '</label>'; }).join('') + '</div>' + (khoa ? '<div class="hst-note">Đã sang bước Thực hiện: ý kiến của người bị thiệt hại là Đồng ý thực hiện phục hồi danh dự, Không đồng ý, đề xuất điều chỉnh hoặc Ý kiến khác.</div>' : '') + '</div>'
                + fld('Ngày nhận được ý kiến phản hồi', inp('dd/mm/yyyy', null, ' id="hstYkNgay"'), true) + fld('Hình thức gửi phản hồi', '<select class="form-control"><option>Bằng văn bản</option><option>Trực tiếp tại trụ sở</option><option>Khác</option></select>', true) + '<div></div><div></div>'
                + (p.v === 'HO' ? '<div class="hst-full"><label class="form-label">Lý do đề nghị chưa thực hiện' + R + '</label><textarea class="form-control" id="hstYkLyDo" rows="2" placeholder="Ghi rõ lý do đề nghị chưa thực hiện phục hồi danh dự..."></textarea></div>' : '')
                + '<div class="hst-full" id="hstYkDx"' + (sel === 1 ? '' : ' style="display:none"') + '><label class="form-label">Nội dung đề xuất điều chỉnh' + R + '</label><textarea class="form-control" id="hstYkDxTa" rows="2" placeholder="Nhập các nội dung đề nghị điều chỉnh về thời gian, địa điểm, hình thức họp xin lỗi công khai..."></textarea></div>'
                + '<div class="hst-full" id="hstYkKhac"' + (sel === YK_KHAC ? '' : ' style="display:none"') + '><label class="form-label">Nội dung ý kiến của người bị thiệt hại' + R + '</label><textarea class="form-control" id="hstYkKhacTa" data-hst-rieng="1" rows="2" placeholder="Nhập chi tiết ý kiến của người bị thiệt hại..."></textarea></div>'
                + '<div class="hst-full"><label class="form-label">Nội dung ý kiến chi tiết / Yêu cầu điều chỉnh</label>' + ta('') + '</div>'
                + '<div class="hst-full">' + tlCoDinh(['Văn bản ý kiến phản hồi của người bị thiệt hại']) + '</div></div>');
        }
        if (p.done >= 3) h += blk(nx(), 'Tổ chức thực hiện phục hồi danh dự', '<div class="hst-grid">'
            + fld('Cơ quan tổ chức', inp('Nhập tên cơ quan tổ chức'), true) + fld('Ngày tổ chức thực tế', date(), true)
            + '<div style="grid-column:span 2"><label class="form-label">Địa điểm tổ chức' + R + '</label>' + inp('Nhập địa điểm tổ chức') + '</div>'
            + '<div class="hst-full"><label class="form-label">Thông tin đăng báo xin lỗi, cải chính (Điều 59)</label>' + ta('Tên báo, số báo, ngày đăng (khi Hình thức phục hồi danh dự có Đăng báo xin lỗi và cải chính công khai)') + '</div>'
            + '<div class="hst-full">' + tlCoDinh(['Biên bản tổ chức thực hiện phục hồi danh dự']) + '</div></div>');
        return h;
    }

    // 01/12 (PM-527): chỉ hiện «Nội dung đề xuất điều chỉnh» khi chọn «Không đồng ý, đề xuất điều chỉnh (Khoản 3 Điều 57)»
    // 01/12 (BA): chỉ hiện «Nội dung ý kiến của người bị thiệt hại» khi chọn «Ý kiến khác»; ô bị ẩn thì bỏ báo lỗi bắt buộc
    H.ykDoi = function () {
        var r = document.querySelectorAll('input[name="hstYk"]');
        [[1, 'hstYkDx', 'hstYkDxTa'], [YK_KHAC, 'hstYkKhac', 'hstYkKhacTa']].forEach(function (x) {
            var w = el(x[1]); if (!w) return;
            var chon = !!(r[x[0]] && r[x[0]].checked);
            w.style.display = chon ? '' : 'none';
            var t = el(x[2]);
            if (!chon && t) { t.classList.remove('is-invalid'); var n = t.nextElementSibling; if (n && n.classList.contains('hst-loi')) n.remove(); }
        });
    };
    // Ý kiến phản hồi đã nhập (để lưu riêng và hiện ở tab Phục hồi danh dự của màn Xem chi tiết)
    function ykThuThap() {
        var r = document.querySelectorAll('#hstPhBlocks input[name="hstYk"]'); if (!r.length) return null;
        var i = Array.prototype.map.call(r, function (x) { return x.checked; }).indexOf(true);
        var v = function (id) { var x = el(id); return x ? x.value.trim() : ''; };
        return { i: i, ngay: v('hstYkNgay'), dx: i === 1 ? v('hstYkDxTa') : '', khac: i === YK_KHAC ? v('hstYkKhacTa') : '', lyDo: v('hstYkLyDo') };
    }

    // ------------------------------------------------------------------ Dựng giao diện trên form Nhập liệu hồ sơ vụ việc
    H.loai = function () { var r = document.querySelector('input[name="claimRequestType"]:checked'); return r ? r.value : 'both'; };
    H.me = function () { try { return getCurrentSimulatedOfficer() || 'Nguyễn Văn Chuyên Viên'; } catch (e) { return 'Nguyễn Văn Chuyên Viên'; } };
    function ensureUi() {
        css();
        var panel = el('inlineClaimFormPanel'); if (!panel || el('hstTop')) return;
        var body = panel.querySelector('.inline-form-body');
        // Khối trạng thái: ngay sau khối Loại yêu cầu (khối nền xanh chứa radio claimRequestType)
        var rt = document.querySelector('input[name="claimRequestType"]');
        var initBox = rt ? rt.closest('.form-group').parentNode.parentNode : null;
        var top = document.createElement('div');
        top.id = 'hstTop'; top.className = 'hst-top'; top.style.display = 'none';
        top.innerHTML = '<div class="hst-h"><i class="fa-solid fa-flag"></i> Trạng thái hiện tại của hồ sơ</div>'
            + '<div class="hst-alert i" style="margin-bottom:14px"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div>Nhập hồ sơ đã giải quyết trên giấy. Chỉ nhập các bước đã làm xong; bước hiện tại và các bước sau xử lý trên hệ thống như hồ sơ thường. Hồ sơ tồn không trình, không ký duyệt; khi lưu, hồ sơ vào thẳng trạng thái đã chọn.</div></div>'
            + '<div class="hst-grid">'
            + '<div id="hstWSt"><label class="form-label">Trạng thái Giải quyết YCBT hiện tại' + R + '</label><select class="form-control" id="hstSt" onchange="HST.render()"></select><div class="hst-err" id="hstStErr">Đây là trường bắt buộc</div></div>'
            + '<div id="hstWTruoc" style="display:none"><label class="form-label"><span id="hstTruocNhan">Trạng thái trước khi hoãn / tạm đình chỉ</span>' + R + '</label><select class="form-control" id="hstTruoc" onchange="HST.render()"></select></div>'
            + '<div id="hstWPh" style="display:none"><label class="form-label"><span id="hstPhNhan">Trạng thái Phục hồi danh dự hiện tại</span>' + R + '</label><select class="form-control" id="hstPh" onchange="HST.render()"></select></div>'
            + '<div id="hstWPhB" style="display:none"><label class="form-label">Bước phục hồi danh dự hiện tại' + R + '</label><select class="form-control" id="hstPhB" onchange="HST.render()"><option value="TB">Bước 1: Thông báo</option><option value="PH" selected>Bước 2: Ý kiến phản hồi của người yêu cầu</option><option value="TC">Bước 3: Thực hiện</option></select></div>'
            + '<div><label class="form-label">Ngày tiếp nhận' + R + '</label><input class="form-control" id="hstNgayTn" placeholder="dd/mm/yyyy"><div class="hst-err" id="hstNgayTnErr">Đây là trường bắt buộc</div></div>'
            + '<div><label class="form-label">Nơi thụ lý' + R + '</label><select class="form-control" id="hstNoiThuLy" onchange="HST.ntlDoi()"><option value="">-- Chọn nơi thụ lý --</option><option>Thụ lý tại CQGQBT</option><option>Thụ lý tại Tòa án</option></select><div class="hst-err" id="hstNoiThuLyErr">Đây là trường bắt buộc</div></div>'
            // 25/11 (nhanhl2 chốt theo quyết định của BA lead): Trường hợp khởi kiện khi Nơi thụ lý là Thụ lý tại Tòa án, để Báo cáo xếp Cột 4 - 10 của Mẫu 43/BTNN
            + '<div id="hstWTkk" style="display:none"><label class="form-label">Trường hợp khởi kiện' + R + '</label><select class="form-control" id="hstTkk" title=""><option value="">-- Chọn trường hợp khởi kiện --</option><option>Đã yêu cầu cơ quan giải quyết trước khi khởi kiện (điểm b khoản 1 và khoản 2 Điều 52)</option><option>Khởi kiện thẳng ra Tòa án, chưa từng yêu cầu cơ quan giải quyết (điểm a khoản 1 Điều 52)</option><option>Kết hợp giải quyết YCBT trong quá trình tố tụng hình sự, tố tụng hành chính tại toà</option></select><div class="hst-err" id="hstTkkErr">Đây là trường bắt buộc</div></div>'
            + '</div>';
        if (initBox && initBox.parentNode === body) body.insertBefore(top, initBox.nextSibling); else body.insertBefore(top, body.firstChild);
        // 20/11: Số hồ sơ trên giấy + Mã hồ sơ DVC (25/11: Nguồn Dịch vụ công, Chuyển CQGQBT, Xác định CQGQBT): hàng riêng ngay dưới hàng Nguồn hồ sơ / Hình thức tiếp nhận
        var ngRow = el('claimNguonHoSo') ? el('claimNguonHoSo').closest('.grid-3-cols') : null;
        if (ngRow && !el('hstRowGiay')) {
            var rg = document.createElement('div');
            rg.id = 'hstRowGiay'; rg.className = 'grid-3-cols'; rg.style.cssText = 'margin-bottom:16px;display:none';
            rg.innerHTML = '<div class="form-group"><span class="form-label">Số hồ sơ trên giấy</span><input type="text" class="form-control" id="hstSoGiay" maxlength="50" placeholder="Nhập số hồ sơ trên giấy"></div>'
                + '<div class="form-group" id="hstWDvc" style="display:none"><span class="form-label">Mã hồ sơ DVC</span><input type="text" class="form-control" id="hstDvc" maxlength="100" placeholder="Nhập mã hồ sơ DVC (nếu có)" oninput="HST.nguonDoi()"></div>';
            ngRow.parentNode.insertBefore(rg, ngRow.nextSibling);
        }
        // 25/11: Cơ quan giải quyết bồi thường của hồ sơ tồn: Combobox bắt buộc, mặc định Đơn vị của tài khoản (Phòng hoặc Ban: đơn vị cấp cha gần nhất),
        // danh sách = đơn vị đó và các đơn vị cấp trên trực tiếp tới đơn vị cấp cao nhất (như Tiếp nhận hồ sơ). Không đổi người nhận hồ sơ (người nhập vẫn chủ trì).
        var cqGoc = el('claimCqNhan');
        if (cqGoc && !el('hstCqgq')) {
            var sc = document.createElement('select'); sc.id = 'hstCqgq'; sc.className = 'form-control'; sc.style.display = 'none';
            sc.addEventListener('change', function () { H.cbNap(); }); // 07/12/2026: danh sách Cán bộ được cử giải quyết theo cơ quan đã chọn
            cqGoc.parentNode.insertBefore(sc, cqGoc.nextSibling);
            var ec = document.createElement('div'); ec.id = 'hstCqgqErr'; ec.className = 'hst-err'; ec.textContent = 'Đây là trường bắt buộc'; sc.parentNode.insertBefore(ec, sc.nextSibling);
            var lbc = cqGoc.parentNode.querySelector('.form-label');
            if (lbc) { var sao = document.createElement('span'); sao.id = 'hstCqgqSao'; sao.className = 'required'; sao.style.display = 'none'; sao.textContent = '*'; lbc.appendChild(sao); }
        }
        // Nguồn hồ sơ: chọn được
        var ng = el('claimNguonHoSo');
        if (ng && !el('hstNguon')) {
            var s = document.createElement('select');
            s.id = 'hstNguon'; s.className = 'form-control'; s.style.display = 'none'; s.onchange = function () { H.render(); };
            s.innerHTML = ['Tiếp nhận mới', 'Dịch vụ công', 'Chuyển CQGQBT', 'Xác định CQGQBT'].map(function (v) { return '<option>' + v + '</option>'; }).join('');
            ng.parentNode.insertBefore(s, ng.nextSibling);
            // 25/11: bỏ ghi chú «Nguồn gốc thật của hồ sơ giấy.» dưới ô Nguồn hồ sơ
        }
        // Các bước đã làm: cuối form
        var w = document.createElement('div');
        w.id = 'hstSteps'; w.className = 'hst-wrap'; w.style.display = 'none';
        w.innerHTML = '<div class="hst-h" style="font-size:13px;font-weight:700;color:#1e3a8a;text-transform:uppercase;margin:8px 0 4px;display:flex;align-items:center;gap:8px"><i class="fa-solid fa-box-archive"></i> Các bước đã giải quyết trên hồ sơ giấy</div>'
            + '<div class="hst-tabs"><div class="hst-tab on" id="hstTab1" onclick="HST.tab(1)">Chi tiết giải quyết bồi thường</div><div class="hst-tab" id="hstTab2" onclick="HST.tab(2)">Phục hồi danh dự</div></div>'
            + '<div id="hstFBt"><div class="hst-stepper" id="hstStepper"></div><div id="hstStNote"></div><div id="hstBlocks"></div></div>'
            + '<div id="hstFPh" style="display:none"><div class="hst-stepper" id="hstStepperPh"></div><div id="hstPhNote"></div><div id="hstPhBlocks"></div></div>';
        body.appendChild(w);
        // Nút cuối form
        var foot = panel.querySelector('.inline-form-footer');
        if (foot && !el('hstFormButtons')) {
            var b = document.createElement('div');
            b.id = 'hstFormButtons'; b.style.cssText = 'display:none; gap:10px; width:100%; justify-content:flex-end;';
            b.innerHTML = '<button class="btn btn-secondary" onclick="closeInlineClaimForm()">Hủy bỏ</button><button class="btn btn-primary" id="hstBtnSave" onclick="HST.save()"><i class="fa-solid fa-floppy-disk"></i> Lưu hồ sơ tồn</button>';
            foot.appendChild(b);
        }
        el('hstSt').innerHTML = '<option value="">-- Chọn trạng thái --</option>' + ST.map(function (s) { return '<option value="' + s.v + '">' + s.t + '</option>'; }).join('');
        document.getElementsByName('claimRequestType').forEach(function (r) { r.addEventListener('change', function () { if (on) H.render(); }); });
        // 25/11: khối Tạm ứng chỉ hiện khi tích «Có đề nghị tạm ứng kinh phí bồi thường (Điều 44)»
        if (el('claimNeedAdvance')) el('claimNeedAdvance').addEventListener('change', function () { if (on) H.render(); });
        if (window.flatpickr) try { flatpickr(el('hstNgayTn'), { dateFormat: 'd/m/Y', allowInput: true, maxDate: 'today' }); } catch (e) { }
    }
    H.tab = function (i) {
        H._tab = i;
        [1, 2].forEach(function (k) { el('hstTab' + k).classList.toggle('on', k === i); });
        el('hstFBt').style.display = i === 1 ? '' : 'none';
        el('hstFPh').style.display = i === 2 ? '' : 'none';
    };
    // Nhánh phục hồi danh dự chỉ bắt đầu sau bước Cử người giải quyết bồi thường (từ Xác minh thiệt hại trở đi)
    function chuaToiPh(sv, truoc) { return sv === 'CN' || sv === 'KT' || truoc === 'CN'; }

    // ------------------------------------------------------------------ Bảng Danh sách cán bộ giải quyết bồi thường
    // 07/12/2026 (người dùng chốt): bỏ vai trò Chủ trì / Phối hợp; danh sách tài khoản trừ Nhóm lãnh đạo; giữ tối thiểu 01 dòng; cho nhập họ tên người không có tài khoản.
    // 08/12/2026 (người dùng yêu cầu): giao diện giống hệt bảng «Danh sách cán bộ giải quyết bồi thường» của popup Cử người giải quyết bồi thường
    // (quan_ly_boi_thuong.html: cngRenderOfficers, cngCbx*, cngAddOfficerRow, cngRemoveOfficerRow): cột STT | Họ và tên cán bộ | Chức vụ | Đơn vị | Thao tác,
    // Combobox tìm kiếm cho nhập tự do, nhãn Có tài khoản / Chưa có tài khoản, Chức vụ theo tài khoản, Đơn vị là cơ quan, đơn vị của người đang đăng nhập.
    // Chép theo hàm của popup (các hàm đó gắn với biến cngRows, cngClaim của popup nên không gọi lại được); dùng lại CSS của popup.
    // 08/12/2026 đợt 6 (người dùng chốt), phần riêng của hồ sơ tồn, khác popup thường: Chức vụ không bắt buộc trên mọi dòng;
    // Đơn vị là ô chọn bắt buộc trên từng dòng: đơn vị của người đang đăng nhập và các đơn vị cấp trên trực tiếp lên tới gốc (không có cấp dưới, nhánh khác),
    // mặc định Cơ quan giải quyết bồi thường đang chọn; danh sách Chức vụ của dòng theo Đơn vị của dòng.
    function nguoiDung(ten) { var W = window.BTNN_WF; return W && W.USERS ? W.USERS.filter(function (u) { return u.name === ten; })[0] || null : null; }
    function cbFold(v) { return String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim(); }
    // Tài khoản thuộc Cơ quan giải quyết bồi thường đã chọn, trừ Nhóm lãnh đạo (cùng hàm với popup thường: thuLyOfficerOptions)
    function cbTaiKhoan() {
        var W = window.BTNN_WF, cq = el('hstCqgq') ? el('hstCqgq').value : '';
        try {
            return (W && W.thuLyOfficerOptions && cq ? W.thuLyOfficerOptions({ rootUnitId: cq }) : []).map(function (id) { return W.getUser(id); }).filter(Boolean)
                .map(function (u) { return { id: u.id, name: u.name, title: u.title || '', email: u.email || '', unit: W.unitName(u.unitId) }; });
        } catch (e) { return []; }
    }
    // Người đang đăng nhập: người dùng giả lập (ô Người dùng giả lập); tên không khớp tài khoản thì tài khoản hiện tại của thư viện luồng xử lý
    function cbNguoi() { var W = window.BTNN_WF; return nguoiDung(H.me()) || (W && W.getCurrentUser ? W.getCurrentUser() : null); }
    // 09/12/2026: Đơn vị của từng dòng cán bộ = Cơ quan giải quyết bồi thường đang chọn, chỉ đọc (Text Label, như popup Cử người giải quyết bồi thường)
    function cbDvMacDinh() { return el('hstCqgq') ? el('hstCqgq').value : ''; }
    function cbTenDv(id) { var W = window.BTNN_WF; return id && W ? W.unitName(id) : ''; }
    var cbRows = null; // [{ name, position, userId, unitId }] - như cngRows của popup; unitId luôn theo Cơ quan giải quyết bồi thường
    var cbCbx = { row: -1, items: [], active: -1 };
    // Dòng 1 mặc định: người nhập khi có trong danh sách tài khoản
    function cbMacDinh() {
        var u = nguoiDung(H.me());
        var a = u ? cbTaiKhoan().filter(function (x) { return x.id === u.id; })[0] : null;
        var dv = cbDvMacDinh();
        return [a ? { name: a.name, position: a.title || '', userId: a.id, unitId: dv } : { name: '', position: '', userId: '', unitId: dv }];
    }
    function cbCbxMenu() {
        var m = el('hstCbxMenu');
        if (!m) {
            m = document.createElement('div');
            m.id = 'hstCbxMenu';
            m.className = 'cng-cbx-menu';
            m.addEventListener('mousedown', function (e) { e.preventDefault(); });
            document.body.appendChild(m);
            window.addEventListener('scroll', cbCbxClose, true);
            window.addEventListener('resize', cbCbxClose);
        }
        return m;
    }
    function cbCbxClose(e) {
        if (e && e.type === 'scroll' && e.target === el('hstCbxMenu')) return;
        var m = el('hstCbxMenu'); if (m) m.style.display = 'none'; cbCbx.row = -1; cbCbx.active = -1;
    }
    // Lọc theo họ tên / chức vụ / đơn vị, không phân biệt dấu; bỏ tài khoản đã chọn ở dòng khác
    function cbCbxFilter(i) {
        var q = cbFold(cbRows[i] && cbRows[i].userId ? '' : (cbRows[i] || {}).name);
        var taken = cbRows.map(function (r, k) { return k !== i ? r.userId : ''; }).filter(Boolean);
        return cbTaiKhoan().filter(function (a) { return taken.indexOf(a.id) < 0; }).filter(function (a) {
            if (!q) return true;
            var hay = cbFold(a.name + ' ' + a.title + ' ' + a.unit);
            return q.split(/\s+/).every(function (t) { return hay.indexOf(t) >= 0; });
        });
    }
    function cbCbxOpen(i) {
        var inp = el('hstCbO' + i);
        if (!inp || !cbRows || !cbRows[i]) return;
        var m = cbCbxMenu();
        cbCbx.row = i;
        cbCbx.items = cbCbxFilter(i);
        cbCbx.active = cbCbx.items.length ? 0 : -1;
        var typed = (cbRows[i].name || '').trim();
        var opts = cbCbx.items.map(function (a, k) {
            return '<div class="cng-cbx-opt' + (k === cbCbx.active ? ' active' : '') + (a.id === cbRows[i].userId ? ' selected' : '') + '" data-k="' + k + '" onclick="HST.cbxPick(' + k + ')">'
                + '<div class="cng-cbx-name">' + esc(a.name) + '</div><div class="cng-cbx-sub">' + esc(a.title || '--') + ' • ' + esc(a.unit) + '</div></div>';
        }).join('');
        var empty = !cbCbx.items.length ? '<div class="cng-cbx-empty"><i class="fa-solid fa-circle-info"></i> Không tìm thấy cán bộ trên hệ thống.</div>' : '';
        var free = typed && !cbRows[i].userId ? '<div class="cng-cbx-free" onclick="HST.cbxKeepFree()"><i class="fa-solid fa-keyboard"></i> Dùng họ tên đã nhập: <b>' + esc(typed) + '</b> <span class="cng-tag free">Chưa có tài khoản</span></div>' : '';
        m.innerHTML = opts + empty + free;
        var r = inp.getBoundingClientRect();
        var below = window.innerHeight - r.bottom;
        m.style.display = 'block';
        m.style.left = r.left + 'px';
        m.style.width = Math.max(r.width, 360) + 'px';
        if (below < 260 && r.top > below) { m.style.top = ''; m.style.bottom = (window.innerHeight - r.top + 2) + 'px'; }
        else { m.style.bottom = ''; m.style.top = (r.bottom + 2) + 'px'; }
    }
    function cbTagHtml(r) {
        if (!r || !(r.name || '').trim()) return '';
        return r.userId ? '<span class="cng-tag acc"><i class="fa-solid fa-user-check"></i> Có tài khoản</span>' : '<span class="cng-tag free"><i class="fa-solid fa-user-pen"></i> Chưa có tài khoản</span>';
    }
    function cbSyncTag(i) { var t = el('hstCbO' + i + 'Tag'); if (t) t.innerHTML = cbTagHtml(cbRows[i]); }
    function cbClearErr(id) { var x = el(id); if (x) x.classList.remove('is-invalid'); var er = el(id + 'Err'); if (er) er.style.display = 'none'; }
    function cbSetErr(id, msg) { var x = el(id); if (x) x.classList.add('is-invalid'); var er = el(id + 'Err'); if (er) { er.textContent = msg || 'Đây là trường bắt buộc'; er.style.display = 'block'; } return x; }
    // Gõ vào ô: bỏ liên kết tài khoản đã chọn (dòng thành nhập tự do cho tới khi chọn lại từ danh sách)
    H.cbxInput = function (i, v) {
        if (!cbRows || !cbRows[i]) return;
        cbRows[i].name = v;
        cbRows[i].userId = '';
        cbClearErr('hstCbO' + i);
        cbSyncTag(i);
        cbCbxOpen(i);
    };
    // Chọn tài khoản: điền Họ và tên, Chức vụ theo tài khoản (cho phép sửa Chức vụ)
    H.cbxPick = function (k) {
        var i = cbCbx.row, a = cbCbx.items[k], W = window.BTNN_WF;
        if (i < 0 || !a || !cbRows[i]) return;
        cbRows[i].name = a.name;
        cbRows[i].userId = a.id;
        if (a.title) cbRows[i].position = a.title;
        var inp = el('hstCbO' + i); if (inp) inp.value = a.name;
        var pos = el('hstCbP' + i);
        if (pos && pos.tagName === 'SELECT') { if (W) pos.innerHTML = W.chucVuOptionsHtml(cbRows[i].unitId, cbRows[i].position || ''); }
        else if (pos) pos.value = cbRows[i].position || ''; // ô Chức vụ (Combobox cho nhập tự do): điền chức vụ theo tài khoản
        cbClearErr('hstCbO' + i);
        cbSyncTag(i);
        cbCbxClose();
    };
    H.cbxKeepFree = function () { var i = cbCbx.row; cbCbxClose(); if (i >= 0) cbSyncTag(i); };
    H.cbxOpen = function (i) { cbCbxOpen(i); };
    H.cbxKey = function (e, i) {
        var m = el('hstCbxMenu'), open = cbCbx.row === i && !!m && m.style.display === 'block';
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!open) { cbCbxOpen(i); return; }
            var n = cbCbx.items.length;
            if (!n) return;
            cbCbx.active = (cbCbx.active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
            document.querySelectorAll('#hstCbxMenu .cng-cbx-opt').forEach(function (x, k) { x.classList.toggle('active', k === cbCbx.active); if (k === cbCbx.active) x.scrollIntoView({ block: 'nearest' }); });
        } else if (e.key === 'Enter') {
            if (open && cbCbx.active >= 0) { e.preventDefault(); H.cbxPick(cbCbx.active); }
            else if (open) { e.preventDefault(); H.cbxKeepFree(); }
        } else if (e.key === 'Escape' && open) {
            e.preventDefault(); e.stopPropagation(); cbCbxClose();
        }
    };
    H.cbxBlur = function (i) { setTimeout(function () { if (cbCbx.row === i && document.activeElement !== el('hstCbO' + i)) cbCbxClose(); }, 120); };
    H.cbPos = function (i, v) { if (cbRows && cbRows[i]) cbRows[i].position = v; };
    // Chức vụ: Combobox có tìm kiếm cho nhập tự do, dùng chung với popup Cử người giải quyết bồi thường (gqCvHtml, gqCvReg trong quan_ly_boi_thuong.html);
    // danh sách DM_58 theo Loại cơ quan của Đơn vị của dòng; trang chưa có bộ dùng chung thì giữ ô chọn như cũ
    function cbCvHtml(i, r) {
        var W = window.BTNN_WF, id = 'hstCbP' + i;
        if (typeof window.gqCvHtml !== 'function' || !window.gqCvReg) {
            return '<select id="' + id + '" data-hst-rieng="1" class="form-control" onchange="HST.cbPos(' + i + ', this.value)">' + W.chucVuOptionsHtml(r.unitId, r.position || '') + '</select>';
        }
        window.gqCvReg[id] = { unit: function () { return cbRows && cbRows[i] ? cbRows[i].unitId : ''; }, set: function (v) { H.cbPos(i, v); } };
        return window.gqCvHtml(id, r.position || '', ' data-hst-rieng="1"');
    }
    // Vẽ các dòng (như cngRenderOfficers); ô có data-hst-rieng: không nằm trong ảnh chụp theo thứ tự ô, lưu riêng ở hst.cb
    function cbVe() {
        var W = window.BTNN_WF, body = el('hstCbBody');
        if (!body || !W) return;
        cbCbxClose();
        if (typeof window.gqCvClose === 'function') window.gqCvClose();
        if (!cbRows || !cbRows.length) cbRows = cbMacDinh();
        var dvMd = cbDvMacDinh();
        cbRows.forEach(function (r) { r.unitId = dvMd; }); // mọi dòng: Đơn vị theo Cơ quan giải quyết bồi thường đang chọn
        if (window.gqCvReg) Object.keys(window.gqCvReg).forEach(function (k) { if (/^hstCbP\d+$/.test(k)) delete window.gqCvReg[k]; });
        body.innerHTML = cbRows.map(function (r, i) {
            return '<tr>'
                + '<td style="padding:6px 8px; text-align:center; vertical-align:top; padding-top:14px;">' + (i + 1) + '</td>'
                + '<td style="padding:6px 8px; vertical-align:top;"><div class="cng-cbx"><input type="text" id="hstCbO' + i + '" data-hst-rieng="1" class="form-control" maxlength="100" autocomplete="off" role="combobox" aria-autocomplete="list" placeholder="Chọn hoặc nhập họ và tên cán bộ" value="' + esc(r.name || '') + '" oninput="HST.cbxInput(' + i + ', this.value)" onfocus="HST.cbxOpen(' + i + ')" onclick="HST.cbxOpen(' + i + ')" onblur="HST.cbxBlur(' + i + ')" onkeydown="HST.cbxKey(event, ' + i + ')">'
                + '<i class="fa-solid fa-chevron-down cng-cbx-caret" onmousedown="event.preventDefault(); var x = document.getElementById(\'hstCbO' + i + '\'); x.focus(); HST.cbxOpen(' + i + ');"></i></div>'
                + '<div id="hstCbO' + i + 'Tag" class="cng-tag-wrap">' + cbTagHtml(r) + '</div><div id="hstCbO' + i + 'Err" class="gqx-err">Đây là trường bắt buộc</div></td>'
                + '<td style="padding:6px 8px; vertical-align:top;">' + cbCvHtml(i, r) + '</td>'
                + '<td style="padding:6px 8px; vertical-align:top; padding-top:14px;"><span id="hstCbU' + i + '" class="gqnl-unit-label" style="color:#334155;">' + (esc(cbTenDv(r.unitId)) || '--') + '</span></td>'
                + '<td style="width:72px; padding:6px 4px; vertical-align:top; text-align:center;">' + (cbRows.length > 1 ? '<button type="button" class="btn btn-secondary btn-sm gqx-danger" title="Xóa cán bộ" onclick="HST.cbXoa(' + i + ')"><i class="fa-solid fa-trash"></i></button>' : '') + '</td>'
                + '</tr>';
        }).join('');
    }
    function cbBang() {
        return '<div class="gqx-sec"><div class="gqx-sec-title"><i class="fa-solid fa-user-tie"></i> Danh sách cán bộ giải quyết bồi thường<span class="gqx-req">*</span></div>'
            + '<div style="overflow-x:auto;"><table class="data-table gqfx-bordered" style="width:100%; min-width:900px; border-collapse:collapse; font-size:13px; table-layout:fixed;">'
            + '<thead><tr style="background:#f1f5f9;">'
            + '<th style="width:56px; padding:8px; text-align:center; white-space:nowrap;">STT</th>'
            + '<th style="width:36%; padding:8px; text-align:center; white-space:nowrap;">Họ và tên cán bộ</th>'
            + '<th style="width:24%; padding:8px; text-align:center; white-space:nowrap;">Chức vụ</th>'
            + '<th style="padding:8px; text-align:center; white-space:nowrap;">Đơn vị</th>'
            + '<th style="width:72px; min-width:72px; max-width:72px; padding:8px 4px; text-align:center; white-space:nowrap;">Thao tác</th>'
            + '</tr></thead><tbody id="hstCbBody"></tbody></table></div>'
            + '<button type="button" class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="HST.cbThem()"><i class="fa-solid fa-plus"></i> Thêm cán bộ</button></div>';
    }
    // Thêm cán bộ / Xóa cán bộ (như cngAddOfficerRow, cngRemoveOfficerRow): luôn giữ tối thiểu 01 dòng
    H.cbThem = function () { if (!cbRows) cbRows = cbMacDinh(); cbRows.push({ name: '', position: '', userId: '', unitId: cbDvMacDinh() }); cbVe(); };
    H.cbXoa = function (i) { if (cbRows && cbRows.length > 1) { cbRows.splice(i, 1); cbVe(); } };
    // Đổi Cơ quan giải quyết bồi thường: vẽ lại (danh sách tài khoản; Đơn vị của mọi dòng theo cơ quan mới; danh sách Chức vụ theo cơ quan mới).
    // Chức vụ giữ nguyên: giá trị không thuộc danh sách chức vụ của cơ quan mới được giữ như giá trị nhập tự do.
    H.cbNap = function () {
        if (!el('hstCbBody')) return;
        cbVe();
    };
    // Danh sách cán bộ đã nhập, bỏ dòng trống; người nhập tự do có freeText (không nhận hồ sơ)
    function cbLay() {
        var W = window.BTNN_WF;
        return (cbRows || []).map(function (r) {
            var t = String(r.name || '').trim().replace(/\s+/g, ' '); if (!t) return null;
            var u = r.userId && W ? W.getUser(r.userId) : null;
            return { userId: u ? r.userId : '', name: t, position: String(r.position || '').trim(), email: u ? (u.email || '') : '', unitId: r.unitId || '', unit: cbTenDv(r.unitId), freeText: !u };
        }).filter(Boolean);
    }
    // Lưu (như cngValidateOfficer): Họ và tên cán bộ bắt buộc trên từng dòng (Đơn vị chỉ đọc, theo Cơ quan giải quyết bồi thường); riêng hồ sơ tồn: Chức vụ không bắt buộc (08/12/2026 đợt 6);
    // riêng hồ sơ tồn: 02 dòng cùng tài khoản hoặc cùng họ tên nhập tự do -> [MSG-ERR-BTNN-HST-002] dưới ô Họ và tên cán bộ của dòng sau
    function cbKiem() {
        if (!el('hstCbBody') || !cbRows) return null;
        var f = null, da = {};
        var loi = function (id, msg) { var x = cbSetErr(id, msg); f = f || x; }; // báo lỗi ở mọi ô lỗi, focus ô lỗi đầu tiên
        cbRows.forEach(function (r, i) {
            var ten = String(r.name || '').trim();
            if (!ten) loi('hstCbO' + i);
            else {
                var k = r.userId ? 'tk:' + r.userId : 'tu:' + ten.toLowerCase().replace(/\s+/g, ' '); // không phân biệt chữ hoa, chữ thường và khoảng trắng thừa
                if (da[k]) loi('hstCbO' + i, 'Cán bộ đã có trong danh sách.'); else { da[k] = 1; cbClearErr('hstCbO' + i); }
            }
        });
        return f;
    }
    H.render = function () {
        if (!on) return;
        H.nguonDoi();
        var loai = H.loai(), sv = el('hstSt').value, s = ST.filter(function (x) { return x.v === sv; })[0];
        var bt = loai !== 'honor';
        el('hstWSt').style.display = bt ? '' : 'none';
        var dsTruoc = bt && s ? TRUOC_OF[s.v] : null;
        el('hstWTruoc').style.display = dsTruoc ? '' : 'none';
        if (dsTruoc) {
            var tc = el('hstTruoc').value;
            el('hstTruocNhan').textContent = TRUOC_NHAN[s.v];
            el('hstTruoc').innerHTML = dsTruoc.map(function (k) { return '<option value="' + k + '">' + ST_CASE[k] + '</option>'; }).join('');
            el('hstTruoc').value = dsTruoc.indexOf(tc) >= 0 ? tc : 'XM';
        }
        // 25/11: Yêu cầu cả hai + «Cử người giải quyết bồi thường»: ẩn Trạng thái, Bước phục hồi danh dự và tab Phục hồi danh dự (nhánh PHDD bắt đầu sau bước Cử người)
        // 26/11: Không thụ lý chưa tới nhánh phục hồi danh dự; Đình chỉ / Dừng có Trạng thái trước = Cử người giải quyết bồi thường cũng ẩn
        var ph = loai !== 'money' && !(loai === 'both' && chuaToiPh(sv, dsTruoc ? el('hstTruoc').value : ''));
        el('hstWPh').style.display = ph ? '' : 'none';
        el('hstTab1').style.display = bt ? '' : 'none';
        el('hstTab2').style.display = ph ? '' : 'none';
        H.tab(!ph ? 1 : !bt ? 2 : (H._tab || 1));
        el('hstPhNhan').textContent = loai === 'honor' ? 'Trạng thái Giải quyết YCBT hiện tại' : 'Trạng thái Phục hồi danh dự hiện tại';
        H.vbccTieuDe(loai);
        // 20/11: hồ sơ Chỉ PHDD -> Nơi thụ lý mặc định Thụ lý tại CQGQBT, không cho sửa
        var ntl = el('hstNoiThuLy');
        if (loai === 'honor') { ntl.value = 'Thụ lý tại CQGQBT'; ntl.disabled = true; ntl.classList.remove('is-invalid'); el('hstNoiThuLyErr').style.display = 'none'; ntl.dataset.auto = '1'; }
        else if (ntl.disabled) { ntl.disabled = false; if (ntl.dataset.auto) { ntl.value = ''; delete ntl.dataset.auto; } }
        H.ntlDoi();
        var cd = H.cd();
        var cur = el('hstPh').value;
        el('hstPh').innerHTML = PH_CHON.filter(function (x) { return !x.cdpd || cd; }).map(function (x) { return '<option value="' + x.v + '">' + x.t + '</option>'; }).join('');
        el('hstPh').value = PH_CHON.some(function (x) { return x.v === cur && (!x.cdpd || cd); }) ? cur : 'DG';
        el('hstWPhB').style.display = ph && el('hstPh').value === 'DG' ? '' : 'none';
        var done = !bt || !s ? 0 : (s.prev ? TRUOC_DONE[el('hstTruoc').value] : s.done);
        gon = !!(bt && s && ['HT', 'CT', 'DC', 'DG'].indexOf(s.v) >= 0);
        el('hstStepper').innerHTML = bt ? STEPS.map(function (t, i) { return '<div class="hst-st ' + (i < done ? 'done' : (i === done && s && !s.prev && !s.doc && done < 6 ? 'cur' : '')) + '" data-n="' + (i + 1) + '">' + t + '</div>'; }).join('') : '';
        var note = '';
        if (bt && !s) note = '<div class="hst-alert i"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div>Chọn Trạng thái Giải quyết YCBT hiện tại để hiển thị các bước cần nhập.</div></div>';
        else if (bt) {
            if (s.v === 'HT') note = '<div class="hst-alert w"><i class="fa-solid fa-triangle-exclamation" style="margin-top:3px"></i><div>Hồ sơ <b>Hoàn thành</b>: Quyết định và Chi trả chỉ ghi nhận tại hồ sơ, <b>không tạo bản ghi</b> tại Quyết định giải quyết bồi thường và Kinh phí. Số tiền, ngày hoàn tất chi trả dùng làm căn cứ lập hồ sơ hoàn trả.</div></div>';
            else if (s.v === 'CT') note = '<div class="hst-alert o"><i class="fa-solid fa-circle-check" style="margin-top:3px"></i><div>Hồ sơ <b>Chờ chi trả</b>: khi lưu, hệ thống tạo bản ghi Quyết định giải quyết bồi thường «Có hiệu lực» và bản ghi Chi trả tiền bồi thường tại <b>Kinh phí</b>. Cán bộ tiếp tục theo dõi chi trả tại Kinh phí như bản ghi thường.</div></div>';
            else if (s.doc) note = '<div class="hst-alert i"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div>Trạng thái <b>' + s.t + '</b>: nhập các bước đã làm' + (s.prev ? ' trước đó' : '') + ' và văn bản «' + s.doc.replace(/ \(Mẫu [^)]*\)$/, '') + '».</div></div>';
            else note = '<div class="hst-alert i"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div>Nhập ' + done + ' bước đã làm. Bước «' + STEPS[done] + '» và các bước sau xử lý tiếp trên hệ thống như hồ sơ thường.</div></div>';
        }
        el('hstStNote').innerHTML = note;
        var h = '', n = 0;
        if (bt && s) {
            if (done >= 1) h += blk(++n, 'Tiếp nhận hồ sơ bồi thường - Thụ lý', '<div class="hst-grid">' + fld('Ngày thụ lý', dateId('hstNgayTl'), true) + '</div>' + kn('Thông báo thụ lý hồ sơ (Mẫu 04/BTNN)', { ngayId: 'hstNgayTbTl' }));
            // 07/12/2026 - 08/12/2026 (người dùng yêu cầu): bảng Danh sách cán bộ giải quyết bồi thường giống popup Cử người giải quyết bồi thường, không có vai trò Chủ trì / Phối hợp
            if (done >= 2) h += blk(++n, 'Tiếp nhận hồ sơ bồi thường - Cử người giải quyết bồi thường', kn('Quyết định cử người giải quyết bồi thường (Mẫu 06/BTNN)') + cbBang());
            // 25/11: Tạm ứng chỉ có sau bước Cử người giải quyết bồi thường và khi tích «Có đề nghị tạm ứng kinh phí bồi thường (Điều 44)».
            // Ẩn ở «Cử người giải quyết bồi thường», «Không thụ lý» và khi Trạng thái trước khi đình chỉ / dừng giải quyết = Cử người giải quyết bồi thường. Không còn ô chọn Chưa / Đã tạm ứng: chỉ nhập khi đã tạm ứng xong.
            if (done >= 2 && s.v !== 'KT' && H.coDeNghiTu()) h += blk(++n, 'Tạm ứng kinh phí bồi thường (nếu có)', '<div class="hst-grid">'
                + '<div><label class="form-label">Số tiền đã tạm ứng thực tế (VNĐ)' + R + '</label>' + inp('0', null, ' id="hstTuSo" style="text-align:right" oninput="HST.tuDoi()"') + '</div>'
                + '<div><label class="form-label">Ngày chi tạm ứng' + R + '</label>' + date() + '</div><div></div><div></div></div>'
                + kn('Quyết định tạm ứng kinh phí bồi thường', { them: ['Chứng từ chi tạm ứng kinh phí bồi thường'] })
                // 25/11: hồ sơ tồn không tạo bản ghi Tạm ứng ở mọi trạng thái; chỉ hồ sơ Hoàn thành có câu thông báo (BA chốt)
                + (s.v === 'HT' ? '<div class="hst-alert i" style="margin:12px 0 0"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div>Hồ sơ <b>Hoàn thành</b>: số tạm ứng chỉ ghi nhận tại hồ sơ, không tạo bản ghi tại Kinh phí.</div></div>' : ''));
            if (done >= 3) h += blk(++n, 'Xác minh thiệt hại thực tế', xmKhoi());
            if (done >= 4) h += blk(++n, 'Thương lượng giải quyết bồi thường', tlKhoi());
            if (done >= 5) h += blk(++n, 'Quyết định giải quyết bồi thường', '<div class="hst-grid">' + fld('Tổng số tiền bồi thường (VNĐ)', '<input class="form-control" id="hstQdTong" value="250.000.000" style="text-align:right" oninput="HST.ctTinh()">', true) + fld('Ngày có hiệu lực', date(), true) + '</div>' + kn('Quyết định giải quyết bồi thường (Mẫu 18/BTNN)', { unit: true }));
            if (done >= 6) h += blk(++n, 'Chi trả tiền bồi thường', '<div class="hst-grid">' + fld('Số tiền đã tạm ứng (VNĐ)', inp('0', '0', ' id="hstHtTu" readonly style="text-align:right"')) + fld('Số tiền đã chi trả (VNĐ)', inp('0', null, ' style="text-align:right"'), true) + fld('Ngày hoàn tất chi trả', date(), true) + '<div></div>'
                + '<div class="hst-full">' + tlCoDinh(['Chứng từ chi trả tiền bồi thường']) + '</div></div>');
            if (s.v === 'CT') h += blk(++n, 'Chi trả tiền bồi thường - tình hình đến thời điểm nhập', '<div class="hst-grid">'
                + fld('Thông báo chi trả tiền bồi thường', '<select class="form-control" id="hstCtTb" onchange="HST.ctTinh()"><option value="0">Chưa ban hành</option><option value="1">Đã ban hành</option></select>', true)
                + fld('Số tiền đã tạm ứng (VNĐ)', '<input class="form-control" id="hstCtTu" value="0" readonly style="text-align:right">')
                + fld('Số tiền đã chi trả (VNĐ)', '<input class="form-control" id="hstCtDc" value="100.000.000" oninput="HST.ctTinh()" style="text-align:right">')
                + '<div><label class="form-label" id="hstCtNgayNhan">Ngày chi trả</label>' + inp('dd/mm/yyyy', null, ' id="hstCtNgay"') + '</div>'
                + fld('Số tiền còn phải chi trả (VNĐ)', '<input class="form-control" id="hstCtCl" readonly style="text-align:right;font-weight:600">', false, '= Tổng số tiền bồi thường - đã tạm ứng - đã chi trả.')
                + '</div><div id="hstCtKn"></div><div style="margin-top:12px">' + tlBang([{ ten: 'Chứng từ chi trả tiền bồi thường' }]) + '</div>'
                + '<div class="hst-alert i" style="margin:12px 0 0"><i class="fa-solid fa-circle-info" style="margin-top:3px"></i><div id="hstCtNote"></div></div>');
            if (s.doc) h += blk(++n, s.t, (s.cq ? '<div class="hst-grid" style="margin-bottom:8px"><div class="hst-full"><label class="form-label">Cơ quan nhận hồ sơ' + R + '</label>' + inp('Nhập tên cơ quan giải quyết bồi thường nhận hồ sơ') + '</div></div>' : '') + (s.v === 'KT' ? ktlKhoi() : '') + kn(s.doc));
        }
        el('hstBlocks').innerHTML = h;
        cbVe(); // 08/12/2026: các dòng Danh sách cán bộ giải quyết bồi thường giữ trong cbRows khi dựng lại các khối
        var m = 0;
        el('hstPhBlocks').innerHTML = ph ? phBlocks(loai, cd, function () { return ++m; }) : '';
        if (!ph) { el('hstStepperPh').innerHTML = ''; el('hstPhNote').innerHTML = ''; }
        H.tuDoi();
        if (el('hstTlNd')) H.tlDoi();
        if (el('hstCtTb')) H.ctTinh();
    };
    var so = function (v) { return +String(v || '').replace(/\D/g, '') || 0; };
    var tien = function (n) { return n.toLocaleString('vi-VN'); };
    H.ctTinh = function () {
        if (!el('hstCtTb')) return;
        var tong = el('hstQdTong') ? so(el('hstQdTong').value) : 0, con = Math.max(0, tong - so(el('hstCtTu').value) - so(el('hstCtDc').value));
        el('hstCtCl').value = tien(con);
        // 25/11: Ngày chi trả bắt buộc khi Số tiền đã chi trả lớn hơn 0
        if (el('hstCtNgayNhan')) el('hstCtNgayNhan').innerHTML = 'Ngày chi trả' + (so(el('hstCtDc').value) > 0 ? R : '');
        var da = el('hstCtTb').value === '1';
        el('hstCtKn').innerHTML = da ? kn('Thông báo chi trả tiền bồi thường (Mẫu 32/BTNN)') : '';
        el('hstCtNote').innerHTML = 'Khi lưu, hệ thống tạo bản ghi <b>Chi trả tiền bồi thường</b> tại Kinh phí, trạng thái <b>' + (da ? 'Chờ chi trả' : 'Chờ thông báo chi trả') + '</b>, Số tiền còn phải chi trả <b>' + tien(con) + '</b> đ. Số tiền đã chi trả ghi vào lịch sử chi trả của bản ghi với nhãn «Hồ sơ tồn». Phần còn lại cán bộ tiếp tục ' + (da ? 'Cập nhật chi trả' : 'Trình thông báo chi trả, Cập nhật chi trả') + ' hoặc Trả lại ngân sách nhà nước tại Kinh phí.';
    };

    // ------------------------------------------------------------------ Bật / tắt chế độ hồ sơ tồn trên form
    // 26/11 (BA yêu cầu): bảng Tài liệu đính kèm chung của form Nhập / Cập nhật hồ sơ tồn mặc định 01 dòng trống
    function motDongTrong() {
        try { if (!document.querySelector('#claimDynamicDocsBody > tr') && typeof addNewDocRow === 'function') addNewDocRow(); } catch (e) { }
    }
    // 26/11 (BA yêu cầu): khối Nguồn hồ sơ ... Pháp luật áp dụng của form hồ sơ tồn gọn còn 02 dòng:
    // dòng 1 Nguồn hồ sơ / Hình thức tiếp nhận / Lĩnh vực; dòng 2 Số hồ sơ trên giấy / (Mã hồ sơ DVC) / Ngày văn bản yêu cầu bồi thường / Pháp luật áp dụng
    function oCua(id) { var x = el(id); return x ? x.closest('.form-group') : null; }
    function haiDong(v) {
        var rg = el('hstRowGiay'), ngay = oCua('claimRequestDocDate'), luat = oCua('claimApplicableLaw');
        if (!rg || !ngay || !luat) return;
        if (v) {
            if (!H._luoiGoc) H._luoiGoc = ngay.parentNode;
            if (ngay.parentNode !== rg) { rg.appendChild(ngay); rg.appendChild(luat); }
            H._luoiGoc.style.display = 'none';
        } else if (H._luoiGoc && ngay.parentNode === rg) {
            H._luoiGoc.appendChild(ngay); H._luoiGoc.appendChild(luat); H._luoiGoc.style.display = '';
        }
        cotDong2();
    }
    function cotDong2() {
        var rg = el('hstRowGiay'); if (!rg) return;
        var n = Array.prototype.filter.call(rg.children, function (x) { return x.style.display !== 'none'; }).length;
        rg.style.gridTemplateColumns = 'repeat(' + Math.max(3, n) + ', minmax(0, 1fr))';
    }
    function setMode(v) {
        ensureUi();
        on = !!v;
        if (el('inlineClaimFormPanel')) el('inlineClaimFormPanel').classList.toggle('hst-on', on);
        var show = function (id, s, d) { var x = el(id); if (x) x.style.display = s ? (d || '') : 'none'; };
        show('hstTop', on); show('hstSteps', on); show('hstFormButtons', on, 'flex'); show('hstRowGiay', on);
        haiDong(on);
        // 20/11: hồ sơ tồn không có trường Mã vụ việc (hệ thống cấp mã mới khi lưu)
        var vv = el('claimVuViecBlock');
        if (vv) { if (on) { if (vv.dataset.hstDisp == null) vv.dataset.hstDisp = vv.style.display || ''; vv.style.display = 'none'; } else if (vv.dataset.hstDisp != null) { vv.style.display = vv.dataset.hstDisp; delete vv.dataset.hstDisp; } }
        if (on) {
            ['defaultFormButtons', 'rejectFlowButtonsContainer', 'bosungFlowButtonsContainer', 'cdpdFormButtons', 'cdpdModeBlock'].forEach(function (id) { show(id, false); });
            var t = document.querySelector('#inlineClaimFormPanel .inline-form-title');
            if (t) t.innerHTML = '<i class="fa-solid fa-box-archive"></i> NHẬP HỒ SƠ TỒN';
            show('claimCqNhan', false); show('hstCqgq', true); show('hstCqgqSao', true, 'inline'); H.cqgqNap();
            show('claimNguonHoSo', false); show('hstNguon', true); show('hstNguonNote', true, 'block');
            var ht = el('claimHinhThucTiepNhan');
            if (ht && !Array.prototype.some.call(ht.options, function (o) { return o.value === 'Dịch vụ công'; })) { var o = document.createElement('option'); o.value = 'Dịch vụ công'; o.textContent = 'Dịch vụ công'; o.dataset.hst = '1'; ht.appendChild(o); }
            if (ht && !Array.prototype.some.call(ht.options, function (o) { return o.value === HT_CD; })) { var o2 = document.createElement('option'); o2.value = HT_CD; o2.textContent = HT_CD; o2.dataset.hst = '1'; ht.appendChild(o2); }
            if (ht && !ht.dataset.hstNghe) { ht.dataset.hstNghe = '1'; ht.addEventListener('change', function () { if (on) H.render(); }); }
            if (ht) ht.value = 'Trực tiếp'; // mặc định Trực tiếp
            el('hstSt').value = ''; el('hstNgayTn').value = ''; el('hstDvc').value = ''; el('hstSoGiay').value = ''; el('hstNoiThuLy').value = ''; el('hstNoiThuLy').disabled = false; if (el('hstTkk')) el('hstTkk').value = ''; H._tab = 1;
            ['hstStErr', 'hstNgayTnErr', 'hstNoiThuLyErr', 'hstTkkErr'].forEach(function (id) { show(id, false); }); ['hstSt', 'hstNgayTn', 'hstNoiThuLy', 'hstTkk'].forEach(function (id) { el(id).classList.remove('is-invalid'); });
            H.vbccLoi(false);
            H.nguonDoi();
            el('hstBlocks').innerHTML = ''; cbRows = null; // 07/12/2026: mở form mới thì không giữ các dòng Cán bộ được cử của lần mở trước
            H.render();
            motDongTrong();
        } else {
            H._sua = null;
            H.vbccLoi(false); H.vbccTieuDe(null);
            show('claimCqNhan', true); show('hstCqgq', false); show('hstCqgqSao', false); show('hstCqgqErr', false);
            show('claimNguonHoSo', true); show('hstNguon', false); show('hstNguonNote', false);
            var ht2 = el('claimHinhThucTiepNhan');
            if (ht2) { Array.prototype.slice.call(ht2.options).forEach(function (o) { if (o.dataset.hst) o.remove(); else { o.hidden = false; o.disabled = false; } }); ht2.disabled = false; if (ht2.value === HT_CD || ht2.value === HT_DVC || !ht2.value) ht2.value = 'Trực tiếp'; }
        }
    }
    // Hình thức tiếp nhận theo Nguồn hồ sơ và Loại yêu cầu (DM_25):
    // - 25/11: Mã hồ sơ DVC hiện khi Nguồn là Dịch vụ công, Chuyển CQGQBT hoặc Xác định CQGQBT (hồ sơ chuyển cơ quan giữ mã DVC của hồ sơ gốc).
    // - Hình thức = Dịch vụ công, khóa không cho sửa: Nguồn Dịch vụ công, hoặc Nguồn Chuyển / Xác định CQGQBT đã nhập Mã hồ sơ DVC.
    // - Nguồn Tiếp nhận mới + Chỉ yêu cầu phục hồi danh dự: thêm giá trị Cán bộ chủ động phục hồi danh dự.
    // - Còn lại: Trực tiếp / Qua dịch vụ bưu chính.
    var HT_DVC = 'Dịch vụ công', HT_CD = 'Cán bộ chủ động phục hồi danh dự', NGUON_MA = ['Dịch vụ công', 'Chuyển CQGQBT', 'Xác định CQGQBT'];
    H.cqgqChain = function () {
        var W = window.BTNN_WF; if (!W || !W.getCurrentUser || !W.getAncestors) return [];
        var u = nguoiDung(H.me()) || W.getCurrentUser(); if (!u || !u.unitId) return []; // 08/12/2026: theo người dùng giả lập đang chọn
        var ids = W.getAncestors(u.unitId), x = W.getUnit ? W.getUnit(ids[0]) : null;
        var pb = !!x && /^(phòng|ban|phòng\s*\/\s*ban|LDV_08|LDV_44)$/i.test(String(x.loaiCoQuan || '').trim());
        return ids.length > 1 && pb ? ids.slice(1) : ids;
    };
    H.cqgqNap = function () {
        var s = el('hstCqgq'), W = window.BTNN_WF; if (!s) return;
        s.innerHTML = H.cqgqChain().map(function (id) { return '<option value="' + esc(id) + '">' + esc(W.unitName(id)) + '</option>'; }).join('') || '<option value="">---</option>';
        s.selectedIndex = 0; s.classList.remove('is-invalid'); if (el('hstCqgqErr')) el('hstCqgqErr').style.display = 'none';
    };
    H.cd = function () { var ht = el('claimHinhThucTiepNhan'); return H.loai() === 'honor' && !!ht && ht.value === HT_CD; };
    H.nguonDoi = function () {
        var nguon = el('hstNguon') ? el('hstNguon').value : '';
        var coMa = NGUON_MA.indexOf(nguon) >= 0, cdOk = nguon === 'Tiếp nhận mới' && H.loai() === 'honor';
        if (el('hstWDvc')) el('hstWDvc').style.display = coMa ? '' : 'none';
        cotDong2();
        if (!coMa && el('hstDvc')) el('hstDvc').value = '';
        var dvc = nguon === HT_DVC || (coMa && !!el('hstDvc') && !!el('hstDvc').value.trim());
        var ht = el('claimHinhThucTiepNhan');
        if (!ht) return;
        Array.prototype.forEach.call(ht.options, function (x) {
            if (x.value === HT_DVC) { x.hidden = !dvc; x.disabled = !dvc; }
            if (x.value === HT_CD) { x.hidden = !cdOk; x.disabled = !cdOk; }
        });
        if (dvc) ht.value = HT_DVC;
        else if (!ht.value || ht.value === HT_DVC || (ht.value === HT_CD && !cdOk)) ht.value = 'Trực tiếp';
        ht.disabled = dvc;
    };
    // Văn bản làm căn cứ yêu cầu bồi thường / phục hồi danh dự: bắt buộc tối thiểu 01 dòng có tệp (hồ sơ tồn)
    var VBCC_MSG = 'Vui lòng nhập tối thiểu 01 văn bản làm căn cứ có tệp đính kèm.', vbccGoc = null;
    H.vbccTieuDe = function (loai) {
        var t = document.querySelector('#claimVanBanCanCuSection .info-group-title'); if (!t) return;
        if (vbccGoc == null) vbccGoc = t.innerHTML;
        t.innerHTML = loai == null ? vbccGoc : (loai === 'honor' ? 'Văn bản làm căn cứ phục hồi danh dự' : 'Văn bản làm căn cứ yêu cầu bồi thường') + ' <span class="required" style="color:#dc2626">*</span>';
    };
    H.vbccCoTep = function () {
        var rows = typeof collectVanBanCanCuRows === 'function' ? collectVanBanCanCuRows() : [];
        return rows.some(function (r) { return r.file; });
    };
    H.vbccLoi = function (v) {
        var sec = el('claimVanBanCanCuSection'); if (!sec) return;
        var e = el('hstVbccErr');
        if (!e && v) { e = document.createElement('div'); e.id = 'hstVbccErr'; e.style.cssText = 'color:#dc2626;font-size:12px;margin-top:6px'; e.textContent = VBCC_MSG; sec.appendChild(e); }
        if (e) e.style.display = v ? 'block' : 'none';
        var tb = el('claimVanBanCanCuTable'); if (tb) tb.style.outline = v ? '1px solid #dc2626' : '';
    };
    // Tải tệp vào bảng thì bỏ báo lỗi
    document.addEventListener('change', function (ev) {
        if (!on || !ev.target || !ev.target.closest || !ev.target.closest('#claimVanBanCanCuSection')) return;
        setTimeout(function () { if (H.vbccCoTep()) H.vbccLoi(false); }, 50);
    }, true);
    H.isOn = function () { return on; };
    // Mở form Nhập hồ sơ tồn: form Nhập liệu hồ sơ vụ việc (Thêm mới), bỏ chế độ Cán bộ chủ động phục hồi danh dự
    H.open = function () {
        H._sua = null;
        openInlineClaimForm(null);
        try { if (typeof cdpdApplyMode === 'function') cdpdApplyMode(false, true); } catch (e) { }
        // Loại yêu cầu mặc định Yêu cầu cả hai (cho phép chọn đủ 03 giá trị)
        document.getElementsByName('claimRequestType').forEach(function (r) { r.disabled = false; r.checked = r.value === 'money'; var lb = r.closest('label'); if (lb) lb.style.opacity = ''; });
        if (typeof handleRequestTypeChange === 'function') handleRequestTypeChange('money');
        setMode(true);
        var p = el('inlineClaimFormPanel'); if (p && p.scrollIntoView) p.scrollIntoView({ block: 'start' });
    };
    // Kiểm tra ô bắt buộc của các khối bước đã nhập (cả 02 tab): ô có nhãn dấu * đang hiển thị mà để trống -> báo [MSG-ERR-VAL-001] dưới ô
    function anTrongKhoi(x) {
        for (var n = x; n && n.id !== 'hstSteps'; n = n.parentNode) {
            if (n.id === 'hstFBt' || n.id === 'hstFPh') continue;
            if (n.style && n.style.display === 'none') return true;
        }
        return false;
    }
    function kiemKhoi() {
        var first = null;
        document.querySelectorAll('#hstSteps .hst-loi').forEach(function (e) { e.remove(); });
        document.querySelectorAll('#hstSteps .is-invalid').forEach(function (e) { e.classList.remove('is-invalid'); });
        document.querySelectorAll('#hstBlocks label.form-label, #hstPhBlocks label.form-label').forEach(function (lb) {
            if (!lb.querySelector('.hst-req') || lb.closest('.hst-tl-wrap') || anTrongKhoi(lb)) return;
            var c = lb.parentNode.querySelector('input.form-control, select.form-control, textarea.form-control');
            if (!c || anTrongKhoi(c) || String(c.value || '').trim()) return;
            c.classList.add('is-invalid');
            var e = document.createElement('div'); e.className = 'hst-loi'; e.style.cssText = 'color:#dc2626;font-size:12px;margin-top:4px';
            e.textContent = 'Đây là trường bắt buộc';
            c.insertAdjacentElement('afterend', e);
            first = first || c;
        });
        return first;
    }
    // Nhập hoặc chọn giá trị thì bỏ báo lỗi bắt buộc của ô đó
    function boLoiKhiNhap(ev) {
        var c = ev.target;
        if (!c || !c.classList || !c.classList.contains('is-invalid') || !String(c.value || '').trim()) return;
        if (!c.closest('#hstTop') && !c.closest('#hstSteps')) return;
        c.classList.remove('is-invalid');
        var e = c.id && el(c.id + 'Err');
        if (e) e.style.display = 'none';
        var n = c.nextElementSibling;
        if (n && n.classList.contains('hst-loi')) n.remove();
    }
    document.addEventListener('input', boLoiKhiNhap, true);
    document.addEventListener('change', boLoiKhiNhap, true);
    // 20/11: Ngày tiếp nhận <= Ngày thụ lý <= Ngày văn bản Thông báo thụ lý (kiểm tra khi các ô đã có giá trị)
    function pd(v) { var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(v || '').trim()); return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : null; }
    function loiNgay(c, msg) {
        c.classList.add('is-invalid');
        var e = document.createElement('div'); e.className = 'hst-loi'; e.style.cssText = 'color:#dc2626;font-size:12px;margin-top:4px'; e.textContent = msg;
        c.insertAdjacentElement('afterend', e); return c;
    }
    function kiemNgay() {
        var tlE = el('hstNgayTl'), tbE = el('hstNgayTbTl'), tn = pd(el('hstNgayTn').value), tl = tlE ? pd(tlE.value) : null, tb = tbE ? pd(tbE.value) : null, f = null;
        if (tlE && tn != null && tl != null && tl < tn) f = loiNgay(tlE, 'Ngày thụ lý không được nhỏ hơn Ngày tiếp nhận.');
        if (tbE && tl != null && tb != null && tb < tl) { var f2 = loiNgay(tbE, 'Ngày văn bản Thông báo thụ lý không được nhỏ hơn Ngày thụ lý.'); f = f || f2; }
        return f;
    }
    // Lưu hồ sơ tồn: kiểm tra riêng -> kiểm tra & lưu chung của form (saveNewClaim) -> gán trạng thái đã chọn
    H.save = function () {
        var loai = H.loai(), first = null;
        var bad = loai !== 'honor' && !el('hstSt').value;
        el('hstStErr').style.display = bad ? 'block' : 'none'; el('hstSt').classList.toggle('is-invalid', bad);
        if (bad) first = el('hstSt');
        var badD = !el('hstNgayTn').value.trim();
        el('hstNgayTnErr').style.display = badD ? 'block' : 'none'; el('hstNgayTn').classList.toggle('is-invalid', badD);
        if (badD) first = first || el('hstNgayTn');
        var badN = !el('hstNoiThuLy').value;
        el('hstNoiThuLyErr').style.display = badN ? 'block' : 'none'; el('hstNoiThuLy').classList.toggle('is-invalid', badN);
        if (badN) first = first || el('hstNoiThuLy');
        var badK = el('hstNoiThuLy').value === 'Thụ lý tại Tòa án' && !el('hstTkk').value;
        el('hstTkkErr').style.display = badK ? 'block' : 'none'; el('hstTkk').classList.toggle('is-invalid', badK);
        if (badK) first = first || el('hstTkk');
        var cq = el('hstCqgq'), badC = !!cq && !cq.value;
        if (cq) { cq.classList.toggle('is-invalid', badC); el('hstCqgqErr').style.display = badC ? 'block' : 'none'; if (badC) first = first || cq; }
        if (cq && !badC) el('claimCqNhan').value = cq.options[cq.selectedIndex].text; // form chung lưu tên cơ quan vào hồ sơ
        if (!H.vbccCoTep()) { H.vbccLoi(true); first = first || el('claimVanBanCanCuSection'); } else H.vbccLoi(false);
        var loiKhoi = kiemKhoi();
        var loiCb = cbKiem();
        var loiN = kiemNgay();
        loiKhoi = loiKhoi || loiCb || loiN;
        if (!first && loiKhoi) { H.tab(loiKhoi.closest('#hstFPh') ? 2 : 1); first = loiKhoi; }
        if (first) { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); first.focus(); return; }
        hook = {
            loai: loai, st: el('hstSt').value, prev: TRUOC_OF[el('hstSt').value] ? TRUOC_DONE[el('hstTruoc').value] : 0, truoc: TRUOC_OF[el('hstSt').value] ? el('hstTruoc').value : '', ktl: el('hstSt').value === 'KT' && el('hstKtlLyDo') ? { ma: el('hstKtlLyDo').value, dg: el('hstKtlDg').value.trim() } : null, ph: (loai === 'both' && chuaToiPh(el('hstSt').value, TRUOC_OF[el('hstSt').value] ? el('hstTruoc').value : '')) ? '' : el('hstPh').value, phB: el('hstPhB').value, ht: H.cd() ? 'CD' : 'YC',
            ngay: el('hstNgayTn').value.trim(), noiThuLy: el('hstNoiThuLy').value, dvc: NGUON_MA.indexOf(el('hstNguon').value) >= 0 ? el('hstDvc').value.trim() : '', nguon: el('hstNguon').value, httn: el('claimHinhThucTiepNhan').value,
            soGiay: el('hstSoGiay').value.trim(), cqgq: el('hstCqgq') ? el('hstCqgq').value : '', cqTen: el('claimCqNhan').value,
            tkk: el('hstNoiThuLy').value === 'Thụ lý tại Tòa án' ? el('hstTkk').value : '', soLieu: soLieuKhoi(),
            sua: H._sua || null, snap: chupKhoi(), yk: ykThuThap(),
            // 07/12/2026: bảng Cán bộ được cử giải quyết (null: hồ sơ không có khối Cử người giải quyết bồi thường) và Ngày thụ lý của khối Thụ lý
            cb: el('hstCbBody') ? cbLay() : null, ngayTl: el('hstNgayTl') ? el('hstNgayTl').value.trim() : '',
            // lịch sử trước khi lưu: luồng lưu chung tự thêm dòng «Tiếp nhận hồ sơ vụ việc» khi sửa hồ sơ, hồ sơ tồn không giữ dòng này
            tlCu: H._sua && typeof gqClaim === 'function' && gqClaim(H._sua) ? (gqClaim(H._sua).timeline || []).slice() : null
        };
        // Lưu hồ sơ tồn: không gửi Dịch vụ công tại thời điểm nhập (các bước làm tiếp sau đó gửi như hồ sơ thường)
        window.BTNN_DVC_MUTE = true;
        try { saveNewClaim(); } finally { window.BTNN_DVC_MUTE = false; /* hook còn: form không qua kiểm tra chung */ if (hook && !hook.used) hook = null; }
    };
    // 25/11: số liệu khối Quyết định giải quyết bồi thường và khối Chi trả (hồ sơ Hoàn thành) để Báo cáo công tác BTNN tính Cột 16, 25 - 27 của Mẫu 43/BTNN
    function soLieuKhoi() {
        var tien = function (x) { return +(String(x || '').replace(/\D/g, '')) || 0; };
        var oCua = function (nhan) {
            var lb = Array.prototype.filter.call(document.querySelectorAll('.hst-blk .form-label'), function (l) { return l.offsetParent && l.textContent.replace(/\*/g, '').trim() === nhan; })[0];
            var o = lb && lb.parentNode.querySelector('input'); return o ? o.value.trim() : '';
        };
        return { qdTong: tien(el('hstQdTong') && el('hstQdTong').value), qdHieuLuc: oCua('Ngày có hiệu lực'), daChi: tien(oCua('Số tiền đã chi trả (VNĐ)')), ngayHoanTat: oCua('Ngày hoàn tất chi trả') };
    }
    function afterSave(id) {
        var h = hook; hook = null; if (!h) return false;
        h.used = true;
        var c = typeof gqClaim === 'function' ? gqClaim(id) : null; if (!c) return false;
        var s = ST.filter(function (x) { return x.v === h.st; })[0];
        var status = h.loai === 'honor' ? PH_CASE[h.ph] : ST_CASE[h.st];
        var done = h.loai === 'honor' ? 0 : (s.prev ? h.prev : s.done);
        var buoc = [];
        for (var i = 0; i < Math.min(done, 6); i++) if (buoc.indexOf(ACC_OF_DONE[i]) < 0) buoc.push(ACC_OF_DONE[i]);
        if (h.loai !== 'honor' && done >= 1 && s.v !== 'KT' && s.v !== 'CQ') { /* Thụ lý đã nhập */ }
        var me = H.me(), today = typeof gqToday === 'function' ? gqToday() : '';
        // 26/11 (BA chọn): Cập nhật hồ sơ tồn - giữ người nhập, ngày nhập; bỏ dữ liệu cũ phụ thuộc trạng thái trước khi ghi lại
        var cu = h.sua && c.hst ? c.hst : null;
        if (cu) ['ktlReasonCode', 'ktlReasonName', 'ktlDetail', 'rejectType', 'rejectReason', 'rejectOfficer', 'rejectDate', 'hgqPrevStatus', 'tonSoLieu', 'lawsuitCase'].forEach(function (k) { delete c[k]; });
        var patch = {
            ton: true, hst: { st: h.st || '', ph: h.loai !== 'money' ? (h.ph === 'DG' ? h.phB : h.ph) : '', buoc: buoc, nhapLuc: cu ? cu.nhapLuc : today, nhapBoi: cu ? cu.nhapBoi : me, soGiay: h.soGiay || '', ver: HST_VERSION,
                loai: h.loai, phChon: h.ph, phB: h.phB, prev: h.prev, truoc: h.truoc || '', trangThai: h.loai === 'honor' ? PH_CASE[h.ph] : ST_CASE[h.st], snap: h.snap || [], yk: h.yk || null, capNhatLuc: cu ? today : '' },
            status: status, date: h.ngay, noiThuLy: h.noiThuLy, lawsuitCase: h.tkk || '', tonSoLieu: h.soLieu || null, nguonHoSo: h.nguon, hinhThucTiepNhan: h.httn, dvcCode: h.dvc || c.dvcCode || '',
            assignedOfficer: me, userCreated: true, agency: h.cqTen || c.agency || '', cqgqUnitId: h.cqgq || ''
        };
        // 07/12/2026 (người dùng chốt): người nhận hồ sơ (tab Chờ xử lý; trạng thái kết thúc: tab Đã xử lý)
        // - Không có khối Cử người giải quyết bồi thường (chưa qua bước này): chỉ người nhập (assignedOfficer, như trước), kể cả hồ sơ kết thúc
        //   (Không thụ lý, Đình chỉ / Dừng có trạng thái trước Cử người giải quyết bồi thường): danh sách cử mặc định = assignedOfficer
        // - Có khối: lưu bảng Cán bộ được cử giải quyết làm danh sách cán bộ được cử của hồ sơ, phân hồ sơ như luồng thường (gqCngRecipients):
        //   chỉ các cán bộ có tài khoản trong bảng (người nhập không có trong bảng thì không thấy); bảng toàn tên nhập tự do: tất cả cán bộ của cơ quan, trừ Nhóm lãnh đạo
        delete c.appointedOfficers;
        var cbDa = Array.isArray(h.cb) && h.cb.length ? h.cb.map(function (o) { return { userId: o.userId || '', name: o.name, position: o.position || '', email: o.email || '', unitId: o.unitId || '', unit: o.unit || '', freeText: !!o.freeText }; }) : null;
        if (cbDa) patch.appointedOfficers = cbDa;
        patch.hst.cb = cbDa ? cbDa.map(function (o) { return { userId: o.userId, name: o.name, position: o.position, unitId: o.unitId, unit: o.unit, freeText: o.freeText }; }) : [];
        patch.hst.giao = !cbDa ? 'nguoi_nhap' : (cbDa.some(function (o) { return !o.freeText; }) ? 'danh_sach' : 'don_vi');
        // 07/12/2026: Ngày thụ lý nhập tại khối Thụ lý hiện ở màn Xem chi tiết (khối Tiếp nhận hồ sơ bồi thường)
        patch.reporting = Object.assign({}, typeof getClaimReport === 'function' ? getClaimReport(c) : (c.reporting || {}), { thulyDate: h.ngayTl || '' });
        // Hoãn / Tạm đình chỉ / Đình chỉ / Dừng: lưu thẳng Trạng thái trước khi hoãn / tạm đình chỉ / đình chỉ / dừng giải quyết đã chọn
        if (h.ktl && h.ktl.ma) {
            var lyDo = ktlLyDoDs().filter(function (r) { return r.code === h.ktl.ma; })[0] || { code: h.ktl.ma, name: h.ktl.ma };
            Object.assign(patch, { ktlReasonCode: lyDo.code, ktlReasonName: lyDo.name, ktlDetail: h.ktl.dg, rejectType: 'Không thụ lý', rejectReason: lyDo.name + (h.ktl.dg ? '. ' + h.ktl.dg : ''), rejectOfficer: me, rejectDate: today });
        }
        if (s && s.prev) patch.hgqPrevStatus = h.truoc ? ST_CASE[h.truoc] : (ST_CASE[PREV_TRUOC[h.prev]] || '');
        if (h.loai !== 'money') { patch.phddStarted = !!h.ph && h.ph !== 'CN'; if (h.loai === 'honor' && h.ht === 'CD') { patch.cdpd = true; patch.hinhThucTiepNhan = 'Cán bộ chủ động phục hồi danh dự'; } }
        // 01/12 (BA): tab Phục hồi danh dự của màn Xem chi tiết hiện đúng bước và ý kiến phản hồi đã nhập (giá trị như luồng thường);
        // Cập nhật hồ sơ tồn: bỏ dữ liệu nhánh Phục hồi danh dự của lần lưu trước rồi ghi lại theo dữ liệu mới
        ['phddStatus', 'phddStep2Opinion', 'phddStep2ReceiveDate', 'phddStep2AdjustText', 'phddStep2OtherText', 'phddStep2DelayReason', 'phddHoanLogs', 'phddTimeline'].forEach(function (k) { delete c[k]; });
        var phm = h.loai !== 'money' ? (h.ph === 'DG' ? h.phB : h.ph) : '';
        if (PH_DET[phm]) {
            patch.phddStatus = PH_DET[phm];
            var yk = h.yk;
            if (yk && yk.i >= 0 && phm !== 'TB') Object.assign(patch, {
                phddStep2Opinion: YK_GT[yk.i], phddStep2ReceiveDate: yk.ngay, phddStep2AdjustText: yk.i === 1 ? yk.dx : '',
                phddStep2OtherText: yk.i === YK_KHAC ? yk.khac : '', phddStep2DelayReason: yk.i === 2 ? yk.lyDo : ''
            });
        } else if (cu) {
            try { var tr = phddReadJson(PHDD_TRACK_KEY, {}); if (tr[c.code]) { delete tr[c.code]; phddWriteJson(PHDD_TRACK_KEY, tr); } } catch (e) { }
        }
        patch.timeline = cu
            ? (h.tlCu || c.timeline || []).concat([{ title: 'Cập nhật hồ sơ tồn', date: today, desc: 'Cập nhật thông tin hồ sơ tồn đã nhập. Trạng thái hiện tại: [' + status + '].', status: 'completed', officer: me }])
            : [{ title: 'Nhập hồ sơ tồn', date: today, desc: 'Nhập hồ sơ đã giải quyết trên giấy (ngày tiếp nhận ' + h.ngay + '). Trạng thái hiện tại: [' + status + '].', status: 'completed', officer: me }];
        Object.assign(c, patch);
        // 01/12/2026: vụ việc Yêu cầu cả hai - Trạng thái vụ việc tổng hợp từ trạng thái 02 nhánh (Giải quyết YCBT, Phục hồi danh dự)
        var vv = vvTrangThai(c);
        if (vv && vv !== status && Array.isArray(c.timeline) && c.timeline.length) {
            var tlCuoi = c.timeline[c.timeline.length - 1];
            if (tlCuoi && typeof tlCuoi.desc === 'string') tlCuoi.desc = tlCuoi.desc.replace('[' + status + ']', '[' + vv + ']');
        }
        try { if (typeof gqSaveData === 'function') gqSaveData(c, { ton: true, hst: patch.hst }); } catch (e) { }
        try { saveClaimsToLocal(); } catch (e) { }
        return c;
    }
    H.afterSave = afterSave;

    // ------------------------------------------------------------------ 26/11 (BA chọn cách A): Cập nhật / Xóa hồ sơ tồn
    // Chỉ khi hồ sơ chưa có thao tác nào sau khi nhập (lịch sử chỉ có Nhập / Cập nhật hồ sơ tồn, trạng thái giữ như lúc lưu) và người dùng là người đã nhập
    // Ô có data-hst-rieng (01/12: «Ý kiến khác» và ô nội dung) không vào ảnh chụp theo thứ tự ô, lưu riêng ở hst.yk
    function oKhoi() {
        return Array.prototype.filter.call(document.querySelectorAll('#hstSteps input, #hstSteps select, #hstSteps textarea'), function (x) { return !x.hasAttribute('data-hst-rieng'); });
    }
    function chupKhoi() {
        return oKhoi().map(function (x) {
            return x.type === 'file' ? null : (x.type === 'checkbox' || x.type === 'radio' ? (x.checked ? '1' : '0') : x.value);
        });
    }
    function traKhoi(snap) {
        if (!Array.isArray(snap) || !snap.length) return;
        var ds = oKhoi();
        ds.forEach(function (x, i) {
            var v = snap[i]; if (v == null || x.type === 'file') return;
            if (x.type === 'checkbox' || x.type === 'radio') x.checked = v === '1'; else x.value = v;
        });
        if (el('hstKtlDg') && el('hstKtlDgDem')) el('hstKtlDgDem').textContent = el('hstKtlDg').value.length;
    }
    H.duocSua = function (c) {
        if (!c || !c.ton || !c.hst || !c.hst.trangThai) return false;
        var tl = (c.timeline || []).every(function (t) { return /hồ sơ tồn/i.test(String(t && t.title || '')); });
        return tl && c.status === c.hst.trangThai && c.hst.nhapBoi === H.me();
    };
    H.edit = function (id) {
        var c = typeof gqClaim === 'function' ? gqClaim(id) : null;
        if (!H.duocSua(c)) { try { showToast('Hồ sơ tồn đã có thao tác xử lý tiếp, không cập nhật được.', 'error'); } catch (e) { } return; }
        openInlineClaimForm(id);
        try { if (typeof cdpdApplyMode === 'function') cdpdApplyMode(false, true); } catch (e) { }
        var k = c.hst.loai || (c.requestType === 'honor' ? 'honor' : c.requestType === 'both' ? 'both' : 'money');
        document.getElementsByName('claimRequestType').forEach(function (r) { r.disabled = false; r.checked = r.value === k; });
        if (typeof handleRequestTypeChange === 'function') handleRequestTypeChange(k);
        setMode(true);
        H._sua = id;
        el('hstSt').value = c.hst.st || '';
        el('hstNguon').value = c.nguonHoSo || 'Tiếp nhận mới';
        el('hstDvc').value = c.dvcCode || '';
        el('hstSoGiay').value = c.hst.soGiay || '';
        el('hstNgayTn').value = c.date || '';
        el('hstNoiThuLy').value = c.noiThuLy || '';
        if (el('hstCqgq') && c.cqgqUnitId) el('hstCqgq').value = c.cqgqUnitId;
        H.nguonDoi(); H.ntlDoi();
        if (el('hstTkk')) el('hstTkk').value = c.lawsuitCase || '';
        var ht = el('claimHinhThucTiepNhan'); if (ht && c.hinhThucTiepNhan && !ht.disabled) ht.value = c.hinhThucTiepNhan;
        H.render();
        if (c.hst.truoc || PREV_TRUOC[c.hst.prev]) el('hstTruoc').value = c.hst.truoc || PREV_TRUOC[c.hst.prev];
        if (c.hst.phChon) el('hstPh').value = c.hst.phChon;
        if (c.hst.phB) el('hstPhB').value = c.hst.phB;
        H.render();
        if (el('hstKtlLyDo')) { el('hstKtlLyDo').value = c.ktlReasonCode || ''; el('hstKtlDg').value = c.ktlDetail || ''; }
        // 07/12/2026: bảng Cán bộ được cử giải quyết lưu riêng ở hst.cb, ô Cán bộ không nằm trong ảnh chụp theo thứ tự ô.
        // Hồ sơ tồn lưu trước khi có hst.cb: ảnh chụp còn ô Cán bộ (và ô Vai trò, nếu lưu trước khi bỏ cột Vai trò) tại vị trí bảng -> lấy ra rồi bỏ khỏi ảnh chụp để các ô sau khớp thứ tự
        var snap = c.hst.snap, cbCu = c.hst.cb, tb = el('hstCbBody');
        if (!Array.isArray(cbCu) && tb && Array.isArray(snap)) {
            var p = oKhoi().filter(function (x) { return !!(tb.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_PRECEDING); }).length;
            if (p < snap.length) {
                cbCu = snap[p] ? [{ userId: '', name: snap[p] }] : [];
                snap = snap.slice(0, p).concat(snap.slice(p + (/^(Chủ trì|Phối hợp)$/.test(snap[p + 1] || '') ? 2 : 1)));
            }
        }
        if (tb && Array.isArray(cbCu) && cbCu.length) {
            var Wv = window.BTNN_WF;
            cbRows = cbCu.map(function (o) {
                var u = o.userId && Wv ? Wv.getUser(o.userId) : (Wv && !o.freeText ? nguoiDung(o.name) : null);
                var dv = o.unitId && Wv.getUnit(o.unitId) ? o.unitId : (o.unit && Wv.unitOfRef ? ((Wv.unitOfRef(o.unit) || {}).id || '') : '');
                return { name: o.name || '', position: 'position' in o ? (o.position || '') : (u ? u.title || '' : ''), userId: u ? u.id : '', unitId: dv };
            });
            cbVe();
        }
        traKhoi(snap);
        ctTra(); // [ctxm] Cách thức xác minh: ô tích dựng lại từ ô ẩn (dữ liệu cũ chữ tự do -> «Khác»)
        // 01/12: «Ý kiến khác» và nội dung lưu riêng ở hst.yk
        var yk = c.hst.yk, rk = document.querySelectorAll('input[name="hstYk"]');
        if (yk && yk.i === YK_KHAC && rk[YK_KHAC] && !rk[YK_KHAC].disabled) {
            rk.forEach(function (x, i) { x.checked = i === YK_KHAC; });
            if (el('hstYkKhacTa')) el('hstYkKhacTa').value = yk.khac || '';
        }
        H.ykDoi();
        motDongTrong();
        var t = document.querySelector('#inlineClaimFormPanel .inline-form-title');
        if (t) t.innerHTML = '<i class="fa-solid fa-box-archive"></i> CẬP NHẬT HỒ SƠ TỒN';
    };
    H.xoa = function (id) {
        var c = typeof gqClaim === 'function' ? gqClaim(id) : null;
        if (!H.duocSua(c)) { try { showToast('Hồ sơ tồn đã có thao tác xử lý tiếp, không xóa được.', 'error'); } catch (e) { } return; }
        var lam = function () {
            var i = claimsList.findIndex(function (x) { return x.id === id; }); if (i < 0) return;
            claimsList.splice(i, 1);
            try { saveClaimsToLocal(); } catch (e) { }
            try { if (typeof closeCaseDetail === 'function') closeCaseDetail(); } catch (e) { }
            try { renderClaimsTable(); } catch (e) { }
            try { showToast('Đã xóa hồ sơ tồn ' + c.code + '.', 'success'); } catch (e) { }
        };
        var msg = 'Bạn có chắc chắn muốn xóa hồ sơ tồn ' + c.code + '? Hồ sơ đã xóa không khôi phục được.';
        if (typeof showConfirmModal === 'function') showConfirmModal(msg, lam); else if (confirm(msg)) lam();
    };

    // ------------------------------------------------------------------ Chi tiết: nhãn "Hồ sơ tồn" trên khối đã nhập
    function tagDetail(id) {
        var c = typeof gqClaim === 'function' ? gqClaim(id) : null;
        document.querySelectorAll('.hst-acc-tag, .hst-head-tag').forEach(function (x) { x.remove(); });
        var old = el('hstDetNote'); if (old) old.remove();
        if (!c || !c.ton) return;
        css();
        // 03/12/2026 (BA chốt «Thêm nhãn»): nhãn «Hồ sơ tồn» cạnh nhãn trạng thái ở dòng tiêu đề màn Chi tiết; hồ sơ thường không có (gỡ ở trên)
        var stBadge = el('caseDetailStatusBadge');
        if (stBadge && stBadge.parentNode) {
            var ht = document.createElement('span'); ht.className = 'hst-head-tag'; ht.textContent = 'Hồ sơ tồn';
            ht.title = 'Hồ sơ đã giải quyết trên giấy, nhập vào hệ thống';
            stBadge.parentNode.insertBefore(ht, stBadge);
        }
        [].forEach(function (k) { // 19/11 tối: bỏ nhãn trên tiêu đề khối
            var hd = el('accHead_' + k); if (!hd) return;
            var icon = hd.querySelector('.accordion-icon');
            var tag = document.createElement('span'); tag.className = 'hst-acc-tag'; tag.innerHTML = '<i class="fa-solid fa-box-archive"></i> Hồ sơ tồn';
            tag.title = 'Bước đã giải quyết trên hồ sơ giấy, nhập khi tạo hồ sơ tồn';
            hd.insertBefore(tag, icon || null);
        });
        var sec = el('caseDetailSection');
        var acc = el('accHead_thuly'); var host = acc ? acc.closest('.accordion-item') : null;
        if (sec && host && host.parentNode) {
            var n = document.createElement('div'); n.id = 'hstDetNote'; n.className = 'hst-det-note';
            n.innerHTML = '<i class="fa-solid fa-box-archive" style="margin-top:3px;color:#475569"></i><div><b>Hồ sơ tồn</b>: hồ sơ đã giải quyết trên giấy, nhập vào hệ thống ngày ' + esc(c.hst && c.hst.nhapLuc || '') + ' bởi ' + esc(c.hst && c.hst.nhapBoi || '') + (c.hst && c.hst.soGiay ? ', số hồ sơ trên giấy ' + esc(c.hst.soGiay) : '') + '. Các bước đã làm trên giấy được nhập khi tạo hồ sơ; bước hiện tại và các bước sau xử lý như hồ sơ thường.' + (c.noiThuLy === 'Thụ lý tại Tòa án' ? ' Nơi thụ lý: Thụ lý tại Tòa án. Trường hợp khởi kiện: ' + esc(c.lawsuitCase || '') + '.' : '') + '</div>';
            host.parentNode.insertBefore(n, host);
        }
    }
    // 25/11: ô Trường hợp khởi kiện chỉ hiện khi Nơi thụ lý là Thụ lý tại Tòa án; đổi sang Thụ lý tại CQGQBT thì ẩn và đưa về Trống
    H.ntlDoi = function () {
        var w = el('hstWTkk'), k = el('hstTkk'); if (!w || !k) return;
        var toa = el('hstNoiThuLy').value === 'Thụ lý tại Tòa án';
        w.style.display = toa ? '' : 'none';
        if (!toa) { k.value = ''; k.classList.remove('is-invalid'); el('hstTkkErr').style.display = 'none'; }
        k.title = k.value;
    };
    // 03/12/2026: nạp CSS khi lưới cần nhãn (trước đây chỉ nạp khi mở form nhập hoặc màn Chi tiết, nên nhãn ở lưới hiện chữ trơn không nền xám)
    H.badge = function (item) { if (!(item && item.ton)) return ''; css(); return '<br><span class="hst-badge" title="Hồ sơ đã giải quyết trên giấy, nhập vào hệ thống">Hồ sơ tồn</span>'; };

    // ------------------------------------------------------------------ Dữ liệu mẫu hồ sơ tồn (dựng bằng sxmBuild của seedxm)
    function seeds() {
        if (typeof sxmBuild !== 'function') return [];
        var DOC = 'Văn bản yêu cầu bồi thường (hồ sơ giấy tiếp nhận năm 2025)';
        var HV = 'Ban hành quyết định thu hồi đất không đúng thẩm quyền, gây thiệt hại về tài sản và thu nhập.';
        var NQ = 'Quyết định hành chính trái pháp luật là nguyên nhân trực tiếp dẫn tới thiệt hại.';
        var TH = typeof SXM_TH_C !== 'undefined' ? SXM_TH_C : [];
        var L = [];
        // [buoc] khối đã nhập; [st] trạng thái đã chọn khi nhập; nguồn hồ sơ giữ nguồn gốc thật
        var add = function (c, st, buoc, extra) {
            delete c.sxmSeed; // không dời ngày theo dữ liệu mẫu seedxm: hồ sơ tồn giữ ngày tiếp nhận trên giấy
            Object.assign(c, { ton: true, hst:{ st: st, buoc: buoc, nhapLuc: '12/11/2026', nhapBoi: 'Nguyễn Văn Chuyên Viên', ver: HST_VERSION } }, extra || {});
            (c.timeline = c.timeline || []).unshift({ title: 'Nhập hồ sơ tồn', date: '12/11/2026', desc: 'Nhập hồ sơ đã giải quyết trên giấy. Trạng thái hiện tại: [' + c.status + '].', status: 'completed', officer: 'Nguyễn Văn Chuyên Viên' });
            L.push(c);
        };
        add(sxmBuild({ id: 'HST_XM', code: 'BT-2025-901', who: 'p5', stage: 'xac-minh', k: [420, 400], docBase: DOC, hanhVi: HV, nhanQua: NQ, th: TH }), 'XM', ['thuly']);
        add(sxmBuild({ id: 'HST_TL', code: 'BT-2025-902', who: 'p6', stage: 'thuong-luong', k: [400, 380, 350], requestType: 'both', docBase: DOC, hanhVi: HV, nhanQua: NQ, th: TH }), 'TL', ['thuly', 'xacminh'], { nguonHoSo: 'Dịch vụ công', hinhThucTiepNhan: 'Dịch vụ công' });
        add(sxmBuild({ id: 'HST_CT', code: 'BT-2025-903', who: 'p7', stage: 'cho-thuc-thi', k: [380, 360, 330, 300, 280], bank: ['0451000903903', 'Vietcombank', 'Chi nhánh Hà Nội'], docBase: DOC, hanhVi: HV, nhanQua: NQ, th: TH }), 'CT', ['thuly', 'xacminh', 'thuongluong', 'quyetdinh']);
        var ht = sxmBuild({ id: 'HST_HT', code: 'BT-2025-904', who: 'p8', stage: 'cho-thuc-thi', k: [500, 480, 450, 420, 400], docBase: DOC, hanhVi: HV, nhanQua: NQ, th: TH });
        ht.status = 'Hoàn thành'; ht.slaText = 'Đã hoàn thành chi trả tiền bồi thường';
        add(ht, 'HT', ['thuly', 'xacminh', 'thuongluong', 'quyetdinh', 'thucthi']);
        // 26/11: hồ sơ tồn mẫu vừa nhập, chưa có thao tác nào sau khi nhập -> màn chi tiết có «Cập nhật hồ sơ tồn», «Xóa hồ sơ tồn»
        // (người nhập Nguyễn Văn Chuyên Viên; trạng thái Hoãn giải quyết, trước khi hoãn: Xác minh thiệt hại)
        var ho = sxmBuild({ id: 'HST_HO', code: 'BT-2025-905', who: 'p6', stage: 'xac-minh', k: [300, 280], docBase: DOC, hanhVi: HV, nhanQua: NQ, th: TH });
        ho.status = 'Hoãn giải quyết'; ho.hgqPrevStatus = 'Xác minh thiệt hại'; ho.requestType = 'money';
        ho.assignedOfficer = 'Nguyễn Văn Chuyên Viên';
        add(ho, 'HO', ['thuly']);
        ho.timeline = ho.timeline.slice(0, 1);
        Object.assign(ho.hst, { truoc: 'XM', prev: 2, loai: 'money', trangThai: 'Hoãn giải quyết', snap: [] });
        return L;
    }
    if (typeof sxmClaims === 'function') {
        var origClaims = sxmClaims;
        sxmClaims = function () { var a = origClaims(); try { return a.concat(seeds()); } catch (e) { console.warn('hst seeds', e); return a; } };
    }

    // Ngày tiếp nhận trên giấy của dữ liệu mẫu (trang dời ngày dữ liệu mẫu khi khởi tạo -> đặt lại sau khởi tạo)
    var NGAY_MAU = { HST_XM: '12/03/2025', HST_TL: '05/02/2025', HST_CT: '18/11/2024', HST_HT: '20/08/2024', HST_HO: '10/04/2025' };
    document.addEventListener('DOMContentLoaded', function () {
        setTimeout(function () {
            try {
                var doi = false;
                claimsList.forEach(function (c) { if (c && NGAY_MAU[c.id] && c.date !== NGAY_MAU[c.id]) { c.date = NGAY_MAU[c.id]; doi = true; } });
                if (doi) { saveClaimsToLocal(); renderClaimsTable(); }
            } catch (e) { }
        }, 0);
    });

    // ------------------------------------------------------------------ Gắn vào luồng của trang
    function wrap(name, fn) { var o = window[name]; if (typeof o === 'function') window[name] = fn(o); }
    wrap('openInlineClaimForm', function (o) { return function () { if (on) setMode(false); return o.apply(this, arguments); }; });
    wrap('closeInlineClaimForm', function (o) { return function () { var r = o.apply(this, arguments); if (on) setMode(false); return r; }; });
    // saveNewClaim kết thúc bằng openTndModal (hồ sơ có bồi thường) hoặc phddAfterHonorOnlySave (chỉ phục hồi danh dự)
    function done(id) {
        var c = afterSave(id); if (!c) return false;
        // 07/12/2026: hồ sơ «Cử người giải quyết bồi thường» vừa nhập có ngay hồ sơ luồng để người nhập trình Cử người giải quyết (trước đây phải tải lại trang)
        try { if (typeof gqEnsureThuLyRecords === 'function') gqEnsureThuLyRecords(); } catch (e) { }
        try { closeInlineClaimForm(); } catch (e) { }
        try { renderClaimsTable(); } catch (e) { }
        try { showToast('Đã lưu hồ sơ tồn ' + c.code + '. Trạng thái: ' + vvTrangThai(c) + '.', 'success'); } catch (e) { }
        return true;
    }
    // 26/11 (BA chốt): Cập nhật hồ sơ tồn, Xóa hồ sơ tồn chỉ có ở thanh nút màn Xem chi tiết hồ sơ tồn (không có trên lưới danh sách)
    wrap('renderDetailActionBar', function (o) {
        return function (claim) {
            var r = o.apply(this, arguments);
            try {
                var sua = false; try { sua = !!isDetailEditMode; } catch (e) { }
                var bar = el('detailActionBar');
                // 27/11 (BA yêu cầu): thứ tự Cập nhật hồ sơ tồn | Xóa hồ sơ tồn, đặt đầu thanh nút
                if (bar && !sua && H.duocSua(claim) && !el('hstBtnSua')) bar.insertAdjacentHTML('afterbegin',
                    '<button class="btn btn-outline-primary detail-secondary-action" id="hstBtnSua" onclick="HST.edit(\'' + claim.id + '\')"><i class="fa-solid fa-pen-to-square"></i> Cập nhật hồ sơ tồn</button>'
                    + '<button class="btn btn-outline-danger detail-secondary-action" id="hstBtnXoa" onclick="HST.xoa(\'' + claim.id + '\')"><i class="fa-solid fa-trash"></i> Xóa hồ sơ tồn</button>');
            } catch (e) { console.warn('hst bar', e); }
            return r;
        };
    });
    // 07/12/2026 (người dùng chốt): hồ sơ tồn không xét cán bộ chủ trì - mọi cán bộ thấy hồ sơ đều được trình Lãnh đạo ký, không báo MSG-ERR-BTNN-LXL-018.
    // Trước khi trình, máy ghi người đang trình vào hồ sơ luồng (khóa chuTri) để bước kiểm tra chủ trì dùng chung cho qua; hồ sơ thường giữ quy tắc chủ trì.
    wrap('gqSubmit', function (o) {
        return function (c) {
            try {
                var W = window.BTNN_WF, rec = c && c.ton && typeof gqRecord === 'function' ? gqRecord(c) : null, me = typeof gqActingUserId === 'function' ? gqActingUserId() : '';
                if (rec && W && me && rec.chuTri !== me) { rec.chuTri = me; W.upsertRecord(rec); }
            } catch (e) { console.warn('hst trình', e); }
            return o.apply(this, arguments);
        };
    });
    // 07/12/2026: màn Xem chi tiết hồ sơ tồn - người nhập tự do trong bảng Cán bộ được cử giải quyết có nhãn «Chưa có tài khoản» cạnh họ tên
    wrap('gqfxRenderTnInfo', function (o) {
        return function (claim) {
            var r = o.apply(this, arguments);
            try {
                var ds = claim && claim.ton && !claim.qdCuNguoi && Array.isArray(claim.appointedOfficers) ? claim.appointedOfficers : null, tb = el('gqfxCbTable');
                if (ds && tb) Array.prototype.forEach.call(tb.querySelectorAll('tbody tr'), function (tr, i) {
                    if (ds[i] && ds[i].freeText && tr.cells[1] && !tr.querySelector('.hst-cb-tu')) { css(); tr.cells[1].insertAdjacentHTML('beforeend', ' <span class="cng-tag free hst-cb-tu" title="Người không có tài khoản trên hệ thống, chỉ để ghi nhận, không nhận hồ sơ"><i class="fa-solid fa-user-pen"></i> Chưa có tài khoản</span>'); }
                });
            } catch (e) { console.warn('hst chi tiết', e); }
            return r;
        };
    });
    // 07/12/2026: hồ sơ tồn chưa có hồ sơ luồng - cơ quan giải quyết bồi thường của hồ sơ là ô Cơ quan giải quyết bồi thường chọn khi nhập (cqgqUnitId).
    // Trước đây máy tìm cơ quan theo tên lưu ở hồ sơ và chỉ nhận đơn vị gốc, nên hồ sơ tồn của Cục ĐKGDBĐ và BTNN không hiện với cán bộ có tài khoản, kể cả người nhập.
    function cqGoc(c) {
        var W = window.BTNN_WF;
        if (!W || !c || !c.ton || !c.cqgqUnitId || (typeof gqRecord === 'function' && gqRecord(c))) return '';
        return W.getRootId(c.cqgqUnitId) || c.cqgqUnitId;
    }
    wrap('gqClaimUnitId', function (o) { return function (c, rec) { return (!rec && cqGoc(c)) || o.apply(this, arguments); }; });
    wrap('gqldGateReason', function (o) {
        return function (item, role, officer) {
            var r = role !== 'thu-truong' && cqGoc(item);
            if (!r) return o.apply(this, arguments);
            var W = window.BTNN_WF, u = typeof gqSimUserOf === 'function' ? gqSimUserOf(officer) : null;
            if (u && (W.getRootId(u.unitId) || u.unitId) !== r) return 'Hồ sơ thuộc cơ quan giải quyết bồi thường khác';
            var x = Object.create(item); x.agency = ''; // đã kiểm cơ quan ở trên; các bước kiểm còn lại như cũ
            return o.call(this, x, role, officer);
        };
    });
    wrap('openTndModal', function (o) { return function (id) { if (hook && done(id)) return; return o.apply(this, arguments); }; });
    wrap('phddAfterHonorOnlySave', function (o) { return function (c) { if (hook && c && done(c.id)) return; return o.apply(this, arguments); }; });
    wrap('showCaseDetail', function (o) { return function (id) { var r = o.apply(this, arguments); try { tagDetail(id); } catch (e) { console.warn('hst', e); } return r; }; });
})();
