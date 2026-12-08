/*
 * [lstd1] Quản lý lịch sử thay đổi (prefix lstd) - menu Quản trị hệ thống > Nhật ký và sao lưu.
 * - Dựng theo màn hình /system/audit-logs trên môi trường Dev (07/12/2026); SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_lich_su_thay_doi.md.
 * - Khác Dev: ô Từ khóa tìm kiếm (tên đăng nhập, IP, tên đối tượng, mã truy vết) tách thành 04 ô; ô Đối tượng là danh sách chọn
 *   (Dev là ô nhập mã kỹ thuật, ví dụ admin.account); kiểm tra khoảng ngày. Dev không có Kết xuất Excel.
 * - Chỉ đọc: không thêm, sửa, xóa nhật ký. Dữ liệu mẫu tự tạo (tên giả, email @example.com, IP nội bộ).
 * - Tham số URL: ?maTruyVet=<mã> lọc sẵn theo mã truy vết (mở từ Quản lý nhật ký lỗi, Quản lý nhật ký quản lý tài khoản).
 */
var lstdList = [], lstdFiltered = [], lstdPage = 1, lstdSize = 20, lstdOpenId = null;
// 08 hành động theo Dev
var LSTD_ACTIONS = [['CREATE', 'Thêm mới'], ['UPDATE', 'Cập nhật'], ['DELETE', 'Xóa'], ['VIEW', 'Xem'], ['WORKFLOW', 'Chuyển trạng thái'], ['SIGN', 'Ký số'], ['EXPORT', 'Kết xuất'], ['LOGIN', 'Đăng nhập']];
// Đối tượng: mã kỹ thuật - tên hiển thị (Dev có danh sách tên theo mã; mã chưa có tên thì hiển thị mã)
var LSTD_ENTITIES = [
    ['admin.account', 'Tài khoản cán bộ'], ['admin.role', 'Vai trò'], ['admin.catalog_item', 'Giá trị danh mục'], ['admin.config_entry', 'Cấu hình hệ thống'],
    ['admin.admin_unit', 'Địa bàn'], ['admin.document_template', 'Mẫu văn bản'], ['admin.file_object', 'Tệp đính kèm'], ['admin.dvc_sync_log', 'Bản tin đồng bộ Dịch vụ công'],
    ['admin.sign_item', ''], ['btnn.claim', 'Vụ việc yêu cầu bồi thường'], ['btnn.claim_decision', 'Quyết định giải quyết bồi thường'], ['btnn.reimbursement', 'Hồ sơ xem xét trách nhiệm hoàn trả']
];
var LSTD_STATUS = { SUCCESS: ['Thành công', 'badge-success'], FAILED: ['Thất bại', 'badge-danger'] };
// Tên hiển thị của trường dữ liệu; trường chưa có tên thì hiển thị mã trường
var LSTD_FIELD = { status: 'Trạng thái', name: 'Tên', value: 'Giá trị', fileName: 'Tên tệp', fileSize: 'Dung lượng (byte)', mimeType: 'Định dạng', fullName: 'Họ và tên', username: 'Tên đăng nhập', unitName: 'Đơn vị', decisionNo: 'Số quyết định', decisionDate: 'Ngày quyết định', amount: 'Số tiền bồi thường', code: 'Mã' };

function lstdEl(id) { return document.getElementById(id); }
function lstdE(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function lstdNoAcc(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim(); }
function lstdHex(seed, len) {
    var h = 2166136261 >>> 0, out = '';
    for (var r = 0; out.length < len; r++) {
        for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i) + r; h = Math.imul(h, 16777619) >>> 0; }
        var x = h ^ (h >>> 16); x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
        out += ('00000000' + (x >>> 0).toString(16)).slice(-8);
    }
    return out.slice(0, len);
}
function lstdUuid(seed) { var x = lstdHex(seed, 32); return '01a2' + x.slice(0, 4) + '-' + x.slice(4, 8) + '-7' + x.slice(9, 12) + '-8' + x.slice(13, 16) + '-' + x.slice(16, 28); }
function lstdKey(dt) { var m = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):?(\d{2})?/.exec(dt || ''); return m ? m[3] + m[2] + m[1] + m[4] + m[5] + (m[6] || '00') : ''; }
function lstdDateKey(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); if (!m) return '';
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1] ? m[3] + m[2] + m[1] : '';
}
function lstdActionName(c) { var a = LSTD_ACTIONS.find(function (x) { return x[0] === c; }); return a ? a[1] : c; }
function lstdEntityName(c) { var a = LSTD_ENTITIES.find(function (x) { return x[0] === c; }); return a ? a[1] : ''; }
// Đối tượng: dòng trên là tên đối tượng, dòng dưới chữ nhỏ là mã kỹ thuật; chưa có tên thì chỉ hiển thị mã
function lstdEntity(c) { if (!c) return '—'; var n = lstdEntityName(c); return n ? '<div>' + lstdE(n) + '</div><span class="nk-sub">' + lstdE(c) + '</span>' : lstdE(c); }
function lstdActor(m) {
    if (!m.username) return '—';
    if (!m.fullName || m.fullName === m.username) return lstdE(m.username);
    return '<div>' + lstdE(m.fullName) + '</div><span class="nk-sub">' + lstdE(m.username) + '</span>';
}
function lstdStatusBadge(s) { var x = LSTD_STATUS[s] || [s, 'badge-draft']; return '<span class="badge ' + x[1] + '">' + lstdE(x[0]) + '</span>'; }

// ---------- Dữ liệu mẫu ----------
var LSTD_ACTORS = [
    { n: 'Trần Quốc Bảo', u: 'baotq@example.com' }, { n: '', u: 'admin' }, { n: 'Nguyễn Thị Lan', u: 'lannt@example.com' }, { n: 'Vũ Đức Long', u: 'longvd@example.com' }, { n: 'Lê Thu Trang', u: 'tranglt@example.com' }
];
var LSTD_IPS = ['10.10.12.45', '192.168.10.21', '10.20.3.17', '192.168.1.105', '10.10.14.9'];
// Mẫu thao tác: [hành động, đối tượng, tên đối tượng, giá trị trước, giá trị sau, kết quả, mã lỗi]
var LSTD_TPL = [
    ['UPDATE', 'admin.role', 'Chuyên viên Phòng Bồi thường (R_000118)', { addedPermissions: null }, { addedPermissions: 'ADMIN_ACCOUNT_VIEW, ADMIN_ACCOUNT_EXPORT, ADMIN_ERROR_LOG_VIEW' }],
    ['WORKFLOW', 'btnn.claim', 'Yêu cầu bồi thường của Trần Văn Bình (BT-2026-0412)', { status: 'CHO_PHE_DUYET' }, { status: 'CHO_THU_LY' }],
    ['SIGN', 'admin.sign_item', '', { status: 'PENDING' }, { status: 'SIGNED' }],
    ['SIGN', 'btnn.claim', 'Yêu cầu bồi thường của Trần Văn Bình (BT-2026-0412)', null, null],
    ['CREATE', 'admin.file_object', 'Thong_bao_thu_ly_BT-2026-0412.pdf', null, { fileName: 'Thong_bao_thu_ly_BT-2026-0412.pdf', fileSize: 248315, mimeType: 'application/pdf' }],
    ['UPDATE', 'admin.catalog_item', 'Thu nhập thực tế bị mất hoặc bị giảm sút (DM_27)', { name: 'Thu nhập thực tế bị mất' }, { name: 'Thu nhập thực tế bị mất hoặc bị giảm sút' }],
    ['UPDATE', 'admin.config_entry', 'Thời gian giữ phiên đăng nhập (SESSION_TIMEOUT)', { value: '30' }, { value: '60' }],
    ['DELETE', 'admin.account', 'phamvanx@example.com', { username: 'phamvanx@example.com', fullName: 'Phạm Văn Xuân', unitName: 'Sở Tư pháp Tỉnh Bắc Ninh', status: 'ACTIVE' }, null],
    ['EXPORT', 'admin.dvc_sync_log', 'Nhật ký đồng bộ Dịch vụ công', null, null],
    ['LOGIN', 'admin.account', 'baotq@example.com', null, null],
    ['VIEW', 'btnn.reimbursement', 'Hồ sơ xem xét trách nhiệm hoàn trả HT-2026-021', null, null],
    ['CREATE', 'btnn.claim_decision', 'Quyết định giải quyết bồi thường 15/QĐ-STP (BT-2026-0398)', null, { decisionNo: '15/QĐ-STP', decisionDate: '2026-12-05', amount: 125000000 }],
    ['UPDATE', 'admin.admin_unit', 'Tỉnh Bắc Ninh (27)', { name: 'Tỉnh Bắc Ninh (trước sắp xếp)' }, { name: 'Tỉnh Bắc Ninh' }],
    ['UPDATE', 'admin.document_template', 'Mẫu 04/BTNN - Thông báo thụ lý hồ sơ yêu cầu bồi thường', { code: 'BTNN_M04_V3' }, { code: 'BTNN_M04_V4' }],
    ['UPDATE', 'admin.account', 'dangthih@example.com', { fullName: 'Dang Thi Ha' }, { fullName: 'Đặng Thị Hà' }, 'FAILED', 'OPTIMISTIC_LOCK'],
    ['CREATE', 'admin.role', 'Kế toán đối soát (R_000121)', null, { code: 'R_000121', name: 'Kế toán đối soát' }],
    ['WORKFLOW', 'btnn.reimbursement', 'Hồ sơ xem xét trách nhiệm hoàn trả HT-2026-021', { status: 'CHO_THANH_LAP_HOI_DONG' }, { status: 'DANG_XEM_XET' }, 'FAILED', 'VALIDATION_ERROR']
];
function lstdSeed() {
    var base = new Date(2026, 11, 7, 14, 59, 31), p = function (x) { return String(x).padStart(2, '0'); };
    var list = [];
    for (var i = 0; i < 48; i++) {
        var t = LSTD_TPL[(i * 5 + (i % 2)) % LSTD_TPL.length];
        var d = new Date(base.getTime() - (i * 97 + (i % 6) * 29) * 60000);
        var actor = t[0] === 'LOGIN' ? LSTD_ACTORS[0] : LSTD_ACTORS[(i * 2) % LSTD_ACTORS.length];
        list.push({
            id: 'LSTD' + String(i + 1).padStart(3, '0'),
            occurredAt: p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()),
            username: actor.u, fullName: actor.n, ipAddress: LSTD_IPS[i % LSTD_IPS.length], action: t[0], entityType: t[1], entityLabel: t[2],
            entityId: lstdUuid('ent-' + t[1] + t[2]), traceId: lstdHex('trace-lstd-' + i, 32), status: t[5] || 'SUCCESS', errorCode: t[6] || '',
            oldValue: t[3], newValue: t[4]
        });
    }
    // Bản ghi cùng mã truy vết với dòng «Tạo tài khoản» đầu tiên của Quản lý nhật ký quản lý tài khoản (minh họa link «Xem lịch sử thay đổi cùng mã truy vết»)
    list.push({
        id: 'LSTD049', occurredAt: '07/12/2026 14:49:12', username: 'lannt@example.com', fullName: 'Nguyễn Thị Lan', ipAddress: '10.10.12.45', action: 'CREATE', entityType: 'admin.account',
        entityLabel: 'hoangvane@example.com', entityId: lstdUuid('acc-hoangvane@example.com'), traceId: lstdHex('trace-nkqltk-0', 32), status: 'SUCCESS', errorCode: '',
        oldValue: null, newValue: { username: 'hoangvane@example.com', fullName: 'Hoàng Văn Em', unitName: 'Phòng Bồi thường nhà nước - Sở Tư pháp Tỉnh Bắc Ninh', status: 'ACTIVE' }
    });
    return list;
}

// ---------- Tìm kiếm ----------
function lstdSetErr(id, msg) {
    var e = lstdEl(id), box = lstdEl(id + 'Err');
    if (e) e.classList.toggle('is-invalid', !!msg);
    if (box) { box.textContent = msg || ''; box.style.display = msg ? 'block' : 'none'; }
}
function lstdSearch() {
    var f = {
        trace: lstdNoAcc(lstdEl('lstdTrace').value), user: lstdNoAcc(lstdEl('lstdUser').value), ip: lstdNoAcc(lstdEl('lstdIp').value), label: lstdNoAcc(lstdEl('lstdLabel').value),
        action: lstdEl('lstdAction').value, entity: lstdEl('lstdEntity').value, from: lstdEl('lstdFrom').value.trim(), to: lstdEl('lstdTo').value.trim()
    };
    var fk = lstdDateKey(f.from), tk = lstdDateKey(f.to);
    lstdSetErr('lstdFrom', f.from && !fk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '');
    lstdSetErr('lstdTo', f.to && !tk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (fk && tk && tk < fk ? 'Từ ngày không được lớn hơn Đến ngày' : ''));
    if (lstdEl('lstdFrom').classList.contains('is-invalid') || lstdEl('lstdTo').classList.contains('is-invalid')) return;
    var has = function (v, k) { return !k || lstdNoAcc(v).indexOf(k) >= 0; };
    lstdFiltered = lstdList.filter(function (m) {
        if (!has(m.traceId, f.trace) || !has(m.username, f.user) || !has(m.ipAddress, f.ip) || !has(m.entityLabel, f.label)) return false;
        if (f.action && m.action !== f.action) return false;
        if (f.entity && m.entityType !== f.entity) return false;
        var k = lstdKey(m.occurredAt).slice(0, 8);
        if (fk && k < fk) return false;
        if (tk && k > tk) return false;
        return true;
    }).sort(function (a, b) { return lstdKey(b.occurredAt).localeCompare(lstdKey(a.occurredAt)); });
    lstdPage = 1;
    lstdRender();
}
function lstdReset() {
    ['lstdTrace', 'lstdUser', 'lstdIp', 'lstdLabel', 'lstdFrom', 'lstdTo'].forEach(function (id) { var e = lstdEl(id); e.value = ''; if (e._flatpickr) e._flatpickr.clear(); });
    lstdEl('lstdAction').value = ''; lstdEl('lstdEntity').value = '';
    lstdSetErr('lstdFrom', ''); lstdSetErr('lstdTo', '');
    lstdSearch();
}
// Click Mã truy vết trên lưới: điền vào ô Mã truy vết và tìm kiếm
function lstdFilterTrace(id) {
    var m = lstdList.find(function (x) { return x.id === id; }); if (!m) return;
    lstdEl('lstdTrace').value = m.traceId;
    lstdSearch();
}
// Sao chép Mã đối tượng trên lưới: icon chuyển thành dấu tích trong 02 giây
function lstdCopyId(btn, id) {
    var m = lstdList.find(function (x) { return x.id === id; }); if (!m) return;
    var done = function () { btn.innerHTML = '<i class="fa-solid fa-check"></i>'; btn.title = 'Đã sao chép'; setTimeout(function () { btn.innerHTML = '<i class="fa-regular fa-copy"></i>'; btn.title = 'Sao chép'; }, 2000); };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(m.entityId).then(done, done); return; } } catch (e) { /* mockup */ }
    done();
}

// ---------- Lưới ----------
function lstdRender() {
    var total = lstdFiltered.length, pages = Math.max(1, Math.ceil(total / lstdSize));
    if (lstdPage > pages) lstdPage = pages;
    var start = (lstdPage - 1) * lstdSize, rows = lstdFiltered.slice(start, start + lstdSize);
    lstdEl('lstdBody').innerHTML = rows.length ? rows.map(function (m, i) {
        // Click dòng (trừ nút sao chép, Mã truy vết và cột Thao tác) cũng mở chi tiết; nút Xem không dùng lớp .view để admin-ui-standardizer không gỡ nút
        return '<tr data-id="' + m.id + '" onclick="lstdOpen(\'' + m.id + '\')">'
            + '<td style="text-align:center;">' + (start + i + 1) + '</td>'
            + '<td style="text-align:center; white-space:nowrap;">' + lstdE(m.occurredAt.slice(0, 16)) + '</td>'
            + '<td class="nk-break">' + lstdActor(m) + '</td>'
            + '<td>' + (m.ipAddress ? lstdE(m.ipAddress) : '—') + '</td>'
            + '<td style="text-align:center;">' + lstdE(lstdActionName(m.action)) + '</td>'
            + '<td>' + lstdEntity(m.entityType) + '</td>'
            + '<td class="nk-nowrap">' + (m.entityId ? '<span class="nk-mono">' + lstdE(m.entityId) + '</span><button type="button" class="nk-copy" title="Sao chép" aria-label="Sao chép" onclick="event.stopPropagation(); lstdCopyId(this, \'' + m.id + '\')"><i class="fa-regular fa-copy"></i></button>' : '—') + '</td>'
            + '<td><span class="nk-trace" title="' + lstdE(m.traceId) + '" onclick="event.stopPropagation(); lstdFilterTrace(\'' + m.id + '\')">' + lstdE(m.traceId) + '</span></td>'
            + '<td style="text-align:center;">' + lstdStatusBadge(m.status) + '</td>'
            + '<td class="col-act"><button type="button" class="icon-btn nk-view" title="Xem" aria-label="Xem" data-admin-icon-normalized="1" onclick="event.stopPropagation(); lstdOpen(\'' + m.id + '\')"><i class="fa-solid fa-eye"></i></button></td>'
            + '</tr>';
    }).join('') : '<tr><td colspan="10" class="nk-empty">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    lstdEl('lstdRange').textContent = total ? (start + 1) + '-' + Math.min(start + lstdSize, total) : '0-0';
    lstdEl('lstdTotal').textContent = total;
    var btn = function (label, p, dis, act, title) { return '<button type="button" class="page-item' + (act ? ' active' : '') + '"' + (dis ? ' disabled' : '') + ' title="' + title + '" onclick="lstdGo(' + p + ')">' + label + '</button>'; };
    var h = btn('<i class="fa-solid fa-angles-left"></i>', 1, lstdPage === 1 || !total, false, 'Trang đầu') + btn('<i class="fa-solid fa-angle-left"></i>', lstdPage - 1, lstdPage === 1 || !total, false, 'Trang trước');
    for (var p = 1; p <= pages; p++) h += btn(String(p), p, !total, p === lstdPage && !!total, 'Trang ' + p);
    h += btn('<i class="fa-solid fa-angle-right"></i>', lstdPage + 1, lstdPage === pages || !total, false, 'Trang sau') + btn('<i class="fa-solid fa-angles-right"></i>', pages, lstdPage === pages || !total, false, 'Trang cuối');
    lstdEl('lstdPages').innerHTML = h;
}
function lstdGo(p) { lstdPage = p; lstdRender(); }
function lstdChangeSize(v) { lstdSize = Number(v) || 20; lstdPage = 1; lstdRender(); }

// ---------- MH02 - Popup Chi tiết lịch sử thay đổi ----------
function lstdCell(label, html, span) { return '<th>' + lstdE(label) + '</th><td' + (span ? ' colspan="' + span + '"' : '') + '>' + (html === '' || html == null ? '—' : html) + '</td>'; }
function lstdVal(v) { return v == null || v === '' ? '—' : (typeof v === 'object' ? JSON.stringify(v) : String(v)); }
// Bảng Nội dung thay đổi: mỗi trường có trong Giá trị trước hoặc Giá trị sau là 01 dòng
function lstdChangeTable(oldV, newV) {
    if (!oldV && !newV) return '<div>—</div>';
    var keys = Object.keys(oldV || {}).concat(Object.keys(newV || {})).filter(function (k, i, a) { return a.indexOf(k) === i; });
    return '<table class="nk-change ga-skip"><thead><tr><th style="width:240px;">Trường dữ liệu</th><th>Giá trị trước</th><th>Giá trị sau</th></tr></thead><tbody>'
        + keys.map(function (k) {
            var lb = LSTD_FIELD[k];
            return '<tr><td><div>' + lstdE(lb || k) + '</div>' + (lb ? '<span class="nk-sub">' + lstdE(k) + '</span>' : '') + '</td><td>' + lstdE(lstdVal((oldV || {})[k])) + '</td><td>' + lstdE(lstdVal((newV || {})[k])) + '</td></tr>';
        }).join('') + '</tbody></table>';
}
function lstdOpen(id) {
    var m = lstdList.find(function (x) { return x.id === id; }); if (!m) return;
    lstdOpenId = id;
    var html = '<table class="nk-desc ga-skip"><tbody>'
        + '<tr>' + lstdCell('Thời điểm', lstdE(m.occurredAt.slice(0, 16))) + lstdCell('Người thực hiện', lstdActor(m)) + lstdCell('Địa chỉ IP', lstdE(m.ipAddress)) + '</tr>'
        + '<tr>' + lstdCell('Hành động', lstdE(lstdActionName(m.action))) + lstdCell('Đối tượng', lstdEntity(m.entityType)) + lstdCell('Tên đối tượng', lstdE(m.entityLabel)) + '</tr>'
        + '<tr>' + lstdCell('Mã đối tượng', '<span class="nk-mono">' + lstdE(m.entityId) + '</span>', 5) + '</tr>'
        + '<tr>' + lstdCell('Mã truy vết', '<span class="nk-mono">' + lstdE(m.traceId) + '</span>') + lstdCell('Trạng thái', lstdStatusBadge(m.status)) + lstdCell('Mã lỗi', lstdE(m.errorCode)) + '</tr>'
        + '</tbody></table>'
        + '<div class="nk-sec">Nội dung thay đổi</div>' + lstdChangeTable(m.oldValue, m.newValue);
    lstdEl('lstdDetail').innerHTML = html;
    lstdEl('lstdModal').style.display = 'flex';
}
function lstdClose() { lstdEl('lstdModal').style.display = 'none'; lstdOpenId = null; }
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lstdOpenId) lstdClose(); });

// ---------- Khởi tạo ----------
function lstdInit() {
    lstdEl('lstdAction').innerHTML = '<option value="">Tất cả</option>' + LSTD_ACTIONS.map(function (a) { return '<option value="' + a[0] + '">' + lstdE(a[1]) + '</option>'; }).join('');
    lstdEl('lstdEntity').innerHTML = '<option value="">Tất cả</option>' + LSTD_ENTITIES.map(function (a) { return '<option value="' + a[0] + '">' + lstdE(a[1] ? a[1] + ' (' + a[0] + ')' : a[0]) + '</option>'; }).join('');
    if (typeof flatpickr !== 'undefined') flatpickr('#lstdFrom, #lstdTo', { dateFormat: 'd/m/Y', allowInput: true, locale: (flatpickr.l10ns && flatpickr.l10ns.vn) || 'default' });
    lstdList = lstdSeed();
    var q = new URLSearchParams(location.search);
    if (q.get('maTruyVet')) lstdEl('lstdTrace').value = q.get('maTruyVet');
    ['lstdTrace', 'lstdUser', 'lstdIp', 'lstdLabel'].forEach(function (id) { lstdEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') lstdSearch(); }); });
    lstdSearch();
}
document.addEventListener('DOMContentLoaded', lstdInit);
