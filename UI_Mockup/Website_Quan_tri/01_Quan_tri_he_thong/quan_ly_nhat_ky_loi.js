/*
 * [nkl1] Quản lý nhật ký lỗi (prefix nkl) - menu Quản trị hệ thống > Nhật ký và sao lưu.
 * - Dựng theo màn hình /system/error-logs trên môi trường Dev (07/12/2026); SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_loi.md.
 * - Khác Dev: ô Từ khóa tìm kiếm (đường dẫn, người dùng, mã truy vết, thông điệp lỗi) tách thành 04 ô, mỗi ô một tiêu chí; kiểm tra khoảng ngày.
 * - Chỉ đọc: không thêm, sửa, xóa nhật ký. Dữ liệu mẫu tự tạo (tên đăng nhập @example.com, IP nội bộ), không chép dữ liệu thật của Dev.
 * - Tham số URL: ?maTruyVet=<mã> lọc sẵn theo mã truy vết; ?quyen=xem ẩn nút Kết xuất Excel (giả lập không có quyền).
 */
var nklList = [], nklFiltered = [], nklPage = 1, nklSize = 20, nklOpenId = null;
var NKL_SUBSYSTEMS = ['PORTAL', 'ADMIN', 'MOBILE', 'EXTERNAL', 'BATCH'];
// Trang Quản lý nhật ký hệ thống (lời gọi API) và Quản lý lịch sử thay đổi, lọc sẵn theo mã truy vết
var NKL_API_LOG_URL = 'quan_ly_nhat_ky_he_thong.html?maTruyVet=';
var NKL_AUDIT_URL = 'quan_ly_lich_su_thay_doi.html?maTruyVet=';
var NKL_PERM = (function () { var q = new URLSearchParams(location.search).get('quyen'); return { export: q !== 'xem' }; })();

function nklEl(id) { return document.getElementById(id); }
function nklE(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function nklNoAcc(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim(); }
function nklHex(seed, len) {
    var h = 2166136261 >>> 0, out = '';
    for (var r = 0; out.length < len; r++) {
        for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i) + r; h = Math.imul(h, 16777619) >>> 0; }
        var x = h ^ (h >>> 16); x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
        out += ('00000000' + (x >>> 0).toString(16)).slice(-8);
    }
    return out.slice(0, len);
}
function nklKey(dt) { var m = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):?(\d{2})?/.exec(dt || ''); return m ? m[3] + m[2] + m[1] + m[4] + m[5] + (m[6] || '00') : ''; }
function nklDateKey(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); if (!m) return '';
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1] ? m[3] + m[2] + m[1] : '';
}
function nklShort(cls) { return cls ? cls.slice(cls.lastIndexOf('.') + 1) : ''; }
function nklHttpColor(s) { return s == null ? 'default' : (s >= 500 ? 'red' : 'orange'); }

// ---------- Dữ liệu mẫu ----------
// Mẫu lỗi: [phân hệ, phương thức, đường dẫn, loại lỗi, nguyên nhân gốc, thông điệp lỗi, mã HTTP, dòng stack trace đầu]
var NKL_TPL = [
    ['ADMIN', 'GET', '/api/admin/user-guides', 'java.lang.NullPointerException', '', '', 500, 'vn.example.gdbd.admin.service.UserGuideService.search(UserGuideService.java:84)'],
    ['ADMIN', 'GET', '/api/admin/me/notifications/stream', 'org.springframework.web.context.request.async.AsyncRequestTimeoutException', '', '', 500, 'org.springframework.web.context.request.async.WebAsyncManager.setConcurrentResultAndDispatch(WebAsyncManager.java:404)'],
    ['PORTAL', 'POST', '/api/portal/registrations/submit', 'org.springframework.dao.DataIntegrityViolationException', 'org.postgresql.util.PSQLException', 'could not execute statement; constraint [uk_registration_request_code]', 500, 'vn.example.gdbd.portal.service.RegistrationService.submit(RegistrationService.java:212)'],
    ['EXTERNAL', 'POST', '/api/share/v1/compensation/result-files', 'feign.RetryableException', 'java.net.ConnectException', 'Connection refused executing POST http://10.10.20.15:8080/dvc/receive-result', 502, 'vn.example.gdbd.integration.dvc.DvcClient.sendResult(DvcClient.java:96)'],
    ['MOBILE', 'GET', '/api/mobile/registrations/search', 'java.lang.IllegalStateException', '', 'Không xác định được đơn vị của tài khoản', 500, 'vn.example.gdbd.mobile.service.MobileSearchService.resolveUnit(MobileSearchService.java:57)'],
    ['ADMIN', 'PUT', '/api/admin/accounts/{id}', 'org.hibernate.StaleObjectStateException', 'org.hibernate.StaleObjectStateException', 'Row was updated or deleted by another transaction (or unsaved-value mapping was incorrect)', 500, 'vn.example.gdbd.admin.service.AccountService.update(AccountService.java:331)'],
    ['PORTAL', 'GET', '/api/portal/files/{id}/download', 'java.io.UncheckedIOException', 'java.nio.file.NoSuchFileException', 'Không tìm thấy tệp trên kho lưu trữ', 500, 'vn.example.gdbd.common.storage.FileStorageService.open(FileStorageService.java:73)'],
    ['ADMIN', 'POST', '/api/admin/system/backups', 'org.springframework.jdbc.CannotGetJdbcConnectionException', 'java.sql.SQLTransientConnectionException', 'HikariPool-1 - Connection is not available, request timed out after 30000ms.', 503, 'com.zaxxer.hikari.pool.HikariPool.getConnection(HikariPool.java:181)'],
    ['BATCH', '', 'dvc-sync-retry', 'java.net.SocketTimeoutException', 'java.net.SocketTimeoutException', 'Read timed out', null, 'vn.example.gdbd.batch.DvcRetryJob.run(DvcRetryJob.java:48)'],
    ['ADMIN', 'POST', '/api/admin/compensation/claims/{id}/sign', 'vn.example.gdbd.common.exception.SignatureServiceException', 'java.net.SocketTimeoutException', 'Dịch vụ ký số không phản hồi trong 30 giây', 504, 'vn.example.gdbd.sign.RemoteSignClient.sign(RemoteSignClient.java:120)']
];
var NKL_USERS = ['nguyenvana@example.com', 'tranthib@example.com', 'anonymousUser', 'lehoangc@example.com', 'phamthid@example.com', 'vuminhe@example.com'];
var NKL_IPS = ['10.10.12.45', '192.168.10.21', '10.20.3.17', '192.168.1.105', '10.10.14.9'];
function nklStack(t, seq) {
    if (seq % 9 === 4) return '';   // minh họa lỗi không ghi được stack trace
    var head = t[3] + (t[5] ? ': ' + t[5] : '');
    var lines = [head, '\tat ' + t[7],
        '\tat vn.example.gdbd.' + (t[0] === 'BATCH' ? 'batch.JobRunner.execute(JobRunner.java:66)' : 'web.ApiController.handle(ApiController.java:41)'),
        '\tat org.springframework.aop.framework.ReflectiveMethodInvocation.proceed(ReflectiveMethodInvocation.java:184)',
        '\tat org.springframework.transaction.interceptor.TransactionInterceptor.invoke(TransactionInterceptor.java:119)',
        '\tat org.springframework.web.servlet.FrameworkServlet.service(FrameworkServlet.java:885)',
        '\tat jakarta.servlet.http.HttpServlet.service(HttpServlet.java:614)'];
    if (t[4] && t[4] !== t[3]) lines.push('Caused by: ' + t[4] + (t[5] ? ': ' + t[5] : ''), '\tat ' + t[4] + '.<init>(' + nklShort(t[4]) + '.java:52)', '\t... 24 more');
    return lines.join('\n');
}
function nklSeed() {
    var list = [], base = new Date(2026, 11, 7, 15, 10, 0);
    for (var i = 0; i < 47; i++) {
        var t = NKL_TPL[(i * 7 + (i % 3)) % NKL_TPL.length];
        var d = new Date(base.getTime() - (i * 173 + (i % 5) * 37) * 60000);
        var p = function (x) { return String(x).padStart(2, '0'); };
        var at = p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
        var user = t[0] === 'BATCH' ? '' : (t[0] === 'EXTERNAL' ? 'dvc-gateway' : NKL_USERS[(i * 5) % NKL_USERS.length]);
        list.push({
            id: 'NKL' + String(i + 1).padStart(3, '0'), occurredAt: at, subsystem: t[0], httpMethod: t[1], path: t[2].replace('{id}', '01a2' + nklHex('p' + i, 4) + '-' + nklHex('q' + i, 4)),
            exceptionType: t[3], rootCauseType: t[4], message: t[5], httpStatus: t[6], username: user,
            ipAddress: t[0] === 'BATCH' ? '' : NKL_IPS[i % NKL_IPS.length], traceId: nklHex('trace-nkl-' + i, 32), stackTrace: nklStack(t, i)
        });
    }
    return list;
}

// ---------- Tìm kiếm ----------
function nklSetErr(id, msg) {
    var e = nklEl(id), box = nklEl(id + 'Err');
    if (e) e.classList.toggle('is-invalid', !!msg);
    if (box) { box.textContent = msg || ''; box.style.display = msg ? 'block' : 'none'; }
}
function nklSearch() {
    var f = {
        trace: nklNoAcc(nklEl('nklTrace').value), path: nklNoAcc(nklEl('nklPath').value), user: nklNoAcc(nklEl('nklUser').value), msg: nklNoAcc(nklEl('nklMessage').value),
        sub: nklEl('nklSubsystem').value, type: nklNoAcc(nklEl('nklType').value), from: nklEl('nklFrom').value.trim(), to: nklEl('nklTo').value.trim()
    };
    var fk = nklDateKey(f.from), tk = nklDateKey(f.to);
    nklSetErr('nklFrom', f.from && !fk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '');
    nklSetErr('nklTo', f.to && !tk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (fk && tk && tk < fk ? 'Từ ngày không được lớn hơn Đến ngày' : ''));
    if (nklEl('nklFrom').classList.contains('is-invalid') || nklEl('nklTo').classList.contains('is-invalid')) return;
    var has = function (v, k) { return !k || nklNoAcc(v).indexOf(k) >= 0; };
    nklFiltered = nklList.filter(function (m) {
        if (!has(m.traceId, f.trace) || !has(m.path, f.path) || !has(m.username, f.user) || !has(m.message, f.msg) || !has(m.exceptionType, f.type)) return false;
        if (f.sub && m.subsystem !== f.sub) return false;
        var k = nklKey(m.occurredAt).slice(0, 8);
        if (fk && k < fk) return false;
        if (tk && k > tk) return false;
        return true;
    }).sort(function (a, b) { return nklKey(b.occurredAt).localeCompare(nklKey(a.occurredAt)); });
    nklPage = 1;
    nklRender();
}
function nklReset() {
    ['nklTrace', 'nklPath', 'nklUser', 'nklMessage', 'nklType', 'nklFrom', 'nklTo'].forEach(function (id) { var e = nklEl(id); e.value = ''; if (e._flatpickr) e._flatpickr.clear(); });
    nklEl('nklSubsystem').value = '';
    nklSetErr('nklFrom', ''); nklSetErr('nklTo', '');
    nklNotice('');
    nklSearch();
}
// Click Mã truy vết trên lưới: điền vào ô Mã truy vết và tìm kiếm
function nklFilterTrace(id) {
    var m = nklList.find(function (x) { return x.id === id; }); if (!m) return;
    nklEl('nklTrace').value = m.traceId;
    nklSearch();
}

// ---------- Lưới ----------
function nklRender() {
    var total = nklFiltered.length, pages = Math.max(1, Math.ceil(total / nklSize));
    if (nklPage > pages) nklPage = pages;
    var start = (nklPage - 1) * nklSize, rows = nklFiltered.slice(start, start + nklSize);
    nklEl('nklBody').innerHTML = rows.length ? rows.map(function (m, i) {
        // Click dòng (trừ Mã truy vết và cột Thao tác) cũng mở chi tiết; nút Xem không dùng lớp .view để admin-ui-standardizer không gỡ nút
        return '<tr data-id="' + m.id + '" onclick="nklOpen(\'' + m.id + '\')">'
            + '<td style="text-align:center;">' + (start + i + 1) + '</td>'
            + '<td style="text-align:center; white-space:nowrap;">' + nklE(m.occurredAt.slice(0, 16)) + '</td>'
            + '<td>' + nklE(m.subsystem) + '</td>'
            + '<td>' + (m.httpMethod ? nklE(m.httpMethod) : '—') + '</td>'
            + '<td class="nk-break">' + (m.path ? nklE(m.path) : '—') + '</td>'
            + '<td><div>' + nklE(nklShort(m.exceptionType)) + '</div><span class="nk-sub">' + nklE(m.exceptionType) + '</span></td>'
            + '<td><span class="nk-msg' + (m.message ? '' : ' nk-muted') + '" title="' + nklE(m.message) + '">' + (m.message ? nklE(m.message) : '—') + '</span></td>'
            + '<td style="text-align:center;">' + (m.httpStatus == null ? '—' : '<span class="nk-tag ' + nklHttpColor(m.httpStatus) + '">' + m.httpStatus + '</span>') + '</td>'
            + '<td class="nk-break">' + (m.username ? nklE(m.username) : '—') + '</td>'
            + '<td><span class="nk-trace" title="' + nklE(m.traceId) + '" onclick="event.stopPropagation(); nklFilterTrace(\'' + m.id + '\')">' + nklE(m.traceId) + '</span></td>'
            + '<td class="col-act"><button type="button" class="icon-btn nk-view" title="Xem" aria-label="Xem" data-admin-icon-normalized="1" onclick="event.stopPropagation(); nklOpen(\'' + m.id + '\')"><i class="fa-solid fa-eye"></i></button></td>'
            + '</tr>';
    }).join('') : '<tr><td colspan="11" class="nk-empty">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    nklEl('nklRange').textContent = total ? (start + 1) + '-' + Math.min(start + nklSize, total) : '0-0';
    nklEl('nklTotal').textContent = total;
    var btn = function (label, p, dis, act, title) { return '<button type="button" class="page-item' + (act ? ' active' : '') + '"' + (dis ? ' disabled' : '') + ' title="' + title + '" onclick="nklGo(' + p + ')">' + label + '</button>'; };
    var h = btn('<i class="fa-solid fa-angles-left"></i>', 1, nklPage === 1 || !total, false, 'Trang đầu') + btn('<i class="fa-solid fa-angle-left"></i>', nklPage - 1, nklPage === 1 || !total, false, 'Trang trước');
    for (var p = 1; p <= pages; p++) h += btn(String(p), p, !total, p === nklPage && !!total, 'Trang ' + p);
    h += btn('<i class="fa-solid fa-angle-right"></i>', nklPage + 1, nklPage === pages || !total, false, 'Trang sau') + btn('<i class="fa-solid fa-angles-right"></i>', pages, nklPage === pages || !total, false, 'Trang cuối');
    nklEl('nklPages').innerHTML = h;
}
function nklGo(p) { nklPage = p; nklRender(); }
function nklChangeSize(v) { nklSize = Number(v) || 20; nklPage = 1; nklRender(); }

// ---------- Thông báo đầu danh sách (không dùng toast) ----------
function nklNotice(msg, type) {
    var box = nklEl('nklNotice');
    if (!msg) { box.style.display = 'none'; box.innerHTML = ''; return; }
    box.className = 'nk-notice' + (type === 'warning' ? ' warning' : '');
    box.innerHTML = '<i class="fa-solid ' + (type === 'warning' ? 'fa-triangle-exclamation' : 'fa-circle-check') + '"></i><span>' + nklE(msg) + '</span><button type="button" title="Đóng" onclick="nklNotice(\'\')">&times;</button>';
    box.style.display = 'flex';
}

// ---------- MH02 - Popup Chi tiết lỗi ----------
function nklRow(cells) { return '<tr>' + cells + '</tr>'; }
function nklCell(label, html, wide) { return '<th>' + nklE(label) + '</th><td' + (wide ? ' colspan="5"' : '') + '>' + (html === '' || html == null ? '—' : html) + '</td>'; }
function nklOpen(id) {
    var m = nklList.find(function (x) { return x.id === id; }); if (!m) return;
    nklOpenId = id;
    var http = m.httpStatus == null ? '' : '<span class="nk-tag ' + nklHttpColor(m.httpStatus) + '">' + m.httpStatus + '</span>';
    var info = '<table class="nk-desc ga-skip"><tbody>'
        + nklRow(nklCell('Thời điểm', nklE(m.occurredAt.slice(0, 16))) + nklCell('Phân hệ', nklE(m.subsystem)) + nklCell('Mã HTTP', http))
        + nklRow(nklCell('Phương thức', nklE(m.httpMethod)) + nklCell('Người dùng', nklE(m.username)) + nklCell('Địa chỉ IP', nklE(m.ipAddress)))
        + nklRow(nklCell('Đường dẫn', nklE(m.path), true))
        + nklRow(nklCell('Mã truy vết', '<span class="nk-mono" id="nklTraceVal">' + nklE(m.traceId) + '</span><button type="button" class="nk-copy" title="Sao chép" aria-label="Sao chép" onclick="nklCopy()"><i class="fa-regular fa-copy"></i></button><span class="nk-copied" id="nklCopied"><i class="fa-solid fa-check"></i> Đã sao chép</span>', true))
        + nklRow(nklCell('Loại lỗi', nklE(m.exceptionType), true))
        + nklRow(nklCell('Nguyên nhân gốc', nklE(m.rootCauseType), true))
        + nklRow(nklCell('Thông điệp lỗi', m.message ? '<pre class="nk-raw" style="max-height:160px;">' + nklE(m.message) + '</pre>' : '', true))
        + '</tbody></table>'
        + '<div class="nk-links"><a href="' + NKL_API_LOG_URL + encodeURIComponent(m.traceId) + '">Xem lời gọi API cùng mã truy vết</a><a href="' + NKL_AUDIT_URL + encodeURIComponent(m.traceId) + '">Xem lịch sử thay đổi cùng mã truy vết</a></div>'
        + '<div class="nk-info"><i class="fa-solid fa-circle-info"></i><span>Thông điệp và stack trace đã được che mật khẩu, token và giá trị khóa từ lúc ghi.</span></div>';
    nklEl('nklTabInfo').innerHTML = info;
    nklEl('nklTabStack').innerHTML = m.stackTrace
        ? '<pre class="nk-raw" id="nklStackPre" style="max-height:560px;">' + nklE(m.stackTrace) + '</pre>'
        : '<div class="nk-nostack"><i class="fa-regular fa-folder-open"></i>Lỗi này không ghi được stack trace</div>';
    nklTab('info');
    nklEl('nklModal').style.display = 'flex';
}
function nklTab(t) {
    nklEl('nklTabInfo').style.display = t === 'info' ? '' : 'none';
    nklEl('nklTabStack').style.display = t === 'stack' ? '' : 'none';
    nklEl('nklTabInfoBtn').classList.toggle('active', t === 'info');
    nklEl('nklTabStackBtn').classList.toggle('active', t === 'stack');
}
function nklClose() { nklEl('nklModal').style.display = 'none'; nklOpenId = null; }
function nklCopy() {
    var v = (nklEl('nklTraceVal') || {}).textContent || '';
    var done = function () { var c = nklEl('nklCopied'); if (c) { c.style.display = 'inline'; setTimeout(function () { c.style.display = 'none'; }, 2000); } };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(v).then(done, done); return; } } catch (e) { /* mockup */ }
    done();
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nklOpenId) nklClose(); });

// ---------- Kết xuất Excel (Quy chuẩn Kết xuất Excel dùng chung) ----------
var NKL_EXPORT_HEADERS = ['STT', 'Thời điểm', 'Phân hệ', 'Phương thức', 'Đường dẫn', 'Loại lỗi', 'Thông điệp lỗi', 'Mã HTTP', 'Người dùng', 'Mã truy vết'];
function nklExportExcel() {
    if (!NKL_PERM.export) return;
    if (!nklFiltered.length) { nklNotice('Không có dữ liệu để xuất Excel.', 'warning'); return; }
    var now = new Date(), p = function (x) { return String(x).padStart(2, '0'); };
    var stamp = p(now.getDate()) + '/' + p(now.getMonth() + 1) + '/' + now.getFullYear() + ' ' + p(now.getHours()) + ':' + p(now.getMinutes());
    var font = "font-family:'Times New Roman';", n = NKL_EXPORT_HEADERS.length;
    var cell = function (v) { return '<td style="' + font + 'font-size:12pt;mso-number-format:\'\\@\';">' + nklE(v) + '</td>'; };
    var html = '<meta charset="UTF-8"><table border="1">'
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:15pt;font-weight:bold;text-align:center;border:none;">NHẬT KÝ LỖI</td></tr>'
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:11pt;font-style:italic;text-align:center;border:none;">Thời điểm xuất: ' + stamp + '</td></tr>'
        + '<tr>' + NKL_EXPORT_HEADERS.map(function (h) { return '<th style="' + font + 'font-size:12pt;background:#e5e7eb;">' + h + '</th>'; }).join('') + '</tr>'
        + nklFiltered.map(function (m, i) { return '<tr>' + [i + 1, m.occurredAt.slice(0, 16), m.subsystem, m.httpMethod || '—', m.path || '—', m.exceptionType, m.message || '—', m.httpStatus == null ? '—' : m.httpStatus, m.username || '—', m.traceId].map(cell).join('') + '</tr>'; }).join('')
        + '</table>';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel;charset=utf-8' }));
    // Mockup sinh bảng HTML nên dùng đuôi .xls; hệ thống thật xuất .xlsx theo quy chuẩn
    a.download = now.getFullYear() + p(now.getMonth() + 1) + p(now.getDate()) + '_Nhat_ky_loi.xls';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    nklNotice('Kết xuất tệp thành công.', 'success');
}

// ---------- Khởi tạo ----------
function nklInit() {
    if (typeof flatpickr !== 'undefined') flatpickr('#nklFrom, #nklTo', { dateFormat: 'd/m/Y', allowInput: true, locale: (flatpickr.l10ns && flatpickr.l10ns.vn) || 'default' });
    if (!NKL_PERM.export) nklEl('nklExportBtn').style.display = 'none';
    nklList = nklSeed();
    var q = new URLSearchParams(location.search);
    if (q.get('maTruyVet')) nklEl('nklTrace').value = q.get('maTruyVet');
    ['nklTrace', 'nklPath', 'nklUser', 'nklMessage', 'nklType'].forEach(function (id) { nklEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') nklSearch(); }); });
    nklSearch();
}
document.addEventListener('DOMContentLoaded', nklInit);
