/*
 * [nkqltk1] Quản lý nhật ký quản lý tài khoản (prefix nkqltk) - menu Quản trị hệ thống > Nhật ký và sao lưu.
 * - Dựng theo màn hình /system/account-logs trên môi trường Dev (07/12/2026); SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_quan_ly_tai_khoan.md.
 * - Khác Dev: cột và ô lọc «Thao tác» (loại thao tác) đổi tên «Loại thao tác» để không trùng cột «Thao tác» (nút); kiểm tra khoảng ngày.
 * - Chỉ đọc: không thêm, sửa, xóa nhật ký. Dữ liệu mẫu tự tạo (tên giả, email @example.com, IP nội bộ).
 * - Tham số URL: ?quyen=xem ẩn nút Kết xuất Excel (giả lập không có quyền).
 */
var nkqltkList = [], nkqltkFiltered = [], nkqltkPage = 1, nkqltkSize = 20, nkqltkOpenId = null;
// 10 loại thao tác theo Dev; màu nhãn theo Dev
var NKQLTK_OPS = [
    ['CREATE', 'Tạo tài khoản', 'green'], ['UPDATE', 'Cập nhật', 'blue'], ['DELETE', 'Xóa tài khoản', 'red'], ['LOCK', 'Khóa tài khoản', 'orange'],
    ['UNLOCK', 'Mở khóa tài khoản', 'cyan'], ['CLOSE', 'Đóng tài khoản', 'red'], ['RESET_PASSWORD', 'Đặt lại mật khẩu', 'purple'],
    ['REQUIRE_PASSWORD_CHANGE', 'Yêu cầu đổi mật khẩu', 'purple'], ['ADD_TO_GROUP', 'Thêm vào nhóm người dùng', 'geekblue'], ['REMOVE_FROM_GROUP', 'Gỡ khỏi nhóm người dùng', 'geekblue']
];
var NKQLTK_KIND = { STAFF: 'Cán bộ', CUSTOMER: 'Khách hàng' };
var NKQLTK_STATUS = { SUCCESS: ['Thành công', 'badge-success'], FAILED: ['Thất bại', 'badge-danger'] };
var NKQLTK_FIELD = { username: 'Tên đăng nhập', fullName: 'Họ và tên', email: 'Email', phone: 'Số điện thoại', unitName: 'Đơn vị', positionName: 'Chức vụ', status: 'Trạng thái', groupName: 'Nhóm người dùng', customerType: 'Loại khách hàng', orgName: 'Tên tổ chức' };
var NKQLTK_AUDIT_URL = 'quan_ly_lich_su_thay_doi.html?maTruyVet=';
var NKQLTK_PERM = (function () { var q = new URLSearchParams(location.search).get('quyen'); return { export: q !== 'xem' }; })();

function nkqltkEl(id) { return document.getElementById(id); }
function nkqltkE(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function nkqltkNoAcc(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim(); }
function nkqltkHex(seed, len) {
    var h = 2166136261 >>> 0, out = '';
    for (var r = 0; out.length < len; r++) {
        for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i) + r; h = Math.imul(h, 16777619) >>> 0; }
        var x = h ^ (h >>> 16); x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
        out += ('00000000' + (x >>> 0).toString(16)).slice(-8);
    }
    return out.slice(0, len);
}
function nkqltkUuid(seed) { var x = nkqltkHex(seed, 32); return '01a2' + x.slice(0, 4) + '-' + x.slice(4, 8) + '-7' + x.slice(9, 12) + '-8' + x.slice(13, 16) + '-' + x.slice(16, 28); }
function nkqltkKey(dt) { var m = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):?(\d{2})?/.exec(dt || ''); return m ? m[3] + m[2] + m[1] + m[4] + m[5] + (m[6] || '00') : ''; }
function nkqltkDateKey(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); if (!m) return '';
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1] ? m[3] + m[2] + m[1] : '';
}
function nkqltkOp(code) { return NKQLTK_OPS.find(function (o) { return o[0] === code; }) || [code, code, 'geekblue']; }
function nkqltkOpTag(code) { var o = nkqltkOp(code); return '<span class="nk-tag ' + o[2] + '">' + nkqltkE(o[1]) + '</span>'; }
function nkqltkStatusBadge(s) { var x = NKQLTK_STATUS[s] || [s, 'badge-draft']; return '<span class="badge ' + x[1] + '">' + nkqltkE(x[0]) + '</span>'; }
// Người thực hiện: dòng trên là Họ và tên, dòng dưới chữ nhỏ là Tên đăng nhập; không có người thực hiện thì «Hệ thống»
function nkqltkActor(m) {
    if (!m.actorUsername && !m.actorName) return '<span class="nk-muted">Hệ thống</span>';
    if (!m.actorName || m.actorName === m.actorUsername) return nkqltkE(m.actorUsername);
    return '<div>' + nkqltkE(m.actorName) + '</div><span class="nk-sub">' + nkqltkE(m.actorUsername) + '</span>';
}

// ---------- Dữ liệu mẫu ----------
var NKQLTK_STAFF = [
    { u: 'hoangvane@example.com', n: 'Hoàng Văn Em', unit: 'Phòng Bồi thường nhà nước - Sở Tư pháp Tỉnh Bắc Ninh', pos: 'Chuyên viên', phone: '0912 345 671' },
    { u: 'dangthih@example.com', n: 'Đặng Thị Hà', unit: 'Phòng Hành chính tư pháp - Sở Tư pháp TP. Hà Nội', pos: 'Phó Trưởng phòng', phone: '0987 112 233' },
    { u: 'buiquangk@example.com', n: 'Bùi Quang Khải', unit: 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', pos: 'Chuyên viên chính', phone: '0903 456 789' },
    { u: 'ngothim@example.com', n: 'Ngô Thị Mai', unit: 'Văn phòng Sở Tư pháp Tỉnh Quảng Ninh', pos: 'Văn thư', phone: '0868 222 444' },
    { u: 'doanvann@example.com', n: 'Đoàn Văn Nam', unit: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh', pos: 'Trưởng phòng', phone: '0977 765 432' }
];
var NKQLTK_CUST = [
    { u: 'anphat.trading@example.com', n: 'Công ty TNHH Thương mại An Phát', type: 'Tổ chức' },
    { u: 'tranvanq@example.com', n: 'Trần Văn Quang', type: 'Cá nhân' },
    { u: 'vidu.bank.hn@example.com', n: 'Ngân hàng TMCP Ví Dụ - Chi nhánh Hà Nội', type: 'Tổ chức' }
];
var NKQLTK_ACTORS = [
    { n: 'Nguyễn Thị Lan', u: 'lannt@example.com' }, { n: '', u: 'admin' }, { n: 'Phạm Minh Tuấn', u: 'tuanpm@example.com' }, { n: 'Lê Thu Trang', u: 'tranglt@example.com' }
];
var NKQLTK_IPS = ['10.10.12.45', '192.168.10.21', '10.20.3.17', '192.168.1.105'];
// Trình tự thao tác mẫu (đủ 10 loại), mỗi phần tử: [mã thao tác, chỉ số tài khoản (S = cán bộ, C = khách hàng), kết quả, mã lỗi]
var NKQLTK_SEQ = [
    ['CREATE', 'S0'], ['UPDATE', 'S1'], ['UPDATE', 'S1'], ['CREATE', 'S1'], ['CREATE', 'C0'], ['DELETE', 'S3'], ['LOCK', 'S2'], ['UNLOCK', 'S2'], ['RESET_PASSWORD', 'S4'],
    ['REQUIRE_PASSWORD_CHANGE', 'S0'], ['ADD_TO_GROUP', 'S1'], ['REMOVE_FROM_GROUP', 'S3'], ['CLOSE', 'C1'], ['UPDATE', 'C2'], ['CREATE', 'S2', 'FAILED', 'DUPLICATE_USERNAME'],
    ['LOCK', 'C1'], ['UPDATE', 'S4'], ['ADD_TO_GROUP', 'S0'], ['RESET_PASSWORD', 'C0'], ['UNLOCK', 'C1'], ['UPDATE', 'S0', 'FAILED', 'KEYCLOAK_UNAVAILABLE'], ['CREATE', 'C2'],
    ['LOCK', 'S4'], ['UPDATE', 'S3'], ['DELETE', 'C2', 'FAILED', 'ACCOUNT_NOT_FOUND'], ['ADD_TO_GROUP', 'S2'], ['RESET_PASSWORD', 'S1'], ['UPDATE', 'S2'], ['CREATE', 'S3'],
    ['REQUIRE_PASSWORD_CHANGE', 'S4'], ['UNLOCK', 'S4'], ['CLOSE', 'S1'], ['UPDATE', 'C0'], ['REMOVE_FROM_GROUP', 'S0'], ['CREATE', 'C1'], ['UPDATE', 'S1'], ['LOCK', 'C0'],
    ['RESET_PASSWORD', 'S2'], ['ADD_TO_GROUP', 'S4'], ['UPDATE', 'S0'], ['CREATE', 'S4'], ['UNLOCK', 'C0'], ['UPDATE', 'S3'], ['DELETE', 'S0'], ['CREATE', 'C0']
];
function nkqltkChanges(op, kind, a, i) {
    var st = kind === 'STAFF';
    var full = st ? { username: a.u, fullName: a.n, unitName: a.unit, positionName: a.pos, status: 'ACTIVE' } : { username: a.u, fullName: a.n, customerType: a.type, status: 'ACTIVE' };
    switch (op) {
        case 'CREATE': return [null, full];
        case 'DELETE': return [Object.assign({}, full, { status: 'CLOSED' }), null];
        case 'LOCK': return [{ status: 'ACTIVE' }, { status: 'LOCKED' }];
        case 'UNLOCK': return [{ status: 'LOCKED' }, { status: 'ACTIVE' }];
        case 'CLOSE': return [{ status: 'ACTIVE' }, { status: 'CLOSED' }];
        case 'ADD_TO_GROUP': return [{ groupName: null }, { groupName: i % 2 ? 'Nhóm Lãnh đạo Sở Tư pháp' : 'Nhóm Chuyên viên Bồi thường' }];
        case 'REMOVE_FROM_GROUP': return [{ groupName: 'Nhóm Chuyên viên Bồi thường' }, { groupName: null }];
        case 'UPDATE':
            if (!st) return [{ email: a.u, phone: '0241 234 5678' }, { email: a.u, phone: '0241 876 5432' }];
            return i % 2 ? [{ phone: a.phone, positionName: 'Chuyên viên' }, { phone: a.phone.replace(/\d$/, '9'), positionName: a.pos }] : [{ fullName: a.n.normalize('NFD').replace(/[̀-ͯ]/g, '') }, { fullName: a.n }];
        default: return [null, null];   // Đặt lại mật khẩu, Yêu cầu đổi mật khẩu: không ghi nội dung
    }
}
function nkqltkSeed() {
    var base = new Date(2026, 11, 7, 14, 49, 12), p = function (x) { return String(x).padStart(2, '0'); };
    return NKQLTK_SEQ.map(function (s, i) {
        var kind = s[1][0] === 'S' ? 'STAFF' : 'CUSTOMER', a = (kind === 'STAFF' ? NKQLTK_STAFF : NKQLTK_CUST)[+s[1].slice(1)];
        var d = new Date(base.getTime() - (i * 211 + (i % 4) * 53) * 60000);
        // Khách hàng tự đăng ký: không có người thực hiện (Hệ thống)
        var actor = kind === 'CUSTOMER' && s[0] === 'CREATE' ? { n: '', u: '' } : NKQLTK_ACTORS[(i * 3) % NKQLTK_ACTORS.length];
        var ch = s[2] === 'FAILED' ? [null, null] : nkqltkChanges(s[0], kind, a, i);
        return {
            id: 'NKQLTK' + String(i + 1).padStart(3, '0'),
            occurredAt: p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()),
            operation: s[0], accountKind: kind, targetLabel: a.u, targetName: a.n, actorName: actor.n, actorUsername: actor.u,
            ipAddress: actor.u ? NKQLTK_IPS[i % NKQLTK_IPS.length] : '', entityId: nkqltkUuid('acc-' + a.u), traceId: nkqltkHex('trace-nkqltk-' + i, 32),
            status: s[2] || 'SUCCESS', errorCode: s[3] || '', oldValue: ch[0], newValue: ch[1]
        };
    });
}

// ---------- Tìm kiếm ----------
function nkqltkSetErr(id, msg) {
    var e = nkqltkEl(id), box = nkqltkEl(id + 'Err');
    if (e) e.classList.toggle('is-invalid', !!msg);
    if (box) { box.textContent = msg || ''; box.style.display = msg ? 'block' : 'none'; }
}
function nkqltkSearch() {
    var f = {
        target: nkqltkNoAcc(nkqltkEl('nkqltkTarget').value), actor: nkqltkNoAcc(nkqltkEl('nkqltkActor').value), op: nkqltkEl('nkqltkOperation').value,
        kind: nkqltkEl('nkqltkKind').value, from: nkqltkEl('nkqltkFrom').value.trim(), to: nkqltkEl('nkqltkTo').value.trim()
    };
    var fk = nkqltkDateKey(f.from), tk = nkqltkDateKey(f.to);
    nkqltkSetErr('nkqltkFrom', f.from && !fk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '');
    nkqltkSetErr('nkqltkTo', f.to && !tk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (fk && tk && tk < fk ? 'Từ ngày không được lớn hơn Đến ngày' : ''));
    if (nkqltkEl('nkqltkFrom').classList.contains('is-invalid') || nkqltkEl('nkqltkTo').classList.contains('is-invalid')) return;
    nkqltkFiltered = nkqltkList.filter(function (m) {
        if (f.target && [m.targetLabel, m.targetName].every(function (v) { return nkqltkNoAcc(v).indexOf(f.target) < 0; })) return false;
        if (f.actor && nkqltkNoAcc(m.actorUsername).indexOf(f.actor) < 0) return false;
        if (f.op && m.operation !== f.op) return false;
        if (f.kind && m.accountKind !== f.kind) return false;
        var k = nkqltkKey(m.occurredAt).slice(0, 8);
        if (fk && k < fk) return false;
        if (tk && k > tk) return false;
        return true;
    }).sort(function (a, b) { return nkqltkKey(b.occurredAt).localeCompare(nkqltkKey(a.occurredAt)); });
    nkqltkPage = 1;
    nkqltkRender();
}
function nkqltkReset() {
    ['nkqltkTarget', 'nkqltkActor', 'nkqltkFrom', 'nkqltkTo'].forEach(function (id) { var e = nkqltkEl(id); e.value = ''; if (e._flatpickr) e._flatpickr.clear(); });
    nkqltkEl('nkqltkOperation').value = ''; nkqltkEl('nkqltkKind').value = '';
    nkqltkSetErr('nkqltkFrom', ''); nkqltkSetErr('nkqltkTo', '');
    nkqltkNotice('');
    nkqltkSearch();
}

// ---------- Lưới ----------
function nkqltkRender() {
    var total = nkqltkFiltered.length, pages = Math.max(1, Math.ceil(total / nkqltkSize));
    if (nkqltkPage > pages) nkqltkPage = pages;
    var start = (nkqltkPage - 1) * nkqltkSize, rows = nkqltkFiltered.slice(start, start + nkqltkSize);
    nkqltkEl('nkqltkBody').innerHTML = rows.length ? rows.map(function (m, i) {
        // Click dòng (trừ cột Thao tác) cũng mở chi tiết; nút Xem không dùng lớp .view để admin-ui-standardizer không gỡ nút
        return '<tr data-id="' + m.id + '" onclick="nkqltkOpen(\'' + m.id + '\')">'
            + '<td style="text-align:center;">' + (start + i + 1) + '</td>'
            + '<td style="text-align:center; white-space:nowrap;">' + nkqltkE(m.occurredAt.slice(0, 16)) + '</td>'
            + '<td style="text-align:center;">' + nkqltkOpTag(m.operation) + '</td>'
            + '<td>' + nkqltkE(NKQLTK_KIND[m.accountKind] || '—') + '</td>'
            + '<td class="nk-break">' + (m.targetLabel ? nkqltkE(m.targetLabel) : '—') + '</td>'
            + '<td class="nk-break">' + nkqltkActor(m) + '</td>'
            + '<td>' + (m.ipAddress ? nkqltkE(m.ipAddress) : '—') + '</td>'
            + '<td><span class="nk-trace-plain" title="' + nkqltkE(m.traceId) + '">' + nkqltkE(m.traceId) + '</span></td>'
            + '<td style="text-align:center;">' + nkqltkStatusBadge(m.status) + '</td>'
            + '<td class="col-act"><button type="button" class="icon-btn nk-view" title="Xem" aria-label="Xem" data-admin-icon-normalized="1" onclick="event.stopPropagation(); nkqltkOpen(\'' + m.id + '\')"><i class="fa-solid fa-eye"></i></button></td>'
            + '</tr>';
    }).join('') : '<tr><td colspan="10" class="nk-empty">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    nkqltkEl('nkqltkRange').textContent = total ? (start + 1) + '-' + Math.min(start + nkqltkSize, total) : '0-0';
    nkqltkEl('nkqltkTotal').textContent = total;
    var btn = function (label, p, dis, act, title) { return '<button type="button" class="page-item' + (act ? ' active' : '') + '"' + (dis ? ' disabled' : '') + ' title="' + title + '" onclick="nkqltkGo(' + p + ')">' + label + '</button>'; };
    var h = btn('<i class="fa-solid fa-angles-left"></i>', 1, nkqltkPage === 1 || !total, false, 'Trang đầu') + btn('<i class="fa-solid fa-angle-left"></i>', nkqltkPage - 1, nkqltkPage === 1 || !total, false, 'Trang trước');
    for (var p = 1; p <= pages; p++) h += btn(String(p), p, !total, p === nkqltkPage && !!total, 'Trang ' + p);
    h += btn('<i class="fa-solid fa-angle-right"></i>', nkqltkPage + 1, nkqltkPage === pages || !total, false, 'Trang sau') + btn('<i class="fa-solid fa-angles-right"></i>', pages, nkqltkPage === pages || !total, false, 'Trang cuối');
    nkqltkEl('nkqltkPages').innerHTML = h;
}
function nkqltkGo(p) { nkqltkPage = p; nkqltkRender(); }
function nkqltkChangeSize(v) { nkqltkSize = Number(v) || 20; nkqltkPage = 1; nkqltkRender(); }

// ---------- Thông báo đầu danh sách (không dùng toast) ----------
function nkqltkNotice(msg, type) {
    var box = nkqltkEl('nkqltkNotice');
    if (!msg) { box.style.display = 'none'; box.innerHTML = ''; return; }
    box.className = 'nk-notice' + (type === 'warning' ? ' warning' : '');
    box.innerHTML = '<i class="fa-solid ' + (type === 'warning' ? 'fa-triangle-exclamation' : 'fa-circle-check') + '"></i><span>' + nkqltkE(msg) + '</span><button type="button" title="Đóng" onclick="nkqltkNotice(\'\')">&times;</button>';
    box.style.display = 'flex';
}

// ---------- MH02 - Popup Chi tiết thao tác quản lý tài khoản ----------
function nkqltkCell(label, html, span) { return '<th>' + nkqltkE(label) + '</th><td' + (span ? ' colspan="' + span + '"' : '') + '>' + (html === '' || html == null ? '—' : html) + '</td>'; }
function nkqltkVal(v) { return v == null || v === '' ? '—' : (typeof v === 'object' ? JSON.stringify(v) : String(v)); }
// Bảng Nội dung thay đổi: mỗi trường có trong Giá trị trước hoặc Giá trị sau là 01 dòng
function nkqltkChangeTable(oldV, newV) {
    if (!oldV && !newV) return '<div>—</div>';
    var keys = Object.keys(oldV || {}).concat(Object.keys(newV || {})).filter(function (k, i, a) { return a.indexOf(k) === i; });
    return '<table class="nk-change ga-skip"><thead><tr><th style="width:240px;">Trường dữ liệu</th><th>Giá trị trước</th><th>Giá trị sau</th></tr></thead><tbody>'
        + keys.map(function (k) {
            var lb = NKQLTK_FIELD[k];
            return '<tr><td><div>' + nkqltkE(lb || k) + '</div>' + (lb ? '<span class="nk-sub">' + nkqltkE(k) + '</span>' : '') + '</td><td>' + nkqltkE(nkqltkVal((oldV || {})[k])) + '</td><td>' + nkqltkE(nkqltkVal((newV || {})[k])) + '</td></tr>';
        }).join('') + '</tbody></table>';
}
function nkqltkOpen(id) {
    var m = nkqltkList.find(function (x) { return x.id === id; }); if (!m) return;
    nkqltkOpenId = id;
    var html = '<table class="nk-desc ga-skip"><tbody>'
        + '<tr>' + nkqltkCell('Thời điểm', nkqltkE(m.occurredAt.slice(0, 16))) + nkqltkCell('Loại thao tác', nkqltkE(nkqltkOp(m.operation)[1])) + nkqltkCell('Loại tài khoản', nkqltkE(NKQLTK_KIND[m.accountKind])) + '</tr>'
        + '<tr>' + nkqltkCell('Tài khoản tác động', nkqltkE(m.targetLabel)) + nkqltkCell('Người thực hiện', nkqltkActor(m)) + nkqltkCell('Địa chỉ IP', nkqltkE(m.ipAddress)) + '</tr>'
        + '<tr>' + nkqltkCell('Mã đối tượng', '<span class="nk-mono">' + nkqltkE(m.entityId) + '</span>', 5) + '</tr>'
        + '<tr>' + nkqltkCell('Mã truy vết', '<span class="nk-mono" id="nkqltkTraceVal">' + nkqltkE(m.traceId) + '</span><button type="button" class="nk-copy" title="Sao chép" aria-label="Sao chép" onclick="nkqltkCopy()"><i class="fa-regular fa-copy"></i></button><span class="nk-copied" id="nkqltkCopied"><i class="fa-solid fa-check"></i> Đã sao chép</span>'
            + '<a class="nk-link" href="' + NKQLTK_AUDIT_URL + encodeURIComponent(m.traceId) + '">Xem lịch sử thay đổi cùng mã truy vết</a>', 5) + '</tr>'
        + '<tr>' + nkqltkCell('Kết quả', nkqltkStatusBadge(m.status)) + nkqltkCell('Mã lỗi', nkqltkE(m.errorCode), 3) + '</tr>'
        + '</tbody></table>'
        + '<div class="nk-sec">Nội dung thay đổi</div>' + nkqltkChangeTable(m.oldValue, m.newValue);
    nkqltkEl('nkqltkDetail').innerHTML = html;
    nkqltkEl('nkqltkModal').style.display = 'flex';
}
function nkqltkClose() { nkqltkEl('nkqltkModal').style.display = 'none'; nkqltkOpenId = null; }
function nkqltkCopy() {
    var v = (nkqltkEl('nkqltkTraceVal') || {}).textContent || '';
    var done = function () { var c = nkqltkEl('nkqltkCopied'); if (c) { c.style.display = 'inline'; setTimeout(function () { c.style.display = 'none'; }, 2000); } };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(v).then(done, done); return; } } catch (e) { /* mockup */ }
    done();
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nkqltkOpenId) nkqltkClose(); });

// ---------- Kết xuất Excel (Quy chuẩn Kết xuất Excel dùng chung) ----------
var NKQLTK_EXPORT_HEADERS = ['STT', 'Thời điểm', 'Loại thao tác', 'Loại tài khoản', 'Tài khoản tác động', 'Người thực hiện', 'Địa chỉ IP', 'Mã truy vết', 'Kết quả'];
function nkqltkExportExcel() {
    if (!NKQLTK_PERM.export) return;
    if (!nkqltkFiltered.length) { nkqltkNotice('Không có dữ liệu để xuất Excel.', 'warning'); return; }
    var now = new Date(), p = function (x) { return String(x).padStart(2, '0'); };
    var stamp = p(now.getDate()) + '/' + p(now.getMonth() + 1) + '/' + now.getFullYear() + ' ' + p(now.getHours()) + ':' + p(now.getMinutes());
    var font = "font-family:'Times New Roman';", n = NKQLTK_EXPORT_HEADERS.length;
    var cell = function (v) { return '<td style="' + font + 'font-size:12pt;mso-number-format:\'\\@\';">' + nkqltkE(v) + '</td>'; };
    var html = '<meta charset="UTF-8"><table border="1">'
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:15pt;font-weight:bold;text-align:center;border:none;">NHẬT KÝ QUẢN LÝ TÀI KHOẢN</td></tr>'
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:11pt;font-style:italic;text-align:center;border:none;">Thời điểm xuất: ' + stamp + '</td></tr>'
        + '<tr>' + NKQLTK_EXPORT_HEADERS.map(function (h) { return '<th style="' + font + 'font-size:12pt;background:#e5e7eb;">' + h + '</th>'; }).join('') + '</tr>'
        + nkqltkFiltered.map(function (m, i) {
            var actor = m.actorUsername ? (m.actorName && m.actorName !== m.actorUsername ? m.actorName + ' (' + m.actorUsername + ')' : m.actorUsername) : 'Hệ thống';
            return '<tr>' + [i + 1, m.occurredAt.slice(0, 16), nkqltkOp(m.operation)[1], NKQLTK_KIND[m.accountKind], m.targetLabel, actor, m.ipAddress || '—', m.traceId, NKQLTK_STATUS[m.status][0]].map(cell).join('') + '</tr>';
        }).join('')
        + '</table>';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel;charset=utf-8' }));
    // Mockup sinh bảng HTML nên dùng đuôi .xls; hệ thống thật xuất .xlsx theo quy chuẩn
    a.download = now.getFullYear() + p(now.getMonth() + 1) + p(now.getDate()) + '_Nhat_ky_quan_ly_tai_khoan.xls';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    nkqltkNotice('Kết xuất tệp thành công.', 'success');
}

// ---------- Khởi tạo ----------
function nkqltkInit() {
    nkqltkEl('nkqltkOperation').innerHTML = '<option value="">Tất cả</option>' + NKQLTK_OPS.map(function (o) { return '<option value="' + o[0] + '">' + nkqltkE(o[1]) + '</option>'; }).join('');
    if (typeof flatpickr !== 'undefined') flatpickr('#nkqltkFrom, #nkqltkTo', { dateFormat: 'd/m/Y', allowInput: true, locale: (flatpickr.l10ns && flatpickr.l10ns.vn) || 'default' });
    if (!NKQLTK_PERM.export) nkqltkEl('nkqltkExportBtn').style.display = 'none';
    nkqltkList = nkqltkSeed();
    ['nkqltkTarget', 'nkqltkActor'].forEach(function (id) { nkqltkEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') nkqltkSearch(); }); });
    nkqltkSearch();
}
document.addEventListener('DOMContentLoaded', nkqltkInit);
