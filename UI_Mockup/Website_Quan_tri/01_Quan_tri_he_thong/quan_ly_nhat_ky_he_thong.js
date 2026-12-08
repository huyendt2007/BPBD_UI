/*
 * [nkht1] Quản lý nhật ký hệ thống (prefix nkht)
 * - Menu: Quản trị hệ thống > Nhật ký và sao lưu > Quản lý nhật ký hệ thống.
 * - SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_he_thong.md
 * - Danh sách lời gọi API đến hệ thống, chỉ đọc: lọc (mỗi ô một tiêu chí), xem chi tiết lời gọi (Thông tin lời gọi,
 *   Lịch sử thay đổi, Gọi ra ngoài), xem chi tiết một dòng lịch sử thay đổi, một lời gọi ra ngoài.
 * - Bố cục theo màn Dev /system/api-logs (đọc ngày 07/12/2026). Dữ liệu mẫu tự sinh: tên đăng nhập giả, email @example.com,
 *   IP dải 10.x / 192.168.x, không dùng dữ liệu thật của Dev.
 */
var NKHT_LSTD_URL = 'quan_ly_lich_su_thay_doi.html?maTruyVet=';
var NKHT_SLOW = 300, NKHT_VERY_SLOW = 1000;
var nkhtList = [], nkhtFiltered = [], nkhtPage = 1, nkhtSize = 20, nkhtOpen = null, nkhtSubPage = { audit: 1, ext: 1 };

function nkhtEl(id) { return document.getElementById(id); }
function nkhtE(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function nkhtNoAcc(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim(); }
function nkhtP2(x) { return String(x).padStart(2, '0'); }
function nkhtFmt(ms) { var d = new Date(ms); return nkhtP2(d.getDate()) + '/' + nkhtP2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + nkhtP2(d.getHours()) + ':' + nkhtP2(d.getMinutes()); }
function nkhtIso(ms) { return new Date(ms).toISOString(); }
function nkhtGmt(ms) { return new Date(ms).toUTCString(); }
function nkhtDateKey(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim()); if (!m) return '';
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? m[3] + m[2] + m[1] : '';
}
function nkhtDayKey(ms) { var d = new Date(ms); return d.getFullYear() + nkhtP2(d.getMonth() + 1) + nkhtP2(d.getDate()); }

// ---------- Sinh dữ liệu mẫu (cố định theo hạt giống) ----------
function nkhtRng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var nkhtR = nkhtRng(20261207);
function nkhtPick(a) { return a[Math.floor(nkhtR() * a.length)]; }
function nkhtHex(n) { var s = ''; for (var i = 0; i < n; i++) s += Math.floor(nkhtR() * 16).toString(16); return s; }
function nkhtUuid() { return nkhtHex(8) + '-' + nkhtHex(4) + '-7' + nkhtHex(3) + '-' + nkhtPick(['8', '9', 'a', 'b']) + nkhtHex(3) + '-' + nkhtHex(12); }

// [Tên API / chức năng, Phương thức, Đường dẫn, Phân hệ, tùy chọn]
var NKHT_API = [
    ['Đếm thông báo chưa đọc', 'GET', '/api/admin/me/notifications/unread-count', 'ADMIN', { w: 9, res: { count: 3 } }],
    ['Đếm số trên menu', 'GET', '/api/admin/me/menu-counts', 'ADMIN', { w: 8, res: { claimIntake: 12, approvalSign: 4 } }],
    ['Xem thông tin cá nhân', 'GET', '/api/admin/me/profile', 'ADMIN', { w: 4, res: { username: '{caller}', unitCode: 'STP_HN' } }],
    ['Tra cứu hồ sơ yêu cầu bồi thường', 'POST', '/api/admin/claim-intakes/search', 'ADMIN', { w: 6, body: { keyword: '', status: null, page: 0, size: 20 }, res: { total: 48, items: '[...]' } }],
    ['Xem chi tiết tài khoản cán bộ', 'GET', '/api/admin/system/staff-accounts/{id}', 'ADMIN', { w: 4, res: { id: '{id}', status: 'ACTIVE' } }],
    ['Xem trước cây quyền', 'POST', '/api/admin/system/staff-accounts/permissions/preview', 'ADMIN', { w: 3, body: { roleIds: ['{id}'] }, res: { permissionCount: 42 } }],
    ['Cập nhật tài khoản cán bộ', 'PUT', '/api/admin/system/staff-accounts/{id}', 'ADMIN', { w: 3, body: { position: 'Phó Trưởng phòng', phone: '0901000222', password: '***' }, audit: ['Cập nhật', 'admin.staff_account', 'Tài khoản cán bộ'] }],
    ['Phân quyền cho vai trò', 'PUT', '/api/admin/system/roles/{id}/permissions', 'ADMIN', { w: 3, body: { permissionCodes: ['API_CLAIM_INTAKE_VIEW', 'API_CLAIM_INTAKE_CREATE'] }, audit: ['Cập nhật', 'admin.role', 'Vai trò'] }],
    ['Thêm mới danh mục', 'POST', '/api/admin/system/catalog-items', 'ADMIN', { w: 2, body: { typeCode: 'DM_LOAI_GIAY_TO', code: 'LGT_09', name: 'Thẻ căn cước' }, audit: ['Thêm mới', 'admin.catalog_item', 'Danh mục'] }],
    ['Xóa danh mục', 'DELETE', '/api/admin/system/catalog-items/{id}', 'ADMIN', { w: 1, audit: ['Xóa', 'admin.catalog_item', 'Danh mục'] }],
    ['Tải lên tệp đính kèm', 'POST', '/api/admin/files', 'ADMIN', { w: 3, query: 'purpose=CLAIM_DOC', ext: 'MINIO', audit: ['Thêm mới', 'admin.file', 'Tệp đính kèm'], res: { fileId: '{id}' } }],
    ['Xem danh sách tài liệu hướng dẫn sử dụng', 'GET', '/api/admin/user-guides', 'ADMIN', { w: 2, res: { items: '[...]' } }],
    ['Tra cứu nhật ký hệ thống', 'POST', '/api/admin/system/api-logs/search', 'ADMIN', { w: 2, body: { keyword: null, httpMethod: null, fromDate: null, toDate: null, page: 0, size: 20 }, res: { total: 5715873 } }],
    ['Gửi lại bản tin đồng bộ Dịch vụ công', 'POST', '/api/admin/system/dvc-sync-logs/{id}/resend', 'ADMIN', { w: 1, ext: 'DVC', audit: ['Cập nhật', 'admin.dvc_sync_log', 'Bản tin đồng bộ Dịch vụ công'] }],
    ['Tra cứu hồ sơ đăng ký', 'POST', '/api/portal/registrations/search', 'PORTAL', { w: 4, body: { keyword: 'HS-2026', page: 0, size: 10 }, res: { total: 6 } }],
    ['Nộp hồ sơ đăng ký trực tuyến', 'POST', '/api/portal/registrations', 'PORTAL', { w: 2, body: { formCode: 'DK_LAN_DAU', attachments: 2 }, ext: 'MINIO', audit: ['Thêm mới', 'portal.registration', 'Hồ sơ đăng ký'] }],
    ['Xem danh sách thông báo', 'GET', '/api/mobile/notifications', 'MOBILE', { w: 3, query: 'page=0&size=20', res: { items: '[...]' } }],
    ['Cập nhật thiết bị nhận thông báo', 'PATCH', '/api/mobile/devices/{id}', 'MOBILE', { w: 1, body: { appVersion: '2.4.1' }, audit: ['Cập nhật', 'mobile.device', 'Thiết bị di động'] }],
    ['Tiếp nhận hồ sơ từ Dịch vụ công', 'POST', '/api/external/dvc/dossiers', 'EXTERNAL', { w: 2, body: { dvcDossierCode: 'H48.12.2026.000{n}', procedureCode: '1.001234' }, audit: ['Thêm mới', 'admin.claim_intake', 'Hồ sơ yêu cầu bồi thường'] }],
    ['Đồng bộ nhật ký đăng nhập', 'POST', '/api/batch/login-events/sync', 'BATCH', { w: 2, ext: 'KEYCLOAK', res: { synced: 14 } }],
    ['Gửi kết quả xử lý về Dịch vụ công', 'POST', '/api/batch/dvc-sync/send', 'BATCH', { w: 1, ext: 'DVC', res: { sent: 2 } }]
];
var NKHT_CALLER = {
    ADMIN: [['admin', '10.10.20.15'], ['nguyenvana@example.com', '10.10.20.31'], ['tranthib@example.com', '192.168.1.24'], ['levanc@example.com', '192.168.10.7'], ['phamthid@example.com', '10.10.21.8']],
    PORTAL: [['congdan.hoang@example.com', '192.168.50.12'], ['cty.anphat@example.com', '192.168.50.40']],
    MOBILE: [['nguyenvana@example.com', '10.20.5.11'], ['congdan.hoang@example.com', '10.20.5.64']],
    EXTERNAL: [['dvc-gateway', '10.30.1.20']],
    BATCH: [['scheduler', '10.10.0.5']]
};
var NKHT_UA = {
    ADMIN: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0'],
    PORTAL: ['Mozilla/5.0 (Macintosh; Intel Mac OS X 15_2) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Safari/605.1.15', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36'],
    MOBILE: ['okhttp/4.12.0'], EXTERNAL: ['Apache-HttpClient/5.3 (Java/21)'], BATCH: ['Java-http-client/21']
};
// [Mã trả về, messageCode, thông báo]
var NKHT_FAIL = [[400, 'VALIDATION_ERROR', 'Dữ liệu không hợp lệ.'], [401, 'UNAUTHORIZED', 'Phiên đăng nhập đã hết hạn.'], [403, 'ACCESS_DENIED', 'Không có quyền thực hiện chức năng.'], [404, 'NOT_FOUND', 'Không tìm thấy dữ liệu.'], [409, 'DUPLICATE_CODE', 'Mã đã tồn tại.'], [500, 'INTERNAL_ERROR', null]];
var NKHT_AUDIT_DATA = {
    'admin.staff_account': { name: function () { return nkhtPick(['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Văn Cường']) + ' (' + nkhtPick(['nguyenvana', 'tranthib', 'levanc']) + '@example.com)'; }, fields: [['position', 'Chuyên viên', 'Phó Trưởng phòng'], ['phone', '0901000111', '0901000222']] },
    'admin.role': { name: function () { return nkhtPick(['Cán bộ tiếp nhận (R_000045)', 'Lãnh đạo phòng (R_000052)', 'Quản trị đơn vị (R_000007)']); }, fields: [['addedPermissions', '—', 'API_CLAIM_INTAKE_VIEW, API_CLAIM_INTAKE_CREATE, API_CLAIM_INTAKE_ASSIGN']] },
    'admin.catalog_item': { name: function () { return 'Thẻ căn cước (LGT_09)'; }, fields: [['code', '—', 'LGT_09'], ['name', '—', 'Thẻ căn cước'], ['status', '—', 'ACTIVE']] },
    'admin.file': { name: function () { return 'Don_yeu_cau_boi_thuong.pdf'; }, fields: [['fileName', '—', 'Don_yeu_cau_boi_thuong.pdf'], ['size', '—', '248315']] },
    'admin.dvc_sync_log': { name: function () { return 'KQ-BT-2026-051-THONG_BAO_THU_LY-001'; }, fields: [['result', 'FAILED', 'SUCCESS'], ['attemptCount', '6', '7']] },
    'portal.registration': { name: function () { return 'Hồ sơ HS-2026-000' + (700 + Math.floor(nkhtR() * 200)); }, fields: [['status', '—', 'CHO_TIEP_NHAN']] },
    'mobile.device': { name: function () { return 'Thiết bị Android (' + nkhtHex(6) + ')'; }, fields: [['appVersion', '2.3.0', '2.4.1']] },
    'admin.claim_intake': { name: function () { return 'BT-2026-0' + (60 + Math.floor(nkhtR() * 40)); }, fields: [['dvcDossierCode', '—', 'H48.12.2026.000' + (170 + Math.floor(nkhtR() * 60))], ['status', '—', 'CHO_TIEP_NHAN']] }
};
var NKHT_OBJ_NAME = { 'admin.staff_account': 'Tài khoản cán bộ', 'admin.role': 'Vai trò', 'admin.catalog_item': 'Danh mục', 'admin.file': 'Tệp đính kèm', 'admin.dvc_sync_log': 'Bản tin đồng bộ Dịch vụ công', 'portal.registration': 'Hồ sơ đăng ký', 'mobile.device': 'Thiết bị di động', 'admin.claim_intake': 'Hồ sơ yêu cầu bồi thường' };

function nkhtWeighted() {
    var tot = NKHT_API.reduce(function (s, a) { return s + a[4].w; }, 0), x = nkhtR() * tot;
    for (var i = 0; i < NKHT_API.length; i++) { x -= NKHT_API[i][4].w; if (x < 0) return NKHT_API[i]; }
    return NKHT_API[0];
}
function nkhtFill(v, ctx) {
    if (typeof v === 'string') return v.replace('{id}', ctx.id).replace('{caller}', ctx.caller).replace('{n}', String(100 + Math.floor(nkhtR() * 900)));
    if (Array.isArray(v)) return v.map(function (x) { return nkhtFill(x, ctx); });
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[k] = nkhtFill(v[k], ctx); }); return o; }
    return v;
}
function nkhtExternal(sys, row, ok) {
    var at = row.at + Math.floor(row.ms * 0.3);
    if (sys === 'MINIO') {
        return { at: at, system: 'MINIO', op: 'put', obj: 'bpbd/btnn/tiep-nhan/2026/12/' + nkhtUuid() + '.pdf', ok: ok, ms: Math.max(6, Math.floor(row.ms * 0.55)), http: '', url: '', method: '', caller: row.caller, trace: row.trace, error: ok ? '' : 'Connection refused: 10.10.40.8:9000', reqH: '', reqB: '', resH: '', resB: '' };
    }
    if (sys === 'KEYCLOAK') {
        var a = new Date(row.at - 11 * 60000), b = new Date(row.at);
        var win = nkhtP2(a.getDate()) + '/' + nkhtP2(a.getMonth() + 1) + ' ' + nkhtP2(a.getHours()) + ':' + nkhtP2(a.getMinutes()) + ' - ' + nkhtP2(b.getHours()) + ':' + nkhtP2(b.getMinutes());
        return { at: at, system: 'KEYCLOAK', op: 'getEvents', obj: win, ok: ok, ms: Math.max(10, Math.floor(row.ms * 0.6)), http: ok ? 200 : 503, url: 'https://10.10.30.5:8443/admin/realms/bpbd/events', method: 'GET', caller: row.caller, trace: row.trace, error: ok ? '' : 'HTTP 503 Service Unavailable',
            reqH: 'accept: application/json\nauthorization: ***', reqB: '', resH: 'Content-Type: application/json\nDate: ' + nkhtGmt(at), resB: ok ? JSON.stringify([{ type: 'LOGIN', clientId: 'bpbd-admin', time: at - 60000 }], null, 2) : '' };
    }
    var tx = 'KQ-BT-2026-0' + (50 + Math.floor(nkhtR() * 30)) + '-THONG_BAO_THU_LY-001';
    return { at: at, system: 'DVC', op: 'sendResult', obj: tx, ok: ok, ms: Math.max(20, Math.floor(row.ms * (0.25 + nkhtR() * 0.4))), http: ok ? 200 : 503, url: 'https://dvcqg.example.vn/api/v1/ket-qua-xu-ly', method: 'POST', caller: row.caller, trace: row.trace, error: ok ? '' : 'HTTP 503 SERVICE_UNAVAILABLE: Hệ thống Dịch vụ công tạm thời không phản hồi.',
        reqH: 'content-type: application/json\nauthorization: ***', reqB: JSON.stringify({ transaction_id: tx, dvc_dossier_code: 'H48.12.2026.000151' }, null, 2), resH: 'Content-Type: application/json', resB: ok ? JSON.stringify({ code: 'SUCCESS', message: null, data: { transaction_id: tx, duplicate: false } }, null, 2) : JSON.stringify({ code: 'SERVICE_UNAVAILABLE', message: 'Hệ thống Dịch vụ công tạm thời không phản hồi.' }, null, 2) };
}
function nkhtSeed() {
    var out = [], t = new Date(2026, 11, 7, 15, 10, 12).getTime();
    for (var i = 0; i < 148; i++) {
        if (i === 104) t = new Date(2026, 11, 6, 17, 42, 5).getTime();
        if (i === 128) t = new Date(2026, 11, 5, 11, 20, 40).getTime();
        t -= Math.floor(15000 + nkhtR() * 170000);
        var api = nkhtWeighted(), opt = api[4], mod = api[3], cal = nkhtPick(NKHT_CALLER[mod]);
        var id = nkhtUuid(), row = { id: 'NKHT' + String(i + 1).padStart(4, '0'), at: t, name: api[0], method: api[1], path: api[2].replace('{id}', id), query: opt.query || '', module: mod, caller: cal[0], ip: cal[1], ua: nkhtPick(NKHT_UA[mod]), trace: nkhtHex(32) };
        // Mã trả về và thời gian xử lý
        var f = nkhtR(), fail = null;
        if (f < 0.13) fail = nkhtPick(mod === 'BATCH' || mod === 'EXTERNAL' ? [NKHT_FAIL[0], NKHT_FAIL[5]] : NKHT_FAIL);
        if (fail && fail[0] === 409 && !opt.audit) fail = NKHT_FAIL[0];
        row.status = fail ? fail[0] : (api[1] === 'POST' && opt.audit ? 201 : (api[1] === 'DELETE' ? 204 : 200));
        if (row.status === 401 || row.status === 403) row.caller = '';
        var base = api[1] === 'GET' ? 6 + nkhtR() * 40 : 25 + nkhtR() * 180, s = nkhtR();
        if (s > 0.86) base = 300 + nkhtR() * 650; if (s > 0.95) base = 1000 + nkhtR() * 9000;
        if (mod === 'BATCH' && nkhtR() > 0.6) base = 1200 + nkhtR() * 30000;
        row.ms = Math.round(base);
        row.size = row.status === 204 ? 0 : (nkhtR() > 0.55 ? Math.floor(180 + nkhtR() * 6000) : null);
        row.errorCode = fail ? fail[1] : '';
        var ctx = { id: id, caller: row.caller || 'anonymous' };
        // Request / Response
        var hasBody = opt.body && api[1] !== 'GET' && api[1] !== 'DELETE';
        row.reqH = ['Host: 10.10.20.5:5981', 'X-Forwarded-For: ' + row.ip, 'X-Forwarded-Proto: https', 'X-Real-IP: ' + row.ip, 'accept-encoding: gzip, deflate, br', 'accept-language: vi-VN,vi;q=0.9,en-US;q=0.6', 'accept: application/json', 'authorization: ***'].concat(hasBody ? ['content-type: application/json'] : []).concat(['user-agent: ' + row.ua]).join('\n');
        row.reqB = hasBody ? JSON.stringify(nkhtFill(opt.body, ctx), null, 2) : (api[2] === '/api/admin/files' ? '' : '');
        row.resH = row.status === 204 ? 'Date: ' + nkhtGmt(t + row.ms) + '\nX-Request-Id: ' + row.trace : ['Cache-Control: no-cache, no-store, max-age=0, must-revalidate', 'Content-Type: application/json', 'Date: ' + nkhtGmt(t + row.ms), 'Expires: 0', 'Pragma: no-cache', 'X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'X-Request-Id: ' + row.trace, 'X-XSS-Protection: 0'].join('\n');
        row.resB = row.status === 204 ? '' : JSON.stringify(fail
            ? { success: false, messageCode: fail[1], messageArgs: [], data: null, errors: fail[0] === 400 ? [{ field: 'name', message: 'Không được để trống' }] : null, timestamp: nkhtIso(t + row.ms) }
            : { success: true, messageCode: null, messageArgs: null, data: opt.res ? nkhtFill(opt.res, ctx) : { id: id }, errors: null, timestamp: nkhtIso(t + row.ms) }, null, 2);
        // Lịch sử thay đổi (bản ghi bị thêm, sửa, xóa trong lời gọi)
        row.audits = [];
        if (opt.audit && (!fail || fail[0] === 409 || fail[0] === 400)) {
            var ad = NKHT_AUDIT_DATA[opt.audit[1]], n = opt.audit[1] === 'admin.role' && nkhtR() > 0.5 ? 2 : 1;
            for (var k = 0; k < n; k++) {
                row.audits.push({ at: t, action: opt.audit[0], objCode: opt.audit[1], objName: NKHT_OBJ_NAME[opt.audit[1]], name: ad.name(), objId: k === 0 ? id : nkhtUuid(), ok: !fail, error: fail ? fail[1] : '', fields: fail ? [] : ad.fields, caller: row.caller, ip: row.ip, trace: row.trace });
            }
        }
        // Gọi ra ngoài
        row.exts = [];
        if (opt.ext && (!fail || fail[0] === 500)) {
            var ok = !(fail && fail[0] === 500);
            row.exts.push(nkhtExternal(opt.ext, row, ok));
            if (opt.ext === 'DVC' && mod === 'BATCH') row.exts.push(nkhtExternal('DVC', row, nkhtR() > 0.3));
        }
        out.push(row);
    }
    return out;
}

// ---------- Danh sách ----------
function nkhtTag(code) {
    var cls = code >= 500 ? 'err' : (code >= 400 ? 'warn' : 'ok');
    return '<span class="nkht-tag ' + cls + '">' + code + '</span>';
}
function nkhtMs(ms) {
    var cls = ms >= NKHT_VERY_SLOW ? 'nkht-ms-very' : (ms >= NKHT_SLOW ? 'nkht-ms-slow' : '');
    return '<span class="' + cls + '">' + ms + ' ms</span>';
}
function nkhtFullPath(m) { return m.path + (m.query ? '?' + m.query : ''); }
function nkhtSetErr(id, msg) {
    var e = nkhtEl(id), box = nkhtEl(id + 'Err');
    if (e) e.classList.toggle('is-invalid', !!msg);
    if (box) { box.textContent = msg || ''; box.style.display = msg ? 'block' : 'none'; }
}
function nkhtValidate() {
    var from = nkhtEl('nkhtFrom').value.trim(), to = nkhtEl('nkhtTo').value.trim(), slow = nkhtEl('nkhtSlow').value.trim();
    var fk = nkhtDateKey(from), tk = nkhtDateKey(to);
    nkhtSetErr('nkhtFrom', from && !fk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '');
    nkhtSetErr('nkhtTo', to && !tk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (fk && tk && tk < fk ? 'Từ ngày không được lớn hơn Đến ngày' : ''));
    nkhtSetErr('nkhtSlow', slow && !/^\d{1,9}$/.test(slow) ? 'Chỉ nhập số nguyên từ 0 trở lên' : '');
    return !['nkhtFrom', 'nkhtTo', 'nkhtSlow'].some(function (id) { return nkhtEl(id).classList.contains('is-invalid'); });
}
function nkhtSearch() {
    if (!nkhtValidate()) return;
    var f = {
        trace: nkhtEl('nkhtTrace').value.trim().toLowerCase(), path: nkhtEl('nkhtPath').value.trim().toLowerCase(), caller: nkhtNoAcc(nkhtEl('nkhtCaller').value),
        method: nkhtEl('nkhtMethod').value, module: nkhtEl('nkhtModule').value, result: nkhtEl('nkhtResult').value, slow: nkhtEl('nkhtSlow').value.trim(),
        from: nkhtDateKey(nkhtEl('nkhtFrom').value), to: nkhtDateKey(nkhtEl('nkhtTo').value)
    };
    nkhtFiltered = nkhtList.filter(function (m) {
        if (f.trace && m.trace.toLowerCase().indexOf(f.trace) < 0) return false;
        if (f.path && nkhtFullPath(m).toLowerCase().indexOf(f.path) < 0) return false;
        if (f.caller && nkhtNoAcc(m.caller).indexOf(f.caller) < 0) return false;
        if (f.method && m.method !== f.method) return false;
        if (f.module && m.module !== f.module) return false;
        if (f.result === 'FAILED' && m.status < 400) return false;
        if (f.slow !== '' && !(m.ms > Number(f.slow))) return false;
        var k = nkhtDayKey(m.at);
        if (f.from && k < f.from) return false;
        if (f.to && k > f.to) return false;
        return true;
    }).sort(function (a, b) { return b.at - a.at; });
    nkhtPage = 1;
    nkhtRender();
}
function nkhtReset() {
    ['nkhtTrace', 'nkhtPath', 'nkhtCaller', 'nkhtSlow', 'nkhtFrom', 'nkhtTo'].forEach(function (id) { var e = nkhtEl(id); e.value = ''; if (e._flatpickr) e._flatpickr.clear(); });
    ['nkhtMethod', 'nkhtModule', 'nkhtResult'].forEach(function (id) { nkhtEl(id).value = ''; });
    ['nkhtFrom', 'nkhtTo', 'nkhtSlow'].forEach(function (id) { nkhtSetErr(id, ''); });
    nkhtSearch();
}
function nkhtRender() {
    var total = nkhtFiltered.length, pages = Math.max(1, Math.ceil(total / nkhtSize));
    if (nkhtPage > pages) nkhtPage = pages;
    var start = (nkhtPage - 1) * nkhtSize, rows = nkhtFiltered.slice(start, start + nkhtSize);
    nkhtEl('nkhtBody').innerHTML = rows.length ? rows.map(function (m, i) {
        return '<tr data-id="' + m.id + '">'
            + '<td style="text-align:center;">' + (start + i + 1) + '</td>'
            + '<td style="text-align:center; white-space:nowrap;">' + nkhtFmt(m.at) + '</td>'
            + '<td>' + m.method + '</td>'
            + '<td><div class="nkht-path-name">' + nkhtE(m.name) + '</div><div class="nkht-path">' + nkhtE(nkhtFullPath(m)) + '</div></td>'
            + '<td style="word-break:break-all;">' + (m.caller ? nkhtE(m.caller) : '—') + '</td>'
            + '<td style="text-align:center;">' + nkhtTag(m.status) + '</td>'
            + '<td style="text-align:right; white-space:nowrap;">' + nkhtMs(m.ms) + '</td>'
            + '<td>' + nkhtE(m.ip) + '</td>'
            + '<td><a class="nkht-trace" title="' + m.trace + '" onclick="nkhtByTrace(\'' + m.trace + '\')">' + m.trace + '</a></td>'
            + '<td class="col-act"><button type="button" class="nkht-ib" title="Xem" aria-label="Xem" data-admin-icon-normalized="1" onclick="nkhtOpenDetail(\'' + m.id + '\')"><i class="fa-solid fa-eye"></i></button></td>'
            + '</tr>';
    }).join('') : '<tr class="nkht-empty-row"><td colspan="10">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    nkhtEl('nkhtRange').textContent = total ? (start + 1) + ' - ' + Math.min(start + nkhtSize, total) : '0 - 0';
    nkhtEl('nkhtTotal').textContent = total.toLocaleString('vi-VN');
    nkhtEl('nkhtPages').innerHTML = nkhtPager(nkhtPage, pages, 'nkhtGo');
}
function nkhtPager(cur, pages, fn) {
    var h = '<button type="button" class="page-item' + (cur <= 1 ? ' disabled' : '') + '" title="Trang trước" ' + (cur <= 1 ? 'disabled' : 'onclick="' + fn + '(' + (cur - 1) + ')"') + '><i class="fa-solid fa-chevron-left"></i></button>';
    var gap = false;
    for (var p = 1; p <= pages; p++) {
        if (pages > 7 && p > 2 && p < pages - 1 && Math.abs(p - cur) > 1) { if (!gap) h += '<span>…</span>'; gap = true; continue; }
        gap = false;
        h += '<button type="button" class="page-item' + (p === cur ? ' active' : '') + '" onclick="' + fn + '(' + p + ')">' + p + '</button>';
    }
    h += '<button type="button" class="page-item' + (cur >= pages ? ' disabled' : '') + '" title="Trang sau" ' + (cur >= pages ? 'disabled' : 'onclick="' + fn + '(' + (cur + 1) + ')"') + '><i class="fa-solid fa-chevron-right"></i></button>';
    return h;
}
function nkhtGo(p) { nkhtPage = p; nkhtRender(); }
function nkhtChangeSize(v) { nkhtSize = Number(v) || 20; nkhtPage = 1; nkhtRender(); }
// Click Mã truy vết: điền vào ô Mã truy vết, giữ các tiêu chí khác, tìm kiếm lại
function nkhtByTrace(trace) { nkhtEl('nkhtTrace').value = trace; nkhtSearch(); }

// ---------- MH02 - Popup Chi tiết lời gọi API ----------
function nkhtKv(pairs) {
    // pairs: [[nhãn, giá trị HTML, 'full'?], ...]; mỗi hàng 3 cặp hoặc 1 cặp chiếm cả hàng
    var h = '';
    pairs.forEach(function (p, i) {
        var last = i === pairs.length - 1 || (pairs.length - i <= 3 && !p[2] && pairs.slice(i).every(function (x) { return !x[2]; })) ? ' last' : '';
        h += '<div class="k' + last + '">' + nkhtE(p[0]) + '</div><div class="v' + (p[2] ? ' full' : '') + last + '">' + (p[1] === '' || p[1] == null ? '—' : p[1]) + '</div>';
    });
    return '<div class="nkht-kv">' + h + '</div>';
}
function nkhtEmpty(text) { return '<div class="nkht-empty"><i class="fa-regular fa-folder-open"></i>' + nkhtE(text) + '</div>'; }
function nkhtCodeTabs(prefix, data, active) {
    var tabs = [['reqH', 'Request Header'], ['reqB', 'Request Body'], ['resH', 'Response Header'], ['resB', 'Response Body']];
    var bar = '<div class="nkht-tabs nkht-subtabs" role="tablist">' + tabs.map(function (t) {
        return '<button type="button" class="nkht-tab' + (t[0] === active ? ' active' : '') + '" data-sub="' + t[0] + '" onclick="nkhtSubTab(\'' + prefix + '\', \'' + t[0] + '\')">' + t[1] + '</button>';
    }).join('') + '</div>';
    var panes = tabs.map(function (t) {
        var v = data[t[0]];
        return '<div data-pane="' + t[0] + '"' + (t[0] === active ? '' : ' style="display:none;"') + '>' + (v ? '<pre class="nkht-code">' + nkhtE(v) + '</pre>' : nkhtEmpty('Lượt gọi này không có dữ liệu ở phần trên')) + '</div>';
    }).join('');
    return '<div id="' + prefix + 'Code">' + bar + panes + '</div>';
}
function nkhtSubTab(prefix, key) {
    var box = nkhtEl(prefix + 'Code'); if (!box) return;
    box.querySelectorAll('.nkht-subtabs .nkht-tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-sub') === key); });
    box.querySelectorAll('[data-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-pane') === key ? '' : 'none'; });
}
function nkhtOpenDetail(id) {
    var m = nkhtList.find(function (x) { return x.id === id; }); if (!m) return;
    nkhtOpen = m; nkhtSubPage = { audit: 1, ext: 1 };
    nkhtEl('nkhtTabInfo').innerHTML = nkhtKv([
        ['Thời điểm', nkhtFmt(m.at)], ['Mã trả về', nkhtTag(m.status)], ['Người gọi', nkhtE(m.caller)],
        ['Phân hệ', m.module], ['Địa chỉ IP', nkhtE(m.ip)], ['Phương thức', m.method],
        ['Thời gian', m.ms + ' ms'], ['Kích thước phản hồi', m.size == null ? '' : Number(m.size).toLocaleString('vi-VN') + ' byte'], ['Mã lỗi', nkhtE(m.errorCode)],
        ['Tên API / chức năng', nkhtE(m.name), 'full'], ['Đường dẫn', nkhtE(m.path), 'full'], ['Mã truy vết', m.trace, 'full'],
        ['Tham số', nkhtE(m.query), 'full'], ['Trình duyệt', nkhtE(m.ua), 'full']
    ]) + nkhtCodeTabs('nkhtInfo', m, 'reqB');
    nkhtRenderAudit(); nkhtRenderExt();
    nkhtEl('nkhtTabAuditBtn').innerHTML = 'Lịch sử thay đổi' + (m.audits.length ? '<span class="nkht-count">' + m.audits.length + '</span>' : '');
    nkhtEl('nkhtTabExtBtn').innerHTML = 'Gọi ra ngoài' + (m.exts.length ? '<span class="nkht-count">' + m.exts.length + '</span>' : '');
    nkhtTab('info');
    nkhtEl('nkhtModal').style.display = 'flex';
}
function nkhtSubGrid(kind, head, rows, rowHtml, emptyText, linkText) {
    if (!rows.length) return nkhtEmpty(emptyText);
    var size = 10, pages = Math.max(1, Math.ceil(rows.length / size)), cur = Math.min(nkhtSubPage[kind], pages), st = (cur - 1) * size;
    var body = rows.slice(st, st + size).map(function (r, i) { return rowHtml(r, st + i); }).join('');
    return '<table class="nkht-sub-table ga-skip"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>'
        + '<div class="nkht-sub-pg"><span>Hiển thị ' + (st + 1) + ' - ' + Math.min(st + size, rows.length) + ' của ' + rows.length + ' bản ghi</span><span class="pgs">' + nkhtPager(cur, pages, 'nkhtSubGo_' + kind) + '<select class="page-size-select" disabled><option>10 / trang</option></select></span></div>'
        + '<a class="nkht-link" onclick="nkhtFull(\'' + kind + '\')">' + linkText + '</a>';
}
function nkhtSubGo_audit(p) { nkhtSubPage.audit = p; nkhtRenderAudit(); }
function nkhtSubGo_ext(p) { nkhtSubPage.ext = p; nkhtRenderExt(); }
function nkhtOkTag(ok) { return ok ? '<span class="badge badge-success">Thành công</span>' : '<span class="badge badge-danger">Thất bại</span>'; }
function nkhtRenderAudit() {
    var m = nkhtOpen;
    nkhtEl('nkhtTabAudit').innerHTML = nkhtSubGrid('audit',
        '<th style="width:56px; text-align:center;">STT</th><th style="width:110px; text-align:center;">Hành động</th><th style="width:200px;">Đối tượng</th><th>Tên đối tượng</th><th style="width:120px; text-align:center;">Trạng thái</th><th style="width:80px; text-align:center;">Thao tác</th>',
        m.audits, function (a, i) {
            return '<tr><td style="text-align:center;">' + (i + 1) + '</td><td style="text-align:center;">' + nkhtE(a.action) + '</td><td>' + nkhtE(a.objCode) + '</td><td>' + nkhtE(a.name) + '</td><td style="text-align:center;">' + nkhtOkTag(a.ok) + '</td>'
                + '<td style="text-align:center;"><button type="button" class="nkht-ib" title="Xem" aria-label="Xem" data-admin-icon-normalized="1" onclick="nkhtOpenAudit(' + i + ')"><i class="fa-solid fa-eye"></i></button></td></tr>';
        }, 'Lời gọi này không sinh vết thay đổi nào', 'Mở màn đầy đủ (đã lọc theo mã truy vết)');
}
function nkhtRenderExt() {
    var m = nkhtOpen;
    nkhtEl('nkhtTabExt').innerHTML = nkhtSubGrid('ext',
        '<th style="width:56px; text-align:center;">STT</th><th style="width:120px;">Hệ thống</th><th style="width:120px; text-align:center;">Tác vụ</th><th>Đối tượng</th><th style="width:120px; text-align:center;">Trạng thái</th><th style="width:96px; text-align:right;">Thời gian</th><th style="width:80px; text-align:center;">Thao tác</th>',
        m.exts, function (x, i) {
            return '<tr><td style="text-align:center;">' + (i + 1) + '</td><td>' + nkhtE(x.system) + '</td><td style="text-align:center;">' + nkhtE(x.op) + '</td><td style="word-break:break-all;">' + nkhtE(x.obj) + '</td><td style="text-align:center;">' + nkhtOkTag(x.ok) + '</td><td style="text-align:right;">' + x.ms + ' ms</td>'
                + '<td style="text-align:center;"><button type="button" class="nkht-ib" title="Xem" aria-label="Xem" data-admin-icon-normalized="1" onclick="nkhtOpenExt(' + i + ')"><i class="fa-solid fa-eye"></i></button></td></tr>';
        }, 'Lời gọi này không gọi ra hệ thống ngoài nào', 'Mở màn đầy đủ (đã lọc theo mã truy vết)');
}
function nkhtTab(key) {
    [['info', 'nkhtTabInfo', 'nkhtTabInfoBtn'], ['audit', 'nkhtTabAudit', 'nkhtTabAuditBtn'], ['ext', 'nkhtTabExt', 'nkhtTabExtBtn']].forEach(function (t) {
        nkhtEl(t[1]).style.display = t[0] === key ? '' : 'none';
        nkhtEl(t[2]).classList.toggle('active', t[0] === key);
    });
}
function nkhtClose() { nkhtEl('nkhtModal').style.display = 'none'; nkhtOpen = null; }
function nkhtCloseLv2(id) { nkhtEl(id).style.display = 'none'; }
// Mở màn đầy đủ: Quản lý lịch sử thay đổi / Nhật ký tích hợp hệ thống, lọc theo Mã truy vết
function nkhtFull(kind) {
    if (!nkhtOpen) return;
    if (kind === 'audit') { location.href = NKHT_LSTD_URL + encodeURIComponent(nkhtOpen.trace); return; }
    nkhtToast('Mockup: màn hình Nhật ký tích hợp hệ thống chưa có trên prototype. Hệ thống mở màn hình này, lọc theo Mã truy vết ' + nkhtOpen.trace + '.');
}
function nkhtToast(msg) {
    var t = nkhtEl('nkhtToast'); t.textContent = msg; t.style.display = 'block';
    clearTimeout(nkhtToast._t); nkhtToast._t = setTimeout(function () { t.style.display = 'none'; }, 4000);
}

// ---------- MH03 - Popup Chi tiết lịch sử thay đổi ----------
function nkhtOpenAudit(i) {
    var a = nkhtOpen && nkhtOpen.audits[i]; if (!a) return;
    var fields = a.fields.length ? '<table class="nkht-sub-table nkht-fields ga-skip"><thead><tr><th style="width:220px;">Trường dữ liệu</th><th style="width:260px;">Giá trị trước</th><th>Giá trị sau</th></tr></thead><tbody>'
        + a.fields.map(function (f) { return '<tr><td>' + nkhtE(f[0]) + '</td><td>' + nkhtE(f[1]) + '</td><td style="word-break:break-all;">' + nkhtE(f[2]) + '</td></tr>'; }).join('') + '</tbody></table>'
        : '<div style="color:#0f172a;">—</div>';
    nkhtEl('nkhtAuditBody').innerHTML = nkhtKv([
        ['Thời điểm', nkhtFmt(a.at)], ['Người thực hiện', nkhtE(a.caller)], ['Địa chỉ IP', nkhtE(a.ip)],
        ['Hành động', nkhtE(a.action)], ['Đối tượng', nkhtE(a.objName) + '<span class="nkht-kv-sub">' + nkhtE(a.objCode) + '</span>'], ['Tên đối tượng', nkhtE(a.name)],
        ['Mã đối tượng', a.objId, 'full'],
        ['Mã truy vết', a.trace], ['Trạng thái', nkhtOkTag(a.ok)], ['Mã lỗi', nkhtE(a.error)]
    ]) + '<div class="nkht-h">Nội dung thay đổi</div>' + fields;
    nkhtEl('nkhtAuditModal').style.display = 'flex';
}

// ---------- MH04 - Popup Chi tiết lời gọi ra ngoài ----------
function nkhtOpenExt(i) {
    var x = nkhtOpen && nkhtOpen.exts[i]; if (!x) return;
    nkhtEl('nkhtExtBody').innerHTML = nkhtKv([
        ['Thời điểm gọi', nkhtFmt(x.at)], ['Hệ thống', nkhtE(x.system)], ['Tác vụ', nkhtE(x.op)],
        ['Thời gian', x.ms + ' ms'], ['Trạng thái', nkhtOkTag(x.ok)], ['Mã HTTP', x.http ? String(x.http) : ''],
        ['Đối tượng', nkhtE(x.obj), 'full'], ['Đường dẫn gọi', nkhtE(x.url), 'full'],
        ['Phương thức', nkhtE(x.method)], ['Người gọi', nkhtE(x.caller)], ['Mã truy vết', x.trace],
        ['Thông báo lỗi', nkhtE(x.error), 'full']
    ]) + nkhtCodeTabs('nkhtExt', x, 'reqB');
    nkhtEl('nkhtExtModal').style.display = 'flex';
}

// ---------- Khởi tạo ----------
function nkhtInit() {
    nkhtList = nkhtSeed();
    if (typeof flatpickr !== 'undefined') flatpickr('#nkhtFrom, #nkhtTo', { dateFormat: 'd/m/Y', allowInput: true, locale: (flatpickr.l10ns && flatpickr.l10ns.vn) || 'default' });
    ['nkhtTrace', 'nkhtPath', 'nkhtCaller', 'nkhtSlow'].forEach(function (id) { nkhtEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') nkhtSearch(); }); });
    var q = new URLSearchParams(location.search);
    if (q.get('maTruyVet')) nkhtEl('nkhtTrace').value = q.get('maTruyVet');
    nkhtSearch();
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (nkhtEl('nkhtAuditModal').style.display === 'flex') return nkhtCloseLv2('nkhtAuditModal');
        if (nkhtEl('nkhtExtModal').style.display === 'flex') return nkhtCloseLv2('nkhtExtModal');
        if (nkhtEl('nkhtModal').style.display === 'flex') nkhtClose();
    });
}
document.addEventListener('DOMContentLoaded', nkhtInit);
