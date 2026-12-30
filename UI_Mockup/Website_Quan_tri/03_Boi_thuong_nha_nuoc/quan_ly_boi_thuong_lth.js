/*
 * [lth] Thiệt hại yêu cầu bồi thường tại Giải quyết yêu cầu bồi thường - cấu trúc 02 cấp (nhóm / mục chi tiết, DM_27) dùng component BTNN_TH (btnn_thiet_hai.js)
 * - Nhập liệu hồ sơ vụ việc: bảng 06 nhóm / 35 mục; tích từng mục chi tiết -> nhập Cách tính / Diễn giải, Số tiền yêu cầu; dòng nhóm và Tổng tự cộng.
 *   Ô nhập giữ id theo mã mục: claimThietHaiCb_<mã>, claimThietHaiCalc_<mã>, claimThietHaiVal_<mã> (các hàm lưu / kiểm tra của trang lặp theo BTNN_TH.codes()).
 * - Nhóm VII. Các thiệt hại khác (TH_KHAC_<số>): nút Thêm thiệt hại khác / Xóa dòng, Tên / nội dung thiệt hại bắt buộc; kế thừa sang Xác minh / Thương lượng.
 * - Form Cập nhật kết quả xác minh: đủ 35 mục + nhóm VII; mọi mục tích / bỏ tích tự do, không hiển thị nhãn Theo yêu cầu / Bổ sung.
 *   Lưu ngầm: mục chưa yêu cầu -> bs = true, bsStep = 'xm' (Mức đề xuất = 0); mục theo yêu cầu bị bỏ tích -> xmOff = true (không thuộc Kết quả xác minh).
 *   Mức xác minh nhập theo mục; dòng nhóm / Tổng tự cộng.
 * - Form Cập nhật kết quả thương lượng: kế thừa danh sách sau xác minh (gồm mục bổ sung), tích bổ sung thêm mục còn lại (bsStep = 'tl');
 *   Mức tiền bồi thường nhập theo mục; dòng nhóm / Tổng tự cộng.
 * - Thương lượng: mục kế thừa bỏ tích được (ghi ngầm negotiation.offKeys).
 * - Xem chi tiết (Kết quả xác minh, Lịch sử các lần xác minh, Kết quả thương lượng): bảng 02 cấp chỉ gồm nhóm / mục có dữ liệu.
 * - Ô "Yêu cầu phục hồi danh dự" dưới bảng thiệt hại tại Xác minh / Thương lượng (BA chốt 02/12/2026): chỉ vẽ khi vụ việc chưa có yêu cầu PHDD
 *   (Loại yêu cầu "Chỉ yêu cầu bồi thường thiệt hại bằng tiền"); vụ việc có PHDD từ đầu hoặc đã bổ sung ở bước trước / bước này: không vẽ ô.
 *   Mặc định chưa tích, cho tích / bỏ tích trước khi lưu. Tích: bảng Tài liệu đính kèm của bước thêm dòng "Văn bản yêu cầu phục hồi danh dự"
 *   (không bắt buộc, tên cố định, Xóa chỉ xóa tệp); bỏ tích: ẩn dòng.
 *   Lưu có tích: popup xác nhận bổ sung (sau popup riêng của thao tác nếu có: Xác nhận hoàn thành xác minh, Tình trạng tham gia thương lượng)
 *   -> Đồng ý: Loại yêu cầu tự chuyển "Yêu cầu cả hai", requestType = 'both', phddBs = true, phddBsStep = 'xm' | 'tl',
 *   mở nhánh Phục hồi danh dự (syncClaimTracks), ghi lịch sử xử lý; Hủy bỏ: không lưu, giữ dữ liệu đang nhập. Không có thao tác bỏ bổ sung sau khi lưu.
 * - Hoàn thành xác minh: popup xác nhận [MSG-CFM-BTNN-GQBT-001] trước khi hoàn thành.
 * - [ctxm] Khối Chi tiết quá trình xác minh: ô Cách thức xác minh là nhóm Checkbox (08 cách thức khoản 1 Điều 18 dự thảo Nghị định + «Khác» kèm ô nội dung),
 *   dựng và kiểm tra bằng xmCtHtml / xmCtKiem của quan_ly_boi_thuong.html; id khung nhóm vẫn là editXmMethodText_<dòng> để đổi id khi lưu như các ô khác.
 * - Quy đổi dữ liệu cũ (06 loại phẳng) sang mã mục chi tiết khi tải trang / mở hồ sơ: BTNN_TH.normClaim.
 */
(function () {
    var TH = window.BTNN_TH;
    if (!TH) { console.warn('lth: thiếu btnn_thiet_hai.js'); return; }
    var XM_PFX = ['editXmVal_', 'editXmNote_', 'editXmDate_', 'editXmPlace_', 'editXmMethodText_', 'editXmCalculation_', 'xmDetailRow_', 'xmDetailIcon_', 'xmRow_'];
    var TL_PFX = ['tlAgreed_', 'tlStatus_', 'tlReason_'];
    var CODES = TH.codes();
    var STEP_NAME = { xm: 'Xác minh thiệt hại', tl: 'Thương lượng' };

    function el(id) { return document.getElementById(id); }
    var esc = TH.esc, fmt = TH.fmt, code = TH.codeOf;
    function cur(n) { return typeof formatCurrencyString === 'function' ? formatCurrencyString(n) : fmt(n); }
    function claimNow() {
        try { return claimsList.find(function (c) { return c.id === selectedClaimId; }) || null; } catch (e) { return null; }
    }
    function normAll() { try { (claimsList || []).forEach(function (c) { TH.normClaim(c); xmDocsNorm(c); bbNorm(c); }); } catch (e) { /* mockup */ } }
    function bsMap(claim) {
        var s = {};
        ((claim && claim.thietHaiList) || []).forEach(function (it) { if (it.bs) s[code(it.type)] = it.bsStep || 'xm'; });
        ((claim && claim.negotiation && claim.negotiation.items) || []).forEach(function (it) { var c = code(it.key); if (it.bs && !s[c]) s[c] = it.bsStep || 'tl'; });
        return s;
    }
    function badge(bs) { return bs ? '<span class="lth-badge lth-bs">Bổ sung</span>' : '<span class="lth-badge lth-req">Theo yêu cầu</span>'; }
    function rename(pfx, pairs) {
        pairs.forEach(function (p) { pfx.forEach(function (x) { var e = el(x + p[0]); if (e) e.id = x + '__lth' + p[1]; }); });
        pairs.forEach(function (p) { pfx.forEach(function (x) { var e = el(x + '__lth' + p[1]); if (e) e.id = x + p[1]; }); });
    }
    function today() { return new Date().toLocaleDateString('vi-VN'); }
    function ord(c) { return TH.ord(c); }
    function openInvalidGroups(table) {
        if (!table) return;
        table.querySelectorAll('.is-invalid').forEach(function (e) { var tr = e.closest('tr[data-g]'); if (tr) TH.setOpen(table, tr.getAttribute('data-g'), true); });
    }

    // ---------- CSS ----------
    var css = document.createElement('style');
    css.textContent = '.lth-badge{display:inline-block;font-size:11px;font-weight:600;line-height:16px;padding:0 6px;border-radius:8px;margin-left:6px;white-space:nowrap;vertical-align:middle;}'
        + '.lth-req{background:#e0f2fe;color:#0369a1;}.lth-bs{background:#fef3c7;color:#92400e;}'
        + '.lth-chk{display:inline-flex;align-items:center;gap:8px;cursor:pointer;margin:0;padding:0;font-size:14px;font-weight:600;line-height:20px;color:inherit;}.lth-chk input{margin:0;width:16px;height:16px;flex:0 0 16px;}'
        + 'tr.bth-off .lth-in{display:none;}tr.bth-off .lth-badge{display:none;}'
        // [klcb] Checkbox tùy chọn dùng chung Xác minh / Thương lượng (Yêu cầu phục hồi danh dự, Thỏa thuận kéo dài, Thỏa thuận hiệu lực sớm hơn):
        // cùng lề trái, ô checkbox cùng cột; trường con thụt 24px (= ô 16px + khoảng cách 8px) để thẳng chữ nhãn
        + '.lth-opt{margin:0 0 12px;padding:0;}.lth-opt-sub{margin:8px 0 0 24px;}.lth-opt-sub .form-group{margin-bottom:0;}'
        + '.lth-opt-list{display:flex;flex-direction:column;gap:12px;margin-top:8px;}.lth-opt-list > .lth-opt{margin:0;}'
        + '.form-group.lth-phdd{margin:12px 0 16px;padding:0;border:0;background:none;}'
        // [phds] Danh sách cán bộ thực hiện phục hồi danh dự dưới ô Yêu cầu phục hồi danh dự
        + '.lth-ph-ds{margin-top:10px;}.lth-ph-title{font-size:13px;font-weight:600;color:#334155;margin-bottom:6px;}'
        + 'table.lth-ph-table{width:100%;min-width:760px;border-collapse:collapse;font-size:13px;table-layout:fixed;background:#fff;}'
        + 'table.lth-ph-table th{background:#f1f5f9;padding:8px;text-align:center;white-space:nowrap;}table.lth-ph-table td{padding:6px 8px;vertical-align:top;}'
        + 'table.lth-ph-table td.lth-ph-stt{text-align:center;padding-top:14px;}table.lth-ph-table td.lth-ph-unit{padding-top:14px;color:#334155;}table.lth-ph-table td.lth-ph-act{text-align:center;padding:6px 4px;}'
        + '.lth-ph-note{font-size:12px;color:#64748b;margin-top:6px;}';
    document.head.appendChild(css);

    // ======================= Quy đổi dữ liệu cũ =======================
    var origVv = window.ensureClaimsVuViec;
    if (typeof origVv === 'function') window.ensureClaimsVuViec = function () { normAll(); return origVv.apply(this, arguments); };

    // ======================= Nhập liệu hồ sơ vụ việc =======================
    // list: thietHaiList của hồ sơ -> dựng sẵn các dòng VII. Các thiệt hại khác (các hàm nạp của trang điền giá trị theo mã)
    function renderNl(list) {
        var wrap = el('claimThietHaiTreeWrap');
        if (!wrap) return;
        var dis = function (c) { return TH.isKhac(c) ? '' : ' disabled'; };
        wrap.innerHTML = TH.tableHtml({
            tid: 'claimThietHaiTree', all: true, hook: 'toggleClaimThietHaiRow', khacHook: 'lthNlKhac',
            list: (list || []).filter(function (x) { return TH.isKhac(TH.codeOfAny(x)); }),
            head: ['<th style="min-width:260px;">Cách tính / Diễn giải công thức áp dụng</th>', '<th style="width:200px; text-align:right;">Số tiền yêu cầu bồi thường (đồng)</th>'],
            check: { id: function (c) { return 'claimThietHaiCb_' + c; } },
            khac: { nameId: function (c) { return 'claimThietHaiName_' + c; } },
            cols: [
                { k: 'calc', td: function (c) { return '<textarea class="form-control auto-expand" id="claimThietHaiCalc_' + c + '" rows="1" placeholder="Nhập cách tính / diễn giải..."' + dis(c) + ' oninput="autoExpandTextarea(this)"></textarea>'; } },
                { k: 'req', sum: true, align: 'right', td: function (c) { return '<input type="text" class="form-control bth-num" style="text-align:right;" id="claimThietHaiVal_' + c + '" placeholder="0" oninput="formatCurrencyInput(this)"' + dis(c) + '>'; } }
            ],
            totalRow: '<tr class="bth-total"><td colspan="2" style="text-align:right;">TỔNG CỘNG SỐ TIỀN YÊU CẦU BỒI THƯỜNG:</td><td><div style="display:flex; flex-direction:column; gap:4px; text-align:right;">'
                + '<div style="font-size:16px; color:var(--danger-color);" id="claimTotalNumText">0 đồng</div>'
                + '<div style="font-size:11.5px; font-style:italic; font-weight:normal; color:var(--text-muted);" id="claimTotalWordText">Viết bằng chữ: Không đồng</div></div></td></tr>'
        });
    }
    renderNl();
    window.lthNlRender = renderNl;
    // Thêm / Xóa dòng thiệt hại khác tại Nhập liệu: xóa thì bỏ số tiền của dòng; cộng lại tổng
    window.lthNlKhac = function (c, act) {
        if (act === 'del') { var v = el('claimThietHaiVal_' + c); if (v) v.value = ''; }
        try { sumClaimThietHai(); toggleRecInfoSection(); } catch (e) { /* mockup */ }
    };

    // ======================= Yêu cầu phục hồi danh dự (Xác minh / Thương lượng) =======================
    function reqKind(c) { return typeof claimRequestKind === 'function' ? claimRequestKind(c) : (c.requestType === 'honor' ? 'honor' : (c.restoreHonor ? 'both' : 'money')); }
    // Chỉ vẽ ô tích khi vụ việc chưa có yêu cầu phục hồi danh dự; mặc định chưa tích; không hiển thị nhãn Theo yêu cầu / Bổ sung cạnh ô tích
    function phddBoxHtml(claim, step) {
        if (!claim || reqKind(claim) !== 'money') return '';
        phRows[step] = [];
        return '<div class="form-group lth-opt lth-phdd" id="lthPhddBox_' + step + '">'
            + '<label class="lth-chk"><input type="checkbox" id="lthPhdd_' + step + '"'
            + ' onchange="lthPhddTick(\'' + step + '\', this.checked)"> <span>Yêu cầu phục hồi danh dự</span></label>'
            + '<div class="lth-opt-sub lth-ph-ds" id="lthPhDs_' + step + '" style="display:none;"></div></div>';
    }
    window.lthPhddTick = function (step, on) { phddDocToggle(step, !!on); phDsToggle(step, !!on); };

    // ---------- [phds] Danh sách cán bộ thực hiện phục hồi danh dự (SRS: gq-xm-phdd-ds-can-bo, gq-tl-phdd-ds-can-bo) ----------
    // Hiển thị khi tích ô Yêu cầu phục hồi danh dự; cách nhập giống lưới cùng tên của Popup Cử người giải quyết bồi thường
    // (Họ và tên: chọn tài khoản cán bộ thuộc cơ quan giải quyết bồi thường hoặc nhập tự do; Chức vụ: Combobox gqCvHtml; Đơn vị: chỉ đọc).
    // Bắt buộc tối thiểu 01 dòng, Họ và tên cán bộ, Chức vụ từng dòng; bỏ tích: ẩn, không lưu. Lưu (sau popup xác nhận bổ sung): danh sách cán bộ
    // thực hiện phục hồi danh dự của vụ việc (claim.phddOfficers, gqData.phddOfficers); cử lại người giải quyết bồi thường không đổi danh sách này.
    var phRows = { xm: [], tl: [] };
    var PH_REQ = 'Đây là trường bắt buộc'; // [MSG-ERR-VAL-001]
    var phCbx = { step: '', row: -1, items: [], active: -1 };
    function phW() { return typeof gqW === 'function' ? gqW() : (window.BTNN_LD || null); }
    function phUnit(claim) {
        try { return typeof cngLoginUnitName === 'function' ? cngLoginUnitName(claim) : ((claim && claim.agency) || ''); } catch (e) { return (claim && claim.agency) || ''; }
    }
    function phAccounts(claim) {
        var W = phW();
        if (!W || !claim || typeof cngOfficerOptions !== 'function') return [];
        try {
            return (cngOfficerOptions(claim) || []).map(function (id) { return W.getUser(id); }).filter(Boolean)
                .map(function (u) { return { id: u.id, name: u.name, title: u.title || '', unit: W.unitName(u.unitId) }; });
        } catch (e) { return []; }
    }
    function phFold(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim(); }
    function phTag(r) {
        if (!(r && (r.name || '').trim())) return '';
        return r.userId ? '<span class="cng-tag acc"><i class="fa-solid fa-user-check"></i> Có tài khoản</span>' : '<span class="cng-tag free"><i class="fa-solid fa-user-pen"></i> Chưa có tài khoản</span>';
    }
    function phErr(id) { if (typeof cngSetErr === 'function') return cngSetErr(id, PH_REQ); var e = el(id); if (e) e.classList.add('is-invalid'); var m = el(id + 'Err'); if (m) m.style.display = 'block'; return e; }
    function phClr(id) { if (typeof cngClearErr === 'function') { cngClearErr(id); return; } var e = el(id); if (e) e.classList.remove('is-invalid'); var m = el(id + 'Err'); if (m) m.style.display = 'none'; }
    function phNid(step, i) { return 'lthPhName_' + step + '_' + i; }
    function phPid(step, i) { return 'lthPhPos_' + step + '_' + i; }
    // Đọc lại Chức vụ trên form (ô Chức vụ dùng chung gqCvHtml)
    function phSync(step) {
        (phRows[step] || []).forEach(function (r, i) { var p = el(phPid(step, i)); if (p) r.position = p.value; var n = el(phNid(step, i)); if (n) r.name = n.value; });
    }
    function phDsToggle(step, on) {
        var host = el('lthPhDs_' + step);
        if (!host) return;
        if (!on) { phClose(); host.style.display = 'none'; host.innerHTML = ''; phRows[step] = []; return; }
        host.style.display = '';
        phDsRender(step);
    }
    function phDsRender(step) {
        var host = el('lthPhDs_' + step), claim = claimNow();
        if (!host || !claim) return;
        phClose();
        if (!phRows[step].length) phRows[step] = [{ name: '', position: '', userId: '' }];
        var unit = phUnit(claim), cv = typeof gqCvHtml === 'function' && typeof gqCvReg !== 'undefined';
        if (cv) Object.keys(gqCvReg).forEach(function (k) { if (k.indexOf('lthPhPos_' + step + '_') === 0) delete gqCvReg[k]; });
        var rows = phRows[step].map(function (r, i) {
            var nid = phNid(step, i), pid = phPid(step, i), a = '\'' + step + '\', ' + i;
            if (cv) gqCvReg[pid] = { unit: unit, set: function (v) { if (phRows[step][i]) phRows[step][i].position = v; phClr(pid); } };
            return '<tr><td class="lth-ph-stt">' + (i + 1) + '</td>'
                + '<td><div class="cng-cbx"><input type="text" id="' + nid + '" class="form-control" maxlength="100" autocomplete="off" role="combobox" aria-autocomplete="list" placeholder="Chọn hoặc nhập họ và tên cán bộ" value="' + esc(r.name || '') + '"'
                + ' oninput="lthPhIn(' + a + ', this.value)" onfocus="lthPhOpen(' + a + ')" onclick="lthPhOpen(' + a + ')" onblur="lthPhBlur(' + a + ')" onkeydown="lthPhKey(event, ' + a + ')">'
                + '<i class="fa-solid fa-chevron-down cng-cbx-caret" onmousedown="event.preventDefault(); var x = document.getElementById(\'' + nid + '\'); x.focus(); lthPhOpen(' + a + ');"></i></div>'
                + '<div id="' + nid + 'Tag" class="cng-tag-wrap">' + phTag(r) + '</div><div id="' + nid + 'Err" class="gqx-err">' + PH_REQ + '</div></td>'
                + '<td>' + (cv ? gqCvHtml(pid, r.position || '') : '<input type="text" id="' + pid + '" class="form-control" maxlength="255" placeholder="Chọn hoặc nhập chức vụ" value="' + esc(r.position || '') + '" oninput="lthPhPos(' + a + ', this.value)">')
                + '<div id="' + pid + 'Err" class="gqx-err">' + PH_REQ + '</div></td>'
                + '<td class="lth-ph-unit">' + esc(unit || '--') + '</td>'
                + '<td class="lth-ph-act">' + (phRows[step].length > 1 ? '<button type="button" class="btn btn-secondary btn-sm gqx-danger" title="Xóa cán bộ" onclick="lthPhDel(' + a + ')"><i class="fa-solid fa-trash"></i></button>' : '') + '</td></tr>';
        }).join('');
        host.innerHTML = '<div class="lth-ph-title">Danh sách cán bộ thực hiện phục hồi danh dự <span class="required">*</span></div>'
            + '<div style="overflow-x:auto;"><table class="data-table gqfx-bordered lth-ph-table" id="lthPhTable_' + step + '"><thead><tr>'
            + '<th style="width:56px;">STT</th><th style="width:34%;">Họ và tên cán bộ</th><th style="width:26%;">Chức vụ</th><th>Đơn vị</th><th style="width:72px;">Thao tác</th>'
            + '</tr></thead><tbody>' + rows + '</tbody></table></div>'
            + '<button type="button" class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="lthPhAdd(\'' + step + '\')"><i class="fa-solid fa-plus"></i> Thêm cán bộ</button>'
            + '<div class="lth-ph-note"><i class="fa-solid fa-circle-info"></i> Các cán bộ trong danh sách có quyền như nhau với nhánh Phục hồi danh dự.</div>';
    }
    window.lthPhAdd = function (step) { phSync(step); phRows[step].push({ name: '', position: '', userId: '' }); phDsRender(step); var n = el(phNid(step, phRows[step].length - 1)); if (n) n.focus(); };
    window.lthPhDel = function (step, i) { phSync(step); if (phRows[step].length > 1) { phRows[step].splice(i, 1); phDsRender(step); } };
    window.lthPhPos = function (step, i, v) { if (phRows[step][i]) phRows[step][i].position = v; phClr(phPid(step, i)); };
    function phMenu() {
        var m = el('lthPhCbxMenu');
        if (!m) {
            m = document.createElement('div');
            m.id = 'lthPhCbxMenu';
            m.className = 'cng-cbx-menu';
            m.addEventListener('mousedown', function (e) { e.preventDefault(); });
            document.body.appendChild(m);
            window.addEventListener('resize', phClose);
            window.addEventListener('scroll', function (e) { if (e.target !== m) phClose(); }, true);
        }
        return m;
    }
    function phClose() { var m = el('lthPhCbxMenu'); if (m) m.style.display = 'none'; phCbx.step = ''; phCbx.row = -1; phCbx.active = -1; }
    function phFilter(step, i) {
        var r = phRows[step][i] || {};
        var q = phFold(r.userId ? '' : r.name);
        var taken = phRows[step].map(function (x, k) { return k !== i ? x.userId : ''; }).filter(Boolean);
        return phAccounts(claimNow()).filter(function (a) { return taken.indexOf(a.id) < 0; }).filter(function (a) {
            if (!q) return true;
            var hay = phFold(a.name + ' ' + a.title + ' ' + a.unit);
            return q.split(/\s+/).every(function (t) { return hay.indexOf(t) >= 0; });
        });
    }
    window.lthPhOpen = function (step, i) {
        var inp = el(phNid(step, i)), r = phRows[step] && phRows[step][i];
        if (!inp || !r) return;
        var m = phMenu();
        phCbx.step = step; phCbx.row = i;
        phCbx.items = phFilter(step, i);
        phCbx.active = phCbx.items.length ? 0 : -1;
        var typed = (r.name || '').trim();
        var opts = phCbx.items.map(function (a, k) {
            return '<div class="cng-cbx-opt' + (k === phCbx.active ? ' active' : '') + (a.id === r.userId ? ' selected' : '') + '" onclick="lthPhPick(' + k + ')"><div class="cng-cbx-name">' + esc(a.name) + '</div><div class="cng-cbx-sub">' + esc(a.title || '--') + ' • ' + esc(a.unit) + '</div></div>';
        }).join('');
        var empty = !phCbx.items.length ? '<div class="cng-cbx-empty"><i class="fa-solid fa-circle-info"></i> Không tìm thấy cán bộ trên hệ thống.</div>' : '';
        var free = typed && !r.userId ? '<div class="cng-cbx-free" onclick="lthPhFree()"><i class="fa-solid fa-keyboard"></i> Dùng họ tên đã nhập: <b>' + esc(typed) + '</b> <span class="cng-tag free">Chưa có tài khoản</span></div>' : '';
        m.innerHTML = opts + empty + free;
        var rc = inp.getBoundingClientRect(), below = window.innerHeight - rc.bottom;
        m.style.display = 'block';
        m.style.left = rc.left + 'px';
        m.style.width = Math.max(rc.width, 360) + 'px';
        if (below < 260 && rc.top > below) { m.style.top = ''; m.style.bottom = (window.innerHeight - rc.top + 2) + 'px'; }
        else { m.style.bottom = ''; m.style.top = (rc.bottom + 2) + 'px'; }
    };
    function phSyncTag(step, i) { var t = el(phNid(step, i) + 'Tag'); if (t) t.innerHTML = phTag(phRows[step][i]); }
    window.lthPhIn = function (step, i, v) {
        var r = phRows[step][i];
        if (!r) return;
        r.name = v; r.userId = '';
        phClr(phNid(step, i));
        phSyncTag(step, i);
        window.lthPhOpen(step, i);
    };
    window.lthPhPick = function (k) {
        var step = phCbx.step, i = phCbx.row, a = phCbx.items[k], r = step ? phRows[step][i] : null;
        if (!r || !a) return;
        r.name = a.name; r.userId = a.id;
        if (a.title) r.position = a.title;
        var inp = el(phNid(step, i)); if (inp) inp.value = a.name;
        var pos = el(phPid(step, i)); if (pos) pos.value = r.position || '';
        phClr(phNid(step, i));
        if (r.position) phClr(phPid(step, i));
        phSyncTag(step, i);
        phClose();
    };
    window.lthPhFree = function () { var step = phCbx.step, i = phCbx.row; phClose(); if (step && i >= 0) phSyncTag(step, i); };
    window.lthPhKey = function (e, step, i) {
        var m = el('lthPhCbxMenu');
        var open = phCbx.step === step && phCbx.row === i && !!m && m.style.display === 'block';
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!open) { window.lthPhOpen(step, i); return; }
            var n = phCbx.items.length; if (!n) return;
            phCbx.active = (phCbx.active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
            Array.prototype.forEach.call(m.querySelectorAll('.cng-cbx-opt'), function (x, k) { x.classList.toggle('active', k === phCbx.active); });
        } else if (e.key === 'Enter') {
            if (open && phCbx.active >= 0) { e.preventDefault(); window.lthPhPick(phCbx.active); }
            else if (open) { e.preventDefault(); window.lthPhFree(); }
        } else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); phClose(); }
    };
    window.lthPhBlur = function (step, i) { setTimeout(function () { if (phCbx.step === step && phCbx.row === i && document.activeElement !== el(phNid(step, i))) phClose(); }, 120); };
    // Kiểm tra Danh sách cán bộ thực hiện phục hồi danh dự khi ô Yêu cầu phục hồi danh dự đang tích; trả về ô lỗi đầu tiên hoặc null
    function phValidate(step) {
        if (!phddTicked(step) || !el('lthPhDs_' + step)) return null;
        phSync(step);
        if (!phRows[step].length) phDsRender(step);
        var first = null;
        phRows[step].forEach(function (r, i) {
            [[phNid(step, i), r.name], [phPid(step, i), r.position]].forEach(function (x) {
                if (!String(x[1] || '').trim()) { var e = phErr(x[0]); first = first || e; } else phClr(x[0]);
            });
        });
        return first;
    }
    function phData(step, claim) {
        var W = phW(), unit = phUnit(claim);
        phSync(step);
        return (phRows[step] || []).map(function (r) { return { name: String(r.name || '').trim(), position: String(r.position || '').trim(), userId: r.userId || '' }; })
            .filter(function (r) { return r.name; })
            .map(function (r) {
                var u = W && r.userId ? W.getUser(r.userId) : null;
                return { userId: u ? r.userId : '', freeText: !u, name: r.name, position: r.position, email: u ? (u.email || '') : '', unit: unit, appointedAt: today() };
            });
    }
    // Danh sách cán bộ thực hiện phục hồi danh dự đã lưu của vụ việc
    function phList(claim) {
        var W = phW(), rec = null;
        try { rec = typeof gqRecord === 'function' ? gqRecord(claim) : null; } catch (e) { rec = null; }
        var l = rec && W && W.phddOfficersOf ? W.phddOfficersOf(rec) : [];
        return l && l.length ? l : ((claim && claim.phddOfficers) || []);
    }

    // Dòng "Văn bản yêu cầu phục hồi danh dự" trong bảng Tài liệu đính kèm của bước (bảng dùng chung ctvvDocs, cờ optRow):
    // Xác minh: ngay sau dòng Báo cáo xác minh thiệt hại; Thương lượng Đồng ý: ngay sau dòng Biên bản; 03 tình trạng không thương lượng: cuối bảng.
    var PHDD_DOC_NAME = 'Văn bản yêu cầu phục hồi danh dự';
    var PHDD_DOC_KEYS = { xm: ['xm'], tl: ['tl_docs', 'tl_ev'] };
    function phddTicked(step) { var cb = el('lthPhdd_' + step); return !!(cb && cb.checked); }
    function phddDocApply(key, on) {
        var s = typeof CTVV_DOCS !== 'undefined' ? CTVV_DOCS[key] : null;
        if (!s || !el(s.hostId) || typeof ctvvDocsRender !== 'function') return;
        if (typeof ctvvDocsSync === 'function') ctvvDocsSync(key);
        var i = s.rows.findIndex(function (r) { return r.optRow || (!r.fixedRow && r.title === PHDD_DOC_NAME); });
        if (on) {
            if (i >= 0) { if (s.rows[i].optRow) return; s.rows[i].optRow = true; }
            else {
                var row = { title: PHDD_DOC_NAME, file: '', size: '', fileId: '', optRow: true };
                if (s.fixed) s.rows.splice(1, 0, row); else s.rows.push(row);
            }
        } else {
            if (i < 0) return;
            s.rows.splice(i, 1);
        }
        ctvvDocsRender(key);
        if (typeof ctvvDocsSync === 'function') ctvvDocsSync(key);
    }
    function phddDocToggle(step, on) { (PHDD_DOC_KEYS[step] || []).forEach(function (k) { phddDocApply(k, on); }); }
    // Bảng được dựng lại (đổi Tình trạng tham gia thương lượng, mở lại form): giữ dòng khi ô đang tích
    if (typeof window.ctvvDocsMount === 'function') {
        var origDocsMount = window.ctvvDocsMount;
        window.ctvvDocsMount = function (key) {
            var r = origDocsMount.apply(this, arguments);
            var step = key === 'xm' ? 'xm' : (key === 'tl_docs' || key === 'tl_ev' ? 'tl' : '');
            if (step && phddTicked(step)) phddDocApply(key, true);
            return r;
        };
    }

    // Popup xác nhận bổ sung yêu cầu phục hồi danh dự trước khi lưu (lưu có tích)
    var PHDD_CFM_TITLE = 'Xác nhận bổ sung yêu cầu phục hồi danh dự';
    var PHDD_CFM_MSG = 'Vụ việc sẽ chuyển sang Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự) và phát sinh nhánh Phục hồi danh dự. Thao tác này không hoàn tác được. Bạn có chắc chắn muốn tiếp tục?';
    var phddOk = false; // đang lưu sau khi đã Đồng ý
    function phddNeedConfirm(claim, step) { return !phddOk && !!claim && reqKind(claim) === 'money' && phddTicked(step); }
    function phddConfirm(go) {
        var show = function () {
            if (typeof showConfirmModal !== 'function') { go(); return; }
            showConfirmModal(PHDD_CFM_MSG, function () { phddOk = true; try { go(); } finally { phddOk = false; } },
                { title: PHDD_CFM_TITLE, btnYesText: 'Đồng ý', btnNoText: 'Hủy bỏ', btnYesClass: 'btn-primary' });
        };
        // Gọi trong callback của popup khác: chờ popup cũ đóng hẳn (closeConfirmModal ẩn khung sau 200 ms, xóa callback)
        var ov = el('customConfirmOverlay');
        if (ov && ov.style.display === 'flex') setTimeout(show, 260); else show();
    }
    var PHDD_KEYS = ['requestType', 'restoreHonor', 'phddBs', 'phddBsStep', 'phddBsAt', 'phddBsPrevType', 'phddStatus', 'phddStarted', 'phddOfficers'];
    function phddSnap(c) { var s = { tl: (c.timeline || []).length }; PHDD_KEYS.forEach(function (k) { s[k] = c[k]; }); return s; }
    function phddRestore(c, s) {
        PHDD_KEYS.forEach(function (k) { if (s[k] === undefined) delete c[k]; else c[k] = s[k]; });
        if (Array.isArray(c.timeline)) c.timeline.length = s.tl;
    }
    // Áp dụng ô "Yêu cầu phục hồi danh dự" của form vào hồ sơ: 'add' (lưu có tích, vụ việc chưa có PHDD) | ''
    function phddApply(claim, step) {
        var cb = el('lthPhdd_' + step);
        if (!claim || !cb || !cb.checked || reqKind(claim) !== 'money') return '';
        if (!Array.isArray(claim.timeline)) claim.timeline = [];
        var who = typeof getCurrentSimulatedOfficer === 'function' ? getCurrentSimulatedOfficer() : '';
        claim.phddBsPrevType = claim.requestType || 'money';
        claim.requestType = 'both'; // [d1] Loại yêu cầu tự chuyển theo requestType; không đổi Điều 57 (restoreHonor)
        claim.phddBs = true;
        claim.phddBsStep = step;
        claim.phddBsAt = today();
        // [phds] Danh sách cán bộ thực hiện phục hồi danh dự nhập dưới ô tích
        claim.phddOfficers = phData(step, claim);
        try { if (typeof syncClaimTracks === 'function') syncClaimTracks(claim); } catch (e) { /* mockup */ }
        if (!claim.phddStatus) { claim.phddStatus = 'Đang thực hiện'; claim.phddStarted = true; }
        claim.timeline.push({ title: 'Bổ sung yêu cầu phục hồi danh dự', date: today(), desc: 'Bổ sung yêu cầu phục hồi danh dự tại bước ' + STEP_NAME[step] + '. Loại yêu cầu chuyển thành "Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)".', status: 'completed', officer: who });
        return 'add';
    }
    function phddPersist(claim, change) {
        try {
            var patch = { requestType: claim.requestType, restoreHonor: !!claim.restoreHonor, phddBs: !!claim.phddBs, phddBsStep: claim.phddBsStep || '', phddBsAt: claim.phddBsAt || '', phddBsPrevType: claim.phddBsPrevType || '', timeline: claim.timeline || [] };
            if (Array.isArray(claim.phddOfficers)) patch.phddOfficers = JSON.parse(JSON.stringify(claim.phddOfficers));
            if (typeof gqEnsureRecord === 'function') gqEnsureRecord(claim);
            if (typeof gqSaveData === 'function') gqSaveData(claim, patch);
            // [phds] Hồ sơ luồng: danh sách cán bộ thực hiện phục hồi danh dự nhận nhánh Phục hồi danh dự (quy tắc TH12 của Ký duyệt cấp cuối Quyết định cử người)
            var W = phW(), rec = typeof gqRecord === 'function' ? gqRecord(claim) : null;
            if (W && rec && W.applyPhddOfficers && Array.isArray(claim.phddOfficers) && claim.phddOfficers.length) {
                W.applyPhddOfficers(rec, claim.phddOfficers);
                if (W.upsertRecord) W.upsertRecord(rec);
            }
            if (typeof phddPersistStore === 'function') phddPersistStore();
            if (typeof saveClaimsToLocal === 'function') saveClaimsToLocal();
        } catch (e) { console.warn('lth phdd persist', e); }
    }
    function phddReadLine(claim, step) {
        if (!claim || !claim.phddBs || (step === 'xm' && claim.phddBsStep !== 'xm')) return '';
        var line = '<p class="lth-phdd-read" id="lthPhddRead_' + step + '"><strong>Yêu cầu phục hồi danh dự:</strong> Có (Bổ sung tại bước ' + STEP_NAME[claim.phddBsStep || 'xm'] + ')</p>';
        // [phds] Cán bộ thực hiện phục hồi danh dự (chỉ đọc), ngay dưới dòng Yêu cầu phục hồi danh dự
        var ds = phList(claim);
        if (ds.length && typeof ptReadTableHtml === 'function') line += ptReadTableHtml(ds, 'Cán bộ thực hiện phục hồi danh dự', 'lthPhRead_' + step);
        return line;
    }

    // ======================= Xác minh thiệt hại: bảng Tổng số tiền theo từng hạng mục (02 cấp) =======================
    // [xmct] Khối Chi tiết quá trình xác minh (sửa 03/12/2026, BA báo nhập đủ 04 ô vẫn báo "Đây là trường bắt buộc"):
    // - Ngày tiến hành: lịch cho phép gõ tay dd/mm/yyyy (trước đây ô bị khóa chỉ đọc, gõ tay không vào); gõ sai giữ nguyên chữ đã gõ, báo sai định dạng;
    //   lớn hơn ngày hiện tại: [MSG-ERR-VAL-008].
    // - Lỗi của ô tự mất ngay khi nhập / chọn ngày (trước đây viền đỏ và chữ lỗi còn tới lần bấm lưu sau).
    // - Lưu / Hoàn thành: kiểm tra mọi trường bắt buộc của form trong 01 lượt (xmValidateAll), hiển thị đủ lỗi, không còn lỗi cũ của lần bấm trước.
    var XM_DET = ['editXmDate_', 'editXmPlace_', 'editXmMethodText_', 'editXmCalculation_'];
    var XM_MSG_REQ = 'Đây là trường bắt buộc'; // [MSG-ERR-VAL-001]
    var XM_MSG_FMT = 'Ngày không đúng định dạng dd/mm/yyyy';
    var XM_MSG_FUTURE = 'Ngày nhập vào không được lớn hơn ngày hiện tại'; // [MSG-ERR-VAL-008]
    var XM_FP = { dateFormat: 'd/m/Y', allowInput: true, disableMobile: true, onChange: function (s, str, fp) { if (fp && fp.input) xmDetMark(fp.input, ''); } };
    function xmDetMark(e, msg) {
        if (!e) return;
        var g = e.closest('.form-group'), m = g ? g.querySelector('.error-message') : null;
        e.classList.toggle('is-invalid', !!msg);
        if (m) { if (msg) m.textContent = msg; m.style.display = msg ? 'block' : 'none'; }
    }
    window.lthXmDetClr = function (e) { xmDetMark(e, ''); };
    // Ô ngày gõ tay: giữ chữ người dùng gõ khi rời ô (lịch tự xóa / tự đổi ngày sai như 31/02)
    document.addEventListener('input', function (ev) { var t = ev.target; if (t && t.classList && t.classList.contains('lth-xm-date') && ev.isTrusted) t._lthRaw = t.value; }, true);
    document.addEventListener('focusout', function (ev) {
        var t = ev.target;
        if (!t || !t.classList || !t.classList.contains('lth-xm-date')) return;
        setTimeout(function () {
            var raw = t._lthRaw; t._lthRaw = null;
            if (raw != null && raw.trim() && !ttParse(raw.trim())) { t.value = raw; xmDetMark(t, XM_MSG_FMT); }
        }, 0);
    }, true);
    function xmDetailRow(c, d) {
        var k = 'T' + c, on = !!d;
        var errDiv = '<div class="error-message" style="color: red; font-size: 11px; display: none;">Đây là trường bắt buộc</div>';
        var fg = function (label, id, val, ph, date) {
            return '<div class="form-group" style="margin-bottom: 0;"><span class="form-label">' + label + ' <span class="required">*</span></span>'
                + (date ? '<div class="date-input-wrapper"><input type="text" class="form-control form-control-sm lth-xm-det lth-xm-date" id="' + id + '" value="' + esc(val) + '" placeholder="dd/mm/yyyy" autocomplete="off" style="font-size: 13px;" oninput="lthXmDetClr(this)"><i class="fa-regular fa-calendar-days"></i></div>'
                    : '<input type="text" class="form-control form-control-sm lth-xm-det" id="' + id + '" value="' + esc(val) + '" placeholder="' + ph + '" style="font-size: 13px;" oninput="lthXmDetClr(this)">')
                + errDiv + '</div>';
        };
        return '<tr id="xmDetailRow_' + k + '" class="xm-detail-row" style="display: none;"><td colspan="5" style="background-color: #f8fafc; padding: 15px; border-top: none;">'
            + '<div style="font-weight: 600; color: var(--primary-color); font-size: 13px; margin-bottom: 12px; display: flex; align-items: center; gap: 6px;"><i class="fa-solid fa-file-lines"></i> Chi tiết quá trình xác minh - ' + esc(TH.name(c)) + '</div>'
            + '<div class="grid-2" style="gap: 12px; margin-bottom: 10px;">' + fg('Ngày tiến hành', 'editXmDate_' + k, on ? d.xmDate : '', '', true) + fg('Địa điểm', 'editXmPlace_' + k, on ? d.xmPlace : '', 'Nhập địa điểm...') + '</div>'
            // [ctxm] Cách thức xác minh: nhóm Checkbox theo khoản 1 Điều 18 dự thảo Nghị định + «Khác» (xmCtHtml của quan_ly_boi_thuong.html)
            + '<div class="grid-2" style="gap: 12px; margin-bottom: 0; align-items: start;">' + xmCtHtml('editXmMethodText_' + k, on ? d : null) + fg('Cách tính', 'editXmCalculation_' + k, on ? d.xmCalculation : '', 'Nhập cách tính...') + '</div>'
            + '</td></tr>';
    }
    function renderXm(claim) {
        var body = el('editXacMinhTableBody');
        if (!body) return;
        TH.normClaim(claim);
        var table = body.closest('table');
        table.id = 'xmThTable';
        table.classList.add('bth-table');
        table.setAttribute('data-hook', 'lthXmTick');
        table.setAttribute('data-all', '1');
        var thead = table.querySelector('thead');
        if (thead) thead.innerHTML = '<tr style="background-color: var(--table-header-bg);"><th style="min-width:320px;">Thiệt hại yêu cầu bồi thường</th><th style="text-align:right; width:140px;">Mức đề xuất (đ)</th><th style="width:180px; text-align:right;">Mức xác minh (đ)</th><th style="min-width:180px;">Nội dung diễn giải</th><th style="width:110px; text-align:center; white-space:nowrap;">Chi tiết</th></tr>';
        // Mục theo yêu cầu (có Mức đề xuất) / mục bổ sung: chỉ lưu ngầm cờ bs, không hiển thị nhãn; mọi mục tích / bỏ tích tự do
        var req = function (d) { return !!(d && !d.bs && !d.__new); };
        body.innerHTML = TH.rowsHtml({
            tid: 'xmThTable', all: true, list: claim.thietHaiList || [],
            isOn: function (c, d) { return !!(d && !d.xmOff); },
            check: { id: function (c) { return 'lthXmChk_' + c; } },
            khac: { nameId: function (c) { return 'editXmName_T' + c; } },
            khacHook: 'lthXmKhac',
            cols: [
                { k: 'req', sum: true, align: 'right', v: function (c, d) { return req(d) ? d.val : 0; }, td: function (c, d) { return req(d) ? fmt(d.val) + ' đ' : '-'; } },
                {
                    k: 'xm', sum: true, align: 'right', v: function (c, d) { return d ? (d.xmVal !== undefined ? d.xmVal : d.val) : 0; },
                    td: function (c, d) {
                        var v = d ? (d.xmVal !== undefined ? d.xmVal : d.val) : '';
                        return '<div class="lth-in"><input type="text" class="form-control currency-input bth-num" style="text-align:right; font-weight:600; font-size:13px;" id="editXmVal_T' + c + '" value="' + (v === '' || v === undefined ? '' : cur(v)) + '" placeholder="0" oninput="handleCurrencyInput(this); BTNN_TH.recalcFrom(this)"></div>';
                    }
                },
                { k: 'note', td: function (c, d) { return '<div class="lth-in"><input type="text" class="form-control" style="font-size:13px;" id="editXmNote_T' + c + '" value="' + esc(d ? (d.xmNote || ((d.bs || d.__new) ? '' : 'Xác minh đúng thực tế')) : '') + '" placeholder="Nhập nội dung diễn giải..."></div>'; } },
                { k: 'det', style: 'text-align:center;', td: function (c) { return '<div class="lth-in"><button type="button" class="btn btn-secondary btn-sm" onclick="toggleXmDetailRow(\'T' + c + '\')" style="padding: 4px 8px; font-size: 12px; gap: 4px; display: inline-flex; align-items: center;"><i class="fa-solid fa-chevron-down" id="xmDetailIcon_T' + c + '"></i> Chi tiết</button></div>'; } }
            ],
            after: function (c, d) { return xmDetailRow(c, d); },
            total: { label: 'TỔNG CỘNG:' }
        });
        body.setAttribute('data-lth', '1');
        if (!document.querySelector('.bth-toolbar[data-for="xmThTable"]')) table.insertAdjacentHTML('beforebegin', TH.toolbar('xmThTable'));
        var box = el('lthPhddBox_xm');
        if (box) box.remove();
        table.insertAdjacentHTML('afterend', phddBoxHtml(claim, 'xm'));
        if (typeof flatpickr !== 'undefined') flatpickr('#editXacMinhTableBody .lth-xm-date', XM_FP);
    }
    window.lthXmTick = function (c, on) {
        var det = el('xmDetailRow_T' + c), icon = el('xmDetailIcon_T' + c);
        if (det) det.style.display = on ? 'table-row' : 'none';
        if (icon) { icon.classList.toggle('fa-chevron-up', !!on); icon.classList.toggle('fa-chevron-down', !on); }
        if (on) { var v = el('editXmVal_T' + c); if (v) v.focus(); }
        else XM_DET.forEach(function (p) { if (p === 'editXmMethodText_') xmCtKiem(el(p + 'T' + c), false); else xmDetMark(el(p + 'T' + c), ''); }); // dòng bỏ tích: không kiểm tra, bỏ lỗi cũ
    };
    // Thêm dòng thiệt hại khác tại Xác minh: mở Khối Chi tiết quá trình xác minh của dòng
    window.lthXmKhac = function (c, act) {
        if (act === 'add') { var det = el('xmDetailRow_T' + c); if (det) det.style.display = 'table-row'; if (typeof flatpickr !== 'undefined') flatpickr('#editXmDate_T' + c, XM_FP); }
    };
    function xmActive() {
        var b = el('editXacMinhTableBody'), blk = el('xacminhEditBlock');
        return !!(b && b.getAttribute('data-lth') === '1' && blk && blk.style.display !== 'none');
    }
    function xmTicked(c) { var e = el('lthXmChk_' + c); return !!(e && e.checked); }

    // [thmin] Lưu / Hoàn thành xác minh, Lưu / Hoàn thành thương lượng (Đồng ý thương lượng): bắt buộc tích tối thiểu 01 mục thiệt hại.
    // Chưa tích mục nào: hiển thị lỗi tại Dải thông báo của form (như TH9 của MH02 Nhập liệu hồ sơ vụ việc), không lưu, không mở popup xác nhận.
    var MSG_TH_MIN = 'Vui lòng tích chọn và nhập tối thiểu một loại thiệt hại!';
    function thMinErr(kind) {
        var box = noticeIn(el(FORM_HOST[kind][0]), 'lthFormNotice_' + kind, MSG_TH_MIN, 'error');
        if (box && box.scrollIntoView) box.scrollIntoView({ block: 'center' });
    }
    function xmCoTich(t) { return !!t && TH.codes(t).some(xmTicked); }
    // Thương lượng: mục kế thừa không có ô tích hoặc đang tích, cộng mục tích bổ sung
    function tlCoTich(t) {
        var inh = (typeof tlState !== 'undefined' && tlState.items ? tlState.items : []).some(function (it) { var cb = el('lthTlInh_' + code(it.key)); return !cb || cb.checked; });
        return inh || (!!t && TH.codes(t).some(function (c) { var e = el('lthTlChk_' + c); return !!(e && e.checked); }));
    }

    // Lưu kết quả xác minh: dựng lại danh sách mục thiệt hại theo các ô đã tích (theo thứ tự danh mục) rồi gọi xử lý lưu gốc (đánh lại id ô nhập theo thứ tự danh sách)
    var origSave = window.saveXacMinhRound;
    if (typeof origSave === 'function') window.saveXacMinhRound = function () {
        var claim = claimNow();
        if (!claim || !xmActive()) return origSave.apply(this, arguments);
        var table = el('xmThTable');
        // [thmin] Chưa tích mục thiệt hại nào: không lưu
        if (!xmCoTich(table)) { thMinErr('xm'); return; }
        // [xmbc] Báo cáo xác minh thiệt hại (bắt buộc khi Hoàn thành xác minh); Thỏa thuận kéo dài thời gian xác minh
        var complete = !!arguments[0];
        // [xmct] Kiểm tra mọi trường bắt buộc trong 01 lượt (Chi tiết quá trình xác minh, Tên thiệt hại khác, Thành phần tham gia,
        // Thỏa thuận kéo dài, Tài liệu đính kèm; Báo cáo xác minh thiệt hại khi Hoàn thành xác minh): lỗi thì hiển thị đủ, không lưu
        var xmFirst = xmValidateAll(complete);
        if (xmFirst) { xmFocusErr(xmFirst); showToast('Vui lòng nhập đầy đủ các trường bắt buộc.', 'error'); return; }
        // Ô Yêu cầu phục hồi danh dự đang tích, dữ liệu hợp lệ: popup xác nhận bổ sung trước khi lưu; Đồng ý thì lưu lại từ lớp ngoài cùng
        if (phddNeedConfirm(claim, 'xm')) {
            var xmArgs = arguments, xmSelf = this;
            phddConfirm(function () { window.saveXacMinhRound.apply(xmSelf, xmArgs); });
            return;
        }
        var extVals = xmExtValues();
        var teEl = el('editXacMinhTimeExtension');
        if (teEl) teEl.value = extText(extVals);
        var prevList = (claim.thietHaiList || []).slice();
        var prevItems = prevList.map(function (it) { return Object.assign({}, it); });
        var histLen = (claim.xmHistory || []).length;
        // Mục đang tích -> danh sách xác minh; mục theo yêu cầu bị bỏ tích -> giữ ngầm (xmOff) để truy vết; mục bổ sung bị bỏ tích -> loại
        var newList = [], offList = [];
        TH.codes(table).forEach(function (c) {
            var prev = prevList.find(function (x) { return code(x.type) === c; }) || null;
            if (xmTicked(c)) {
                var it = prev || { type: c, code: c, group: TH.groupOf(c), calc: '', val: 0, bs: true, bsStep: 'xm', bsAt: today() };
                delete it.xmOff;
                if (TH.isKhac(c)) { it.name = TH.khacValue(table, c); TH.setName(c, it.name); }
                newList.push(it);
            } else if (prev && !prev.bs) {
                prev.xmOff = true;
                offList.push(prev);
            }
        });
        newList.sort(function (a, b) { return ord(a.type) - ord(b.type); });
        var pairs = newList.map(function (it, i) { return ['T' + code(it.type), String(i)]; });
        var snap = phddSnap(claim);
        var change = phddApply(claim, 'xm');
        rename(XM_PFX, pairs);
        claim.thietHaiList = newList;
        var res, saved = false;
        try {
            res = origSave.apply(this, arguments);
        } finally {
            saved = (claim.xmHistory || []).length !== histLen;
            if (!saved) {
                claim.thietHaiList = prevItems;
                phddRestore(claim, snap);
                rename(XM_PFX, pairs.map(function (p) { return [p[1], p[0]]; }));
                openInvalidGroups(table);
            }
        }
        if (saved) {
            if (offList.length) claim.thietHaiList = newList.concat(offList).sort(function (a, b) { return ord(a.type) - ord(b.type); });
            var bs = bsMap(claim);
            var last = claim.xmHistory[claim.xmHistory.length - 1];
            (last && last.items || []).forEach(function (x) { x.bs = !!bs[code(x.type)]; x.code = code(x.type); x.group = TH.groupOf(x.type); });
            (claim.verifiedItems || []).forEach(function (x) { x.bs = !!bs[code(x.key)]; });
            // [xmbc] Báo cáo xác minh (trả cho người yêu cầu bồi thường) tách khỏi tài liệu đính kèm khác (nội bộ)
            if (last) {
                last.reportFiles = tagReport(xmReportDraft, claim);
                last.files = tagInternal(last.files);
                last.xmExtend = extVals;
            }
            claim.xmReportFiles = last ? last.reportFiles : tagReport(xmReportDraft, claim);
            claim.xmFiles = tagInternal(claim.xmFiles);
            claim.xmExtend = extVals;
            claim.xmTimeExtension = extText(extVals);
            try { persistXmTlData(claim); if (typeof gqSaveData === 'function') gqSaveData(claim, { xmReportFiles: claim.xmReportFiles, xmExtend: claim.xmExtend, xmFiles: claim.xmFiles, xmHistory: claim.xmHistory }); saveClaimsToLocal(); } catch (e) { /* mockup */ }
            if (!change) { try { showCaseDetail(claim.id, !complete, !complete ? 'xacminh' : undefined); } catch (e) { /* mockup */ } }
            if (offList.length && !change && claim.status === 'Xác minh thiệt hại') { try { renderXm(claim); } catch (e) { /* mockup */ } }
            if (change) {
                phddPersist(claim, change);
                try { showCaseDetail(claim.id, claim.status === 'Xác minh thiệt hại', claim.status === 'Xác minh thiệt hại' ? 'xacminh' : undefined); } catch (e) { /* mockup */ }
            }
        }
        return res;
    };
    var origBVI = window.buildVerifiedItems;
    if (typeof origBVI === 'function') window.buildVerifiedItems = function (claim) {
        var r = origBVI.apply(this, arguments);
        var bs = bsMap(claim);
        // Mục theo yêu cầu đã bỏ tích khi xác minh (xmOff): không thuộc Kết quả xác minh
        var off = {};
        ((claim && claim.thietHaiList) || []).forEach(function (it) { if (it.xmOff) off[code(it.type)] = 1; });
        r = (r || []).filter(function (x) { return !off[code(x.key)]; });
        r.forEach(function (x) { var c = code(x.key); if (c) { x.key = c; x.code = c; x.group = TH.groupOf(c); x.label = TH.name(c); } if (bs[c]) x.bs = true; });
        return r;
    };

    // [xmct] Kiểm tra Khối Chi tiết quá trình xác minh của các dòng đang tích (theo id 'T' + mã mục đang hiển thị):
    // bắt buộc 04 ô; Ngày tiến hành đúng dd/mm/yyyy, không lớn hơn ngày hiện tại. Dòng bỏ tích: bỏ lỗi cũ.
    // Lỗi: mở rộng Khối Chi tiết của hạng mục lỗi đầu tiên (và nhóm chứa ô lỗi); trả về ô lỗi đầu tiên hoặc null
    function xmDetValidate(t) {
        var first = null, firstCode = '', now = new Date();
        now.setHours(0, 0, 0, 0);
        TH.codes(t).forEach(function (c) {
            var on = xmTicked(c);
            XM_DET.forEach(function (p) {
                var e = el(p + 'T' + c);
                if (!e) return;
                // [ctxm] Cách thức xác minh: chọn tối thiểu 01 cách thức; tích «Khác» thì bắt buộc Nội dung cách thức khác
                if (p === 'editXmMethodText_') {
                    var bad = xmCtKiem(e, on);
                    if (bad && !first) { first = bad; firstCode = c; }
                    return;
                }
                var v = e.value.trim(), msg = '';
                if (on && !v) msg = XM_MSG_REQ;
                else if (on && p === 'editXmDate_') { var d = ttParse(v); msg = !d ? XM_MSG_FMT : (d > now ? XM_MSG_FUTURE : ''); }
                xmDetMark(e, msg);
                if (msg && !first) { first = e; firstCode = c; }
            });
        });
        if (first) {
            var det = el('xmDetailRow_T' + firstCode), icon = el('xmDetailIcon_T' + firstCode);
            if (det) det.style.display = 'table-row';
            if (icon) { icon.classList.add('fa-chevron-up'); icon.classList.remove('fa-chevron-down'); }
            openInvalidGroups(t);
        }
        return first;
    }
    function domFirst(list) {
        var r = null;
        list.forEach(function (e) { if (e && (!r || (r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING))) r = e; });
        return r;
    }
    // Kiểm tra toàn bộ form (Lưu kết quả xác minh: complete = false; Hoàn thành xác minh: complete = true, bắt buộc tệp Báo cáo xác minh thiệt hại)
    // Hiển thị lỗi tại mọi ô vi phạm trong 01 lượt; trả về ô lỗi đứng trước nhất trên màn hình hoặc null
    function xmValidateAll(complete) {
        var t = el('xmThTable');
        var bc = xmBcValidate(!!complete);
        var kh = t ? TH.validateKhac(t) : null;
        var det = t ? xmDetValidate(t) : null;
        var pt = null;
        try {
            if (typeof ptValidate === 'function' && !ptValidate('xm')) {
                pt = el('ptTableWrap_xm') ? el('ptTableWrap_xm').querySelector('.is-invalid') : null;
                pt = pt || el('ptErr_xm') || el('ptTableWrap_xm');
            }
        } catch (e) { /* mockup */ }
        // [phds] Ô Yêu cầu phục hồi danh dự đang tích: Danh sách cán bộ thực hiện phục hồi danh dự bắt buộc Họ và tên cán bộ, Chức vụ
        var ph = phValidate('xm');
        return domFirst([bc, kh, det, pt, ph]);
    }
    function xmFocusErr(e) {
        if (!e) return;
        if (e.scrollIntoView) e.scrollIntoView({ block: 'center' });
        if (e.focus && /INPUT|SELECT|TEXTAREA|BUTTON/.test(e.tagName)) e.focus();
    }
    // Hoàn thành xác minh: kiểm tra như Lưu kết quả xác minh (TH1, TH2) và dòng Báo cáo xác minh thiệt hại; hợp lệ thì mở popup xác nhận [MSG-CFM-BTNN-GQBT-001]
    window.submitXacMinhUpdate = function () {
        // [thmin] Chưa tích mục thiệt hại nào: không mở popup xác nhận
        if (xmActive() && !xmCoTich(el('xmThTable'))) { thMinErr('xm'); return; }
        var bad = xmValidateAll(true);
        if (bad) { xmFocusErr(bad); showToast('Vui lòng nhập đầy đủ các trường bắt buộc.', 'error'); return; }
        showConfirmModal('Bạn có chắc chắn muốn hoàn thành xác minh không?', function () { window.saveXacMinhRound(true); },
            { title: 'Xác nhận hoàn thành xác minh', btnYesText: 'Xác nhận', btnNoText: 'Hủy bỏ', btnYesClass: 'btn-success' });
    };

    var origSCD = window.showCaseDetail;
    if (typeof origSCD === 'function') window.showCaseDetail = function (id) {
        try { var c0 = claimsList.find(function (c) { return c && c.id === id; }); if (c0) { TH.normClaim(c0); xmDocsNorm(c0); } } catch (e) { /* mockup */ }
        var r = origSCD.apply(this, arguments);
        try {
            var claim = claimNow(), blk = el('xacminhEditBlock');
            if (claim && claim.status === 'Xác minh thiệt hại' && blk && blk.style.display === 'block') { renderXm(claim); renderXmBc(claim); }
            var vr = el('vxmResult');
            if (claim && vr) xmReadSplit(claim, vr);
            if (claim && vr && !el('lthPhddRead_xm')) { var line = phddReadLine(claim, 'xm'); if (line) vr.insertAdjacentHTML('afterbegin', line); }
        } catch (e) { console.warn('lth xm', e); }
        return r;
    };

    // ======================= [xmbc] Xác minh thiệt hại: tài liệu tách 02 khối + Thỏa thuận kéo dài thời gian xác minh =======================
    // - Báo cáo xác minh thiệt hại (reportFiles / claim.xmReportFiles): tài liệu DUY NHẤT của bước Xác minh trả cho người yêu cầu bồi thường
    //   (shareNyc = true; hồ sơ nguồn Dịch vụ công: dvcSync = true để đồng bộ trả về); bắt buộc khi Hoàn thành xác minh.
    // - Tài liệu đính kèm khác trong quá trình xác minh (files / claim.xmFiles): nội bộ (scope 'internal'), không trả người yêu cầu, không chuyển đơn vị khác.
    // - Dữ liệu cũ: tài liệu có tên chứa "Báo cáo ... xác minh" -> Báo cáo xác minh; còn lại -> tài liệu đính kèm khác.
    // - Thỏa thuận kéo dài (xmExtend = { on, from, to }): Từ ngày bắt buộc khi tích (cho phép ngày quá khứ); Đến ngày không bắt buộc, nếu nhập phải >= Từ ngày.
    //   Dữ liệu cũ (text xmTimeExtension): có nội dung -> tích, lấy ngày dd/mm/yyyy đầu tiên / thứ hai làm Từ ngày / Đến ngày; trống hoặc "Không..." -> không tích.
    var xmReportDraft = [];
    var XM_EXT_LABEL = 'Thỏa thuận việc kéo dài thời gian xác minh';
    function noAcc(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[_\-.]+/g, ' '); }
    function isReport(f) { var t = noAcc(((f && f.title) || '') + ' ' + ((f && (f.name || f.file)) || '')); return /bao cao/.test(t) && /xac minh/.test(t); }
    function isDvc(c) { return /dich vu cong/.test(noAcc(((c && c.nguonHoSo) || '') + ' ' + ((c && c.hinhThucTiepNhan) || ''))); }
    function tagReport(list, c) { var d = isDvc(c); return (list || []).filter(function (f) { return f && (f.name || f.file); }).map(function (f) { return Object.assign({}, f, { shareNyc: true, dvcSync: d }); }); }
    function tagInternal(list) { return (list || []).map(function (f) { return f && typeof f === 'object' ? Object.assign({}, f, { scope: 'internal' }) : f; }); }
    function extText(x) { return x && x.on ? 'Từ ngày ' + (x.from || '...') + (x.to ? ' đến ngày ' + x.to : '') : ''; }
    function extFromText(t) {
        t = String(t || '').trim();
        if (!t || /^không/i.test(t)) return { on: false, from: '', to: '' };
        var m = t.match(/\d{2}\/\d{2}\/\d{4}/g) || [];
        return { on: true, from: m[0] || '', to: m[1] || '', legacyText: m.length ? '' : t };
    }
    function xmDocsNorm(c) {
        if (!c) return;
        (Array.isArray(c.xmHistory) ? c.xmHistory : []).forEach(function (r) {
            if (!r) return;
            if (!r.reportFiles) { var fs = r.files || []; r.reportFiles = tagReport(fs.filter(isReport), c); r.files = tagInternal(fs.filter(function (f) { return !isReport(f); })); }
            if (!r.xmExtend) r.xmExtend = extFromText(r.timeExtension);
        });
        if (!c.xmReportFiles) { var all = c.xmFiles || []; c.xmReportFiles = tagReport(all.filter(isReport), c); c.xmFiles = tagInternal(all.filter(function (f) { return !isReport(f); })); }
        if (!c.xmExtend) c.xmExtend = extFromText(c.xmTimeExtension);
    }
    function extShow(x, fallback) { return x && x.on ? (x.from ? extText(x) : (x.legacyText || fallback || '')) : ''; }
    // Form: khối Báo cáo xác minh thiệt hại + đổi tên khối tài liệu cũ + checkbox Thỏa thuận kéo dài
    function renderXmBc(claim) {
        var list = el('editXmFilesList');
        var g = list ? list.closest('.form-group') : null;
        if (g) {
            var lb = g.querySelector('.form-label');
            if (lb) lb.innerHTML = 'Tài liệu đính kèm';
            var old = el('xmReportGroup');
            if (old) old.remove();
            // [dvc3] Báo cáo xác minh thiệt hại là dòng bắt buộc cố định trong bảng Tài liệu đính kèm (giống Tiếp nhận hồ sơ)
            var rep0 = pdfNorm((claim.xmReportFiles || [])[0]);
            xmReportDraft = rep0 ? [rep0] : [];
            if (typeof window.renderXmFiles === 'function') window.renderXmFiles();
        }
        var te = el('editXacMinhTimeExtension');
        if (!te) return;
        var tg = te.closest('.form-group');
        var oldB = el('xmExtBlock');
        if (oldB) oldB.remove();
        te.style.display = 'none';
        var tl = tg ? tg.querySelector('.form-label') : null;
        if (tl) tl.style.display = 'none';
        var x = claim.xmExtend || extFromText(claim.xmTimeExtension);
        te.insertAdjacentHTML('afterend', '<div id="xmExtBlock" class="lth-opt">'
            + '<label class="lth-chk"><input type="checkbox" id="xmExtOn"' + (x.on ? ' checked' : '') + ' onchange="lthXmExtTick(this.checked)"> <span>' + XM_EXT_LABEL + '</span></label>'
            + '<div id="xmExtBox" class="lth-opt-sub"' + (x.on ? '' : ' style="display:none;"') + '>'
            + '<div class="grid-2" style="gap:12px;">'
            + '<div class="form-group" style="margin-bottom:0;"><span class="form-label">Từ ngày <span class="required">*</span></span><div class="date-input-wrapper"><input type="text" class="form-control" id="xmExtFrom" value="' + esc(x.from || '') + '" placeholder="dd/mm/yyyy" oninput="ptClearErr(this)" onchange="ptClearErr(this)"><i class="fa-regular fa-calendar-days"></i></div>' + TT_ERR + '</div>'
            + '<div class="form-group" style="margin-bottom:0;"><span class="form-label">Đến ngày</span><div class="date-input-wrapper"><input type="text" class="form-control" id="xmExtTo" value="' + esc(x.to || '') + '" placeholder="dd/mm/yyyy" oninput="ptClearErr(this)" onchange="ptClearErr(this)"><i class="fa-regular fa-calendar-days"></i></div>' + TT_ERR + '</div>'
            + '</div></div></div>');
        if (typeof flatpickr !== 'undefined') flatpickr('#xmExtFrom, #xmExtTo', { dateFormat: 'd/m/Y', allowInput: true });
    }
    window.lthXmExtTick = function (on) {
        var b = el('xmExtBox');
        if (b) b.style.display = on ? '' : 'none';
        ['xmExtFrom', 'xmExtTo'].forEach(function (id) { var e = el(id); if (!e) return; if (!on) { e.value = ''; if (e._flatpickr) e._flatpickr.clear(); } if (typeof fieldErr === 'function') fieldErr(e, false); });
        if (on) { var f = el('xmExtFrom'); if (f) f.focus(); }
    };
    function xmExtValues() {
        var on = !!(el('xmExtOn') && el('xmExtOn').checked);
        return { on: on, from: on ? el('xmExtFrom').value.trim() : '', to: on ? el('xmExtTo').value.trim() : '' };
    }
    // Kiểm tra (hiển thị lỗi) - trả về ô lỗi đầu tiên hoặc null
    function xmBcValidate(complete) {
        var first = null, set = function (e, msg) { ttErr(e, msg); if (msg && !first) first = e; };
        var on = el('xmExtOn');
        if (on && on.checked) {
            var f = el('xmExtFrom'), t = el('xmExtTo'), df = ttParse(f.value), dt = ttParse(t.value);
            set(f, !f.value.trim() ? 'Đây là trường bắt buộc' : (!df ? 'Ngày không đúng định dạng dd/mm/yyyy' : ''));
            set(t, !t.value.trim() ? '' : (!dt ? 'Ngày không đúng định dạng dd/mm/yyyy' : (df && dt < df ? 'Đến ngày phải lớn hơn hoặc bằng Từ ngày' : '')));
        }
        // Dòng bắt buộc Báo cáo xác minh thiệt hại: bắt buộc có tệp khi Hoàn thành xác minh; lỗi tại dòng
        if (el('ctvvDocs_xm') && typeof ctvvDocsValidate === 'function' && !ctvvDocsValidate('xm', false, !!complete) && !first) first = el('ctvv_xm_Btn_0') || el('ctvvDocs_xm');
        return first;
    }
    function xmBcCheck(complete) { return xmBcValidate(complete); }
    // [dvc3] Bảng Tài liệu đính kèm (nhập): dòng 1 cố định Báo cáo xác minh thiệt hại (.pdf), các dòng khác thêm tự do
    window.renderXmFiles = function () {
        var host = el('editXmFilesList'); if (!host || typeof ctvvDocsMount !== 'function') return;
        var lbl = host.parentNode ? host.parentNode.querySelector('label.btn') : null;
        if (lbl) lbl.style.display = 'none';
        host.style.display = 'block';
        var r0 = (xmReportDraft || [])[0] || null;
        ctvvDocsMount('xm', 'editXmFilesList', ctvvFromLegacy(typeof xmSelectedFiles !== 'undefined' ? xmSelectedFiles : []), {
            required: false, title: '',
            fixed: { name: XM_BC_NAME, exts: ['.pdf'], file: r0 ? r0.name : '', size: r0 ? r0.size : '', fileId: r0 ? r0.fileId : '' },
            onSync: function (rows) {
                var f = rows[0] && rows[0].fixedRow ? rows[0] : null;
                xmReportDraft = f && f.file ? [{ name: f.file, size: f.size, fileId: f.fileId, url: '#', title: XM_BC_NAME }] : [];
                xmSelectedFiles = ctvvToLegacy(rows.filter(function (r) { return !r.fixedRow; }));
            }
        });
    };
    var XM_BC_NAME = 'Báo cáo xác minh thiệt hại';
    // Màn xem: bảng Tài liệu đính kèm, dòng 1 là Báo cáo xác minh thiệt hại
    function xmDocsBlocks(rep, oth, pfx) {
        var r0 = rep && rep[0] ? Object.assign({}, rep[0], { title: XM_BC_NAME }) : { title: XM_BC_NAME, name: '' };
        return vxmTitle('fa-paperclip', 'Tài liệu đính kèm') + vxmDocsTableHtml([r0].concat(oth || []), pfx + '_docs');
    }
    var EXT_FIELD_RE = /<div class="vxm-text-field"[^>]*><div[^>]*>Thỏa thuận việc kéo dài thời gian xác minh<\/div><div[^>]*>[\s\S]*?<\/div><\/div>/;
    var origRB = window.vxmRoundBodyHtml;
    if (typeof origRB === 'function') window.vxmRoundBodyHtml = function (claim, round, pfx) {
        var r = round || {};
        var x = r.xmExtend || extFromText(r.timeExtension);
        var rep = r.reportFiles || (r.files || []).filter(isReport);
        var oth = r.reportFiles ? (r.files || []) : (r.files || []).filter(function (f) { return !isReport(f); });
        var html = String(origRB.call(this, claim, Object.assign({}, r, { files: [], timeExtension: extShow(x, r.timeExtension) }), pfx));
        if (!x.on) html = html.replace(EXT_FIELD_RE, '');
        return html + xmDocsBlocks(rep, oth, pfx);
    };
    // Kết quả xác minh (chỉ xem): thay khối Tài liệu đính kèm bằng 02 khối; Thỏa thuận kéo dài theo checkbox
    function xmReadSplit(claim, vr) {
        if (vr.getAttribute('data-xmbc') === '1') return;
        vr.setAttribute('data-xmbc', '1');
        Array.prototype.slice.call(vr.children).forEach(function (ch) {
            if (ch.classList && ch.classList.contains('vxm-section-title') && /^\s*Tài liệu đính kèm\s*$/.test(ch.textContent)) {
                var nx = ch.nextElementSibling;
                ch.remove();
                if (nx && !(nx.classList.contains('vxm-section-title') || nx.classList.contains('vxm-text-field'))) nx.remove();
            }
        });
        var x = claim.xmExtend || extFromText(claim.xmTimeExtension);
        var fields = Array.prototype.slice.call(vr.querySelectorAll(':scope > .vxm-text-field'));
        fields.forEach(function (fd) {
            var lab = fd.firstElementChild;
            if (lab && lab.textContent.trim() === XM_EXT_LABEL) {
                if (!x.on) fd.remove(); else if (lab.nextElementSibling) lab.nextElementSibling.textContent = extShow(x, claim.xmTimeExtension) || '--';
            }
        });
        var fin = typeof vxmFinalRound === 'function' ? vxmFinalRound(claim) : null;
        var rep = fin && fin.reportFiles ? fin.reportFiles : (claim.xmReportFiles || []);
        var oth = fin && fin.reportFiles ? (fin.files || []) : (claim.xmFiles || []);
        var last = Array.prototype.slice.call(vr.querySelectorAll(':scope > .vxm-text-field')).pop();
        var html = '<div id="xmDocsSplitRead">' + xmDocsBlocks(rep, oth, 'xmFinal') + '</div>';
        if (last) last.insertAdjacentHTML('afterend', html); else vr.insertAdjacentHTML('beforeend', html);
    }

    // ======================= [dvc1] Trường tệp riêng 01 file PDF =======================
    // Báo cáo xác minh thiệt hại (key 'xm_bc'), Biên bản kết quả thương lượng việc giải quyết bồi thường (key 'tl_bb'):
    // 01 tệp, chỉ .pdf ([MSG-ERR-FILE-001]), tối đa 50MB ([MSG-ERR-FILE-006]); không có nút thêm dòng; lỗi hiển thị tại trường (không toast).
    // Hồ sơ Nguồn hồ sơ = Dịch vụ công: tên tệp, dung lượng, mã băm của đúng tệp này được gửi về Dịch vụ công quốc gia.
    var PDF_MAX = 50 * 1024 * 1024;
    var PDF_REQ = 'Đây là trường bắt buộc';
    var PDF_TYPE = 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.';
    var PDF = {};
    var pdfCss = document.createElement('style');
    pdfCss.textContent = '.lth-pdf-file{display:flex;align-items:center;gap:10px;border:1px solid #e2e8f0;border-radius:8px;padding:8px 12px;background:#fff;max-width:640px;}'
        + '.lth-pdf-file .pdtb-file{flex:1 1 auto;min-width:0;}.lth-pdf-file .tlkt-acts{margin-left:auto;flex:none;}'
        + '.lth-pdf .lth-pdf-err{color:#dc2626;font-size:12px;margin-top:4px;}.lth-pdf .tlkt-btn.is-invalid{border-color:#dc2626 !important;box-shadow:0 0 0 1px #dc2626;}';
    document.head.appendChild(pdfCss);
    function pdfNorm(f) {
        if (!f) return null;
        var name = (typeof f === 'string' ? f : (f.name || f.file)) || '';
        return name ? { name: name, size: f.size || '', fileId: f.fileId || f.tlktId || '', url: f.url || '#', title: f.title || '' } : null;
    }
    function pdfMount(key, hostId, file, onChange) {
        PDF[key] = { hostId: hostId, file: pdfNorm(file), onChange: onChange || null };
        pdfRender(key);
    }
    function pdfCard(f, btns) {
        return '<div class="lth-pdf-file">' + (typeof pdtbFileHtml === 'function' ? pdtbFileHtml({ file: f.name, size: f.size }) : esc(f.name)) + '<span class="tlkt-acts">' + btns + '</span></div>';
    }
    function pdfRender(key) {
        var s = PDF[key], host = s ? el(s.hostId) : null;
        if (!host) return;
        if (typeof ctvvCss === 'function') ctvvCss();
        var f = s.file, k = '\'' + key + '\'';
        host.innerHTML = '<div class="ctvv-docs lth-pdf" id="lthPdf_' + key + '">'
            + '<input type="file" id="lthPdfInput_' + key + '" accept=".pdf" style="display:none;" onchange="lthPdfPick(' + k + ', this)">'
            + (f ? pdfCard(f, '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Xem file" aria-label="Xem file" onclick="lthPdfView(' + k + ')"><i class="fa-solid fa-eye"></i></button>'
                + '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib tlkt-ib-del" id="lthPdfDel_' + key + '" title="Xóa" aria-label="Xóa" onclick="lthPdfRemove(' + k + ')"><i class="fa-solid fa-trash"></i></button>')
                : '<button type="button" class="tlkt-btn tlkt-btn-pri" id="lthPdfBtn_' + key + '" onclick="document.getElementById(\'lthPdfInput_' + key + '\').click()"><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button>')
            + '<div class="error-message lth-pdf-err" id="lthPdfErr_' + key + '" style="display:none;"></div>'
            + '<div class="tlkt-hint"><i class="fa-solid fa-circle-info"></i> Chỉ chấp nhận 01 tệp .pdf (tối đa 50MB).</div></div>';
    }
    function pdfErr(key, msg) {
        var e = el('lthPdfErr_' + key), b = el('lthPdfBtn_' + key);
        if (e) { e.textContent = msg || ''; e.style.display = msg ? 'block' : 'none'; }
        if (b) b.classList.toggle('is-invalid', !!msg);
        return msg ? (b || el('lthPdf_' + key)) : null;
    }
    window.lthPdfPick = function (key, input) {
        var s = PDF[key], f = input && input.files && input.files[0];
        if (input) input.value = '';
        if (!s || !f) return;
        if (!/\.pdf$/i.test(f.name || '')) { pdfErr(key, PDF_TYPE); return; }
        if (f.size > PDF_MAX) { pdfErr(key, 'Dung lượng tệp tin ' + f.name + ' vượt quá 50MB. Vui lòng kiểm tra lại.'); return; }
        s.file = { name: f.name, size: f.size, fileId: typeof tlktKeep === 'function' ? tlktKeep(f) : '', url: '#', title: '' };
        pdfRender(key);
        if (s.onChange) s.onChange(pdfGet(key));
    };
    window.lthPdfRemove = function (key) {
        var s = PDF[key];
        if (!s) return;
        s.file = null;
        pdfRender(key);
        if (s.onChange) s.onChange(null);
    };
    window.lthPdfView = function (key) {
        var f = PDF[key] && PDF[key].file;
        if (f && typeof ctvvOpenDoc === 'function') ctvvOpenDoc({ file: f.name, fileId: f.fileId });
    };
    function pdfGet(key) { var f = PDF[key] && PDF[key].file; return f ? Object.assign({}, f) : null; }
    // Kiểm tra khi lưu: bắt buộc mà chưa có tệp -> lỗi tại trường; trả về ô lỗi hoặc null
    function pdfValidate(key, required) {
        if (!PDF[key] || !el('lthPdf_' + key)) return null;
        return pdfErr(key, required && !PDF[key].file ? PDF_REQ : '');
    }
    // Chế độ xem: 01 tệp (Xem file / Tải file)
    function pdfViewHtml(f, id, emptyText) {
        f = pdfNorm(f);
        if (!f) return '<div' + (id ? ' id="' + id + '"' : '') + ' style="font-size:12.5px; color:#94a3b8; font-style:italic;">' + esc(emptyText || 'Chưa có tệp') + '</div>';
        var vid = 'lp' + (++pdfViewSeq);
        if (typeof CTVV_VIEW !== 'undefined') CTVV_VIEW[vid] = [{ title: '', file: f.name, size: f.size, fileId: f.fileId }];
        var a = ' data-ctvv-vid="' + vid + '" data-ctvv-i="0"';
        return '<div class="ctvv-docs lth-pdf-view"' + (id ? ' id="' + id + '"' : '') + '>' + pdfCard(f,
            '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Xem file" aria-label="Xem file" data-ctvv-act="view"' + a + '><i class="fa-solid fa-eye"></i></button>'
            + '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Tải file" aria-label="Tải file" data-ctvv-act="dl"' + a + '><i class="fa-solid fa-download"></i></button>') + '</div>';
    }
    var pdfViewSeq = 0;
    window.LTH_PDF = { mount: pdfMount, get: pdfGet, validate: pdfValidate, viewHtml: pdfViewHtml };

    // ======================= [dvc1] Biên bản kết quả thương lượng việc giải quyết bồi thường (trường tệp riêng, Đồng ý thương lượng) =======================
    // negotiation.bienBan = { name, size, fileId, url }; negotiation.docs = Tài liệu đính kèm khác (không bắt buộc).
    // Dữ liệu cũ: dòng "Biên bản thương lượng" trong negotiation.docs chuyển sang negotiation.bienBan.
    var TL_BB_LABEL = 'Biên bản kết quả thương lượng việc giải quyết bồi thường';
    window.LTH_TL_BB_NAME = TL_BB_LABEL;
    var tlBbDraft = null; // tệp của dòng bắt buộc Biên bản (form Đồng ý thương lượng)
    function bbIs(d) { var t = noAcc(((d && d.name) || '') + ' ' + ((d && d.file) || '')); return /bien ban/.test(t) && /thuong luong/.test(t) && !/giay moi|vang mat|tu choi/.test(t); }
    function bbNorm(claim) {
        var neg = claim && claim.negotiation;
        if (!neg || neg.bienBan) return;
        var p = typeof tlParticipationOf === 'function' ? tlParticipationOf(neg) : neg.participation;
        if (p !== 'DONG_Y' || !Array.isArray(neg.docs)) return;
        var i = neg.docs.findIndex(bbIs);
        if (i < 0) return;
        var d = neg.docs.splice(i, 1)[0];
        neg.bienBan = pdfNorm({ name: d.file || d.name, size: d.size, fileId: d.fileId, url: d.url });
    }
    function renderTlBb(claim) {
        var old = el('tlBbGroup');
        if (old) old.remove();
        var wrap = el('tlDocsWrap'), g = wrap ? wrap.closest('.form-group') : null;
        if (!g) return;
        var lb = g.querySelector('.form-label');
        if (lb) lb.textContent = 'Tài liệu đính kèm';
        var de = el('tlDocsErr');
        if (de) de.style.display = 'none';
    }
    // [dvc3] Bảng Tài liệu đính kèm (Đồng ý thương lượng): dòng 1 cố định Biên bản kết quả thương lượng việc giải quyết bồi thường (.pdf)
    var origTRD = window.tlRenderDocs;
    if (typeof origTRD === 'function') window.tlRenderDocs = function (k) {
        k = k || 'docs';
        if (k !== 'docs' || typeof ctvvDocsMount !== 'function' || typeof TL_DOC_KINDS === 'undefined') return origTRD.apply(this, arguments);
        var K = TL_DOC_KINDS.docs, wrap = el(K.wrap); if (!wrap) return;
        var addBtn = el('tlAddDocBtn'); if (addBtn) addBtn.style.display = 'none';
        var b = tlBbDraft;
        ctvvDocsMount('tl_docs', K.wrap, (tlState.docs || []).filter(function (d) { return !bbIs(d); }).map(function (d) { return { title: d.name || '', file: d.file || '', size: d.size || '', fileId: d.fileId || '' }; }), {
            required: false, title: '', idp: K.p, minRow: true,
            fixed: { name: TL_BB_LABEL, exts: ['.pdf'], file: b ? b.name : '', size: b ? b.size : '', fileId: b ? b.fileId : '' },
            onSync: function (rows) {
                var r0 = rows[0] && rows[0].fixedRow ? rows[0] : null;
                tlBbDraft = r0 && r0.file ? { name: r0.file, size: r0.size, fileId: r0.fileId, url: '#', title: TL_BB_LABEL } : null;
                tlState.docs = rows.filter(function (r) { return !r.fixedRow; }).map(function (r) { return { name: r.title, file: r.file, size: r.size, fileId: r.fileId }; });
            }
        });
    };
    // Đồng bộ tên tài liệu của bảng Đồng ý thương lượng qua bảng dùng chung (dòng Biên bản cố định không thuộc tlState.docs)
    var origTSD = window.tlSyncDocs;
    if (typeof origTSD === 'function') window.tlSyncDocs = function (k) {
        if ((k || 'docs') === 'docs' && el('ctvvDocs_tl_docs') && typeof ctvvDocsSync === 'function') { ctvvDocsSync('tl_docs'); return; }
        // Bảng minh chứng (03 tình trạng không thương lượng) có dòng Văn bản yêu cầu phục hồi danh dự không có ô tên: đồng bộ qua bảng dùng chung
        if (k === 'ev' && el('ctvvDocs_tl_ev') && typeof ctvvDocsSync === 'function') { ctvvDocsSync('tl_ev'); return; }
        return origTSD.apply(this, arguments);
    };
    // Xem chi tiết: dòng Biên bản đứng đầu bảng Tài liệu đính kèm
    window.lthTlDocsRead = function (neg) {
        var b = neg && neg.bienBan;
        return [{ title: TL_BB_LABEL, file: b ? (b.name || '') : '', name: b ? (b.name || '') : '', size: b ? b.size : '', fileId: b ? b.fileId : '' }];
    };
    var tlBbBad = false;

    // ======================= Xem chi tiết: bảng 02 cấp (không hiển thị nhãn Theo yêu cầu / Bổ sung) =======================
    window.vxmItemsTableHtml = function (items, pfx) {
        var cl = claimNow(), off = {};
        ((cl && cl.thietHaiList) || []).forEach(function (it) { if (it.xmOff) off[code(it.type)] = 1; });
        var list = (items || []).map(function (it) { return Object.assign({}, it, { code: TH.codeOfAny(it) }); }).filter(function (it) { return !off[it.code]; });
        var diffHtml = function (d) { return '<span style="color:' + (d < 0 ? '#ef4444' : (d > 0 ? '#10b981' : '#64748b')) + ';">' + (d === 0 ? '0 đ' : (d > 0 ? '+' : '-') + fmt(Math.abs(d)) + ' đ') + '</span>'; };
        var rq = function (d) { return Number(d.reqVal) || 0; }, xv = function (d) { return Number(d.xmVal) || 0; };
        return TH.tableHtml({
            tid: pfx + '_items', list: list,
            head: ['<th style="text-align:right; width:130px;">Mức đề xuất (đ)</th>', '<th style="text-align:right; width:130px;">Mức xác minh (đ)</th>', '<th style="text-align:right; width:110px;">Chênh lệch</th>', '<th>Nội dung diễn giải</th>', '<th style="width:100px; text-align:center;">Chi tiết</th>'],
            cols: [
                { k: 'req', sum: true, align: 'right', v: function (c, d) { return rq(d); }, td: function (c, d) { return d.bs ? '-' : fmt(rq(d)) + ' đ'; } },
                { k: 'xm', sum: true, align: 'right', v: function (c, d) { return xv(d); }, style: 'font-weight:600; color:var(--primary-color);', td: function (c, d) { return fmt(xv(d)) + ' đ'; } },
                { k: 'diff', sum: true, align: 'right', v: function (c, d) { return xv(d) - rq(d); }, td: function (c, d) { return diffHtml(xv(d) - rq(d)); } },
                { k: 'note', td: function (c, d) { return esc(d.xmNote || '--'); } },
                { k: 'det', style: 'text-align:center;', td: function (c) { var did = pfx + '_detail_' + c; return '<button type="button" class="btn btn-secondary btn-sm" onclick="vxmToggle(\'' + did + '\')" style="padding:4px 8px; font-size:12px; gap:4px; display:inline-flex; align-items:center; white-space:nowrap;"><i class="fa-solid fa-chevron-down" id="' + did + '_icon"></i> Chi tiết</button>'; } }
            ],
            after: function (c, d) { return '<tr id="' + pfx + '_detail_' + c + '" class="vxm-detail-row" style="display:none;"><td colspan="6" style="background:#f8fafc; padding:10px 12px;">' + (typeof vxmDetailGridHtml === 'function' ? vxmDetailGridHtml(d) : '') + '</td></tr>'; },
            total: { label: 'TỔNG CỘNG:' }
        }).replace('class="custom-table bth-table"', 'class="custom-table bth-table vxm-items-table"');
    };
    function tlTreeRead(neg, bs) {
        var list = ((neg && neg.items) || []).map(function (it) { return Object.assign({}, it, { code: TH.codeOfAny(it), name: it.label }); });
        return TH.tableHtml({
            tid: 'tlItemsRead', list: list,
            head: ['<th style="text-align:right; width:120px;">Mức đề xuất</th>', '<th style="text-align:right; width:120px;">Mức xác minh</th>', '<th style="text-align:right; width:150px;">Mức tiền bồi thường</th>', '<th style="width:160px;">Trạng thái thương lượng</th>', '<th>Lý do diễn giải</th>'],
            cols: [
                { k: 'p', sum: true, align: 'right', v: function (c, d) { return d.proposed; }, td: function (c, d) { return d.bs ? '-' : fmt(d.proposed) + ' đ'; } },
                { k: 'v', sum: true, align: 'right', v: function (c, d) { return d.verified; }, style: 'color:var(--primary-color); font-weight:600;', td: function (c, d) { return d.bsStep === 'tl' ? '-' : fmt(d.verified) + ' đ'; } },
                { k: 'a', sum: true, align: 'right', v: function (c, d) { return d.status === 'Thành công' ? d.agreed : 0; }, style: 'font-weight:600;', td: function (c, d) { return d.status === 'Thành công' ? fmt(d.agreed) + ' đ' : '-'; } },
                { k: 's', td: function (c, d) { return esc(d.status || '--'); } },
                { k: 'r', td: function (c, d) { return esc(d.reason || '--'); } }
            ],
            total: { label: 'TỔNG CỘNG:' }
        });
    }
    var origTRH = window.tlReadHtml;
    if (typeof origTRH === 'function') window.tlReadHtml = function (claim) {
        if (claim) { TH.normClaim(claim); bbNorm(claim); }
        var html = String(origTRH.apply(this, arguments));
        var bs = bsMap(claim);
        html = html.replace(/<table class="custom-table" id="tlItemsRead"[\s\S]*?<\/table>/, function () { return tlTreeRead(claim && claim.negotiation, bs) + tlAgreeReadHtml(claim && claim.negotiation); });
        var line = phddReadLine(claim, 'tl');
        if (line) html = html.replace(/(<div id="tlReadResult"[^>]*>)/, '$1' + line);
        return html;
    };

    // ======================= Thương lượng: Kết quả thương lượng theo từng thiệt hại (02 cấp) =======================
    var origTLR = window.tlRenderEditBlock;
    if (typeof origTLR === 'function') window.tlRenderEditBlock = function (claim) {
        if (claim) { TH.normClaim(claim); bbNorm(claim); }
        var ng = (claim && claim.negotiation) || {};
        tlBbDraft = ng.bienBan && (typeof tlParticipationOf === 'function' ? tlParticipationOf(ng) : ng.participation) === 'DONG_Y' ? pdfNorm(ng.bienBan) : null;
        var r = origTLR.apply(this, arguments);
        try { renderTl(claim); } catch (e) { console.warn('lth tl', e); }
        return r;
    };
    function renderTl(claim) {
        var table = el('tlItemsTable');
        if (!table || typeof tlState === 'undefined') return;
        var items = tlState.items || [];
        var bs = bsMap(claim);
        // Giá trị form gốc đã điền (kết quả đã lưu / mặc định theo Mức xác minh)
        var vals = items.map(function (it, i) { return { agreed: (el('tlAgreed_' + i) || {}).value || '', status: (el('tlStatus_' + i) || {}).value || '', reason: (el('tlReason_' + i) || {}).value || '' }; });
        var inh = {};
        items.forEach(function (it, i) { var c = TH.codeOfAny(it); if (!c) return; it.key = c; if (TH.isKhac(c)) { it.label = it.label || TH.name(c); TH.setName(c, it.label); } else it.label = TH.name(c); if (bs[c]) it.bs = true; inh[c] = { i: i, it: it }; });
        var neg = claim.negotiation || {};
        var draft = (neg.participation === 'DONG_Y' || !neg.participation) ? (neg.items || []) : [];
        var drafted = function (c) { return draft.find(function (x) { return code(x.key) === c && x.bs && x.bsStep === 'tl'; }) || null; };
        // Mục kế thừa đã bỏ tích ở kết quả đã lưu (neg.offKeys); dòng thiệt hại khác kế thừa / bổ sung ở kết quả đã lưu
        var offK = {};
        ((neg.participation === 'DONG_Y' || !neg.participation) ? (neg.offKeys || []) : []).forEach(function (k) { offK[code(k)] = 1; });
        var khacCodes = Object.keys(inh).filter(TH.isKhac).concat(draft.filter(function (x) { return TH.isKhac(code(x.key)) && x.bs && x.bsStep === 'tl' && !inh[code(x.key)]; }).map(function (x) { TH.setName(code(x.key), x.label); return code(x.key); }));
        var list = CODES.concat(khacCodes).map(function (c) { return inh[c] ? { code: c, inh: inh[c] } : (drafted(c) ? { code: c, d: drafted(c) } : null); }).filter(Boolean);
        var err = '<div class="error-message" style="color:#dc2626; font-size:11px; display:none;">Đây là trường bắt buộc</div>';
        var key = function (c, x) { return x && x.inh ? String(x.inh.i) : 'C' + c; };
        var arg = function (c, x) { return x && x.inh ? x.inh.i : '\'C' + c + '\''; };
        // [tlst] Trạng thái thương lượng theo kết quả đã lưu; chưa có: trống (buộc chọn). Mức tiền bồi thường chỉ nhập khi Thành công
        var negOf = function (c) { return draft.find(function (y) { return code(y.key) === c; }) || null; };
        var val = function (c, x) {
            var d = x && x.inh ? negOf(c) : (x && x.d);
            var st = d ? (d.status || '') : '';
            var def = x && x.inh ? vals[x.inh.i].agreed : '';
            var ag = d && d.agreed !== '' && d.agreed !== undefined ? cur(d.agreed) : def;
            return { agreed: st === 'Thành công' ? ag : '', def: ag, status: st, reason: d ? (d.reason || '') : (x && x.inh ? vals[x.inh.i].reason : '') };
        };
        var wrap = function (x, h) { return '<div class="lth-in">' + h + '</div>'; }; // dòng bỏ tích: ẩn ô nhập
        var thead = table.querySelector('thead');
        if (thead) thead.innerHTML = '<tr style="background-color: var(--table-header-bg);"><th style="min-width:320px;">Thiệt hại yêu cầu bồi thường</th><th style="text-align:right; width:120px;">Mức đề xuất</th><th style="text-align:right; width:120px;">Mức xác minh</th><th style="width:150px;">Mức tiền bồi thường <span class="required">*</span></th><th style="width:160px;">Trạng thái thương lượng <span class="required">*</span></th><th style="min-width:190px;">Lý do diễn giải</th></tr>';
        table.classList.add('bth-table');
        table.setAttribute('data-hook', 'lthTlTick');
        table.setAttribute('data-all', '1');
        table.querySelector('tbody').innerHTML = TH.rowsHtml({
            tid: 'tlItemsTable', all: true, list: list,
            isOn: function (c, x) { return !!x && !(x.inh && offK[c]); },
            check: { id: function (c) { return inh[c] ? 'lthTlInh_' + c : 'lthTlChk_' + c; } },
            khac: { nameId: function (c) { return 'tlName_' + c; } },
            cols: [
                { k: 'p', sum: true, align: 'right', v: function (c, x) { return x && x.inh && !x.inh.it.bs ? x.inh.it.proposed : 0; }, td: function (c, x) { return x && x.inh && !x.inh.it.bs ? fmt(x.inh.it.proposed) + ' đ' : '-'; } },
                { k: 'v', sum: true, align: 'right', style: 'color:var(--primary-color); font-weight:600;', v: function (c, x) { return x && x.inh ? x.inh.it.verified : 0; }, td: function (c, x) { return x && x.inh ? fmt(x.inh.it.verified) + ' đ' : '-'; } },
                {
                    k: 'a', sum: true, align: 'right', td: function (c, x) {
                        return wrap(x, '<input type="text" class="form-control form-control-sm currency-input bth-num" id="tlAgreed_' + key(c, x) + '" style="text-align:right; min-width:120px;" value="' + esc(val(c, x).agreed) + '" data-def="' + esc(val(c, x).def) + '"' + (val(c, x).status === 'Thành công' ? ' placeholder="0"' : ' placeholder="-" disabled') + ' oninput="handleCurrencyInput(this); ptClearErr(this); BTNN_TH.recalcFrom(this)">' + err);
                    }
                },
                {
                    k: 's', td: function (c, x) {
                        var st = val(c, x).status;
                        return wrap(x, '<select class="form-control form-control-sm" id="tlStatus_' + key(c, x) + '" style="min-width:140px;" onchange="ptClearErr(this); tlReasonRequired(' + arg(c, x) + '); lthTlStatus(this)">'
                            + '<option value="">-- Chọn --</option><option value="Thành công" ' + (st === 'Thành công' ? 'selected' : '') + '>Thành công</option><option value="Không thành công" ' + (st === 'Không thành công' ? 'selected' : '') + '>Không thành công</option><option value="Không tiếp tục thương lượng" ' + (st === 'Không tiếp tục thương lượng' ? 'selected' : '') + '>Không tiếp tục thương lượng</option></select>' + err);
                    }
                },
                { k: 'r', td: function (c, x) { return wrap(x, '<textarea class="form-control form-control-sm" id="tlReason_' + key(c, x) + '" rows="2" style="min-width:180px;" placeholder="Nhập lý do diễn giải..." oninput="ptClearErr(this)">' + esc(val(c, x).reason) + '</textarea>' + err); } }
            ],
            total: { label: 'TỔNG CỘNG:' }
        });
        table.querySelector('tbody').setAttribute('data-lth', '1');
        TH.refresh(table);
        if (!document.querySelector('.bth-toolbar[data-for="tlItemsTable"]')) table.insertAdjacentHTML('beforebegin', TH.toolbar('tlItemsTable'));
        var box = el('lthPhddBox_tl');
        if (box) box.remove();
        var host = table.closest('.table-container') || table;
        host.insertAdjacentHTML('afterend', phddBoxHtml(claim, 'tl'));
        var chk = document.querySelector('input[name="tlDecision"]:checked');
        placeTlPhdd(chk ? chk.value : 'DONG_Y');
        renderTlAgree(claim);
        renderTlBb(claim);
    }
    // ======================= [tltt] Thông tin thỏa thuận khác (Đồng ý thương lượng), đặt sau các phần về tiền =======================
    // negotiation.extend = { on, from, to }: Thỏa thuận kéo dài thương lượng; negotiation.earlyEffect = { on, text }: Thỏa thuận hiệu lực sớm hơn của QĐ GQBT
    var TT_ERR = '<div class="error-message" style="color:#dc2626; font-size:11px; display:none;">Đây là trường bắt buộc</div>';
    function renderTlAgree(claim) {
        var old = el('lthTlAgree');
        if (old) old.remove();
        var anchor = el('tlfxOtherRights');
        var host = anchor ? anchor.closest('.form-group') : null;
        if (!host) return;
        var neg = claim.negotiation || {};
        var dong = neg.participation === 'DONG_Y' || !neg.participation;
        var ex = dong && neg.extend ? neg.extend : {}, ef = dong && neg.earlyEffect ? neg.earlyEffect : {};
        host.insertAdjacentHTML('beforebegin', '<div class="form-group" id="lthTlAgree">'
            + '<span class="form-label" style="color:#166534; font-weight:700;">Thông tin thỏa thuận khác</span>'
            + '<div class="lth-opt-list">'
            + '<div class="lth-opt"><label class="lth-chk"><input type="checkbox" id="tlExtOn"' + (ex.on ? ' checked' : '') + ' onchange="lthTlAgreeTick(\'ext\', this.checked)"> <span>Thỏa thuận kéo dài thương lượng</span></label>'
            + '<div id="tlExtBox" class="lth-opt-sub"' + (ex.on ? '' : ' style="display:none;"') + '><div class="grid-2" style="gap:12px;">'
            + '<div class="form-group" style="margin-bottom:0;"><span class="form-label">Từ ngày <span class="required">*</span></span><div class="date-input-wrapper"><input type="text" class="form-control" id="tlExtFrom" value="' + esc(ex.from || '') + '" placeholder="dd/mm/yyyy" oninput="ptClearErr(this)" onchange="ptClearErr(this)"><i class="fa-regular fa-calendar-days"></i></div>' + TT_ERR + '</div>'
            + '<div class="form-group" style="margin-bottom:0;"><span class="form-label">Đến ngày</span><div class="date-input-wrapper"><input type="text" class="form-control" id="tlExtTo" value="' + esc(ex.to || '') + '" placeholder="dd/mm/yyyy" oninput="ptClearErr(this)" onchange="ptClearErr(this)"><i class="fa-regular fa-calendar-days"></i></div>' + TT_ERR + '</div>'
            + '</div></div></div>'
            + '<div class="lth-opt"><label class="lth-chk"><input type="checkbox" id="tlEarlyOn"' + (ef.on ? ' checked' : '') + ' onchange="lthTlAgreeTick(\'early\', this.checked)"> <span>Thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường</span></label>'
            + '<div id="tlEarlyBox" class="lth-opt-sub"' + (ef.on ? '' : ' style="display:none;"') + '><div class="form-group">'
            + '<textarea class="form-control" id="tlEarlyText" rows="2" maxlength="1000" placeholder="Nhập nội dung thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường..." oninput="ptClearErr(this)">' + esc(ef.text || '') + '</textarea>' + TT_ERR + '</div></div></div>'
            + '</div></div>');
        if (typeof flatpickr !== 'undefined') flatpickr('#tlExtFrom, #tlExtTo', { dateFormat: 'd/m/Y', allowInput: true });
    }
    window.lthTlAgreeTick = function (k, on) {
        var box = el(k === 'ext' ? 'tlExtBox' : 'tlEarlyBox');
        if (box) box.style.display = on ? '' : 'none';
        (k === 'ext' ? ['tlExtFrom', 'tlExtTo'] : ['tlEarlyText']).forEach(function (id) {
            var e = el(id);
            if (!e) return;
            if (!on) { e.value = ''; if (e._flatpickr) e._flatpickr.clear(); }
            if (typeof fieldErr === 'function') fieldErr(e, false);
        });
        if (on) { var f = el(k === 'ext' ? 'tlExtFrom' : 'tlEarlyText'); if (f) f.focus(); }
    };
    function ttParse(s) { var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim()); if (!m) return null; var d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null; }
    function ttErr(e, msg) {
        if (!e) return;
        var host = e.closest('.form-group'), m = host ? host.querySelector('.error-message') : null;
        if (m) m.textContent = msg || 'Đây là trường bắt buộc';
        if (typeof fieldErr === 'function') fieldErr(e, !!msg);
    }
    // Kiểm tra khối thỏa thuận; trả về ô lỗi đầu tiên hoặc null
    function tlAgreeValidate() {
        var first = null, set = function (e, msg) { ttErr(e, msg); if (msg && !first) first = e; };
        var exOn = el('tlExtOn'), efOn = el('tlEarlyOn');
        if (exOn && exOn.checked) {
            var f = el('tlExtFrom'), t = el('tlExtTo'), df = ttParse(f.value), dt = ttParse(t.value);
            set(f, !f.value.trim() ? 'Đây là trường bắt buộc' : (!df ? 'Ngày không đúng định dạng dd/mm/yyyy' : ''));
            // [klcb] Đến ngày không bắt buộc; nếu nhập phải >= Từ ngày (giống Thỏa thuận kéo dài thời gian xác minh)
            set(t, !t.value.trim() ? '' : (!dt ? 'Ngày không đúng định dạng dd/mm/yyyy' : (df && dt < df ? 'Đến ngày phải lớn hơn hoặc bằng Từ ngày' : '')));
        }
        if (efOn && efOn.checked) { var x = el('tlEarlyText'); set(x, !x.value.trim() ? 'Đây là trường bắt buộc' : ''); }
        return first;
    }
    function tlAgreeValues() {
        var exOn = !!(el('tlExtOn') && el('tlExtOn').checked), efOn = !!(el('tlEarlyOn') && el('tlEarlyOn').checked);
        return {
            extend: { on: exOn, from: exOn ? el('tlExtFrom').value.trim() : '', to: exOn ? el('tlExtTo').value.trim() : '' },
            earlyEffect: { on: efOn, text: efOn ? el('tlEarlyText').value.trim() : '' }
        };
    }
    function tlAgreeText(neg) {
        var a = [];
        if (neg && neg.extend && neg.extend.on) a.push('Thỏa thuận kéo dài thương lượng ' + extText(neg.extend).replace(/^Từ/, 'từ'));
        if (neg && neg.earlyEffect && neg.earlyEffect.on) a.push('Thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường: ' + neg.earlyEffect.text);
        return a;
    }
    function tlAgreeReadHtml(neg) {
        if (!neg || neg.participation !== 'DONG_Y') return '';
        var h = '';
        if (neg.extend && neg.extend.on) h += vxmTextHtml('Thỏa thuận kéo dài thương lượng', extText(neg.extend));
        if (neg.earlyEffect && neg.earlyEffect.on) h += vxmTextHtml('Thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường', neg.earlyEffect.text);
        return h ? '<div id="tlAgreeRead">' + h + '</div>' : '';
    }
    var tlAgreeBlock = false;

    // Ô Yêu cầu phục hồi danh dự: dưới bảng thiệt hại (Đồng ý thương lượng) hoặc cuối khối không tổ chức thương lượng (TH 1-3)
    function placeTlPhdd(value) {
        var box = el('lthPhddBox_tl'), table = el('tlItemsTable');
        if (!box || !table) return;
        var noNeg = typeof TL_NO_NEGOTIATION_CODES !== 'undefined' && TL_NO_NEGOTIATION_CODES.indexOf(value) >= 0;
        var refuse = el('tlRefuseBlock');
        if (noNeg && refuse) refuse.appendChild(box);
        else { var host = table.closest('.table-container') || table; host.parentNode.insertBefore(box, host.nextSibling); }
    }
    var origTCD = window.tlChooseDecision;
    if (typeof origTCD === 'function') window.tlChooseDecision = function (value) {
        var r = origTCD.apply(this, arguments);
        try { placeTlPhdd(value); } catch (e) { /* mockup */ }
        return r;
    };
    // [tlst] Đổi Trạng thái thương lượng: Thành công -> mở ô Mức tiền bồi thường (điền lại giá trị đã có / Mức xác minh); khác -> khóa ô, hiển thị '-', không tính vào tổng
    window.lthTlStatus = function (sel) {
        var tr = sel.closest('tr'), inp = tr ? tr.querySelector('input.bth-num') : null;
        if (!inp) return;
        if (sel.value === 'Thành công') { inp.disabled = false; inp.placeholder = '0'; if (!inp.value) inp.value = inp.getAttribute('data-keep') || inp.getAttribute('data-def') || ''; }
        else { if (inp.value) inp.setAttribute('data-keep', inp.value); inp.value = ''; inp.disabled = true; inp.placeholder = '-'; if (typeof fieldErr === 'function') fieldErr(inp, false); }
        TH.recalcFrom(sel);
    };
    window.lthTlTick = function (c, on) {
        if (on) { var v = el('tlAgreed_C' + c); if (v) v.focus(); }
    };
    var tlAdded = [];
    var origTLS = window.tlSubmit;
    if (typeof origTLS === 'function') window.tlSubmit = function () {
        var claim = claimNow();
        var tb = document.querySelector('#tlItemsTable tbody[data-lth="1"]');
        if (!claim || !tb || typeof tlState === 'undefined') return origTLS.apply(this, arguments);
        var table = el('tlItemsTable');
        var chk = document.querySelector('input[name="tlDecision"]:checked');
        // Nhóm VII (Đồng ý thương lượng): bắt buộc Tên / nội dung thiệt hại của dòng đang chọn
        // [thmin] Đồng ý thương lượng, chưa tích mục thiệt hại nào: không lưu, không mở popup xác nhận Hoàn thành thương lượng
        if (chk && chk.value === 'DONG_Y' && !tlCoTich(table)) { thMinErr('tl'); return; }
        // [phds] Ô Yêu cầu phục hồi danh dự đang tích, Danh sách cán bộ thực hiện phục hồi danh dự thiếu Họ và tên cán bộ / Chức vụ: không lưu, không mở popup xác nhận.
        // Đồng ý thương lượng: vẫn để xử lý gốc hiển thị lỗi các trường khác trong cùng lượt (cờ __tlExtBad); tình trạng khác: dừng ngay tại ô lỗi
        var phBad = phValidate('tl');
        if (phBad && !(chk && chk.value === 'DONG_Y')) { xmFocusErr(phBad); return; }
        if (chk && chk.value === 'DONG_Y' && TH.validateKhac(table)) { showToast('Vui lòng nhập đầy đủ các trường bắt buộc của kết quả thương lượng.', 'error'); return; }
        // Mục kế thừa đang tích -> giữ; bỏ tích -> không lưu vào Kết quả thương lượng (ghi ngầm neg.offKeys); mục tích bổ sung -> thêm cuối danh sách
        var old = tlState.items, kept = [], pairs = [], offKeys = [];
        old.forEach(function (it, i) {
            var c = code(it.key), cb = el('lthTlInh_' + c);
            if (!cb || cb.checked) {
                if (TH.isKhac(c)) { it.label = TH.khacValue(table, c) || it.label; TH.setName(c, it.label); }
                pairs.push([String(i), String(kept.length)]); kept.push(it);
            } else { pairs.push([String(i), 'X' + i]); offKeys.push(c); }
        });
        var added = TH.codes(table).filter(function (c) { var e = el('lthTlChk_' + c); return e && e.checked; });
        added.forEach(function (c) {
            var lb = TH.isKhac(c) ? TH.khacValue(table, c) : TH.name(c);
            if (TH.isKhac(c)) TH.setName(c, lb);
            pairs.push(['C' + c, String(kept.length)]);
            kept.push({ key: c, code: c, group: TH.groupOf(c), label: lb, proposed: 0, verified: 0, note: '', bs: true, bsStep: 'tl' });
        });
        tlState.items = kept;
        rename(TL_PFX, pairs);
        var prevNeg = claim.negotiation, res;
        tlAdded = added; tlOff = offKeys;
        // [tltt] Khối Thông tin thỏa thuận khác: lỗi thì không lưu (xử lý gốc vẫn hiển thị lỗi các trường khác)
        tlAgreeBlock = !!(chk && chk.value === 'DONG_Y' && tlAgreeValidate());
        // [dvc1] Biên bản kết quả thương lượng việc giải quyết bồi thường: bắt buộc khi Đồng ý thương lượng và Hoàn thành thương lượng
        // (Lưu kết quả thương lượng từng lần không bắt buộc); lỗi hiển thị tại trường
        tlBbBad = !!(window.__tlComplete && chk && chk.value === 'DONG_Y' && el('ctvvDocs_tl_docs') && typeof ctvvDocsValidate === 'function' && !ctvvDocsValidate('tl_docs', false, true));
        // Báo cho tlSubmit gốc: có lỗi ở khối của lớp này thì không hỏi xác nhận Hoàn thành thương lượng, không lưu
        if (tlAgreeBlock || tlBbBad || phBad) window.__tlExtBad = true;
        try {
            res = origTLS.apply(this, arguments);
        } finally {
            // Giữ lỗi tại dòng Biên bản sau các bước kiểm tra khác của form
            if (tlBbBad && typeof ctvvDocsValidate === 'function') ctvvDocsValidate('tl_docs', false, true);
            tlAdded = []; tlOff = []; tlAgreeBlock = false; tlBbBad = false;
            if (!(claim.negotiation && claim.negotiation !== prevNeg)) {
                tlState.items = old;
                rename(TL_PFX, pairs.map(function (p) { return [p[1], p[0]]; }));
                openInvalidGroups(table);
            }
        }
        return res;
    };
    var tlOff = [];
    // Hiển thị lại sau khi lưu: Lưu kết quả thương lượng (hồ sơ còn Thương lượng) giữ form cập nhật; Hoàn thành thương lượng về chế độ xem
    function tlReShow(claim) {
        if (typeof window.tlAfterSaveShow === 'function') window.tlAfterSaveShow(claim);
        else showCaseDetail(claim.id, false);
    }
    // Lưu kết quả thương lượng: gắn cờ Bổ sung cho từng thiệt hại ('xm' kế thừa từ Xác minh, 'tl' bổ sung tại Thương lượng); áp dụng ô Yêu cầu phục hồi danh dự
    var origTlSave = window.tlSave;
    if (typeof origTlSave === 'function') window.tlSave = function (claim, neg) {
        if (tlAgreeBlock && neg && neg.participation === 'DONG_Y') {
            showToast('Vui lòng nhập đầy đủ, đúng các trường của Thông tin thỏa thuận khác.', 'error');
            var fe = document.querySelector('#lthTlAgree .is-invalid'); if (fe) fe.focus();
            return;
        }
        if (tlBbBad && neg && neg.participation === 'DONG_Y') { var bbE = el('tlDocBtn_0'); if (bbE && bbE.focus) bbE.focus(); return; }
        // Ô Yêu cầu phục hồi danh dự đang tích, dữ liệu hợp lệ (03 tình trạng không thương lượng: sau popup xác nhận Tình trạng tham gia thương lượng):
        // popup xác nhận bổ sung trước khi lưu; Đồng ý thì lưu lại từ lớp ngoài cùng (giữ danh sách mục bổ sung / bỏ tích của lần bấm lưu)
        if (phddNeedConfirm(claim, 'tl')) {
            var keepAdded = tlAdded.slice(), keepOff = tlOff.slice(), tlSelf = this;
            phddConfirm(function () {
                tlAdded = keepAdded; tlOff = keepOff;
                try { window.tlSave.call(tlSelf, claim, neg); } finally { tlAdded = []; tlOff = []; }
            });
            return;
        }
        if (neg && neg.participation === 'DONG_Y' && el('ctvvDocs_tl_docs')) { neg.bienBan = tlBbDraft ? Object.assign({}, tlBbDraft) : null; if (Array.isArray(neg.docs)) neg.docs = neg.docs.filter(function (d) { return !bbIs(d); }); }
        if (neg && neg.participation === 'DONG_Y' && el('lthTlAgree')) Object.assign(neg, tlAgreeValues());
        if (neg && Array.isArray(neg.items)) {
            var bs = bsMap(claim);
            neg.items.forEach(function (x) {
                var c = code(x.key);
                if (c) { x.key = c; x.code = c; x.group = TH.groupOf(c); }
                if (tlAdded.indexOf(c) >= 0) { x.bs = true; x.bsStep = 'tl'; }
                else if (bs[c] === 'xm') { x.bs = true; x.bsStep = 'xm'; }
            });
            neg.items.sort(function (a, b) { return ord(a.key) - ord(b.key); });
            if (neg.participation === 'DONG_Y' && tlOff.length) neg.offKeys = tlOff.slice();
        }
        var change = phddApply(claim, 'tl');
        var r = origTlSave.apply(this, arguments);
        // [tltt] Lịch sử xử lý: ghi nhận thỏa thuận kéo dài thương lượng / hiệu lực sớm hơn
        var agr = tlAgreeText(neg);
        if (agr.length && claim.negotiation === neg && Array.isArray(claim.timeline) && claim.timeline.length) {
            var lt = claim.timeline[claim.timeline.length - 1];
            if (lt && (lt.title === 'Thương lượng bồi thường' || lt.title === 'Lưu kết quả thương lượng')) { lt.desc += ' ' + agr.join('. ') + '.'; try { persistXmTlData(claim); saveClaimsToLocal(); if (!change) tlReShow(claim); } catch (e) { /* mockup */ } }
        }
        if (change) {
            phddPersist(claim, change);
            try { tlReShow(claim); } catch (e) { /* mockup */ }
        }
        return r;
    };

    // ======================= [dvc1] Form Xác minh thiệt hại / Thương lượng: không dùng toast =======================
    // Bọc các hàm lưu (sau khi mọi tệp đã nạp, gồm lớp bọc của ctvv/tptl): thông báo của toast được chuyển thành
    // - Lỗi: chỉ hiển thị lỗi tại trường, cuộn tới trường lỗi đầu tiên; không có trường lỗi thì hiển thị dải thông báo đầu khối.
    // - Thành công: dải thông báo đầu khối (form vẫn mở) hoặc đầu tab Chi tiết giải quyết bồi thường (form đã đóng);
    //   riêng Lưu kết quả xác minh / Lưu kết quả thương lượng: về Danh sách, hiển thị toast góc trên bên phải (luuVeDanhSach).
    var FORM_HOST = { xm: ['accBody_xacminh', 'xacminhEditBlock'], tl: ['accBody_thuongluong', 'tlEditContainer'] };
    function noticeIn(host, id, msg, type) {
        if (typeof gqNoticeIn === 'function') return gqNoticeIn(host, id, msg, type);
        return null;
    }
    function formOpen(kind) { var b = el(FORM_HOST[kind][1]); return !!(b && b.offsetParent !== null && (kind !== 'tl' || b.children.length)); }
    function clearNotices(kind) { ['lthFormNotice_' + kind, 'lthDetailNotice'].forEach(function (id) { var b = el(id); if (b) { b.style.display = 'none'; b.innerHTML = ''; } }); }
    function firstFieldError(kind) {
        var blk = el(FORM_HOST[kind][1]);
        if (!blk) return null;
        var cands = blk.querySelectorAll('.is-invalid, .error-message, .lth-pdf-err, .tlkt-err');
        for (var i = 0; i < cands.length; i++) {
            var c = cands[i];
            if (c.classList.contains('is-invalid') || (c.style.display === 'block' && c.textContent.trim())) { if (c.offsetParent !== null) return c; }
        }
        return null;
    }
    // Lưu kết quả xác minh / Lưu kết quả thương lượng (hồ sơ giữ trạng thái): đóng màn hình, quay về Danh sách (MH01) tại tab đang xem,
    // hiển thị toast thành công ở góc trên bên phải màn hình. Hoàn thành xác minh / Hoàn thành thương lượng giữ dải thông báo đầu tab.
    var LUU_VE_DS = /^Đã lưu kết quả (xác minh thiệt hại|thương lượng) lần /;
    function luuVeDanhSach(msg) {
        try { isDetailEditMode = false; } catch (e) { /* mockup */ }
        if (typeof window.closeCaseDetail === 'function') window.closeCaseDetail();
        if (typeof window.showToast === 'function') window.showToast(msg, 'success');
    }
    function flush(kind, msgs) {
        if (!msgs.length) return;
        var ok = msgs.filter(function (x) { return x.t === 'success' || x.t === 'info'; });
        var bad = msgs.filter(function (x) { return x.t === 'error' || x.t === 'warning'; });
        if (ok.length && !bad.length) {
            var luu = ok.filter(function (x) { return LUU_VE_DS.test(x.m); }).pop();
            if (luu) { luuVeDanhSach(luu.m); return; }
            var msg = ok[ok.length - 1].m;
            if (formOpen(kind)) noticeIn(el(FORM_HOST[kind][0]), 'lthFormNotice_' + kind, msg, 'success');
            else noticeIn(el('detailTabXuLy'), 'lthDetailNotice', msg, 'success');
            return;
        }
        var f = firstFieldError(kind);
        if (f) { if (f.scrollIntoView) f.scrollIntoView({ block: 'center' }); if (f.focus && /INPUT|SELECT|TEXTAREA|BUTTON/.test(f.tagName)) f.focus(); }
        else noticeIn(el(FORM_HOST[kind][0]), 'lthFormNotice_' + kind, bad.length ? bad[0].m : msgs[0].m, bad.length ? 'error' : 'success');
    }
    var noToastDepth = 0;
    function noToast(kind, name) {
        var fn = window[name];
        if (typeof fn !== 'function' || fn.__lthNoToast) return;
        var w = function () {
            var orig = window.showToast, msgs = [], r;
            if (!noToastDepth) clearNotices(kind);
            noToastDepth++;
            window.showToast = function (m, t) { msgs.push({ m: m, t: t || 'success' }); };
            try { r = fn.apply(this, arguments); } finally { window.showToast = orig; noToastDepth--; }
            if (noToastDepth) { msgs.forEach(function (x) { orig(x.m, x.t); }); } // lớp ngoài thu lại
            else flush(kind, msgs);
            return r;
        };
        w.__lthNoToast = true;
        window[name] = w;
    }
    function installNoToast() {
        noToast('xm', 'saveXacMinhRound');
        noToast('xm', 'submitXacMinhUpdate');
        noToast('tl', 'tlSave');
        noToast('tl', 'tlSubmit');
    }
    if (document.readyState === 'complete') installNoToast(); else window.addEventListener('load', installNoToast);

    // ======================= [dvc1] Mô phỏng gửi kết quả về Dịch vụ công (bước phát sinh tại trang này) =======================
    // Hồ sơ Nguồn hồ sơ = Dịch vụ công đổi Trạng thái vụ việc qua bước gửi (Tài liệu kết nối, chia sẻ dữ liệu với Dịch vụ công quốc gia (Ket_noi_chia_se_Dich_vu_cong_BTNN.md) - mục 3.2):
    // ghi 01 bản tin vào localStorage 'btnn_dvc_sync_log_new'; màn Nhật ký đồng bộ Dịch vụ công (nhat_ky_dong_bo_dvc.js) nạp vào danh sách.
    // Mockup chỉ suy bước theo đổi trạng thái tại trang Giải quyết YCBT; Quyết định GQBT, Hủy / Sửa chữa QĐ, Thông báo chi trả, Thông báo PHDD phát sinh ở trang khác.
    var DVC_CASE = { 'Cử người giải quyết bồi thường': 'CU_NGUOI_GIAI_QUYET', 'Cử người phục hồi danh dự': 'CU_NGUOI_PHUC_HOI_DANH_DU', 'Xác minh thiệt hại': 'XAC_MINH_THIET_HAI', 'Thương lượng': 'THUONG_LUONG', 'Chờ ban hành QĐ': 'CHO_BAN_HANH_QD',
        'Chờ chi trả': 'CHO_CHI_TRA', 'Hoàn thành': 'HOAN_THANH', 'Đang phục hồi danh dự': 'DANG_PHUC_HOI_DANH_DU', 'Hoãn phục hồi danh dự': 'HOAN_PHUC_HOI_DANH_DU', 'Từ chối phục hồi danh dự': 'TU_CHOI_PHUC_HOI_DANH_DU',
        'Hoãn giải quyết': 'HOAN_GIAI_QUYET', 'Tạm đình chỉ': 'TAM_DINH_CHI', 'Đình chỉ giải quyết': 'DINH_CHI_GIAI_QUYET', 'Dừng giải quyết': 'DUNG_GIAI_QUYET',
        'Đã chuyển CQGQBT': 'DA_CHUYEN_CQGQBT', 'Không thụ lý': 'KHONG_THU_LY', 'Yêu cầu bổ sung': 'YEU_CAU_BO_SUNG' };
    var dvcSnap = {};
    // [dvc12] Hồ sơ có Mã hồ sơ DVC: nguồn Dịch vụ công hoặc kế thừa khi chuyển cơ quan (btnn_dvc_sync.js dvcKey)
    function dvcSource(c) { return window.BTNN_DVC && BTNN_DVC.isDvc ? BTNN_DVC.isDvc(c) : /dich vu cong/.test(noAcc(c && c.nguonHoSo)); }
    // [dvc12] Nội dung xử lý khi chuyển cơ quan: ghi tên cơ quan tiếp nhận mới
    function dvcTransferContent(c) {
        var W = window.BTNN_WF, r = W && W.getRecord ? W.getRecord(c.code) : null, t = r && r.transferTo;
        var tr = (c.gqData && c.gqData.transferRequest) || c.transferRequest || {};
        var name = (t && t.targetUnitId && W.unitName ? W.unitName(t.targetUnitId) : '') || tr.targetName || '';
        return name ? 'Chuyển hồ sơ đến ' + name + ' để giải quyết theo thẩm quyền.' : '';
    }
    // [dvc16] Mã cơ quan nhận mới: Mã cơ quan, đơn vị (Quản lý cơ cấu tổ chức) của cơ quan nhận hồ sơ; mockup dùng mã định danh đơn vị
    function dvcTransferUnitCode(c) {
        var W = window.BTNN_WF, r = W && W.getRecord ? W.getRecord(c.code) : null;
        var gq = (r && r.gqData) || c.gqData || {};
        var t = (r && r.transferTo) || c.transferTo || gq.transferRequest || c.transferRequest || {};
        var id = t.targetUnitId || '';
        var u = id && W && W.getUnit ? W.getUnit(id) : null;
        return u ? (u.code || u.id) : id;
    }
    // [dvc26] Vụ việc đã có bản tin của bước (theo Mã hồ sơ DVC, hoặc Mã hồ sơ khi chưa có mã)
    function dvcSentStep(c, step) {
        var key = window.BTNN_DVC && BTNN_DVC.dvcKey ? BTNN_DVC.dvcKey(c) : '';
        var all = [];
        try { all = JSON.parse(localStorage.getItem('btnn_dvc_sync_log') || '[]').concat(JSON.parse(localStorage.getItem('btnn_dvc_sync_log_new') || '[]')); } catch (e) { all = []; }
        return all.some(function (x) { return x && x.stepCode === step && (key ? x.dvcCode === key : x.dossierCode === c.code); });
    }
    function dvcStepOf(prev, c) {
        var cur = c.status, paused = prev === 'Hoãn giải quyết' || prev === 'Tạm đình chỉ';
        if (cur === 'Hoãn giải quyết') return 'QUYET_DINH_HOAN';
        if (cur === 'Tạm đình chỉ') return 'QUYET_DINH_TAM_DINH_CHI';
        if (cur === 'Đình chỉ giải quyết') return 'QUYET_DINH_DINH_CHI';
        if (cur === 'Dừng giải quyết') return 'THONG_BAO_DUNG_GIAI_QUYET';
        if (paused) return 'QUYET_DINH_TIEP_TUC';
        // [dvc26] Vụ việc chỉ yêu cầu phục hồi danh dự không vào Cử người giải quyết bồi thường; trang lưu trạng thái trung gian này trước khi chuyển
        // Cử người phục hồi danh dự, nên bước 3 chỉ ghi ở lần lưu Cử người phục hồi danh dự (tránh gửi 02 bản tin)
        if (cur === 'Cử người giải quyết bồi thường') return c.requestType === 'honor' ? '' : 'THONG_BAO_THU_LY';
        // [dvc26] Vụ việc chỉ yêu cầu phục hồi danh dự: Thông báo thụ lý ban hành -> Cử người phục hồi danh dự (bước 3);
        // Thu hồi lượt Chuyển chuyên viên phụ trách trực tiếp (Đang phục hồi danh dự -> Cử người phục hồi danh dự): không gửi
        if (cur === 'Cử người phục hồi danh dự') return prev === 'Đang phục hồi danh dự' ? '' : 'THONG_BAO_THU_LY';
        if (cur === 'Yêu cầu bổ sung') return 'YEU_CAU_BO_SUNG';
        if (cur === 'Không thụ lý') return 'THONG_BAO_KHONG_THU_LY';
        // Không thụ lý lý do "Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình": hồ sơ chuyển Đã chuyển CQGQBT (bước 2, mã 4)
        if (cur === 'Đã chuyển CQGQBT' && (c.ktlReasonCode === 'KTL_01' || /không thụ lý/i.test(JSON.stringify((c.timeline || []).slice(-2))))) return 'THONG_BAO_KHONG_THU_LY';
        if (cur === 'Đã chuyển CQGQBT') return 'CHUYEN_CQGQBT'; // [dvc12] bước 21: thao tác Chuyển CQGQBT, mã 4
        if (cur === 'Xác minh thiệt hại') return 'QUYET_DINH_CU_NGUOI';
        // [dvc26] Bước 26: Chuyển chuyên viên phụ trách trực tiếp tại Popup Cử người phục hồi danh dự (Cử người phục hồi danh dự -> Đang phục hồi danh dự);
        // chỉ gửi lần đầu, lượt chuyển lại sau khi thu hồi không gửi lại. Vụ việc chỉ yêu cầu phục hồi danh dự không có Quyết định cử người giải quyết bồi thường.
        if (cur === 'Đang phục hồi danh dự' && prev === 'Cử người phục hồi danh dự') return dvcSentStep(c, 'CU_NGUOI_PHUC_HOI_DANH_DU') ? '' : 'CU_NGUOI_PHUC_HOI_DANH_DU';
        // [dvc27] Vụ việc chỉ yêu cầu phục hồi danh dự: Ý kiến phản hồi Từ chối (bước 17, mã 8), Đề nghị chưa thực hiện (bước 18, Hoãn phục hồi danh dự),
        // Tiếp tục thực hiện phục hồi danh dự sau hoãn (bước 27, Đang phục hồi danh dự); mỗi lần hoãn, mỗi lần tiếp tục gửi 01 lần
        if (c.requestType === 'honor') {
            if (cur === 'Từ chối phục hồi danh dự') return 'Y_KIEN_TU_CHOI_PHUC_HOI_DANH_DU';
            if (cur === 'Hoãn phục hồi danh dự') return 'Y_KIEN_DE_NGHI_CHUA_THUC_HIEN_PHDD';
            if (cur === 'Đang phục hồi danh dự' && prev === 'Hoãn phục hồi danh dự') return 'TIEP_TUC_PHUC_HOI_DANH_DU';
        }
        if (cur === 'Thương lượng' && prev === 'Xác minh thiệt hại') return 'BAO_CAO_XAC_MINH';
        if (cur === 'Chờ ban hành QĐ' && prev === 'Thương lượng' && c.negotiation && c.negotiation.participation === 'DONG_Y') return 'BIEN_BAN_THUONG_LUONG';
        if (cur === 'Chờ chi trả' && prev === 'Chờ ban hành QĐ') return 'QUYET_DINH_GIAI_QUYET';
        return '';
    }
    // [dvc27] Tệp gửi kèm bước 17, 18 (bảng Tài liệu đính kèm của bước Ý kiến phản hồi) và bước 27 (Form Tiếp tục thực hiện phục hồi danh dự, lần tiếp tục gần nhất)
    var DVC_PHDD_STEP = { Y_KIEN_TU_CHOI_PHUC_HOI_DANH_DU: 1, Y_KIEN_DE_NGHI_CHUA_THUC_HIEN_PHDD: 1, TIEP_TUC_PHUC_HOI_DANH_DU: 1 };
    function dvcPhddFile(c, step) {
        var rows = [];
        if (step === 'TIEP_TUC_PHUC_HOI_DANH_DU') {
            var logs = (c.phddHoanLogs || []).filter(function (l) { return l && l.resumeDate; });
            rows = logs.length ? (logs[logs.length - 1].resumeFiles || []) : [];
        } else {
            rows = typeof ctvvFromLegacy === 'function' ? ctvvFromLegacy(c.phddStep2Files || []) : (c.phddStep2Files || []);
        }
        return pdfNorm(rows[0]);
    }
    function dvcRecord(c, step) {
        // [dvc11] Chặn tập trung (btnn_dvc_sync.js): bước 8, 9, 20 không gửi; hồ sơ đã gửi mã kết thúc 8/9/10 không gửi bản tin nào khác
        if (window.BTNN_DVC && BTNN_DVC.blocked && BTNN_DVC.blocked(c, step)) return null;
        var p = function (x) { return String(x).padStart(2, '0'); }, n = new Date();
        var now = p(n.getDate()) + '/' + p(n.getMonth() + 1) + '/' + n.getFullYear() + ' ' + p(n.getHours()) + ':' + p(n.getMinutes()) + ':' + p(n.getSeconds());
        var dig = (String(c.code || '').match(/\d+/g) || ['0']).join('').slice(-6).padStart(6, '0');
        var f = step === 'BAO_CAO_XAC_MINH' ? pdfNorm((c.xmReportFiles || [])[0]) : (step === 'BIEN_BAN_THUONG_LUONG' ? pdfNorm(c.negotiation && c.negotiation.bienBan) : null);
        var trq = (c.gqData && c.gqData.transferRequest) || c.transferRequest || {};
        // [dvc12] Bước 21 Chuyển CQGQBT: gửi kèm văn bản chuyển cơ quan đã ký (Ký số: tệp đã ký số; Ký ngoài: tệp PDF đã ký, đóng dấu tải lên)
        if (DVC_PHDD_STEP[step]) f = dvcPhddFile(c, step);
        // [dvc26] bước 26: không gửi tệp; [dvc27] bước 17, 18, 27 không có tệp: chỉ gửi trạng thái
        var noFile = step === 'CU_NGUOI_PHUC_HOI_DANH_DU' || (!!DVC_PHDD_STEP[step] && !f);
        var fileName = noFile ? '' : f ? f.name : (step === 'CHUYEN_CQGQBT' && (trq.signedFile || trq.fileName) ? (trq.signedFile || trq.fileName) : step.toLowerCase() + '_' + c.code + '_da_ky.pdf');
        var size = noFile ? 0 : f && Number(f.size) ? Number(f.size) : 200000 + (Number(dig) % 300000);
        var entry = {
            transactionId: 'KQ-' + c.code + '-' + step + '-' + n.getTime().toString(36).toUpperCase(),
            dvcCode: (window.BTNN_DVC && BTNN_DVC.dvcKey ? BTNN_DVC.dvcKey(c) : c.dvcDossierCode) || ('H48.12.2026.' + dig), receiptNo: c.dvcReceiptNo || ('API-2026-' + dig),
            caseCode: c.maVuViec || '', dossierCode: c.code, agency: c.agency || '', stepCode: step,
            processingUnit: c.agency || '', content: (step === 'CHUYEN_CQGQBT' || c.status === 'Đã chuyển CQGQBT') ? dvcTransferContent(c) : '',
            caseStatus: DVC_CASE[c.status] || '', caseStatusName: c.status, eventTime: now,
            dvcStatusCode: window.BTNN_DVC ? BTNN_DVC.dvcCodeOf(c, step, DVC_CASE[c.status] || '') : 0,
            document: (step === 'BAO_CAO_XAC_MINH' || step === 'BIEN_BAN_THUONG_LUONG' || noFile || DVC_PHDD_STEP[step]) ? null : { docNo: '', docDate: now.slice(0, 10), signingMethod: (step === 'CHUYEN_CQGQBT' && /ngoài/i.test(trq.signingMethod || '')) ? 'KY_NGOAI' : 'KY_SO', signerName: '', signerPosition: '' },
            fileName: fileName, fileSize: size, result: 'SUCCESS', sentAt: now
        };
        // [dvc15] Tên trạng thái gửi kèm mã (TenTrangThai): mã 4 -> tên trạng thái của hồ sơ sau bước; mã khác -> tên trạng thái Dịch vụ công
        entry.dvcStatusName = window.BTNN_DVC && BTNN_DVC.statusNameOf ? BTNN_DVC.statusNameOf(entry.dvcStatusCode, c.status) : '';
        // [dvc17] 20/11/2026: hồ sơ Đã chuyển CQGQBT gửi mã 4 luôn kèm mã cơ quan nhận: TenTrangThai = "Đã chuyển CQGQBT [Mã cơ quan nhận mới]"
        // (bước 2 Không thụ lý lý do không thuộc thẩm quyền và bước 21 Chuyển CQGQBT)
        if (c.status === 'Đã chuyển CQGQBT' && Number(entry.dvcStatusCode) === 4) {
            var mcq = dvcTransferUnitCode(c);
            entry.receiverCode = mcq || '';
            if (mcq) entry.dvcStatusName = 'Đã chuyển CQGQBT ' + mcq;
        }
        try { var l = JSON.parse(localStorage.getItem('btnn_dvc_sync_log_new') || '[]'); l.push(entry); localStorage.setItem('btnn_dvc_sync_log_new', JSON.stringify(l)); } catch (e) { /* mockup */ }
        return entry;
    }
    function dvcSnapAll() { try { (claimsList || []).forEach(function (c) { if (c && c.id) dvcSnap[c.id] = c.status; }); } catch (e) { /* mockup */ } }
    function installDvcSync() {
        var orig = window.saveClaimsToLocal;
        if (typeof orig !== 'function' || orig.__lthDvc) return;
        dvcSnapAll();
        var w = function () {
            var r = orig.apply(this, arguments);
            try {
                (claimsList || []).forEach(function (c) {
                    if (!c || !c.id) return;
                    var prev = dvcSnap[c.id];
                    if (prev !== undefined && prev !== c.status && dvcSource(c)) { var st = dvcStepOf(prev, c); if (st) dvcRecord(c, st); }
                    dvcSnap[c.id] = c.status;
                });
            } catch (e) { console.warn('dvc sync', e); }
            return r;
        };
        w.__lthDvc = true;
        window.saveClaimsToLocal = w;
        // Thông báo tổ chức thực hiện phục hồi danh dự (Ký duyệt cấp cuối / Ban hành Ký ngoài): trạng thái vụ việc không đổi -> ghi theo thời điểm ban hành
        var origM26 = window.ctvvmApplyIssued;
        if (typeof origM26 === 'function' && !origM26.__lthDvc) {
            var wm = function (claim, m26) {
                var r = origM26.apply(this, arguments);
                try {
                    if (claim && dvcSource(claim)) {
                        // Bước 15: gửi theo trạng thái vụ việc hiện hành; hồ sơ đã gửi mã 8/9/10 -> dvcRecord trả null
                        var e = dvcRecord(claim, 'THONG_BAO_PHUC_HOI_DANH_DU');
                        var l = JSON.parse(localStorage.getItem('btnn_dvc_sync_log_new') || '[]'), last = l[l.length - 1];
                        if (last && e && last.transactionId === e.transactionId && m26) {
                            last.fileName = m26.signedFile || last.fileName;
                            if (Number(m26.signedSize)) last.fileSize = Number(m26.signedSize);
                            last.document = { docNo: m26.docNumber || '', docDate: m26.docDate || last.document.docDate, signingMethod: m26.method === 'Ký ngoài' ? 'KY_NGOAI' : 'KY_SO', signerName: claim.phddStep1Signer || '', signerPosition: claim.phddStep1Position || '' };
                            localStorage.setItem('btnn_dvc_sync_log_new', JSON.stringify(l));
                        }
                    }
                } catch (err) { console.warn('dvc m26', err); }
                return r;
            };
            wm.__lthDvc = true;
            window.ctvvmApplyIssued = wm;
        }
    }
    window.LTH_DVC = { stepOf: dvcStepOf, record: dvcRecord, snap: dvcSnapAll };
    if (document.readyState === 'complete') installDvcSync(); else window.addEventListener('load', installDvcSync);
})();
