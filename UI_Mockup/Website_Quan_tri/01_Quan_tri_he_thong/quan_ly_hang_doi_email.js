/*
 * Quản lý hàng đợi email (Website Quản trị > Quản trị hệ thống).
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_hang_doi_email.md (mục 4.3.1.10)
 * Đối chiếu màn hình trên môi trường Dev ngày 07/12/2026 (/system/emails).
 * - MH01 Danh sách hàng đợi email; MH02 Popup Chi tiết email; MH03 Popup Cập nhật địa chỉ nhận.
 * - Dữ liệu giả lập lưu trong localStorage 'emq_emails_v1'; địa chỉ email mẫu dùng tên miền example.com.
 * - ?quyen=xem: chỉ có quyền xem và kết xuất Excel.
 */
'use strict';

var EMQ_STORE = 'emq_emails_v1';
var EMQ_PERM = (function () { var q = new URLSearchParams(location.search).get('quyen'); return { write: q !== 'xem' }; })();
var EMQ_STATUS = { QUEUED: 'Đang gửi', SENT: 'Đã gửi thành công', RETRY: 'Chờ retry', DLQ: 'Lỗi vĩnh viễn/DLQ' };
var EMQ_TYPES = {
    OTP: ['Mã xác thực (OTP)', 'Mã xác thực (OTP) đăng nhập hệ thống'],
    BIEN_NHAN: ['Biên nhận hồ sơ', 'Biên nhận hồ sơ đăng ký biện pháp bảo đảm'],
    MAT_KHAU: ['Mật khẩu tạm', 'Cấp mật khẩu tạm thời'],
    KET_QUA: ['Giấy chứng nhận', 'Kết quả đăng ký biện pháp bảo đảm'],
    TU_CHOI: ['Thông báo từ chối', 'Thông báo từ chối đăng ký biện pháp bảo đảm'],
    MA_CSDL: ['Mã số sử dụng CSDL', 'Cấp mã số sử dụng cơ sở dữ liệu'],
    SUPPORT_RECEIPT: ['Tiếp nhận yêu cầu hỗ trợ', 'Tiếp nhận yêu cầu hỗ trợ'],
    PHAN_CONG_YCBT: ['Phân công giải quyết hồ sơ YCBT', 'Phân công giải quyết hồ sơ yêu cầu bồi thường'],
    DON_DOC_BAO_CAO: ['Đôn đốc nộp báo cáo TT08', 'Đôn đốc nộp báo cáo theo Thông tư 08'],
    MEETING_INVITATION: ['Mời họp trực tuyến', 'Mời họp trực tuyến']
};
var EMQ_RE_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function emqEl(id) { return document.getElementById(id); }
function emqEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function emqNorm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase().trim(); }
function emqPad(n) { return (n < 10 ? '0' : '') + n; }
function emqFmt(ms) { if (!ms) return ''; var d = new Date(ms); return emqPad(d.getDate()) + '/' + emqPad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + emqPad(d.getHours()) + ':' + emqPad(d.getMinutes()); }
function emqParseDate(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim());
    if (!m) return null;
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    return (d.getDate() === +m[1] && d.getMonth() === +m[2] - 1) ? d : null;
}

// ---------- Dữ liệu mẫu ----------
function emqSeed() {
    var people = ['nguyenvanan', 'tranthibinh', 'cb.btnn', 'lehoangcuong', 'phamthidung', 'stp.bacninh', 'vothiem', 'hoangvanphuc', 'cb.tiepnhan', 'ldcuc.btnn'];
    var cycle = ['PHAN_CONG_YCBT', 'PHAN_CONG_YCBT', 'BIEN_NHAN', 'PHAN_CONG_YCBT', 'OTP', 'KET_QUA', 'MEETING_INVITATION', 'PHAN_CONG_YCBT', 'MAT_KHAU', 'TU_CHOI', 'SUPPORT_RECEIPT', 'DON_DOC_BAO_CAO', 'MA_CSDL'];
    var base = new Date(2026, 11, 7, 14, 16).getTime(), list = [];
    for (var i = 0; i < 68; i++) {
        var type = cycle[i % cycle.length];
        var created = base - i * 47 * 60000 - (i % 5) * 60000;
        var code = '';
        if (type === 'PHAN_CONG_YCBT') code = 'BT-2026-' + (1983 - i);
        else if (type === 'BIEN_NHAN' || type === 'KET_QUA' || type === 'TU_CHOI') code = 'GDBD-2026-000' + (180 - i);
        else if (type === 'SUPPORT_RECEIPT') code = 'YCHT-2026-00' + (90 - i);
        var st = 'SENT', retry = 0, err = '', last = created + 60000;
        if (i < 2) { st = 'QUEUED'; last = null; }
        else if (i % 13 === 5) { st = 'RETRY'; retry = 1 + (i % 3); err = i % 2 ? '421 4.4.2 Hết thời gian chờ kết nối máy chủ SMTP' : '452 4.2.2 Hộp thư người nhận đã đầy'; last = created + retry * 300000; }
        else if (i % 17 === 3) { st = 'DLQ'; retry = 5; err = i % 2 ? '553 5.1.3 Địa chỉ nhận không hợp lệ' : '550 5.1.1 Hộp thư người nhận không tồn tại'; last = created + 1500000; }
        var email = people[i % people.length] + '@example.com';
        if (st === 'DLQ') email = i % 2 ? people[i % people.length] + '@@example.com' : 'khongtontai.' + people[i % people.length] + '@example.com';
        list.push({ id: 'e' + (i + 1), dossierCode: code, toEmail: email, emailType: type, status: st, retryCount: retry, maxRetry: 5, createdAt: created, lastSentAt: last, smtpError: err });
    }
    return list;
}
var EMQ_DATA = (function () {
    try { var s = JSON.parse(localStorage.getItem(EMQ_STORE)); if (Array.isArray(s) && s.length) return s; } catch (e) { /* bỏ qua */ }
    return emqSeed();
})();
function emqPersist() { try { localStorage.setItem(EMQ_STORE, JSON.stringify(EMQ_DATA)); } catch (e) { /* localStorage đầy không chặn thao tác */ } }

// ---------- MH01 ----------
var EMQ_PAGE = 1, EMQ_SIZE = 50, EMQ_FILTER = {}, EMQ_SEL = [];
function emqSetErr(id, msg) { var e = emqEl('e' + id.slice(1)); e.textContent = msg || ''; e.style.display = msg ? 'block' : 'none'; emqEl(id).classList.toggle('is-invalid', !!msg); }
function emqSearch() {
    emqSetErr('fFrom', ''); emqSetErr('fTo', '');
    var fs = emqEl('fFrom').value.trim(), ts = emqEl('fTo').value.trim();
    var from = fs ? emqParseDate(fs) : null, to = ts ? emqParseDate(ts) : null, bad = false;
    if (fs && !from) { emqSetErr('fFrom', 'Ngày không hợp lệ (dd/mm/yyyy)'); bad = true; }
    if (ts && !to) { emqSetErr('fTo', 'Ngày không hợp lệ (dd/mm/yyyy)'); bad = true; }
    if (!bad && from && to && from > to) { emqSetErr('fTo', 'Từ ngày không được lớn hơn Đến ngày'); bad = true; }
    if (bad) return;
    EMQ_FILTER = { code: emqNorm(emqEl('fDossier').value), email: emqNorm(emqEl('fEmail').value), status: emqEl('fStatus').value, from: from ? from.getTime() : null, to: to ? to.getTime() + 86399999 : null };
    EMQ_PAGE = 1; EMQ_SEL = []; emqRender();
}
function emqReset() {
    ['fDossier', 'fEmail', 'fStatus', 'fFrom', 'fTo'].forEach(function (id) { var e = emqEl(id); e.value = ''; if (e._flatpickr) e._flatpickr.clear(); });
    emqSearch();
}
function emqFiltered() {
    var f = EMQ_FILTER;
    return EMQ_DATA.filter(function (x) {
        if (f.code && emqNorm(x.dossierCode).indexOf(f.code) < 0) return false;
        if (f.email && emqNorm(x.toEmail).indexOf(f.email) < 0) return false;
        if (f.status && x.status !== f.status) return false;
        if (f.from && x.createdAt < f.from) return false;
        if (f.to && x.createdAt > f.to) return false;
        return true;
    }).sort(function (a, b) { return b.createdAt - a.createdAt; });
}
function emqCanSelect(x) { return x.status === 'RETRY' || x.status === 'DLQ'; }
function emqRender() {
    var list = emqFiltered(), total = list.length;
    var pages = Math.max(1, Math.ceil(total / EMQ_SIZE));
    if (EMQ_PAGE > pages) EMQ_PAGE = pages;
    var start = (EMQ_PAGE - 1) * EMQ_SIZE, rows = list.slice(start, start + EMQ_SIZE);
    var body = emqEl('emqBody');
    if (!rows.length) {
        body.innerHTML = '<tr class="emq-empty-row"><td colspan="11">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>';
    } else {
        body.innerHTML = rows.map(function (x, i) {
            var can = emqCanSelect(x);
            var acts = '<span class="icon-btn view" role="link" tabindex="0" title="Xem" aria-label="Xem" data-act="view" data-id="' + x.id + '"><i class="fa-solid fa-eye"></i></span>';
            if (EMQ_PERM.write && x.status === 'DLQ') acts += '<button type="button" class="icon-btn submit" title="Gửi lại" aria-label="Gửi lại" data-admin-icon-normalized="1" data-act="resend" data-id="' + x.id + '"><i class="fa-solid fa-rotate-right"></i></button>';
            if (EMQ_PERM.write) acts += '<button type="button" class="icon-btn edit" title="Cập nhật địa chỉ nhận" aria-label="Cập nhật địa chỉ nhận" data-admin-icon-normalized="1" data-act="recipient" data-id="' + x.id + '"><i class="fa-solid fa-pen-to-square"></i></button>';
            return '<tr data-id="' + x.id + '">' +
                '<td style="text-align:center"><input type="checkbox" class="emq-cb" data-sel="' + x.id + '"' + (can ? '' : ' disabled title="Chỉ chọn được email Chờ retry hoặc Lỗi vĩnh viễn/DLQ"') + (EMQ_SEL.indexOf(x.id) >= 0 ? ' checked' : '') + '></td>' +
                '<td style="text-align:center">' + (start + i + 1) + '</td>' +
                '<td>' + emqEsc(x.dossierCode) + '</td>' +
                '<td style="word-break:break-all">' + emqEsc(x.toEmail) + '</td>' +
                '<td>' + emqEsc(EMQ_TYPES[x.emailType][0]) + '</td>' +
                '<td style="text-align:center"><span class="badge st-' + x.status + '">' + EMQ_STATUS[x.status] + '</span></td>' +
                '<td style="text-align:right">' + x.retryCount + '/' + x.maxRetry + '</td>' +
                '<td style="text-align:center">' + emqFmt(x.createdAt) + '</td>' +
                '<td style="text-align:center">' + (x.lastSentAt ? emqFmt(x.lastSentAt) : '—') + '</td>' +
                '<td>' + (x.smtpError ? '<span class="emq-smtp" title="' + emqEsc(x.smtpError) + '">' + emqEsc(x.smtpError) + '</span>' : '—') + '</td>' +
                '<td class="cot-thao-tac"><div class="action-cell">' + acts + '</div></td></tr>';
        }).join('');
    }
    var selectable = rows.filter(emqCanSelect);
    var all = emqEl('emqCheckAll');
    all.disabled = !selectable.length || !EMQ_PERM.write;
    all.checked = selectable.length > 0 && selectable.every(function (x) { return EMQ_SEL.indexOf(x.id) >= 0; });
    var from = total ? start + 1 : 0, to = Math.min(start + EMQ_SIZE, total);
    var btns = '<button class="page-btn" ' + (EMQ_PAGE <= 1 ? 'disabled' : '') + ' data-pg="' + (EMQ_PAGE - 1) + '"><i class="fa-solid fa-angle-left"></i></button>';
    for (var p = 1; p <= pages; p++) btns += '<button class="page-btn' + (p === EMQ_PAGE ? ' active' : '') + '" data-pg="' + p + '">' + p + '</button>';
    btns += '<button class="page-btn" ' + (EMQ_PAGE >= pages ? 'disabled' : '') + ' data-pg="' + (EMQ_PAGE + 1) + '"><i class="fa-solid fa-angle-right"></i></button>';
    btns += '<select class="page-size" id="emqSize">' + [10, 20, 50, 100].map(function (n) { return '<option value="' + n + '"' + (n === EMQ_SIZE ? ' selected' : '') + '>' + n + ' / trang</option>'; }).join('') + '</select>';
    emqEl('emqPager').innerHTML = '<div>Hiển thị ' + from + ' - ' + to + ' của ' + total + ' bản ghi</div><div class="pagination-buttons">' + btns + '</div>';
    var exp = emqEl('emqBtnExport');
    exp.disabled = total === 0;
    emqEl('emqExportWrap').title = total === 0 ? 'Không có dữ liệu để kết xuất Excel' : '';
}

// ---------- Chức năng ----------
function emqFind(id) { return EMQ_DATA.find(function (x) { return x.id === id; }); }
function emqBulk() {
    var ids = EMQ_SEL.filter(function (id) { var x = emqFind(id); return x && emqCanSelect(x); });
    if (!ids.length) { emqToast('Vui lòng chọn ít nhất một email lỗi để thực hiện gửi lại.', true); return; }
    ids.forEach(function (id) { var x = emqFind(id); x.status = 'QUEUED'; });
    EMQ_SEL = []; emqPersist(); emqRender();
    emqToast('Đã đưa ' + ids.length + ' email vào hàng đợi gửi lại thành công.');
}
function emqResend(id) {
    var x = emqFind(id); if (!x || x.status !== 'DLQ') return;
    x.lastSentAt = Date.now();
    var fail = !EMQ_RE_EMAIL.test(x.toEmail) || /khongtontai/.test(x.toEmail);
    if (!fail) {
        x.status = 'SENT'; x.smtpError = '';
        emqToast('Gửi lại email thành công!');
    } else {
        x.retryCount += 1;
        x.smtpError = !EMQ_RE_EMAIL.test(x.toEmail) ? '553 5.1.3 Địa chỉ nhận không hợp lệ' : '550 5.1.1 Hộp thư người nhận không tồn tại';
        emqToast('Gửi lại email thất bại. Chi tiết: ' + x.smtpError, true);
    }
    emqPersist(); emqRender();
}
function emqExport() {
    if (!emqFiltered().length) { emqToast('Không có dữ liệu để xuất Excel.', true); return; }
    emqToast('Kết xuất tệp thành công.');
}
// MH02
function emqOpenDetail(id) {
    var x = emqFind(id); if (!x) return;
    emqEl('emqDetailTitle').textContent = EMQ_TYPES[x.emailType][1];
    var r = function (k, v) { return '<tr><th>' + k + '</th><td>' + v + '</td></tr>'; };
    emqEl('emqDetailBody').innerHTML = r('Người nhận', emqEsc(x.toEmail)) + r('Loại email', emqEsc(EMQ_TYPES[x.emailType][0])) +
        r('Mã hồ sơ', x.dossierCode ? emqEsc(x.dossierCode) : '—') + r('Trạng thái', '<span class="badge st-' + x.status + '">' + EMQ_STATUS[x.status] + '</span>') +
        r('Số lần gửi lại', x.retryCount + '/' + x.maxRetry) + r('Thời gian gửi gần nhất', x.lastSentAt ? emqFmt(x.lastSentAt) : '—') + r('Lỗi', x.smtpError ? emqEsc(x.smtpError) : '—');
    emqEl('emqDetailModal').classList.add('active');
}
function emqCloseDetail() { emqEl('emqDetailModal').classList.remove('active'); }
// MH03
var EMQ_EDIT = null;
function emqOpenRecipient(id) {
    var x = emqFind(id); if (!x) return;
    EMQ_EDIT = x;
    emqEl('iToEmail').value = x.toEmail;
    emqEl('eToEmail').style.display = 'none'; emqEl('iToEmail').classList.remove('is-invalid');
    emqEl('emqRecipientModal').classList.add('active');
    setTimeout(function () { emqEl('iToEmail').focus(); }, 50);
}
function emqCloseRecipient() { emqEl('emqRecipientModal').classList.remove('active'); EMQ_EDIT = null; }
function emqSaveRecipient() {
    var v = emqEl('iToEmail').value.trim(), e = emqEl('eToEmail');
    var msg = !v ? 'Đây là trường bắt buộc' : (!EMQ_RE_EMAIL.test(v) ? 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)' : '');
    e.textContent = msg; e.style.display = msg ? 'block' : 'none'; emqEl('iToEmail').classList.toggle('is-invalid', !!msg);
    if (msg) { emqEl('iToEmail').focus(); return; }
    EMQ_EDIT.toEmail = v; EMQ_EDIT.status = 'RETRY'; EMQ_EDIT.retryCount = 0;
    emqPersist(); emqCloseRecipient(); emqRender();
    emqToast('Cập nhật địa chỉ nhận thành công.');
}

var EMQ_TOAST_T = null;
function emqToast(msg, err) {
    var t = emqEl('emqToast');
    emqEl('emqToastText').textContent = msg;
    t.classList.toggle('error', !!err);
    t.querySelector('i').className = err ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-check';
    t.classList.add('visible');
    clearTimeout(EMQ_TOAST_T);
    EMQ_TOAST_T = setTimeout(function () { t.classList.remove('visible'); }, 3500);
}

document.addEventListener('DOMContentLoaded', function () {
    if (typeof flatpickr !== 'undefined') flatpickr('#fFrom, #fTo', { dateFormat: 'd/m/Y', allowInput: true, locale: (window.flatpickr && flatpickr.l10ns && flatpickr.l10ns.vn) || 'default' });
    if (!EMQ_PERM.write) emqEl('emqBtnBulk').style.display = 'none';
    ['fDossier', 'fEmail'].forEach(function (id) { emqEl(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') emqSearch(); }); });
    // Pha bắt sự kiện: script chuẩn hóa dùng chung chặn lan truyền click của nút trong cột Thao tác
    emqEl('emqBody').addEventListener('click', function (e) {
        var a = e.target.closest('[data-act]');
        if (a) {
            e.stopPropagation();
            var id = a.getAttribute('data-id'), act = a.getAttribute('data-act');
            if (act === 'view') emqOpenDetail(id);
            else if (act === 'resend') emqResend(id);
            else if (act === 'recipient') emqOpenRecipient(id);
        }
    }, true);
    emqEl('emqBody').addEventListener('keydown', function (e) { var a = e.target.closest('[data-act="view"]'); if (a && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); emqOpenDetail(a.getAttribute('data-id')); } });
    emqEl('emqBody').addEventListener('change', function (e) {
        var cb = e.target.closest('[data-sel]'); if (!cb) return;
        var id = cb.getAttribute('data-sel'), k = EMQ_SEL.indexOf(id);
        if (cb.checked && k < 0) EMQ_SEL.push(id); else if (!cb.checked && k >= 0) EMQ_SEL.splice(k, 1);
        emqRender();
    });
    emqEl('emqCheckAll').addEventListener('change', function () {
        var list = emqFiltered().slice((EMQ_PAGE - 1) * EMQ_SIZE, EMQ_PAGE * EMQ_SIZE).filter(emqCanSelect);
        var on = emqEl('emqCheckAll').checked;
        list.forEach(function (x) { var k = EMQ_SEL.indexOf(x.id); if (on && k < 0) EMQ_SEL.push(x.id); if (!on && k >= 0) EMQ_SEL.splice(k, 1); });
        emqRender();
    });
    emqEl('emqPager').addEventListener('click', function (e) { var b = e.target.closest('[data-pg]'); if (b && !b.disabled) { EMQ_PAGE = +b.getAttribute('data-pg'); emqRender(); } });
    emqEl('emqPager').addEventListener('change', function (e) { if (e.target.id === 'emqSize') { EMQ_SIZE = +e.target.value; EMQ_PAGE = 1; emqRender(); } });
    emqEl('iToEmail').addEventListener('keydown', function (e) { if (e.key === 'Enter') emqSaveRecipient(); });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (emqEl('emqRecipientModal').classList.contains('active')) emqCloseRecipient();
        else if (emqEl('emqDetailModal').classList.contains('active')) emqCloseDetail();
    });
    var q = new URLSearchParams(location.search);
    if (q.get('trangThai') && EMQ_STATUS[q.get('trangThai')]) emqEl('fStatus').value = q.get('trangThai');
    emqSearch();
    if (q.get('mo') === 'chitiet') emqOpenDetail(q.get('id') || 'e4');
    if (q.get('mo') === 'capnhat') emqOpenRecipient(q.get('id') || 'e4');
});
