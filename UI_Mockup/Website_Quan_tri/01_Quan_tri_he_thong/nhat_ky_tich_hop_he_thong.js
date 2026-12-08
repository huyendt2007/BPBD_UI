/*
 * Nhật ký tích hợp hệ thống (Quản trị hệ thống > Tích hợp và đồng bộ) - mockup theo giao diện môi trường Dev ngày 07/12/2026.
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Nhat_ky_tich_hop_he_thong.md (MH01, MH02).
 * Dữ liệu mẫu sinh lùi từ thời điểm mở trang; địa chỉ máy chủ là tên giả, token trong header và đường dẫn tệp đã che.
 */
(function () {
    'use strict';
    const $ = (s, g) => (g || document).querySelector(s);
    const $$ = (s, g) => Array.from((g || document).querySelectorAll(s));
    const esc = UI.esc;
    const pad = n => String(n).padStart(2, '0');
    const ngayStr = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    const gioStr = d => `${ngayStr(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const soNgay = s => { const [d, m, y] = String(s).split(' ')[0].split('/').map(Number); return new Date(y, m - 1, d).getTime(); };
    let hat = 7122026;
    const nn = () => { hat = (hat * 1103515245 + 12345) % 2147483648; return hat / 2147483648; };
    const chon = ds => ds[Math.floor(nn() * ds.length)];
    const hex = n => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(nn() * 16)]).join('');
    const uuid = () => `${hex(8)}-${hex(4)}-${hex(4)}-${hex(4)}-${hex(12)}`;

    const HE_THONG = ['KEYCLOAK', 'MINIO', 'SMTP', 'PAYMENT', 'QTTT', 'GOTENBERG', 'GQTTHC', 'TTDLQG', 'ZOOM'];
    const CAN_BO = ['admin', 'cb.tiepnhan@btp.gov.vn', 'chuyenvien.gq@stp.hanoi.gov.vn', 'lanhdao.cuc@btp.gov.vn'];
    const MAU = ['Mau_04_BTNN_Thong_bao_thu_ly', 'Mau_03_BTNN_Thong_bao_yeu_cau_bo_sung', 'Mau_20_BTNN_Quyet_dinh_huy_QDGQBT', 'Mau_07_BTNN_Bao_cao_xac_minh_thiet_hai', 'Mau_18_BTNN_Quyet_dinh_giai_quyet_boi_thuong'];
    const BUOC = ['THONG_BAO_THU_LY', 'YEU_CAU_BO_SUNG', 'BAO_CAO_XAC_MINH', 'BIEN_BAN_THUONG_LUONG', 'QUYET_DINH_CU_NGUOI'];
    const HDR_JSON = { 'Content-Type': 'application/json' };
    const json = o => JSON.stringify(o, null, 2);

    /* ------------------------------------------------------------ Sinh dữ liệu mẫu */
    function taoLuot(t) {
        const r = nn();
        const he = r < 0.30 ? 'KEYCLOAK' : r < 0.50 ? 'MINIO' : r < 0.62 ? 'SMTP' : r < 0.74 ? 'GOTENBERG' : r < 0.78 ? 'PAYMENT' : r < 0.84 ? 'TTDLQG' : r < 0.94 ? 'GQTTHC' : 'ZOOM';
        const x = { he, t, gio: gioStr(t), vet: hex(32), kq: 'Thành công', http: 200, loi: '', reqH: '', reqB: '', resH: '', resB: '' };
        if (he === 'KEYCLOAK') {
            const tu = new Date(t.getTime() - 11 * 60000);
            Object.assign(x, { op: nn() < 0.8 ? 'getAdminEvents' : 'getEvents', obj: `${pad(tu.getDate())}/${pad(tu.getMonth() + 1)} ${pad(tu.getHours())}:${pad(tu.getMinutes())} - ${pad(t.getHours())}:${pad(t.getMinutes())}`, pt: 'GET', nguoi: 'scheduler', ms: 10 + Math.floor(nn() * 160) });
            x.url = `http://keycloak.bpbd.local:8080/admin/realms/bpbd-portal/${x.op === 'getAdminEvents' ? 'admin-events?operationTypes=UPDATE&' : 'events?type=LOGIN&'}dateFrom=${iso(t)}&dateTo=${iso(t)}&first=0&max=500`;
            x.reqH = json({ Authorization: 'Bearer ••••••••' }); x.resH = json({ 'Content-Type': 'application/json' }); x.resB = '[]';
        } else if (he === 'MINIO') {
            const put = nn() < 0.6, duong = `bpbd/btnn/${put ? 'tiep-nhan' : 'chu-ky-nhay'}/${t.getFullYear()}/${pad(t.getMonth() + 1)}/${uuid()}.${put ? 'pdf' : 'png'}`;
            Object.assign(x, { op: put ? 'put' : 'get', obj: duong, pt: put ? 'PUT' : 'GET', nguoi: chon(CAN_BO), ms: 5 + Math.floor(nn() * 40), url: `http://minio.bpbd.local:9000/${duong}` });
            x.resH = json({ 'Content-Type': put ? 'application/xml' : 'image/png', ETag: '"' + hex(32) + '"' });
        } else if (he === 'SMTP') {
            const loi = nn() < 0.08, nhan = `nguoiyeucau${1 + Math.floor(nn() * 40)}@example.com`;
            Object.assign(x, { op: 'send', obj: nhan, pt: 'SMTP', nguoi: 'scheduler', ms: 120 + Math.floor(nn() * 600), url: 'smtp://mail.bpbd.local:587', http: '' });
            x.reqB = json({ to: nhan, subject: 'Thông báo về việc thụ lý hồ sơ yêu cầu bồi thường', attachments: 1 });
            if (loi) Object.assign(x, { kq: 'Thất bại', loi: '550 5.1.1 Recipient address rejected: User unknown' });
        } else if (he === 'GOTENBERG') {
            const ten = `${chon(MAU)}_VVBT-2026-${2100 + Math.floor(nn() * 160)}.docx`;
            Object.assign(x, { op: 'convert', obj: ten, pt: 'POST', nguoi: chon(CAN_BO), ms: 300 + Math.floor(nn() * 2200), url: 'http://gotenberg.bpbd.local:3000/forms/libreoffice/convert' });
            x.reqH = json({ 'Content-Type': 'multipart/form-data' }); x.reqB = `files: ${ten}`; x.resH = json({ 'Content-Type': 'application/pdf' });
        } else if (he === 'PAYMENT') {
            const ngay = new Date(t.getTime() - 86400000);
            Object.assign(x, { op: 'fetchStatement', obj: `${iso(ngay)} · Cổng thanh toán giả lập`, pt: 'GET', nguoi: 'scheduler', ms: 80 + Math.floor(nn() * 200), url: `https://payment-sandbox.bpbd.local/api/statements?date=${iso(ngay)}` });
            x.resH = json(HDR_JSON); x.resB = json({ date: iso(ngay), items: [] });
        } else if (he === 'TTDLQG') {
            Object.assign(x, { op: nn() < 0.5 ? 'reconcile' : 'share', obj: 'diabanhanhchinh', pt: 'POST', nguoi: chon(CAN_BO), ms: 200 + Math.floor(nn() * 900), url: 'https://api.ttdlqg.example.vn/danhmuc/diabanhanhchinh' });
            x.reqH = json({ 'Content-Type': 'application/json', Authorization: 'Bearer ••••••••' }); x.reqB = json({ maDanhMuc: 'diabanhanhchinh', tuNgay: iso(t) });
        } else if (he === 'GQTTHC') {
            const hs = `BT-2026-${1900 + Math.floor(nn() * 80)}`, loi = nn() < 0.25;
            Object.assign(x, { op: 'sendProgress', obj: `KQ-${hs}-${chon(BUOC)}-001`, pt: 'POST', nguoi: 'system', ms: 30 + Math.floor(nn() * 400), url: 'https://gqtthc.example.gov.vn/intsvc/MCLT/DongBo/QuaTrinhXuLy' });
            x.reqH = json({ 'Content-Type': 'application/json', 'X-Client-ID': 'CLIENT_BTNN', 'X-Client-Secret': '••••••••' });
            x.reqB = json({ MaHoSo: 'G15.30-' + hex(6), NguoiXuLy: 'Lãnh đạo UBND Phường Vĩnh Phúc', DonViXuLy: 'UBND Phường Vĩnh Phúc', MaTrangThai: 5, TenTrangThai: 'Yêu cầu bổ sung', TraKetQua: false, TaiLieuXuLy: [{ TenTepDinhKem: `Mau_03_BTNN_Thong_bao_yeu_cau_bo_sung_${hs}.pdf`, PhuongThucTaiFile: 'URL', DuongDanFile: 'https://bpbd.example.gov.vn/bpbd/api/share/v1/gqtthc/MCLT/TepKetQua/' + uuid() + '?token=••••••••', LoaiDuLieu: 'pdf' }] });
            x.resH = json(HDR_JSON);
            if (loi) Object.assign(x, { kq: 'Thất bại', http: 404, loi: 'HTTP 404 HOSO_NOT_FOUND', vet: '', resB: json({ code: 'HOSO_NOT_FOUND', message: 'Không tìm thấy hồ sơ' }) });
            else x.resB = json({ code: 'SUCCESS', RequestID: uuid() });
        } else {
            const id = String(8 + Math.floor(nn() * 2)) + hex(10).replace(/[a-f]/g, '7'), op = chon(['createMeeting', 'updateMeeting', 'deleteMeeting']);
            Object.assign(x, { op, obj: op === 'createMeeting' ? 'Họp giao ban công tác bồi thường nhà nước tháng 12' : id, pt: op === 'createMeeting' ? 'POST' : op === 'updateMeeting' ? 'PATCH' : 'DELETE', nguoi: chon(CAN_BO), ms: 300 + Math.floor(nn() * 800), url: op === 'createMeeting' ? 'https://api.zoom.us/v2/users/me/meetings' : `https://api.zoom.us/v2/meetings/${id}` });
            x.reqH = json({ Authorization: 'Bearer ••••••••', 'Content-Type': 'application/json' }); x.resH = json(HDR_JSON);
            if (op !== 'createMeeting' && nn() < 0.4) Object.assign(x, { kq: 'Thất bại', http: 404, loi: `HTTP 404 {"code":3001,"message":"Meeting does not exist: ${id}."}`, resB: json({ code: 3001, message: `Meeting does not exist: ${id}.` }) });
        }
        return x;
    }
    const LUOT = (function () {
        const ds = []; let t = new Date(); t.setSeconds(0, 0);
        for (let i = 0; i < 180; i++) {
            const x = taoLuot(new Date(t));
            ds.push(x);
            // Hai lời gọi KEYCLOAK cùng một lượt chạy tiến trình dùng chung Mã truy vết, giống dữ liệu Dev
            if (x.he === 'KEYCLOAK' && nn() < 0.5) { const y = Object.assign({}, x, { ms: 10 + Math.floor(nn() * 160) }); ds.push(y); }
            t = new Date(t.getTime() - (10 + Math.floor(nn() * 50)) * 60000);
        }
        ds.forEach((x, i) => x.id = i + 1);
        return ds;
    })();

    /* ------------------------------------------------------------ MH01 - Danh sách */
    $('#nkLocHT').innerHTML = '<option value="">-- Tất cả --</option>' + HE_THONG.map(h => `<option>${h}</option>`).join('');
    $$('[data-thu-gon-loc]').forEach(b => b.addEventListener('click', () => {
        const thu = b.closest('.loc').classList.toggle('loc-thu');
        b.innerHTML = thu ? '<i class="fa-solid fa-chevron-down"></i> Mở rộng' : '<i class="fa-solid fa-chevron-up"></i> Thu gọn';
    }));
    const luoi = UI.luoi({
        bang: '#bangNhatKy', kichThuoc: 20, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', soNutThaoTac: 1,
        cot: [{ hien: (d, stt) => stt }, { hien: d => `<span class="nowrap">${esc(d.gio)}</span>` }, { hien: d => esc(d.he) }, { hien: d => esc(d.op) },
            { hien: d => `<span class="doi-tuong" title="${esc(d.obj)}">${esc(d.obj)}</span>` },
            { hien: d => `<span class="badge ${d.kq === 'Thành công' ? 'badge-success' : 'badge-danger'}">${d.kq}</span>` },
            { hien: d => `<span class="canh-phai">${d.ms} ms</span>` }, { hien: d => esc(d.nguoi) },
            { hien: d => d.vet ? `<a class="ma-vet" title="${esc(d.vet)}" data-vet="${esc(d.vet)}">${esc(d.vet)}</a>` : '—' }],
        thaoTac: d => UI.nutThaoTac('xem-tep', { title: 'Xem', data: { act: 'xem', id: d.id } }),
        sauKhiVe: () => {
            $$('#bangNhatKy [data-act]').forEach(b => b.onclick = e => { e.stopPropagation(); xem(LUOT.find(x => x.id === +b.dataset.id)); });
            $$('#bangNhatKy [data-vet]').forEach(a => a.onclick = e => { e.preventDefault(); $('#nkLocVet').value = a.dataset.vet; tim(); });
        }
    });
    function tim() {
        const tu = $('#nkLocTu'), den = $('#nkLocDen');
        UI.xoaLoi(tu); UI.xoaLoi(den);
        let ok = true;
        [tu, den].forEach(el => { if (el.value.trim() && !UI.ngayHopLe(el.value.trim())) { UI.baoLoi(el, 'Ngày không hợp lệ (dd/mm/yyyy)'); ok = false; } });
        if (ok && tu.value && den.value && soNgay(tu.value) > soNgay(den.value)) { UI.baoLoi(den, 'Từ ngày không được lớn hơn Đến ngày'); ok = false; }
        if (!ok) return;
        const vet = $('#nkLocVet').value.trim().toLowerCase(), op = $('#nkLocTT2').value.trim().toLowerCase(), obj = $('#nkLocDT').value.trim().toLowerCase(), he = $('#nkLocHT').value, kq = $('#nkLocKQ').value;
        luoi.datDuLieu(LUOT.filter(x => (!vet || x.vet.toLowerCase().includes(vet)) && (!op || x.op.toLowerCase().includes(op)) && (!obj || x.obj.toLowerCase().includes(obj)) && (!he || x.he === he) && (!kq || x.kq === kq)
            && (!tu.value || soNgay(x.gio) >= soNgay(tu.value)) && (!den.value || soNgay(x.gio) <= soNgay(den.value))).sort((a, b) => b.t - a.t));
    }
    $('#nkTim').onclick = tim;
    $('#nkXoaLoc').onclick = () => { ['#nkLocVet', '#nkLocTT2', '#nkLocDT', '#nkLocHT', '#nkLocKQ'].forEach(s => $(s).value = ''); ['#nkLocTu', '#nkLocDen'].forEach(s => { const el = $(s); if (el._flatpickr) el._flatpickr.clear(); el.value = ''; UI.xoaLoi(el); }); tim(); };
    ['#nkLocVet', '#nkLocTT2', '#nkLocDT'].forEach(s => $(s).addEventListener('keydown', e => { if (e.key === 'Enter') tim(); }));

    /* ------------------------------------------------------------ MH02 - Popup Chi tiết lời gọi ra ngoài */
    const trong = '<div class="trong-tab"><i class="fa-regular fa-folder-open"></i>Lượt gọi này không có dữ liệu ở phần trên</div>';
    const khoi = s => s ? `<pre class="khoi-json">${esc(s)}</pre>` : trong;
    function xem(x) {
        if (!x) return;
        $('#ctThan').innerHTML = `<table class="bang-nhan"><colgroup><col class="n"><col class="v"><col class="n"><col class="v"><col class="n"><col class="v"></colgroup><tbody>
            <tr><th>Thời điểm gọi</th><td>${esc(x.gio)}</td><th>Hệ thống</th><td>${esc(x.he)}</td><th>Thao tác</th><td>${esc(x.op)}</td></tr>
            <tr><th>Thời gian</th><td>${x.ms} ms</td><th>Trạng thái</th><td><span class="badge ${x.kq === 'Thành công' ? 'badge-success' : 'badge-danger'}">${x.kq}</span></td><th>Mã HTTP</th><td>${x.http || '—'}</td></tr>
            <tr><th>Đối tượng</th><td colspan="5">${esc(x.obj)}</td></tr>
            <tr><th>Đường dẫn gọi</th><td colspan="5"><span class="ma-vet">${esc(x.url)}</span><button type="button" class="nut-chep-nho" id="ctChep" title="Sao chép" aria-label="Sao chép đường dẫn gọi"><i class="fa-regular fa-copy"></i></button></td></tr>
            <tr><th>Phương thức</th><td>${esc(x.pt)}</td><th>Người gọi</th><td>${esc(x.nguoi)}</td><th>Mã truy vết</th><td>${x.vet ? `<span class="ma-vet">${esc(x.vet)}</span>` : '—'}</td></tr>
            <tr><th>Thông báo lỗi</th><td colspan="5">${x.loi ? `<span class="thong-bao-loi">${esc(x.loi)}</span>` : '—'}</td></tr></tbody></table>`;
        $('#ktReqH').innerHTML = khoi(x.reqH); $('#ktReqB').innerHTML = khoi(x.reqB); $('#ktResH').innerHTML = khoi(x.resH); $('#ktResB').innerHTML = khoi(x.resB);
        UI.chonTab('kt', 'reqB');
        const c = $('#ctChep');
        c.onclick = () => { try { navigator.clipboard.writeText(x.url); } catch (e) { /* bỏ qua */ } c.innerHTML = '<i class="fa-solid fa-check"></i>'; c.title = 'Đã sao chép'; setTimeout(() => { c.innerHTML = '<i class="fa-regular fa-copy"></i>'; c.title = 'Sao chép'; }, 2000); };
        UI.mo('ppChiTiet');
    }

    tim();
    window.NKTH = { xem: i => xem(LUOT[i || 0]), xemLoi: () => xem(LUOT.find(x => x.kq === 'Thất bại' && x.he === 'GQTTHC') || LUOT.find(x => x.kq === 'Thất bại')), luot: LUOT };
})();
