/*
 * Quản lý lịch làm việc (Quản trị hệ thống) - hành vi riêng của trang quan_ly_lich_lam_viec.html.
 * Dựng ngày 07/12/2026 theo màn Dev /system/work-calendars; SRS Quan_ly_lich_lam_viec.md.
 * LLV-2026 (11 dòng ngày nghỉ, lễ, bù) và LLV-2027 (6 dòng) theo Dev; các lịch khác là dữ liệu mẫu.
 * Thêm, sửa, xóa chạy giả lập trên bộ nhớ và localStorage của trang.
 */
(function () {
    'use strict';
    const $ = (s, g) => (g || document).querySelector(s);
    const $$ = (s, g) => Array.from((g || document).querySelectorAll(s));
    const esc = UI.esc;
    const KHOA = 'qtht-lich-lam-viec-v1';
    const MSG_RONG = 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.';   // [MSG-INF-SYS-001]
    const MSG_BAT_BUOC = 'Đây là trường bắt buộc';                                 // [MSG-ERR-VAL-001]
    const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
    const GIO_MAC_DINH = { sTu: '08:00', sDen: '12:00', cTu: '13:00', cDen: '17:00' };
    const tuanChuan = (soNgay) => THU.map((t, i) => i < (soNgay || 5) ? Object.assign({ lam: true }, GIO_MAC_DINH) : { lam: false, sTu: '', sDen: '', cTu: '', cDen: '' });

    /* ------------------------------------------------------------ Dữ liệu mẫu */
    const N = (ten, loai, tu, den, buoi) => ({ ten, loai: loai || 'Nghỉ lễ', buoi: buoi || 'Cả ngày', tu, den: den || tu });
    function duLieuGoc() {
        const t6 = tuanChuan(5); t6[5] = { lam: true, sTu: '08:00', sDen: '12:00', cTu: '', cDen: '' };
        return [
            { id: 1, ma: 'LLV-2027', ten: 'Lịch làm việc năm 2027', nam: 2027, moTa: 'Khung giờ hành chính mặc định. Ngày nghỉ lễ cần khai bổ sung theo công bố hằng năm.', tt: 'Đang hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2027'), N('Tết Nguyên đán Đinh Mùi', 'Nghỉ lễ', '05/02/2027', '11/02/2027'), N('Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '16/04/2027'),
                N('Ngày Chiến thắng 30/4', 'Nghỉ lễ', '30/04/2027'), N('Ngày Quốc tế Lao động 1/5', 'Nghỉ lễ', '01/05/2027'), N('Quốc khánh 2/9', 'Nghỉ lễ', '02/09/2027', '03/09/2027')] },
            { id: 2, ma: 'LLV-2026', ten: 'Lịch làm việc năm 2026', nam: 2026, moTa: 'Khung giờ hành chính mặc định. Ngày nghỉ lễ cần khai bổ sung theo công bố hằng năm.', tt: 'Đang hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2026'), N('Nghỉ hoán đổi Tết Dương lịch', 'Nghỉ lễ', '02/01/2026'), N('Làm bù nghỉ Tết Dương lịch', 'Làm bù', '10/01/2026'),
                N('Tết Nguyên đán Bính Ngọ', 'Nghỉ lễ', '16/02/2026', '20/02/2026'), N('Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '26/04/2026'), N('Nghỉ bù Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '27/04/2026'),
                N('Ngày Chiến thắng 30/4', 'Nghỉ lễ', '30/04/2026'), N('Ngày Quốc tế Lao động 1/5', 'Nghỉ lễ', '01/05/2026'), N('Làm bù nghỉ Quốc khánh', 'Làm bù', '22/08/2026'),
                N('Nghỉ hoán đổi Quốc khánh', 'Nghỉ lễ', '31/08/2026'), N('Quốc khánh 2/9', 'Nghỉ lễ', '01/09/2026', '02/09/2026')] },
            { id: 3, ma: 'LLV-2026-DT', ten: 'Lịch làm việc năm 2026 (bản dự thảo)', nam: 2026, moTa: 'Bản dự thảo trước khi có thông báo nghỉ Tết Nguyên đán chính thức.', tt: 'Ngừng hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2026'), N('Tết Nguyên đán Bính Ngọ', 'Nghỉ lễ', '16/02/2026', '20/02/2026'), N('Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '26/04/2026')] },
            { id: 4, ma: 'LLV-2025', ten: 'Lịch làm việc năm 2025', nam: 2025, moTa: 'Theo thông báo nghỉ lễ, Tết năm 2025.', tt: 'Đang hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2025'), N('Tết Nguyên đán Ất Tỵ', 'Nghỉ lễ', '25/01/2025', '02/02/2025'), N('Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '07/04/2025'),
                N('Ngày Chiến thắng 30/4 và Quốc tế Lao động 1/5', 'Nghỉ lễ', '30/04/2025', '01/05/2025'), N('Quốc khánh 2/9', 'Nghỉ lễ', '01/09/2025', '02/09/2025')] },
            { id: 5, ma: 'LLV-2025-T7', ten: 'Lịch làm việc có buổi sáng thứ Bảy năm 2025', nam: 2025, moTa: 'Phương án làm việc sáng thứ Bảy, không áp dụng.', tt: 'Ngừng hoạt động', tuan: t6, nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2025'), N('Tết Nguyên đán Ất Tỵ', 'Nghỉ lễ', '25/01/2025', '02/02/2025')] },
            { id: 6, ma: 'LLV-2024', ten: 'Lịch làm việc năm 2024', nam: 2024, moTa: 'Theo thông báo nghỉ lễ, Tết năm 2024.', tt: 'Đang hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2024'), N('Tết Nguyên đán Giáp Thìn', 'Nghỉ lễ', '08/02/2024', '14/02/2024'), N('Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '18/04/2024'),
                N('Làm bù nghỉ 30/4', 'Làm bù', '04/05/2024'), N('Ngày Chiến thắng 30/4 và Quốc tế Lao động 1/5', 'Nghỉ lễ', '29/04/2024', '01/05/2024'), N('Quốc khánh 2/9', 'Nghỉ lễ', '02/09/2024', '03/09/2024')] },
            { id: 7, ma: 'LLV-2023', ten: 'Lịch làm việc năm 2023', nam: 2023, moTa: '', tt: 'Đang hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '02/01/2023'), N('Tết Nguyên đán Quý Mão', 'Nghỉ lễ', '20/01/2023', '26/01/2023'), N('Giỗ Tổ Hùng Vương', 'Nghỉ lễ', '29/04/2023'),
                N('Ngày Chiến thắng 30/4 và Quốc tế Lao động 1/5', 'Nghỉ lễ', '30/04/2023', '03/05/2023'), N('Quốc khánh 2/9', 'Nghỉ lễ', '01/09/2023', '04/09/2023')] },
            { id: 8, ma: 'LLV-2022', ten: 'Lịch làm việc năm 2022', nam: 2022, moTa: '', tt: 'Ngừng hoạt động', tuan: tuanChuan(5), nghi: [
                N('Tết Dương lịch', 'Nghỉ lễ', '01/01/2022', '03/01/2022'), N('Tết Nguyên đán Nhâm Dần', 'Nghỉ lễ', '29/01/2022', '06/02/2022')] }
        ];
    }
    let ds;
    try { ds = JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) { ds = null; }
    if (!Array.isArray(ds) || !ds.length) ds = duLieuGoc();
    const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) { /* bỏ qua: vẫn chạy trên bộ nhớ */ } };
    const sapXep = () => ds.sort((a, b) => b.nam - a.nam || (a.tt === b.tt ? 0 : a.tt === 'Đang hoạt động' ? -1 : 1) || a.ma.localeCompare(b.ma));

    /* ------------------------------------------------------------ Tiện ích ngày */
    const doc = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); return m && UI.ngayHopLe(s) ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
    function soNgay(n) {
        const a = doc(n.tu), b = doc(n.den);
        if (!a || !b || b < a) return '';
        const d = Math.round((b - a) / 86400000) + 1;
        return n.buoi === 'Cả ngày' ? String(d) : String(d * 0.5).replace('.', ',');
    }
    const ngayLamTuan = l => l.tuan.filter(t => t.lam).length;

    /* ------------------------------------------------------------ Ô chọn năm (dạng lưới 12 năm như Dev) */
    function ganONam(wrap, khiDoi) {
        const inp = $('input', wrap), pop = document.createElement('div');
        pop.className = 'nam-pop'; wrap.appendChild(pop);
        let goc = 2020;
        const ve = () => {
            pop.innerHTML = `<div class="nam-pop-dau"><button type="button" data-lui title="10 năm trước">&laquo;</button><span>${goc}-${goc + 9}</span><button type="button" data-toi title="10 năm sau">&raquo;</button></div>
                <div class="nam-luoi">${Array.from({ length: 12 }, (_, i) => goc - 1 + i).map((n, i) => `<button type="button" data-nam="${n}" class="${i === 0 || i === 11 ? 'ngoai' : ''}${String(n) === inp.value ? ' chon' : ''}">${n}</button>`).join('')}</div>`;
        };
        inp.addEventListener('click', () => { goc = Math.floor((Number(inp.value) || new Date().getFullYear()) / 10) * 10; ve(); pop.classList.toggle('open'); });
        pop.addEventListener('mousedown', e => {
            e.preventDefault();
            const b = e.target.closest('button'); if (!b) return;
            if (b.hasAttribute('data-lui')) { goc -= 10; ve(); return; }
            if (b.hasAttribute('data-toi')) { goc += 10; ve(); return; }
            const cu = inp.value; dat(b.dataset.nam); pop.classList.remove('open'); UI.xoaLoi(inp); khiDoi && khiDoi(cu);
        });
        document.addEventListener('mousedown', e => { if (!wrap.contains(e.target)) pop.classList.remove('open'); });
        $('.xoa-nam', wrap).addEventListener('click', () => { const cu = inp.value; dat(''); khiDoi && khiDoi(cu); });
        function dat(v) { inp.value = v || ''; wrap.classList.toggle('co-gia-tri', !!v); $('.xoa-nam', wrap).style.setProperty('display', v ? 'block' : 'none', 'important'); }
        dat(inp.value);
        return { dat, lay: () => inp.value };
    }

    /* ------------------------------------------------------------ Khối điều kiện tìm kiếm thu gọn được */
    $$('[data-thu-gon-loc]').forEach(b => b.onclick = () => {
        const k = b.closest('.loc'); const thu = k.classList.toggle('loc-thu');
        b.innerHTML = thu ? '<i class="fa-solid fa-chevron-down"></i> Mở rộng' : '<i class="fa-solid fa-chevron-up"></i> Thu gọn';
    });

    /* ------------------------------------------------------------ MH01 - Danh sách lịch làm việc */
    const locNam = ganONam($('[data-o-nam]'));
    let loc = { ma: '', ten: '', nam: '', tt: '' };
    const khop = (a, b) => !b || String(a || '').toLowerCase().includes(b.trim().toLowerCase());
    const trongLoc = d => khop(d.ma, loc.ma) && khop(d.ten, loc.ten) && (!loc.nam || String(d.nam) === loc.nam) && (!loc.tt || d.tt === loc.tt);
    sapXep();
    const luoi = UI.luoi({
        bang: '#bangLich', duLieu: ds, kichThuoc: 20, rong: MSG_RONG, locBoi: trongLoc, soNutThaoTac: 2,
        cot: [
            { hien: (d, stt) => stt },
            { hien: d => esc(d.ma) },
            { hien: d => esc(d.ten) },
            { hien: d => d.nam },
            { hien: d => ngayLamTuan(d) + ' ngày/tuần' },
            { hien: d => d.nghi.length },
            { hien: d => `<span class="badge ${d.tt === 'Đang hoạt động' ? 'badge-success' : 'badge-secondary'}">${d.tt}</span>` }
        ],
        thaoTac: d => UI.nutThaoTac('cap-nhat', { title: 'Sửa', data: { sua: d.id } }) + UI.nutThaoTac('xoa', { data: { xoa: d.id } }),
        sauKhiVe: () => {
            const b = $('#bangLich');
            $$('tbody tr', b).forEach(tr => { if (tr.cells.length > 6) { tr.cells[3].classList.add('text-center'); tr.cells[4].classList.add('text-right'); tr.cells[5].classList.add('text-right'); tr.cells[6].classList.add('text-center'); } });
            $$('[data-sua]', b).forEach(n => n.onclick = () => moLich(ds.find(x => x.id === +n.dataset.sua)));
            $$('[data-xoa]', b).forEach(n => n.onclick = () => xoaLich(ds.find(x => x.id === +n.dataset.xoa)));
        }
    });
    const veLai = () => { sapXep(); luoi.ve(); };
    $('#btnTim').onclick = () => { loc = { ma: $('#locMa').value.trim(), ten: $('#locTen').value.trim(), nam: locNam.lay(), tt: $('#locTT').value }; luoi.veLai(); };
    $('#btnXoaLoc').onclick = () => { $('#locMa').value = ''; $('#locTen').value = ''; locNam.dat(''); $('#locTT').value = ''; loc = { ma: '', ten: '', nam: '', tt: '' }; luoi.veLai(); };
    [$('#locMa'), $('#locTen')].forEach(o => o.addEventListener('keydown', e => { if (e.key === 'Enter') $('#btnTim').click(); }));

    /* ------------------------------------------------------------ MH02 - Popup Thêm mới / Cấu hình lịch làm việc */
    let dangSua = null, tuan = [], nghi = [], trangNghi = 1, coNghi = 10;
    const namPP = ganONam($('[data-o-nam-pp]'), cu => {
        // Thêm mới: Mã và Tên đang theo mẫu của năm cũ thì đổi theo năm mới
        if (dangSua) return;
        const moi = namPP.lay();
        if ($('#lMa').value === 'LLV-' + cu) $('#lMa').value = moi ? 'LLV-' + moi : '';
        if ($('#lTen').value === 'Lịch làm việc năm ' + cu) $('#lTen').value = moi ? 'Lịch làm việc năm ' + moi : '';
    });
    const gioPicker = el => { if (window.flatpickr && !el._fp) { el._fp = 1; flatpickr(el, { enableTime: true, noCalendar: true, dateFormat: 'H:i', time_24hr: true, allowInput: true, onChange: () => el.dispatchEvent(new Event('change')) }); } };

    function veTuan() {
        const o = (i, k, ph) => `<div class="input-icon"><input class="form-control" data-gio="${i}:${k}" value="${esc(tuan[i][k])}" placeholder="${ph}"><i class="fa-regular fa-clock"></i></div>`;
        const buoi = (i, a, b) => `<div class="buoi">${o(i, a, 'Chọn thời gian')}<span class="mui-ten">&rarr;</span>${o(i, b, 'Chọn thời gian')}<button type="button" class="bo-buoi" data-admin-icon-normalized="1" title="Bỏ buổi làm việc này" aria-label="Bỏ buổi làm việc này" data-bo="${i}:${a}:${b}"><i class="fa-solid fa-xmark"></i></button></div><div class="loi-dong" data-loi-buoi="${i}:${a}"></div>`;
        $('#bangTuan tbody').innerHTML = THU.map((t, i) => `<tr>
            <td>${t}</td>
            <td class="c-giua"><input type="checkbox" data-lam="${i}"${tuan[i].lam ? ' checked' : ''} aria-label="Làm việc ${t}"></td>
            <td>${tuan[i].lam ? buoi(i, 'sTu', 'sDen') : '<span class="nghi-tuan">Ngày nghỉ hằng tuần</span>'}</td>
            <td>${tuan[i].lam ? buoi(i, 'cTu', 'cDen') : '<span class="nghi-tuan">Ngày nghỉ hằng tuần</span>'}${tuan[i].lam ? `<div class="loi-dong" data-loi-ngay="${i}"></div>` : ''}</td></tr>`).join('');
        $$('[data-lam]').forEach(c => c.onchange = () => {
            const i = +c.dataset.lam;
            tuan[i] = c.checked ? Object.assign({ lam: true }, GIO_MAC_DINH) : { lam: false, sTu: '', sDen: '', cTu: '', cDen: '' };
            $('#loiTuan').classList.remove('show'); veTuan();
        });
        $$('[data-gio]').forEach(inp => {
            const [i, k] = inp.dataset.gio.split(':');
            const ghi = () => { tuan[+i][k] = inp.value.trim(); };
            inp.addEventListener('input', ghi); inp.addEventListener('change', ghi); inp.addEventListener('blur', ghi);
            gioPicker(inp);
        });
        $$('[data-bo]').forEach(b => b.onclick = () => { const [i, a, c] = b.dataset.bo.split(':'); tuan[+i][a] = ''; tuan[+i][c] = ''; veTuan(); });
    }
    $('#btnApDungGio').onclick = () => {
        const dau = tuan.find(t => t.lam);
        if (!dau) return;
        tuan.forEach(t => { if (t.lam) Object.assign(t, { sTu: dau.sTu, sDen: dau.sDen, cTu: dau.cTu, cDen: dau.cDen }); });
        veTuan();
    };

    function veNghi() {
        const tong = nghi.length, soTrang = Math.max(1, Math.ceil(tong / coNghi));
        trangNghi = Math.min(trangNghi, soTrang);
        const dau = (trangNghi - 1) * coNghi, phan = nghi.slice(dau, dau + coNghi);
        const chon = (i, k, ds2) => `<select class="form-select" data-n="${i}:${k}">${ds2.map(v => `<option${nghi[i][k] === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`;
        $('#bangNghi tbody').innerHTML = phan.length ? phan.map((n, j) => {
            const i = dau + j;
            return `<tr>
            <td><div class="form-group" style="margin:0"><input class="form-control" data-n="${i}:ten" value="${esc(n.ten)}" placeholder="Ví dụ: Tết Dương lịch" maxlength="255"><div class="error-message"></div></div></td>
            <td>${chon(i, 'loai', ['Nghỉ lễ', 'Làm bù'])}</td>
            <td>${chon(i, 'buoi', ['Cả ngày', 'Buổi sáng', 'Buổi chiều'])}</td>
            <td><div class="form-group" style="margin:0"><div class="input-icon"><input class="form-control" data-n="${i}:tu" data-ngay data-kieu="Date" value="${esc(n.tu)}" placeholder="dd/mm/yyyy"><i class="fa-regular fa-calendar-days"></i></div><div class="error-message"></div></div></td>
            <td><div class="form-group" style="margin:0"><div class="input-icon"><input class="form-control" data-n="${i}:den" data-ngay data-kieu="Date" value="${esc(n.den)}" placeholder="dd/mm/yyyy"><i class="fa-regular fa-calendar-days"></i></div><div class="error-message"></div></div></td>
            <td class="c-giua" data-so="${i}">${soNgay(n)}</td>
            <td class="c-giua">${UI.nutThaoTac('xoa', { data: { 'xoa-ngay': i } })}</td></tr>`;
        }).join('') : '<tr class="rong"><td colspan="7">Không có dữ liệu</td></tr>';
        UI.gan($('#bangNghi'));
        $$('[data-n]', $('#bangNghi')).forEach(o => {
            const [i, k] = o.dataset.n.split(':');
            const ghi = () => { nghi[+i][k] = o.value.trim(); const c = $(`[data-so="${i}"]`); if (c) c.textContent = soNgay(nghi[+i]); };
            o.addEventListener('input', ghi); o.addEventListener('change', ghi); o.addEventListener('blur', ghi);
        });
        $$('[data-xoa-ngay]', $('#bangNghi')).forEach(b => b.onclick = () => { nghi.splice(+b.dataset.xoaNgay, 1); veNghi(); });
        const tu = tong ? dau + 1 : 0, den = Math.min(dau + coNghi, tong);
        const so = []; for (let p = 1; p <= soTrang; p++) so.push(p);
        $('#ptNghi').innerHTML = `<span>Hiển thị ${tu} - ${den} của ${tong} bản ghi</span><span style="display:flex;gap:6px;align-items:center">
            <button type="button" class="page-btn" data-pn="${trangNghi - 1}" ${trangNghi === 1 ? 'disabled' : ''} title="Trang trước">&lt;</button>
            ${so.map(p => `<button type="button" class="page-btn${p === trangNghi ? ' active' : ''}" data-pn="${p}">${p}</button>`).join('')}
            <button type="button" class="page-btn" data-pn="${trangNghi + 1}" ${trangNghi === soTrang ? 'disabled' : ''} title="Trang sau">&gt;</button>
            <select data-co>${[10, 20, 50].map(n => `<option value="${n}"${n === coNghi ? ' selected' : ''}>${n} / trang</option>`).join('')}</select></span>`;
        $$('[data-pn]', $('#ptNghi')).forEach(b => b.onclick = () => { trangNghi = +b.dataset.pn; veNghi(); });
        $('[data-co]', $('#ptNghi')).onchange = e => { coNghi = +e.target.value; trangNghi = 1; veNghi(); };
    }
    $('#btnThemNgay').onclick = () => {
        const nam = namPP.lay() || new Date().getFullYear();
        nghi.push(N('', 'Nghỉ lễ', '01/01/' + nam, '01/01/' + nam));
        trangNghi = Math.ceil(nghi.length / coNghi); veNghi();
        const o = $(`[data-n="${nghi.length - 1}:ten"]`); o && o.focus();
    };

    function moLich(d) {
        dangSua = d || null;
        const namHT = new Date().getFullYear();
        $('#ppLichTieuDe').textContent = d ? 'Cấu hình lịch làm việc' : 'Thêm mới lịch làm việc';
        $$('#ppLichThan input, #ppLichThan select').forEach(o => UI.xoaLoi(o));
        $$('#ppLichThan .loi-muc').forEach(e => e.classList.remove('show'));
        $('#lMa').value = d ? d.ma : 'LLV-' + namHT;
        $('#lTen').value = d ? d.ten : 'Lịch làm việc năm ' + namHT;
        namPP.dat(d ? String(d.nam) : String(namHT));
        $('#lMoTa').value = d ? d.moTa : '';
        $$('input[name="lTT"]').forEach(r => { r.checked = r.value === (d ? d.tt : 'Đang hoạt động'); });
        tuan = d ? JSON.parse(JSON.stringify(d.tuan)) : tuanChuan(5);
        nghi = d ? JSON.parse(JSON.stringify(d.nghi)) : [];
        trangNghi = 1;
        veTuan(); veNghi();
        UI.mo('ppLich');
        $('#ppLich .modal-body').scrollTop = 0;
    }
    $('#btnThem').onclick = () => moLich(null);

    $('#btnLuuLich').onclick = () => {
        $$('#khoiChung input, #lMoTa').forEach(o => { if (!o.value.trim()) o.value = ''; });
        let dauLoi = null;
        const bao = (o, s) => { UI.baoLoi(o, s); if (!dauLoi) dauLoi = o; };
        const baoMuc = (id, s, o) => { const e = $(id); e.textContent = s; e.classList.add('show'); if (!dauLoi) dauLoi = o || e; };
        $$('#ppLichThan .loi-muc, #ppLichThan .loi-dong').forEach(e => e.classList.remove('show'));
        // 1. Thông tin chung
        if (!UI.kiemTra('#khoiChung')) dauLoi = $('#khoiChung .is-invalid');
        const ma = $('#lMa').value.trim(), nam = +namPP.lay(), tt = $('input[name="lTT"]:checked').value;
        if (ma && ds.some(x => x.ma.toLowerCase() === ma.toLowerCase() && (!dangSua || x.id !== dangSua.id)))
            bao($('#lMa'), `Dữ liệu Mã '${ma}' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.`);   // [MSG-ERR-VAL-009]
        if (nam && tt === 'Đang hoạt động') {
            const khac = ds.find(x => x.nam === nam && x.tt === 'Đang hoạt động' && (!dangSua || x.id !== dangSua.id));
            if (khac) baoMuc('#loiTT', `Năm ${nam} đã có lịch đang hoạt động (${khac.ma}). Mỗi năm chỉ có một lịch đang hiệu lực.`, $('input[name="lTT"]'));
        }
        // 2. Ngày làm việc trong tuần
        if (!tuan.some(t => t.lam)) baoMuc('#loiTuan', 'Phải chọn ít nhất một ngày làm việc trong tuần.', $('[data-lam="0"]'));
        const gioSo = s => /^\d{1,2}:\d{2}$/.test(s) ? (+s.split(':')[0]) * 60 + (+s.split(':')[1]) : null;
        tuan.forEach((t, i) => {
            if (!t.lam) return;
            let coBuoi = false;
            [['sTu', 'sDen'], ['cTu', 'cDen']].forEach(([a, b]) => {
                if (!t[a] && !t[b]) return;
                const e = $(`[data-loi-buoi="${i}:${a}"]`);
                if (!t[a] || !t[b]) { e.textContent = MSG_BAT_BUOC; e.classList.add('show'); if (!dauLoi) dauLoi = $(`[data-gio="${i}:${t[a] ? b : a}"]`); return; }
                if (gioSo(t[b]) <= gioSo(t[a])) { e.textContent = 'Giờ kết thúc phải sau giờ bắt đầu.'; e.classList.add('show'); if (!dauLoi) dauLoi = $(`[data-gio="${i}:${b}"]`); return; }
                coBuoi = true;
            });
            if (!coBuoi && !t.sTu && !t.sDen && !t.cTu && !t.cDen) { const e = $(`[data-loi-ngay="${i}"]`); e.textContent = 'Ngày làm việc phải có ít nhất một buổi.'; e.classList.add('show'); if (!dauLoi) dauLoi = $(`[data-lam="${i}"]`); }
        });
        // 3. Danh sách ngày nghỉ, lễ, bù: tìm dòng lỗi đầu tiên, chuyển tới trang chứa dòng đó rồi báo lỗi tại ô
        const loiNghi = [];
        nghi.forEach((n, i) => {
            if (!n.ten) loiNghi.push([i, 'ten', MSG_BAT_BUOC]);
            ['tu', 'den'].forEach(k => {
                if (!n[k]) loiNghi.push([i, k, MSG_BAT_BUOC]);
                else if (!doc(n[k])) loiNghi.push([i, k, 'Ngày không hợp lệ (dd/mm/yyyy)']);
                else if (nam && doc(n[k]).getFullYear() !== nam) loiNghi.push([i, k, `Ngày phải thuộc năm áp dụng ${nam}.`]);
            });
            if (doc(n.tu) && doc(n.den) && doc(n.den) < doc(n.tu)) loiNghi.push([i, 'den', 'Từ ngày không được lớn hơn Đến ngày']);   // [MSG-ERR-VAL-007]
        });
        if (loiNghi.length) {
            const trangLoi = Math.floor(loiNghi[0][0] / coNghi) + 1;
            if (trangLoi !== trangNghi) { trangNghi = trangLoi; veNghi(); }
            loiNghi.filter(([i]) => Math.floor(i / coNghi) + 1 === trangNghi).forEach(([i, k, s]) => { const o = $(`[data-n="${i}:${k}"]`); if (o && !o.classList.contains('is-invalid')) bao(o, s); });
        }
        if (dauLoi) { setTimeout(() => { dauLoi.scrollIntoView({ block: 'center' }); if (dauLoi.focus) dauLoi.focus(); }, 60); return; }
        const ban = { ma, ten: $('#lTen').value.trim(), nam, moTa: $('#lMoTa').value.trim(), tt, tuan: JSON.parse(JSON.stringify(tuan)), nghi: JSON.parse(JSON.stringify(nghi)) };
        if (dangSua) Object.assign(dangSua, ban); else ds.push(Object.assign({ id: Math.max(0, ...ds.map(x => x.id)) + 1 }, ban));
        luu(); UI.dong('ppLich'); UI.toast('Lưu thành công.'); veLai();   // [MSG-SUC-APP-008]
    };

    /* ------------------------------------------------------------ Xóa lịch */
    async function xoaLich(d) {
        if (!d) return;
        const ok = await UI.xacNhan({ tieuDe: 'Xác nhận xóa', noiDung: `Bạn có chắc chắn muốn xóa bản ghi "${d.ten}" không?`, loai: 'danger' });   // [MSG-CFM-SYS-001]
        if (!ok) return;
        if (d.tt === 'Đang hoạt động') { UI.toast('Không xóa được lịch đang hoạt động. Chuyển lịch sang Ngừng hoạt động trước khi xóa.', 'error'); return; }
        ds.splice(ds.indexOf(d), 1); luu(); luoi.ve();
        UI.toast('Xóa bản ghi thành công.');   // [MSG-SUC-SYS-006]
    }
})();
