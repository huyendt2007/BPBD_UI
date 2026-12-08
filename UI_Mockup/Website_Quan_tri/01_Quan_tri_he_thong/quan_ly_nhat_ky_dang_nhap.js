/*
 * [nkdn1] Quản lý nhật ký đăng nhập (prefix nkdn)
 * - Menu: Quản trị hệ thống > Nhật ký và sao lưu > Quản lý nhật ký đăng nhập.
 * - SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_dang_nhap.md
 * - Danh sách sự kiện đăng nhập, đăng xuất, đăng nhập hỏng của tài khoản (đồng bộ từ hệ thống xác thực Keycloak), chỉ đọc:
 *   lọc (mỗi ô một tiêu chí, Từ ngày - Đến ngày mặc định 07 ngày gần nhất), Kết xuất Excel. Không có cột Thao tác, không có màn chi tiết.
 * - Bố cục theo màn Dev /system/login-logs (đọc ngày 07/12/2026). Dữ liệu mẫu tự sinh theo ngày hiện tại: tên đăng nhập giả,
 *   email @example.com, IP dải 10.x / 192.168.x, không dùng dữ liệu thật của Dev.
 * - Giả lập quyền: ?quyen=xem chỉ có quyền Xem (ẩn Kết xuất Excel).
 */
var NKDN_PERM = (function () { var q = new URLSearchParams(location.search).get('quyen'); return { export: q !== 'xem' }; })();
var NKDN_EXPORT_USER = 'admin';
var nkdnList = [], nkdnFiltered = [], nkdnPage = 1, nkdnSize = 20, nkdnApplied = { from: '', to: '' };

function nkdnEl(id) { return document.getElementById(id); }
function nkdnE(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function nkdnNoAcc(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim(); }
function nkdnP2(x) { return String(x).padStart(2, '0'); }
function nkdnDate(d) { return nkdnP2(d.getDate()) + '/' + nkdnP2(d.getMonth() + 1) + '/' + d.getFullYear(); }
function nkdnFmt(ms) { var d = new Date(ms); return nkdnDate(d) + ' ' + nkdnP2(d.getHours()) + ':' + nkdnP2(d.getMinutes()); }
function nkdnDayKey(ms) { var d = new Date(ms); return d.getFullYear() + nkdnP2(d.getMonth() + 1) + nkdnP2(d.getDate()); }
function nkdnDateKey(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim()); if (!m) return '';
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? m[3] + m[2] + m[1] : '';
}
function nkdnDefaultRange() { var to = new Date(), from = new Date(); from.setDate(from.getDate() - 7); return { from: nkdnDate(from), to: nkdnDate(to) }; }

// ---------- Sinh dữ liệu mẫu theo ngày hiện tại (cố định theo hạt giống) ----------
function nkdnRng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var nkdnR = nkdnRng(20261207);
function nkdnPick(a) { return a[Math.floor(nkdnR() * a.length)]; }
var NKDN_B62 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
function nkdnSid() { var s = ''; for (var i = 0; i < 26; i++) s += NKDN_B62[Math.floor(nkdnR() * NKDN_B62.length)]; return s; }
var NKDN_USERS = [
    ['admin', '10.10.20.15'], ['nguyenvana@example.com', '10.10.20.31'], ['tranthib@example.com', '192.168.1.24'], ['levanc@example.com', '192.168.10.7'],
    ['phamthid@example.com', '10.10.21.8'], ['hoangvane@example.com', '192.168.20.15'], ['vuthif@example.com', '10.10.22.40'], ['dangvang@example.com', '192.168.30.9']
];
function nkdnSeed() {
    var out = [], t = Date.now() + 60000;
    var open = []; // phiên đang mở: [tên đăng nhập, IP, mã phiên]
    for (var i = 0; i < 186; i++) {
        t -= Math.floor(2 * 60000 + nkdnR() * 95 * 60000);
        var hh = new Date(t).getHours();
        if (hh < 7) t -= (hh + 6) * 3600000; // bỏ khoảng đêm
        var x = nkdnR(), u = nkdnPick(NKDN_USERS), ev;
        if (x < 0.13) {
            // Đăng nhập không thành công
            var r = nkdnR(), reason = r < 0.68 ? 'invalid_user_credentials' : (r < 0.86 ? 'user_not_found' : 'expired_code');
            var name = reason === 'user_not_found' ? nkdnPick(['nguyenvan@example.com', 'tranthi.b@example.com', 'canbo01']) : (reason === 'expired_code' ? '' : u[0]);
            ev = { event: 'LOGIN', ok: false, user: name, ip: u[1], reason: reason, sid: '' };
        } else if (x < 0.32 && open.length) {
            var s = open.splice(Math.floor(nkdnR() * open.length), 1)[0];
            ev = { event: 'LOGOUT', ok: true, user: nkdnR() < 0.25 ? '' : s[0], ip: s[1], reason: '', sid: s[2] };
        } else {
            var sid = nkdnSid();
            open.push([u[0], u[1], sid]);
            ev = { event: 'LOGIN', ok: true, user: u[0], ip: u[1], reason: '', sid: sid };
        }
        ev.id = 'NKDN' + String(i + 1).padStart(4, '0'); ev.at = t; ev.app = 'bpbd-admin';
        out.push(ev);
    }
    return out;
}

// ---------- Danh sách ----------
function nkdnSetErr(id, msg) {
    var e = nkdnEl(id), box = nkdnEl(id + 'Err');
    if (e) e.classList.toggle('is-invalid', !!msg);
    if (box) { box.textContent = msg || ''; box.style.display = msg ? 'block' : 'none'; }
}
function nkdnSearch() {
    var from = nkdnEl('nkdnFrom').value.trim(), to = nkdnEl('nkdnTo').value.trim(), fk = nkdnDateKey(from), tk = nkdnDateKey(to);
    nkdnSetErr('nkdnFrom', from && !fk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '');
    nkdnSetErr('nkdnTo', to && !tk ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (fk && tk && tk < fk ? 'Từ ngày không được lớn hơn Đến ngày' : ''));
    if (nkdnEl('nkdnFrom').classList.contains('is-invalid') || nkdnEl('nkdnTo').classList.contains('is-invalid')) return;
    var f = {
        sid: nkdnEl('nkdnSession').value.trim().toLowerCase(), user: nkdnNoAcc(nkdnEl('nkdnUser').value), ip: nkdnEl('nkdnIp').value.trim(),
        event: nkdnEl('nkdnEvent').value, result: nkdnEl('nkdnResult').value
    };
    nkdnApplied = { from: fk ? from : '', to: tk ? to : '' };
    nkdnFiltered = nkdnList.filter(function (m) {
        if (f.sid && m.sid.toLowerCase().indexOf(f.sid) < 0) return false;
        if (f.user && nkdnNoAcc(m.user).indexOf(f.user) < 0) return false;
        if (f.ip && m.ip.indexOf(f.ip) < 0) return false;
        if (f.event && m.event !== f.event) return false;
        if (f.result === 'SUCCESS' && !m.ok) return false;
        if (f.result === 'FAILED' && m.ok) return false;
        var k = nkdnDayKey(m.at);
        if (fk && k < fk) return false;
        if (tk && k > tk) return false;
        return true;
    }).sort(function (a, b) { return b.at - a.at; });
    nkdnPage = 1;
    nkdnRender();
}
function nkdnReset() {
    ['nkdnSession', 'nkdnUser', 'nkdnIp'].forEach(function (id) { nkdnEl(id).value = ''; });
    ['nkdnEvent', 'nkdnResult'].forEach(function (id) { nkdnEl(id).value = ''; });
    var r = nkdnDefaultRange();
    nkdnSetDate('nkdnFrom', r.from); nkdnSetDate('nkdnTo', r.to);
    nkdnSetErr('nkdnFrom', ''); nkdnSetErr('nkdnTo', '');
    nkdnSearch();
}
function nkdnSetDate(id, v) { var e = nkdnEl(id); if (e._flatpickr) e._flatpickr.setDate(v, false, 'd/m/Y'); else e.value = v; }
function nkdnRender() {
    var total = nkdnFiltered.length, pages = Math.max(1, Math.ceil(total / nkdnSize));
    if (nkdnPage > pages) nkdnPage = pages;
    var start = (nkdnPage - 1) * nkdnSize, rows = nkdnFiltered.slice(start, start + nkdnSize);
    nkdnEl('nkdnBody').innerHTML = rows.length ? rows.map(function (m, i) {
        return '<tr data-id="' + m.id + '">'
            + '<td style="text-align:center;">' + (start + i + 1) + '</td>'
            + '<td style="text-align:center; white-space:nowrap;">' + nkdnFmt(m.at) + '</td>'
            + '<td style="text-align:center;"><span class="nkdn-tag ' + (m.event === 'LOGIN' ? 'login' : 'logout') + '">' + m.event + '</span></td>'
            + '<td style="text-align:center;"><span class="nkdn-tag ' + (m.ok ? 'ok' : 'fail') + '">' + (m.ok ? 'Thành công' : 'Thất bại') + '</span></td>'
            + '<td class="nkdn-wrap">' + (m.user ? nkdnE(m.user) : '—') + '</td>'
            + '<td>' + nkdnE(m.ip) + '</td>'
            + '<td>' + nkdnE(m.app) + '</td>'
            + '<td>' + (m.reason ? nkdnE(m.reason) : '—') + '</td>'
            + '<td>' + (m.sid ? '<span class="nkdn-mono">' + nkdnE(m.sid) + '</span>' : '—') + '</td>'
            + '</tr>';
    }).join('') : '<tr class="nkdn-empty-row"><td colspan="9">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    nkdnEl('nkdnRange').textContent = total ? (start + 1) + ' - ' + Math.min(start + nkdnSize, total) : '0 - 0';
    nkdnEl('nkdnTotal').textContent = total.toLocaleString('vi-VN');
    nkdnEl('nkdnPages').innerHTML = nkdnPager(nkdnPage, pages);
}
function nkdnPager(cur, pages) {
    var h = '<button type="button" class="page-item' + (cur <= 1 ? ' disabled' : '') + '" title="Trang trước" ' + (cur <= 1 ? 'disabled' : 'onclick="nkdnGo(' + (cur - 1) + ')"') + '><i class="fa-solid fa-chevron-left"></i></button>';
    var gap = false;
    for (var p = 1; p <= pages; p++) {
        if (pages > 7 && p > 2 && p < pages - 1 && Math.abs(p - cur) > 1) { if (!gap) h += '<span>…</span>'; gap = true; continue; }
        gap = false;
        h += '<button type="button" class="page-item' + (p === cur ? ' active' : '') + '" onclick="nkdnGo(' + p + ')">' + p + '</button>';
    }
    h += '<button type="button" class="page-item' + (cur >= pages ? ' disabled' : '') + '" title="Trang sau" ' + (cur >= pages ? 'disabled' : 'onclick="nkdnGo(' + (cur + 1) + ')"') + '><i class="fa-solid fa-chevron-right"></i></button>';
    return h;
}
function nkdnGo(p) { nkdnPage = p; nkdnRender(); }
function nkdnChangeSize(v) { nkdnSize = Number(v) || 20; nkdnPage = 1; nkdnRender(); }
function nkdnToast(msg) {
    var t = nkdnEl('nkdnToast'); t.textContent = msg; t.style.display = 'block';
    clearTimeout(nkdnToast._t); nkdnToast._t = setTimeout(function () { t.style.display = 'none'; }, 3500);
}

// ---------- Kết xuất Excel (Quy chuẩn Kết xuất Excel dùng chung) ----------
var NKDN_EXPORT_HEADERS = ['STT', 'Thời điểm', 'Sự kiện', 'Kết quả', 'Tên đăng nhập', 'Địa chỉ IP', 'Ứng dụng', 'Lý do hỏng', 'Mã phiên'];
function nkdnExportExcel() {
    if (!NKDN_PERM.export) return;
    if (!nkdnFiltered.length) { nkdnToast('Không có dữ liệu để xuất Excel.'); return; }
    var now = new Date(), stamp = nkdnFmt(now.getTime());
    var font = "font-family:'Times New Roman';", n = NKDN_EXPORT_HEADERS.length;
    var cell = function (v, al) { return '<td style="' + font + 'font-size:12pt;mso-number-format:\'\\@\';text-align:' + (al || 'left') + ';">' + nkdnE(v) + '</td>'; };
    var range = nkdnApplied.from || nkdnApplied.to
        ? 'Thời gian kết xuất: ' + (nkdnApplied.from ? 'Từ ngày ' + nkdnApplied.from : '') + (nkdnApplied.from && nkdnApplied.to ? ' đến ngày ' : (nkdnApplied.to ? 'Đến ngày ' : '')) + (nkdnApplied.to || '')
        : 'Thời điểm xuất: ' + stamp;
    var html = '<meta charset="UTF-8"><table border="1">'
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:15pt;font-weight:bold;text-align:center;border:none;">NHẬT KÝ ĐĂNG NHẬP</td></tr>'
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:11pt;font-style:italic;text-align:center;border:none;">' + nkdnE(range) + '</td></tr>'
        + '<tr>' + NKDN_EXPORT_HEADERS.map(function (h) { return '<th style="' + font + 'font-size:12pt;background:#e5e7eb;text-align:center;">' + h + '</th>'; }).join('') + '</tr>'
        + nkdnFiltered.map(function (m, i) {
            return '<tr>' + cell(i + 1, 'center') + cell(nkdnFmt(m.at), 'center') + cell(m.event, 'center') + cell(m.ok ? 'Thành công' : 'Thất bại', 'center')
                + cell(m.user || '—') + cell(m.ip) + cell(m.app) + cell(m.reason || '—') + cell(m.sid || '—') + '</tr>';
        }).join('')
        + '<tr><td colspan="' + n + '" style="' + font + 'font-size:10pt;font-style:italic;text-align:right;border:none;">Xuất ngày ' + stamp + ' bởi ' + nkdnE(NKDN_EXPORT_USER) + '</td></tr>'
        + '</table>';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel;charset=utf-8' }));
    // Mockup sinh bảng HTML nên dùng đuôi .xls; hệ thống thật xuất .xlsx theo quy chuẩn
    a.download = now.getFullYear() + nkdnP2(now.getMonth() + 1) + nkdnP2(now.getDate()) + '_Nhat_ky_dang_nhap.xls';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

// ---------- Khởi tạo ----------
function nkdnInit() {
    nkdnList = nkdnSeed();
    var r = nkdnDefaultRange();
    nkdnEl('nkdnFrom').value = r.from; nkdnEl('nkdnTo').value = r.to;
    if (typeof flatpickr !== 'undefined') flatpickr('#nkdnFrom, #nkdnTo', { dateFormat: 'd/m/Y', allowInput: true, locale: (flatpickr.l10ns && flatpickr.l10ns.vn) || 'default' });
    if (!NKDN_PERM.export) nkdnEl('nkdnExportBtn').style.display = 'none';
    ['nkdnSession', 'nkdnUser', 'nkdnIp'].forEach(function (id) { nkdnEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') nkdnSearch(); }); });
    var q = new URLSearchParams(location.search);
    if (q.get('tenDangNhap')) nkdnEl('nkdnUser').value = q.get('tenDangNhap');
    if (q.get('ketQua') && nkdnEl('nkdnResult').querySelector('option[value="' + q.get('ketQua') + '"]')) nkdnEl('nkdnResult').value = q.get('ketQua');
    nkdnSearch();
}
document.addEventListener('DOMContentLoaded', nkdnInit);
