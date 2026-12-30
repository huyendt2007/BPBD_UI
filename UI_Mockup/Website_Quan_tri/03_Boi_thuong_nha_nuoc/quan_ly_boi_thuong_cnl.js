/*
 * [cnl] Cử người phục hồi danh dự tách riêng và Cử lại người giải quyết bồi thường - Giải quyết yêu cầu bồi thường (prefix cnl)
 * Căn cứ: SRS Giải quyết YCBT, 05_Phan_quyen_he_thong_BTNN mục 5.3 STT 1, 9, 9a - 9d, 18, 20; 06_Bang_chuyen_trang_thai_BTNN mục 5 bước 2, 7, 10, 24, 34 - 36.
 * A. Vụ việc Chỉ yêu cầu phục hồi danh dự: ban hành Thông báo thụ lý (Ký số cấp cuối hoặc Ký ngoài) -> "Cử người phục hồi danh dự" (luồng PHDD_ASSIGN có sẵn),
 *    không ra Quyết định cử người giải quyết bồi thường; Khối Tiếp nhận và Thụ lý hiện Cán bộ thực hiện phục hồi danh dự (chủ trì, phối hợp).
 * B. Popup Cử người giải quyết bồi thường: vụ việc Yêu cầu cả hai có thêm lưới "Danh sách cán bộ thực hiện phục hồi danh dự" (không phân biệt chủ trì, không vào Mẫu 06/BTNN).
 * C. MH04: Khối Tiếp nhận và Thụ lý thêm lưới Cán bộ thực hiện phục hồi danh dự; Khối Thông tin xử lý và trình duyệt hiện danh sách cán bộ của phiếu trình
 *    Cử người / Cử lại; khối "Quyết định cử người giải quyết bồi thường trước đây" (Nguồn).
 * D. Tách tác vụ: Danh sách cán bộ giải quyết bồi thường làm nhánh tiền, Danh sách cán bộ thực hiện phục hồi danh dự làm nhánh Phục hồi danh dự; tab theo nhánh của từng người.
 * E. Cử lại người giải quyết bồi thường: Lãnh đạo đơn vị bấm "Cử lại người giải quyết bồi thường" (tab Đã xử lý) -> Phân công / Chuyển chuyên viên -> cán bộ trình Quyết định cử lại
 *    (Popup Cử người giải quyết bồi thường, tiêu đề CỬ LẠI NGƯỜI GIẢI QUYẾT BỒI THƯỜNG) -> Lãnh đạo ký -> thay danh sách cán bộ giải quyết bồi thường.
 * G. Cán bộ cũ: Lựa chọn Giải quyết lại YCBT -> không thấy hồ sơ; Tiếp tục giải quyết YCBT -> Chờ xử lý (chỉ Lưu) tới khi ban hành, sau đó Đã xử lý (chỉ xem).
 * Dữ liệu mẫu BT-2026-640 .. BT-2026-651 gắn cán bộ mẫu Nguyễn Văn Chuyên Viên (CB1, tài khoản luồng canbonv).
 * Lõi luồng: btnn_luong_xu_ly.js (canCuNguoiLai, CULAI_ASSIGN, applyCuLai, applyPhddOfficers...). Đặt sau mọi script của trang (sau quan_ly_boi_thuong_mh04.js).
 */
var CNL_KIND = 'Cử lại người giải quyết bồi thường';
var CNL_ST = CNL_KIND;
var CNL_PHDD_ST = 'Cử người phục hồi danh dự';
var CNL_CNG_KIND = 'Cử người giải quyết bồi thường';
var CNL_OPT1 = 'Giải quyết lại yêu cầu bồi thường';
var CNL_OPT2 = 'Tiếp tục giải quyết yêu cầu bồi thường';
var CNL_OPT_DESC = {};
CNL_OPT_DESC[CNL_OPT1] = 'Cán bộ cũ dừng xử lý ngay; sau khi ban hành, vụ việc giải quyết lại từ Xác minh thiệt hại.';
CNL_OPT_DESC[CNL_OPT2] = 'Cán bộ được cử giải quyết lại sẽ tiếp tục từ bước đang xử lý.';
var CNL_GQ_END = ['Hoàn thành', 'Đình chỉ giải quyết', 'Dừng giải quyết', 'Đã chuyển CQGQBT'];
var CNL_PH_END = ['Hoàn thành', 'Từ chối phục hồi danh dự'];
var CNL_CB1 = { id: 'canbonv', name: 'Nguyễn Văn Chuyên Viên' };
var CNL_REQ = 'Đây là trường bắt buộc';
var CNL_CONTENT = 'Kính trình Lãnh đạo xem xét, ký duyệt Quyết định cử lại người giải quyết bồi thường.';
var CNL_MAX = 2000;

function cnlW() { return typeof gqW === 'function' ? gqW() : (window.BTNN_WF || null); }
function cnlE(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function cnlEl(id) { return document.getElementById(id); }
function cnlNorm(s) { return typeof normalizeStatusText === 'function' ? normalizeStatusText(s || '') : String(s || '').toLowerCase().trim(); }
function cnlRec(c) { try { return c && typeof gqRecord === 'function' ? gqRecord(c) : null; } catch (e) { return null; } }
function cnlKind(c) { return typeof claimRequestKind === 'function' ? claimRequestKind(c) : (c && c.requestType) || 'money'; }
function cnlIsCdpd(c) { return typeof cdpdIs === 'function' ? cdpdIs(c) : !!(c && c.cdpd); }
function cnlBranchSt(c) { return typeof gqBranchStatus === 'function' ? gqBranchStatus(c) : canonicalClaimStatus(c.status); }
function cnlToday() { return new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
function cnlDate(at) { var m = /(\d{2}\/\d{2}\/\d{4})/.exec(String(at || '')); return m ? m[1] : cnlToday(); }
function cnlRole() { return typeof getCurrentSimulatedRole === 'function' ? getCurrentSimulatedRole() : 'chuyen-vien'; }
function cnlOfficer() { return typeof getCurrentSimulatedOfficer === 'function' ? getCurrentSimulatedOfficer() : ''; }
function cnlLeader() { return typeof gqLeaderId === 'function' ? gqLeaderId() : ''; }
function cnlClaimById(id) { return (typeof claimsList !== 'undefined' ? claimsList : []).find(function (c) { return c && c.id === id; }) || null; }
// Tài khoản luồng của người dùng giả lập: tài khoản cùng họ tên; cán bộ mẫu CB1 dùng tài khoản luồng canbonv
function cnlUid(officer) {
    var W = cnlW();
    if (!W || !officer) return '';
    if (cnlNorm(officer) === cnlNorm(CNL_CB1.name)) return CNL_CB1.id;
    var u = (W.USERS || []).find(function (x) { return x.name === officer; });
    return u ? u.id : '';
}
// Họ tên hiển thị của tài khoản (canbonv của dữ liệu mẫu hiển thị theo tên cán bộ mẫu CB1 khi hồ sơ ghi nhận như vậy)
function cnlUserName(uid, c) {
    var W = cnlW();
    if (!uid || !W) return '';
    if (uid === CNL_CB1.id && c && c.cnlCb1) return CNL_CB1.name;
    return W.userName(uid);
}
// 01 dòng danh sách cán bộ là người dùng giả lập: dòng có tài khoản so theo tài khoản; dòng không tài khoản so theo họ tên (CB1 tương đương canbonv)
function cnlRowIsMe(o, officer) {
    if (!o || !officer) return false;
    var uid = cnlUid(officer);
    if (o.userId) return !!uid && o.userId === uid;
    if (o.freeText) return false;
    if (cnlNorm(o.name) === cnlNorm(officer)) return true;
    return uid === CNL_CB1.id && cnlNorm(o.name) === cnlNorm(CNL_CB1.name);
}
function cnlInRoot(c, officer) {
    var W = cnlW(), rec = cnlRec(c), uid = cnlUid(officer);
    var u = W && uid ? W.getUser(uid) : null;
    var root = rec && rec.rootUnitId ? (W.getRootId(rec.rootUnitId) || rec.rootUnitId) : '';
    return !!(u && root && (W.getRootId(u.unitId) || u.unitId) === root);
}
// Quy tắc nhận hồ sơ của 01 danh sách: có dòng có tài khoản (hoặc dòng cũ chưa đánh dấu nhập tự do) -> các dòng đó; toàn bộ nhập tự do -> mọi cán bộ của cơ quan giải quyết bồi thường
function cnlInList(list, officer, c) {
    var l = (list || []).filter(function (o) { return o && (o.name || o.userId); });
    if (!l.length) return false;
    var named = l.filter(function (o) { return !o.freeText; });
    if (named.length) return named.some(function (o) { return cnlRowIsMe(o, officer); });
    return cnlInRoot(c, officer);
}
// Danh sách cán bộ thực hiện phục hồi danh dự của vụ việc Yêu cầu cả hai (theo Quyết định cử người)
function cnlPhList(c) {
    var W = cnlW(), rec = cnlRec(c);
    var l = rec && W && W.phddOfficersOf ? W.phddOfficersOf(rec) : [];
    return l && l.length ? l : ((c && c.phddOfficers) || []);
}
function cnlGqList(c) { return typeof getClaimAppointedOfficers === 'function' ? getClaimAppointedOfficers(c) : (c.appointedOfficers || []); }
// A: vụ việc Chỉ yêu cầu phục hồi danh dự theo luồng Cử người phục hồi danh dự (không phải hồ sơ cán bộ chủ động phục hồi danh dự)
function cnlIsHonorA(c) {
    if (!c || cnlKind(c) !== 'honor' || cnlIsCdpd(c)) return false;
    var rec = cnlRec(c);
    return !!(rec && (rec.phddUnitId || rec.status === CNL_PHDD_ST)) || canonicalClaimStatus(c.status) === CNL_PHDD_ST;
}
window.cnlIsHonorA = cnlIsHonorA;
function cnlPhEnded(c) {
    var ph = typeof phddCanonicalStatus === 'function' ? phddCanonicalStatus(c.phddStatus) : c.phddStatus;
    return !c.phddStatus || CNL_PH_END.indexOf(ph) >= 0 || canonicalClaimStatus(c.status) === 'Đã chuyển CQGQBT';
}
// Vai trò của cán bộ (vai trò giả lập Cán bộ xử lý) với vụ việc theo nhánh; null = áp dụng quy tắc cũ của trang
// { pending, done, gq (thao tác nhánh tiền), ph (thao tác nhánh Phục hồi danh dự), newChuTri (trình Quyết định cử lại), luuOnly (cán bộ cũ chỉ Lưu), viewOnly }
function cnlRoleOf(c, officer) {
    var W = cnlW(), rec = cnlRec(c);
    if (!W || !rec || !c || !officer) return null;
    var uid = cnlUid(officer);
    var r = { pending: false, done: false, gq: false, ph: false, newChuTri: false, luuOnly: false, viewOnly: false };
    if (cnlIsHonorA(c)) {
        var thuLy = !!((c.cnlThuLyById && uid === c.cnlThuLyById) || (c.cnlThuLyBy && cnlNorm(c.cnlThuLyBy) === cnlNorm(officer)));
        var assignee = !!(uid && rec.phddAssignee && rec.phddAssignee === uid && rec.status !== CNL_PHDD_ST);
        var phoiHop = !!(uid && rec.status !== CNL_PHDD_ST && (rec.phddPhoiHop || []).indexOf(uid) >= 0);
        if (assignee || phoiHop) {
            if (c.phddStatus && cnlPhEnded(c)) r.done = true; else r.pending = true;
            r.ph = assignee && r.pending;
            r.viewOnly = !assignee;
        } else if (thuLy) { r.done = true; r.viewOnly = true; }
        return r;
    }
    var cl = rec.cuLai, hist = rec.cuLaiHistory || [];
    var phl = cnlPhList(c);
    var lists = cnlKind(c) === 'both' && phl.length > 0;
    if (!cl && !lists) return null;
    var gqSt = cnlBranchSt(c);
    var gqEnded = CNL_GQ_END.indexOf(gqSt) >= 0;
    var inGq = cnlInList(cnlGqList(c), officer, c);
    var inPh = lists && cnlInList(phl, officer, c);
    var open = !!(cl && !cl.done);
    // [cnlan2] Sau khi ban hành Quyết định cử lại: danh sách mới toàn bộ nhập tự do -> mọi cán bộ của cơ quan nhận hồ sơ, trừ cán bộ được cử trước khi cử lại
    if (inGq && !open && hist.length && !cnlGqList(c).some(function (o) { return cnlRowIsMe(o, officer); })
        && hist.some(function (h) { return (h.prevOfficers || []).some(function (o) { return cnlRowIsMe(o, officer); }); })) inGq = false;
    if (open) {
        var isNew = !!uid && cl.chuTri === uid;
        var isNewPh = !!uid && (cl.phoiHop || []).indexOf(uid) >= 0;
        if (inGq && !isNew && !isNewPh) {
            // Cán bộ đang được cử: Giải quyết lại YCBT -> dừng ngay; Tiếp tục giải quyết YCBT -> chỉ Lưu bước đang làm
            inGq = false;
            if (cl.option === CNL_OPT2) { r.pending = true; r.luuOnly = true; }
        }
        if (isNew) { r.pending = true; r.newChuTri = true; inGq = false; }
        else if (isNewPh) { r.pending = true; r.viewOnly = true; inGq = false; }
    }
    // [cnlan] Sau khi ban hành Quyết định cử lại (cả 02 Lựa chọn cử lại): cán bộ được cử trước khi cử lại không còn thấy vụ việc ở cả 02 tab,
    // không mở được màn hình chi tiết (trước đây Lựa chọn Tiếp tục giải quyết yêu cầu bồi thường: tab Đã xử lý, chỉ xem).
    // Cán bộ có tên trong Danh sách cán bộ thực hiện phục hồi danh dự vẫn thấy vụ việc theo nhánh Phục hồi danh dự (inPh bên dưới).
    if (inGq) { if (gqEnded) r.done = true; else { r.pending = true; r.gq = true; } }
    if (inPh) { if (cnlPhEnded(c)) r.done = true; else { r.pending = true; r.ph = true; } }
    if (r.pending) r.done = false;
    if (r.gq || r.ph || r.newChuTri || r.luuOnly) r.viewOnly = false;
    return r;
}
window.cnlRoleOf = cnlRoleOf;

// ---------- Trạng thái mới, bộ lọc ----------
(function () {
    try {
        if (typeof GQ_CASE_STATUSES !== 'undefined' && GQ_CASE_STATUSES.indexOf(CNL_ST) < 0) {
            var i = GQ_CASE_STATUSES.indexOf(CNL_PHDD_ST);
            GQ_CASE_STATUSES.splice(i >= 0 ? i + 1 : GQ_CASE_STATUSES.length, 0, CNL_ST);
        }
        if (typeof CLAIM_PENDING_TAB_STATES !== 'undefined' && CLAIM_PENDING_TAB_STATES.indexOf(CNL_ST) < 0) CLAIM_PENDING_TAB_STATES.push(CNL_ST);
        if (typeof GQNL_STATUSES_FROM_CU_NGUOI !== 'undefined' && GQNL_STATUSES_FROM_CU_NGUOI.indexOf(CNL_ST) < 0) GQNL_STATUSES_FROM_CU_NGUOI.push(CNL_ST);
    } catch (e) { /* mockup */ }
    var oBadge = window.gqldBadgeClass;
    if (typeof oBadge === 'function') window.gqldBadgeClass = function (st) {
        return st === CNL_ST ? 'badge-pending' : oBadge.apply(this, arguments);
    };
})();

// ---------- Cán bộ mẫu CB1 thao tác bằng tài khoản luồng canbonv ----------
(function () {
    var o = window.gqActingUserId;
    if (typeof o === 'function') window.gqActingUserId = function () {
        var off = cnlOfficer();
        if (cnlRole() !== 'thu-truong' && cnlNorm(off) === cnlNorm(CNL_CB1.name)) return CNL_CB1.id;
        return o.apply(this, arguments);
    };
    // Trang đổi họ tên hiển thị của canbonv thành tên CB1 (thẻ script sau btnn_luong_xu_ly.js): CB1 vẫn là cán bộ mẫu không có tài khoản
    // theo Cơ cấu tổ chức khi xét phạm vi đơn vị, cán bộ phối hợp (giữ như trước khi đổi tên)
    var oSim = window.gqSimUserOf;
    if (typeof oSim === 'function') window.gqSimUserOf = function (name) {
        if (cnlNorm(name) === cnlNorm(CNL_CB1.name)) return null;
        return oSim.apply(this, arguments);
    };
})();

// ---------- D, G: tab, quyền xem, thao tác theo nhánh ----------
(function () {
    var oTab = window.gqldInWorkflowTab;
    if (typeof oTab === 'function') window.gqldInWorkflowTab = function (tab, item, role, officer) {
        if (role !== 'thu-truong') {
            var r = null;
            try { r = cnlRoleOf(item, officer); } catch (e) { r = null; }
            if (r) return tab === 'da-xu-ly' ? r.done : r.pending;
        }
        return oTab.apply(this, arguments);
    };
    var oGate = window.gqldGateReason;
    if (typeof oGate === 'function') window.gqldGateReason = function (item, role, officer) {
        if (role !== 'thu-truong') {
            var r = null;
            try { r = cnlRoleOf(item, officer); } catch (e) { r = null; }
            if (r) return r.pending || r.done ? '' : 'Hồ sơ đã giao cán bộ khác giải quyết';
        }
        return oGate.apply(this, arguments);
    };
    var oOther = window.isClaimAssignedToOther;
    if (typeof oOther === 'function') window.isClaimAssignedToOther = function (claim, role, officer) {
        if (role === 'chuyen-vien') {
            var r = null;
            try { r = cnlRoleOf(claim, officer); } catch (e) { r = null; }
            if (r) {
                if (!(r.pending || r.done)) return true;
                // Chỉ xem: không mở chế độ cập nhật
                if (r.viewOnly && typeof isDetailEditMode !== 'undefined' && isDetailEditMode) return true;
                return false;
            }
        }
        return oOther.apply(this, arguments);
    };
    var oDefs = window.gqldActionDefs;
    if (typeof oDefs === 'function') window.gqldActionDefs = function (item) {
        var d = oDefs.apply(this, arguments);
        try { cnlAdjustDefs(item, d); } catch (e) { if (window.console) console.warn('[cnl] defs', e); }
        return d;
    };
    // Lưới: ô Cập nhật của phiếu Bị trả lại thuộc nhánh khác -> tooltip nêu lý do (cnlWhy do cnlAdjustDefs ghi)
    var oBuild2 = window.gqldBuildActions;
    if (typeof oBuild2 === 'function') window.gqldBuildActions = function (item, role) {
        var h = oBuild2.apply(this, arguments);
        try {
            var w = role !== 'thu-truong' && item ? cnlWhy[item.id] : null;
            if (w) h = h.replace(/(<button[^>]*data-action="update"[^>]*title=")([^"]*)(")/, function (m, a, t, b) { return a + cnlE(w.title) + b; });
        } catch (e) { /* mockup */ }
        return h;
    };
})();
// [cnl] Vụ việc Yêu cầu cả hai (đã có 02 danh sách), trạng thái Bị trả lại: phiếu bị trả lại thuộc nhánh nào thì chỉ người của nhánh đó sửa và trình lại;
// người có tên ở cả 02 danh sách sửa được phiếu của cả 02 nhánh. Phiếu trước khi cử người (Thông báo thụ lý, Yêu cầu bổ sung, Không thụ lý, Cử người GQBT): quy tắc chung.
var cnlWhy = {};
var CNL_PRE_KINDS = ['Tiếp nhận hồ sơ', 'Thông báo thụ lý hồ sơ', 'Yêu cầu bổ sung', 'Không thụ lý', CNL_CNG_KIND];
function cnlPhKind() { return typeof CTVV_KIND !== 'undefined' ? CTVV_KIND : 'Thông báo tổ chức thực hiện phục hồi danh dự'; }
function cnlReturnedBranch(d, rec) {
    if (!d || d.st !== 'Bị trả lại' || !rec || !rec.returned || !rec.returned.kind) return null;
    var k = rec.returned.kind;
    if (CNL_PRE_KINDS.indexOf(k) >= 0) return null;
    return k === cnlPhKind() ? 'ph' : 'gq';
}
function cnlIsPhddUpd(a) { return !!a && a.key === 'update' && /phục hồi danh dự/i.test(a.label || ''); }
function cnlAdjustDefs(item, d) {
    if (!d || !item) return;
    delete cnlWhy[item.id];
    var W = cnlW(), rec = cnlRec(item);
    var role = cnlRole();
    var main = d.main || [], more = d.more || [];
    var get = function (k) { return main.find(function (a) { return a.key === k; }); };
    // Vụ việc Cử lại người giải quyết bồi thường: thao tác Cử người giải quyết của cán bộ chủ trì được chuyển chuyên viên
    if (rec && W && W.cuLaiStage && W.cuLaiStage(rec)) {
        var ap = get('appoint');
        var ok = typeof cngActor === 'function' ? !!cngActor(item) : false;
        if (ap) { ap.allowed = d.st === CNL_ST && ok; ap.fn = "openCngModal('" + item.id + "'); gqOpenedFromList = true;"; }
        var up0 = get('update');
        if (up0 && d.st === 'Bị trả lại') up0.allowed = ok;
    }
    if (role === 'thu-truong') return;
    var r = cnlRoleOf(item, cnlOfficer());
    if (!r) return;
    var off = function (a) { a.allowed = false; };
    var up = get('update');
    if (r.newChuTri) {
        main.forEach(function (a) { if (a.key !== 'appoint' && a.key !== 'update') off(a); });
        more.forEach(off);
        return;
    }
    if (r.luuOnly) {
        // Cán bộ cũ (Tiếp tục giải quyết yêu cầu bồi thường): chỉ Lưu dữ liệu của bước đang làm theo trạng thái trước khi cử lại
        var cl = rec && rec.cuLai ? rec.cuLai : {};
        var prev = cl.prevStatus || '';
        main.forEach(off);
        more.forEach(off);
        if (up) {
            var lbl = prev === 'Thương lượng' ? 'Cập nhật kết quả thương lượng' : (prev === 'Xác minh thiệt hại' ? 'Cập nhật kết quả xác minh' : 'Cập nhật');
            Object.assign(up, { label: lbl, allowed: ['Xác minh thiệt hại', 'Thương lượng'].indexOf(prev) >= 0 && d.st === CNL_ST, fn: "cnlOldEdit('" + item.id + "');", edit: '', icon: 'fa-solid fa-clipboard-check' });
        }
        return;
    }
    if (r.viewOnly) { main.forEach(off); more.forEach(off); return; }
    if (!r.gq) {
        // Cán bộ chỉ thuộc Danh sách cán bộ thực hiện phục hồi danh dự: không có thao tác nhánh tiền
        main.forEach(function (a) { if (!cnlIsPhddUpd(a)) off(a); });
        more.forEach(off);
        if (r.ph && up && !cnlIsPhddUpd(up)) Object.assign(up, { label: 'Cập nhật phục hồi danh dự', allowed: true, fn: "showCaseDetail('" + item.id + "', true, 'phdd'); gqOpenedFromList = true;", edit: '', icon: 'fa-solid fa-pen-to-square' });
    }
    if (!r.ph && up && cnlIsPhddUpd(up)) up.allowed = false;
    // Bị trả lại theo nhánh của phiếu
    var rb = cnlReturnedBranch(d, rec);
    if (!rb || !up) return;
    if (rb === 'ph' && r.gq && !r.ph) {
        // Người chỉ có tên ở danh sách cán bộ giải quyết bồi thường: không sửa phiếu nhánh Phục hồi danh dự
        up.allowed = false;
        cnlWhy[item.id] = { title: 'Cập nhật: Phiếu bị trả lại thuộc nhánh Phục hồi danh dự', why: 'Phiếu bị trả lại thuộc nhánh Phục hồi danh dự' };
    } else if (rb === 'ph' && r.ph) {
        // Cán bộ thực hiện phục hồi danh dự (kể cả người có tên ở cả 02 danh sách): sửa và trình lại tại chế độ cập nhật tab Phục hồi danh dự
        Object.assign(up, { allowed: true, fn: "showCaseDetail('" + item.id + "', true, 'phdd'); gqOpenedFromList = true;", edit: '' });
    } else if (rb === 'gq' && r.ph && !r.gq) {
        // Người chỉ có tên ở danh sách cán bộ thực hiện phục hồi danh dự: ô vẫn là Cập nhật phục hồi danh dự (sáng); không sửa phiếu nhánh tiền
        cnlWhy[item.id] = { title: 'Cập nhật phục hồi danh dự (Phiếu bị trả lại thuộc nhánh Giải quyết bồi thường thiệt hại: chỉ cán bộ giải quyết bồi thường sửa và trình lại)', why: 'Phiếu bị trả lại thuộc nhánh Giải quyết bồi thường thiệt hại' };
    }
}

// ---------- Cán bộ cũ chỉ Lưu (Lựa chọn Tiếp tục giải quyết YCBT): mở màn cập nhật theo trạng thái trước khi cử lại ----------
var cnlHold = null; // { id, st: trạng thái thật của vụ việc, prev }
function cnlHoldRestore() {
    if (!cnlHold) return;
    var c = cnlClaimById(cnlHold.id);
    if (c) c.status = cnlHold.st;
    cnlHold = null;
}
function cnlOldEdit(id) {
    var c = cnlClaimById(id), rec = cnlRec(c);
    if (!c || !rec || !rec.cuLai || rec.cuLai.done) return;
    var r = cnlRoleOf(c, cnlOfficer());
    if (!r || !r.luuOnly) { showToast('Hồ sơ đã được xử lý hoặc bạn không có quyền xử lý.', 'error'); return; }
    cnlHoldRestore();
    cnlHold = { id: id, st: c.status, prev: rec.cuLai.prevStatus };
    c.status = rec.cuLai.prevStatus;
    showCaseDetail(id, true, rec.cuLai.prevStatus === 'Thương lượng' ? 'thuongluong' : 'xacminh');
}
window.cnlOldEdit = cnlOldEdit;
(function () {
    var oShow = window.showCaseDetail;
    // Cán bộ cũ đang cập nhật theo trạng thái trước khi cử lại: nhãn trạng thái ở góc phải tiêu đề màn vẫn là trạng thái thật của vụ việc
    var holdBadge = function (id) {
        if (!cnlHold || cnlHold.id !== id) return;
        var b = cnlEl('caseDetailStatusBadge');
        if (b) { b.className = 'badge badge-pending'; b.innerText = cnlHold.st; b.title = 'Trạng thái vụ việc'; }
    };
    if (typeof oShow === 'function') window.showCaseDetail = function (id, editMode) {
        if (cnlHold && (id !== cnlHold.id || !editMode)) cnlHoldRestore();
        var r = oShow.apply(this, arguments);
        if (cnlHold) { holdBadge(id); setTimeout(function () { holdBadge(id); }, 0); }
        return r;
    };
    var oClose = window.closeCaseDetail;
    if (typeof oClose === 'function') window.closeCaseDetail = function () { cnlHoldRestore(); return oClose.apply(this, arguments); };
    var oSave = window.saveClaimsToLocal;
    if (typeof oSave === 'function') window.saveClaimsToLocal = function () {
        if (!cnlHold) return oSave.apply(this, arguments);
        var c = cnlClaimById(cnlHold.id), tmp = c ? c.status : '';
        if (c) c.status = cnlHold.st;
        try { return oSave.apply(this, arguments); } finally { if (c) c.status = tmp; }
    };
    var oRender = window.renderClaimsTable;
    if (typeof oRender === 'function') window.renderClaimsTable = function () {
        var sec = cnlEl('caseDetailSection');
        if (cnlHold && (!sec || sec.style.display !== 'block')) cnlHoldRestore();
        var res = oRender.apply(this, arguments);
        try { cnlLeaderDoneColumn(); } catch (e) { if (window.console) console.warn('[cnl] cột Thao tác', e); }
        return res;
    };
})();

// ---------- Thanh thao tác màn Xem chi tiết (MH04) ----------
(function () {
    var oBar = window.gqldDetailBar;
    if (typeof oBar !== 'function') return;
    window.gqldDetailBar = function (claim, role, officer, closeBtnHtml) {
        var h = oBar.apply(this, arguments);
        if (typeof h !== 'string') return h;
        try {
            var edit = typeof isDetailEditMode !== 'undefined' && isDetailEditMode;
            var rm = function (re) { h = h.replace(re, ''); };
            if (role === 'thu-truong') {
                if (!edit) h = cnlLeaderBigBtns(claim) + h;
                return h;
            }
            if (edit && cnlHold && claim && claim.id === cnlHold.id) {
                // Chỉ Lưu: bỏ Hoàn thành xác minh / Hoàn thành thương lượng
                rm(/<button[^>]*submitXacMinhUpdate\(\)[^>]*>[\s\S]*?<\/button>/g);
                rm(/<button[^>]*id="tlCompleteBtn"[^>]*>[\s\S]*?<\/button>/g);
                return h;
            }
            var r = cnlRoleOf(claim, officer);
            if (!r || edit) return h;
            var hasPhUpd = /data-action="update"[^>]*>[^<]*<i[^>]*><\/i>\s*Cập nhật phục hồi danh dự/.test(h);
            if (!r.ph) {
                rm(/<button[^>]*id="btnCaseUpdatePhdd"[^>]*>[\s\S]*?<\/button>/g);
                rm(/<button[^>]*data-action="update"[^>]*>(?:(?!<\/button>)[\s\S])*phục hồi danh dự(?:(?!<\/button>)[\s\S])*<\/button>/g);
            } else if (hasPhUpd) {
                rm(/<button[^>]*id="btnCaseUpdatePhdd"[^>]*>[\s\S]*?<\/button>/g);
            } else if (!/btnCaseUpdatePhdd/.test(h) && !r.gq) {
                h = '<button class="btn btn-outline-primary detail-secondary-action" id="btnCaseUpdatePhdd" data-action="update-phdd" onclick="showCaseDetail(\'' + claim.id + '\', true, \'phdd\')"><i class="fa-solid fa-pen-to-square"></i> Cập nhật tiến trình phục hồi danh dự</button>' + h;
            }
            // Bị trả lại: phiếu thuộc nhánh người dùng không có tên -> nút Cập nhật hiển thị mờ, tooltip nêu lý do (không dùng thuộc tính disabled để còn hiện tooltip)
            var w = claim ? cnlWhy[claim.id] : null;
            if (w && !/data-action="update-off"/.test(h)) {
                h = '<button type="button" class="btn btn-outline-primary detail-secondary-action" data-action="update-off" data-admin-icon-normalized="1" aria-disabled="true" style="opacity:0.45; cursor:not-allowed;" title="Cập nhật: ' + cnlE(w.why) + '" onclick="return false;"><i class="fa-solid fa-pen-to-square"></i> Cập nhật</button>' + h;
            }
        } catch (e) { if (window.console) console.warn('[cnl] bar', e); }
        return h;
    };
})();

// ---------- Lãnh đạo: Cử lại người giải quyết bồi thường, Phân công cử lại, Thu hồi; Cử người phục hồi danh dự cho vụ việc Chỉ yêu cầu phục hồi danh dự ----------
function cnlQdPending(c) {
    try {
        var l = JSON.parse(localStorage.getItem('btnn_qd_gqbt_v2') || '[]');
        if (Array.isArray(l) && l.some(function (d) { return d && d.claimCode === c.code && ['Chờ duyệt', 'Bị trả lại', 'Chờ ký duyệt'].indexOf(d.status) >= 0; })) return true;
    } catch (e) { /* mockup */ }
    return ['Chờ duyệt', 'Bị trả lại'].indexOf(c.decStatus || '') >= 0;
}
function cnlCanCuLai(c, leaderId) {
    var W = cnlW(), rec = cnlRec(c);
    if (!W || !rec || !leaderId || !W.canCuNguoiLai || cnlKind(c) === 'honor') return false;
    if (typeof gqlKeepPending === 'function' && gqlKeepPending(rec)) return false;
    if (cnlQdPending(c)) return false;
    return W.canCuNguoiLai(rec, leaderId, cnlBranchSt(c));
}
function cnlRecallInfo(c, leaderId) {
    var W = cnlW(), rec = cnlRec(c);
    if (!W || !rec || !leaderId) return null;
    var info = W.getRecallInfo(rec, leaderId);
    if (!info) return null;
    if (info.kind === 'culai') return info;
    if (info.kind === 'phdd' && cnlIsHonorA(c)) return info;
    return null;
}
function cnlCanAssignPhddA(c, leaderId) {
    var W = cnlW(), rec = cnlRec(c);
    return !!(W && rec && leaderId && cnlIsHonorA(c) && canonicalClaimStatus(c.status) === CNL_PHDD_ST && W.canAssignPhdd(rec, leaderId));
}
function cnlCanAssignCuLai(c, leaderId) {
    var W = cnlW(), rec = cnlRec(c);
    return !!(W && rec && leaderId && W.canAssignCuLai && W.canAssignCuLai(rec, leaderId));
}
// Icon riêng của thao tác Cử lại người giải quyết bồi thường (không trùng Phân công / Cử người giải quyết fa-diagram-project, Thu hồi fa-rotate-left, Giải quyết lại)
var CNL_ICON = 'fa-solid fa-people-arrows';
// Menu Thao tác khác của Lãnh đạo: chỉ còn Thu hồi (Cử lại người giải quyết bồi thường là icon button riêng ở cột Thao tác)
function cnlLeaderMore(c) {
    var me = cnlLeader(), items = [];
    if (cnlRecallInfo(c, me)) items.push({ key: 'cnlRecall', icon: 'fa-solid fa-rotate-left', label: 'Thu hồi', allowed: true, fn: "cnlRecall('" + c.id + "');" });
    return items;
}
// Cột Thao tác của Lãnh đạo: icon Cử lại người giải quyết bồi thường (khi đủ điều kiện) và nút Thao tác khác (khi có Thu hồi); trả về '' khi không có thao tác
function cnlLeaderRowBtns(c) {
    var me = cnlLeader(), h = '';
    if (cnlCanCuLai(c, me)) h += gqldBtn('cnl', 'accept', CNL_ICON, 'Cử lại người giải quyết bồi thường', "cnlOpenCuLai('" + c.id + "');");
    if (cnlLeaderMore(c).length) h += gqldBtn('more', 'gqld-more', 'fa-solid fa-ellipsis', 'Thao tác khác', "gqldToggleMore(event, '" + c.id + "')");
    return h.replace(/<button /g, '<button data-admin-icon-normalized="1" ');
}
function cnlLeaderBigBtns(c) {
    var me = cnlLeader(), h = '';
    if (cnlCanAssignPhddA(c, me)) h += '<button class="btn btn-primary" data-action="phddAssign" onclick="cnlOpenPhddAssign(\'' + c.id + '\')"><i class="fa-solid fa-user-plus"></i> Cử người phục hồi danh dự</button>';
    if (cnlCanAssignCuLai(c, me)) h += '<button class="btn btn-primary" data-action="cnlAssign" onclick="cnlOpenAssign(\'' + c.id + '\')"><i class="fa-solid fa-diagram-project"></i> Phân công</button>';
    if (cnlCanCuLai(c, me)) h += '<button class="btn btn-outline-primary detail-secondary-action" data-action="cnl" data-admin-icon-normalized="1" onclick="cnlOpenCuLai(\'' + c.id + '\')"><i class="' + CNL_ICON + '"></i> Cử lại người giải quyết bồi thường</button>';
    if (cnlRecallInfo(c, me)) h += '<button class="btn btn-outline-primary detail-secondary-action" data-action="cnlRecall" onclick="cnlRecall(\'' + c.id + '\')"><i class="fa-solid fa-rotate-left"></i> Thu hồi</button>';
    return h;
}
(function () {
    var oCan = window.leaderCanActOn;
    if (typeof oCan === 'function') window.leaderCanActOn = function (item) {
        try {
            var me = cnlLeader();
            if (item && cnlIsHonorA(item) && canonicalClaimStatus(item.status) === CNL_PHDD_ST) return cnlCanAssignPhddA(item, me);
            if (item && canonicalClaimStatus(item.status) === CNL_ST) return cnlCanAssignCuLai(item, me);
        } catch (e) { /* mockup */ }
        return oCan.apply(this, arguments);
    };
    var oActed = window.gqldLeaderActed;
    if (typeof oActed === 'function') window.gqldLeaderActed = function (item) {
        if (oActed.apply(this, arguments)) return true;
        try {
            if (!item || leaderCanActOn(item)) return false;
            var me = cnlLeader(), rec = cnlRec(item);
            if (!me || !rec) return false;
            if (cnlCanCuLai(item, me)) return true;
            return (rec.history || []).some(function (h) {
                if (h.userId !== me) return false;
                if (h.kind === CNL_KIND && /Cử lại người giải quyết bồi thường|Cử người lại|Phân công cử lại|Chuyển chuyên viên phụ trách trực tiếp|Thu hồi/.test(h.action || '')) return true;
                return cnlIsHonorA(item) && (/Phân công phục hồi danh dự/.test(h.action || '') || (h.kind === CNL_PHDD_ST && /Chuyển chuyên viên phụ trách trực tiếp|Thu hồi/.test(h.action || '')));
            });
        } catch (e) { return false; }
    };
    var oBuild = window.gqldBuildActions;
    if (typeof oBuild === 'function') window.gqldBuildActions = function (item, role) {
        if (role === 'thu-truong') {
            try {
                var me = cnlLeader(), norm = function (s) { return s.replace(/<button /g, '<button data-admin-icon-normalized="1" '); };
                if (cnlCanAssignPhddA(item, me)) return norm(gqldBtn('phddAssign', 'accept', 'fa-solid fa-user-plus', 'Cử người phục hồi danh dự', "cnlOpenPhddAssign('" + item.id + "');"));
                if (cnlCanAssignCuLai(item, me)) return norm(gqldBtn('cnlAssign', 'accept', 'fa-solid fa-diagram-project', 'Phân công', "cnlOpenAssign('" + item.id + "');"));
                var rowBtns = cnlLeaderRowBtns(item);
                if (rowBtns) return rowBtns;
            } catch (e) { /* mockup */ }
        }
        return oBuild.apply(this, arguments);
    };
    var oMore = window.gqldMoreItems;
    if (typeof oMore === 'function') window.gqldMoreItems = function (item) {
        if (cnlRole() === 'thu-truong') { try { var l = cnlLeaderMore(item); if (l.length) return l; } catch (e) { /* mockup */ } }
        return oMore.apply(this, arguments);
    };
})();
// Tab "Đã xử lý" của Lãnh đạo đơn vị: hiện cột Thao tác cho vụ việc có thao tác Cử lại người giải quyết bồi thường (icon riêng) / Thu hồi (nhóm Thao tác khác)
function cnlLeaderDoneColumn() {
    if (cnlRole() !== 'thu-truong' || typeof activeClaimsWorkflowTab === 'undefined' || activeClaimsWorkflowTab !== 'da-xu-ly') return;
    var tbody = cnlEl('claimsTableBody');
    if (!tbody) return;
    var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
    var cells = rows.map(function (tr) {
        var td = tr.children[2];
        var m = td ? /BT-\d{4}-\d+/.exec(td.textContent || '') : null;
        var c = m ? (claimsList || []).find(function (x) { return x && x.code === m[0]; }) : null;
        return c && cnlLeaderRowBtns(c) ? c : null;
    });
    if (!cells.some(Boolean)) return;
    var head = cnlEl('claimsActionColHeader');
    if (head) head.style.display = '';
    rows.forEach(function (tr, i) {
        if (tr.children.length < 3 || tr.querySelector('td.cnl-act')) return;
        var td = document.createElement('td');
        td.className = 'cnl-act';
        td.style.textAlign = 'center';
        var c = cells[i];
        td.innerHTML = c ? '<div class="action-flex">' + cnlLeaderRowBtns(c) + '</div>' : '';
        tr.appendChild(td);
    });
}

// ---------- A: Cử người phục hồi danh dự (Lãnh đạo) ----------
function cnlRefreshAfter(id) {
    try { gqRefreshClaimsFromWorkflow(false); } catch (e) { /* mockup */ }
    saveClaimsToLocal();
    renderClaimsTable();
    var sec = cnlEl('caseDetailSection');
    if (sec && sec.style.display === 'block' && typeof selectedClaimId !== 'undefined' && selectedClaimId === id) showCaseDetail(id, false);
}
function cnlOpenPhddAssign(id) {
    var c = cnlClaimById(id), W = cnlW();
    if (!c || !W || !window.BTNN_LD) return;
    if (typeof gqAsLeader === 'function') gqAsLeader();
    cnlPcMode(null);
    BTNN_LD.openAssign(c.code, function () { cnlRefreshAfter(id); }, W.PHDD_ASSIGN);
}
window.cnlOpenPhddAssign = cnlOpenPhddAssign;
// Vụ việc Chỉ yêu cầu phục hồi danh dự: nhận kết quả Phân công cán bộ (Đang phục hồi danh dự), tiến trình phục hồi danh dự từ Bước 1
function cnlApplyPhddAssigned(c, r) {
    var W = cnlW();
    if (r.gqData) Object.assign(c, JSON.parse(JSON.stringify(r.gqData)));
    c.status = 'Đang phục hồi danh dự';
    c.phddStarted = true;
    c.phddStatus = typeof PHDD_START_STATUS !== 'undefined' ? PHDD_START_STATUS : 'Đang thực hiện';
    var rt = (r.phddRoutes || []).filter(function (x) { return x.type === 'officer'; }).pop();
    var d = cnlDate(rt && rt.at);
    var ten = cnlUserName(r.phddAssignee, c);
    if (c.cnlCb1 && r.phddAssignee === CNL_CB1.id) {
        (c.appointedOfficers || []).forEach(function (o) { if (o.userId === CNL_CB1.id) { o.name = CNL_CB1.name; o.userId = ''; } });
        c.assignedOfficer = CNL_CB1.name; c.officer = CNL_CB1.name;
    }
    if (!Array.isArray(c.timeline)) c.timeline = [];
    c.timeline.push({ title: 'Chuyển chuyên viên phụ trách trực tiếp', date: d, desc: rt ? (W.userName ? 'Chủ trì: ' + ten + '.' + ((rt.phoiHop || []).length ? ' Phối hợp: ' + rt.phoiHop.map(W.userName).join(', ') + '.' : '') : '') : '', status: 'completed' });
    if (!Array.isArray(c.phddTimeline)) c.phddTimeline = [];
    c.phddTimeline.push({ title: 'Cử người phục hồi danh dự', date: d, desc: 'Lãnh đạo cử ' + ten + ' thực hiện phục hồi danh dự. Bắt đầu tiến trình phục hồi danh dự (Bước 1 - Thông báo tổ chức phục hồi danh dự).' });
}
// Thông báo thụ lý của vụ việc Chỉ yêu cầu phục hồi danh dự đã ban hành -> Cử người phục hồi danh dự; ghi cán bộ thụ lý (xem tại tab Đã xử lý)
function cnlMarkThuLy(c, r) {
    if (!c || c.cnlThuLyById) return;
    c.cnlThuLyBy = c.assignedOfficer || '';
    c.cnlThuLyById = (r && r.chuTri) || '';
    if (cnlNorm(c.cnlThuLyBy) === cnlNorm(CNL_CB1.name)) c.cnlCb1 = true;
    try { gqSaveData(c, { cnlThuLyBy: c.cnlThuLyBy, cnlThuLyById: c.cnlThuLyById, cnlCb1: !!c.cnlCb1 }); } catch (e) { /* mockup */ }
}

// ---------- E: Popup Cử lại người giải quyết bồi thường (Lãnh đạo đơn vị) và Phân công cử lại ----------
var cnlPc = { mode: null, claimId: '', init: false };
function cnlCss() {
    if (cnlEl('cnlCss')) return;
    var s = document.createElement('style');
    s.id = 'cnlCss';
    s.textContent = [
        '#cnlAssignTop .cnl-opt { display:flex; gap:8px; align-items:flex-start; border:1px solid #e2e8f0; border-radius:8px; padding:8px 10px; margin-bottom:6px; cursor:pointer; }',
        '#cnlAssignTop .cnl-opt.on { border-color:#2563eb; background:#eff6ff; }',
        '#cnlAssignTop .cnl-opt input { margin-top:3px; }',
        '#cnlAssignTop .cnl-opt small { display:block; color:#64748b; font-size:12px; margin-top:2px; }',
        '#cnlAssignTop .cnl-ro { background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:7px 10px; font-size:13px; color:#1e293b; white-space:pre-wrap; }',
        '.cnl-tbl { width:100%; border-collapse:collapse; font-size:12.5px; background:#fff; }',
        '.cnl-tbl th, .cnl-tbl td { border:1px solid #e2e8f0; padding:6px 8px; text-align:left; vertical-align:top; }',
        '.cnl-tbl th { background:#f8fafc; color:#334155; font-weight:600; }',
        '.cnl-tbl td, .cnl-tbl th { text-align:left !important; }',
        '.cnl-tbl .c { text-align:center !important; width:48px; }',
        // Khối Thông tin cử lại: hàng 3 ô nhãn trên - giá trị dưới; bảng Cán bộ đang được cử giải quyết; ghi chú trạng thái sau khi ban hành
        '.cnl-culai-box .cnl-info-row { display:grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 1.7fr); gap:16px 24px; align-items:start; }',
        '.cnl-culai-box .cnl-info-row.two { grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr); }',
        '.cnl-culai-box .cnl-k { font-size:12px; color:#64748b; font-weight:500; margin-bottom:4px; }',
        '.cnl-culai-box .cnl-v { font-size:13.5px; font-weight:500; color:#1e293b; }',
        '.cnl-culai-box .cnl-v .gqx-tag { font-size:12.5px; padding:3px 10px; white-space:normal; }',
        // Thẻ tệp: lớp ktlv-file dùng chung (quan_ly_boi_thuong_ktlv.js)
        '.cnl-culai-box .ktlv-file { min-width:0; }',
        '.cnl-culai-box .cnl-subtitle { margin:14px 0 6px; font-size:13px; font-weight:600; color:#334155; }',
        '.cnl-culai-box .cnl-note { margin-top:8px; font-size:12px; color:#64748b; }',
        '@media (max-width: 900px) { .cnl-culai-box .cnl-info-row, .cnl-culai-box .cnl-info-row.two { grid-template-columns: repeat(2, minmax(0, 1fr)); } .cnl-culai-box .cnl-file-cell { grid-column: 1 / -1; } }',
        '@media (max-width: 560px) { .cnl-culai-box .cnl-info-row, .cnl-culai-box .cnl-info-row.two { grid-template-columns: minmax(0, 1fr); } }',
        // Cột hẹp (màn Ký duyệt): các ô xuống 01 cột, nhãn tròn xuống dòng, không cắt chữ
        '.cnl-culai-box.narrow .cnl-info-row, .cnl-culai-box.narrow .cnl-info-row.two { grid-template-columns: minmax(0, 1fr); gap:12px; }',
        '.cnl-culai-box.narrow .cnl-file-cell { grid-column: auto; }',
        '.cnl-culai-box.narrow .ktlv-file .ktlv-fn { white-space:normal; overflow:visible; overflow-wrap:anywhere; }',
        // Khối đặt ngoài popup (MH04, màn Ký duyệt): khung thẻ thông tin
        '.cnl-culai-card { border:1px solid #e2e8f0; border-radius:8px; background:#fff; padding:12px 14px; margin-bottom:12px; }',
        '.cnl-culai-card .gqx-sec-title { display:flex; align-items:center; gap:8px; font-size:13px; font-weight:700; color:#1e293b; text-transform:uppercase; padding-bottom:8px; margin-bottom:10px; border-bottom:1px solid #f1f5f9; }',
        '.cnl-err { color:#dc2626; font-size:12px; margin-top:4px; display:none; }',
        '.cnl-count { font-size:11.5px; color:#94a3b8; text-align:right; margin-top:2px; }'
    ].join('\n');
    document.head.appendChild(s);
}
function cnlOfficerTable(list, c) {
    var rows = (list || []).map(function (o, i) {
        var nm = o.name || cnlUserName(o.userId, c) || '-';
        return '<tr><td class="c">' + (i + 1) + '</td><td>' + cnlE(nm) + '</td><td>' + cnlE(o.position || '-') + '</td><td>' + cnlE(o.unit || '-') + '</td></tr>';
    }).join('') || '<tr><td colspan="4" class="c" style="width:auto; color:#94a3b8;">-</td></tr>';
    return '<table class="cnl-tbl ga-skip"><thead><tr><th class="c">STT</th><th>Họ và tên</th><th>Chức vụ</th><th>Đơn vị</th></tr></thead><tbody>' + rows + '</tbody></table>';
}
// Chế độ popup Phân công dùng chung: null (luồng khác), 'init' (Cử lại người giải quyết bồi thường), 'next' (Phân công cử lại)
function cnlPcMode(mode, c) {
    cnlPc.mode = mode;
    cnlPc.init = mode === 'init';
    cnlPc.claimId = c ? c.id : '';
    var old = cnlEl('cnlAssignTop');
    if (old) old.remove();
}
function cnlPcInject(c) {
    var ov = cnlEl('pcAssignOverlay');
    if (!ov) return;
    cnlCss();
    var body = ov.querySelector('.pc-body');
    var ctx = cnlEl('pcACtx');
    if (!body) return;
    var rec = cnlRec(c), cl = rec && rec.cuLai && !rec.cuLai.done ? rec.cuLai : null;
    var cur = cl ? (cl.prevOfficers || []) : cnlGqList(c);
    var h = '<div id="cnlAssignTop">'
        + '<div class="pc-group"><span class="pc-lbl">Cán bộ đang được cử giải quyết</span>' + cnlOfficerTable(cur, c) + '</div>';
    if (cnlPc.init) {
        h += '<div class="pc-group"><span class="pc-lbl">Lựa chọn cử lại<span class="pc-req">*</span></span><div id="cnlOptBox">'
            + [CNL_OPT1, CNL_OPT2].map(function (o, i) {
                return '<label class="cnl-opt" data-v="' + cnlE(o) + '"><input type="radio" name="cnlOpt" value="' + cnlE(o) + '" id="cnlOpt' + (i + 1) + '"><span><b>' + cnlE(o) + '</b><small>' + cnlE(CNL_OPT_DESC[o]) + '</small></span></label>';
            }).join('') + '</div><div class="cnl-err" id="cnlOptErr">' + CNL_REQ + '</div></div>';
    } else if (cl) {
        h += '<div class="pc-group"><span class="pc-lbl">Lựa chọn cử lại</span><div class="cnl-ro">' + cnlE(cl.option) + '</div></div>';
    }
    h += '</div>';
    if (ctx && ctx.parentNode === body) ctx.insertAdjacentHTML('afterend', h); else body.insertAdjacentHTML('afterbegin', h);
    if (cnlPc.init) {
        Array.prototype.forEach.call(document.querySelectorAll('#cnlOptBox input[name="cnlOpt"]'), function (r) {
            r.addEventListener('change', function () {
                Array.prototype.forEach.call(document.querySelectorAll('#cnlOptBox .cnl-opt'), function (l) { l.classList.toggle('on', !!l.querySelector('input:checked')); });
                var e = cnlEl('cnlOptErr'); if (e) e.style.display = 'none';
            });
        });
    }
    if (!ov.dataset.cnlCapture) {
        ov.dataset.cnlCapture = '1';
        // Kiểm tra Lựa chọn cử lại trước khi popup Phân công xử lý nút Xác nhận
        ov.addEventListener('click', function (e) {
            if (!cnlPc.init || !e.target.closest || !e.target.closest('#pcASubmit')) return;
            if (!cnlPcValidate()) { e.stopPropagation(); e.preventDefault(); }
        }, true);
    }
}
function cnlPcVals() {
    var r = document.querySelector('#cnlOptBox input[name="cnlOpt"]:checked');
    return { option: r ? r.value : '' };
}
function cnlPcValidate() {
    var v = cnlPcVals(), ok = true;
    var e1 = cnlEl('cnlOptErr');
    if (!v.option) { ok = false; if (e1) e1.style.display = 'block'; }
    if (!ok) { var f = cnlEl('cnlOpt1'); if (f && f.focus) f.focus(); }
    return ok;
}
// Sau khi Phân công / Chuyển chuyên viên của bước cử lại: vụ việc theo hồ sơ luồng
function cnlAfterAssign(id) {
    var c = cnlClaimById(id), W = cnlW(), r = c ? cnlRec(c) : null;
    if (c && r) {
        var h = (r.history || [])[(r.history || []).length - 1];
        if (r.status === CNL_ST && canonicalClaimStatus(c.status) !== CNL_ST) c.status = CNL_ST;
        if (!Array.isArray(c.timeline)) c.timeline = [];
        if (h && h.kind === CNL_KIND) c.timeline.push({ title: h.action, date: cnlDate(h.at), desc: String(h.note || '').trim().replace(/\.+$/, '') + '. Hồ sơ ở trạng thái [' + r.status + '].', status: 'completed' });
    }
    cnlPcMode(null);
    cnlRefreshAfter(id);
}
function cnlOpenCuLai(id) {
    var c = cnlClaimById(id), W = cnlW();
    if (!c || !W || !window.BTNN_LD) return;
    var me = typeof gqAsLeader === 'function' ? gqAsLeader() : cnlLeader();
    if (!cnlCanCuLai(c, me)) { showToast('Hồ sơ đã được xử lý bởi người khác hoặc bạn không có quyền phân công. Vui lòng tải lại danh sách.', 'error'); renderClaimsTable(); return; }
    var st = cnlBranchSt(c);
    var init = function () { var v = cnlPcVals(); return { option: v.option, caseStatus: st }; };
    var opts = Object.assign({}, W.CULAI_ASSIGN, {
        title: 'Cử lại người giải quyết bồi thường',
        unitOf: function (rec) { return W.cuLaiQdUnitOf(rec); },
        nodeOf: function (rec) { return W.phddFlowNode(W.cuLaiQdUnitOf(rec)) || {}; },
        canAssign: function (rec, u) { return W.canCuNguoiLai(rec, u, st); },
        assignUnit: function (code, unit, note, leaders) { return W.assignCuLaiToUnit(code, unit, note, leaders, init()); },
        assignOfficer: function (code, chuTri, note, phoiHop) { return W.assignCuLaiToOfficer(code, chuTri, note, phoiHop, init()); }
    });
    cnlPcMode('init', c);
    BTNN_LD.openAssign(c.code, function () { cnlAfterAssign(id); }, opts);
    cnlPcInject(c);
}
window.cnlOpenCuLai = cnlOpenCuLai;
function cnlOpenAssign(id) {
    var c = cnlClaimById(id), W = cnlW();
    if (!c || !W || !window.BTNN_LD) return;
    if (typeof gqAsLeader === 'function') gqAsLeader();
    cnlPcMode('next', c);
    BTNN_LD.openAssign(c.code, function () { cnlAfterAssign(id); }, Object.assign({}, W.CULAI_ASSIGN, { title: 'Cử lại người giải quyết bồi thường' }));
    cnlPcInject(c);
}
window.cnlOpenAssign = cnlOpenAssign;
// Thu hồi (MSG-CFM-BTNN-LXL-001): lượt chuyển gần nhất của bước Cử lại người giải quyết bồi thường / Cử người phục hồi danh dự
function cnlRecall(id) {
    var c = cnlClaimById(id), W = cnlW();
    if (!c || !W) return;
    var me = typeof gqAsLeader === 'function' ? gqAsLeader() : cnlLeader();
    var rec = cnlRec(c), info = rec ? W.getRecallInfo(rec, me) : null;
    if (!info) { showToast('Không thể thu hồi: bên nhận đã xử lý hồ sơ.', 'error'); renderClaimsTable(); return; }
    var vv = typeof claimVvCode === 'function' ? claimVvCode(c) : c.code;
    showConfirmModal('Bạn có chắc chắn muốn thu hồi hồ sơ ' + vv + '?' + (info.route.viewedAt ? ' Bên nhận đã xem lúc ' + info.route.viewedAt + '.' : ''), function () {
        var res = W.recall(c.code);
        if (!res.ok) { showToast(res.message, 'error'); renderClaimsTable(); return; }
        var r = res.record;
        c.status = r.status;
        if (r.status === CNL_PHDD_ST) {
            c.phddStarted = false; c.phddStatus = '';
            ['appointedOfficers', 'assignedOfficer', 'assignedOfficerPosition', 'assignedOfficerUnit', 'assignedOfficerEmail', 'officer', 'phddAssignedAt'].forEach(function (k) { delete c[k]; });
            if (c.cnlThuLyBy) c.assignedOfficer = c.cnlThuLyBy;
        }
        if (!Array.isArray(c.timeline)) c.timeline = [];
        var h = (r.history || [])[(r.history || []).length - 1];
        c.timeline.push({ title: 'Thu hồi', date: cnlToday(), desc: h ? h.note : 'Thu hồi hồ sơ.', status: 'completed' });
        saveClaimsToLocal();
        renderClaimsTable();
        var sec = cnlEl('caseDetailSection');
        if (sec && sec.style.display === 'block' && typeof selectedClaimId !== 'undefined' && selectedClaimId === id) showCaseDetail(id, false);
        showToast('Đã thu hồi hồ sơ ' + vv + '. Trạng thái: [' + r.status + '].', 'success');
    }, { title: 'Xác nhận', btnYesText: 'Đồng ý', btnNoText: 'Hủy bỏ' });
}
window.cnlRecall = cnlRecall;
(function () {
    // Popup Phân công dùng chung mở cho luồng khác: bỏ khối Cử lại người giải quyết bồi thường
    var LD = window.BTNN_LD;
    if (!LD || typeof LD.openAssign !== 'function') return;
    var o = LD.openAssign;
    LD.openAssign = function (code, cb, opts) {
        if (!(opts && opts.culai)) cnlPcMode(null);
        var old = cnlEl('cnlAssignTop'); if (old) old.remove();
        return o.apply(this, arguments);
    };
})();

// ---------- B, E: Popup Cử người giải quyết bồi thường - Danh sách cán bộ thực hiện phục hồi danh dự, chế độ Cử lại ----------
var cnlCng = null;        // { id, cuLai, both, ro }
var cnlPhRows = [];       // [{ name, position, userId }]
var cnlPendingPh = null;  // Danh sách cán bộ thực hiện phục hồi danh dự gửi kèm phiếu trình / Ký ngoài
var cnlPhCbx = { row: -1, items: [], active: -1 };
function cnlCngInject() {
    cnlCss();
    var rows = cnlEl('cngOfficerRows');
    var gqSec = rows ? rows.closest('.gqx-sec') : null;
    if (!gqSec) return null;
    if (!cnlEl('cnlPhSec')) {
        gqSec.insertAdjacentHTML('afterend', '<div class="gqx-sec" id="cnlPhSec" style="display:none;">'
            + '<div class="gqx-sec-title"><i class="fa-solid fa-ribbon"></i> Danh sách cán bộ thực hiện phục hồi danh dự<span class="gqx-req" id="cnlPhReq">*</span></div>'
            + '<div style="overflow-x:auto;"><table class="data-table gqfx-bordered" style="width:100%; min-width:900px; border-collapse:collapse; font-size:13px; table-layout:fixed;"><thead><tr style="background:#f1f5f9;">'
            + '<th style="width:56px; padding:8px; text-align:center; white-space:nowrap;">STT</th><th style="width:36%; padding:8px; text-align:center; white-space:nowrap;">Họ và tên cán bộ</th>'
            + '<th style="width:24%; padding:8px; text-align:center; white-space:nowrap;">Chức vụ</th><th style="padding:8px; text-align:center; white-space:nowrap;">Đơn vị</th>'
            + '<th id="cnlPhActHead" style="width:72px; min-width:72px; max-width:72px; padding:8px 4px; text-align:center; white-space:nowrap;">Thao tác</th></tr></thead><tbody id="cnlPhRows"></tbody></table></div>'
            + '<button type="button" class="btn btn-secondary btn-sm" id="cnlPhAdd" style="margin-top:8px;" onclick="cnlPhAddRow()"><i class="fa-solid fa-plus"></i> Thêm cán bộ</button>'
            + '<div style="font-size:12px; color:#64748b; margin-top:6px;"><i class="fa-solid fa-circle-info"></i> Các cán bộ trong danh sách có quyền như nhau với nhánh Phục hồi danh dự; danh sách không điền vào Mẫu 06/BTNN.</div></div>');
    }
    if (!cnlEl('cnlCuLaiInfo')) gqSec.insertAdjacentHTML('beforebegin', '<div class="gqx-sec" id="cnlCuLaiInfo" style="display:none;"></div>');
    return gqSec;
}
function cnlCngTitle(cuLai) {
    var m = cnlEl('modalCng');
    var t = m ? Array.prototype.slice.call(m.querySelectorAll('.confirm-modal-header span')).filter(function (s) { return /^CỬ (LẠI )?NGƯỜI GIẢI QUYẾT BỒI THƯỜNG$/.test((s.textContent || '').trim()); })[0] : null;
    if (t) t.textContent = cuLai ? 'CỬ LẠI NGƯỜI GIẢI QUYẾT BỒI THƯỜNG' : 'CỬ NGƯỜI GIẢI QUYẾT BỒI THƯỜNG';
}
// Khối "Thông tin cử lại" dùng chung cho 03 màn: popup Cử lại người giải quyết bồi thường, Khối Thông tin xử lý và trình duyệt (MH04), màn Ký duyệt.
// cl0: thông tin cử lại của phiếu trình (mặc định rec.cuLai). Nơi gọi bọc kết quả trong phần tử có lớp cnl-culai-box (thêm lớp narrow khi cột hẹp).
// mode: 'popup' (mặc định) - tiêu đề, 03 ô, bảng Cán bộ đang được cử giải quyết, dòng ghi chú;
//       'mh04' - tiêu đề, 03 ô, dòng ghi chú (không có bảng cán bộ cũ: xem tại Khối Tiếp nhận và Thụ lý hồ sơ);
//       'kd'   - màn Ký duyệt / Từ chối: chỉ 03 ô (tiêu đề do box của màn Ký duyệt hiển thị).
function cnlCuLaiInfoHtml(c, rec, cl0, mode) {
    mode = mode || 'popup';
    var cl = cl0 || rec.cuLai || {};
    var W = cnlW();
    var qd = cl.prevQd || c.qdCuNguoi || {};
    var fn = qd.signedFile || qd.fileName || '';
    if (!fn && typeof gqfxQdFile === 'function') { try { var f = gqfxQdFile(c); if (f && f.name) fn = f.name; } catch (e) { /* mockup */ } }
    // Thẻ tệp dùng chung (ktlvFileHtml - như thẻ Quyết định cử người giải quyết bồi thường tại Khối Tiếp nhận và Thụ lý hồ sơ):
    // icon PDF, tên tệp cắt "…" (tooltip tên đầy đủ), 02 icon button Xem file (fa-eye) / Tải file (fa-download)
    if (typeof ktlvCss === 'function') ktlvCss();
    if (typeof tlktCss === 'function') { try { tlktCss(); } catch (e) { /* mockup */ } }
    var file = fn ? (typeof ktlvFileHtml === 'function' ? ktlvFileHtml(fn, '') : '<span class="cnl-v">' + cnlE(fn) + '</span>') : '<span class="cnl-v">-</span>';
    var opt2 = cl.option === CNL_OPT2;
    // Nhãn tròn Lựa chọn cử lại: Lựa chọn 1 màu xanh dương nhạt (gqx-tag up), Lựa chọn 2 màu xanh lá nhạt (gqx-tag)
    var pill = '<span class="gqx-tag' + (opt2 ? '' : ' up') + '">' + cnlE(cl.option || '-') + '</span>';
    return (mode === 'kd' ? '' : '<div class="gqx-sec-title"><i class="fa-solid fa-user-clock"></i> Thông tin cử lại</div>')
        + '<div class="cnl-info-row' + (opt2 ? '' : ' two') + '">'
        + '<div class="cnl-cell"><div class="cnl-k">Lựa chọn cử lại</div><div class="cnl-v">' + pill + '</div></div>'
        + (opt2 ? '<div class="cnl-cell"><div class="cnl-k">Bước đang xử lý</div><div class="cnl-v">' + cnlE(cl.prevStatus || '-') + '</div></div>' : '')
        + '<div class="cnl-cell cnl-file-cell"><div class="cnl-k">Quyết định cử người đang có hiệu lực</div>' + file + '</div>'
        + '</div>'
        + (mode === 'popup' ? '<div class="cnl-subtitle">Cán bộ đang được cử giải quyết</div>' + cnlOfficerTable(cl.prevOfficers || cnlGqList(c), c) : '')
        + (mode === 'kd' ? '' : '<div class="cnl-note"><i class="fa-solid fa-circle-info"></i> Sau khi ban hành: ' + (cl.option === CNL_OPT1 ? 'hồ sơ chuyển sang trạng thái Xác minh thiệt hại.' : 'hồ sơ chuyển về trạng thái ' + cnlE(cl.prevStatus || '') + '.') + '</div>');
}
// Lưới Danh sách cán bộ thực hiện phục hồi danh dự (Combobox Họ và tên cho nhập tự do, Combobox Chức vụ cho nhập tự do, Đơn vị Read-only)
function cnlPhRender() {
    var body = cnlEl('cnlPhRows');
    if (!body || !cnlCng || typeof cngClaim === 'undefined' || !cngClaim) return;
    cnlPhCbxClose();
    if (typeof gqCvClose === 'function') gqCvClose();
    var ro = !!cnlCng.ro;
    if (!cnlPhRows.length) cnlPhRows = [{ name: '', position: '', userId: '' }];
    var unit = typeof cngLoginUnitName === 'function' ? cngLoginUnitName(cngClaim) : '';
    Object.keys(gqCvReg || {}).forEach(function (k) { if (/^cnlPhPos\d+$/.test(k)) delete gqCvReg[k]; });
    var add = cnlEl('cnlPhAdd'); if (add) add.style.display = ro ? 'none' : '';
    var req = cnlEl('cnlPhReq'); if (req) req.style.display = ro ? 'none' : '';
    var ah = cnlEl('cnlPhActHead'); if (ah) ah.style.display = ro ? 'none' : '';
    body.innerHTML = cnlPhRows.map(function (r, i) {
        if (ro) return '<tr><td style="padding:6px 8px; text-align:center;">' + (i + 1) + '</td><td style="padding:6px 8px;">' + cnlE(r.name || '-') + '</td><td style="padding:6px 8px;">' + cnlE(r.position || '-') + '</td><td style="padding:6px 8px;">' + cnlE(r.unit || unit || '-') + '</td></tr>';
        gqCvReg['cnlPhPos' + i] = { unit: unit, set: function (v) { if (cnlPhRows[i]) cnlPhRows[i].position = v; cnlClearErr('cnlPhPos' + i); } };
        var tag = !(r.name || '').trim() ? '' : (r.userId ? '<span class="cng-tag acc"><i class="fa-solid fa-user-check"></i> Có tài khoản</span>' : '<span class="cng-tag free"><i class="fa-solid fa-user-pen"></i> Chưa có tài khoản</span>');
        return '<tr><td style="padding:6px 8px; text-align:center; vertical-align:top; padding-top:14px;">' + (i + 1) + '</td>'
            + '<td style="padding:6px 8px; vertical-align:top;"><div class="cng-cbx"><input type="text" id="cnlPhName' + i + '" class="form-control" maxlength="100" autocomplete="off" role="combobox" aria-autocomplete="list" placeholder="Chọn hoặc nhập họ và tên cán bộ" value="' + cnlE(r.name || '') + '" oninput="cnlPhCbxInput(' + i + ', this.value)" onfocus="cnlPhCbxOpen(' + i + ')" onclick="cnlPhCbxOpen(' + i + ')" onblur="cnlPhCbxBlur(' + i + ')" onkeydown="cnlPhCbxKey(event, ' + i + ')"><i class="fa-solid fa-chevron-down cng-cbx-caret" onmousedown="event.preventDefault(); var x = document.getElementById(\'cnlPhName' + i + '\'); x.focus(); cnlPhCbxOpen(' + i + ');"></i></div>'
            + '<div id="cnlPhName' + i + 'Tag" class="cng-tag-wrap">' + tag + '</div><div id="cnlPhName' + i + 'Err" class="gqx-err">' + CNL_REQ + '</div></td>'
            + '<td style="padding:6px 8px; vertical-align:top;">' + gqCvHtml('cnlPhPos' + i, r.position || '') + '<div id="cnlPhPos' + i + 'Err" class="gqx-err">' + CNL_REQ + '</div></td>'
            + '<td style="padding:6px 8px; vertical-align:top; padding-top:14px;"><span style="color:#334155;">' + cnlE(unit || '--') + '</span></td>'
            + '<td style="width:72px; padding:6px 4px; vertical-align:top; text-align:center;">' + (cnlPhRows.length > 1 ? '<button type="button" class="btn btn-secondary btn-sm gqx-danger" title="Xóa cán bộ" onclick="cnlPhRemoveRow(' + i + ')"><i class="fa-solid fa-trash"></i></button>' : '') + '</td></tr>';
    }).join('');
}
function cnlClearErr(id) { if (typeof cngClearErr === 'function') cngClearErr(id); }
function cnlPhAddRow() { cnlPhRows.push({ name: '', position: '', userId: '' }); cnlPhRender(); }
function cnlPhRemoveRow(i) { if (cnlPhRows.length > 1) { cnlPhRows.splice(i, 1); cnlPhRender(); } }
window.cnlPhAddRow = cnlPhAddRow;
window.cnlPhRemoveRow = cnlPhRemoveRow;
function cnlPhCbxMenu() {
    var m = cnlEl('cnlPhCbxMenu');
    if (!m) {
        m = document.createElement('div');
        m.id = 'cnlPhCbxMenu';
        m.className = 'cng-cbx-menu';
        m.addEventListener('mousedown', function (e) { e.preventDefault(); });
        document.body.appendChild(m);
        var b = cnlEl('cngStep1Body'); if (b) b.addEventListener('scroll', cnlPhCbxClose);
        window.addEventListener('resize', cnlPhCbxClose);
    }
    return m;
}
function cnlPhCbxClose() { var m = cnlEl('cnlPhCbxMenu'); if (m) m.style.display = 'none'; cnlPhCbx.row = -1; cnlPhCbx.active = -1; }
function cnlPhCbxFilter(i) {
    var fold = typeof cngFold === 'function' ? cngFold : function (s) { return String(s || '').toLowerCase(); };
    var q = fold(cnlPhRows[i] && cnlPhRows[i].userId ? '' : (cnlPhRows[i] || {}).name);
    var taken = cnlPhRows.map(function (r, k) { return k !== i ? r.userId : ''; }).filter(Boolean);
    var acc = typeof cngAccounts === 'function' ? cngAccounts() : [];
    return acc.filter(function (a) { return taken.indexOf(a.id) < 0; }).filter(function (a) {
        if (!q) return true;
        var hay = fold(a.name + ' ' + a.title + ' ' + a.unit);
        return q.split(/\s+/).every(function (t) { return hay.indexOf(t) >= 0; });
    });
}
function cnlPhCbxOpen(i) {
    var inp = cnlEl('cnlPhName' + i);
    if (!inp || !cnlPhRows[i]) return;
    var m = cnlPhCbxMenu();
    cnlPhCbx.row = i;
    cnlPhCbx.items = cnlPhCbxFilter(i);
    cnlPhCbx.active = cnlPhCbx.items.length ? 0 : -1;
    var typed = (cnlPhRows[i].name || '').trim();
    var opts = cnlPhCbx.items.map(function (a, k) {
        return '<div class="cng-cbx-opt' + (k === cnlPhCbx.active ? ' active' : '') + (a.id === cnlPhRows[i].userId ? ' selected' : '') + '" data-k="' + k + '" onclick="cnlPhCbxPick(' + k + ')"><div class="cng-cbx-name">' + cnlE(a.name) + '</div><div class="cng-cbx-sub">' + cnlE(a.title || '--') + ' • ' + cnlE(a.unit) + '</div></div>';
    }).join('');
    var empty = !cnlPhCbx.items.length ? '<div class="cng-cbx-empty"><i class="fa-solid fa-circle-info"></i> Không tìm thấy cán bộ trên hệ thống.</div>' : '';
    var free = typed && !cnlPhRows[i].userId ? '<div class="cng-cbx-free" onclick="cnlPhCbxKeepFree()"><i class="fa-solid fa-keyboard"></i> Dùng họ tên đã nhập: <b>' + cnlE(typed) + '</b> <span class="cng-tag free">Chưa có tài khoản</span></div>' : '';
    m.innerHTML = opts + empty + free;
    var rc = inp.getBoundingClientRect(), below = window.innerHeight - rc.bottom;
    m.style.display = 'block';
    m.style.left = rc.left + 'px';
    m.style.width = Math.max(rc.width, 360) + 'px';
    if (below < 260 && rc.top > below) { m.style.top = ''; m.style.bottom = (window.innerHeight - rc.top + 2) + 'px'; }
    else { m.style.bottom = ''; m.style.top = (rc.bottom + 2) + 'px'; }
}
function cnlPhSyncTag(i) {
    var t = cnlEl('cnlPhName' + i + 'Tag'), r = cnlPhRows[i];
    if (!t || !r) return;
    t.innerHTML = !(r.name || '').trim() ? '' : (r.userId ? '<span class="cng-tag acc"><i class="fa-solid fa-user-check"></i> Có tài khoản</span>' : '<span class="cng-tag free"><i class="fa-solid fa-user-pen"></i> Chưa có tài khoản</span>');
}
function cnlPhCbxInput(i, v) {
    if (!cnlPhRows[i]) return;
    cnlPhRows[i].name = v; cnlPhRows[i].userId = '';
    cnlClearErr('cnlPhName' + i);
    cnlPhSyncTag(i);
    cnlPhCbxOpen(i);
}
function cnlPhCbxPick(k) {
    var i = cnlPhCbx.row, a = cnlPhCbx.items[k];
    if (i < 0 || !a || !cnlPhRows[i]) return;
    cnlPhRows[i].name = a.name; cnlPhRows[i].userId = a.id;
    if (a.title) cnlPhRows[i].position = a.title;
    var inp = cnlEl('cnlPhName' + i); if (inp) inp.value = a.name;
    var pos = cnlEl('cnlPhPos' + i); if (pos) pos.value = cnlPhRows[i].position || '';
    cnlClearErr('cnlPhName' + i);
    if (cnlPhRows[i].position) cnlClearErr('cnlPhPos' + i);
    cnlPhSyncTag(i);
    cnlPhCbxClose();
}
function cnlPhCbxKeepFree() { var i = cnlPhCbx.row; cnlPhCbxClose(); if (i >= 0) cnlPhSyncTag(i); }
function cnlPhCbxKey(e, i) {
    var m = cnlEl('cnlPhCbxMenu');
    var open = cnlPhCbx.row === i && !!m && m.style.display === 'block';
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!open) { cnlPhCbxOpen(i); return; }
        var n = cnlPhCbx.items.length; if (!n) return;
        cnlPhCbx.active = (cnlPhCbx.active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
        Array.prototype.forEach.call(document.querySelectorAll('#cnlPhCbxMenu .cng-cbx-opt'), function (el, k) { el.classList.toggle('active', k === cnlPhCbx.active); });
    } else if (e.key === 'Enter') {
        if (open && cnlPhCbx.active >= 0) { e.preventDefault(); cnlPhCbxPick(cnlPhCbx.active); }
        else if (open) { e.preventDefault(); cnlPhCbxKeepFree(); }
    } else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); cnlPhCbxClose(); }
}
function cnlPhCbxBlur(i) { setTimeout(function () { if (cnlPhCbx.row === i && document.activeElement !== cnlEl('cnlPhName' + i)) cnlPhCbxClose(); }, 120); }
// Kiểm tra trống Họ và tên, Chức vụ của Danh sách cán bộ thực hiện phục hồi danh dự; trả về ô lỗi đầu tiên
function cnlPhValidate() {
    if (!cnlCng || !cnlCng.both || cnlCng.ro) return null;
    var first = null;
    cnlPhRows.forEach(function (r, i) {
        [['cnlPhName' + i, (r.name || '').trim()], ['cnlPhPos' + i, (r.position || '').trim()]].forEach(function (x) {
            if (!x[1]) { var el = typeof cngSetErr === 'function' ? cngSetErr(x[0], CNL_REQ) : cnlEl(x[0]); first = first || el; }
            else cnlClearErr(x[0]);
        });
    });
    return first;
}
function cnlPhData() {
    var W = cnlW();
    var unit = typeof cngLoginUnitName === 'function' && typeof cngClaim !== 'undefined' && cngClaim ? cngLoginUnitName(cngClaim) : '';
    return cnlPhRows.map(function (r) { return { name: (r.name || '').trim(), position: (r.position || '').trim(), userId: r.userId || '', unit: r.unit || unit }; })
        .filter(function (r) { return r.name; })
        .map(function (r) {
            var u = W && r.userId ? W.getUser(r.userId) : null;
            return { userId: u ? r.userId : '', freeText: !u, name: r.name, position: r.position, email: u ? (u.email || '') : '', unit: r.unit };
        });
}
// Dòng cán bộ đang được cử (dữ liệu hồ sơ) -> dòng nhập của popup (cán bộ mẫu CB1 gắn tài khoản canbonv)
function cnlToRow(o) {
    var W = cnlW();
    var uid = o.userId && W && W.getUser(o.userId) ? o.userId : (!o.freeText && cnlNorm(o.name) === cnlNorm(CNL_CB1.name) ? CNL_CB1.id : '');
    if (!uid && !o.freeText && typeof gqnlMatchOfficerId === 'function') uid = gqnlMatchOfficerId(o.name) || '';
    return { name: o.name || (uid && W ? W.userName(uid) : ''), position: o.position || '', userId: uid, unit: o.unit || '' };
}
(function () {
    var oActor = window.cngActor;
    if (typeof oActor === 'function') window.cngActor = function (claim) {
        var W = cnlW(), rec = claim ? cnlRec(claim) : null;
        if (W && rec && W.cuLaiStage && W.cuLaiStage(rec)) {
            var acting = typeof gqActingUserId === 'function' ? gqActingUserId() : W.getCurrentUserId();
            return W.canCuLaiSubmit(rec, acting) ? acting : '';
        }
        return oActor.apply(this, arguments);
    };
    var oOpen = window.openCngModal;
    if (typeof oOpen === 'function') window.openCngModal = function (claimId) {
        var c = cnlClaimById(claimId), W = cnlW(), rec = c ? cnlRec(c) : null;
        var cuLai = !!(W && rec && W.cuLaiStage && W.cuLaiStage(rec));
        cnlCng = { id: claimId, cuLai: cuLai, both: !!c && cnlKind(c) === 'both', ro: cuLai };
        var res = oOpen.apply(this, arguments);
        try { cnlAfterOpenCng(c, rec); } catch (e) { if (window.console) console.warn('[cnl] cng', e); }
        return res;
    };
    var oClose = window.closeCngModal;
    if (typeof oClose === 'function') window.closeCngModal = function () {
        cnlPhCbxClose();
        var r = oClose.apply(this, arguments);
        cnlCng = null;
        return r;
    };
})();
function cnlAfterOpenCng(c, rec) {
    var m = cnlEl('modalCng');
    if (!cnlCng || !c || !m || m.style.display === 'none') { cnlCng = null; return; }
    var gqSec = cnlCngInject();
    var info = cnlEl('cnlCuLaiInfo'), phSec = cnlEl('cnlPhSec');
    cnlCngTitle(cnlCng.cuLai);
    var W = cnlW();
    var back = rec && rec.status === 'Bị trả lại' && rec.approval && !rec.approval.done && rec.returned && rec.returned.kind === rec.approval.kind ? rec.approval : null;
    if (cnlCng.cuLai) {
        var cl = rec.cuLai;
        var backCl = back && back.kind === CNL_KIND ? back : null;
        if (info) { info.classList.add('cnl-culai-box'); info.innerHTML = cnlCuLaiInfoHtml(c, rec); info.style.display = ''; }
        // Danh sách cán bộ giải quyết bồi thường: trình lại theo phiếu trình; Giải quyết lại YCBT: 01 dòng trống; Tiếp tục giải quyết YCBT: điền sẵn danh sách đang được cử
        var src = backCl && backCl.action ? (backCl.action.officersText || []) : (cl.option === CNL_OPT2 ? (cl.prevOfficers || []) : []);
        cngRows = src.filter(function (o) { return o && (o.name || o.userId); }).map(cnlToRow).map(function (r) { return { name: r.name, position: r.position, userId: r.userId }; });
        if (typeof cngRenderOfficers === 'function') cngRenderOfficers();
        var sc = cnlEl('cngSignContent'); if (sc) sc.value = backCl && backCl.content ? backCl.content : CNL_CONTENT;
        var alertEl = cnlEl('cngReturnedAlertBlock');
        if (alertEl) {
            alertEl.style.display = backCl ? 'block' : 'none';
            if (backCl) {
                cnlEl('cngReturnedReason').innerText = rec.returned.reason || '--';
                cnlEl('cngReturnedOfficer').innerText = (rec.returned.by ? W.userName(rec.returned.by) : '') || '--';
                cnlEl('cngReturnedDate').innerText = rec.returned.at || '--';
            }
        }
        if (backCl && typeof tlktMount === 'function') tlktMount('cng', 'cngTlkt', { required: false, rows: (backCl.signDoc && backCl.signDoc.attachments) || [] });
        if (backCl && Array.isArray(backCl.action && backCl.action.noiNhan) && backCl.action.noiNhan.length) { var nn = cnlEl('cngNoiNhan'); if (nn) nn.value = backCl.action.noiNhan.join('\n'); }
        cnlPhRows = cnlPhList(c).map(function (o) { return { name: o.name, position: o.position, userId: o.userId || '', unit: o.unit }; });
    } else {
        if (info) { info.innerHTML = ''; info.style.display = 'none'; }
        var backCng = back && back.kind === CNL_CNG_KIND ? back : null;
        var prevPh = backCng && backCng.action && Array.isArray(backCng.action.phddOfficers) ? backCng.action.phddOfficers : [];
        cnlPhRows = prevPh.map(cnlToRow).map(function (r) { return { name: r.name, position: r.position, userId: r.userId }; });
    }
    if (phSec) {
        var show = cnlCng.both && (!cnlCng.cuLai || cnlPhRows.length > 0);
        phSec.style.display = show ? '' : 'none';
        if (show) cnlPhRender();
    }
}
(function () {
    var wrapValidate = function (name) {
        var o = window[name];
        if (typeof o !== 'function') return;
        window[name] = function () {
            var first = cnlPhValidate();
            if (first) {
                if (typeof cngValidateOfficer === 'function') cngValidateOfficer();
                if (first.focus) first.focus();
                return;
            }
            return o.apply(this, arguments);
        };
    };
    ['cngGoStep2', 'cngPreview'].forEach(wrapValidate);
    // Ký ngoài: kiểm tra trống, xác nhận ban hành (Cử lại: câu xác nhận theo Lựa chọn cử lại)
    var oOff = window.cngSubmitOffline;
    if (typeof oOff === 'function') window.cngSubmitOffline = function () {
        var first = cnlPhValidate();
        if (first) { if (typeof cngValidateOfficer === 'function') cngValidateOfficer(); if (first.focus) first.focus(); return; }
        if (!(cnlCng && cnlCng.cuLai)) return oOff.apply(this, arguments);
        var c = typeof cngClaim !== 'undefined' ? cngClaim : null, rec = cnlRec(c), cl = rec && rec.cuLai ? rec.cuLai : {};
        var target = cl.option === CNL_OPT1 ? 'Xác minh thiệt hại' : (cl.prevStatus || '');
        var oc = window.showConfirmModal;
        window.showConfirmModal = function (msg, cb, opts) {
            return oc.call(this, String(msg).replace(/Hồ sơ sẽ chuyển sang trạng thái [\s\S]*?\. Bạn/, 'Hồ sơ sẽ chuyển sang trạng thái "' + target + '". Bạn'), cb, opts);
        };
        try { return oOff.apply(this, arguments); } finally { window.showConfirmModal = oc; }
    };
    var oOn = window.cngSubmitOnline;
    if (typeof oOn === 'function') window.cngSubmitOnline = function () {
        if (cnlCng && cnlCng.cuLai) return cnlSubmitOnline();
        var c = typeof cngClaim !== 'undefined' ? cngClaim : null;
        cnlPendingPh = cnlCng && cnlCng.both ? cnlPhData() : null;
        var ph = cnlPendingPh;
        try { return oOn.apply(this, arguments); } finally {
            cnlPendingPh = null;
            try {
                var r = c ? cnlRec(c) : null;
                if (ph && ph.length && r && r.status === 'Chờ duyệt' && r.approval && r.approval.kind === CNL_CNG_KIND && r.approval.action && r.approval.action.phddOfficers) {
                    gqSaveData(c, { qdCuNguoi: Object.assign({}, c.qdCuNguoi || {}, { phddOfficers: JSON.parse(JSON.stringify(ph)) }) });
                    saveClaimsToLocal();
                }
            } catch (e) { /* mockup */ }
        }
    };
    var oIss = window.cngxIssueOffline;
    if (typeof oIss === 'function') window.cngxIssueOffline = function () {
        if (cnlCng && cnlCng.cuLai) return cnlIssueOffline();
        var c = typeof cngClaim !== 'undefined' ? cngClaim : null;
        cnlPendingPh = cnlCng && cnlCng.both ? cnlPhData() : null;
        var ph = cnlPendingPh;
        try { return oIss.apply(this, arguments); } finally {
            cnlPendingPh = null;
            try {
                var r = c ? cnlRec(c) : null;
                if (ph && ph.length && r && r.phddOfficers && r.phddOfficers.length) {
                    gqSaveData(c, { qdCuNguoi: Object.assign({}, c.qdCuNguoi || {}, { phddOfficers: JSON.parse(JSON.stringify(ph)) }), phddOfficers: JSON.parse(JSON.stringify(r.phddOfficers)) });
                    saveClaimsToLocal();
                }
            } catch (e) { /* mockup */ }
        }
    };
    var W = cnlW();
    if (W && typeof W.submitForApproval === 'function') {
        var oSfa = W.submitForApproval;
        W.submitForApproval = function (code, kind, content, files, extra) {
            if (kind === CNL_CNG_KIND && cnlPendingPh && cnlPendingPh.length && extra) extra.action = Object.assign({}, extra.action || {}, { phddOfficers: JSON.parse(JSON.stringify(cnlPendingPh)) });
            return oSfa.apply(this, arguments);
        };
    }
    if (W && typeof W.acceptCase === 'function') {
        var oAcc = W.acceptCase;
        W.acceptCase = function (code, ids, note, ph) {
            return oAcc.call(this, code, ids, note, ph || (cnlPendingPh && cnlPendingPh.length ? JSON.parse(JSON.stringify(cnlPendingPh)) : undefined));
        };
    }
    // Bị trả lại Loại trình Cử lại người giải quyết bồi thường: mở lại popup Cử người giải quyết (chế độ cử lại)
    var oUpd = window.gqUpdateReturned;
    if (typeof oUpd === 'function') window.gqUpdateReturned = function (claimId) {
        var c = cnlClaimById(claimId), rec = c ? cnlRec(c) : null;
        if (rec && rec.returned && rec.returned.kind === CNL_KIND) { openCngModal(claimId); return; }
        return oUpd.apply(this, arguments);
    };
})();
// Ký số: trình Lãnh đạo Loại trình "Cử lại người giải quyết bồi thường" kèm Quyết định Mẫu 06/BTNN
function cnlSubmitOnline() {
    var claim = typeof cngClaim !== 'undefined' ? cngClaim : null;
    if (!claim || !cngOnlineFile) return;
    var sign = gqSignCollect('cng', true);
    if (!sign) return;
    var W = cnlW(), rec = cnlRec(claim);
    if (!W || !rec || !cngActor(claim)) { showToast('Hồ sơ đã được xử lý hoặc bạn không có quyền xử lý.', 'error'); return; }
    cngAsActor(claim);
    var cl = rec.cuLai || {};
    var f = cngFormData({ soKyHieu: sign.soKyHieu, ngay: sign.ngayVanBan });
    var gen = cngOnlineFile.source === 'generated';
    var last = sign.assignees[sign.assignees.length - 1] || cngDefaultSignerId(claim);
    var bodyHtml = gen ? cngBuildMau06(claim, f, cngUserSigner(last), false) : '';
    var fileName = cngOnlineFile.name;
    var base = 'Mau_06_BTNN_Quyet_dinh_cu_lai_GQBT_' + (claimVvCode(claim) || claim.code);
    var action = { type: 'cuLai', option: cl.option, officers: gqnlWfOfficers(f.officers), officersText: f.officers, soKyHieu: f.soKyHieu, ngay: f.ngay, noiNhan: gen ? f.noiNhan : [] };
    var docs = typeof tlktGet === 'function' ? tlktGet('cng') : [];
    var res = W.submitForApproval(claim.code, CNL_KIND, sign.content, [], {
        assignee: sign.assignees[0] || '', assignees: sign.assignees, levels: sign.levels, pcSig: sign.pcSig,
        draftDoc: { source: gen ? 'generated' : 'uploaded', formNo: GQ_FORM_06, docTitle: 'Quyết định cử lại người giải quyết bồi thường', generatedName: gen ? fileName : '', uploadedName: gen ? '' : fileName, soKyHieu: action.soKyHieu, ngay: action.ngay, noiNhan: action.noiNhan, bodyHtml: bodyHtml },
        signDoc: { method: 'Ký số', file: gen ? base + '.pdf' : fileName, enableRoomSig: sign.enableNhay, sigCoords: sign.coords, attachments: docs, dongDau: sign.dongDau, banHanh: sign.banHanh },
        resultStatus: cl.option === CNL_OPT1 ? 'Xác minh thiệt hại' : (cl.prevStatus || 'Xác minh thiệt hại'), action: action
    });
    if (!res || !res.ok) { showToast(res ? res.message : 'Không trình được hồ sơ.', 'error'); return; }
    if (docs.length && typeof tlktTagHistory === 'function') tlktTagHistory(W, res.record, docs);
    var path = res.record.approval.path;
    if (typeof gqRecMap !== 'undefined') gqRecMap[claim.code] = res.record;
    claim.status = 'Chờ duyệt';
    claim.wfReturned = null;
    if (!Array.isArray(claim.timeline)) claim.timeline = [];
    claim.timeline.push({ title: gqTrinhTitle(sign.assignees[0], CNL_KIND), date: gqToday(), desc: 'Trình ' + (sign.assignees[0] ? W.userName(sign.assignees[0]) + ' - ' : '') + W.unitName(path[0]) + ' ký duyệt [' + CNL_KIND + '] (' + path.length + ' cấp). Hồ sơ chuyển sang trạng thái [Chờ duyệt].', status: 'active' });
    gqSaveData(claim, { cnlQd: { status: 'Chờ ký duyệt', officers: f.officers, soKyHieu: action.soKyHieu, ngay: action.ngay, noiNhan: action.noiNhan, fileName: fileName, formNo: GQ_FORM_06, bodyHtml: bodyHtml, signingMethod: 'Ký số', submittedAt: W.nowText(), attachments: docs } });
    closeCngModal();
    saveClaimsToLocal();
    renderClaimsTable();
    showToast('Đã trình Lãnh đạo ký duyệt [' + CNL_KIND + '] vụ việc ' + claimVvLabel(claim) + '. Hồ sơ chuyển sang trạng thái [Chờ duyệt].', 'success');
}
// Ký ngoài: ban hành trực tiếp Quyết định cử lại người giải quyết bồi thường
function cnlIssueOffline() {
    var claim = typeof cngClaim !== 'undefined' ? cngClaim : null;
    if (!claim || !cngOfflineFile) return;
    var W = cnlW();
    if (!W || !cngActor(claim)) { showToast('Hồ sơ đã được xử lý hoặc bạn không có quyền xử lý.', 'error'); return; }
    cngAsActor(claim);
    var rec = cnlRec(claim), cl = rec.cuLai || {};
    var f = cngFormData();
    var file = cngOfflineFile.name;
    var res = W.issueCuLaiOffline(claim.code, { type: 'cuLai', option: cl.option, officers: gqnlWfOfficers(f.officers), officersText: f.officers });
    if (!res.ok) { showToast(res.message, 'error'); return; }
    var r = res.record;
    W.addHistory(r, 'Ban hành văn bản', 'Ban hành Quyết định cử lại người giải quyết bồi thường (Mẫu 06/BTNN) đã ký ngoài hệ thống (' + file + ').');
    W.upsertRecord(r);
    cnlApplyCuLaiToClaim(claim, r, { method: 'Ký ngoài', file: file, officersText: f.officers, attachments: typeof tlktGet === 'function' ? tlktGet('cng') : [] });
    closeCngModal();
    saveClaimsToLocal();
    renderClaimsTable();
    showToast('Đã ban hành Quyết định cử lại người giải quyết bồi thường (Ký ngoài) cho vụ việc ' + claimVvLabel(claim) + '. Hồ sơ chuyển sang trạng thái [' + claim.status + '].', 'success');
}
// Ban hành Quyết định cử lại: thay danh sách cán bộ giải quyết bồi thường, Quyết định cũ vào khối "trước đây";
// Giải quyết lại YCBT: kết quả xác minh, thương lượng của cán bộ trước chuyển vào Lịch sử (cnlTuDauPatch), vụ việc Xác minh thiệt hại
function cnlApplyCuLaiToClaim(c, r, o) {
    o = o || {};
    var W = cnlW();
    var hist = r.cuLaiHistory || [];
    var cl = hist.length ? hist[hist.length - 1] : (r.cuLai || {});
    var at = cl.doneAt || W.nowText();
    var a = r.approval && r.approval.kind === CNL_KIND ? r.approval : null;
    var text = o.officersText || (a && a.action && a.action.officersText) || cl.newOfficers || [];
    // Phiếu trình tích Đóng dấu cơ quan: tệp Văn thư đã đóng dấu, ban hành (signDoc.issuedFile); còn lại: tệp đã ký số
    var signed = o.file || (a && a.signDoc && a.signDoc.issuedFile) || String((a && a.signDoc && a.signDoc.file) || ('Mau_06_BTNN_Quyet_dinh_cu_lai_GQBT_' + c.code + '.pdf')).replace(/\.[^.]+$/, '') + '_da_ky.pdf';
    if (a && !a.cnlSynced) { a.cnlSynced = 'done'; if (a.signDoc) Object.assign(a.signDoc, { signedFile: signed, signedAt: at }); W.upsertRecord(r); }
    var patch = typeof gqnlApplyTextOfficers === 'function' ? gqnlApplyTextOfficers({}, text, at) : { appointedOfficers: text };
    var prevList = cl.prevOfficers || cnlGqList(c);
    var names = function (l) { return (l || []).map(function (x) { return x.name; }).filter(Boolean).join(', ') || '-'; };
    var old = Array.isArray(c.cngOld) ? c.cngOld.slice() : [];
    old.push({ qdCuNguoi: JSON.parse(JSON.stringify(cl.prevQd || c.qdCuNguoi || {})), appointedOfficers: JSON.parse(JSON.stringify(prevList)), officersText: names(prevList), at: at, nguon: CNL_KIND + ' – ' + (cl.option || '') });
    patch.cngOld = old;
    patch.qdCuNguoi = { status: 'Đã ban hành', officers: JSON.parse(JSON.stringify(text)), signedFile: signed, fileName: signed, formNo: typeof GQ_FORM_06 !== 'undefined' ? GQ_FORM_06 : 'Mẫu số 06/BTNN', signingMethod: o.method || 'Ký số', issuedAt: at,
        attachments: o.attachments || (a && a.signDoc && a.signDoc.attachments) || [], cuLai: { option: cl.option } };
    if (c.qdCuNguoi && c.qdCuNguoi.phddOfficers) patch.qdCuNguoi.phddOfficers = c.qdCuNguoi.phddOfficers;
    patch.cnlQd = null;
    // Giải quyết lại YCBT: kết quả xác minh, thương lượng của cán bộ trước chuyển vào Lịch sử (chỉ xem, nhãn "Trước khi cử lại"); form của cán bộ được cử để trống
    if (cl.option === CNL_OPT1) Object.assign(patch, cnlTuDauPatch(c, at));
    gqSaveData(c, patch);
    if (cl.option === CNL_OPT1) cnlBoXmHienHanh(c);
    c.status = r.status;
    c.wfReturned = null;
    if (!Array.isArray(c.timeline)) c.timeline = [];
    c.timeline.push({ title: CNL_KIND, date: cnlDate(at), desc: 'Ban hành Quyết định cử lại người giải quyết bồi thường (Mẫu 06/BTNN, ' + (o.method || 'Ký số') + '). Lựa chọn: ' + (cl.option || '-') + '. Cán bộ trước: ' + names(prevList) + '. Cán bộ được cử: ' + names(text) + '. Hồ sơ chuyển sang trạng thái [' + c.status + '].', status: 'completed', officer: cnlBanHanhBoi(a, o) });
}
// Người ban hành Quyết định cử lại (Lịch sử xử lý): Ký số - Lãnh đạo cấp cuối; Ký ngoài - người dùng nhập kết quả ký ngoài
function cnlBanHanhBoi(a, o) {
    var W = cnlW(), ls = (a && a.assignees) || [];
    if (o && o.method === 'Ký ngoài') return cnlOfficer() || undefined;
    return ls.length && W ? W.userName(ls[ls.length - 1]) : undefined;
}

// ---------- Giải quyết lại yêu cầu bồi thường: kết quả cũ của cán bộ trước chỉ xem trong Lịch sử ----------
// - Ban hành Quyết định cử lại theo Lựa chọn 1: mọi lần xác minh, lần thương lượng của cán bộ trước gắn cờ truocCuLai, giữ nguyên trong
//   Lịch sử các lần xác minh / Lịch sử các lần thương lượng (không sửa, không xóa); kết quả xác minh, thương lượng hiện hành để trống.
// - Cán bộ được cử: form Xác minh như hồ sơ chưa lưu lần nào (Mức xác minh điền sẵn Mức đề xuất, Thành phần 01 dòng trống, không có tài liệu);
//   form Thương lượng để trống. Lần lưu mới đánh số tiếp theo các lần cũ.
// - Lịch sử luôn hiển thị khi có lần của cán bộ trước, kể cả 01 lần; lần của cán bộ trước có nhãn "Trước khi cử lại".
// - Khối Thương lượng hiển thị chỉ xem cả khi vụ việc đang Xác minh thiệt hại, để xem kết quả thương lượng của cán bộ trước.
var CNL_TRUOC = 'Trước khi cử lại';
var CNL_TAG_TRUOC = '<span class="badge cnl-truoc-tag" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; white-space:nowrap;">' + CNL_TRUOC + '</span>';
var CNL_XM_KEYS = ['xmOff', 'xmVal', 'xmNote', 'xmDate', 'xmPlace', 'xmMembers', 'xmMethods', 'xmMethodOther', 'xmMethodText', 'xmCalculation'];
function cnlTruoc(r) { return !!(r && r.truocCuLai); }
function cnlCoTruocXm(c) { return ((c && c.xmHistory) || []).some(cnlTruoc); }
function cnlCoTruocTl(c) { return ((c && c.tlRounds) || []).some(cnlTruoc); }
function cnlXmMoi(c) { return ((c && c.xmHistory) || []).filter(function (r) { return !cnlTruoc(r); }); }
function cnlTuDauPatch(c, at) {
    var mark = function (r) { return Object.assign(JSON.parse(JSON.stringify(r)), { truocCuLai: true, truocCuLaiAt: r.truocCuLaiAt || at }); };
    var xh = typeof getXmHistory === 'function' ? getXmHistory(c) : (c.xmHistory || []);
    var rounds = Array.isArray(c.tlRounds) ? c.tlRounds.slice() : [];
    if (c.negotiation) rounds.push(Object.assign(JSON.parse(JSON.stringify(c.negotiation)), { lan: c.negotiation.lan || (rounds.length + 1), archivedAt: at }));
    var th = (c.thietHaiList || []).filter(function (it) { return it && !it.bs; }).map(function (it) {
        var x = JSON.parse(JSON.stringify(it));
        CNL_XM_KEYS.forEach(function (k) { delete x[k]; });
        return x;
    });
    return {
        xmHistory: xh.map(mark), tlRounds: rounds.map(mark), negotiation: null, thietHaiList: th,
        verificationParticipants: [], verifiedItems: [], xmTimeExtension: '', xmOtherRelatedInfo: '', xmFiles: [], xmReportFiles: [],
        xmExtend: { on: false, from: '', to: '' }, xmRequiredDocs: {}, cnlTuDauAt: at
    };
}
// Kết quả xác minh hiện hành bỏ hẳn (gqSaveData không xóa được khóa đã lưu trong hồ sơ luồng)
function cnlBoXmHienHanh(c) {
    delete c.xmTotalAmount;
    try {
        var W = cnlW(), rec = typeof gqRecord === 'function' ? gqRecord(c) : null;
        if (W && rec && rec.gqData && 'xmTotalAmount' in rec.gqData) { delete rec.gqData.xmTotalAmount; W.upsertRecord(rec); }
    } catch (e) { /* mockup */ }
}
(function () {
    // Lần cuối cùng có Hoàn thành xác minh của cán bộ được cử (không lấy lần của cán bộ trước khi cử lại)
    var oF = window.vxmFinalRound;
    if (typeof oF === 'function') window.vxmFinalRound = function (claim) {
        if (!cnlCoTruocXm(claim)) return oF.apply(this, arguments);
        var h = cnlXmMoi(claim).slice().sort(function (a, b) { return (Number(b.lan) || 0) - (Number(a.lan) || 0); });
        return h.find(function (r) { return r.completed; }) || h[0] || null;
    };
    // Lịch sử các lần xác minh: có lần của cán bộ trước thì luôn hiển thị (kể cả 01 lần), lần cũ kèm nhãn "Trước khi cử lại"
    var oH = window.renderXmHistoryHtml;
    if (typeof oH === 'function') window.renderXmHistoryHtml = function (claim) {
        if (!cnlCoTruocXm(claim) || typeof getXmHistory !== 'function') return oH.apply(this, arguments);
        var hist = getXmHistory(claim).slice().sort(function (a, b) { return (Number(b.lan) || 0) - (Number(a.lan) || 0); });
        var fin = window.vxmFinalRound(claim);
        var tm = function (s) { return typeof vxmTime === 'function' ? vxmTime(s) : (s || ''); };
        var money = function (v) { return typeof vxmMoney === 'function' ? vxmMoney(v) : cnlE(v); };
        var blocks = hist.map(function (r) {
            var id = 'vxmRound_' + r.lan, old = cnlTruoc(r);
            var done = old ? !!r.completed : (fin === r && !!r.completed);
            return '<div class="vxm-round" data-lan="' + r.lan + '" style="border:1px solid #e2e8f0; border-radius:6px; margin-bottom:8px; background:#fff; overflow:hidden;">'
                + '<div class="vxm-round-head" id="' + id + '_head" onclick="vxmToggle(\'' + id + '\')" style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:9px 12px; background:#f8fafc; cursor:pointer; font-size:12.5px;">'
                + '<span style="display:flex; align-items:center; gap:8px; min-width:0;"><i class="fa-solid fa-chevron-down" id="' + id + '_icon" style="color:#64748b;"></i>'
                + '<span><strong>Lần ' + cnlE(r.lan) + '</strong> - ' + cnlE(tm(r.at) || '--') + ' - ' + cnlE(r.by || '--') + ' - Tổng Mức xác minh: <strong>' + money(r.total) + '</strong></span>'
                + (old ? CNL_TAG_TRUOC : '') + '</span>'
                + (done ? '<span class="badge badge-success" style="white-space:nowrap;">Hoàn thành xác minh</span>' : '')
                + '</div>'
                + '<div class="vxm-round-body" id="' + id + '" style="display:none; padding:4px 12px 12px; border-top:1px solid #e2e8f0;">' + vxmRoundBodyHtml(claim, r, id) + '</div>'
                + '</div>';
        }).join('');
        var title = typeof vxmTitle === 'function' ? vxmTitle('fa-clock-rotate-left', 'Lịch sử các lần xác minh') : '<b>Lịch sử các lần xác minh</b>';
        return title + '<div id="xmHistoryList" class="vxm-history-list">' + blocks + '</div>';
    };
    // Lịch sử các lần thương lượng: lần của cán bộ trước kèm nhãn "Trước khi cử lại"
    var oT = window.gqlTlHistoryHtml;
    if (typeof oT === 'function') window.gqlTlHistoryHtml = function (claim) {
        var h = oT.apply(this, arguments);
        if (!h || !cnlCoTruocTl(claim)) return h;
        (claim.tlRounds || []).forEach(function (r, i) {
            if (!cnlTruoc(r)) return;
            h = h.replace(new RegExp('(data-lan="' + (r.lan || (i + 1)) + '"[\\s\\S]*?</span>)(</span>)'), '$1' + CNL_TAG_TRUOC + '$2');
        });
        return h;
    };
    // Khối Xác minh (chỉ xem) khi cán bộ được cử chưa lưu lần nào: "Chưa tiến hành xác minh thiệt hại" + Lịch sử các lần xác minh;
    // Khối Thương lượng (chỉ xem) hiển thị cả khi vụ việc đang Xác minh thiệt hại
    var oR = window.renderAccordions;
    if (typeof oR === 'function') window.renderAccordions = function (claim) {
        var res = oR.apply(this, arguments);
        try { cnlTuDauDecorate(claim); } catch (e) { if (window.console) console.warn('[cnl] tu dau', e); }
        return res;
    };
})();
function cnlTuDauDecorate(claim) {
    if (!claim || !(cnlCoTruocXm(claim) || cnlCoTruocTl(claim))) return;
    var xmRead = document.getElementById('xacminhReadBlock'), xmEdit = document.getElementById('xacminhEditBlock');
    if (xmRead && cnlCoTruocXm(claim) && !cnlXmMoi(claim).length && !(xmEdit && xmEdit.style.display !== 'none')) {
        xmRead.innerHTML = '<div style="font-size:12.5px; color:var(--text-muted); font-style:italic; margin-bottom:10px;">Chưa tiến hành xác minh thiệt hại</div>' + window.renderXmHistoryHtml(claim);
    }
    if (!cnlCoTruocTl(claim)) return;
    var hd = document.getElementById('accHead_thuongluong'), it = hd ? hd.closest('.accordion-item') : null;
    if (!it || it.style.display !== 'none') return;
    it.style.display = 'block';
    var n = 1;
    document.querySelectorAll('#detailSubTabKqXl > .accordion-item').forEach(function (x) {
        if (x.style.display === 'none') return;
        var sp = x.querySelector('.accordion-header > span');
        if (sp) sp.textContent = (n++) + '. ' + sp.textContent.replace(/^\s*\d+\.\s*/, '');
    });
}
(function () {
    // Đồng bộ kho luồng -> vụ việc: Quyết định cử lại được ký; vụ việc Chỉ yêu cầu phục hồi danh dự sau Thông báo thụ lý / sau Phân công cán bộ phục hồi danh dự
    var o = window.gqApplyRecord;
    if (typeof o !== 'function') return;
    window.gqApplyRecord = function (c, r, full) {
        try {
            var a = r && r.approval;
            if (c && a && a.kind === CNL_KIND && a.done && !a.cnlSynced && r.cuLai && r.cuLai.done) {
                if (full && r.gqData) Object.assign(c, JSON.parse(JSON.stringify(r.gqData)));
                var W = cnlW();
                W.addHistory(r, 'Ban hành văn bản', 'Ban hành Quyết định cử lại người giải quyết bồi thường (Mẫu 06/BTNN) đã ký số.', a.submittedBy);
                cnlApplyCuLaiToClaim(c, r, { method: 'Ký số' });
                return true;
            }
            if (c && r && cnlIsHonorA(c) && r.phddAssignee && r.status === 'Đang phục hồi danh dự' && !c.phddStarted) {
                cnlApplyPhddAssigned(c, r);
                return true;
            }
        } catch (e) { if (window.console) console.warn('[cnl] apply', e); }
        var res = o.apply(this, arguments);
        try {
            if (c && r && cnlKind(c) === 'honor' && !cnlIsCdpd(c) && r.status === CNL_PHDD_ST && canonicalClaimStatus(c.status) === CNL_PHDD_ST) cnlMarkThuLy(c, r);
            if (c && r && cnlKind(c) === 'both' && r.gqData && Array.isArray(r.gqData.phddOfficers) && !(c.phddOfficers && c.phddOfficers.length)) c.phddOfficers = JSON.parse(JSON.stringify(r.gqData.phddOfficers));
        } catch (e) { /* mockup */ }
        return res;
    };
})();

// ---------- A: Ký ngoài Thông báo thụ lý của vụ việc Chỉ yêu cầu phục hồi danh dự ----------
function cnlHonorNew(c) { return !!c && cnlKind(c) === 'honor' && !cnlIsCdpd(c); }
function cnlToPhddAssign(c) {
    var W = cnlW(), rec = cnlRec(c);
    if (!W || !rec) return;
    W.startPhddAssign(rec);
    W.addHistory(rec, CNL_PHDD_ST, 'Vụ việc Chỉ yêu cầu phục hồi danh dự: Thông báo thụ lý đã ban hành, chờ ' + W.unitName(rec.phddUnitId) + ' cử người phục hồi danh dự. Hồ sơ chuyển [' + CNL_PHDD_ST + '].', null, { kind: CNL_PHDD_ST });
    W.upsertRecord(rec);
    c.status = CNL_PHDD_ST;
    (c.timeline || []).forEach(function (t) { if (t && typeof t.desc === 'string' && /Thông báo thụ lý/.test(t.title || '')) t.desc = t.desc.split('[Cử người giải quyết bồi thường]').join('[' + CNL_PHDD_ST + ']'); });
    cnlMarkThuLy(c, rec);
    saveClaimsToLocal();
    renderClaimsTable();
}
(function () {
    var oS = window.tndSubmitOffline;
    if (typeof oS === 'function') window.tndSubmitOffline = function () {
        var c = typeof tndClaim !== 'undefined' ? tndClaim : null;
        if (!cnlHonorNew(c)) return oS.apply(this, arguments);
        var oc = window.showConfirmModal;
        window.showConfirmModal = function (msg, cb, opts) { return oc.call(this, String(msg).split('"Cử người giải quyết bồi thường"').join('"' + CNL_PHDD_ST + '"'), cb, opts); };
        try { return oS.apply(this, arguments); } finally { window.showConfirmModal = oc; }
    };
    var oI = window.tndxIssueOffline;
    if (typeof oI === 'function') window.tndxIssueOffline = function () {
        var c = typeof tndClaim !== 'undefined' ? tndClaim : null;
        if (!cnlHonorNew(c)) return oI.apply(this, arguments);
        var ot = window.showToast;
        window.showToast = function (m, t) { return ot.call(this, String(m).split('Cử người giải quyết bồi thường').join(CNL_PHDD_ST), t); };
        var res;
        try { res = oI.apply(this, arguments); } finally { window.showToast = ot; }
        try { cnlToPhddAssign(c); } catch (e) { if (window.console) console.warn('[cnl] ký ngoài thông báo thụ lý', e); }
        return res;
    };
    // Phiếu trình Mẫu 26/BTNN của cán bộ trong Danh sách cán bộ thực hiện phục hồi danh dự (không phải cán bộ chủ trì giải quyết bồi thường)
    var cnlBypass = '';
    var oSub = window.gqSubmit;
    if (typeof oSub === 'function') window.gqSubmit = function (claim, kind) {
        var W = cnlW();
        var tb = typeof CTVV_KIND !== 'undefined' ? CTVV_KIND : 'Thông báo tổ chức thực hiện phục hồi danh dự';
        if (W && kind === tb && W.isPhddOfficer) {
            var rec = cnlRec(claim), acting = gqActingUserId();
            if (rec && rec.chuTri !== acting && W.isPhddOfficer(rec, acting)) {
                cnlBypass = acting;
                try { return oSub.apply(this, arguments); } finally { cnlBypass = ''; }
            }
        }
        return oSub.apply(this, arguments);
    };
    var oEns = window.gqEnsureRecord;
    if (typeof oEns === 'function') window.gqEnsureRecord = function () {
        var r = oEns.apply(this, arguments);
        return cnlBypass && r ? Object.assign({}, r, { chuTri: cnlBypass }) : r;
    };
})();

// ---------- C: MH04 Khối Tiếp nhận và Thụ lý, Khối Thông tin xử lý và trình duyệt, Quyết định cử người trước đây; màn Ký duyệt ----------
function cnlField(label, html, full) {
    return '<div class="ktlv-f' + (full ? ' ktlv-full' : '') + '"><span class="ktlv-l">' + cnlE(label) + '</span>' + html + '</div>';
}
function cnlCapTable(list, c) {
    var rows = (list || []).map(function (o, i) {
        return '<tr><td class="c">' + (i + 1) + '</td><td>' + cnlE(o.name || cnlUserName(o.userId, c) || '-') + '</td><td>' + cnlE(o.position || '-') + '</td><td>' + cnlE(o.unit || '-') + '</td></tr>';
    }).join('') || '<tr><td colspan="4" class="c" style="color:#94a3b8;">-</td></tr>';
    return '<table class="mh04-cap ga-skip"><thead><tr><th class="c" style="width:50px;">STT</th><th>Họ và tên</th><th>Chức vụ</th><th>Đơn vị</th></tr></thead><tbody>' + rows + '</tbody></table>';
}
// Cán bộ thực hiện phục hồi danh dự tại Khối Tiếp nhận và Thụ lý hồ sơ
window.cnlTnPhddHtml = function (c) {
    try {
        var W = cnlW(), rec = cnlRec(c);
        if (!W || !rec) return '';
        if (cnlIsHonorA(c)) {
            var rt = (rec.phddRoutes || []).filter(function (x) { return x.type === 'officer'; }).pop();
            if (!rt || !rt.chuTri || rec.status === CNL_PHDD_ST) return '';
            var one = function (uid) { var u = W.getUser(uid); return { name: cnlUserName(uid, c), position: u ? u.title || '' : '', unit: u ? W.unitName(u.unitId) : '' }; };
            var list = [one(rt.chuTri)].concat((rt.phoiHop || []).map(one));
            return cnlField('Cán bộ thực hiện phục hồi danh dự', cnlCapTable(list, c), true);
        }
        if (cnlKind(c) !== 'both') return '';
        // [phds] Vụ việc bổ sung yêu cầu phục hồi danh dự tại Xác minh thiệt hại, Thương lượng: danh sách chỉ hiển thị tại khối của bước bổ sung
        if (c.phddBs || rec.phddBs) return '';
        var l = cnlPhList(c);
        return l.length ? cnlField('Cán bộ thực hiện phục hồi danh dự', cnlCapTable(l, c), true) : '';
    } catch (e) { return ''; }
};
// Cột Cán bộ xử lý (MH01): vụ việc Yêu cầu cả hai đã cử người -> 02 dòng GQBT / PHDD; vụ việc Chỉ yêu cầu phục hồi danh dự
// đã Chuyển chuyên viên -> cán bộ chủ trì rồi cán bộ phối hợp; trường hợp khác -> như cũ (trả về null để trang dùng cách cũ)
window.cnlOfficerCellHtml = function (c) {
    try {
        var W = cnlW(), rec = cnlRec(c);
        if (cnlIsHonorA(c)) {
            var rt = rec ? (rec.phddRoutes || []).filter(function (x) { return x.type === 'officer'; }).pop() : null;
            if (!rt || !rt.chuTri || rec.status === CNL_PHDD_ST) return null;
            return [rt.chuTri].concat(rt.phoiHop || []).map(function (u) { return cnlE(cnlUserName(u, c)); }).join(', ');
        }
        if (cnlKind(c) !== 'both') return null;
        var gq = cnlGqList(c), ph = cnlPhList(c);
        if (!gq.length || !ph.length) return null;
        var names = function (l) { return l.map(function (o) { return cnlE(o.name || ''); }).filter(Boolean).join(', '); };
        return 'GQBT: ' + names(gq) + '<br>PHDD: ' + names(ph);
    } catch (e) { return null; }
};
// Khối Thông tin xử lý và trình duyệt: danh sách cán bộ của phiếu trình Cử người / Cử lại người giải quyết bồi thường
function cnlWfLists(c, r) {
    var a = r && r.approval;
    if (!a || (a.kind !== CNL_CNG_KIND && a.kind !== CNL_KIND)) return null;
    var act = a.action || {};
    var W = cnlW();
    var gq = (act.officersText && act.officersText.length ? act.officersText : (act.officers || []).map(function (o) { var u = W.getUser(o.userId); return { name: u ? u.name : o.userId, position: o.position || (u ? u.title : ''), unit: o.unit || (u ? W.unitName(u.unitId) : '') }; }));
    var ph = a.kind === CNL_KIND ? cnlPhList(c) : (act.phddOfficers || []);
    var cl = a.kind === CNL_KIND ? (r.cuLai && !r.cuLai.done ? r.cuLai : ((r.cuLaiHistory || []).slice(-1)[0] || {})) : null;
    return { gq: gq, ph: ph, cl: cl };
}
window.cnlWfExtraHtml = function (c, r) {
    try {
        var x = cnlWfLists(c, r);
        if (!x) return '';
        cnlCss();
        // Khối Thông tin cử lại (chế độ MH04: không có bảng cán bộ cũ - xem tại Khối Tiếp nhận và Thụ lý hồ sơ) đặt trên các danh sách cán bộ mới
        var h = x.cl ? '<div class="ktlv-f ktlv-full"><div class="cnl-culai-box cnl-culai-card">' + cnlCuLaiInfoHtml(c, r, x.cl, 'mh04') + '</div></div>' : '';
        h += cnlField('Danh sách cán bộ giải quyết bồi thường', cnlCapTable(x.gq, c), true);
        if (x.ph && x.ph.length) h += cnlField('Danh sách cán bộ thực hiện phục hồi danh dự', cnlCapTable(x.ph, c), true);
        return h;
    } catch (e) { return ''; }
};
(function () {
    // Màn Ký duyệt / Từ chối của Lãnh đạo: thêm danh sách cán bộ của phiếu trình
    var o = window.gqldSummaryHtml;
    if (typeof o === 'function') window.gqldSummaryHtml = function (W, rec, claim) {
        var h = o.apply(this, arguments);
        try {
            var x = cnlWfLists(claim, rec);
            if (!x) return h;
            cnlCss();
            // Loại trình Cử lại: box "Thông tin cử lại" 03 ô (Lựa chọn cử lại, Bước đang xử lý, Quyết định cử người đang có hiệu lực), cột phải ngay dưới
            // Thông tin tổng quan, cột hẹp -> 01 cột; tiếp theo box "Danh sách cán bộ giải quyết bồi thường" 02 bảng: Trước khi cử lại (cán bộ đang được cử
            // giải quyết) và Sau khi cử lại (danh sách của phiếu trình, dòng đầu là cán bộ chủ trì). Tài liệu ban hành / không ban hành kèm theo theo màn Ký duyệt dùng chung.
            if (x.cl) {
                var truoc = x.cl.prevOfficers && x.cl.prevOfficers.length ? x.cl.prevOfficers : cnlGqList(claim);
                var nhan = function (t) { return '<div style="font-weight:600; margin:8px 0 4px; font-size:12.5px;">' + t + '</div>'; };
                return h + '<div class="gqld-box cnl-culai-box narrow"><div class="gqld-box-title"><i class="fa-solid fa-user-clock"></i> Thông tin cử lại</div>' + cnlCuLaiInfoHtml(claim, rec, x.cl, 'kd') + '</div>'
                    + '<div class="gqld-box cnl-truoc-sau"><div class="gqld-box-title"><i class="fa-solid fa-users"></i> Danh sách cán bộ giải quyết bồi thường</div>'
                    + nhan('Trước khi cử lại (cán bộ đang được cử giải quyết)') + cnlOfficerTable(truoc, claim)
                    + nhan('Sau khi cử lại (cán bộ được cử theo Quyết định cử lại)') + cnlOfficerTable(x.gq, claim)
                    + '</div>';
            }
            // Loại trình Cử người: box "Danh sách cán bộ được cử" (Danh sách cán bộ giải quyết bồi thường, Danh sách cán bộ thực hiện phục hồi danh dự)
            var box = '<div class="gqld-box"><div class="gqld-box-title"><i class="fa-solid fa-users"></i> Danh sách cán bộ được cử</div>'
                + '<div style="font-weight:600; margin:8px 0 4px; font-size:12.5px;">Danh sách cán bộ giải quyết bồi thường</div>' + cnlOfficerTable(x.gq, claim)
                + (x.ph && x.ph.length ? '<div style="font-weight:600; margin:8px 0 4px; font-size:12.5px;">Danh sách cán bộ thực hiện phục hồi danh dự</div>' + cnlOfficerTable(x.ph, claim) : '')
                + '</div>';
            return h + box;
        } catch (e) { return h; }
    };
    var oTitle = window.gqldDocTitle;
    if (typeof oTitle === 'function') window.gqldDocTitle = function (kind) {
        if (kind === CNL_KIND) return 'QUYẾT ĐỊNH CỬ LẠI NGƯỜI GIẢI QUYẾT BỒI THƯỜNG';
        return oTitle.apply(this, arguments);
    };
})();
// Khối "Quyết định cử người giải quyết bồi thường trước đây" (SRS gq-cng-truoc-gql): Accordion (Read-only), đặt dưới lần cử đang có hiệu lực,
// cả khối mặc định thu gọn (chỉ dòng tiêu đề, mũi tên mở). Mỗi lần cử trước 01 mục, lần gần nhất trên cùng, mục mặc định thu gọn;
// tiêu đề mục: Thời điểm ban hành. Mở mục: như lần cử đang có hiệu lực - bảng Cán bộ được cử giải quyết, thẻ tệp Quyết định cử người,
// Tài liệu ban hành kèm theo (dùng lại ktlvFileHtml, ktlvDocsField, bảng mh04-cap của khối hiện tại; không hiển thị Tài liệu không ban hành kèm theo
// như khối hiện tại). Danh sách cán bộ thực hiện phục hồi danh dự không đổi khi cử lại: bảng chỉ hiển thị trong mục khi danh sách của lần cử đó khác lần hiện tại.
var cnlOldSeq = 0;
function cnlOldCapTable(list) {
    var rows = (list || []).map(function (o, i) {
        var nm = o && (o.name || o.hoTen) ? (o.name || o.hoTen) : (typeof o === 'string' ? o : '');
        return '<tr><td class="c">' + (i + 1) + '</td><td>' + cnlE(nm || '-') + '</td><td>' + cnlE((o && o.position) || '-') + '</td><td>' + cnlE((o && o.unit) || '-') + '</td></tr>';
    }).join('') || '<tr><td colspan="4" class="c" style="color:#94a3b8;">-</td></tr>';
    return '<table class="mh04-cap"><thead><tr><th class="c" style="width:50px;">STT</th><th>Họ và tên</th><th>Chức vụ</th><th>Đơn vị</th></tr></thead><tbody>' + rows + '</tbody></table>';
}
function cnlOldNames(list) { return (list || []).map(function (o) { return o && (o.name || o.hoTen) ? String(o.name || o.hoTen).trim() : ''; }).filter(Boolean).join('|'); }
window.gqlCngOldHtml = function (claim) {
    var list = Array.isArray(claim.cngOld) ? claim.cngOld : [];
    if (!list.length) return '';
    if (typeof gqlCss === 'function') gqlCss();
    if (typeof ktlvCss === 'function') ktlvCss();
    if (typeof tlktCss === 'function') { try { tlktCss(); } catch (e) { /* mockup */ } }
    var curPh = cnlOldNames((claim.qdCuNguoi || {}).phddOfficers || []);
    var items = list.slice().reverse().map(function (x) {
        var q = x.qdCuNguoi || {};
        var id = 'cnlOld' + (++cnlOldSeq);
        var gq = (x.appointedOfficers && x.appointedOfficers.length) ? x.appointedOfficers : (q.officers || []);
        var ph = q.phddOfficers || [];
        var fn = q.signedFile || q.fileName || '';
        var at = q.issuedAt || '-';
        var field = function (label, html) { return '<div class="ktlv-f ktlv-full"><span class="ktlv-l">' + cnlE(label) + '</span>' + html + '</div>'; };
        var body = '<div class="mh04-tn-grid">'
            + field('Cán bộ được cử giải quyết', cnlOldCapTable(gq))
            + (ph.length && cnlOldNames(ph) !== curPh ? field('Cán bộ thực hiện phục hồi danh dự', cnlOldCapTable(ph)) : '')
            + field('Quyết định cử người giải quyết bồi thường', typeof ktlvFileHtml === 'function' ? ktlvFileHtml(fn, '') : cnlE(fn || '-'))
            + (typeof ktlvDocsField === 'function' ? ktlvDocsField('Tài liệu ban hành kèm theo', typeof tlktIssuedOnly === 'function' ? tlktIssuedOnly(q.attachments || []) : (q.attachments || []).filter(function (d) { return d && d.scope === 'issued'; })) : '')
            + '</div>';
        return '<div class="vxm-round cnl-old-round" style="border:1px solid #e2e8f0; border-radius:6px; margin-bottom:8px; background:#fff; overflow:hidden;">'
            + '<div class="vxm-round-head" id="' + id + '_head" onclick="vxmToggle(\'' + id + '\')" style="display:flex; align-items:center; gap:8px; padding:9px 12px; background:#f8fafc; cursor:pointer; font-size:12.5px;">'
            + '<i class="fa-solid fa-chevron-down" id="' + id + '_icon" style="color:#64748b;"></i>'
            + '<span><strong>Thời điểm ban hành:</strong> ' + cnlE(at) + '</span></div>'
            + '<div class="vxm-round-body" id="' + id + '" style="display:none; padding:10px 12px 12px; border-top:1px solid #e2e8f0;">' + body + '</div>'
            + '</div>';
    }).join('');
    // Cả khối thu gọn mặc định: dòng tiêu đề có mũi tên bên phải, click để mở rộng / thu gọn (vxmToggle)
    var oid = 'cnlOldAll' + (++cnlOldSeq);
    return '<div class="gql-box" id="gqlCngOldBlock"><div class="gql-box-h" id="' + oid + '_head" onclick="vxmToggle(\'' + oid + '\')" style="cursor:pointer; border-bottom:0;"><i class="fa-solid fa-user-clock"></i> Quyết định cử người giải quyết bồi thường trước đây'
        + '<i class="fa-solid fa-chevron-down" id="' + oid + '_icon" style="margin-left:auto; color:#64748b;"></i></div>'
        + '<div id="' + oid + '" style="display:none; padding:10px 12px 2px; border-top:1px solid #e2e8f0;">' + items + '</div></div>';
};

// ---------- Vụ việc Chỉ yêu cầu phục hồi danh dự còn ở "Cử người giải quyết bồi thường" (dữ liệu cũ): chuyển "Cử người phục hồi danh dự" ----------
function cnlMigrateHonor() {
    var W = cnlW(), n = 0;
    if (!W || typeof claimsList === 'undefined') return 0;
    claimsList.forEach(function (c) {
        if (!cnlHonorNew(c)) return;
        var r0 = cnlRec(c);
        // Hồ sơ luồng đã ở Cử người phục hồi danh dự nhưng chưa có đơn vị đang phân công (dữ liệu mẫu chuyển từ Xác định CQGQBT): gán cơ quan giải quyết bồi thường của hồ sơ
        if (r0 && r0.status === CNL_PHDD_ST && !r0.phddUnitId) {
            W.startPhddAssign(r0);
            W.upsertRecord(r0);
            cnlMarkThuLy(c, r0);
            n++;
            return;
        }
        if (canonicalClaimStatus(c.status) !== 'Cử người giải quyết bồi thường') return;
        var rec = cnlRec(c);
        if (!rec || rec.status !== 'Cử người giải quyết bồi thường') return;
        W.startPhddAssign(rec);
        W.addHistory(rec, CNL_PHDD_ST, 'Vụ việc Chỉ yêu cầu phục hồi danh dự không ra Quyết định cử người giải quyết bồi thường; chờ ' + W.unitName(rec.phddUnitId) + ' cử người phục hồi danh dự. Hồ sơ chuyển [' + CNL_PHDD_ST + '].', rec.chuTri, { kind: CNL_PHDD_ST });
        W.upsertRecord(rec);
        c.status = CNL_PHDD_ST;
        if (!Array.isArray(c.timeline)) c.timeline = [];
        c.timeline.push({ title: CNL_PHDD_ST, date: cnlToday(), desc: 'Vụ việc Chỉ yêu cầu phục hồi danh dự: chờ Lãnh đạo cử người phục hồi danh dự. Hồ sơ chuyển sang trạng thái [' + CNL_PHDD_ST + '].', status: 'completed' });
        cnlMarkThuLy(c, rec);
        n++;
    });
    return n;
}

// ---------- Dữ liệu mẫu BT-2026-640 .. BT-2026-656 (cán bộ mẫu CB1 - tài khoản luồng canbonv; Trưởng phòng tpbt, Cục trưởng cuctruong;
// Cử lại người giải quyết bồi thường do Lãnh đạo cơ quan giải quyết bồi thường - Thứ trưởng khoiml) ----------
var CNL_SEED_VER = '20261217cnl13';
var CNL_SEED_KEY = 'btnn_cnl_seed_v';
var CNL_SEEDS = [
    { id: 'CNL-640', code: 'BT-2026-640', kind: 'honor', st: 'phdd_cho', nyc: 'Hoàng Văn Phúc', birth: '14/02/1979', ward: 'Phường Ba Đình', addr: 'Số 21 phố Quán Thánh', field: 'hình sự',
        hanhVi: 'Ông Hoàng Văn Phúc bị khởi tố, tạm giam; cơ quan điều tra ra quyết định đình chỉ điều tra do hành vi không cấu thành tội phạm.', vb: 'Quyết định đình chỉ điều tra số 40/QĐ-CSĐT ngày 12/11/2026' },
    { id: 'CNL-641', code: 'BT-2026-641', kind: 'honor', st: 'phdd_dang', nyc: 'Lê Thị Thanh Hương', birth: '03/08/1986', ward: 'Phường Hoàn Kiếm', addr: 'Số 9 phố Hàng Gai', field: 'hình sự',
        hanhVi: 'Bà Lê Thị Thanh Hương bị truy tố, xét xử sơ thẩm; bản án phúc thẩm tuyên không phạm tội.', vb: 'Bản án hình sự phúc thẩm số 70/2026/HS-PT ngày 10/11/2026' },
    { id: 'CNL-642', code: 'BT-2026-642', kind: 'both', st: 'cng', nyc: 'Ngô Quang Vinh', birth: '22/05/1975', ward: 'Phường Đống Đa', addr: 'Số 45 phố Tây Sơn', field: 'hình sự',
        hanhVi: 'Ông Ngô Quang Vinh bị tạm giữ, khởi tố; viện kiểm sát ra quyết định đình chỉ vụ án do không phạm tội.', vb: 'Quyết định đình chỉ vụ án số 30/QĐ-VKS ngày 08/11/2026', th: [[2, 'Thu nhập thực tế bị mất trong thời gian bị tạm giữ, tạm giam', 96000000]] },
    { id: 'CNL-643', code: 'BT-2026-643', kind: 'both', st: 'cng_cho', nyc: 'Đặng Văn Toàn', birth: '11/09/1982', ward: 'Phường Cầu Giấy', addr: 'Số 18 phố Trần Thái Tông', field: 'hình sự',
        hanhVi: 'Ông Đặng Văn Toàn bị khởi tố bị can; tòa án cấp sơ thẩm tuyên không phạm tội, bản án có hiệu lực pháp luật.', vb: 'Bản án hình sự sơ thẩm số 91/2026/HS-ST ngày 02/11/2026', th: [[2, 'Thu nhập thực tế bị mất', 72000000], [1, 'Tài sản bị kê biên hư hỏng', 35000000]] },
    { id: 'CNL-644', code: 'BT-2026-644', kind: 'both', st: 'xm', nyc: 'Phạm Thị Ngọc Anh', birth: '30/01/1990', ward: 'Phường Thanh Xuân', addr: 'Số 6 phố Khương Đình', field: 'hình sự',
        hanhVi: 'Bà Phạm Thị Ngọc Anh bị tạm giam; cơ quan điều tra ra quyết định đình chỉ điều tra do không phạm tội.', vb: 'Quyết định đình chỉ điều tra số 52/QĐ-CSĐT ngày 01/11/2026', th: [[2, 'Thu nhập thực tế bị mất trong 05 tháng tạm giam', 85000000]] },
    { id: 'CNL-645', code: 'BT-2026-645', kind: 'both', st: 'dung', nyc: 'Vũ Đức Mạnh', birth: '07/07/1977', ward: 'Phường Hai Bà Trưng', addr: 'Số 33 phố Bạch Mai', field: 'hình sự',
        hanhVi: 'Ông Vũ Đức Mạnh bị khởi tố, tạm giam; tòa án cấp phúc thẩm tuyên không phạm tội.', vb: 'Bản án hình sự phúc thẩm số 64/2026/HS-PT ngày 25/10/2026', th: [[2, 'Thu nhập thực tế bị mất', 60000000]] },
    { id: 'CNL-646', code: 'BT-2026-646', kind: 'both', st: 'cl_unit', prev: 'Thương lượng', opt: 1, nyc: 'Trịnh Thị Lan', birth: '19/12/1984', ward: 'Phường Long Biên', addr: 'Số 12 phố Nguyễn Văn Cừ', field: 'hình sự',
        hanhVi: 'Bà Trịnh Thị Lan bị khởi tố, tạm giam; viện kiểm sát ra quyết định đình chỉ vụ án do hành vi không cấu thành tội phạm.', vb: 'Quyết định đình chỉ vụ án số 26/QĐ-VKS ngày 20/10/2026', th: [[2, 'Thu nhập thực tế bị mất', 120000000]],
    },
    { id: 'CNL-647', code: 'BT-2026-647', kind: 'money', st: 'cl_off', prev: 'Xác minh thiệt hại', opt: 2, old: 'ducpm', nyc: 'Bùi Văn Khang', birth: '05/03/1972', ward: 'Phường Tây Hồ', addr: 'Số 7 ngõ 52 Âu Cơ', field: 'hành chính',
        hanhVi: 'Ông Bùi Văn Khang bị xử phạt vi phạm hành chính, tịch thu phương tiện; quyết định xử phạt sau đó bị hủy do không đúng thẩm quyền.', vb: 'Quyết định hủy Quyết định xử phạt số 18/QĐ-HQĐ ngày 15/10/2026', th: [[1, 'Phương tiện bị tịch thu hư hỏng', 150000000]],
    },
    { id: 'CNL-648', code: 'BT-2026-648', kind: 'both', st: 'cl_cho', prev: 'Thương lượng', opt: 2, old: 'ducpm', nyc: 'Lý Thị Mai', birth: '28/06/1988', ward: 'Phường Hoàng Mai', addr: 'Số 15 phố Tam Trinh', field: 'hình sự',
        hanhVi: 'Bà Lý Thị Mai bị khởi tố bị can; cơ quan điều tra ra quyết định đình chỉ điều tra đối với bị can do không phạm tội.', vb: 'Quyết định đình chỉ điều tra số 47/QĐ-CSĐT ngày 18/10/2026', th: [[2, 'Thu nhập thực tế bị mất', 66000000]],
    },
    { id: 'CNL-649', code: 'BT-2026-649', kind: 'money', st: 'cl_tra', prev: 'Xác minh thiệt hại', opt: 1, old: 'ducpm', nyc: 'Đoàn Văn Hải', birth: '17/04/1980', ward: 'Phường Hà Đông', addr: 'Số 3 phố Quang Trung', field: 'hành chính',
        hanhVi: 'Ông Đoàn Văn Hải bị cưỡng chế tháo dỡ công trình trái quy định; quyết định cưỡng chế sau đó bị hủy.', vb: 'Quyết định hủy Quyết định cưỡng chế số 09/QĐ-HQĐ ngày 30/10/2026', th: [[1, 'Công trình bị tháo dỡ', 210000000]],
        reject: 'Đề nghị ghi rõ chức vụ của cán bộ được cử lại tại Quyết định.' },
    { id: 'CNL-650', code: 'BT-2026-650', kind: 'both', st: 'cl_xong', prev: 'Thương lượng', opt: 1, nyc: 'Kim Thị Hồng', birth: '09/10/1983', ward: 'Phường Ô Chợ Dừa', addr: 'Số 27 phố Xã Đàn', field: 'hình sự',
        hanhVi: 'Bà Kim Thị Hồng bị tạm giữ hình sự; cơ quan điều tra ra quyết định hủy bỏ quyết định tạm giữ do không có căn cứ.', vb: 'Quyết định hủy bỏ quyết định tạm giữ số 35/QĐ-CSĐT ngày 12/10/2026', th: [[2, 'Thu nhập thực tế bị mất', 48000000]],
    },
    { id: 'CNL-651', code: 'BT-2026-651', kind: 'money', st: 'cl_xong', prev: 'Thương lượng', opt: 2, nyc: 'Mạc Văn Đông', birth: '13/11/1970', ward: 'Phường Kim Liên', addr: 'Số 4 phố Phạm Ngọc Thạch', field: 'hành chính',
        hanhVi: 'Ông Mạc Văn Đông bị thu hồi giấy phép kinh doanh trái quy định; quyết định thu hồi sau đó bị hủy.', vb: 'Quyết định hủy Quyết định thu hồi giấy phép số 21/QĐ-HQĐ ngày 05/10/2026', th: [[3, 'Thu nhập bị mất do tạm dừng kinh doanh', 180000000]],
    },
    // Phân hệ Quyết định GQBT: vụ việc Chờ ban hành QĐ được cử lại theo Lựa chọn 2; cán bộ cũ Phạm Minh Đức, cán bộ mới CB1 (canbonv) lập Quyết định
    { id: 'CNL-652', code: 'BT-2026-652', kind: 'money', st: 'cl_xong', prev: 'Chờ ban hành QĐ', opt: 2, old: 'ducpm', nw: 'canbonv', nyc: 'Tạ Văn Quyết', birth: '21/08/1975', ward: 'Phường Đống Đa', addr: 'Số 18 phố Tôn Đức Thắng', field: 'hành chính',
        hanhVi: 'Ông Tạ Văn Quyết bị tịch thu hàng hóa trái quy định; quyết định tịch thu sau đó bị hủy.', vb: 'Quyết định hủy Quyết định tịch thu số 33/QĐ-HQĐ ngày 15/10/2026', th: [[1, 'Tài sản bị tịch thu không trả lại được', 95000000]],
    },
    // Phiếu trình Cử lại tích "Đóng dấu cơ quan" (Ký số trên hệ thống): Lãnh đạo cấp cuối đã ký duyệt, chờ Văn thư ban hành (Bảng cấp trình ký có dòng Văn thư)
    { id: 'CNL-653', code: 'BT-2026-653', kind: 'money', st: 'cl_vt', prev: 'Xác minh thiệt hại', opt: 2, old: 'ducpm', dd: true, nyc: 'Hồ Văn Lâm', birth: '02/09/1981', ward: 'Phường Cầu Giấy', addr: 'Số 12 phố Dịch Vọng Hậu', field: 'hành chính',
        hanhVi: 'Ông Hồ Văn Lâm bị buộc tháo dỡ biển hiệu quảng cáo trái quy định; quyết định cưỡng chế sau đó bị hủy.', vb: 'Quyết định hủy Quyết định cưỡng chế số 14/QĐ-HQĐ ngày 22/10/2026', th: [[1, 'Biển hiệu quảng cáo bị tháo dỡ hư hỏng', 64000000]],
    },
    // Phiếu trình Cử lại tích "Đóng dấu cơ quan": Văn thư trả lại -> Bị trả lại (Bảng cấp trình ký dòng Văn thư: [thời điểm] - Trả lại + lý do)
    { id: 'CNL-654', code: 'BT-2026-654', kind: 'money', st: 'cl_vt_tra', prev: 'Thương lượng', opt: 1, old: 'ducpm', dd: true, nyc: 'Đinh Thị Thu', birth: '25/03/1987', ward: 'Phường Thanh Xuân', addr: 'Số 40 phố Nguyễn Tuân', field: 'hành chính',
        hanhVi: 'Bà Đinh Thị Thu bị đình chỉ hoạt động kinh doanh trái quy định; quyết định đình chỉ sau đó bị hủy.', vb: 'Quyết định hủy Quyết định đình chỉ hoạt động số 27/QĐ-HQĐ ngày 28/10/2026', th: [[3, 'Thu nhập bị mất do đình chỉ hoạt động kinh doanh', 132000000]],
        reject: 'Quyết định chưa ghi đủ nơi nhận theo Điều 4, đề nghị bổ sung trước khi đóng dấu, ban hành.' },
    // Giải quyết lại yêu cầu bồi thường, cán bộ trước Phạm Minh Đức, cán bộ được cử CB1 (canbonv): vụ việc ở Xác minh thiệt hại,
    // kết quả xác minh, thương lượng của cán bộ trước chỉ xem trong Lịch sử (nhãn "Trước khi cử lại"), form để trống
    { id: 'CNL-655', code: 'BT-2026-655', kind: 'money', st: 'cl_xong', prev: 'Thương lượng', opt: 1, old: 'ducpm', nw: 'canbonv', nyc: 'Lương Văn Tùng', birth: '12/06/1979', ward: 'Phường Giảng Võ', addr: 'Số 25 phố Giảng Võ', field: 'hành chính',
        hanhVi: 'Ông Lương Văn Tùng bị thu hồi chứng chỉ hành nghề trái quy định; quyết định thu hồi sau đó bị hủy.', vb: 'Quyết định hủy Quyết định thu hồi chứng chỉ hành nghề số 41/QĐ-HQĐ ngày 20/10/2026', th: [[2, 'Thu nhập bị mất do không được hành nghề', 156000000]],
    },
    // Như BT-2026-655; CB1 đã hoàn thành xác minh lần mới, vụ việc ở Thương lượng: kết quả thương lượng của cán bộ trước chỉ xem trong Lịch sử
    { id: 'CNL-656', code: 'BT-2026-656', kind: 'money', st: 'cl_xong', prev: 'Thương lượng', opt: 1, old: 'ducpm', nw: 'canbonv', xmMoi: true, nyc: 'Châu Thị Diệu Linh', birth: '08/02/1985', ward: 'Phường Bạch Mai', addr: 'Số 14 phố Lê Thanh Nghị', field: 'hành chính',
        hanhVi: 'Bà Châu Thị Diệu Linh bị niêm phong cơ sở kinh doanh trái quy định; quyết định niêm phong sau đó bị hủy.', vb: 'Quyết định hủy Quyết định niêm phong số 37/QĐ-HQĐ ngày 16/10/2026',
        th: [[2, 'Thu nhập bị mất do cơ sở kinh doanh bị niêm phong', 118000000], [1, 'Hàng hóa bị hư hỏng trong thời gian niêm phong', 42000000]],
    }
];
function cnlSeedUnitName() { var W = cnlW(); return W ? W.unitName('CĐK-01') : 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước'; }
function cnlSeedRow(uid) {
    var W = cnlW(), unit = cnlSeedUnitName();
    if (uid === CNL_CB1.id) return { userId: '', freeText: false, name: CNL_CB1.name, position: 'Chuyên viên', email: '', unit: unit };
    var u = W.getUser(uid);
    return { userId: uid, freeText: false, name: u ? u.name : uid, position: u ? u.title : '', email: u ? u.email : '', unit: unit };
}
// Tài liệu kèm theo Quyết định cử người giải quyết bồi thường lần đầu của dữ liệu mẫu: 01 tài liệu ban hành kèm theo, 01 tài liệu không ban hành kèm theo (đơn vị trình BTP-01)
function cnlSeedQdDocs(c) {
    var vv = c.maVuViec || c.code;
    return [
        { name: 'Danh sách tài liệu, chứng cứ giao cán bộ giải quyết bồi thường', scope: 'issued', unit: 'BTP-01', file: { id: '', name: 'Danh_sach_tai_lieu_giao_can_bo_' + vv + '.pdf', size: '186 KB' } },
        { name: 'Tờ trình đề xuất cử người giải quyết bồi thường', scope: 'internal', unit: 'BTP-01', file: { id: '', name: 'To_trinh_cu_nguoi_GQBT_' + vv + '.pdf', size: '142 KB' } }
    ];
}
// Tài liệu kèm theo phiếu trình Quyết định cử lại của dữ liệu mẫu: 01 tài liệu ban hành kèm theo, 01 tài liệu không ban hành kèm theo
function cnlSeedClDocs(c) {
    var vv = c.maVuViec || c.code;
    return [
        { name: 'Phụ lục danh sách hồ sơ, tài liệu bàn giao cho cán bộ được cử lại', scope: 'issued', unit: 'BTP-01', file: { id: '', name: 'Phu_luc_ban_giao_ho_so_cu_lai_' + vv + '.pdf', size: '118 KB' } },
        { name: 'Tờ trình đề xuất cử lại người giải quyết bồi thường', scope: 'internal', unit: 'BTP-01', file: { id: '', name: 'To_trinh_cu_lai_GQBT_' + vv + '.pdf', size: '152 KB' } }
    ];
}
// Phiếu trình tích "Đóng dấu cơ quan" (Ký số trên hệ thống): Đơn vị ban hành Cục, Văn thư theo cấu hình con dấu của đơn vị
function cnlSeedDongDau() {
    var W = cnlW(), dv = 'CĐK-01';
    var vt = window.BTNN_PCKD && BTNN_PCKD.vanThuText ? BTNN_PCKD.vanThuText(dv) : '';
    return { dongDau: true, banHanh: { soKyHieu: '', diaDanh: 'Hà Nội', ngayVanBan: '', ngayChu: '', dongDau: true, donViBanHanh: dv, donViBanHanhTen: W.unitName(dv), vanThu: vt, viTri: { so: null, ngay: null, dau: null }, datViTri: { so: false, ngay: false, dau: false } } };
}
function cnlSeedClaim(s) {
    var W = cnlW();
    var vv = 'VVBT-' + s.code.replace(/^BT-/, '');
    try { vv = W.uniqueVuViecFor(s.code, vv) || vv; } catch (e) { /* mockup */ }
    var th = (s.th || []).map(function (x) { return { type: x[0], calc: x[1], val: x[2] }; });
    var total = th.reduce(function (a, x) { return a + x.val; }, 0);
    var date = '01/12/2026', addr = s.addr + ', ' + s.ward + ', Thành phố Hà Nội', n3 = s.code.slice(-3);
    return {
        id: s.id, code: s.code, maVuViec: vv, date: date, deadline: '30/12/2026', cnlSeed: CNL_SEED_VER, cnlCb1: true,
        nguonHoSo: 'Tiếp nhận mới', hinhThucTiepNhan: 'Trực tiếp', requestType: s.kind, restoreHonor: s.kind !== 'money', phddStarted: false,
        phddFormApology: s.kind !== 'money', phddFormNews: false, victimAlive: 'yes', victimAliveStatus: 'Còn sống',
        fieldGroup: s.field, nyc: s.nyc, nycName: s.nyc, nycType: 'Cá nhân', nycBirth: s.birth, role: 'Người bị thiệt hại',
        nycCardType: 'CMND/CCCD/Chứng minh quân đội', cardType: 'CMND/CCCD/Chứng minh quân đội', nycCardNo: '0010' + n3 + '01' + n3, cardNo: '0010' + n3 + '01' + n3,
        nycCardPlace: 'Cục Cảnh sát QLHC về TTXH', nycPhone: '09120' + n3 + '64', phone: '09120' + n3 + '64', nycCountry: 'Việt Nam', nycTinhThanh: 'Hà Nội',
        nycPhuongXa: s.ward, nycAddressDetail: s.addr, address: addr, hanhVi: s.hanhVi,
        nhanQua: s.kind === 'honor' ? 'Danh dự, uy tín của người bị thiệt hại bị xâm phạm do hành vi của người thi hành công vụ.' : 'Người bị thiệt hại bị thiệt hại về vật chất và tinh thần do hành vi của người thi hành công vụ.',
        notifyMethod: 'Qua dịch vụ bưu chính', notifyAddress: addr, requestDocDate: '28/11/2026', applicableLaw: 'Luật Trách nhiệm bồi thường của Nhà nước năm 2017',
        agency: W.unitName('BTP-01'), vanBanCanCu: [{ name: s.vb, file: s.code + '_Van_ban_can_cu.pdf' }], files: [], officers: [],
        thietHaiList: th, totalNum: total, advanceNum: 0, assignedOfficer: CNL_CB1.name, slaStatus: 'normal', slaText: '', specialStatusLogs: [],
        status: 'Cử người giải quyết bồi thường',
        thongBaoThuLy: { soKyHieu: n3 + '/TB-CĐK', ngay: '03/12/2026', noiNhan: ['- Như trên;', '- Lưu: VT, HSVV.'], fileName: 'Mau_04_BTNN_Thong_bao_thu_ly_' + vv + '_da_ky.pdf', formNo: 'Mẫu số 04/BTNN', signingMethod: 'Ký số', issuedAt: '03/12/2026', attachments: [] },
        reporting: { thulyDate: '03/12/2026', noticeDate: '03/12/2026' },
        timeline: [
            { title: 'Tiếp nhận hồ sơ', date: date, desc: 'Tiếp nhận văn bản yêu cầu ' + (s.kind === 'honor' ? 'phục hồi danh dự' : 'bồi thường') + ' trực tiếp tại trụ sở.', status: 'completed' },
            { title: 'Chuyển chuyên viên phụ trách trực tiếp', date: '02/12/2026', desc: 'Trưởng phòng phân công ' + CNL_CB1.name + ' chủ trì xử lý hồ sơ.', status: 'completed' }
        ]
    };
}
function cnlSeedRec(c, s, status) {
    var W = cnlW();
    var rec = W.ensureClaimRecord({
        code: c.code, gqClaimId: c.id, nycName: c.nyc, nyc: c.nyc, maVuViec: c.maVuViec, linhVuc: typeof getFieldGroupName === 'function' ? getFieldGroupName(c.fieldGroup) : c.fieldGroup, hanhVi: c.hanhVi,
        nguonHoSo: c.nguonHoSo, hinhThucTiepNhan: c.hinhThucTiepNhan, date: c.date, receivedAt: c.date, chuTri: CNL_CB1.id, createdBy: CNL_CB1.id,
        rootUnitId: 'BTP-01', currentUnitId: 'PLN-02', status: status, requestKind: s.kind
    });
    rec.routes = [
        { id: 'R' + c.code + 'a', type: 'unit', fromUnitId: 'CĐK-01', fromUserId: 'cuctruong', toUnitId: 'PLN-02', toLeaders: ['tpbt'], note: 'Giao Phòng xử lý hồ sơ.', at: '08:30 01/12/2026', state: 'Đã xử lý' },
        { id: 'R' + c.code + 'b', type: 'officer', fromUnitId: 'PLN-02', fromUserId: 'tpbt', chuTri: CNL_CB1.id, phoiHop: [], phoiHopV: 2, note: 'Chủ trì xử lý hồ sơ.', at: '09:00 02/12/2026', state: 'Đã xử lý' }
    ];
    rec.receivedBy = W.userName('cuctruong');
    rec.history = [
        { at: '08:30 01/12/2026', userId: 'cuctruong', userName: W.userName('cuctruong'), action: 'Phân công', note: 'Phân công ' + W.unitName('PLN-02') + ' - ' + W.userName('tpbt') + '.' },
        { at: '09:00 02/12/2026', userId: 'tpbt', userName: W.userName('tpbt'), action: 'Chuyển chuyên viên phụ trách trực tiếp', note: 'Chủ trì: ' + CNL_CB1.name + '.' }
    ];
    rec.status = status;
    W.upsertRecord(rec);
    return W.getRecord(c.code);
}
function cnlSeedLevels() { return [{ leader: 'tpbt', kyNhay: false, kySo: false }, { leader: 'cuctruong', kyNhay: false, kySo: true }]; }
function cnlSeedApproveAll(W, code) {
    for (var i = 0; i < 4; i++) {
        var r0 = W.getRecord(code);
        if (!r0 || r0.status !== 'Chờ duyệt' || !r0.approval) break;
        var who = (r0.approval.assignees || [])[r0.approval.level] || '';
        if (!who) break;
        W.setCurrentUser(who);
        var ar = W.approve(code, 'Đồng ý ký duyệt.', '');
        if (!ar || !ar.ok) break;
    }
}
// Xác minh thiệt hại đã hoàn thành (01 lần); thương lượng đã lưu 01 lần, chưa hoàn thành
function cnlSeedXmTl(c, by, tl) {
    var th = c.thietHaiList || [];
    th.forEach(function (x) {
        x.xmVal = Math.round(x.val * 0.9); x.xmNote = 'Theo hồ sơ xác minh'; x.xmDate = '06/12/2026'; x.xmPlace = 'Trụ sở Cục'; x.xmMembers = by; x.xmCalculation = 'Theo chứng từ người yêu cầu cung cấp';
        x.xmMethods = ['CTXM_08']; x.xmMethodOther = ''; x.xmMethodText = 'Xác minh tại chỗ đối với thiệt hại (Điểm h Khoản 1 Điều 18 Nghị định)';
    });
    var tot = th.reduce(function (a, x) { return a + x.xmVal; }, 0);
    var vv = c.maVuViec || c.code, W = cnlW(), unit = cnlSeedUnitName();
    var pt = [{ name: by, position: 'Chuyên viên', unit: unit }, { name: W ? W.userName('tpbt') : 'Trần Văn Bồi Thường', position: 'Trưởng phòng', unit: unit }];
    var other = 'Đã đối soát chứng từ, bảng lương do người yêu cầu bồi thường cung cấp với xác nhận của cơ quan, đơn vị nơi người bị thiệt hại làm việc.';
    // Hoàn thành xác minh: Báo cáo xác minh thiệt hại (trả người yêu cầu bồi thường) và Biên bản xác minh (nội bộ)
    var rep = tl ? [{ name: 'Bao_cao_xac_minh_thiet_hai_' + vv + '_lan_1.pdf', size: '206 KB', url: '#', title: 'Báo cáo xác minh thiệt hại', shareNyc: true, dvcSync: false }] : [];
    var files = [{ name: 'Bien_ban_xac_minh_thiet_hai_' + vv + '.pdf', size: '164 KB', url: '#', title: 'Biên bản xác minh thiệt hại tại chỗ', scope: 'internal' }];
    c.xmTotalAmount = tot;
    c.xmHistory = [{ lan: 1, at: '06/12/2026 10:00', by: by, items: th.map(function (x) { return { type: x.type, name: typeof getThietHaiName === 'function' ? getThietHaiName(x.type) : x.calc, reqVal: x.val, xmVal: x.xmVal, xmNote: x.xmNote, xmDate: x.xmDate, xmPlace: x.xmPlace, xmMembers: x.xmMembers, xmMethods: x.xmMethods.slice(), xmMethodOther: '', xmMethodText: x.xmMethodText, xmCalculation: x.xmCalculation }; }),
        participants: JSON.parse(JSON.stringify(pt)), total: tot, otherInfo: other, files: files, reportFiles: rep, xmExtend: { on: false, from: '', to: '' }, completed: !!tl }];
    c.verificationParticipants = pt;
    c.xmOtherRelatedInfo = other; c.xmFiles = JSON.parse(JSON.stringify(files)); c.xmReportFiles = JSON.parse(JSON.stringify(rep)); c.xmExtend = { on: false, from: '', to: '' };
    c.timeline.push(tl ? { title: 'Xác minh thiệt hại', date: '06/12/2026', desc: 'Hoàn thành xác minh thiệt hại thực tế (lần 1). Tổng Mức xác minh: ' + tot.toLocaleString('vi-VN') + ' đ.', status: 'completed', officer: by }
        : { title: 'Lưu kết quả xác minh thiệt hại', date: '06/12/2026', desc: 'Lưu kết quả xác minh thiệt hại lần 1. Tổng Mức xác minh hiện hành: ' + tot.toLocaleString('vi-VN') + ' đ.', status: 'completed', officer: by });
    if (tl) {
        var nyc = { name: c.nyc, idNo: c.nycCardNo || c.cardNo || '', address: c.address || '' };
        c.negotiation = { participation: 'DONG_Y', decision: 'Đồng ý thương lượng', date: '10/12/2026', place: 'Trụ sở Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước',
            participants: [{ name: by, position: 'Chuyên viên', unit: c.agency || unit }], claimantParticipants: [nyc],
            items: th.map(function (x) { return { key: x.type, label: typeof getThietHaiName === 'function' ? getThietHaiName(x.type) : x.calc, proposed: x.val, verified: x.xmVal, agreed: 0, status: 'Không thành công', reason: 'Người yêu cầu bồi thường đề nghị thêm thời gian xem xét mức bồi thường' }; }),
            payment: { method: 'Nhận qua chuyển khoản', receiverName: nyc.name, receiverIdNo: nyc.idNo, receiverAddress: nyc.address, bankUser: String(nyc.name || '').toUpperCase(), bankAccount: '0011' + String(nyc.idNo || '').slice(-8), bankName: 'Ngân hàng TMCP Ngoại thương Việt Nam', bankBranch: 'Chi nhánh Hà Nội' },
            otherRights: '', otherRequests: 'Hai bên thống nhất tổ chức thương lượng lần tiếp theo sau khi người yêu cầu bồi thường bổ sung chứng từ.',
            bienBan: { name: 'Bien_ban_thuong_luong_lan_1_' + vv + '.pdf', size: '398 KB', url: '#' },
            docs: [{ name: 'Giấy mời tham gia thương lượng', file: 'Giay_moi_thuong_luong_' + vv + '.pdf' }], savedAt: '10/12/2026 15:00', savedBy: by, lan: 1, completed: false };
        c.timeline.push({ title: 'Lưu kết quả thương lượng', date: '10/12/2026', desc: 'Lưu kết quả thương lượng lần 1. Hồ sơ giữ trạng thái [Thương lượng].', status: 'completed', officer: by });
    }
}
function cnlSeedHonor(c, s, W) {
    // A: Thông báo thụ lý Ký số 02 cấp -> Cử người phục hồi danh dự tại Cục
    var base = 'Mau_04_BTNN_Thong_bao_thu_ly_' + c.maVuViec;
    // Trạng thái chờ thụ lý lấy theo hằng của luồng dùng chung (tên hiển thị đổi theo SRS thì tự theo)
    var stChoThuLy = (W.STATUS && (W.STATUS.CHO_TIEP_NHAN || W.STATUS.CHO_THU_LY)) || 'Chờ thụ lý';
    cnlSeedRec(c, s, stChoThuLy);
    c.status = stChoThuLy;
    W.setCurrentUser(CNL_CB1.id);
    var sub = W.submitForApproval(c.code, 'Tiếp nhận hồ sơ', 'Kính trình Lãnh đạo xem xét, ký duyệt Thông báo thụ lý hồ sơ.', [], {
        levels: cnlSeedLevels(), draftDoc: { source: 'generated', formNo: 'Mẫu số 04/BTNN', docTitle: 'Thông báo thụ lý hồ sơ yêu cầu bồi thường', generatedName: base + '.doc', uploadedName: '', bodyHtml: '' },
        signDoc: { method: 'Ký số', file: base + '.pdf', attachments: [] }
    });
    if (!sub || !sub.ok) throw new Error('Không trình được Thông báo thụ lý ' + c.code + ': ' + (sub && sub.message));
    c.timeline.push({ title: 'Trình ký đến ' + W.userName('tpbt'), date: '02/12/2026', desc: 'Trình ký Thông báo thụ lý hồ sơ (02 cấp). Hồ sơ chuyển sang trạng thái [Chờ duyệt].', status: 'completed' });
    cnlSeedApproveAll(W, c.code);
    var r1 = W.getRecord(c.code);
    c.status = r1.status;
    c.timeline.push({ title: 'Ký duyệt Thông báo thụ lý', date: '03/12/2026', desc: 'Lãnh đạo ký duyệt Thông báo thụ lý hồ sơ. Vụ việc Chỉ yêu cầu phục hồi danh dự chuyển sang trạng thái [' + r1.status + '], chờ ' + W.unitName(r1.phddUnitId) + ' cử người phục hồi danh dự.', status: 'completed' });
    cnlMarkThuLy(c, r1);
    if (s.st === 'phdd_dang') {
        W.setCurrentUser('cuctruong');
        W.assignPhddToUnit(c.code, 'PLN-02', 'Giao Phòng cử cán bộ phục hồi danh dự.', ['tpbt']);
        W.setCurrentUser('tpbt');
        var ao = W.assignPhddToOfficer(c.code, CNL_CB1.id, 'Chủ trì tổ chức phục hồi danh dự cho người bị thiệt hại.', ['hatt']);
        if (ao && ao.ok) cnlApplyPhddAssigned(c, W.getRecord(c.code));
    }
    return c;
}
function cnlSeedOne(s, W) {
    var c = cnlSeedClaim(s);
    claimsList.unshift(c);
    if (s.kind === 'honor') return cnlSeedHonor(c, s, W);
    // Vụ việc có yêu cầu bồi thường bằng tiền: Thông báo thụ lý đã ban hành -> Cử người giải quyết bồi thường
    cnlSeedRec(c, s, 'Cử người giải quyết bồi thường');
    c.timeline.push({ title: 'Ký duyệt Thông báo thụ lý', date: '03/12/2026', desc: 'Lãnh đạo ký duyệt Thông báo thụ lý hồ sơ. Hồ sơ chuyển sang trạng thái [Cử người giải quyết bồi thường].', status: 'completed' });
    if (s.st === 'cng') return c;
    var gqOld = [cnlSeedRow(s.old || CNL_CB1.id)];
    var ph = s.kind === 'both' ? [cnlSeedRow('hatt')] : [];
    var unit = cnlSeedUnitName();
    var qdBase = 'Mau_06_BTNN_Quyet_dinh_cu_nguoi_GQBT_' + c.maVuViec;
    W.setCurrentUser(CNL_CB1.id);
    var act = { type: 'cuNguoi', officers: [{ userId: s.old || CNL_CB1.id, position: 'Chuyên viên', unit: unit }], officersText: gqOld, soKyHieu: '', ngay: '', noiNhan: ['- Như Điều 4;', '- Lưu: VT, HSVV.'] };
    if (ph.length) act.phddOfficers = ph;
    // Vụ việc được cử lại: Quyết định cử người lần đầu có Tài liệu ban hành / không ban hành kèm theo (hiển thị tại khối Quyết định cử người giải quyết bồi thường trước đây)
    var qdDocs = /^cl_/.test(s.st) ? cnlSeedQdDocs(c) : [];
    var sub2 = W.submitForApproval(c.code, CNL_CNG_KIND, 'Kính trình Lãnh đạo xem xét, ký duyệt Quyết định cử người giải quyết bồi thường.', [], {
        levels: cnlSeedLevels(), resultStatus: 'Xác minh thiệt hại', action: act,
        draftDoc: { source: 'generated', formNo: 'Mẫu số 06/BTNN', docTitle: 'Quyết định cử người giải quyết bồi thường', generatedName: qdBase + '.doc', uploadedName: '', bodyHtml: '' },
        signDoc: { method: 'Ký số', file: qdBase + '.pdf', attachments: JSON.parse(JSON.stringify(qdDocs)) }
    });
    if (!sub2 || !sub2.ok) throw new Error('Không trình được Quyết định cử người ' + c.code + ': ' + (sub2 && sub2.message));
    c.status = 'Chờ duyệt';
    c.qdCuNguoi = { status: 'Chờ ký duyệt', officers: gqOld, phddOfficers: ph, fileName: qdBase + '.doc', formNo: 'Mẫu số 06/BTNN', signingMethod: 'Ký số', submittedAt: '04/12/2026' };
    c.timeline.push({ title: 'Trình ký đến ' + W.userName('tpbt'), date: '04/12/2026', desc: 'Trình ký Quyết định cử người giải quyết bồi thường (02 cấp). Hồ sơ chuyển sang trạng thái [Chờ duyệt].', status: 'active' });
    if (s.st === 'cng_cho') { gqSaveData(c, { qdCuNguoi: c.qdCuNguoi }); return c; }
    cnlSeedApproveAll(W, c.code);
    var r2 = W.getRecord(c.code);
    if (typeof cngSyncRecord === 'function') cngSyncRecord(c, r2);
    r2 = W.getRecord(c.code);
    gqSaveData(c, { qdCuNguoi: Object.assign({}, c.qdCuNguoi || {}, { phddOfficers: ph }, qdDocs.length ? { attachments: qdDocs, issuedAt: '10:15 05/12/2026' } : {}), phddOfficers: JSON.parse(JSON.stringify(W.phddOfficersOf(r2) || [])) });
    if (s.st === 'xm') return c;
    var setSt = function (st) { c.status = st; var rr = W.getRecord(c.code); rr.status = st; W.upsertRecord(rr); };
    var by = s.old ? W.userName(s.old) : CNL_CB1.name;
    if (s.st === 'dung') {
        setSt('Dừng giải quyết');
        c.phddStatus = 'Chờ phản hồi'; c.phddStep1No = s.code.slice(-3) + '/TB-PHDD'; c.phddStep1Date = '08/12/2026'; c.phddStep1SendDate = '08/12/2026';
        c.slaStatus = 'danger'; c.slaText = 'Vụ việc đã dừng giải quyết';
        var dg = { fileName: 'TB_dung_giai_quyet_' + c.code + '_ky_ngoai.pdf', signedFile: 'TB_dung_giai_quyet_' + c.code + '_ky_ngoai.pdf', formNo: 'Mẫu số 05/BTNN', signingMethod: 'Ký ngoài', previousStatus: 'Xác minh thiệt hại', issuedAt: '12/12/2026', attachments: [],
            canCuText: 'Người yêu cầu bồi thường rút văn bản yêu cầu bồi thường đối với phần thiệt hại về vật chất', lyDo: 'Người yêu cầu bồi thường có văn bản rút yêu cầu bồi thường thiệt hại; vẫn đề nghị phục hồi danh dự.' };
        c.timeline.push({ title: 'Ban hành Thông báo dừng giải quyết yêu cầu bồi thường (Ký ngoài)', date: '12/12/2026', desc: 'Nhánh Giải quyết bồi thường thiệt hại chuyển sang trạng thái [Dừng giải quyết]; nhánh Phục hồi danh dự tiếp tục.', status: 'completed' });
        gqSaveData(c, { dungGiaiQuyet: dg, phddStatus: c.phddStatus, phddStep1No: c.phddStep1No, phddStep1Date: c.phddStep1Date, phddStep1SendDate: c.phddStep1SendDate });
        return c;
    }
    // Cử lại người giải quyết bồi thường
    var choQd = s.prev === 'Chờ ban hành QĐ';
    cnlSeedXmTl(c, by, s.prev === 'Thương lượng' || choQd);
    if (s.prev === 'Thương lượng') setSt('Thương lượng');
    if (choQd && c.negotiation) {
        // Thương lượng thành công, chờ lập Quyết định giải quyết bồi thường
        c.negotiation.items.forEach(function (it) { it.agreed = it.verified; it.status = 'Thành công'; it.reason = ''; });
        c.negotiation.completed = true;
        c.timeline.push({ title: 'Hoàn thành thương lượng', date: '11/12/2026', desc: 'Thương lượng thành công. Hồ sơ chuyển sang trạng thái [Chờ ban hành QĐ].', status: 'completed' });
        setSt('Chờ ban hành QĐ');
    }
    gqSaveData(c, { thietHaiList: c.thietHaiList, xmTotalAmount: c.xmTotalAmount, xmHistory: c.xmHistory, verificationParticipants: c.verificationParticipants, xmOtherRelatedInfo: c.xmOtherRelatedInfo, xmFiles: c.xmFiles, xmReportFiles: c.xmReportFiles, xmExtend: c.xmExtend, negotiation: c.negotiation || null, timeline: c.timeline });
    var opt = s.opt === 1 ? CNL_OPT1 : CNL_OPT2;
    // Lãnh đạo cơ quan giải quyết bồi thường (Bộ Tư pháp - Thứ trưởng khoiml) Cử lại, phân công Cục; Cục trưởng phân công tiếp Phòng
    W.setCurrentUser('khoiml');
    var i1 = W.assignCuLaiToUnit(c.code, 'CĐK-01', 'Đề nghị Cục cử cán bộ khác giải quyết bồi thường.', ['cuctruong'], { option: opt, caseStatus: s.prev });
    if (!i1 || !i1.ok) throw new Error('Không Cử lại người giải quyết bồi thường được ' + c.code + ': ' + (i1 && i1.message));
    c.status = CNL_ST;
    c.timeline.push({ title: 'Cử lại người giải quyết bồi thường', date: cnlToday(), desc: 'Lựa chọn: ' + opt + '. Phân công: ' + W.unitName('CĐK-01') + ' - ' + W.userName('cuctruong') + '. Hồ sơ chuyển sang trạng thái [' + CNL_ST + '].', status: 'completed', officer: W.userName('khoiml') });
    W.setCurrentUser('cuctruong');
    var i2 = W.assignCuLaiToUnit(c.code, 'PLN-02', 'Đề nghị Phòng cử cán bộ khác giải quyết bồi thường.', ['tpbt']);
    if (!i2 || !i2.ok) throw new Error('Không Phân công cử lại người giải quyết bồi thường được ' + c.code + ': ' + (i2 && i2.message));
    c.timeline.push({ title: 'Phân công cử lại người giải quyết bồi thường', date: cnlToday(), desc: 'Phân công: ' + W.unitName('PLN-02') + ' - ' + W.userName('tpbt') + '. Hồ sơ ở trạng thái [' + CNL_ST + '].', status: 'completed', officer: W.userName('cuctruong') });
    if (s.st === 'cl_unit') return c;
    W.setCurrentUser('tpbt');
    W.assignCuLaiToOfficer(c.code, CNL_CB1.id, 'Chủ trì trình Quyết định cử lại người giải quyết bồi thường.', []);
    c.timeline.push({ title: 'Chuyển chuyên viên phụ trách trực tiếp', date: cnlToday(), desc: 'Chủ trì: ' + CNL_CB1.name + '. Hồ sơ ở trạng thái [' + CNL_ST + '].', status: 'completed', officer: W.userName('tpbt') });
    if (s.st === 'cl_off') return c;
    // s.nw = CB1: dòng ghi kèm tài khoản luồng canbonv để phân hệ Quyết định GQBT (chỉ dùng tài khoản) nhận đúng cán bộ được cử
    var nw = s.nw ? [Object.assign(cnlSeedRow(s.nw), s.nw === CNL_CB1.id ? { userId: CNL_CB1.id } : {})] : (s.st === 'cl_xong' ? [cnlSeedRow('ducpm')] : [cnlSeedRow(CNL_CB1.id)]);
    var clBase = 'Mau_06_BTNN_Quyet_dinh_cu_lai_GQBT_' + c.maVuViec;
    W.setCurrentUser(CNL_CB1.id);
    var sub3 = W.submitForApproval(c.code, CNL_KIND, CNL_CONTENT, [], {
        levels: cnlSeedLevels(), resultStatus: opt === CNL_OPT1 ? 'Xác minh thiệt hại' : s.prev,
        action: { type: 'cuLai', option: opt, officers: nw.map(function (o) { return { userId: o.userId || CNL_CB1.id, position: o.position, unit: o.unit }; }), officersText: nw, soKyHieu: '', ngay: '', noiNhan: ['- Như Điều 4;', '- Lưu: VT, HSVV.'] },
        draftDoc: { source: 'generated', formNo: 'Mẫu số 06/BTNN', docTitle: 'Quyết định cử lại người giải quyết bồi thường', generatedName: clBase + '.doc', uploadedName: '', bodyHtml: '' },
        signDoc: Object.assign({ method: 'Ký số', file: clBase + '.pdf', attachments: cnlSeedClDocs(c) }, s.dd ? cnlSeedDongDau() : {})
    });
    if (!sub3 || !sub3.ok) throw new Error('Không trình được Quyết định cử lại ' + c.code + ': ' + (sub3 && sub3.message));
    c.status = 'Chờ duyệt';
    c.timeline.push({ title: 'Trình ký đến ' + W.userName('tpbt'), date: cnlToday(), desc: 'Trình ký [' + CNL_KIND + '] (02 cấp). Hồ sơ chuyển sang trạng thái [Chờ duyệt].', status: 'active', officer: CNL_CB1.name });
    gqSaveData(c, { cnlQd: { status: 'Chờ ký duyệt', officers: nw, fileName: clBase + '.doc', formNo: 'Mẫu số 06/BTNN', signingMethod: 'Ký số' } });
    if (s.st === 'cl_cho') return c;
    if (s.st === 'cl_tra') {
        W.setCurrentUser('tpbt');
        W.rejectApproval(c.code, s.reject);
        var r3 = W.getRecord(c.code);
        c.status = 'Bị trả lại';
        c.wfReturned = r3.returned || null;
        c.timeline.push({ title: 'Từ chối phê duyệt', date: cnlToday(), desc: 'Trả lại cán bộ chủ trì. Lý do: ' + s.reject, status: 'completed' });
        return c;
    }
    cnlSeedApproveAll(W, c.code);
    if (s.dd) {
        // Tích "Đóng dấu cơ quan": Lãnh đạo cấp cuối ký duyệt -> văn bản chờ Văn thư ban hành (hồ sơ giữ Chờ duyệt)
        var rv = W.getRecord(c.code), vt = (rv && rv.approval && rv.approval.choVanThu) || {};
        c.timeline.push({ title: 'Ký duyệt và chuyển Văn thư ban hành', date: cnlToday(), desc: 'Lãnh đạo cấp cuối ký duyệt [' + CNL_KIND + ']. Chờ Văn thư ban hành - ' + (vt.vanThu || '--') + '.', status: 'active' });
        if (s.st === 'cl_vt_tra') {
            W.vanThuReturn(c.code, s.reject, vt.vanThu || 'Văn thư');
            var rt = W.getRecord(c.code);
            c.status = 'Bị trả lại';
            c.wfReturned = rt.returned || null;
            c.timeline.push({ title: 'Văn thư trả lại', date: cnlToday(), desc: 'Văn thư trả lại cán bộ trình. Lý do: ' + s.reject, status: 'completed' });
        }
        return c;
    }
    var r4 = W.getRecord(c.code);
    W.setCurrentUser('cuctruong');
    W.addHistory(r4, 'Ban hành văn bản', 'Ban hành Quyết định cử lại người giải quyết bồi thường (Mẫu 06/BTNN) đã ký số.', CNL_CB1.id);
    W.upsertRecord(r4);
    cnlApplyCuLaiToClaim(c, W.getRecord(c.code), { method: 'Ký số' });
    c.timeline.forEach(function (x) { if (x && x.status === 'active') x.status = 'completed'; });
    if (s.xmMoi) cnlSeedXmSauCuLai(c, nw[0] ? nw[0].name : CNL_CB1.name, setSt);
    return c;
}
// Cán bộ được cử hoàn thành xác minh lần mới sau khi cử lại theo Lựa chọn 1 (số lần nối tiếp các lần của cán bộ trước); vụ việc chuyển Thương lượng
function cnlSeedXmSauCuLai(c, by, setSt) {
    var th = c.thietHaiList || [], vv = c.maVuViec || c.code;
    th.forEach(function (x) {
        x.xmVal = Math.round(x.val * 0.85); x.xmNote = 'Xác minh lại theo hồ sơ, chứng từ người yêu cầu bồi thường cung cấp'; x.xmDate = '15/12/2026'; x.xmPlace = 'Trụ sở Cục'; x.xmMembers = by;
        x.xmCalculation = 'Theo chứng từ và biên bản xác minh lại'; x.xmMethods = ['CTXM_08']; x.xmMethodOther = ''; x.xmMethodText = 'Xác minh tại chỗ đối với thiệt hại (Điểm h Khoản 1 Điều 18 Nghị định)';
    });
    var tot = th.reduce(function (a, x) { return a + x.xmVal; }, 0);
    var W = cnlW(), pt = [{ name: by, position: 'Chuyên viên', unit: cnlSeedUnitName() }, { name: W ? W.userName('tpbt') : 'Trần Văn Bồi Thường', position: 'Trưởng phòng', unit: cnlSeedUnitName() }];
    var other = 'Xác minh lại toàn bộ thiệt hại theo Quyết định cử lại người giải quyết bồi thường; làm việc trực tiếp với người yêu cầu bồi thường.';
    var rep = [{ name: 'Bao_cao_xac_minh_thiet_hai_' + vv + '_lan_2.pdf', size: '214 KB', url: '#', title: 'Báo cáo xác minh thiệt hại', shareNyc: true, dvcSync: false }];
    var files = [{ name: 'Bien_ban_xac_minh_lai_thiet_hai_' + vv + '.pdf', size: '172 KB', url: '#', title: 'Biên bản xác minh lại thiệt hại', scope: 'internal' }];
    var hist = (c.xmHistory || []).slice();
    var lan = hist.length + 1;
    hist.push({ lan: lan, at: '15/12/2026 16:00', by: by, participants: pt, total: tot, otherInfo: other, files: files, reportFiles: rep, completed: true, xmExtend: { on: false, from: '', to: '' },
        items: th.map(function (x) { return { type: x.type, name: typeof getThietHaiName === 'function' ? getThietHaiName(x.type) : x.calc, reqVal: x.val, xmVal: x.xmVal, xmNote: x.xmNote, xmDate: x.xmDate, xmPlace: x.xmPlace, xmMembers: x.xmMembers, xmMethods: x.xmMethods.slice(), xmMethodOther: '', xmMethodText: x.xmMethodText, xmCalculation: x.xmCalculation }; }) });
    c.xmHistory = hist;
    c.xmTotalAmount = tot;
    c.verificationParticipants = pt;
    c.xmReportFiles = rep;
    c.xmFiles = files;
    c.xmOtherRelatedInfo = other;
    c.verifiedItems = typeof buildVerifiedItems === 'function' ? buildVerifiedItems(c) : [];
    c.timeline.push({ title: 'Xác minh thiệt hại', date: '15/12/2026', desc: 'Hoàn thành xác minh thiệt hại thực tế (lần ' + lan + '). Tổng Mức xác minh: ' + tot.toLocaleString('vi-VN') + ' đ. Hồ sơ chuyển sang trạng thái [Thương lượng].', status: 'completed', officer: by });
    setSt('Thương lượng');
    gqSaveData(c, { thietHaiList: th, xmHistory: hist, xmTotalAmount: tot, verificationParticipants: pt, xmReportFiles: rep, xmFiles: files, xmOtherRelatedInfo: other, verifiedItems: c.verifiedItems, timeline: c.timeline });
}
function cnlSeed() {
    var W = cnlW();
    if (!W || typeof claimsList === 'undefined' || !W.canCuNguoiLai) return false;
    var ver = ''; try { ver = localStorage.getItem(CNL_SEED_KEY) || ''; } catch (e) { /* mockup */ }
    var reset = ver !== CNL_SEED_VER, done = false;
    var me = W.getCurrentUserId();
    CNL_SEEDS.forEach(function (s) {
        var exist = claimsList.find(function (c) { return c && (c.code === s.code || c.id === s.id); });
        if (exist && !reset) return;
        if (exist) claimsList.splice(claimsList.indexOf(exist), 1);
        try { W.removeRecord(s.code); } catch (e) { /* mockup */ }
        try { cnlSeedOne(s, W); done = true; }
        catch (e) {
            if (window.console) console.error('[cnl] dữ liệu mẫu ' + s.code, e);
            var bad = claimsList.find(function (c) { return c && c.code === s.code; });
            if (bad) claimsList.splice(claimsList.indexOf(bad), 1);
        } finally { if (W.getCurrentUserId() !== me) W.setCurrentUser(me); }
    });
    try { localStorage.setItem(CNL_SEED_KEY, CNL_SEED_VER); } catch (e) { /* mockup */ }
    return done;
}
function cnlInit() {
    var changed = false;
    try { changed = cnlSeed() || changed; } catch (e) { if (window.console) console.error(e); }
    try { changed = cnlMigrateHonor() > 0 || changed; } catch (e) { if (window.console) console.error(e); }
    if (changed) {
        try { if (typeof gqRefreshClaimsFromWorkflow === 'function') gqRefreshClaimsFromWorkflow(false); } catch (e) { /* mockup */ }
        try { saveClaimsToLocal(); } catch (e) { /* mockup */ }
        try { renderClaimsTable(); } catch (e) { /* mockup */ }
    }
}
if (document.readyState === 'complete') setTimeout(cnlInit, 0); else window.addEventListener('load', function () { setTimeout(cnlInit, 0); });
