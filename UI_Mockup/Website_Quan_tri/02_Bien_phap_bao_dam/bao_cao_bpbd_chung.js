/* =====================================================================
 * Khung dùng chung cho các màn Báo cáo quản lý BPBĐ (đề xuất mockup, chưa có SRS)
 * Mỗi trang khai báo window.BC rồi nạp file này.
 *   type: 'stat'  - Biểu thống kê (Mẫu A, Mẫu C thu phí)
 *         'list'  - Danh sách chi tiết (Mẫu B)
 * Chức năng chung theo UC: Tra cứu theo tham số đơn, tham số kết hợp,
 * Kết xuất ra file (Excel/PDF), In (ẩn khi noPrint).
 * ===================================================================== */
(function () {
    const C = window.BC;
    const $ = id => document.getElementById(id);
    const MSG_REQ = 'Vui lòng nhập thông tin bắt buộc.';
    const MSG_FMT = 'Ngày không đúng định dạng dd/mm/yyyy.';
    const MSG_VAL_007 = 'Từ ngày không được lớn hơn Đến ngày';
    const MSG_FUTURE = 'Đến ngày không được lớn hơn ngày hiện tại.';
    const MSG_EMPTY = 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.';
    const TODAY = new Date(2026, 11, 7); // Ngày hiện tại của mockup
    const isList = C.type === 'list';

    /* ---------- Danh mục ---------- */
    const DON_VI = {
        key: 'donVi', label: 'Đơn vị giải quyết', filter: true, group: true,
        opts: [['TT1', 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội', .45, 'TT tại Hà Nội'],
               ['TT2', 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh', .38, 'TT tại TP. HCM'],
               ['TT3', 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Đà Nẵng', .17, 'TT tại Đà Nẵng']]
    };
    const DIMS = [DON_VI].concat(C.dims || []);
    const D = {}; DIMS.forEach(d => D[d.key] = d);
    const optOf = (k, v) => D[k].opts.find(o => o[0] === v) || [v, v, 0, v];
    const optText = (k, v) => optOf(k, v)[1];
    const optShort = (k, v) => optOf(k, v)[3] || optOf(k, v)[1];

    /* ---------- Tiện ích ---------- */
    const pad = n => String(n).padStart(2, '0');
    const fmt = d => d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : '';
    const parse = s => {
        const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((s || '').trim());
        if (!m) return null;
        const d = new Date(+m[3], +m[2] - 1, +m[1]);
        return (d.getDate() === +m[1] && d.getMonth() === +m[2] - 1) ? d : null;
    };
    const nf = n => Math.round(n).toLocaleString('vi-VN');
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* ---------- Dữ liệu giả lập (cố định theo seed) ---------- */
    let seed = C.seed || 1;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const pick = arr => { const tot = arr.reduce((s, a) => s + a[1], 0); const r = rnd() * tot; let s = 0; for (const [v, w] of arr) { s += w; if (r < s) return v; } return arr[arr.length - 1][0]; };
    const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô', 'Dương', 'Lý'];
    const DEM = ['Văn', 'Thị', 'Minh', 'Đức', 'Thu', 'Quang', 'Ngọc', 'Hữu', 'Thanh', 'Gia'];
    const TEN = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hà', 'Hải', 'Hùng', 'Lan', 'Linh', 'Long', 'Mai', 'Nam', 'Phong', 'Quân', 'Sơn', 'Tâm', 'Thảo', 'Trung', 'Vy'];
    const TC_LOAI = ['Công ty TNHH', 'Công ty Cổ phần', 'Công ty TNHH MTV', 'Hợp tác xã', 'Doanh nghiệp tư nhân'];
    const TC_TEN = ['Thương mại An Phát', 'Vận tải Bắc Nam', 'Xây dựng Hòa Bình Xanh', 'Thiết bị Minh Long', 'Logistics Sao Việt', 'Ô tô Đại Thành', 'Nông sản Cửu Long', 'Cơ khí Tân Tiến', 'Dịch vụ Hải Đăng', 'Đầu tư Phú Gia', 'Máy công trình Trường Sơn', 'Thực phẩm Hồng Hà'];
    const NH = ['Ngân hàng TMCP Phương Đông Việt', 'Ngân hàng TMCP Kỹ Thương Sông Hồng', 'Ngân hàng TMCP Đại Dương Xanh', 'Ngân hàng TMCP Thịnh Vượng Miền Nam', 'Công ty Tài chính TNHH Hưng Thịnh', 'Công ty Cho thuê tài chính An Khang'];
    const DIA_CHI = ['Q. Cầu Giấy, TP. Hà Nội', 'Q. Đống Đa, TP. Hà Nội', 'Q. 1, TP. Hồ Chí Minh', 'TP. Thủ Đức, TP. Hồ Chí Minh', 'Q. Hải Châu, TP. Đà Nẵng', 'TP. Biên Hòa, Đồng Nai', 'TP. Hải Phòng', 'TP. Cần Thơ'];
    const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
    const one = arr => arr[Math.floor(rnd() * arr.length)];
    const ctx = {
        rnd, pick, ri, one, TODAY, fmt, pad,
        person: () => `${one(HO)} ${one(DEM)} ${one(TEN)}`,
        org: () => `${one(TC_LOAI)} ${one(TC_TEN)}`,
        bank: () => one(NH),
        diaChi: () => one(DIA_CHI),
        cccd: () => '0' + ri(10, 99) + ri(1, 2) + ri(50, 99) + String(ri(0, 999999)).padStart(6, '0'),
        mst: () => '0' + String(ri(100000000, 999999999)),
        soKhung: () => { const ch = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789'; let s = ''; for (let i = 0; i < 17; i++) s += ch[Math.floor(rnd() * ch.length)]; return s; },
        soDK: () => String(1505100000 + ri(0, 899999)),
        addDays: (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
    };
    const DATA = [];
    const start = new Date(2026, 0, 1);
    const days = Math.round((TODAY - start) / 86400000);
    const [wdMin, wdMax, weMax] = C.perDay || [6, 14, 2];
    for (let d = 0; d <= days; d++) {
        const day = new Date(2026, 0, 1 + d);
        const wd = day.getDay();
        const n = (wd === 0 || wd === 6) ? Math.floor(rnd() * (weMax + 1)) : wdMin + Math.floor(rnd() * (wdMax - wdMin + 1));
        for (let i = 0; i < n; i++) {
            const rec = { ngay: day };
            DIMS.forEach(dm => {
                if (dm.gen) { rec[dm.key] = dm.gen(rec, ctx); return; }
                const ws = dm.w ? dm.w(rec, ctx) : dm.opts.map(o => [o[0], o[2]]);
                if (dm.multi) {
                    const k = pick([[1, .62], [2, .28], [3, .1]]);
                    const s = new Set(); let guard = 0;
                    while (s.size < k && guard++ < 20) s.add(pick(ws));
                    rec[dm.key] = [...s];
                } else rec[dm.key] = pick(ws);
            });
            if (C.extra) C.extra(rec, ctx);
            DATA.push(rec);
        }
    }

    /* ---------- Dựng giao diện ---------- */
    const groupOpts = [['donVi', 'Đơn vị giải quyết'], ['thang', 'Tháng']]
        .concat(DIMS.filter(d => d.group && d.key !== 'donVi').map(d => [d.key, d.label]));
    const filterDims = DIMS.filter(d => d.filter);
    const sel = (id, label, opts, all) => `<div class="form-group"><label class="form-label" for="${id}">${label}</label>
        <select class="form-select" id="${id}">${all ? '<option value="">Tất cả</option>' : ''}${opts.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('')}</select></div>`;

    // Tiêu đề bảng
    let headHtml = '', colCount = 2;
    if (isList) {
        colCount = C.listCols.length;
        headHtml = `<tr>${C.listCols.map(c => `<th${c.w ? ` style="min-width:${c.w}px"` : ''}>${c.t}</th>`).join('')}</tr>
            <tr class="bc-colno">${C.listCols.map((c, i) => `<th>(${i + 1})</th>`).join('')}</tr>`;
    } else {
        let r1 = `<th rowspan="2" style="width:46px;">STT</th><th rowspan="2" id="thNhom" style="min-width:240px;">Đơn vị giải quyết</th>`, r2 = '';
        C.cols.forEach(c => {
            if (!c.dim) { r1 += `<th rowspan="2" style="min-width:${c.w || 96}px;">${c.t}</th>`; colCount++; return; }
            const vals = c.vals || D[c.dim].opts.map(o => o[0]);
            r1 += `<th colspan="${vals.length}">${c.t}</th>`;
            r2 += vals.map(v => `<th>${esc(optShort(c.dim, v))}</th>`).join('');
            colCount += vals.length;
        });
        headHtml = `<tr>${r1}</tr><tr>${r2}</tr><tr class="bc-colno">${Array.from({ length: colCount }, (_, i) => `<th>(${i + 1})</th>`).join('')}</tr>`;
    }

    // Ghi chú công thức tự sinh (Mẫu A)
    const notes = [];
    notes.push(`Số liệu tính theo <i>${C.dateBasis}</i> trong kỳ báo cáo và các tham số đã chọn.`);
    if (!isList) {
        let idx = 3; const totalIdx = {}; const eq = [];
        C.cols.forEach(c => {
            if (!c.dim) { totalIdx[c.id || c.t] = idx; idx++; return; }
            const n = (c.vals || D[c.dim].opts).length;
            const parts = Array.from({ length: n }, (_, i) => `(${idx + i})`).join(' + ');
            if (c.sumOf) eq.push({ of: c.sumOf, parts, multi: D[c.dim].multi });
            idx += n;
        });
        eq.forEach(e => {
            const t = totalIdx[e.of];
            if (e.multi) notes.push(`Một hồ sơ có thể có nhiều loại tài sản nên (${t}) ≤ ${e.parts}.`);
            else notes.push(`(${t}) = ${e.parts}.`);
        });
    }
    (C.notes || []).forEach(n => notes.push(n));

    document.body.insertAdjacentHTML('afterbegin', `
<div class="container">
    <div class="page-breadcrumb">
        <a href="../01_Quan_tri_he_thong/HomePageAdmin.html"><i class="fa-solid fa-house"></i> Trang chủ</a>
        <i class="fa-solid fa-chevron-right" style="font-size: 10px;"></i><span>Biện pháp bảo đảm</span>
        <i class="fa-solid fa-chevron-right" style="font-size: 10px;"></i><span>Báo cáo quản lý</span>
        <i class="fa-solid fa-chevron-right" style="font-size: 10px;"></i><span>${C.short}</span>
    </div>
    <div class="top-action-bar">
        <h2>${C.short}</h2>
        <div class="bc-actions">
            <div class="bc-export">
                <button type="button" class="btn btn-outline-secondary" id="btnKetXuat"><i class="fa-solid fa-file-export"></i> Kết xuất <i class="fa-solid fa-chevron-down" style="font-size: 10px;"></i></button>
                <div class="bc-export-menu" id="menuKetXuat">
                    <button type="button" data-fmt="xls"><i class="fa-solid fa-file-excel" style="color:#107C41;"></i> Kết xuất Excel (.xls)</button>
                    <button type="button" data-fmt="pdf"><i class="fa-solid fa-file-pdf" style="color:#DC2626;"></i> Kết xuất PDF</button>
                </div>
            </div>
            ${C.noPrint ? '' : '<button type="button" class="btn btn-outline-secondary" id="btnIn"><i class="fa-solid fa-print"></i> In báo cáo</button>'}
        </div>
    </div>

    <div class="card-filter">
        <div class="filter-header" id="filterHeader">
            <div class="filter-header-title"><i class="fa-solid fa-filter"></i> BỘ LỌC TÌM KIẾM</div>
            <div style="font-size: 12px; color: #64748b;"><span id="txtToggleFilter">Thu gọn</span> <i class="fa-solid fa-chevron-up" id="iconToggleFilter" style="margin-left: 4px;"></i></div>
        </div>
        <div class="filter-body" id="filterBody">
            <div class="bc-quick" id="bcQuick">
                <span>Chọn nhanh kỳ:</span>
                <button type="button" class="bc-chip" data-ky="homnay">Hôm nay</button>
                <button type="button" class="bc-chip" data-ky="thangnay">Tháng này</button>
                <button type="button" class="bc-chip" data-ky="thangtruoc">Tháng trước</button>
                <button type="button" class="bc-chip" data-ky="quynay">Quý này</button>
                <button type="button" class="bc-chip" data-ky="namnay">Năm nay</button>
            </div>
            <div class="grid-filter" style="margin-top: 14px;">
                <div class="form-group"><label class="form-label" for="fTuNgay">Từ ngày <span class="bc-req">*</span></label>
                    <input type="text" class="form-control" id="fTuNgay" placeholder="dd/mm/yyyy"><div class="bc-err" id="errTuNgay"></div></div>
                <div class="form-group"><label class="form-label" for="fDenNgay">Đến ngày <span class="bc-req">*</span></label>
                    <input type="text" class="form-control" id="fDenNgay" placeholder="dd/mm/yyyy"><div class="bc-err" id="errDenNgay"></div></div>
                ${isList
                    ? `<div class="form-group"><label class="form-label" for="fTuKhoa">Từ khóa</label><input type="text" class="form-control" id="fTuKhoa" maxlength="255" placeholder="${C.keywordPh || 'Nhập từ khóa...'}"></div>`
                    : sel('fNhomDong', 'Thống kê theo', groupOpts, false)}
            </div>
            <button type="button" class="bc-adv-toggle" id="btnAdv"><i class="fa-solid fa-sliders"></i> <span id="txtAdv">Tham số mở rộng</span> <i class="fa-solid fa-chevron-down" id="iconAdv" style="font-size: 11px;"></i></button>
            <div class="bc-adv" id="bcAdv"><div class="grid-filter">
                ${filterDims.map(d => sel('f_' + d.key, d.label, d.opts, true)).join('')}
            </div></div>
            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px;">
                <button type="button" class="btn btn-outline-secondary" id="btnXoaLoc"><i class="fa-solid fa-filter-circle-xmark"></i> Xóa bộ lọc</button>
                <button type="button" class="btn btn-primary" id="btnXem"><i class="fa-solid fa-chart-column"></i> Xem báo cáo</button>
            </div>
        </div>
    </div>

    <div class="bc-paper" id="bcPaper">
        <div class="bc-paper-head">
            <div><div class="bc-org-top">Bộ Tư pháp</div><div class="bc-org">Cục Đăng ký giao dịch bảo đảm<br>và Bồi thường nhà nước</div><div class="bc-rule"></div></div>
            <div><div class="bc-nation">Cộng hòa xã hội chủ nghĩa Việt Nam</div><div class="bc-motto">Độc lập - Tự do - Hạnh phúc</div><div class="bc-rule" style="width: 170px;"></div></div>
        </div>
        <div class="bc-title">${C.title}</div>
        <div class="bc-period" id="bcPeriod"></div>
        <div class="bc-scope" id="bcScope"></div>
        <div class="bc-unit" style="display:flex;justify-content:space-between;"><span id="bcCount" style="font-style:normal;font-weight:600;"></span><span>Đơn vị tính: ${C.unit}</span></div>
        <div class="bc-table-wrap">
            <table class="bc-table" id="bcTable"${isList ? ' style="min-width:' + (C.minWidth || 1100) + 'px"' : ''}><thead>${headHtml}</thead><tbody id="bcBody"></tbody></table>
        </div>
        ${isList ? `<div class="bc-pager bc-no-print" id="bcPager"></div>` : ''}
        <div class="bc-note"><b>Ghi chú:</b><br>${notes.map(n => '- ' + n).join('<br>')}</div>
        <div class="bc-sign">
            <div><div>&nbsp;</div><div class="bc-sign-role">Người lập biểu</div><div class="bc-sign-hint">(Ký, ghi rõ họ tên)</div><div class="bc-sign-name">Nguyễn Văn Cán Bộ</div></div>
            <div><div class="bc-sign-date" id="bcNgayLap"></div><div class="bc-sign-role">Thủ trưởng đơn vị</div><div class="bc-sign-hint">(Ký, ghi rõ họ tên, đóng dấu)</div><div class="bc-sign-name">&nbsp;</div></div>
        </div>
    </div>
</div>
<div class="bc-toast" id="bcToast"></div>
<style>
    .bc-pager { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:10px; font-size:13px; color:#475569; flex-wrap:wrap; }
    .bc-pager .pg-btns { display:flex; gap:4px; }
    .bc-pager .pg-btns button { min-width:32px; height:30px; border:1px solid #CBD5E1; background:#fff; border-radius:4px; cursor:pointer; font-family:inherit; font-size:12.5px; color:#334155; }
    .bc-pager .pg-btns button.active { background:var(--primary-color); border-color:var(--primary-color); color:#fff; }
    .bc-pager .pg-btns button:disabled { opacity:.45; cursor:default; }
    .bc-pager select { height:30px; border:1px solid #CBD5E1; border-radius:4px; font-family:inherit; }
    table.bc-table td.wrap { white-space: normal; }
    table.bc-table td.nowrap { white-space: nowrap; }
</style>`);

    /* ---------- Kỳ báo cáo ---------- */
    const fpTu = flatpickr($('fTuNgay'), { dateFormat: 'd/m/Y', allowInput: true, maxDate: TODAY, disableMobile: true });
    const fpDen = flatpickr($('fDenNgay'), { dateFormat: 'd/m/Y', allowInput: true, maxDate: TODAY, disableMobile: true });
    function setKy(ky) {
        const y = TODAY.getFullYear(), m = TODAY.getMonth();
        let tu = TODAY, den = TODAY;
        if (ky === 'thangnay') tu = new Date(y, m, 1);
        if (ky === 'thangtruoc') { tu = new Date(y, m - 1, 1); den = new Date(y, m, 0); }
        if (ky === 'quynay') tu = new Date(y, Math.floor(m / 3) * 3, 1);
        if (ky === 'namnay') tu = new Date(y, 0, 1);
        fpTu.setDate(tu, false); fpDen.setDate(den, false);
        document.querySelectorAll('#bcQuick .bc-chip').forEach(c => c.classList.toggle('active', c.dataset.ky === ky));
        clearErr();
    }
    document.querySelectorAll('#bcQuick .bc-chip').forEach(c => c.addEventListener('click', () => { setKy(c.dataset.ky); page = 1; render(); }));
    ['fTuNgay', 'fDenNgay'].forEach(id => $(id).addEventListener('input', () => document.querySelectorAll('#bcQuick .bc-chip').forEach(c => c.classList.remove('active'))));

    function clearErr() { ['TuNgay', 'DenNgay'].forEach(k => { $('err' + k).textContent = ''; $('f' + k).classList.remove('is-invalid'); }); }
    function setErr(k, msg) { $('err' + k).textContent = msg; $('f' + k).classList.add('is-invalid'); }
    function validate() {
        clearErr();
        const sTu = $('fTuNgay').value.trim(), sDen = $('fDenNgay').value.trim();
        let ok = true;
        if (!sTu) { setErr('TuNgay', MSG_REQ); ok = false; } else if (!parse(sTu)) { setErr('TuNgay', MSG_FMT); ok = false; }
        if (!sDen) { setErr('DenNgay', MSG_REQ); ok = false; } else if (!parse(sDen)) { setErr('DenNgay', MSG_FMT); ok = false; }
        if (!ok) return null;
        const tu = parse(sTu), den = parse(sDen);
        if (den > TODAY) { setErr('DenNgay', MSG_FUTURE); return null; }
        if (tu > den) { setErr('TuNgay', MSG_VAL_007); return null; }
        return { tu, den };
    }

    /* ---------- Tính số liệu ---------- */
    const dateOf = r => C.dateField ? r[C.dateField] : r.ngay;
    let lastRows = [], last = null, page = 1, pageSize = 15;
    function query() {
        const p = validate();
        if (!p) return null;
        p.f = {}; filterDims.forEach(d => p.f[d.key] = $('f_' + d.key).value);
        p.kw = isList ? $('fTuKhoa').value.trim().toLowerCase() : '';
        p.nhom = isList ? '' : $('fNhomDong').value;
        const den1 = new Date(p.den.getFullYear(), p.den.getMonth(), p.den.getDate() + 1);
        let rows = DATA.filter(r => { const d = dateOf(r); return d && d >= p.tu && d < den1; })
            .filter(r => filterDims.every(d => { const v = p.f[d.key]; if (!v) return true; const x = r[d.key]; return Array.isArray(x) ? x.includes(v) : x === v; }))
            .filter(r => !p.kw || (C.searchKeys || []).some(k => String(r[k] || '').toLowerCase().includes(p.kw)));
        if (isList) rows = rows.slice().sort((a, b) => dateOf(b) - dateOf(a));
        return { p, rows };
    }
    const match = (r, dim, v) => Array.isArray(r[dim]) ? r[dim].includes(v) : r[dim] === v;
    function cellsFor(recs) {
        return C.cols.flatMap(c => {
            const val = r => c.sum ? (typeof c.sum === 'function' ? c.sum(r) : (r[c.sum] || 0)) : 1;
            const base = c.when ? recs.filter(c.when) : recs;
            if (!c.dim) return [{ v: base.reduce((s, r) => s + val(r), 0), c }];
            const vals = c.vals || D[c.dim].opts.map(o => o[0]);
            return vals.map(v => ({ v: base.filter(r => match(r, c.dim, v)).reduce((s, r) => s + val(r), 0), c }));
        });
    }
    const td = x => `<td class="num">${x.c.dec ? x.v.toLocaleString('vi-VN', { maximumFractionDigits: x.c.dec }) : nf(x.v)}</td>`;

    function render() {
        const q = query();
        if (!q) return false;
        last = q; lastRows = q.rows;
        const { p, rows } = q;
        const body = $('bcBody');
        if (!rows.length) {
            body.innerHTML = `<tr><td colspan="${colCount}" class="bc-empty">${MSG_EMPTY}</td></tr>`;
        } else if (isList) {
            renderListPage(false);
        } else {
            let groups = [];
            if (p.nhom === 'thang') {
                for (let d = new Date(p.tu.getFullYear(), p.tu.getMonth(), 1); d <= p.den; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
                    const y = d.getFullYear(), m = d.getMonth();
                    groups.push({ label: `Tháng ${pad(m + 1)}/${y}`, test: r => { const x = dateOf(r); return x.getFullYear() === y && x.getMonth() === m; } });
                }
            } else {
                groups = D[p.nhom].opts.filter(o => !p.f[p.nhom] || o[0] === p.f[p.nhom]).map(o => ({ label: o[1], test: r => match(r, p.nhom, o[0]) }));
            }
            $('thNhom').textContent = (groupOpts.find(g => g[0] === p.nhom) || [, 'Tháng'])[1];
            const html = groups.map((g, i) => `<tr><td class="ctr">${i + 1}</td><td>${esc(g.label)}</td>${cellsFor(rows.filter(g.test)).map(td).join('')}</tr>`);
            html.push(`<tr class="bc-total"><td></td><td class="ctr">Tổng cộng</td>${cellsFor(rows).map(td).join('')}</tr>`);
            body.innerHTML = html.join('');
        }
        $('bcCount').textContent = isList ? `Tổng số: ${nf(rows.length)} ${C.countUnit || 'bản ghi'}` : '';
        $('bcPeriod').textContent = `Từ ngày ${fmt(p.tu)} đến ngày ${fmt(p.den)}`;
        const scope = ['Đơn vị: ' + (p.f.donVi ? optText('donVi', p.f.donVi) : 'Tất cả các Trung tâm')];
        filterDims.forEach(d => { if (d.key !== 'donVi' && p.f[d.key]) scope.push(`${d.label}: ${optText(d.key, p.f[d.key])}`); });
        if (p.kw) scope.push(`Từ khóa: "${$('fTuKhoa').value.trim()}"`);
        $('bcScope').textContent = scope.join(' | ');
        $('bcNgayLap').textContent = `Hà Nội, ngày ${pad(TODAY.getDate())} tháng ${pad(TODAY.getMonth() + 1)} năm ${TODAY.getFullYear()}`;
        return true;
    }

    function listRowsHtml(rows, offset) {
        return rows.map((r, i) => `<tr>${C.listCols.map(c => `<td class="${c.cls || ''}">${c.f(r, offset + i, ctx)}</td>`).join('')}</tr>`).join('');
    }
    function renderListPage(all) {
        const rows = lastRows;
        if (!rows.length) return;
        if (all) { $('bcBody').innerHTML = listRowsHtml(rows, 0); return; }
        const pages = Math.max(1, Math.ceil(rows.length / pageSize));
        if (page > pages) page = pages;
        const from = (page - 1) * pageSize;
        $('bcBody').innerHTML = listRowsHtml(rows.slice(from, from + pageSize), from);
        const btn = (lb, pg, dis, act) => `<button type="button" data-pg="${pg}"${dis ? ' disabled' : ''}${act ? ' class="active"' : ''}>${lb}</button>`;
        let nums = [];
        for (let i = Math.max(1, page - 2); i <= Math.min(pages, page + 2); i++) nums.push(btn(i, i, false, i === page));
        $('bcPager').innerHTML = `<div>Hiển thị ${nf(from + 1)}–${nf(Math.min(from + pageSize, rows.length))} / ${nf(rows.length)} bản ghi
            &nbsp; <select id="pgSize">${[15, 30, 50].map(n => `<option${n === pageSize ? ' selected' : ''}>${n}</option>`).join('')}</select> bản ghi/trang</div>
            <div class="pg-btns">${btn('«', 1, page === 1)}${btn('‹', page - 1, page === 1)}${nums.join('')}${btn('›', page + 1, page === pages)}${btn('»', pages, page === pages)}</div>`;
        $('bcPager').querySelectorAll('button[data-pg]').forEach(b => b.addEventListener('click', () => { page = +b.dataset.pg; renderListPage(false); }));
        $('pgSize').addEventListener('change', e => { pageSize = +e.target.value; page = 1; renderListPage(false); });
    }
    if (isList) {
        window.addEventListener('beforeprint', () => { if (lastRows.length) renderListPage(true); });
        window.addEventListener('afterprint', () => { if (lastRows.length) renderListPage(false); });
    }

    /* ---------- Thao tác ---------- */
    function toast(msg) { const t = $('bcToast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }
    $('btnXem').addEventListener('click', () => { page = 1; if (render()) toast('Đã cập nhật báo cáo theo tham số.'); });
    $('btnXoaLoc').addEventListener('click', () => {
        filterDims.forEach(d => $('f_' + d.key).value = '');
        if (isList) $('fTuKhoa').value = ''; else $('fNhomDong').value = 'donVi';
        setKy(C.defaultKy || 'thangnay'); page = 1; render();
    });
    if (isList) $('fTuKhoa').addEventListener('keydown', e => { if (e.key === 'Enter') { page = 1; render(); } });
    $('btnAdv').addEventListener('click', () => {
        const open = $('bcAdv').classList.toggle('show');
        $('iconAdv').className = open ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
        $('txtAdv').textContent = open ? 'Ẩn tham số mở rộng' : 'Tham số mở rộng';
    });
    $('filterHeader').addEventListener('click', () => {
        const b = $('filterBody'), hide = b.style.display !== 'none';
        b.style.display = hide ? 'none' : '';
        $('txtToggleFilter').textContent = hide ? 'Mở rộng' : 'Thu gọn';
        $('iconToggleFilter').className = hide ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-up';
    });
    $('btnKetXuat').addEventListener('click', e => { e.stopPropagation(); $('menuKetXuat').classList.toggle('show'); });
    document.addEventListener('click', () => $('menuKetXuat').classList.remove('show'));
    $('menuKetXuat').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        $('menuKetXuat').classList.remove('show');
        if (!render()) return;
        if (b.dataset.fmt === 'xls') exportXls();
        else { toast('Chọn máy in "Lưu dưới dạng PDF" để lưu file PDF.'); setTimeout(() => window.print(), 300); }
    }));
    if (!C.noPrint) $('btnIn').addEventListener('click', () => { if (render()) window.print(); });

    function exportXls() {
        const tbl = $('bcTable').cloneNode(true);
        if (isList && lastRows.length) tbl.querySelector('tbody').innerHTML = listRowsHtml(lastRows, 0);
        const half = Math.max(2, Math.floor(colCount / 2)), rest = colCount - half;
        const titleTxt = C.title.replace(/<br\s*\/?>/gi, ' ').toUpperCase();
        const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8">
<style>td,th{border:1px solid #000;padding:4px;font-family:'Times New Roman';font-size:12pt;vertical-align:top} .num{text-align:right;mso-number-format:"\\#\\,\\#\\#0"} .ctr{text-align:center} .txt{mso-number-format:"\\@"} th{background:#F1F5F9}</style></head><body>
<table><tr><td colspan="${half}" style="border:none;text-align:center">BỘ TƯ PHÁP<br><b>CỤC ĐĂNG KÝ GIAO DỊCH BẢO ĐẢM VÀ BỒI THƯỜNG NHÀ NƯỚC</b></td><td colspan="${rest}" style="border:none;text-align:center"><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b></td></tr>
<tr><td colspan="${colCount}" style="border:none;text-align:center;font-size:14pt"><b>${titleTxt}</b></td></tr>
<tr><td colspan="${colCount}" style="border:none;text-align:center"><i>${$('bcPeriod').textContent}</i></td></tr>
<tr><td colspan="${colCount}" style="border:none;text-align:center">${esc($('bcScope').textContent)}</td></tr>
<tr><td colspan="${half}" style="border:none"><b>${$('bcCount').textContent}</b></td><td colspan="${rest}" style="border:none;text-align:right"><i>Đơn vị tính: ${C.unit}</i></td></tr></table>
${tbl.outerHTML}
<table><tr><td colspan="${half}" style="border:none"></td><td colspan="${rest}" style="border:none;text-align:center"><i>${$('bcNgayLap').textContent}</i></td></tr>
<tr><td colspan="${half}" style="border:none;text-align:center"><b>NGƯỜI LẬP BIỂU</b></td><td colspan="${rest}" style="border:none;text-align:center"><b>THỦ TRƯỞNG ĐƠN VỊ</b></td></tr></table></body></html>`;
        const blob = new Blob(['﻿', html], { type: 'application/vnd.ms-excel' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${C.filePrefix}_${fmt(last.p.tu).replace(/\//g, '')}_${fmt(last.p.den).replace(/\//g, '')}.xls`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        toast('Đã kết xuất file Excel.');
    }

    if (window.self !== window.top) document.querySelector('.page-breadcrumb').style.display = 'none';
    if (!isList) $('fNhomDong').value = 'donVi';
    setKy(C.defaultKy || 'thangnay');
    render();
    window.__BC_DEBUG = { DATA, query, render };
})();
