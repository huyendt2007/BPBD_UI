/*
 * Cấu hình luồng phân công/ký duyệt BTNN (Website Quản trị > Quản trị hệ thống).
 * Dựng theo màn hình trên môi trường Dev ngày 07/12/2026 (/compensation/intake-flows).
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh_luong_phan_cong_ky_duyet.md
 * - MH01 Danh sách luồng; MH02 Popup Thêm mới / Cập nhật luồng; MH03 Popup Lấy theo luồng tiếp nhận; MH04 Popup Chi tiết luồng.
 * - Dữ liệu giả lập lưu trong localStorage 'chl_flows_v1'; ?quyen=xem: chỉ có quyền xem.
 */
'use strict';

var CHL_STORE = 'chl_flows_v1';
var CHL_USER = 'Nguyễn Thị Hoa';
var CHL_PERM = (function () {
    var q = new URLSearchParams(location.search).get('quyen');
    var full = q !== 'xem';
    return { create: full, update: full, status: full, remove: full };
})();

var CHL_GROUP_NAME = {
    INTAKE: 'Tiếp nhận hồ sơ', AGENCY: 'Xác định cơ quan giải quyết bồi thường', RESOLUTION: 'Giải quyết yêu cầu bồi thường',
    HONOUR: 'Phục hồi danh dự', DECISION: 'Quyết định giải quyết bồi thường', FUNDING: 'Kinh phí bồi thường',
    REIMBURSEMENT: 'Xem xét trách nhiệm hoàn trả', REPORT: 'Báo cáo công tác', QUESTION: 'Hỏi đáp', OTHER: 'Khác'
};
// Nghiệp vụ áp dụng luồng (theo danh sách trên Dev); pc = nghiệp vụ Phân công
var CHL_BUSINESS = [
    ['INTAKE', 'TN_XDCQ', 'Phân công tiếp nhận hồ sơ xác định cơ quan', 1],
    ['INTAKE', 'TN_YCBT', 'Phân công tiếp nhận hồ sơ yêu cầu bồi thường', 1],
    ['INTAKE', 'KY_TN_XDCQ', 'Ký giấy tiếp nhận hồ sơ xác định cơ quan'],
    ['INTAKE', 'KY_TN_YCBT', 'Ký giấy tiếp nhận hồ sơ yêu cầu bồi thường'],
    ['AGENCY', 'KY_XDCQ_KET_QUA', 'Ký duyệt kết quả xác định cơ quan giải quyết bồi thường'],
    ['AGENCY', 'KY_XDCQ_BO_SUNG', 'Ký duyệt yêu cầu bổ sung hồ sơ xác định cơ quan'],
    ['AGENCY', 'KY_XDCQ_KHONG_THU_LY', 'Ký duyệt không thụ lý hồ sơ xác định cơ quan'],
    ['RESOLUTION', 'KY_THU_LY', 'Ký duyệt thông báo thụ lý'],
    ['RESOLUTION', 'KY_YC_BO_SUNG', 'Ký duyệt yêu cầu bổ sung hồ sơ'],
    ['RESOLUTION', 'KY_KHONG_THU_LY', 'Ký duyệt thông báo không thụ lý'],
    ['RESOLUTION', 'KY_CHUYEN_CQGQBT', 'Ký duyệt chuyển cơ quan giải quyết bồi thường'],
    ['RESOLUTION', 'KY_CU_NGUOI_GQ', 'Ký duyệt quyết định cử người giải quyết'],
    ['RESOLUTION', 'KY_DUNG_GQ', 'Ký duyệt thông báo dừng giải quyết'],
    ['RESOLUTION', 'KY_HOAN_GQ', 'Ký duyệt hoãn giải quyết'],
    ['RESOLUTION', 'KY_TAM_DINH_CHI_GQ', 'Ký duyệt tạm đình chỉ giải quyết'],
    ['RESOLUTION', 'KY_TIEP_TUC_GQ', 'Ký duyệt tiếp tục giải quyết'],
    ['RESOLUTION', 'KY_DINH_CHI_GQ', 'Ký duyệt đình chỉ giải quyết'],
    ['RESOLUTION', 'KY_YC_CHUNG_CU', 'Ký duyệt yêu cầu cung cấp tài liệu, chứng cứ'],
    ['HONOUR', 'CDPD_PHAN_CONG', 'Phân công cử người phục hồi danh dự', 1],
    ['HONOUR', 'CDPD_KY_DUYET', 'Ký duyệt cán bộ chủ động phục hồi danh dự'],
    ['HONOUR', 'TB_PHDD', 'Ký duyệt thông báo phục hồi danh dự'],
    ['DECISION', 'KY_QD_GQBT', 'Ký duyệt quyết định giải quyết bồi thường'],
    ['DECISION', 'KY_HUY_QD', 'Ký duyệt hủy quyết định giải quyết bồi thường'],
    ['DECISION', 'KY_SCBS_QD', 'Ký duyệt sửa chữa, bổ sung quyết định'],
    ['FUNDING', 'KY_TAM_UNG', 'Ký duyệt quyết định tạm ứng kinh phí'],
    ['FUNDING', 'KY_CAP_KINH_PHI', 'Ký duyệt thông báo chi trả, cấp kinh phí'],
    ['REIMBURSEMENT', 'KY_QD_THANH_LAP_HD', 'Ký duyệt quyết định thành lập Hội đồng'],
    ['REIMBURSEMENT', 'KY_QD_HOAN_TRA', 'Ký duyệt quyết định hoàn trả'],
    ['REIMBURSEMENT', 'KY_QD_GIAM_MUC_HT', 'Ký duyệt quyết định giảm mức hoàn trả'],
    ['REIMBURSEMENT', 'KY_QD_MIEN_HT', 'Ký duyệt quyết định miễn hoàn trả'],
    ['REIMBURSEMENT', 'KY_QD_DINH_CHI_HT', 'Ký duyệt quyết định đình chỉ xem xét hoàn trả'],
    ['REIMBURSEMENT', 'KY_QD_CHAM_DUT_HT', 'Ký duyệt quyết định chấm dứt xem xét hoàn trả'],
    ['REPORT', 'BC_CONG_TAC', 'Ký duyệt báo cáo công tác BTNN'],
    ['QUESTION', 'HOI_DAP', 'Ký duyệt câu hỏi nghiệp vụ'],
    ['OTHER', 'TOA_AN', 'Theo dõi vụ việc tại Tòa án']
].map(function (r) { return { group: r[0], code: r[1], name: r[2], pc: !!r[3] }; });

// Cây Cơ cấu tổ chức (mẫu)
var CHL_UNITS = [
    { id: 'u1', code: 'BTP', name: 'Bộ Tư pháp', type: 'LDV_01', parent: null },
    { id: 'u2', code: 'CUC_DKGDBD', name: 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', type: 'LDV_06', parent: 'u1' },
    { id: 'u3', code: 'CUC_DKGDBD_P_BTNN', name: 'Phòng Bồi thường nhà nước', type: 'LDV_08', parent: 'u2' },
    { id: 'u4', code: 'CUC_DKGDBD_VP', name: 'Văn phòng Cục', type: 'LDV_04', parent: 'u2' },
    { id: 'u5', code: 'UBND_HN', name: 'Ủy ban nhân dân thành phố Hà Nội', type: 'LDV_36', parent: null },
    { id: 'u6', code: 'STP_HN', name: 'Sở Tư pháp thành phố Hà Nội', type: 'LDV_35', parent: 'u5' },
    { id: 'u7', code: 'STP_HN_P_HCTP', name: 'Phòng Hành chính tư pháp - Sở Tư pháp thành phố Hà Nội', type: 'LDV_08', parent: 'u6' },
    { id: 'u8', code: 'STP_HN_P_BTTP', name: 'Phòng Bổ trợ tư pháp - Sở Tư pháp thành phố Hà Nội', type: 'LDV_08', parent: 'u6' },
    { id: 'u9', code: 'UBND_BN', name: 'Ủy ban nhân dân Tỉnh Bắc Ninh', type: 'LDV_36', parent: null },
    { id: 'u10', code: 'STP_BN', name: 'Sở Tư pháp Tỉnh Bắc Ninh', type: 'LDV_35', parent: 'u9' },
    { id: 'u11', code: 'STP_BN_P_HCTP', name: 'Phòng Hành chính tư pháp - Sở Tư pháp Tỉnh Bắc Ninh', type: 'LDV_08', parent: 'u10' },
    { id: 'u12', code: 'UBND_CM', name: 'Ủy ban nhân dân Tỉnh Cà Mau', type: 'LDV_36', parent: null },
    { id: 'u13', code: 'STP_CM', name: 'Sở Tư pháp Tỉnh Cà Mau', type: 'LDV_35', parent: 'u12' },
    { id: 'u14', code: 'STP_CM_P_HCTP', name: 'Phòng Hành chính tư pháp - Sở Tư pháp Tỉnh Cà Mau', type: 'LDV_08', parent: 'u13' }
];
var CHL_GROUPS = [
    { id: 'g1', name: 'Nhóm Tiếp nhận hồ sơ BTNN' },
    { id: 'g2', name: 'Nhóm Lãnh đạo Cục' },
    { id: 'g3', name: 'Nhóm Giải quyết bồi thường' },
    { id: 'g4', name: 'Nhóm Lãnh đạo Sở Tư pháp' },
    { id: 'g5', name: 'Nhóm Chuyên viên Sở Tư pháp' },
    { id: 'g6', name: 'Nhóm Lãnh đạo phòng' }
];

// ---------- Tiện ích ----------
function chlEl(id) { return document.getElementById(id); }
function chlEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function chlNorm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim(); }
function chlPad(n) { return (n < 10 ? '0' : '') + n; }
function chlNow() { var d = new Date(); return d.getFullYear() + '-' + chlPad(d.getMonth() + 1) + '-' + chlPad(d.getDate()) + 'T' + chlPad(d.getHours()) + ':' + chlPad(d.getMinutes()); }
function chlDate(iso) { if (!iso) return ''; var p = iso.split('T')[0].split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
function chlDateTime(iso) { if (!iso) return ''; return chlDate(iso) + ' ' + (iso.split('T')[1] || '00:00'); }
function chlBiz(code) { return CHL_BUSINESS.find(function (b) { return b.code === code; }); }
function chlBizName(code) { var b = chlBiz(code); return b ? b.name : code; }
function chlUnit(id) { return CHL_UNITS.find(function (u) { return u.id === id; }); }
function chlGroupName(id) { var g = CHL_GROUPS.find(function (x) { return x.id === id; }); return g ? g.name : id; }
function chlLoaiList() { return (window.DM_LCQ ? DM_LCQ.loaiCoQuanList() : []); }
function chlLoaiName(code) { var l = window.DM_LCQ && DM_LCQ.getLoai(code); return l ? l.name : (code || ''); }
function chlCvName(code) { return (window.DM_LCQ && DM_LCQ.chucVuName(code)) || code; }
function chlTypeLabel(t) { return t === 'APPROVAL' ? 'Ký duyệt' : 'Phân công'; }
function chlStatusLabel(s) { return s === 'SUSPENDED' ? 'Tạm ngưng' : 'Hoạt động'; }
function chlIsPc(code) { var b = chlBiz(code); return !!(b && b.pc); }
function chlDerive(codes) {
    if (!codes || !codes.length) return null;
    var n = codes.filter(chlIsPc).length;
    return n === codes.length ? 'ASSIGNMENT' : (n === 0 ? 'APPROVAL' : null);
}
function chlIsDesc(id, ancestorId) { var u = chlUnit(id); while (u && u.parent) { if (u.parent === ancestorId) return true; u = chlUnit(u.parent); } return false; }
function chlStep(o) { return { orgType: o.orgType || '', units: o.units || [], groups: o.groups || [], positions: o.positions || [], sign: !!o.sign }; }

// ---------- Dữ liệu mẫu ----------
function chlSeed() {
    var S = chlStep;
    function flow(no, name, type, biz, status, note, versions, upd) {
        return { id: 'f' + no, code: 'LTN-2026-' + ('00' + no).slice(-3), name: name, flowType: type, businesses: biz, status: status, note: note, deleted: false, updatedAt: upd, versions: versions };
    }
    function v(no, from, to, by, running, steps) { return { no: no, from: from, to: to, by: by, running: running, steps: steps }; }
    return [
        flow(1, 'Luồng phân công tiếp nhận hồ sơ tại Cục', 'ASSIGNMENT', ['TN_YCBT', 'TN_XDCQ'], 'ACTIVE', 'Áp dụng cho hồ sơ tiếp nhận tại Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.', [
            v(1, '2026-10-05T08:30', '2026-11-12T15:20', 'Trần Văn Nam', 2, [S({ units: ['u2'], groups: ['g1'] }), S({ units: ['u3'], positions: ['CV_057'] })]),
            v(2, '2026-11-12T15:20', null, CHL_USER, 5, [S({ units: ['u2'], groups: ['g1', 'g2'], positions: ['CV_040'] }), S({ units: ['u3'], positions: ['CV_057', 'CV_058'] })])
        ], '2026-11-12T15:20'),
        flow(2, 'Luồng phân công tiếp nhận hồ sơ tại Sở Tư pháp', 'ASSIGNMENT', ['TN_YCBT'], 'ACTIVE', '', [
            v(1, '2026-10-06T09:00', null, 'Trần Văn Nam', 8, [S({ orgType: 'LDV_35', positions: ['CV_347', 'CV_348'] }), S({ orgType: 'LDV_08', positions: ['CV_057', 'CV_058'] })])
        ], '2026-10-06T09:00'),
        flow(3, 'Luồng ký duyệt báo cáo công tác BTNN cấp tỉnh', 'APPROVAL', ['BC_CONG_TAC'], 'ACTIVE', '', [
            v(1, '2026-10-08T10:15', '2026-11-20T09:40', 'Trần Văn Nam', 0, [S({ orgType: 'LDV_08', positions: ['CV_057'] }), S({ orgType: 'LDV_35', positions: ['CV_347'], sign: true })]),
            v(2, '2026-11-20T09:40', null, CHL_USER, 3, [S({ orgType: 'LDV_08', positions: ['CV_057', 'CV_058'] }), S({ orgType: 'LDV_35', positions: ['CV_347', 'CV_348'], sign: true })])
        ], '2026-11-20T09:40'),
        flow(4, 'Luồng ký duyệt quyết định giải quyết bồi thường tại Cục', 'APPROVAL', ['KY_QD_GQBT', 'KY_HUY_QD', 'KY_SCBS_QD'], 'ACTIVE', '', [
            v(1, '2026-10-10T14:00', null, 'Trần Văn Nam', 4, [S({ units: ['u3'], positions: ['CV_057'] }), S({ units: ['u2'], groups: ['g2'], positions: ['CV_039'], sign: true })])
        ], '2026-10-10T14:00'),
        flow(5, 'Luồng ký duyệt thụ lý hồ sơ tại Sở Tư pháp', 'APPROVAL', ['KY_THU_LY', 'KY_KHONG_THU_LY', 'KY_YC_BO_SUNG'], 'ACTIVE', 'Thông báo thụ lý, không thụ lý và yêu cầu bổ sung hồ sơ.', [
            v(1, '2026-10-12T08:00', null, 'Lê Thị Mai', 6, [S({ orgType: 'LDV_08', positions: ['CV_057'] }), S({ orgType: 'LDV_35', groups: ['g4'], sign: true })])
        ], '2026-10-12T08:00'),
        flow(6, 'Luồng ký duyệt kết quả xác định cơ quan giải quyết bồi thường', 'APPROVAL', ['KY_XDCQ_KET_QUA', 'KY_XDCQ_BO_SUNG', 'KY_XDCQ_KHONG_THU_LY'], 'SUSPENDED', '', [
            v(1, '2026-10-15T16:30', null, 'Lê Thị Mai', 0, [S({ units: ['u3'], groups: ['g6'] }), S({ units: ['u2'], positions: ['CV_039', 'CV_040'], sign: true })])
        ], '2026-11-25T10:05'),
        flow(7, 'Luồng phân công cử người phục hồi danh dự', 'ASSIGNMENT', ['CDPD_PHAN_CONG'], 'ACTIVE', '', [
            v(1, '2026-10-20T11:00', null, 'Lê Thị Mai', 1, [S({ orgType: 'LDV_35', groups: ['g4'] }), S({ orgType: 'LDV_08', groups: ['g6'] })])
        ], '2026-10-20T11:00'),
        flow(8, 'Luồng ký duyệt quyết định hoàn trả', 'APPROVAL', ['KY_QD_THANH_LAP_HD', 'KY_QD_HOAN_TRA', 'KY_QD_GIAM_MUC_HT', 'KY_QD_MIEN_HT'], 'ACTIVE', '', [
            v(1, '2026-10-22T09:30', null, CHL_USER, 2, [S({ orgType: 'LDV_08', positions: ['CV_057'] }), S({ orgType: 'LDV_35', positions: ['CV_347'] }), S({ orgType: 'LDV_36', positions: ['CV_364', 'CV_365'], sign: true })])
        ], '2026-10-22T09:30'),
        flow(9, 'Luồng ký duyệt kinh phí bồi thường', 'APPROVAL', ['KY_TAM_UNG', 'KY_CAP_KINH_PHI'], 'ACTIVE', '', [
            v(1, '2026-11-02T13:45', null, CHL_USER, 0, [S({ units: ['u3'], positions: ['CV_057'] }), S({ units: ['u2'], positions: ['CV_039'], sign: true })])
        ], '2026-11-02T13:45'),
        flow(10, 'Luồng ký duyệt câu hỏi nghiệp vụ', 'APPROVAL', ['HOI_DAP'], 'SUSPENDED', '', [
            v(1, '2026-11-05T15:10', null, 'Trần Văn Nam', 0, [S({ units: ['u2'], positions: ['CV_039', 'CV_040'], sign: true })])
        ], '2026-11-05T15:10'),
        flow(11, 'Luồng ký giấy tiếp nhận hồ sơ', 'APPROVAL', ['KY_TN_YCBT', 'KY_TN_XDCQ'], 'ACTIVE', '', [
            v(1, '2026-11-08T08:20', null, 'Trần Văn Nam', 7, [S({ orgType: 'LDV_35', positions: ['CV_347', 'CV_348'], sign: true })])
        ], '2026-11-08T08:20'),
        flow(12, 'Luồng phân công tiếp nhận hồ sơ tại Sở Tư pháp Tỉnh Bắc Ninh', 'ASSIGNMENT', ['TN_YCBT', 'TN_XDCQ'], 'ACTIVE', '', [
            v(1, '2026-11-18T10:00', null, CHL_USER, 3, [S({ units: ['u10'], positions: ['CV_347', 'CV_348'] }), S({ units: ['u11'], positions: ['CV_057'], groups: ['g5'] })])
        ], '2026-11-18T10:00')
    ];
}
var CHL_DATA = (function () {
    try { var s = JSON.parse(localStorage.getItem(CHL_STORE)); if (Array.isArray(s) && s.length) return s; } catch (e) { /* bỏ qua */ }
    return chlSeed();
})();
function chlPersist() { try { localStorage.setItem(CHL_STORE, JSON.stringify(CHL_DATA)); } catch (e) { /* localStorage đầy không chặn thao tác */ } }
function chlCur(f) { return f.versions[f.versions.length - 1]; }

// ---------- Hiển thị bước ----------
function chlPlace(st) {
    if (st.units && st.units.length) {
        var n = st.units.map(function (id) { var u = chlUnit(id); return u ? u.name : id; });
        var more = n.length - 3;
        return n.slice(0, 3).join(', ') + (more > 0 ? ' +' + more + ' đơn vị' : '');
    }
    return chlLoaiName(st.orgType);
}
function chlPlaceFull(st) {
    var a = [];
    if (st.orgType) a.push('Loại tổ chức: ' + chlLoaiName(st.orgType));
    if (st.units && st.units.length) a.push('Đơn vị: ' + st.units.map(function (id) { var u = chlUnit(id); return u ? u.name : id; }).join(', '));
    return a.join('; ');
}
function chlAssigneeHtml(st) {
    var parts = [];
    if (st.groups.length) parts.push('<span class="chl-tag">Nhóm NSD: ' + chlEsc(st.groups.map(chlGroupName).join(', ')) + '</span>');
    if (st.positions.length) parts.push('<span class="chl-tag">Chức vụ: ' + chlEsc(st.positions.map(chlCvName).join(', ')) + '</span>');
    return parts.length ? parts.join('<span class="chl-pv-or">hoặc</span>') : '—';
}
function chlPreviewHtml(steps, type) {
    if (!steps.length) return '<div class="chl-pv-muted">' + (type === 'APPROVAL' ? 'Chưa có cấp phê duyệt nào.' : '(chưa chọn loại tổ chức / đơn vị)') + '</div>';
    var ap = type === 'APPROVAL';
    return steps.map(function (st, i) {
        var badge = '';
        if (i === 0) badge = '<span class="chl-step-badge">' + (ap ? 'Cấp sát cán bộ chủ trì' : 'Tiếp nhận') + '</span>';
        if (ap && st.sign) badge += '<span class="chl-step-badge sign">Ký số</span>';
        var place = [];
        if (st.orgType) place.push('Loại tổ chức: ' + chlEsc(chlLoaiName(st.orgType)));
        if (st.units.length) {
            var full = st.units.map(function (id) { var u = chlUnit(id); return u ? u.name : id; });
            place.push('<span title="' + chlEsc(full.join('\n')) + '">Đơn vị: ' + chlEsc(chlPlace({ units: st.units })) + '</span>');
        }
        var body = (place.length ? place.join('<br>') : '<span class="chl-pv-muted">(chưa chọn loại tổ chức / đơn vị)</span>') +
            '<div style="margin-top:4px">' + (ap ? 'Nhóm lãnh đạo phê duyệt:' : 'Nhóm người tiếp nhận xử lý:') + '</div><div>' + chlAssigneeHtml(st) + '</div>';
        return (i ? '<div class="chl-pv-arrow"><i class="fa-solid fa-arrow-down"></i></div>' : '') +
            '<div class="chl-pv-node"><div class="chl-pv-h"><i class="fa-solid ' + (i ? 'fa-turn-up' : 'fa-building') + '"></i><b>' + (ap ? 'Cấp ' : 'Bước ') + (i + 1) + '</b>' + badge + '</div><div class="chl-pv-b">' + body + '</div></div>';
    }).join('');
}

// ---------- MH01 Danh sách ----------
var CHL_PAGE = 1, CHL_SIZE = 10, CHL_FILTER = {};
function chlFillBizSelect(sel) {
    var html = '<option value="">-- Tất cả --</option>';
    Object.keys(CHL_GROUP_NAME).forEach(function (g) {
        html += '<optgroup label="' + chlEsc(CHL_GROUP_NAME[g]) + '">' + CHL_BUSINESS.filter(function (b) { return b.group === g; }).map(function (b) { return '<option value="' + b.code + '">' + chlEsc(b.name) + '</option>'; }).join('') + '</optgroup>';
    });
    sel.innerHTML = html;
}
function chlSearch() {
    CHL_FILTER = { code: chlNorm(chlEl('fCode').value), name: chlNorm(chlEl('fName').value), type: chlEl('fType').value, biz: chlEl('fBusiness').value, status: chlEl('fStatus').value };
    CHL_PAGE = 1; chlRender();
}
function chlReset() { ['fCode', 'fName', 'fType', 'fBusiness', 'fStatus'].forEach(function (id) { chlEl(id).value = ''; }); chlSearch(); }
function chlFiltered() {
    var f = CHL_FILTER;
    return CHL_DATA.filter(function (x) {
        if (x.deleted) return false;
        if (f.code && chlNorm(x.code).indexOf(f.code) < 0) return false;
        if (f.name && chlNorm(x.name).indexOf(f.name) < 0) return false;
        if (f.type && x.flowType !== f.type) return false;
        if (f.biz && x.businesses.indexOf(f.biz) < 0) return false;
        if (f.status && x.status !== f.status) return false;
        return true;
    }).sort(function (a, b) { return a.updatedAt < b.updatedAt ? 1 : -1; });
}
function chlAction(kind, f) {
    var map = {
        view: { icon: 'fa-eye', cls: 'view', t: 'Xem chi tiết' },
        edit: { icon: 'fa-pen-to-square', cls: 'edit', t: 'Cập nhật' },
        lock: { icon: 'fa-lock', cls: 'reject', t: 'Tạm ngưng' },
        unlock: { icon: 'fa-lock-open', cls: 'edit', t: 'Kích hoạt' },
        del: { icon: 'fa-trash', cls: 'delete', t: 'Xóa' }
    }[kind];
    // Nút Xem chi tiết dựng bằng span role=link để script chuẩn hóa dùng chung không gỡ nút (giữ như Dev)
    if (kind === 'view') return '<span class="icon-btn view" role="link" tabindex="0" title="' + map.t + '" aria-label="' + map.t + '" data-act="view" data-id="' + f.id + '"><i class="fa-solid ' + map.icon + '"></i></span>';
    return '<button type="button" class="icon-btn ' + map.cls + '" title="' + map.t + '" aria-label="' + map.t + '" data-admin-icon-normalized="1" data-act="' + kind + '" data-id="' + f.id + '"><i class="fa-solid ' + map.icon + '"></i></button>';
}
function chlRender() {
    var list = chlFiltered(), total = list.length;
    var pages = Math.max(1, Math.ceil(total / CHL_SIZE));
    if (CHL_PAGE > pages) CHL_PAGE = pages;
    var start = (CHL_PAGE - 1) * CHL_SIZE, rows = list.slice(start, start + CHL_SIZE);
    var body = chlEl('chlBody');
    if (!rows.length) {
        body.innerHTML = '<tr class="chl-empty-row"><td colspan="10">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    } else {
        body.innerHTML = rows.map(function (f, i) {
            var cur = chlCur(f);
            var chain = cur.steps.map(chlPlace).join(' → ');
            var tip = cur.steps.map(function (s, k) { var t = (k + 1) + '. ' + chlPlace(s); if (s.units.length > 3) t += '\n' + s.units.map(function (id) { return '   • ' + chlUnit(id).name; }).join('\n'); return t; }).join('\n');
            var acts = [chlAction('view', f)];
            if (CHL_PERM.update) acts.push(chlAction('edit', f));
            if (CHL_PERM.status) acts.push(chlAction(f.status === 'ACTIVE' ? 'lock' : 'unlock', f));
            if (CHL_PERM.remove) acts.push(chlAction('del', f));
            return '<tr class="chl-row" data-id="' + f.id + '">' +
                '<td style="text-align:center">' + (start + i + 1) + '</td>' +
                '<td><a class="chl-link" data-act="view" data-id="' + f.id + '">' + chlEsc(f.code) + '</a></td>' +
                '<td>' + chlEsc(f.name) + '</td>' +
                '<td>' + chlTypeLabel(f.flowType) + '</td>' +
                '<td><div class="chl-tags">' + f.businesses.map(function (c) { return '<span class="chl-tag">' + chlEsc(chlBizName(c)) + '</span>'; }).join('') + '</div></td>' +
                '<td style="text-align:center">' + cur.no + '</td>' +
                '<td><div class="chl-chain" title="' + chlEsc(tip) + '">' + chlEsc(chain) + '</div></td>' +
                '<td style="text-align:center"><span class="badge ' + (f.status === 'ACTIVE' ? 'badge-active' : 'badge-suspended') + '">' + chlStatusLabel(f.status) + '</span></td>' +
                '<td style="text-align:center">' + chlDate(f.updatedAt) + '</td>' +
                '<td class="cot-thao-tac"><div class="action-cell">' + acts.join('') + '</div></td></tr>';
        }).join('');
    }
    var from = total ? start + 1 : 0, to = Math.min(start + CHL_SIZE, total);
    var btns = '<button class="page-btn" ' + (CHL_PAGE <= 1 ? 'disabled' : '') + ' data-pg="' + (CHL_PAGE - 1) + '"><i class="fa-solid fa-angle-left"></i></button>';
    for (var p = 1; p <= pages; p++) btns += '<button class="page-btn' + (p === CHL_PAGE ? ' active' : '') + '" data-pg="' + p + '">' + p + '</button>';
    btns += '<button class="page-btn" ' + (CHL_PAGE >= pages ? 'disabled' : '') + ' data-pg="' + (CHL_PAGE + 1) + '"><i class="fa-solid fa-angle-right"></i></button>';
    btns += '<select class="page-size" id="chlSize">' + [10, 20, 50, 100].map(function (n) { return '<option value="' + n + '"' + (n === CHL_SIZE ? ' selected' : '') + '>' + n + ' / trang</option>'; }).join('') + '</select>';
    chlEl('chlPager').innerHTML = '<div>Hiển thị ' + from + ' - ' + to + ' của ' + total + ' bản ghi</div><div class="pagination-buttons">' + btns + '</div>';
}

// ---------- Ô chọn nhiều (có tìm kiếm, nhóm) và cây đơn vị ----------
var CHL_MS_OPEN = null;
function chlMs(el, cfg) {
    el.__cfg = cfg;
    el.classList.add('chl-ms');
    chlMsDraw(el);
}
function chlMsDraw(el) {
    var cfg = el.__cfg, vals = cfg.get();
    var tags = vals.map(function (v) { return '<span class="chl-ms-tag"><span>' + chlEsc(cfg.label(v)) + '</span><i class="fa-solid fa-xmark" data-rm="' + chlEsc(v) + '" title="Bỏ chọn"></i></span>'; }).join('');
    var open = el.classList.contains('open');
    var q = el.__q || '';
    el.innerHTML = '<div class="chl-ms-box">' + (tags || '<span class="chl-ms-ph">' + chlEsc(cfg.placeholder) + '</span>') + '</div>' +
        '<div class="chl-ms-dd"><div class="chl-ms-search">' + (cfg.extraTools ? cfg.extraTools(el) : '') + '<input type="text" class="form-control" placeholder="' + chlEsc(cfg.searchPh || 'Tìm kiếm') + '" value="' + chlEsc(q) + '"></div><div class="chl-ms-list"></div></div>';
    if (open) el.classList.add('open');
    chlMsList(el);
    var inp = el.querySelector('.chl-ms-search input');
    inp.addEventListener('input', function () { el.__q = inp.value; chlMsList(el); });
    el.querySelectorAll('.chl-ms-search select').forEach(function (s) { s.addEventListener('change', function () { el['__' + s.dataset.k] = s.value; chlMsList(el); }); });
}
function chlMsList(el) {
    var cfg = el.__cfg, vals = cfg.get(), q = chlNorm(el.__q || '');
    var opts = cfg.options(el);
    var html = '', lastG = null, shown = 0;
    opts.forEach(function (o) {
        if (o.hidden) return;
        if (q && chlNorm(o.label + ' ' + (o.code || '')).indexOf(q) < 0 && !o.keep) return;
        if (o.group && o.group !== lastG) { html += '<div class="chl-ms-group">' + chlEsc(o.group) + '</div>'; lastG = o.group; }
        var on = vals.indexOf(o.value) >= 0;
        html += '<div class="chl-ms-opt' + (o.disabled ? ' disabled' : '') + '" data-v="' + chlEsc(o.value) + '"' + (o.disabled ? ' data-dis="1"' : '') + ' style="' + (o.depth ? 'padding-left:' + (12 + o.depth * 18) + 'px' : '') + '">' +
            '<input type="checkbox" ' + (on ? 'checked ' : '') + (o.disabled ? 'disabled ' : '') + 'tabindex="-1"><span>' + chlEsc(o.label) + (o.suffix ? ' <span class="sfx">· ' + chlEsc(o.suffix) + '</span>' : '') + '</span></div>';
        shown++;
    });
    el.querySelector('.chl-ms-list').innerHTML = shown ? html : '<div class="chl-ms-none"><i class="fa-regular fa-folder-open"></i> Trống</div>';
}
document.addEventListener('click', function (e) {
    var ms = e.target.closest('.chl-ms');
    var rm = e.target.closest('[data-rm]');
    if (rm && ms) { e.stopPropagation(); var c = ms.__cfg; c.set(c.get().filter(function (v) { return v !== rm.getAttribute('data-rm'); })); return; }
    if (ms && e.target.closest('.chl-ms-box')) {
        var wasOpen = ms.classList.contains('open');
        document.querySelectorAll('.chl-ms.open').forEach(function (o) { o.classList.remove('open'); });
        if (!wasOpen) { ms.classList.add('open'); chlMsList(ms); var i = ms.querySelector('.chl-ms-search input'); if (i) i.focus(); }
        return;
    }
    var opt = e.target.closest('.chl-ms-opt');
    if (opt && ms) {
        if (opt.dataset.dis) return;
        var cfg = ms.__cfg, v = opt.getAttribute('data-v'), cur = cfg.get().slice();
        var k = cur.indexOf(v);
        if (k >= 0) cur.splice(k, 1); else cur.push(v);
        cfg.set(cur);
        return;
    }
    if (!ms) document.querySelectorAll('.chl-ms.open').forEach(function (o) { o.classList.remove('open'); });
});

// ---------- MH02 Thêm mới / Cập nhật ----------
var F = null; // dữ liệu đang khai báo trên popup
function chlInitSteps(type) { return type === 'APPROVAL' ? [chlStep({})] : [chlStep({}), chlStep({})]; }
function chlOpenForm(id) {
    var f = id ? CHL_DATA.find(function (x) { return x.id === id; }) : null;
    if (f) {
        var cur = chlCur(f);
        F = { id: f.id, code: f.code, name: f.name, business: f.businesses.slice(), type: f.flowType, status: f.status, note: f.note || '', steps: cur.steps.map(function (s) { return chlStep(JSON.parse(JSON.stringify(s))); }) };
    } else {
        F = { id: null, code: '', name: '', business: [], type: 'ASSIGNMENT', status: 'ACTIVE', note: '', steps: chlInitSteps('ASSIGNMENT') };
    }
    chlEl('chlFormTitle').textContent = f ? 'CẬP NHẬT LUỒNG' : 'THÊM MỚI LUỒNG';
    chlEl('chlCodeWrap').style.display = f ? '' : 'none';
    chlEl('chlCodeRow').style.gridTemplateColumns = f ? '' : 'minmax(0,1fr)';
    chlEl('iCode').value = F.code;
    chlEl('iName').value = F.name; chlCount('iName', 255);
    chlEl('iNote').value = F.note; chlCount('iNote', 1000);
    document.querySelectorAll('input[name=iStatus]').forEach(function (r) { r.checked = r.value === F.status; });
    chlClearErrors();
    chlMs(chlEl('iBusiness'), {
        placeholder: 'Chọn một hoặc nhiều nghiệp vụ', searchPh: 'Tìm nghiệp vụ',
        get: function () { return F.business; },
        label: chlBizName,
        options: function () {
            return CHL_BUSINESS.map(function (b) {
                var t = F.business.length ? chlDerive(F.business) : null;
                var dis = t && ((t === 'ASSIGNMENT') !== b.pc) && F.business.indexOf(b.code) < 0;
                return { value: b.code, label: b.name, group: CHL_GROUP_NAME[b.group], suffix: b.pc ? 'Phân công' : '', disabled: !!dis, code: b.code };
            });
        },
        set: function (v) {
            F.business = v;
            var t = chlDerive(v);
            if (t && t !== F.type) { F.type = t; F.steps = chlInitSteps(t); }
            chlSyncForm();
        }
    });
    chlSyncForm();
    chlEl('chlFormModal').classList.add('active');
    setTimeout(function () { chlEl('iName').focus(); }, 50);
}
function chlCloseForm() { chlEl('chlFormModal').classList.remove('active'); F = null; }
function chlCount(id, max) { chlEl(id + 'Count').textContent = chlEl(id).value.length + ' / ' + max; }
function chlSyncForm() {
    var ap = F.type === 'APPROVAL';
    document.querySelectorAll('input[name=iType]').forEach(function (r) { r.checked = r.value === F.type; });
    chlMsDraw(chlEl('iBusiness'));
    chlEl('chlStepsTitle').textContent = ap ? 'Luồng phê duyệt' : 'Các bước';
    chlEl('chlStepsHint').textContent = ap
        ? 'Tối thiểu 1 cấp, tối đa 10 cấp; cấp 1 là cấp sát cán bộ chủ trì, cấp cuối là cấp cao nhất. Khi trình, số cấp và thứ tự theo cấu hình này, đơn vị của mỗi cấp suy từ đường đi của hồ sơ; người duyệt mỗi cấp được chọn đích danh trong Nhóm NSD / Chức vụ của cấp đó.'
        : 'Tối thiểu 2 bước, tối đa 10 bước; bước đầu là nơi tiếp nhận. Mỗi bước chọn Loại tổ chức và/hoặc Đơn vị, và Nhóm NSD và/hoặc Chức vụ (chọn nhiều giá trị thì cán bộ thuộc bất kỳ nhóm nào hoặc có bất kỳ chức vụ nào đã chọn).';
    chlEl('chlBtnReverse').style.display = ap ? '' : 'none';
    chlEl('chlAddStepText').textContent = ap ? 'Thêm cấp' : 'Thêm bước';
    chlEl('chlBtnAddStep').disabled = F.steps.length >= 10;
    chlEl('chlPreviewTitle').textContent = ap ? 'Xem trước luồng phê duyệt' : 'Xem trước luồng';
    chlRenderSteps();
}
function chlRenderSteps() {
    var ap = F.type === 'APPROVAL', box = chlEl('chlSteps');
    var loaiOpts = '<option value="">Loại tổ chức</option>' + chlLoaiList().map(function (l) { return '<option value="' + l.code + '">' + chlEsc(l.name) + '</option>'; }).join('');
    box.innerHTML = F.steps.map(function (st, i) {
        var first = i === 0, last = i === F.steps.length - 1;
        var badge = first ? '<span class="chl-step-badge">' + (ap ? 'Cấp sát cán bộ chủ trì' : 'Bước tiếp nhận (bước đầu)') + '</span>' : '';
        if (ap && st.sign) badge += '<span class="chl-step-badge sign">Ký số</span>';
        return '<div class="chl-step" data-i="' + i + '">' +
            '<div class="chl-step-h"><b>' + (ap ? 'Cấp ' : 'Bước ') + (i + 1) + '</b>' + badge +
            '<div class="chl-step-tools"><button type="button" class="chl-mini" title="Chuyển bước lên" ' + (first ? 'disabled' : '') + ' onclick="chlMove(' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>' +
            '<button type="button" class="chl-mini" title="Chuyển bước xuống" ' + (last ? 'disabled' : '') + ' onclick="chlMove(' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>' +
            '<button type="button" class="chl-mini del" title="' + (ap ? 'Xóa cấp' : 'Xóa bước') + '" onclick="chlRemoveStep(' + i + ')"><i class="fa-solid fa-trash"></i></button></div></div>' +
            '<div class="chl-sub">Loại tổ chức / Đơn vị<span class="required-mark">*</span></div>' +
            '<div class="chl-row2"><div><select class="form-select" data-org="' + i + '">' + loaiOpts + '</select></div><div><div data-units="' + i + '"></div></div></div>' +
            '<div class="chl-err" id="eNode' + i + '"></div>' +
            '<div class="chl-sub" style="margin-top:10px">' + (ap ? 'Nhóm lãnh đạo phê duyệt' : 'Nhóm người tiếp nhận xử lý') + '<span class="required-mark">*</span></div>' +
            '<div class="chl-row2"><div><div class="chl-sublabel">Nhóm NSD</div><div data-groups="' + i + '"></div></div><div><div class="chl-sublabel">Chức vụ</div><div data-pos="' + i + '"></div></div></div>' +
            '<div class="chl-err" id="eAssignee' + i + '"></div>' +
            (ap ? '<div class="chl-sub" style="margin-top:10px">Ký số</div><label class="chl-switch"><input type="checkbox" data-sign="' + i + '"' + (st.sign ? ' checked' : '') + '><span class="chl-slider"></span></label><div class="chl-hint">Lãnh đạo cấp này Phê duyệt và ký số các văn bản đính kèm phiếu trình</div>' : '') +
            '</div>';
    }).join('');
    F.steps.forEach(function (st, i) {
        var sel = box.querySelector('[data-org="' + i + '"]');
        sel.value = st.orgType || '';
        sel.addEventListener('change', function () {
            st.orgType = sel.value;
            if (st.orgType) st.units = st.units.filter(function (id) { return chlUnit(id).type === st.orgType; });
            var allowed = chlPosOptions(st).map(function (o) { return o.value; });
            st.positions = st.positions.filter(function (p) { return allowed.indexOf(p) >= 0; });
            chlRenderSteps();
        });
        chlMs(box.querySelector('[data-units="' + i + '"]'), {
            placeholder: 'Đơn vị', searchPh: 'Nhập mã hoặc tên đơn vị',
            get: function () { return st.units; },
            label: function (id) { var u = chlUnit(id); return u ? u.name : id; },
            extraTools: function (el) {
                var lo = el.__lo != null ? el.__lo : (st.orgType || '');
                return '<div class="chl-ms-tools"><select class="form-select" data-k="lo"><option value="">Loại cơ quan</option>' + chlLoaiList().map(function (l) { return '<option value="' + l.code + '"' + (l.code === lo ? ' selected' : '') + '>' + chlEsc(l.name) + '</option>'; }).join('') + '</select>' +
                    '<select class="form-select" data-k="root"><option value="">Thuộc đơn vị</option>' + CHL_UNITS.filter(function (u) { return !u.parent; }).map(function (u) { return '<option value="' + u.id + '"' + (u.id === el.__root ? ' selected' : '') + '>' + chlEsc(u.name) + '</option>'; }).join('') + '</select></div>';
            },
            options: function (el) {
                var lo = el.__lo != null ? el.__lo : (st.orgType || ''), root = el.__root || '';
                var out = [];
                (function walk(parent, depth) {
                    CHL_UNITS.filter(function (u) { return u.parent === parent; }).forEach(function (u) {
                        var inRoot = !root || u.id === root || chlIsDesc(u.id, root);
                        var dis = (st.orgType && u.type !== st.orgType) || (lo && u.type !== lo);
                        if (inRoot) out.push({ value: u.id, label: u.name, depth: depth, code: u.code, disabled: !!dis && st.units.indexOf(u.id) < 0 });
                        walk(u.id, depth + 1);
                    });
                })(null, 0);
                return out;
            },
            set: function (v) {
                st.units = v;
                if (!st.orgType && v.length) {
                    var types = v.map(function (id) { return chlUnit(id).type; }).filter(function (t, k, a) { return a.indexOf(t) === k; });
                    if (types.length === 1) st.orgType = types[0];
                }
                chlRenderSteps();
                var el = chlEl('chlSteps').querySelector('[data-units="' + i + '"]'); el.classList.add('open'); chlMsList(el);
            }
        });
        chlMs(box.querySelector('[data-groups="' + i + '"]'), {
            placeholder: 'Chọn một hoặc nhiều nhóm NSD', searchPh: 'Tìm nhóm NSD',
            get: function () { return st.groups; }, label: chlGroupName,
            options: function () { return CHL_GROUPS.map(function (g) { return { value: g.id, label: g.name }; }); },
            set: function (v) { st.groups = v; chlRefreshStep(i, 'groups'); }
        });
        chlMs(box.querySelector('[data-pos="' + i + '"]'), {
            placeholder: 'Chọn một hoặc nhiều chức vụ', searchPh: 'Tìm chức vụ',
            get: function () { return st.positions; }, label: chlCvName,
            options: function () { return chlPosOptions(st); },
            set: function (v) { st.positions = v; chlRefreshStep(i, 'pos'); }
        });
        var sw = box.querySelector('[data-sign="' + i + '"]');
        if (sw) sw.addEventListener('change', function () { st.sign = sw.checked; chlRenderSteps(); });
    });
    chlEl('chlBtnAddStep').disabled = F.steps.length >= 10;
    chlEl('chlPreview').innerHTML = chlPreviewHtml(F.steps, F.type);
}
// Chức vụ: theo Loại tổ chức của bước hoặc Loại tổ chức của các đơn vị đã chọn; chưa chọn thì toàn bộ, nhóm theo Loại cơ quan
function chlPosOptions(st) {
    var types = st.orgType ? [st.orgType] : st.units.map(function (id) { return chlUnit(id).type; });
    types = types.filter(function (t, k, a) { return a.indexOf(t) === k; });
    var loai = chlLoaiList().filter(function (l) { return !types.length || types.indexOf(l.code) >= 0; });
    var out = [];
    loai.forEach(function (l) { (window.DM_LCQ ? DM_LCQ.chucVuOf(l.code) : []).forEach(function (c) { out.push({ value: c.code, label: c.name, group: l.name }); }); });
    return out;
}
function chlRefreshStep(i, kind) {
    var box = chlEl('chlSteps');
    var el = box.querySelector(kind === 'groups' ? '[data-groups="' + i + '"]' : '[data-pos="' + i + '"]');
    chlMsDraw(el);
    chlEl('chlPreview').innerHTML = chlPreviewHtml(F.steps, F.type);
}
function chlMove(i, d) { var j = i + d; if (j < 0 || j >= F.steps.length) return; var t = F.steps[i]; F.steps[i] = F.steps[j]; F.steps[j] = t; chlRenderSteps(); }
function chlRemoveStep(i) { F.steps.splice(i, 1); chlRenderSteps(); }
function chlAddStep() { if (F.steps.length >= 10) return; F.steps.push(chlStep({})); chlRenderSteps(); }
function chlClearErrors() {
    document.querySelectorAll('#chlFormModal .chl-err').forEach(function (e) { e.style.display = 'none'; e.innerHTML = ''; });
    document.querySelectorAll('#chlFormModal .is-invalid').forEach(function (e) { e.classList.remove('is-invalid'); });
}
function chlErr(id, msg, inputEl) {
    var e = chlEl(id); if (!e) return;
    e.innerHTML = e.innerHTML ? e.innerHTML + '<br>' + chlEsc(msg) : chlEsc(msg);
    e.style.display = 'block';
    if (inputEl) inputEl.classList.add('is-invalid');
}
function chlSameSet(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
function chlSamePlace(a, b) {
    if (a.units.length || b.units.length) return a.units.length > 0 && b.units.length > 0 && a.units.some(function (x) { return b.units.indexOf(x) >= 0; });
    return !!a.orgType && a.orgType === b.orgType;
}
function chlSave() {
    if (!F) return;
    chlClearErrors();
    F.name = chlEl('iName').value.trim();
    F.note = chlEl('iNote').value.trim();
    F.status = (document.querySelector('input[name=iStatus]:checked') || {}).value || 'ACTIVE';
    var ok = true, ap = F.type === 'APPROVAL';
    if (!F.name) { chlErr('eName', 'Đây là trường bắt buộc', chlEl('iName')); ok = false; }
    if (!F.business.length) { chlErr('eBusiness', 'Đây là trường bắt buộc', chlEl('iBusiness')); ok = false; }
    else if (!chlDerive(F.business)) { chlErr('eBusiness', 'Nghiệp vụ tiếp nhận chỉ áp dụng cho luồng Phân công, các nghiệp vụ còn lại chỉ áp dụng cho luồng Ký duyệt. Không chọn lẫn hai nhóm nghiệp vụ trong một luồng.', chlEl('iBusiness')); ok = false; }
    var min = ap ? 1 : 2;
    if (F.steps.length < min || F.steps.length > 10) { chlErr('eSteps', ap ? 'Luồng ký duyệt phải có từ 1 đến 10 cấp.' : 'Luồng phân công phải có từ 2 đến 10 bước.'); ok = false; }
    F.steps.forEach(function (st, i) {
        if (!st.orgType && !st.units.length) { chlErr('eNode' + i, 'Đây là trường bắt buộc', chlEl('chlSteps').querySelector('[data-org="' + i + '"]')); ok = false; }
        if (!st.groups.length && !st.positions.length) { chlErr('eAssignee' + i, 'Bước ' + (i + 1) + ': phải chọn ít nhất một Nhóm NSD hoặc một Chức vụ.'); ok = false; }
    });
    if (ok) {
        // Kiểm tra phía máy chủ (giả lập)
        F.steps.forEach(function (st, i) {
            if (st.orgType) st.units.forEach(function (id) { var u = chlUnit(id); if (u.type !== st.orgType) { chlErr('eNode' + i, 'Đơn vị ' + u.name + ' không thuộc loại tổ chức ' + chlLoaiName(st.orgType) + '.'); ok = false; } });
        });
        if (!ap) {
            for (var i = 0; i + 1 < F.steps.length; i++) {
                var a = F.steps[i], b = F.steps[i + 1];
                var same = (a.units.length && b.units.length) ? chlSameSet(a.units, b.units) : (!a.units.length && !b.units.length && a.orgType && a.orgType === b.orgType);
                if (same) { chlErr('eSteps', 'Bước ' + (i + 1) + ' và bước ' + (i + 2) + ' trùng nhau, hai bước liền nhau phải khác cấp đơn vị hoặc khác đơn vị.'); ok = false; }
            }
            F.steps.forEach(function (st, k) {
                if (!k || !st.units.length) return;
                var prev = null;
                for (var j = k - 1; j >= 0; j--) if (F.steps[j].units.length) { prev = F.steps[j]; break; }
                if (!prev) return;
                st.units.forEach(function (id) {
                    var inBranch = prev.units.some(function (p) { return chlIsDesc(id, p); });
                    if (!inBranch) { chlErr('eNode' + k, 'Đơn vị ' + chlUnit(id).name + ' không thuộc nhánh con của đơn vị nào đã chọn ở bước trước (' + prev.units.map(function (p) { return chlUnit(p).name; }).join(', ') + ').'); ok = false; }
                });
            });
        }
        if (ok && F.status === 'ACTIVE') {
            var dup = chlFindDup(F.id, F.type, F.business, F.steps[0]);
            if (dup) { chlErr('eBusiness', 'Nghiệp vụ ' + chlBizName(dup.biz) + ' đã có luồng đang hoạt động cùng loại bắt đầu tại nơi này (bước 1 / cấp 1): ' + dup.flow.code + '.', chlEl('iBusiness')); ok = false; }
        }
    }
    if (!ok) { var first = document.querySelector('#chlFormModal .chl-err[style*="block"]'); if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    var now = chlNow(), steps = F.steps.map(function (s) { return chlStep({ orgType: s.orgType, units: s.units.slice(), groups: s.groups.slice(), positions: s.positions.slice(), sign: ap && s.sign }); });
    if (!F.id) {
        var no = CHL_DATA.length + 1;
        CHL_DATA.push({ id: 'f' + Date.now(), code: 'LTN-2026-' + ('00' + no).slice(-3), name: F.name, flowType: F.type, businesses: F.business.slice(), status: F.status, note: F.note, deleted: false, updatedAt: now, versions: [{ no: 1, from: now, to: null, by: CHL_USER, running: 0, steps: steps }] });
        chlToast('Thêm mới luồng tiếp nhận thành công.');
    } else {
        var f = CHL_DATA.find(function (x) { return x.id === F.id; });
        if (!f || f.deleted) { chlToast('Không tìm thấy bản ghi hoặc bản ghi đã bị xóa.', true); return; }
        var cur = chlCur(f);
        var key = function (arr) { return JSON.stringify(arr.map(function (s) { return [s.orgType || '', s.units.slice().sort(), s.groups.slice().sort(), s.positions.slice().sort(), !!s.sign]; })); };
        f.name = F.name; f.businesses = F.business.slice(); f.status = F.status; f.note = F.note; f.updatedAt = now;
        if (key(cur.steps) !== key(steps)) {
            cur.to = now;
            f.versions.push({ no: cur.no + 1, from: now, to: null, by: CHL_USER, running: 0, steps: steps });
            chlToast('Đã lưu luồng. Đã tạo phiên bản ' + (cur.no + 1) + ', áp dụng cho hồ sơ phát sinh từ bây giờ; hồ sơ đã vào luồng vẫn xử lý theo phiên bản cũ.');
        } else {
            chlToast('Cập nhật dữ liệu thành công.');
        }
    }
    chlPersist();
    chlCloseForm();
    chlRender();
}
function chlFindDup(selfId, type, biz, step1) {
    var res = null;
    CHL_DATA.some(function (x) {
        if (x.deleted || x.id === selfId || x.status !== 'ACTIVE' || x.flowType !== type) return false;
        var common = x.businesses.filter(function (b) { return biz.indexOf(b) >= 0; });
        if (!common.length || !step1) return false;
        if (chlSamePlace(chlCur(x).steps[0], step1)) { res = { flow: x, biz: common[0] }; return true; }
        return false;
    });
    return res;
}

// ---------- MH03 Lấy theo luồng tiếp nhận ----------
function chlOpenReverse() {
    var list = CHL_DATA.filter(function (x) { return !x.deleted && x.flowType === 'ASSIGNMENT'; }).sort(function (a, b) { return a.code < b.code ? 1 : -1; }).slice(0, 200);
    chlEl('iReverse').innerHTML = '<option value="">Chọn một luồng Phân công để đảo các bước</option>' + (list.length ? list.map(function (x) { return '<option value="' + x.id + '">' + chlEsc(x.code + ' - ' + x.name) + '</option>'; }).join('') : '<option value="" disabled>Trống</option>');
    chlEl('chlBtnReverseOk').disabled = true;
    chlEl('chlReverseModal').classList.add('active');
}
function chlCloseReverse() { chlEl('chlReverseModal').classList.remove('active'); }
function chlReverseChanged() { chlEl('chlBtnReverseOk').disabled = !chlEl('iReverse').value; }
function chlReverseOk() {
    var f = CHL_DATA.find(function (x) { return x.id === chlEl('iReverse').value; });
    if (!f) return;
    var apply = function () {
        F.steps = chlCur(f).steps.slice().reverse().map(function (s) { return chlStep({ orgType: s.orgType, units: s.units.slice(), groups: s.groups.slice(), positions: s.positions.slice(), sign: false }); });
        chlCloseReverse();
        chlRenderSteps();
    };
    var hasData = F.steps.some(function (s) { return s.orgType || s.units.length || s.groups.length || s.positions.length; });
    if (hasData) chlConfirm('Xác nhận', 'Luồng ký duyệt đã có cấp. Lấy theo luồng phân công sẽ thay thế toàn bộ các cấp hiện có. Bạn có muốn tiếp tục không?', false, apply);
    else apply();
}

// ---------- MH04 Chi tiết ----------
var CHL_DETAIL = null, CHL_VSEL = null;
function chlOpenDetail(id) {
    var f = CHL_DATA.find(function (x) { return x.id === id; });
    if (!f) return;
    CHL_DETAIL = f; CHL_VSEL = chlCur(f).no;
    var cur = chlCur(f), ap = f.flowType === 'APPROVAL';
    chlEl('chlTabCur').innerHTML = '<div class="chl-desc">' +
        '<div class="k">Mã luồng</div><div>' + chlEsc(f.code) + '</div><div class="k">Trạng thái</div><div><span class="badge ' + (f.status === 'ACTIVE' ? 'badge-active' : 'badge-suspended') + '">' + chlStatusLabel(f.status) + '</span></div>' +
        '<div class="k">Loại luồng</div><div>' + chlTypeLabel(f.flowType) + '</div><div class="k">Phiên bản đang áp dụng</div><div>' + cur.no + '</div>' +
        '<div class="k">Tên luồng</div><div class="full">' + chlEsc(f.name) + '</div>' +
        '<div class="k">Nghiệp vụ</div><div class="full"><div class="chl-tags">' + f.businesses.map(function (c) { return '<span class="chl-tag">' + chlEsc(chlBizName(c)) + '</span>'; }).join('') + '</div></div>' +
        '<div class="k">Ghi chú</div><div class="full">' + (f.note ? chlEsc(f.note) : '—') + '</div></div>' +
        '<div class="chl-sec-title">' + (ap ? 'Luồng phê duyệt' : 'Các bước') + '</div>' + chlPreviewHtml(cur.steps, f.flowType) +
        '<div class="chl-meta">Ngày cập nhật: ' + chlDateTime(f.updatedAt) + '</div>';
    chlRenderHistory();
    chlTab('cur');
    chlEl('chlBtnDetailEdit').style.display = CHL_PERM.update ? '' : 'none';
    chlEl('chlDetailModal').classList.add('active');
}
function chlRenderHistory() {
    var f = CHL_DETAIL, cur = chlCur(f);
    var vs = f.versions.slice().sort(function (a, b) { return b.no - a.no; });
    var sel = f.versions.find(function (v) { return v.no === CHL_VSEL; }) || cur;
    var prev = f.versions.find(function (v) { return v.no === sel.no - 1; });
    var isCur = sel.no === cur.no;
    var changes = prev ? chlDiff(prev.steps, sel.steps, f.flowType) : null;
    chlEl('chlTabHis').innerHTML = '<div class="chl-alert">Hồ sơ đã vào luồng trước khi sửa vẫn xử lý theo phiên bản cũ; phiên bản mới chỉ áp cho hồ sơ phát sinh sau thời điểm sửa.</div>' +
        '<div class="chl-sec-title">Các phiên bản của luồng</div>' +
        '<table class="chl-vtable ga-skip"><thead><tr><th>Phiên bản</th><th style="text-align:center">Hiệu lực từ</th><th style="text-align:center">Hết hiệu lực</th><th>Người sửa</th><th style="text-align:right">Số hồ sơ đang chạy</th></tr></thead><tbody>' +
        vs.map(function (v) {
            return '<tr class="' + (v.no === sel.no ? 'sel' : '') + '" data-vno="' + v.no + '"><td>' + v.no + (v.no === cur.no ? ' <span class="badge badge-active">Đang áp dụng</span>' : '') + '</td><td style="text-align:center">' + chlDateTime(v.from) + '</td><td style="text-align:center">' + (v.to ? chlDateTime(v.to) : '') + '</td><td>' + chlEsc(v.by) + '</td><td class="r">' + v.running + '</td></tr>';
        }).join('') + '</tbody></table>' +
        '<div class="chl-alert ' + (isCur ? 'ok' : 'warn') + '">' + (isCur ? 'Phiên bản ' + sel.no + ' - đang áp dụng cho hồ sơ phát sinh từ nay' : 'Phiên bản ' + sel.no + ' - đã hết hiệu lực (không áp cho hồ sơ mới)') + '</div>' +
        '<div class="chl-sec-title">Thay đổi so với phiên bản trước</div>' +
        (changes === null ? '<div style="font-size:13px;margin-bottom:12px">Phiên bản đầu tiên của luồng, chưa có phiên bản trước để so.</div>' : '<ul class="chl-changes">' + (changes.length ? changes.map(function (c) { return '<li>' + chlEsc(c) + '</li>'; }).join('') : '<li>Không có thay đổi về bước.</li>') + '</ul>') +
        '<div class="chl-sec-title">Các bước của phiên bản này</div>' + chlPreviewHtml(sel.steps, f.flowType);
    chlEl('chlTabHis').querySelectorAll('tr[data-vno]').forEach(function (tr) { tr.addEventListener('click', function () { CHL_VSEL = +tr.getAttribute('data-vno'); chlRenderHistory(); }); });
}
function chlDiff(a, b, type) {
    var out = [], ap = type === 'APPROVAL', W = ap ? 'Cấp ' : 'Bước ';
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
        var x = a[i], y = b[i];
        if (!x) { out.push((ap ? 'Thêm cấp ký duyệt ' : 'Thêm bước ') + (i + 1) + ' - ' + chlPlace(y)); continue; }
        if (!y) { out.push((ap ? 'Bỏ cấp ký duyệt ' : 'Bỏ bước ') + (i + 1) + ' - ' + chlPlace(x)); continue; }
        if (chlPlaceFull(x) !== chlPlaceFull(y)) out.push(W + (i + 1) + ': đổi nơi xử lý từ ' + chlPlace(x) + ' sang ' + chlPlace(y));
        y.groups.filter(function (g) { return x.groups.indexOf(g) < 0; }).forEach(function (g) { out.push(W + (i + 1) + ': thêm nhóm ' + chlGroupName(g)); });
        x.groups.filter(function (g) { return y.groups.indexOf(g) < 0; }).forEach(function (g) { out.push(W + (i + 1) + ': bỏ nhóm ' + chlGroupName(g)); });
        y.positions.filter(function (p) { return x.positions.indexOf(p) < 0; }).forEach(function (p) { out.push(W + (i + 1) + ': thêm chức vụ ' + chlCvName(p)); });
        x.positions.filter(function (p) { return y.positions.indexOf(p) < 0; }).forEach(function (p) { out.push(W + (i + 1) + ': bỏ chức vụ ' + chlCvName(p)); });
        if (ap && !!x.sign !== !!y.sign) out.push(W + (i + 1) + ': ' + (y.sign ? 'bật ký số' : 'tắt ký số'));
    }
    return out;
}
function chlTab(t) {
    document.querySelectorAll('.chl-tab').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === t); });
    chlEl('chlTabCur').style.display = t === 'cur' ? '' : 'none';
    chlEl('chlTabHis').style.display = t === 'his' ? '' : 'none';
}
function chlCloseDetail() { chlEl('chlDetailModal').classList.remove('active'); CHL_DETAIL = null; }
function chlEditFromDetail() { var id = CHL_DETAIL && CHL_DETAIL.id; chlCloseDetail(); if (id) chlOpenForm(id); }

// ---------- Tạm ngưng / Kích hoạt / Xóa ----------
var CHL_CONFIRM_CB = null;
function chlConfirm(title, text, danger, cb) {
    chlEl('chlConfirmTitle').textContent = title;
    chlEl('chlConfirmText').textContent = text;
    chlEl('chlConfirmOk').className = 'btn ' + (danger ? 'btn-danger' : 'btn-primary');
    CHL_CONFIRM_CB = cb;
    chlEl('chlConfirmModal').classList.add('active');
}
function chlConfirmClose(ok) {
    chlEl('chlConfirmModal').classList.remove('active');
    var cb = CHL_CONFIRM_CB; CHL_CONFIRM_CB = null;
    if (ok && cb) cb();
}
function chlToggle(id) {
    var f = CHL_DATA.find(function (x) { return x.id === id; });
    if (!f) return;
    var to = f.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    chlConfirm('Xác nhận', 'Bạn có chắc chắn muốn chuyển luồng tiếp nhận ' + f.code + ' sang trạng thái ' + chlStatusLabel(to) + ' không?', false, function () {
        if (f.deleted) { chlToast('Không tìm thấy bản ghi hoặc bản ghi đã bị xóa.', true); chlRender(); return; }
        if (to === 'ACTIVE') {
            var dup = chlFindDup(f.id, f.flowType, f.businesses, chlCur(f).steps[0]);
            if (dup) { chlToast('Nghiệp vụ ' + chlBizName(dup.biz) + ' đã có luồng đang hoạt động cùng loại bắt đầu tại nơi này (bước 1 / cấp 1): ' + dup.flow.code + '.', true); return; }
        }
        f.status = to; f.updatedAt = chlNow();
        chlPersist(); chlRender();
        chlToast('Cập nhật dữ liệu thành công.');
    });
}
function chlDelete(id) {
    var f = CHL_DATA.find(function (x) { return x.id === id; });
    if (!f) return;
    chlConfirm('Xác nhận xóa bản ghi', 'Bạn có chắc chắn muốn xóa bản ghi "' + f.code + '" không?', true, function () {
        f.deleted = true; chlPersist(); chlRender();
        chlToast('Xóa bản ghi thành công.');
    });
}

// ---------- Toast ----------
var CHL_TOAST_T = null;
function chlToast(msg, err) {
    var t = chlEl('chlToast');
    chlEl('chlToastText').textContent = msg;
    t.classList.toggle('error', !!err);
    t.querySelector('i').className = err ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-check';
    t.classList.add('visible');
    clearTimeout(CHL_TOAST_T);
    CHL_TOAST_T = setTimeout(function () { t.classList.remove('visible'); }, 3500);
}

// ---------- Khởi tạo ----------
document.addEventListener('DOMContentLoaded', function () {
    chlFillBizSelect(chlEl('fBusiness'));
    if (!CHL_PERM.create) chlEl('chlBtnAdd').style.display = 'none';
    ['fCode', 'fName'].forEach(function (id) { chlEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') chlSearch(); }); });
    chlEl('chlBody').addEventListener('click', function (e) {
        var a = e.target.closest('[data-act]');
        if (a) {
            e.stopPropagation();
            var id = a.getAttribute('data-id'), act = a.getAttribute('data-act');
            if (act === 'view') chlOpenDetail(id);
            else if (act === 'edit') chlOpenForm(id);
            else if (act === 'lock' || act === 'unlock') chlToggle(id);
            else if (act === 'del') chlDelete(id);
            return;
        }
        var tr = e.target.closest('tr.chl-row');
        if (tr) chlOpenDetail(tr.getAttribute('data-id'));
    }, true); // pha bắt sự kiện: script chuẩn hóa dùng chung chặn lan truyền click của nút trong cột Thao tác
    chlEl('chlBody').addEventListener('keydown', function (e) { var a = e.target.closest('[data-act="view"]'); if (a && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); chlOpenDetail(a.getAttribute('data-id')); } });
    chlEl('chlPager').addEventListener('click', function (e) { var b = e.target.closest('[data-pg]'); if (b && !b.disabled) { CHL_PAGE = +b.getAttribute('data-pg'); chlRender(); } });
    chlEl('chlPager').addEventListener('change', function (e) { if (e.target.id === 'chlSize') { CHL_SIZE = +e.target.value; CHL_PAGE = 1; chlRender(); } });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (chlEl('chlConfirmModal').classList.contains('active')) chlConfirmClose(false);
        else if (chlEl('chlReverseModal').classList.contains('active')) chlCloseReverse();
        else if (chlEl('chlFormModal').classList.contains('active')) chlCloseForm();
        else if (chlEl('chlDetailModal').classList.contains('active')) chlCloseDetail();
    });
    chlSearch();
    var q = new URLSearchParams(location.search);
    if (q.get('mo') === 'them') chlOpenForm(null);
    if (q.get('mo') === 'sua') chlOpenForm(q.get('id') || 'f3');
    if (q.get('mo') === 'chitiet') { chlOpenDetail(q.get('id') || 'f1'); if (q.get('tab') === 'lichsu') chlTab('his'); }
});
