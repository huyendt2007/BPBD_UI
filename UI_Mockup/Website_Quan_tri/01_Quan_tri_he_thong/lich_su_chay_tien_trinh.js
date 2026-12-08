/*
 * Lịch sử chạy tiến trình (Quản trị hệ thống > Tích hợp và đồng bộ) - mockup theo giao diện môi trường Dev ngày 07/12/2026.
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Lich_su_chay_tien_trinh.md (MH01).
 * Dữ liệu mẫu sinh lùi từ thời điểm mở trang: tiến trình chạy mỗi phút, mỗi 5 phút và hằng ngày theo lịch cron của Quản lý cấu hình.
 */
(function () {
    'use strict';
    const $ = (s, g) => (g || document).querySelector(s);
    const $$ = (s, g) => Array.from((g || document).querySelectorAll(s));
    const esc = UI.esc;
    const pad = n => String(n).padStart(2, '0');
    const ngayStr = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    const gioStr = d => `${ngayStr(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const gioGiay = d => `${gioStr(d)}:${pad(d.getSeconds())}`;
    const soNgay = s => { const [d, m, y] = String(s).split(' ')[0].split('/').map(Number); return new Date(y, m - 1, d).getTime(); };
    let hat = 1207;
    const nn = () => { hat = (hat * 1103515245 + 12345) % 2147483648; return hat / 2147483648; };
    const hex = n => { let s = ''; for (let i = 0; i < n; i++) s += '0123456789abcdef'[Math.floor(nn() * 16)]; return s; };
    const POD = ['a41f7c20b9d3#1', '5be08d61f2a4#1'];

    // Tiến trình có lượt chạy (tên hiển thị như Dev; mã theo Cấu hình quản lý tiến trình tự động)
    const TIEN_TRINH = [
        { ma: 'JOB_DOI_SOAT', ten: 'Đối soát giao dịch thanh toán', gio: [1, 0] },
        { ma: 'JOB_DONG_BO_KHOA_TK', ten: 'Đồng bộ trạng thái tài khoản từ Keycloak', phut: 1 },
        { ma: 'JOB_DONG_BO_MFA', ten: 'Đồng bộ xác thực đa nhân tố (MFA) sang Keycloak', gio: [1, 30] },
        { ma: 'JOB_DON_NHAT_KY', ten: 'Dọn nhật ký gọi hệ thống ngoài', gio: [3, 45] },
        { ma: 'JOB_GUI_EMAIL', ten: 'Đẩy hàng đợi email', phut: 1 },
        { ma: 'JOB_GUI_KET_QUA_DVC', ten: 'Gửi kết quả xử lý hồ sơ về Dịch vụ công quốc gia', phut: 1 },
        { ma: 'JOB_NHAN_HO_SO_DVC', ten: 'Chuyển hồ sơ Yêu cầu bồi thường từ Dịch vụ công vào màn Tiếp nhận', phut: 1 },
        { ma: 'JOB_NHAT_KY_DANG_NHAP', ten: 'Đồng bộ nhật ký đăng nhập từ Keycloak', phut: 5 },
        { ma: 'JOB_PHAN_VUNG_API_LOG', ten: 'Tạo và dọn phân vùng nhật ký gọi API', gio: [0, 40] },
        { ma: 'JOB_PHAN_VUNG_AUDIT', ten: 'Tạo và dọn phân vùng nhật ký kiểm toán', gio: [0, 55] }
    ];
    const TEN = Object.fromEntries(TIEN_TRINH.map(t => [t.ma, t.ten]));

    function thamSoKetQua(ma, bd) {
        const truoc = p => gioGiay(new Date(bd.getTime() - p * 60000)).replace(/:\d\d$/, ':00');
        const hom = new Date(bd.getTime() - 86400000);
        switch (ma) {
            case 'JOB_GUI_EMAIL': { const n = nn() < 0.1 ? 1 + Math.floor(nn() * 3) : 0; return ['soThuMoiLuot=50', n ? `Gửi ${n} thư: ${n} thành công, 0 lỗi` : 'Hàng đợi rỗng']; }
            case 'JOB_NHAN_HO_SO_DVC': { const n = nn() < 0.03 ? 1 : 0; return ['kichThuocLo=20', n ? 'Chuyển 1 hồ sơ vào màn Tiếp nhận' : 'Không có hồ sơ chờ chuyển']; }
            case 'JOB_GUI_KET_QUA_DVC': { const n = nn() < 0.05 ? 1 : 0; return ['kichThuocLo=20, daDenHan=' + n + ', boQua=0', `Gửi ${n} bản tin: ${n} thành công, 0 chờ gửi lại, 0 lỗi`]; }
            case 'JOB_DONG_BO_KHOA_TK': return [`tuNgay=${truoc(11)}, denNgay=${truoc(0)}, soPhutChongLan=10`, 'Lấy 0 thay đổi tài khoản: cập nhật 0, bỏ qua 0'];
            case 'JOB_NHAT_KY_DANG_NHAP': { const a = 120 + Math.floor(nn() * 200), b = Math.floor(a * 0.45); return [`tuNgay=${truoc(20)}, denNgay=${truoc(0)}, soPhutChongLan=10, tranSoBanGhi=1000`, `Lấy ${a} sự kiện: thêm mới ${b}, đã có ${a - b}`]; }
            case 'JOB_DOI_SOAT': return [`ngayDoiSoat=${ngayStr(hom)}, nguon=Cổng thanh toán giả lập, giaLap=true`, '0 dòng sao kê, 0 khoản lệch mới, nguồn Cổng thanh toán giả lập (GIẢ LẬP)'];
            case 'JOB_DONG_BO_MFA': return ['soTaiKhoan=2', 'Đặt MFA cho 2 tài khoản'];
            case 'JOB_DON_NHAT_KY': return ['soNgayGiu=90, soNgayGiuLuotChay=30', `Dọn 0 dòng nhật ký gọi ngoài (bỏ 0 phân vùng, 0 dòng), ${7000 + Math.floor(nn() * 900)} dòng lịch sử chạy`];
            case 'JOB_PHAN_VUNG_API_LOG': return ['', 'Đã có phân vùng đến hết tháng sau, bỏ 0 phân vùng quá hạn'];
            default: return ['', 'Đã có phân vùng đến hết tháng sau, bỏ 0 phân vùng quá hạn'];
        }
    }
    function taoLuot(ma, bd, them) {
        const [ts, kq] = thamSoKetQua(ma, bd);
        const giay = ma === 'JOB_DON_NHAT_KY' ? 0.1 : ma === 'JOB_NHAT_KY_DANG_NHAP' ? 0.3 + nn() * 0.3 : ma === 'JOB_DONG_BO_MFA' ? 0.3 : nn() < 0.9 ? 0 : 0.1;
        const kt = new Date(bd.getTime() + Math.round(giay * 1000));
        return Object.assign({ ma, bd, bdStr: gioStr(bd), kt: gioStr(kt), tg: giay.toFixed(1) + 's', tt: 'Thành công', nguoi: '', pod: bd.getHours() < 9 ? POD[1] : POD[0], ts, vet: hex(32), kq }, them || {});
    }
    const LUOT = (function () {
        const ds = [], bayGio = new Date(); bayGio.setSeconds(0, 0);
        const dau = new Date(); dau.setHours(0, 0, 0, 0); dau.setDate(dau.getDate() - 3);
        for (let t = new Date(dau); t <= bayGio; t = new Date(t.getTime() + 60000)) {
            const phut = t.getHours() * 60 + t.getMinutes();
            TIEN_TRINH.forEach(j => {
                if (j.phut ? phut % j.phut === 0 : (t.getHours() === j.gio[0] && t.getMinutes() === j.gio[1])) {
                    const bd = new Date(t.getTime() + (j.phut === 1 ? 2000 + Math.floor(nn() * 900) : 1000));
                    ds.push(taoLuot(j.ma, bd));
                }
            });
        }
        // Lượt Hỏng, lượt chạy thủ công và lượt Đang chạy để thấy đủ trạng thái
        const homQua = new Date(bayGio); homQua.setDate(homQua.getDate() - 1); homQua.setHours(10, 17, 2, 0);
        ds.push(taoLuot('JOB_GUI_KET_QUA_DVC', homQua, { tt: 'Hỏng', tg: '30.1s', kt: gioStr(new Date(homQua.getTime() + 30100)), kq: 'Không kết nối được Dịch vụ công quốc gia: Read timed out (30000 ms). Các bản tin chuyển Đang gửi lại.' }));
        const homKia = new Date(bayGio); homKia.setDate(homKia.getDate() - 2); homKia.setHours(14, 3, 1, 0);
        ds.push(taoLuot('JOB_NHAN_HO_SO_DVC', homKia, { tt: 'Hỏng', tg: '0.4s', kq: 'Hồ sơ G22.99-261205-001503 thiếu Cơ quan giải quyết bồi thường, bỏ qua và ghi lỗi; 0 hồ sơ được chuyển.' }));
        const thuCong = new Date(bayGio); thuCong.setHours(Math.max(0, bayGio.getHours() - 2), 12, 40, 0);
        ds.push(taoLuot('JOB_GUI_KET_QUA_DVC', thuCong, { nguoi: 'Nguyễn Văn Hùng', tg: '1.2s', kt: gioStr(new Date(thuCong.getTime() + 1200)), ts: 'kichThuocLo=20, daDenHan=3, boQua=0', kq: 'Gửi 3 bản tin: 3 thành công, 0 chờ gửi lại, 0 lỗi' }));
        const dangChay = new Date(bayGio.getTime() + 2500);
        ds.push(taoLuot('JOB_NHAT_KY_DANG_NHAP', dangChay, { tt: 'Đang chạy', kt: '', tg: '0.0s', kq: '' }));
        return ds;
    })();

    /* ------------------------------------------------------------ MH01 - Danh sách lượt chạy */
    $('#lsLocTT').innerHTML = '<option value="">-- Tất cả --</option>' + TIEN_TRINH.map(t => `<option value="${t.ma}">${esc(t.ten)}</option>`).join('');
    $$('[data-thu-gon-loc]').forEach(b => b.addEventListener('click', () => {
        const thu = b.closest('.loc').classList.toggle('loc-thu');
        b.innerHTML = thu ? '<i class="fa-solid fa-chevron-down"></i> Mở rộng' : '<i class="fa-solid fa-chevron-up"></i> Thu gọn';
    }));
    const TT_BADGE = { 'Thành công': 'badge-success', 'Hỏng': 'badge-danger', 'Đang chạy': 'badge-warning' };
    const luoi = UI.luoi({
        bang: '#bangLuot', kichThuoc: 10, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.',
        cot: [{ hien: (d, stt) => stt }, { hien: d => `${esc(TEN[d.ma])}<span class="dong-phu ma-tt">${esc(d.ma)}</span>` },
            { hien: d => `<span class="nowrap">${esc(d.bdStr)}</span>` }, { hien: d => d.tt === 'Đang chạy' ? '<span class="text-muted">Chưa xong</span>' : `<span class="nowrap">${esc(d.kt)}</span>` },
            { hien: d => `<span class="canh-phai">${esc(d.tg)}</span>` }, { hien: d => `<span class="badge ${TT_BADGE[d.tt]}">${esc(d.tt)}</span>` },
            { hien: d => `${d.nguoi ? `<span class="badge badge-nguoi">${esc(d.nguoi)}</span>` : '<span class="badge badge-secondary">Theo lịch</span>'}<span class="dong-phu">${esc(d.pod)}</span>` },
            { hien: d => d.ts ? `<span class="tham-so" title="${esc(d.ts)}">${esc(d.ts)}</span>` : '—' },
            { hien: d => `<span class="vet">${esc(d.vet)}<button type="button" class="nut-chep-nho" title="Sao chép" aria-label="Sao chép mã truy vết" data-chep="${esc(d.vet)}"><i class="fa-regular fa-copy"></i></button></span>` },
            { hien: d => d.tt === 'Hỏng' ? `<span class="kq-hong">${esc(d.kq)}</span>` : (esc(d.kq) || '—') }],
        sauKhiVe: () => $$('#bangLuot [data-chep]').forEach(b => b.onclick = () => {
            try { navigator.clipboard.writeText(b.dataset.chep); } catch (e) { /* bỏ qua */ }
            b.innerHTML = '<i class="fa-solid fa-check"></i>'; b.title = 'Đã sao chép';
            setTimeout(() => { b.innerHTML = '<i class="fa-regular fa-copy"></i>'; b.title = 'Sao chép'; }, 2000);
        })
    });
    function datMacDinh() {
        const h = new Date(), tu = new Date(); tu.setDate(tu.getDate() - 3);
        [['#lsLocTu', ngayStr(tu)], ['#lsLocDen', ngayStr(h)]].forEach(([s, v]) => { const el = $(s); if (el._flatpickr) el._flatpickr.setDate(v, false, 'd/m/Y'); el.value = v; UI.xoaLoi(el); });
        ['#lsLocTT', '#lsLocKQ', '#lsLocNguon'].forEach(s => $(s).value = '');
    }
    function tim() {
        const tu = $('#lsLocTu'), den = $('#lsLocDen');
        UI.xoaLoi(tu); UI.xoaLoi(den);
        let ok = true;
        [tu, den].forEach(el => { if (el.value.trim() && !UI.ngayHopLe(el.value.trim())) { UI.baoLoi(el, 'Ngày không hợp lệ (dd/mm/yyyy)'); ok = false; } });
        if (ok && tu.value && den.value && soNgay(tu.value) > soNgay(den.value)) { UI.baoLoi(den, 'Từ ngày không được lớn hơn Đến ngày'); ok = false; }
        if (!ok) return;
        const ma = $('#lsLocTT').value, tt = $('#lsLocKQ').value, nguon = $('#lsLocNguon').value;
        luoi.datDuLieu(LUOT.filter(x => (!ma || x.ma === ma) && (!tt || x.tt === tt) && (!nguon || (nguon === 'Chạy thủ công') === !!x.nguoi)
            && (!tu.value || soNgay(x.bdStr) >= soNgay(tu.value)) && (!den.value || soNgay(x.bdStr) <= soNgay(den.value))).sort((a, b) => b.bd - a.bd));
    }
    $('#lsTim').onclick = tim;
    $('#lsXoaLoc').onclick = () => { datMacDinh(); tim(); };
    setTimeout(() => { datMacDinh(); tim(); }, 0);
    window.LSTT = { loc: (ma, tt, nguon) => { if (ma != null) $('#lsLocTT').value = ma; if (tt != null) $('#lsLocKQ').value = tt; if (nguon != null) $('#lsLocNguon').value = nguon; tim(); }, luot: LUOT };
})();
