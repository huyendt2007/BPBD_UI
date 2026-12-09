/*
 * [ycbs] Giải quyết YCBT - Tiếp nhận hồ sơ bổ sung (vụ việc ở trạng thái "Yêu cầu bổ sung")
 * - Mở từ thao tác "Tiếp nhận" (lưới / màn Xem chi tiết) -> màn Nhập liệu hồ sơ vụ việc ở chế độ Tiếp nhận hồ sơ bổ sung
 * - Bảng Danh mục tài liệu gửi kèm / Văn bản làm căn cứ: dòng cũ gắn nhãn "Hồ sơ gốc" (chỉ đọc, không xóa), dòng thêm mới gắn nhãn "Bổ sung"
 * - Trường thông tin sửa so với bản trước bổ sung: nhãn "Đã cập nhật bổ sung" cạnh trường (giá trị cũ lưu ở ycbsBaseline / supplementDiff)
 * - Lưu: giữ luồng sẵn có (lưu thông tin -> popup Trình duyệt tiếp nhận hồ sơ), ghi lịch sử "Tiếp nhận hồ sơ bổ sung";
 *   màn Xem chi tiết sau đó vẫn hiển thị nhãn Bổ sung / Hồ sơ gốc / Đã cập nhật bổ sung
 * Bọc các hàm sẵn có của quan_ly_boi_thuong.html (openInlineClaimForm, renderDocsTable, renderVanBanCanCuRows, saveNewClaim, renderReadOnlyClaimInfo...).
 */
var YCBS_ST = 'Yêu cầu bổ sung';
var ycbsForm = null; // { claimId, ready } khi màn Nhập liệu đang ở chế độ Tiếp nhận hồ sơ bổ sung

// Trường theo dõi thay đổi: id control trên form, nhãn tại màn Xem chi tiết (khối Thông tin hồ sơ vụ việc)
var YCBS_FIELDS = [
    { id: 'claimNYCName', dt: ['Họ và tên', 'Tên tổ chức'] },
    { id: 'claimNYCBirth', dt: ['Ngày sinh'] },
    { id: 'claimNYCCardNo', dt: ['Số giấy tờ thân nhân'] },
    { id: 'claimNYCCardDate', dt: ['Ngày cấp'] },
    { id: 'claimNYCCardPlace', dt: ['Nơi cấp'] },
    { id: 'claimNYCPhone', dt: ['Số điện thoại'] },
    { id: 'claimNYCEmail', dt: ['Email'] },
    { id: 'claimNYCAddress', dt: ['Địa chỉ'] },
    { id: 'claimNYCWard', dt: ['Địa chỉ'] },
    { id: 'claimNYCCity', dt: ['Địa chỉ'] },
    { id: 'claimRequestDocDate', dt: ['Ngày văn bản yêu cầu bồi thường'] },
    { id: 'claimHanhVi', dt: ['Hành vi gây thiệt hại của người thi hành công vụ'] },
    { id: 'claimNhanQua', dt: ['Mối quan hệ nhân quả giữa thiệt hại thực tế xảy ra và hành vi gây thiệt hại'] },
    { id: 'claimThietHaiVal_1', row: 1 }, { id: 'claimThietHaiVal_2', row: 2 }, { id: 'claimThietHaiVal_3', row: 3 },
    { id: 'claimThietHaiVal_4', row: 4 }, { id: 'claimThietHaiVal_5', row: 5 }, { id: 'claimThietHaiVal_6', row: 6 },
    { id: 'claimThietHaiCalc_1', row: 1 }, { id: 'claimThietHaiCalc_2', row: 2 }, { id: 'claimThietHaiCalc_3', row: 3 },
    { id: 'claimThietHaiCalc_4', row: 4 }, { id: 'claimThietHaiCalc_5', row: 5 }, { id: 'claimThietHaiCalc_6', row: 6 }
];

function ycbsEsc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function ycbsClaim(id) { return (typeof claimsList !== 'undefined' && claimsList.find(function (c) { return c && c.id === id; })) || null; }
function ycbsStatusOf(c) { return c ? (typeof canonicalClaimStatus === 'function' ? canonicalClaimStatus(c.status) : c.status) : ''; }
function ycbsOfficer() { try { return getCurrentSimulatedOfficer() || ''; } catch (e) { return ''; } }
function ycbsNow() { try { var W = window.BTNN_WF; if (W && W.nowText) return W.nowText(); } catch (e) { /* mockup */ } return new Date().toLocaleString('vi-VN'); }
function ycbsActive() { return !!(ycbsForm && ycbsForm.ready); }
function ycbsBase() { var c = ycbsForm && ycbsClaim(ycbsForm.claimId); return c && c.ycbsBaseline; }

// Nhãn dùng chung (đồng nhất màn Xác định CQGQBT)
function ycbsTagHtml(kind) {
    return kind === 'bs'
        ? '<span class="ycbs-tag ycbs-tag-bs" style="background:#FFF7ED; color:#C2410C; border:1px solid #FDBA74; border-radius:4px; padding:1px 6px; font-size:11px; font-weight:600; margin-left:6px; display:inline-flex; align-items:center; gap:3px; white-space:nowrap;"><i class="fa-solid fa-circle-plus"></i> Bổ sung</span>'
        : '<span class="ycbs-tag ycbs-tag-goc" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; border-radius:4px; padding:1px 6px; font-size:11px; font-weight:600; margin-left:6px; display:inline-flex; align-items:center; gap:3px; white-space:nowrap;"><i class="fa-solid fa-file"></i> Hồ sơ gốc</span>';
}
function ycbsDiffBadge(oldVal, at, by) {
    var tip = 'Đã cập nhật bổ sung' + (at ? ' lúc ' + at : '') + (by ? ' bởi ' + by : '') + '. Giá trị trước bổ sung: \'' + (oldVal || 'Trống') + '\'';
    return '<span class="ycbs-diff" style="display:inline-flex; align-items:center; gap:4px; margin-left:8px; font-size:11px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; border-radius:4px; padding:2px 6px; font-weight:600; cursor:help; white-space:nowrap;" title="' + ycbsEsc(tip) + '"><i class="fa-solid fa-clock-rotate-left"></i> Đã cập nhật bổ sung</span>';
}

// Khóa lần yêu cầu bổ sung hiện hành: mỗi lần yêu cầu bổ sung có 01 bản gốc để so sánh
function ycbsRoundKey(c) {
    var info = typeof getClaimSupplementRequestInfo === 'function' ? getClaimSupplementRequestInfo(c) : null;
    return (info ? info.date + '#' + (info.rounds || []).length : '') || 'ycbs';
}
function ycbsFieldVal(id) { var el = document.getElementById(id); return el ? String(el.value == null ? '' : el.value).trim() : ''; }
function ycbsDocKey(d) { return d && d.file ? 'f:' + d.file : 'n:' + String((d && d.name) || '').trim(); }
function ycbsVbKey(r) { return String((r && r.name) || '').trim() + '|' + String((r && r.file) || ''); }

// Bản gốc trước bổ sung: chụp khi mở Tiếp nhận lần đầu của lần yêu cầu bổ sung hiện hành
function ycbsEnsureBaseline(c) {
    var key = ycbsRoundKey(c);
    if (c.ycbsBaseline && c.ycbsBaseline.key === key) return c.ycbsBaseline;
    var fields = {};
    YCBS_FIELDS.forEach(function (f) { fields[f.id] = ycbsFieldVal(f.id); });
    c.ycbsBaseline = {
        key: key, at: ycbsNow(), fields: fields,
        // 26/11: bỏ dòng trống mặc định (chưa có tên, chưa có tệp) khỏi bản gốc, để dòng đó nhận nhãn Bổ sung như Văn bản làm căn cứ
        docs: (currentDocsList || []).filter(function (d) { return d && (d.file || String(d.name || '').trim()); }).map(ycbsDocKey),
        vbcc: (vanBanCanCuRows || []).filter(function (r) { return r.name || r.file; }).map(ycbsVbKey)
    };
    return c.ycbsBaseline;
}
function ycbsClassify() {
    var b = ycbsBase();
    if (!b) return;
    (currentDocsList || []).forEach(function (d) { if (!d.ycbsTag) d.ycbsTag = b.docs.indexOf(ycbsDocKey(d)) >= 0 ? 'goc' : 'bs'; });
    (vanBanCanCuRows || []).forEach(function (r) { if (!r.ycbsTag) r.ycbsTag = (r.name || r.file) && b.vbcc.indexOf(ycbsVbKey(r)) >= 0 ? 'goc' : 'bs'; });
}

// ---------- Bảng Danh mục tài liệu gửi kèm ----------
function ycbsDecorateDocs() {
    if (!ycbsActive()) return;
    var rows = document.querySelectorAll('#claimDynamicDocsBody > tr');
    (currentDocsList || []).forEach(function (d, i) {
        var tr = rows[i];
        if (!tr || !tr.cells[1]) return;
        tr.cells[1].insertAdjacentHTML('beforeend', ycbsTagHtml(d.ycbsTag));
        tr.dataset.ycbsTag = d.ycbsTag || '';
        if (d.ycbsTag !== 'goc') return;
        // Hồ sơ gốc: chỉ đọc, không xóa (vẫn Xem file)
        var inp = tr.cells[1].querySelector('input'); if (inp) inp.readOnly = true;
        if (tr.cells[3]) tr.cells[3].querySelectorAll('a, span, button').forEach(function (a) {
            if ((/Xóa/.test(a.textContent) && !/Xem/.test(a.textContent)) || a.title === 'Xóa') { a.removeAttribute('onclick'); a.classList.add('is-disabled'); a.style.opacity = '0.35'; a.style.pointerEvents = 'none'; a.title = 'Tài liệu thuộc hồ sơ gốc: không xóa'; }
        });
    });
}
function ycbsDecorateVbcc() {
    if (!ycbsActive()) return;
    var rows = document.querySelectorAll('#claimVanBanCanCuBody > tr');
    (vanBanCanCuRows || []).forEach(function (r, i) {
        var tr = rows[i];
        if (!tr || !tr.cells[1]) return;
        var inp = tr.cells[1].querySelector('input');
        if (inp) { var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex; align-items:center; gap:4px;'; inp.parentNode.insertBefore(wrap, inp); wrap.appendChild(inp); wrap.insertAdjacentHTML('beforeend', ycbsTagHtml(r.ycbsTag)); }
        tr.dataset.ycbsTag = r.ycbsTag || '';
        if (r.ycbsTag !== 'goc') return;
        if (inp) inp.readOnly = true;
        if (tr.cells[3]) tr.cells[3].querySelectorAll('a, button').forEach(function (a) {
            if (/Xóa/.test(a.textContent) || a.title === 'Xóa') { a.classList.add('is-disabled'); a.removeAttribute('onclick'); a.style.opacity = '0.35'; a.style.pointerEvents = 'none'; a.title = 'Văn bản thuộc hồ sơ gốc: không xóa'; }
        });
    });
}

// ---------- Nhãn "Đã cập nhật bổ sung" trên form ----------
function ycbsFieldLabel(el) {
    var g = el.closest('.form-group');
    var lb = (g && g.querySelector('.form-label, label')) || (el.id ? document.querySelector('label[for="' + el.id + '"]') : null);
    return lb;
}
function ycbsDiffs() {
    var b = ycbsBase();
    if (!b) return [];
    var out = [];
    YCBS_FIELDS.forEach(function (f) {
        var el = document.getElementById(f.id);
        if (!el || !(f.id in b.fields)) return;
        var nv = ycbsFieldVal(f.id), ov = b.fields[f.id];
        if (nv === ov) return;
        var lb = ycbsFieldLabel(el);
        var txt = f.id;
        if (lb) { var cl = lb.cloneNode(true); cl.querySelectorAll('.ycbs-diff, .required').forEach(function (x) { x.remove(); }); txt = cl.textContent.replace(/\*/g, '').replace(/\s+/g, ' ').trim(); }
        out.push({ field: f.id, label: txt, oldVal: ov, newVal: nv });
    });
    return out;
}
function ycbsRefreshFieldBadges() {
    var panel = document.getElementById('inlineClaimFormPanel');
    if (!panel) return;
    panel.querySelectorAll('.ycbs-diff').forEach(function (x) { x.remove(); });
    if (!ycbsActive()) return;
    var b = ycbsBase();
    var c = ycbsClaim(ycbsForm.claimId);
    ycbsDiffs().forEach(function (d) {
        var el = document.getElementById(d.field);
        var lb = el && ycbsFieldLabel(el);
        // Thiệt hại: gắn nhãn tại tên loại thiệt hại (ô checkbox), tránh trùng nhãn cho Cách tính / Số tiền
        var m = d.field.match(/^claimThietHai(?:Val|Calc)_(\d)$/);
        if (m) { var cb = document.getElementById('claimThietHaiCb_' + m[1]); lb = cb ? (cb.closest('label') || cb.parentElement) : lb; }
        if (!lb || lb.querySelector('.ycbs-diff')) return;
        lb.insertAdjacentHTML('beforeend', ycbsDiffBadge(d.oldVal, '', ''));
    });
}

// Chú thích chế độ Tiếp nhận hồ sơ bổ sung (dưới khối Thông tin yêu cầu bổ sung hồ sơ)
function ycbsLegendHtml() {
    return '<div id="ycbsLegend" style="margin:-10px 0 20px; font-size:12px; color:#475569; display:flex; flex-wrap:wrap; align-items:center; gap:6px 14px;">'
        + '<span><strong>Tiếp nhận hồ sơ bổ sung:</strong></span>'
        + '<span>' + ycbsTagHtml('goc') + ' tài liệu đã có trước khi bổ sung (chỉ xem, không xóa)</span>'
        + '<span>' + ycbsTagHtml('bs') + ' tài liệu thêm mới khi bổ sung</span>'
        + '<span>' + ycbsDiffBadge('', '', '').replace('cursor:help;', '') + ' trường thông tin sửa so với hồ sơ trước bổ sung</span></div>';
}

(function () {
    // ----- Mở màn Nhập liệu: chế độ Tiếp nhận hồ sơ bổ sung -----
    var origOpen = window.openInlineClaimForm;
    if (typeof origOpen === 'function') window.openInlineClaimForm = function (id) {
        var c = id ? ycbsClaim(id) : null;
        var on = !!c && ycbsStatusOf(c) === YCBS_ST;
        ycbsForm = on ? { claimId: c.id, ready: false } : null;
        var r = origOpen.apply(this, arguments);
        var old = document.getElementById('ycbsLegend'); if (old) old.remove();
        if (on) {
            try {
                (currentDocsList || []).forEach(function (d) { delete d.ycbsTag; });
                (vanBanCanCuRows || []).forEach(function (x) { delete x.ycbsTag; });
                ycbsEnsureBaseline(c);
                ycbsForm.ready = true;
                ycbsClassify();
                renderDocsTable();
                renderVanBanCanCuRows();
                var blk = document.getElementById('editFormBosungAlertBlock');
                if (blk) blk.insertAdjacentHTML('afterend', ycbsLegendHtml());
                ycbsRefreshFieldBadges();
            } catch (e) { console.warn('[ycbs] open', e); }
        } else ycbsRefreshFieldBadges();
        return r;
    };
    var origClose = window.closeInlineClaimForm;
    if (typeof origClose === 'function') window.closeInlineClaimForm = function () {
        var r = origClose.apply(this, arguments);
        ycbsForm = null;
        var old = document.getElementById('ycbsLegend'); if (old) old.remove();
        ycbsRefreshFieldBadges();
        return r;
    };

    // ----- Bảng tài liệu: nhãn + chặn xóa dòng Hồ sơ gốc -----
    var origDocs = window.renderDocsTable;
    if (typeof origDocs === 'function') window.renderDocsTable = function () {
        if (ycbsActive()) ycbsClassify();
        var r = origDocs.apply(this, arguments);
        try { ycbsDecorateDocs(); } catch (e) { /* mockup */ }
        return r;
    };
    var origVb = window.renderVanBanCanCuRows;
    if (typeof origVb === 'function') window.renderVanBanCanCuRows = function () {
        if (ycbsActive()) ycbsClassify();
        var r = origVb.apply(this, arguments);
        try { ycbsDecorateVbcc(); } catch (e) { /* mockup */ }
        return r;
    };
    function guardRow(list, idx, msg) {
        var d = ycbsActive() && list && list[idx];
        if (d && d.ycbsTag === 'goc') { showToast(msg, 'error'); return true; }
        return false;
    }
    ['deleteDocRow', 'clearDocFile'].forEach(function (fn) {
        var o = window[fn];
        if (typeof o === 'function') window[fn] = function (idx) {
            if (guardRow(currentDocsList, idx, 'Tài liệu thuộc hồ sơ gốc, không được xóa khi tiếp nhận hồ sơ bổ sung.')) return;
            return o.apply(this, arguments);
        };
    });
    var oDelVb = window.deleteVanBanCanCuRow;
    if (typeof oDelVb === 'function') window.deleteVanBanCanCuRow = function (idx) {
        if (guardRow(vanBanCanCuRows, idx, 'Văn bản thuộc hồ sơ gốc, không được xóa khi tiếp nhận hồ sơ bổ sung.')) return;
        return oDelVb.apply(this, arguments);
    };
    // Dòng hồ sơ gốc chưa có tệp: tệp tải lên khi tiếp nhận bổ sung là tài liệu bổ sung
    var oUp = window.uploadDocFile;
    if (typeof oUp === 'function') window.uploadDocFile = function (input, idx) {
        var d = ycbsActive() && currentDocsList[idx];
        if (d && !d.file && input && input.files && input.files[0]) d.ycbsTag = 'bs';
        return oUp.apply(this, arguments);
    };
    var oUpVb = window.uploadVanBanCanCuFile;
    if (typeof oUpVb === 'function') window.uploadVanBanCanCuFile = function (idx, input) {
        var r0 = ycbsActive() && vanBanCanCuRows[idx];
        // Tệp sai định dạng / vượt 50MB (Văn bản làm căn cứ) không gắn nhãn Bổ sung
        if (r0 && !r0.file && input && input.files && input.files[0] && (typeof vbccFileOk !== 'function' || vbccFileOk(input.files[0].name, input.files[0].size))) r0.ycbsTag = 'bs';
        return oUpVb.apply(this, arguments);
    };

    // ----- Nhãn Đã cập nhật bổ sung: cập nhật khi nhập liệu -----
    document.addEventListener('input', function (e) { if (ycbsActive() && e.target && e.target.closest && e.target.closest('#inlineClaimFormPanel')) ycbsRefreshFieldBadges(); }, true);
    document.addEventListener('change', function (e) { if (ycbsActive() && e.target && e.target.closest && e.target.closest('#inlineClaimFormPanel')) setTimeout(ycbsRefreshFieldBadges, 0); }, true);

    // ----- Lưu tiếp nhận hồ sơ bổ sung: giữ luồng sẵn có, ghi nhận nhãn Bổ sung / Hồ sơ gốc / Đã cập nhật bổ sung -----
    var origSave = window.saveNewClaim;
    if (typeof origSave === 'function') window.saveNewClaim = function () {
        if (!ycbsActive()) return origSave.apply(this, arguments);
        var c = ycbsClaim(ycbsForm.claimId);
        if (!c) return origSave.apply(this, arguments);
        var docs = (currentDocsList || []).map(function (d) { return { file: d.file, tag: d.ycbsTag }; });
        var vbs = (vanBanCanCuRows || []).map(function (r) { return { key: ycbsVbKey({ name: String(r.name || '').trim(), file: r.file || '' }), tag: r.ycbsTag }; });
        var diffs = ycbsDiffs();
        var tl0 = (c.timeline || []).length;
        var r = origSave.apply(this, arguments);
        try {
            var tl = c.timeline || [];
            var last = tl[tl.length - 1];
            if (tl.length > tl0 && last && last.title === 'Tiếp nhận hồ sơ bổ sung') {
                var at = ycbsNow(), by = ycbsOfficer();
                (c.files || []).forEach(function (f) {
                    var d = docs.find(function (x) { return x.file && x.file === f.name; });
                    f.isSupplement = !!(d && d.tag === 'bs');
                });
                (c.vanBanCanCu || []).forEach(function (v) {
                    var m = vbs.find(function (x) { return x.key === ycbsVbKey(v); });
                    v.isSupplement = !!(m && m.tag === 'bs');
                });
                var key = c.ycbsBaseline ? c.ycbsBaseline.key : '';
                c.supplementDiff = (c.supplementDiff || []).filter(function (x) { return x.round !== key; })
                    .concat(diffs.map(function (d) { return Object.assign({ round: key, at: at, by: by }, d); }));
                c.ycbsReceived = true;
                var nBs = (c.files || []).filter(function (f) { return f.isSupplement; }).length + (c.vanBanCanCu || []).filter(function (v) { return v.isSupplement; }).length;
                last.desc = 'Cán bộ tiếp nhận hồ sơ bổ sung: ' + nBs + ' tài liệu bổ sung'
                    + (diffs.length ? '; cập nhật bổ sung: ' + diffs.map(function (d) { return d.label; }).join(', ') : '; không thay đổi trường thông tin')
                    + '. Trình Lãnh đạo phê duyệt tiếp nhận hồ sơ.';
                ycbsForm = null;
                if (typeof saveClaimsToLocal === 'function') saveClaimsToLocal();
            }
        } catch (e) { console.warn('[ycbs] save', e); }
        return r;
    };

    // ----- Màn Xem chi tiết: nhãn Bổ sung / Hồ sơ gốc, Đã cập nhật bổ sung -----
    var origRo = window.renderReadOnlyClaimInfo;
    if (typeof origRo === 'function') window.renderReadOnlyClaimInfo = function (claim) {
        var r = origRo.apply(this, arguments);
        try { ycbsDecorateDetail(claim); } catch (e) { /* mockup */ }
        return r;
    };
})();

function ycbsDecorateDetail(claim) {
    var box = document.getElementById('readOnlyClaimInfo');
    if (!box || !claim) return;
    var hasBs = (claim.files || []).some(function (f) { return f && f.isSupplement; }) || (claim.vanBanCanCu || []).some(function (v) { return v && v.isSupplement; });
    var diffs = claim.supplementDiff || [];
    if (!hasBs && !diffs.length && !claim.ycbsReceived) return;
    // Bảng tài liệu đính kèm hồ sơ (thẻ tệp theo thứ tự claim.files)
    var chips = [];
    box.querySelectorAll('div').forEach(function (dv) {
        if (dv.textContent.trim() === '' || !/BẢNG TÀI LIỆU ĐÍNH KÈM HỒ SƠ/.test(dv.textContent)) return;
        if (dv.children.length && /BẢNG TÀI LIỆU ĐÍNH KÈM HỒ SƠ/.test(dv.children[0].textContent) && dv.children.length > 1) chips = Array.prototype.slice.call(dv.children, 1);
    });
    (claim.files || []).forEach(function (f, i) {
        var ch = chips[i];
        if (ch && !ch.querySelector('.ycbs-tag')) { var sp = ch.querySelector('span'); (sp || ch).insertAdjacentHTML('afterend', ycbsTagHtml(f.isSupplement ? 'bs' : 'goc')); }
    });
    // Văn bản làm căn cứ yêu cầu bồi thường
    var vb = (claim.vanBanCanCu || []).filter(function (v) { return v && (v.name || v.file); });
    var vbRows = box.querySelectorAll('#readOnlyVanBanCanCu tbody tr');
    vb.forEach(function (v, i) {
        var tr = vbRows[i];
        if (tr && tr.cells[1] && !tr.cells[1].querySelector('.ycbs-tag')) tr.cells[1].insertAdjacentHTML('beforeend', ycbsTagHtml(v.isSupplement ? 'bs' : 'goc'));
    });
    // Trường đã cập nhật bổ sung (lần gần nhất của từng trường)
    var seen = {};
    diffs.slice().reverse().forEach(function (d) {
        if (seen[d.field]) return;
        seen[d.field] = 1;
        var f = YCBS_FIELDS.find(function (x) { return x.id === d.field; });
        if (!f) return;
        var host = null;
        if (f.row) {
            var trs = box.querySelectorAll('table.custom-table tbody tr');
            for (var k = 0; k < trs.length; k++) { var s = trs[k].querySelector('td strong'); if (s && s.textContent.trim().indexOf(f.row + '. ') === 0) { host = s; break; } }
        } else {
            var strongs = box.querySelectorAll('strong');
            for (var j = 0; j < strongs.length; j++) {
                var t = strongs[j].textContent.replace(/:\s*$/, '').trim();
                if (f.dt.indexOf(t) >= 0) { host = strongs[j]; break; }
            }
        }
        if (host && !(host.parentElement && host.parentElement.querySelector('.ycbs-diff'))) host.insertAdjacentHTML('afterend', ycbsDiffBadge(d.oldVal, d.at, d.by));
    });
}

// =====================================================================
// Khối chỉ đọc "Thông tin yêu cầu bổ sung hồ sơ" (màn Tiếp nhận / Xem chi tiết)
// [ycbs-vb] 09/12/2026: hiển thị "Văn bản yêu cầu bổ sung đã ký" (Xem file / Tải file) và chỉ bảng "Tài liệu ban hành kèm theo";
// vụ việc đã "Yêu cầu bổ sung" là đã duyệt xong nên không hiển thị "Tài liệu không ban hành kèm theo"
// (khối này chỉ hiển thị với người trình và Lãnh đạo cấp ký khi hồ sơ "Chờ duyệt").
// Nguồn tài liệu: lần yêu cầu bổ sung gần nhất (Ký ngoài: rejectionLog.attachments) -> phiếu trình Loại trình "Yêu cầu bổ sung" (Ký số: signDoc.attachments);
// tài liệu của phiếu trình chưa có phạm vi: tính là Tài liệu không ban hành kèm theo (cùng quy tắc btnn_tai_lieu_kem_theo.js);
// dữ liệu cũ chỉ có tên tệp (supplementFiles / files): tính là Tài liệu ban hành kèm theo.
// [ycbs-cd] 09/12/2026: hồ sơ "Chờ duyệt" Loại trình "Yêu cầu bổ sung": khối này hiển thị ở Tab 2 với thông tin đang trình ký
// (Người trình, Thời điểm trình, Văn bản yêu cầu bổ sung trình ký, Tài liệu ban hành kèm theo). Tab 2 không hiển thị
// "Tài liệu không ban hành kèm theo" và không hiển thị phần "Thông tin trình phê duyệt" (nội dung trình, cấp ký);
// Lãnh đạo xem các nội dung này ở màn Ký duyệt / Từ chối.
// =====================================================================
function ycbsRec(claim) { try { return typeof gqRecord === 'function' ? gqRecord(claim) : null; } catch (e) { return null; } }
function ycbsName(f) { return typeof f === 'string' ? f : (f && (f.name || (f.file && f.file.name))) || ''; }
// Văn bản yêu cầu bổ sung đã ký của lần yêu cầu bổ sung gần nhất: Ký ngoài (tệp tải lên) -> Ký số (tệp đã ký số) -> Phát hành -> dữ liệu mẫu
function ycbsSignedFile(claim, info, rec) {
    var rounds = (info && info.rounds) || [];
    var last = rounds[rounds.length - 1] || null;
    if (last && last.file) return ycbsName(last.file);
    var a = rec && rec.approval;
    if (a && a.kind === 'Yêu cầu bổ sung' && a.signDoc && (a.signDoc.signedFile || a.signDoc.file)) return a.signDoc.signedFile || a.signDoc.file;
    var hs = rec && Array.isArray(rec.supplementHistory) ? rec.supplementHistory : [];
    if (hs.length && hs[hs.length - 1].file) return hs[hs.length - 1].file;
    var pub = claim && claim.supplementPublish;
    if (pub && Array.isArray(pub.files) && pub.files.length) return ycbsName(pub.files[0]);
    if (claim && claim.supplementSignedFile) return claim.supplementSignedFile;
    return 'Thong_bao_yeu_cau_bo_sung_' + ((claim && (claim.code || claim.id)) || '') + '_da_ky.pdf';
}
function ycbsSupplementDocs(claim, info, signed) {
    var rounds = (info && info.rounds) || [];
    var last = rounds[rounds.length - 1] || null;
    var list;
    if (last && Array.isArray(last.attachments) && last.attachments.length) list = last.attachments;
    else {
        var rec = ycbsRec(claim), a = rec && rec.approval;
        if (a && a.kind === 'Yêu cầu bổ sung' && a.signDoc && Array.isArray(a.signDoc.attachments) && a.signDoc.attachments.length) list = a.signDoc.attachments;
        else list = ((info && info.files) || []).filter(function (n) { return n && n !== signed; }).map(function (n) { return { name: n, file: { id: '', name: n, size: '' }, scope: 'issued' }; });
    }
    // Chỉ Tài liệu ban hành kèm theo
    return list.filter(function (d) { return d && d.scope === 'issued'; });
}
// Phiếu trình Loại trình "Yêu cầu bổ sung" đang chờ Lãnh đạo ký duyệt (null: không phải)
function ycbsPendingRec(claim) {
    if (!claim || ycbsStatusOf(claim) !== 'Chờ duyệt') return null;
    var rec = ycbsRec(claim), a = rec && rec.approval;
    return rec && rec.status === 'Chờ duyệt' && a && a.kind === 'Yêu cầu bổ sung' ? rec : null;
}
function ycbsDraftName(rec) {
    var a = (rec && rec.approval) || {}, sd = a.signDoc || {}, d = a.draftDoc || {};
    return sd.file || (d.source === 'uploaded' ? d.uploadedName : d.generatedName) || d.uploadedName || d.generatedName || '';
}
function ycbsPendingHtml(claim, rec) {
    var W = window.BTNN_WF, a = rec.approval || {};
    var list = (a.signDoc && Array.isArray(a.signDoc.attachments) ? a.signDoc.attachments : []).filter(function (d) { return d && (d.name || (d.file && d.file.name)); });
    var issued = list.filter(function (d) { return d.scope === 'issued'; });
    var docsHtml = typeof tlktViewHtml === 'function' && issued.length ? tlktViewHtml(issued, { split: false, title: 'Tài liệu ban hành kèm theo' }) : '';
    var who = a.submittedBy && W && W.userName ? W.userName(a.submittedBy) : '';
    var draft = ycbsDraftName(rec);
    return '<div id="supplementRequestInfoBlock" class="supplement-request-info" data-mode="pending" style="background-color:#FEF3C7; border:1.5px solid #F59E0B; padding:16px; border-radius:var(--border-radius-md); margin-bottom:20px;">'
        + '<div style="font-weight:700; color:#B45309; margin-bottom:4px; font-size:14px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;"><i class="fa-solid fa-circle-question" style="color:#D97706; font-size:16px;"></i> THÔNG TIN YÊU CẦU BỔ SUNG HỒ SƠ</div>'
        + '<div style="font-size:12px; color:#92400E; margin-bottom:10px;">Yêu cầu bổ sung hồ sơ đang trình Lãnh đạo ký duyệt, chưa gửi người yêu cầu bồi thường.</div>'
        + '<div style="font-size:12.5px; background:white; padding:12px; border-radius:4px; border:1px solid #FDE68A; line-height:1.6;">'
        + '<div style="margin-bottom:8px;"><strong style="color:#9A3412;">Nội dung yêu cầu bổ sung:</strong><div style="color:#1F2937; white-space:pre-line;">' + ycbsEsc(a.reason || '--') + '</div></div>'
        + '<div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px 16px; border-top:1px dashed #e2e8f0; padding-top:8px;">'
        + '<div><strong style="color:#475569;">Người trình:</strong><br><span style="font-weight:600;">' + ycbsEsc(who || '--') + '</span></div>'
        + '<div><strong style="color:#475569;">Thời điểm trình:</strong><br><span style="font-weight:600;">' + ycbsEsc(kqbsTg(a.submittedAt) || '--') + '</span></div>'
        + (draft ? ycbsSignedHtml(claim, draft, 'Văn bản yêu cầu bổ sung trình ký') : '') + '</div>'
        + (docsHtml ? '<div class="ycbs-tlkt" style="margin-top:8px;">' + docsHtml + '</div>' : '')
        + '</div></div>';
}
// Dữ liệu mẫu cũ (BT-2026-608, BT-2026-611): phiếu trình Yêu cầu bổ sung chỉ có 01 tài liệu chưa phân loại -> 02 tài liệu theo phạm vi
function ycbsSeedScopeFix() {
    var W = window.BTNN_WF;
    if (!W || typeof W.loadRecords !== 'function' || typeof W.saveRecords !== 'function') return;
    var all = W.loadRecords() || [], changed = false;
    all.forEach(function (r) {
        var a = r && r.approval, sd = a && a.signDoc, l = sd && sd.attachments;
        if (!a || a.kind !== 'Yêu cầu bổ sung' || ['BT-2026-608', 'BT-2026-611'].indexOf(r.code) < 0) return;
        if (!Array.isArray(l) || l.length !== 1 || l[0].scope || l[0].name !== 'Tài liệu đính kèm phiếu trình') return;
        sd.attachments = ycbsSeedAttachments(r.code);
        changed = true;
    });
    if (changed) W.saveRecords(all);
}
function ycbsSeedAttachments(code) {
    return [
        { name: 'Danh mục giấy tờ, tài liệu cần bổ sung', file: { id: '', name: 'Danh_muc_tai_lieu_can_bo_sung_' + code + '.pdf', size: '96 KB' }, scope: 'issued' },
        { name: 'Phiếu đề xuất yêu cầu bổ sung hồ sơ', file: { id: '', name: 'Phieu_de_xuat_yeu_cau_bo_sung_' + code + '.pdf', size: '164 KB' }, scope: 'internal' }
    ];
}
window.ycbsSignedAct = function (id, act) {
    var c = ycbsClaim(id);
    if (!c) return;
    var pr = ycbsPendingRec(c);
    var name = pr ? ycbsDraftName(pr) : ycbsSignedFile(c, getClaimSupplementRequestInfo(c), ycbsRec(c));
    var meta = { id: '', name: name, size: '' };
    if (act === 'tai') {
        if (typeof tlktDownloadFile === 'function') tlktDownloadFile(meta, function (ok) { if (!ok && typeof showToast === 'function') showToast('Tải xuống tệp [' + name + '] (giả lập).', 'info'); }, { mau: true, title: 'Văn bản yêu cầu bổ sung' });
    } else if (typeof tlktOpenFile === 'function') tlktOpenFile(meta, 'Văn bản yêu cầu bổ sung');
    else if (typeof showToast === 'function') showToast('Đang mở file ' + name + '...', 'info');
};
function ycbsSignedHtml(claim, name, label) {
    if (typeof tlktCss === 'function') tlktCss();
    var icon = /\.pdf$/i.test(name) ? 'fa-solid fa-file-pdf' : (/\.docx?$/i.test(name) ? 'fa-solid fa-file-word' : 'fa-solid fa-file');
    var color = /\.pdf$/i.test(name) ? '#ef4444' : (/\.docx?$/i.test(name) ? '#2563eb' : '#64748b');
    var id = ycbsEsc(claim.id);
    return '<div class="ycbs-signed" style="grid-column:1 / -1; border-top:1px dashed #e2e8f0; padding-top:8px;"><strong style="color:#475569;">' + ycbsEsc(label || 'Văn bản yêu cầu bổ sung đã ký') + ':</strong>'
        + '<div style="display:flex; align-items:center; gap:8px; margin-top:4px; flex-wrap:wrap;"><i class="' + icon + '" style="color:' + color + ';"></i>'
        + '<span style="font-weight:600; color:#1F2937; word-break:break-all;">' + ycbsEsc(name) + '</span>'
        + '<span class="tlkt-acts"><button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Xem file" aria-label="Xem file" onclick="ycbsSignedAct(\'' + id + '\',\'xem\')"><i class="fa-solid fa-eye"></i></button>'
        + '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Tải file" aria-label="Tải file" onclick="ycbsSignedAct(\'' + id + '\',\'tai\')"><i class="fa-solid fa-download"></i></button></span></div></div>';
}
(function () {
    if (typeof window.renderSupplementRequestInfoHtml !== 'function' || typeof window.getClaimSupplementRequestInfo !== 'function') return;
    window.renderSupplementRequestInfoHtml = function (claim, mode) {
        if (!claim || ycbsStatusOf(claim) !== YCBS_ST) return '';
        var info = getClaimSupplementRequestInfo(claim);
        var signed = ycbsSignedFile(claim, info, ycbsRec(claim));
        var docs = ycbsSupplementDocs(claim, info, signed);
        var docsHtml = typeof tlktViewHtml === 'function' ? tlktViewHtml(docs, { split: false, title: 'Tài liệu ban hành kèm theo' }) : '';
        var earlier = info.rounds.length > 1
            ? '<div style="margin-top:10px; border-top:1px dashed #FDE68A; padding-top:8px;"><strong style="color:#9A3412;">Các lần yêu cầu bổ sung trước:</strong><ol style="margin:4px 0 0; padding-left:18px;">'
              + info.rounds.slice(0, -1).map(function (r) { return '<li>' + ycbsEsc(r.date || '--') + ' - ' + ycbsEsc(r.officer || '--') + ': ' + ycbsEsc(r.reason || '--') + '</li>'; }).join('') + '</ol></div>'
            : '';
        var hint = mode === 'form'
            ? 'Thông tin chỉ đọc. Đối chiếu nội dung đã yêu cầu bổ sung với hồ sơ người yêu cầu bồi thường đã bổ sung trước khi lưu tiếp nhận.'
            : 'Thông tin chỉ đọc về yêu cầu bổ sung hồ sơ đã gửi người yêu cầu bồi thường.';
        return '<div id="supplementRequestInfoBlock" class="supplement-request-info" data-mode="' + (mode || 'detail') + '" style="background-color:#FEF3C7; border:1.5px solid #F59E0B; padding:16px; border-radius:var(--border-radius-md); margin-bottom:20px;">'
            + '<div style="font-weight:700; color:#B45309; margin-bottom:4px; font-size:14px; display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-circle-question" style="color:#D97706; font-size:16px;"></i> THÔNG TIN YÊU CẦU BỔ SUNG HỒ SƠ</div>'
            + '<div style="font-size:12px; color:#92400E; margin-bottom:10px;">' + hint + '</div>'
            + '<div style="font-size:12.5px; background:white; padding:12px; border-radius:4px; border:1px solid #FDE68A; line-height:1.6;">'
            + '<div style="margin-bottom:8px;"><strong style="color:#9A3412;">Nội dung yêu cầu bổ sung:</strong><div style="color:#1F2937; white-space:pre-line;">' + ycbsEsc(info.content || '--') + '</div></div>'
            + '<div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:10px 16px; border-top:1px dashed #e2e8f0; padding-top:8px;">'
            + '<div><strong style="color:#475569;">Người yêu cầu bổ sung:</strong><br><span style="font-weight:600;">' + ycbsEsc(info.officer || '--') + '</span></div>'
            + '<div><strong style="color:#475569;">Thời điểm yêu cầu bổ sung:</strong><br><span style="font-weight:600;">' + ycbsEsc(info.date || '--') + '</span></div>'
            + ycbsSignedHtml(claim, signed) + '</div>'
            + (docsHtml ? '<div class="ycbs-tlkt" style="margin-top:8px;">' + docsHtml + '</div>' : '')
            + earlier + '</div></div>';
    };
})();

// =====================================================================
// [kqbs] 09/12/2026: Cập nhật kết quả bổ sung (theo Dev)
// - Màn Xem chi tiết, vụ việc "Yêu cầu bổ sung": nút "Cập nhật kết quả bổ sung" (sau "Không thụ lý"), cùng điều kiện hiển thị với "Tiếp nhận"
//   -> MH03 chế độ cập nhật (showCaseDetail(id, true, 'kqbosung')): mở Tab Chi tiết giải quyết bồi thường, thanh nút "Hoàn thành bổ sung" / "Hủy bỏ".
// - Tab Chi tiết giải quyết bồi thường, khối "Lịch sử Yêu cầu bổ sung hồ sơ bồi thường":
//   + Khối vàng "Thông tin yêu cầu bổ sung hồ sơ" (chuyển từ Tab Thông tin hồ sơ vụ việc), chỉ khi vụ việc "Yêu cầu bổ sung".
//   + Khối "Cập nhật kết quả bổ sung" (chế độ cập nhật): "Nhập kết quả bổ sung" (không bắt buộc), "Tài liệu bổ sung" (bắt buộc, bảng Tài liệu đính kèm chuẩn).
//   + [kqbs-lan] "Lịch sử bổ sung": mỗi lần "Hoàn thành bổ sung" 01 khối (mới nhất trên cùng): Kết quả bổ sung (khi có nhập), Tài liệu bổ sung.
// - Hoàn thành bổ sung: thêm 01 lần bổ sung mới (claim.bosungKetQua, không ghi đè lần trước), giữ trạng thái "Yêu cầu bổ sung", ghi Lịch sử xử lý;
//   lần mở sau khối Cập nhật kết quả bổ sung để trống.
// =====================================================================
var KQBS_ACT = 'kqbosung';
var KQBS_PEOPLE = 'Người dân bổ sung'; // dòng cũ ghi khi Tiếp nhận hồ sơ bổ sung (dữ liệu cũ trong localStorage): không hiển thị
function kqbsIsEdit() {
    return typeof isDetailEditMode !== 'undefined' && !!isDetailEditMode && typeof activeDetailActionType !== 'undefined' && activeDetailActionType === KQBS_ACT;
}
function kqbsLogs(c) { return (Array.isArray(c && c.bosungLogs) ? c.bosungLogs : []).filter(function (l) { return l && l.sender !== KQBS_PEOPLE; }); }
// Các lần bổ sung theo thứ tự thời gian: dữ liệu cũ (kết quả gắn vào lần yêu cầu bổ sung, bosungLogs[].ketQua) trước, rồi claim.bosungKetQua
function kqbsEntries(c) {
    var list = [];
    kqbsLogs(c).forEach(function (l) { if (l.ketQua) list.push(Object.assign({ reqDate: l.date }, l.ketQua)); });
    return list.concat(Array.isArray(c && c.bosungKetQua) ? c.bosungKetQua.filter(Boolean) : []);
}

function kqbsEditHtml() {
    return '<div id="kqbsEditBlock" class="kqbs-edit" style="background:#fff; border:1px solid var(--border-color); border-radius:8px; padding:16px; margin-bottom:16px;">'
        + '<div style="font-weight:700; color:var(--primary-color); font-size:13.5px; border-bottom:2px solid #F1F5F9; padding-bottom:8px; margin-bottom:12px;"><i class="fa-solid fa-file-circle-check"></i> CẬP NHẬT KẾT QUẢ BỔ SUNG</div>'
        + '<div class="form-group" style="margin-bottom:14px;"><label class="form-label" for="kqbsContent" style="font-weight:600;">Nhập kết quả bổ sung</label>'
        + '<textarea class="form-control" id="kqbsContent" rows="3" maxlength="2000" placeholder="Nhập kết quả bổ sung" style="font-family:inherit;"></textarea></div>'
        + '<div id="kqbsTlkt"></div></div>';
}
// [kqbs-ls] 09/12/2026: tiêu đề "Lịch sử bổ sung" bấm để thu gọn / mở rộng cả khối (mặc định mở rộng).
// [kqbs-lan] 09/12/2026: "Lịch sử bổ sung", mỗi lần bổ sung 01 khối: đầu khối Lần N (chỉ khi từ 02 lần), Thời điểm bổ sung, Cán bộ cập nhật,
// Theo yêu cầu bổ sung ngày (chỉ khi vụ việc từ 02 lần yêu cầu bổ sung); thân khối Kết quả bổ sung (chỉ khi có nhập), bảng Tài liệu bổ sung
function kqbsCss() {
    if (document.getElementById('kqbsStyle')) return;
    var st = document.createElement('style');
    st.id = 'kqbsStyle';
    st.textContent = [
        '.kqbs-list-title { display:flex; align-items:center; gap:8px; font-weight:700; color:#1E293B; font-size:13.5px; margin:4px 0 10px; }',
        '.kqbs-list-title i { color:var(--primary-color); }',
        '.kqbs-count { font-weight:600; font-size:11.5px; color:#475569; background:#F1F5F9; border:1px solid #E2E8F0; border-radius:999px; padding:1px 9px; }',
        '.kqbs-card { border:1px solid #E2E8F0; border-radius:10px; background:#fff; margin-bottom:12px; overflow:hidden; box-shadow:0 1px 2px rgba(15,23,42,.05); }',
        '.kqbs-card-head { display:flex; align-items:center; flex-wrap:wrap; gap:8px 20px; padding:9px 14px; background:#F8FAFC; border-bottom:1px solid #E2E8F0; font-size:12.5px; color:#64748B; }',
        '.kqbs-lan { font-weight:700; color:var(--primary-color); background:#EFF6FF; border:1px solid #BFDBFE; border-radius:6px; padding:2px 10px; font-size:12px; }',
        '.kqbs-meta i { color:#94A3B8; margin-right:5px; }',
        '.kqbs-meta b { color:#1E293B; font-weight:600; }',
        '.kqbs-tag { margin-left:auto; font-size:11.5px; font-weight:600; border-radius:999px; padding:2px 10px; white-space:nowrap; }',
        '.kqbs-tag.done { color:#047857; background:#ECFDF5; border:1px solid #A7F3D0; }',
        '.kqbs-tag.wait { color:#B45309; background:#FFFBEB; border:1px solid #FDE68A; }',
        '.kqbs-card-body { padding:12px 14px 14px; font-size:12.5px; }',
        '.kqbs-lbl { font-weight:600; color:#475569; margin-bottom:3px; }',
        '.kqbs-val { color:#1F2937; white-space:pre-line; line-height:1.55; }',
        '.kqbs-kq { margin-top:12px; border:1px solid #D1FAE5; border-left:3px solid #10B981; border-radius:8px; background:#F7FDFA; padding:10px 12px 12px; }',
        '.kqbs-kq-head { display:flex; align-items:center; flex-wrap:wrap; gap:4px 14px; margin-bottom:8px; }',
        '.kqbs-kq-title { font-weight:700; color:#065F46; font-size:12.5px; }',
        '.kqbs-kq-title i { margin-right:5px; }',
        '.kqbs-kq-at { color:#64748B; font-size:11.5px; }',
        '.kqbs-kq-at i { color:#94A3B8; margin-right:4px; }',
        '.kqbs-kq-text { background:#fff; border:1px solid #E2E8F0; border-radius:6px; padding:8px 10px; margin-bottom:10px; }',
        '.kqbs-kq .tlkt-view { margin-bottom:0; }',
        '.kqbs-none { margin-top:10px; color:#94A3B8; font-style:italic; }',
        '.kqbs-card-body > .tlkt-view-box { margin-bottom:0; }',
        '.kqbs-empty { font-size:12.5px; color:#94A3B8; font-style:italic; padding:4px 0 8px; }',
        '.kqbs-ls-head { cursor:pointer; user-select:none; padding:8px 12px; border:1px solid #E2E8F0; border-radius:8px; background:#F8FAFC; }',
        '.kqbs-ls-head:hover { background:#F1F5F9; }',
        '.kqbs-ls-head:focus-visible { outline:2px solid var(--primary-color); outline-offset:2px; }',
        '.kqbs-ls-head .kqbs-chev { margin-left:auto; color:#64748B; transition:transform .2s; }',
        '.kqbs-ls.is-closed .kqbs-chev { transform:rotate(-90deg); }',
        '.kqbs-ls.is-closed .kqbs-ls-head { margin-bottom:0; }',
        '.kqbs-ls.is-closed .kqbs-ls-body { display:none; }'
    ].join('\n');
    document.head.appendChild(st);
}
// Thời điểm "HH:mm dd/mm/yyyy" (BTNN_WF.nowText) -> "dd/mm/yyyy HH:mm"
function kqbsTg(v) { var t = String(v || '').trim(), m = t.match(/^(\d{1,2}:\d{2})\s+(\d{1,2}\/\d{1,2}\/\d{4})$/); return m ? m[2] + ' ' + m[1] : t; }
// [kqbs-ls] Thu gọn / mở rộng khối Lịch sử bổ sung: mặc định mở rộng; trạng thái nhớ theo vụ việc trong phiên làm việc
var kqbsLsClosed = {};
window.kqbsToggleLs = function (head, ev) {
    if (ev && ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return;
    if (ev && ev.type === 'keydown') ev.preventDefault();
    var box = head && head.closest('.kqbs-ls');
    if (!box) return;
    var closed = !box.classList.contains('is-closed');
    box.classList.toggle('is-closed', closed);
    head.setAttribute('aria-expanded', closed ? 'false' : 'true');
    head.title = closed ? 'Mở rộng' : 'Thu gọn';
    if (box.dataset.claim) kqbsLsClosed[box.dataset.claim] = closed;
};
function kqbsLogsHtml(c) {
    kqbsCss();
    var list = kqbsEntries(c), n = list.length;
    var nhieuYc = kqbsLogs(c).length > 1 || ((typeof getClaimSupplementRequestInfo === 'function' ? (getClaimSupplementRequestInfo(c) || {}).rounds : null) || []).length > 1;
    var closed = !!(c && kqbsLsClosed[c.id]);
    var title = '<div class="kqbs-list-title kqbs-ls-head" role="button" tabindex="0" aria-expanded="' + (closed ? 'false' : 'true') + '" title="' + (closed ? 'Mở rộng' : 'Thu gọn') + '"'
        + ' onclick="kqbsToggleLs(this, event)" onkeydown="kqbsToggleLs(this, event)"><i class="fa-solid fa-clock-rotate-left"></i> Lịch sử bổ sung'
        + (n > 1 ? ' <span class="kqbs-count">' + n + '</span>' : '') + '<i class="fa-solid fa-chevron-down kqbs-chev" aria-hidden="true"></i></div>';
    var wrap = function (body) { return '<div class="kqbs-ls' + (closed ? ' is-closed' : '') + '" data-claim="' + ycbsEsc(c && c.id) + '">' + title + '<div class="kqbs-ls-body">' + body + '</div></div>'; };
    if (!n) return wrap('<div class="kqbs-empty">Chưa có lần bổ sung</div>');
    return wrap(list.slice().reverse().map(function (e, i) {
        var text = String(e.content || '').trim();
        var docs = typeof tlktViewHtml === 'function' ? tlktViewHtml(e.files || [], { split: false, title: 'Tài liệu bổ sung' }) : '';
        return '<div class="kqbs-card kqbs-log">'
            + '<div class="kqbs-card-head">'
            + (n > 1 ? '<span class="kqbs-lan">Lần ' + (n - i) + '</span>' : '')
            + '<span class="kqbs-meta"><i class="fa-regular fa-clock"></i>Thời điểm bổ sung: <b>' + ycbsEsc(kqbsTg(e.at) || '--') + '</b></span>'
            + '<span class="kqbs-meta"><i class="fa-solid fa-user-pen"></i>Cán bộ cập nhật: <b>' + ycbsEsc(e.by || '--') + '</b></span>'
            + (nhieuYc && e.reqDate ? '<span class="kqbs-meta"><i class="fa-regular fa-calendar-days"></i>Theo yêu cầu bổ sung ngày: <b>' + ycbsEsc(String(e.reqDate).split(' ')[0]) + '</b></span>' : '')
            + '</div>'
            + '<div class="kqbs-card-body">'
            + (text ? '<div class="kqbs-lbl">Kết quả bổ sung</div><div class="kqbs-val kqbs-kq-text">' + ycbsEsc(text) + '</div>' : '')
            + docs
            + '</div></div>';
    }).join(''));
}
function kqbsRender(claim) {
    var read = document.getElementById('bosungReadBlock');
    if (!read || !claim) return;
    var oldEdit = document.getElementById('bosungEditBlock');
    if (oldEdit) oldEdit.style.display = 'none';
    var isYcbs = ycbsStatusOf(claim) === YCBS_ST;
    var pending = ycbsPendingRec(claim);
    if (pending) {
        // [ycbs-cd] Chờ duyệt: khối Thông tin yêu cầu bổ sung hồ sơ đang trình ký; Lịch sử bổ sung chỉ khi đã có lần bổ sung trước
        read.innerHTML = ycbsPendingHtml(claim, pending) + (kqbsEntries(claim).length ? kqbsLogsHtml(claim) : '');
        ycbsShowBosungAcc(true);
        return;
    }
    var isEdit = isYcbs && kqbsIsEdit();
    var info = isYcbs && typeof renderSupplementRequestInfoHtml === 'function' ? renderSupplementRequestInfoHtml(claim, 'detail') : '';
    read.innerHTML = info + (isEdit ? kqbsEditHtml() : '') + kqbsLogsHtml(claim);
    if (!isEdit) return;
    // Mỗi lần cập nhật là 01 lần bổ sung mới: khối nhập luôn để trống
    var ta = document.getElementById('kqbsContent');
    if (ta) ta.value = '';
    if (typeof tlktMount === 'function') tlktMount('kqbs', 'kqbsTlkt', { split: false, noLeader: true, noHint: true, required: true, title: 'Tài liệu bổ sung', secClass: '', rows: [] });
}
// Hiện khối Lịch sử Yêu cầu bổ sung hồ sơ bồi thường và đánh số lại các khối của Tab 2
// only: hồ sơ Chờ duyệt Loại trình "Yêu cầu bổ sung" (chưa cử người giải quyết): Tab 2 chỉ còn khối này
function ycbsShowBosungAcc(only) {
    var h = document.getElementById('accHead_bosung'), it = h && h.closest('.accordion-item');
    if (!it) return;
    it.style.display = 'block';
    var n = 1;
    document.querySelectorAll('#detailSubTabKqXl > .accordion-item').forEach(function (x) {
        if (only && x !== it) x.style.display = 'none';
        if (x.style.display === 'none') return;
        var sp = x.querySelector('.accordion-header > span');
        if (sp) sp.textContent = (n++) + '. ' + sp.textContent.replace(/^\s*\d+\.\s*/, '');
    });
}
// noScroll: mở mặc định khi Xem chi tiết (không cuộn, giữ đầu màn hình)
function kqbsOpenTab2(focusEdit, noScroll) {
    var t2 = document.getElementById('detailTab2Btn');
    if (t2) t2.style.display = 'inline-block';
    if (typeof switchDetailTab === 'function') switchDetailTab('xu-ly');
    if (typeof forceOpenAccordion === 'function') forceOpenAccordion('bosung');
    var t = noScroll ? null : document.getElementById(focusEdit ? 'kqbsEditBlock' : 'accHead_bosung');
    if (t && t.scrollIntoView) t.scrollIntoView({ block: 'start' });
    var ta = focusEdit && document.getElementById('kqbsContent');
    if (ta) { try { ta.focus({ preventScroll: true }); } catch (e) { /* mockup */ } }
}
// Hoàn thành bổ sung: Tài liệu bổ sung bắt buộc (dòng đủ tên + tệp); Nhập kết quả bổ sung không bắt buộc
function kqbsSubmit() {
    var c = ycbsClaim(typeof selectedClaimId !== 'undefined' ? selectedClaimId : '');
    if (!c || ycbsStatusOf(c) !== YCBS_ST) return;
    if (typeof tlktValidate === 'function' && !tlktValidate('kqbs')) {
        var host = document.getElementById('kqbsTlkt');
        if (host && host.scrollIntoView && !(document.activeElement && host.contains(document.activeElement))) host.scrollIntoView({ block: 'center' });
        return;
    }
    var ta = document.getElementById('kqbsContent');
    var content = ta ? String(ta.value || '').trim() : '';
    var files = typeof tlktGet === 'function' ? tlktGet('kqbs') : [];
    var info = typeof getClaimSupplementRequestInfo === 'function' ? (getClaimSupplementRequestInfo(c) || {}) : {};
    var at = ycbsNow(), by = ycbsOfficer();
    if (!Array.isArray(c.bosungKetQua)) c.bosungKetQua = [];
    c.bosungKetQua.push({ content: content, files: files, at: at, by: by, reqDate: info.date || '' });
    var lan = kqbsEntries(c).length;
    if (!Array.isArray(c.timeline)) c.timeline = [];
    c.timeline.push({
        title: 'Cập nhật kết quả bổ sung',
        date: at,
        desc: 'Cán bộ ' + (by || '') + ' hoàn thành bổ sung' + (lan > 1 ? ' lần ' + lan : '') + ': ' + files.length + ' tài liệu bổ sung' + (content ? '; kết quả bổ sung: ' + content.replace(/[.\s]+$/, '') : '') + '. Vụ việc giữ trạng thái Yêu cầu bổ sung.',
        status: 'completed'
    });
    if (typeof saveClaimsToLocal === 'function') saveClaimsToLocal();
    if (typeof showToast === 'function') showToast('Cập nhật dữ liệu thành công.', 'success');
    showCaseDetail(c.id, false);
    setTimeout(function () { kqbsOpenTab2(false); }, 0);
}
(function () {
    try { ycbsSeedScopeFix(); } catch (e) { console.warn('[ycbs-cd] seed', e); }
    // [ycbs-cd] Hồ sơ Chờ duyệt Loại trình "Yêu cầu bổ sung": bỏ phần "Thông tin trình phê duyệt" (phần cuối của khối gqWfInfoBox)
    var oWf = window.gqWfInfoHtml;
    if (typeof oWf === 'function') window.gqWfInfoHtml = function (claim) {
        var html = oWf.apply(this, arguments);
        if (!html || !ycbsPendingRec(claim)) return html;
        var tp = document.createElement('template');
        tp.innerHTML = html;
        var box = tp.content.getElementById('gqWfInfoBox');
        var ic = box && box.querySelector(':scope > h4 > i.fa-sitemap');
        if (!ic) return html;
        var h = ic.parentElement;
        while (h.nextSibling) h.parentNode.removeChild(h.nextSibling);
        h.parentNode.removeChild(h);
        if (!box.children.length) box.parentNode.removeChild(box);
        return tp.innerHTML;
    };
    // Khối Lịch sử Yêu cầu bổ sung hồ sơ bồi thường (Tab 2)
    var oRa = window.renderAccordions;
    if (typeof oRa === 'function') window.renderAccordions = function (claim) {
        var r = oRa.apply(this, arguments);
        try { kqbsRender(claim); } catch (e) { console.warn('[kqbs] render', e); }
        return r;
    };
    // Thanh nút màn Xem chi tiết / chế độ cập nhật
    var oBar = window.gqldDetailBar;
    if (typeof oBar === 'function') window.gqldDetailBar = function (claim, currentRole, currentOfficer, closeBtnHtml, cancelBtnHtml) {
        if (claim && kqbsIsEdit() && ycbsStatusOf(claim) === YCBS_ST) {
            return '<button class="btn btn-success" id="kqbsDoneBtn" data-action="kqbs-done" onclick="kqbsSubmit()"><i class="fa-solid fa-circle-check"></i> Hoàn thành bổ sung</button>' + (cancelBtnHtml || '');
        }
        var html = oBar.apply(this, arguments);
        if (typeof html === 'string' && claim && !(typeof isDetailEditMode !== 'undefined' && isDetailEditMode)
            && ycbsStatusOf(claim) === YCBS_ST && html.indexOf('data-action="accept"') >= 0 && html.indexOf('data-action="kqbs"') < 0) {
            var btn = '<button class="btn btn-outline-primary" data-action="kqbs" onclick="showCaseDetail(\'' + claim.id + '\', true, \'' + KQBS_ACT + '\')"><i class="fa-solid fa-file-circle-check"></i> Cập nhật kết quả bổ sung</button>';
            var k = closeBtnHtml ? html.lastIndexOf(closeBtnHtml) : -1;
            html = k >= 0 ? html.slice(0, k) + btn + html.slice(k) : html + btn;
        }
        return html;
    };
    // Chế độ cập nhật kết quả bổ sung: mở Tab 2, cuộn tới khối Cập nhật kết quả bổ sung (sau xử lý hiển thị Tab 2 của các script khác)
    // [kqbs-tab2] 09/12/2026: Xem chi tiết vụ việc "Yêu cầu bổ sung": mặc định mở Tab Chi tiết giải quyết bồi thường, khối Lịch sử Yêu cầu bổ sung mở rộng
    var oScd = window.showCaseDetail;
    if (typeof oScd === 'function') window.showCaseDetail = function (id, editMode, actionType) {
        var r = oScd.apply(this, arguments);
        if (editMode && actionType === KQBS_ACT) setTimeout(function () { kqbsOpenTab2(true); }, 0);
        else if (!editMode) {
            var c = ycbsClaim(id);
            if (c && ycbsStatusOf(c) === YCBS_ST) setTimeout(function () { kqbsOpenTab2(false, true); }, 0);
            // [ycbs-cd] Chờ duyệt Loại trình Yêu cầu bổ sung: hiện khối Lịch sử Yêu cầu bổ sung (sau xử lý ẩn khối theo bước của các script khác)
            else if (c && ycbsPendingRec(c)) setTimeout(function () { ycbsShowBosungAcc(true); kqbsOpenTab2(false, true); }, 0);
        }
        return r;
    };
})();
