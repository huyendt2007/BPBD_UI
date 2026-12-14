/*
 * bctt_bo_xu_ly.js — Tổng hợp báo cáo Công tác BTNN, phía Bộ Tư pháp (trang xu_ly_bao_cao_cong_tac_btnn.html).
 * Sinh bởi skill /tao-ui ngày 03/11/2026; dùng bộ thành phần UI.* trong khối data-ui-chuan và dữ liệu chung window.BCTT (bctt_bao_cao.js, chế độ 'bo').
 * 06/11/2026 (yêu cầu khách hàng, nhanhl2 truyền đạt; sửa bằng skill /tao-ui trước khi sửa SRS):
 *   - Bỏ quy trình rà soát báo cáo của các Sở (tab «Xử lý báo cáo»: phân công Lãnh đạo Cục, Lãnh đạo Phòng, Chuyên viên; đánh giá «Đạt»;
 *     trình duyệt yêu cầu điều chỉnh) và các thông báo chuông của quy trình này.
 *   - Thứ tự tab: «Tổng hợp báo cáo», rồi «Tình hình gửi báo cáo».
 *   - Tab Tình hình gửi báo cáo: bỏ cột Trạng thái xử lý tại Bộ, Cán bộ chủ trì; khối số liệu ghi «Dữ liệu cập nhật tới thời điểm hiện tại»;
 *     bấm đơn vị đã gửi BTP mở trang chi tiết báo cáo của đơn vị toàn trang, số liệu mới nhất, không có Lịch sử xử lý.
 * 07/12/2026 (nhanhl2, SRS Tổng hợp quy tắc 13, MH07): tab Tình hình gửi báo cáo theo danh sách đơn vị cần tổng hợp của kỳ, lọc Đơn vị báo cáo và Ngày gửi BTP.
 * 07/12/2026 (nhanhl2, SRS Tổng hợp quy tắc 11, 12, MH08, MH09): thêm lại tab «Xử lý báo cáo» đứng đầu, chỉ để phân công báo cáo của đơn vị
 *   tới cán bộ phụ trách tổng hợp (không rà soát, không trả lại, không trình ký); mã ở bctt_bo_phan_cong.js. Tab mặc định là «Xử lý báo cáo».
 */
(function () {
    'use strict';
    const B = window.BCTT;
    if (!B || B.MODE !== 'bo' || !window.UI) return;
    if (B.NHUNG) return;   // khung nhúng trang chi tiết báo cáo của đơn vị: không dựng tab
    const ST = B.ST, esc = B.esc, $ = id => document.getElementById(id);
    const st = { chinh: 'xl', thKy: { nam: '', ky: '', tg: '' } };

    // ---------------- Tiện ích ngày ----------------
    function toDate(s) { const m = /(\d{2})\/(\d{2})\/(\d{4})/.exec(String(s || '')); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; }
    function ngayGuiBo(r) { return (r.issued && r.issued.at) || r.sentAt || ''; }
    // 16/11/2026 (câu hỏi 1, nhanhl2 duyệt đợt 2): gửi chậm tính từ ngày bắt đầu quá hạn (quaTu, ngày liền sau ngày cuối cùng còn được gửi),
    // nên báo cáo ban hành đúng ngày cuối cùng (07/12, 30/01 năm sau, hoặc ngày làm việc được lùi tới) vẫn đúng hạn
    function guiCham(r) { const d = toDate(ngayGuiBo(r)); return !!d && d >= B.hanGui(r.year, r.period).quaTu; }

    // Dữ liệu mẫu: năm 2025 có 02 Sở gửi chậm kỳ thực tế (thời hạn gửi chậm nhất là ngày 08/12/2025 vì 07/12/2025 là Chủ nhật, ban hành 15/12 và 16/12/2025) để có dữ liệu «Gửi chậm» (giữ từ bản 04/11/2026)
    // 16/11/2026 (lỗi U3 phiếu Tổng hợp): trả về true khi vừa đổi dữ liệu, để init vẽ lại MH01 (cột «Gửi chậm» không còn ghi 0 lúc đầu)
    function damBao() {
        const db = B.db(); if (db.boSeed === 'bo2') return false;
        db.reports.filter(r => !B.isBtpReport(r) && r.year === 2025 && r.period === 'thuc_te' && r.status === ST.BH).slice(0, 2)
            .forEach((r, i) => { const at = (15 + i) + '/12/2025 10:00'; if (r.issued) r.issued.at = at; if (r.kySo) r.kySo.at = at; });
        db.reports.filter(r => B.isBtpReport(r) && r.year === 2025 && r.period === 'thuc_te' && r.src).forEach(r => { delete r.src.cham; });
        db.boSeed = 'bo2'; B.save(); return true;
    }

    // ---------------- Tab chính ----------------
    // Số kỳ chờ lập báo cáo tổng hợp trên tab Tổng hợp báo cáo và badge menu; engine gọi lại sau mỗi lần vẽ (BCTT_SAU_VE)
    function capNhatDem() {
        const t = B.btpDemCho ? B.btpDemCho() : 0, ct = $('boDemTong');
        if (ct) { ct.textContent = t; ct.style.display = t ? '' : 'none'; }
        // 07/12/2026: Badge tab Xử lý báo cáo = số báo cáo tại tab con Chờ xử lý; Badge mục Menu = tổng hai Badge (SRS quy tắc 2)
        const x = window.BCTT_PC ? window.BCTT_PC.demCho() : 0, cx = $('boDemXl');
        if (cx) { cx.textContent = x; cx.style.display = x ? '' : 'none'; }
        if (window.BDG) try { window.BDG.report('bctt_bo', t + x); } catch (e) { /* bỏ qua */ }
        // 14/12/2026 (SRS Trang chủ quy tắc 9): lưu riêng số báo cáo tại tab con Chờ xử lý của tab Xử lý báo cáo, theo ngữ cảnh người dùng giả lập,
        // để thẻ «Tổng hợp báo cáo Công tác BTNN» trên Trang chủ hiển thị số này (không cộng số kỳ chưa lập báo cáo tổng hợp)
        try { localStorage.setItem('bctt_bo_xl_cho', JSON.stringify({ ctx: window.BDG ? window.BDG.ctxOf('bctt_bo') : '', count: x, at: Date.now() })); } catch (e) { /* bỏ qua */ }
    }
    window.BCTT_SAU_VE = capNhatDem;
    function veChinh() {
        $('boMainTabs').classList.remove('hidden');
        $('boMainTabs').querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.chinh === st.chinh));
        ['xl', 'tong', 'th'].forEach(k => $('boPanel_' + k).classList.toggle('hidden', k !== st.chinh));
        capNhatDem();
        if (st.chinh === 'th') veTinhHinh();
        if (st.chinh === 'xl' && window.BCTT_PC) window.BCTT_PC.ve($('boPanel_xl'));
    }

    // ---------------- Tình hình gửi báo cáo ----------------
    // 03/11/2026: 02 tình trạng gửi `Đã gửi BTP` / `Chưa gửi BTP`; lọc theo tình trạng gửi; cột Năm báo cáo, Gửi chậm; khối Tổng hợp dạng thẻ số liệu.
    // 06/11/2026: báo cáo đang trình phê duyệt lại sau khi đã gửi tính Chưa gửi BTP (dòng phụ ghi rõ)
    // 07/12/2026 (nhanhl2, SRS Tổng hợp quy tắc 1, 13, MH07): danh sách đơn vị là danh sách đơn vị cần tổng hợp của báo cáo tổng hợp thuộc kỳ đang lọc
    //   (cơ quan trung ương và Ủy ban nhân dân tỉnh); kỳ chưa lập báo cáo tổng hợp thì chưa có danh sách. Bộ lọc thêm «Đơn vị báo cáo», «Ngày gửi BTP: Từ ngày», «Đến ngày»
    // 07/12/2026 lần 2 (nhanhl2 báo ô chỉ có «Tất cả»): UI.combo lọc danh sách theo chữ đang có trong ô, nên ô ghi sẵn «Tất cả» chỉ hiện đúng mục đó.
    // Bấm hoặc gõ vào ô thì xóa chữ «Tất cả» để hiện đủ danh sách; rời ô mà để trống thì trả lại «Tất cả»
    const comboTatCa = el => {
        const xoa = () => { if (el.value === 'Tất cả') el.value = ''; };
        el.addEventListener('pointerdown', xoa);
        el.addEventListener('keydown', e => { if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'ArrowDown') { xoa(); el.dispatchEvent(new Event('input')); } });
        el.addEventListener('blur', () => setTimeout(() => { if (!el.value.trim()) el.value = 'Tất cả'; }, 160));
    };
    const ngayHop = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim()); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null; };
    // 07/12/2026 lần 3 (nhanhl2, SRS MH07 ô Đơn vị báo cáo): danh sách hiển thị dạng cây cha, con của cơ cấu tổ chức dùng chung (cctc_du_lieu.js)
    // 07/12/2026 lần 6: ô lọc dạng cây dùng chung với MH08 (bctt_cay_don_vi.js)
    const TV = window.BCTT_TV, tvBoDau = TV.boDau, tvTen = TV.ten, tvTien = TV.tien;
    // 07/12/2026 lần 7 (nhanhl2, SRS MH07): ô «Ngày gửi BTP: Đến ngày» mặc định là ngày hiện tại
    const homNay = () => { const d = new Date(), h = n => String(n).padStart(2, '0'); return h(d.getDate()) + '/' + h(d.getMonth() + 1) + '/' + d.getFullYear(); };
    function dsKy(y, p) { const bR = B.btpReportOf(y, p); return bR ? (bR.dsDv || B.dsDvTatCa()) : null; }
    function veTinhHinh() {
        const db = B.db();
        // 16/11/2026 (mục 6.7 kế hoạch, mặc định): danh sách năm chỉ lấy năm có báo cáo của đơn vị (mọi trạng thái), bỏ báo cáo tổng hợp của Bộ
        const nam = [...new Set(db.reports.filter(r => !B.isBtpReport(r)).map(r => r.year))].sort((a, b) => b - a);
        // 07/12/2026 lần 2 (SRS MH07, lỗi 8 phiếu rà soát): mặc định kỳ mới nhất đã lập báo cáo tổng hợp (năm lớn nhất; cùng năm thì kỳ chính thức mới hơn);
        // chưa có kỳ nào đã lập thì năm lớn nhất, kỳ số liệu thực tế
        if (!st.thKy.nam) {
            const lap = db.reports.filter(B.isBtpReport).sort((a, b) => b.year - a.year || (a.period === 'chinh_thuc' ? -1 : 1) - (b.period === 'chinh_thuc' ? -1 : 1))[0];
            st.thKy = { nam: String(lap && nam.indexOf(lap.year) >= 0 ? lap.year : nam[0]), ky: lap && nam.indexOf(lap.year) >= 0 ? lap.period : 'thuc_te', tg: '', dv: '', tu: '', den: homNay() };
        }
        const y = +st.thKy.nam, p = st.thKy.ky, han = B.hanGui(y, p), quaHan = new Date() >= han.quaTu;   // 16/11/2026: quá hạn từ ngày liền sau ngày cuối cùng còn được gửi
        const ds = dsKy(y, p), coDs = !!ds;
        const dong = (ds || []).map(k => {
            const r = db.reports.find(x => !B.isBtpReport(x) && B.dvTinh(ds, B.khoaDv(x)) === k && x.year === y && x.period === p);   // 07/12/2026 lần 2: tính cho đơn vị trong danh sách gần nhất trên đường lên gốc cây
            const daGui = !!r && r.status === ST.BH, ten = B.tenGui(k);
            return { k: k, ten: ten, kyBh: daGui && r.dvBc && r.dvBc !== ten ? r.dvBc : '', r: r, daGui: daGui, cham: daGui && guiCham(r), trinhLai: !!r && !daGui && !!(r.bkKy && r.bkKy.length) };
        });
        // Kỳ chưa lập báo cáo tổng hợp (lỗi 6 phiếu rà soát): thẻ Đã gửi BTP, Gửi chậm vẫn đếm mọi đơn vị đã gửi; thẻ Chưa gửi BTP ghi «-»
        const guiKy = coDs ? null : db.reports.filter(x => !B.isBtpReport(x) && x.year === y && x.period === p && x.status === ST.BH);
        const nGui = coDs ? dong.filter(d => d.daGui).length : guiKy.length, nCham = coDs ? dong.filter(d => d.cham).length : guiKy.filter(guiCham).length, nChua = dong.length - nGui;
        const tu = ngayHop(st.thKy.tu), den = ngayHop(st.thKy.den); if (den) den.setHours(23, 59, 59);
        const loc = d => (!st.thKy.tg || (st.thKy.tg === 'gui' ? d.daGui : st.thKy.tg === 'cham' ? d.cham : !d.daGui))
            && (!st.thKy.dv || st.thKy.dv === 'Tất cả' || ((ds || []).indexOf(st.thKy.dv) >= 0 && (d.k === st.thKy.dv || tvTien(d.k).indexOf(st.thKy.dv) >= 0))
                || (d.daGui && !!d.r && !!d.r.dvBc && tvBoDau(d.r.dvBc) === tvBoDau(tvTen(st.thKy.dv))))   // 07/12/2026 lần 4: cộng dòng có báo cáo đã gửi do đơn vị được chọn ký ban hành
            // 08/12/2026 (nhanhl2 trả lời): có ô Ngày gửi BTP thì chỉ còn đơn vị đã gửi có ngày gửi trong khoảng; đơn vị Chưa gửi BTP chỉ hiện khi 02 ô ngày cùng trống
            && (!(tu || den) || (d.daGui && (() => { const g = toDate(ngayGuiBo(d.r)); return !!g && (!tu || g >= tu) && (!den || g <= den); })()));
        // Thẻ số liệu bấm được: Click thẻ thì danh sách lọc theo mục của thẻ (đặt ô Tình trạng gửi tương ứng); Click lại thẻ đang lọc thì bỏ lọc. Kỳ chưa lập: thẻ ghi «-», không bấm được
        const the = (gt, icon, lopIcon, so, nhan) => !coDs
            ? `<div class="th-the" title="Kỳ này chưa lập báo cáo tổng hợp"><span class="th-icon ${gt === 'chua' ? 'trung' : lopIcon}"><i class="fa-solid ${icon}"></i></span><div><div class="th-so">${gt === 'chua' ? '-' : so}</div><div class="th-nhan">${nhan}</div></div></div>`
            : `<div class="th-the th-the-loc${st.thKy.tg === gt ? ' dang-loc' : ''}" role="button" tabindex="0" data-th-loc="${gt}" aria-pressed="${st.thKy.tg === gt}" title="${st.thKy.tg === gt ? 'Đang lọc danh sách theo «' + nhan + '». Click để bỏ lọc' : 'Click để lọc danh sách theo «' + nhan + '»'}"><span class="th-icon ${lopIcon}"><i class="fa-solid ${icon}"></i></span><div><div class="th-so">${so}</div><div class="th-nhan">${nhan}</div></div>${st.thKy.tg === gt ? '<span class="th-the-dau"><i class="fa-solid fa-filter"></i> Đang lọc</span>' : ''}</div>`;
        $('boPanel_th').innerHTML = `
        <div class="card-section" data-bpbd-filter>
            <div class="section-title" data-bpbd-filter-title><span><i class="fa-solid fa-filter"></i> Bộ lọc tìm kiếm</span></div>
            <div class="grid-4-cols">
                <div class="form-group"><label class="form-label" for="boThNam">Năm báo cáo</label><select id="boThNam" class="form-select" data-kieu="Enum(Integer(4))">${nam.map(v => `<option${String(v) === st.thKy.nam ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
                <div class="form-group"><label class="form-label" for="boThKy">Loại kỳ báo cáo</label><select id="boThKy" class="form-select" data-kieu="Enum(String(100))">${Object.keys(B.PERIODS).map(k => `<option value="${k}"${k === p ? ' selected' : ''}>${esc(B.PERIODS[k].label)}</option>`).join('')}</select></div>
                <div class="form-group" id="boThDvO"></div>
                <div class="form-group"><label class="form-label" for="boThTG">Tình trạng gửi</label><select id="boThTG" class="form-select" data-kieu="Enum(String(50))"><option value="">Tất cả</option><option value="gui"${st.thKy.tg === 'gui' ? ' selected' : ''}>Đã gửi BTP</option><option value="cham"${st.thKy.tg === 'cham' ? ' selected' : ''}>Gửi chậm</option><option value="chua"${st.thKy.tg === 'chua' ? ' selected' : ''}>Chưa gửi BTP</option></select></div>
                <div class="form-group"><label class="form-label" for="boThTu">Ngày gửi BTP: Từ ngày</label><input id="boThTu" class="form-control" data-kieu="Date" placeholder="dd/mm/yyyy" value="${esc(st.thKy.tu || '')}"><div class="error-message" id="boThTuErr"></div></div>
                <div class="form-group"><label class="form-label" for="boThDen">Ngày gửi BTP: Đến ngày</label><input id="boThDen" class="form-control" data-kieu="Date" placeholder="dd/mm/yyyy" value="${esc(st.thKy.den || '')}"><div class="error-message" id="boThDenErr"></div></div>
            </div>
            <div class="filter-actions">
                <button type="button" class="btn btn-secondary" id="boThXoa"><i class="fa-solid fa-filter-circle-xmark"></i> Xóa bộ lọc</button>
                <button type="button" class="btn btn-primary" id="boThTim"><i class="fa-solid fa-magnifying-glass"></i> Tìm kiếm</button>
            </div>
        </div>
        <div class="card-section th-tong">
            <div class="th-tieu-de"><span>Tổng hợp tình hình gửi báo cáo năm ${y} - ${esc(B.PERIODS[p].label)}</span><span class="th-han"><i class="fa-regular fa-calendar"></i> ${esc(han.cum)}</span></div><!-- 16/11/2026 (nhanhl2 duyệt đợt 2): câu thống nhất «Thời hạn gửi chậm nhất là ngày dd/mm/yyyy» -->
            <div class="th-cap-nhat"><i class="fa-regular fa-clock"></i> Dữ liệu cập nhật tới thời điểm hiện tại: <strong>${esc(B.nowText())}</strong></div>
            <div class="th-the-hang">
                ${the('gui', 'fa-circle-check', 'tot', nGui, 'Đã gửi BTP')}
                ${the('cham', 'fa-clock', 'canh', nCham, 'Gửi chậm')}
                ${the('chua', quaHan && nChua ? 'fa-circle-exclamation' : 'fa-hourglass-half', quaHan && nChua ? 'xau' : 'trung', nChua, 'Chưa gửi BTP')}
            </div>
        </div>
        <div class="card-section"><div class="table-container"><table class="custom-table" id="boThBang"><thead><tr>
            <th>STT</th><th>Năm báo cáo</th><th>Đơn vị báo cáo</th><th>Tình trạng gửi</th><th>Ngày gửi BTP</th><th>Gửi chậm</th>
        </tr></thead><tbody></tbody></table></div></div>`;
        // Ô Đơn vị báo cáo: Combobox có tìm kiếm theo danh sách đơn vị cần tổng hợp của kỳ đang chọn; đổi Năm hoặc Loại kỳ thì nạp lại danh sách
        // 07/12/2026 lần 2 (nhanhl2 báo: kỳ chưa lập chỉ có «Tất cả» trông như lỗi; SRS MH07 ô Đơn vị báo cáo): kỳ chưa lập báo cáo tổng hợp thì ô bị khóa,
        // hiển thị «Tất cả», dưới ô có dòng chữ nhỏ màu cam và Tooltip cùng nội dung; đổi sang kỳ đã lập thì ô mở lại với danh sách của kỳ
        const CHUA_LAP = 'Kỳ này chưa lập báo cáo tổng hợp nên chưa có danh sách đơn vị.';
        const veDv = (yy, pp) => {
            const dsY = dsKy(yy, pp), dsMoi = dsY || [];
            if (!dsY) {
                $('boThDvO').innerHTML = `<label class="form-label" for="boThDv">Đơn vị báo cáo</label><input id="boThDv" class="form-control" data-kieu="Enum(String(255))" value="Tất cả" disabled title="${CHUA_LAP}"><div class="th-dv-chua">${CHUA_LAP}</div>`;
                return;
            }
            TV.ve($('boThDvO'), { id: 'boThDv', nhan: 'Đơn vị báo cáo', goc: dsMoi, chonId: ($('boThDv') && $('boThDv').dataset.id) || st.thKy.dv || '', tatTitle: 'Đơn vị không có trong danh sách đơn vị cần tổng hợp của kỳ' });
        };
        veDv(y, p);
        $('boThNam').onchange = $('boThKy').onchange = () => veDv(+$('boThNam').value, $('boThKy').value);
    // 14/12/2026 (lỗi U10 phiếu rà soát): giữ chữ người dùng gõ khi ngày không có thật (31/02/2026), vì lịch tự đổi thành ngày khác; nút Tìm kiếm báo `Ngày không hợp lệ (dd/mm/yyyy)`
    // Giá trị ô ngày khi bấm Tìm kiếm: chữ người dùng gõ nếu không phải ngày có thật (lịch chưa kịp trả lại chữ gõ)
    const giaTriNgay = el => { const t = el._tho; if (t != null && t.trim() && !UI.ngayHopLe(t.trim())) { el.value = t; return t.trim(); } return el.value.trim(); };
    const giuChuNgay = el => { if (!el) return; el.addEventListener('input', e => { if (e.isTrusted) el._tho = el.value; }); el.addEventListener('blur', () => setTimeout(() => { const t = el._tho; el._tho = null; if (t != null && t.trim() && !UI.ngayHopLe(t.trim())) el.value = t; }, 0)); };
        if (UI.lich) ['boThTu', 'boThDen'].forEach(id => { UI.lich($(id)); giuChuNgay($(id)); });
        // 06/11/2026 (SRS MH07): khối Bộ lọc tìm kiếm thu gọn / mở rộng được (Accordion, mặc định mở); khối dựng sau khi trang tải nên phải gắn lại
        if (window.BpbdFilterToggle) window.BpbdFilterToggle.autoAttach();
        UI.luoi({
            bang: '#boThBang', duLieu: dong.filter(loc), kichThuoc: 50,
            rong: coDs ? 'Không có dữ liệu' : 'Kỳ báo cáo chưa lập báo cáo tổng hợp nên chưa có danh sách đơn vị cần tổng hợp. Lập báo cáo tổng hợp của kỳ tại tab Tổng hợp báo cáo để theo dõi tình hình gửi.',
            cot: [{ hien: (d, i) => i }, { hien: () => y },
                { hien: d => `<span class="cell-strong">${esc(d.ten)}</span>${d.kyBh ? `<span class="badge-sub">Cơ quan ký ban hành: ${esc(d.kyBh)}</span>` : ''}` },
                { hien: d => d.daGui ? '<span class="badge badge-success">Đã gửi BTP</span>' : `<span class="badge badge-secondary th-chua">Chưa gửi BTP</span>${d.trinhLai ? '<span class="badge-sub">Đơn vị đang trình phê duyệt lại báo cáo đã gửi</span>' : ''}` },
                { hien: d => d.daGui ? `<span class="nowrap">${esc(ngayGuiBo(d.r))}</span>` : '--' },
                { hien: d => d.daGui ? (d.cham ? '<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> Có</span>' : 'Không') : '--' }],
            // 06/11/2026 (yêu cầu khách hàng): bấm dòng của đơn vị Đã gửi BTP mở trang chi tiết báo cáo toàn trang. Dòng Chưa gửi BTP không bấm được.
            khiBamDong: d => { if (d.daGui) moChiTietToanTrang(d.r.id); },
            sauKhiVe: () => document.querySelectorAll('#boThBang tbody tr').forEach(tr => {
                if (tr.querySelector('.th-chua') || !tr.querySelector('.cell-strong')) tr.classList.remove('admin-row-clickable');
                else if (tr.classList.contains('admin-row-clickable')) tr.title = 'Bấm để xem chi tiết báo cáo';
            })
        });
        const baoLoiNgay = (id, msg) => { const el = $(id), er = $(id + 'Err'); el.classList.toggle('is-invalid', !!msg); er.textContent = msg || ''; er.style.display = msg ? 'block' : ''; };
        $('boThTim').onclick = () => {
            const vTu = giaTriNgay($('boThTu')), vDen = giaTriNgay($('boThDen')), dTu = ngayHop(vTu), dDen = ngayHop(vDen);
            const lTu = vTu && !dTu ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '', lDen = vDen && !dDen ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (dTu && dDen && dTu > dDen ? 'Từ ngày không được lớn hơn Đến ngày' : '');   // [MSG-ERR-VAL-007]
            baoLoiNgay('boThTu', lTu); baoLoiNgay('boThDen', lDen);
            if (lTu) { $('boThTu').focus(); return; } if (lDen) { $('boThDen').focus(); return; }
            st.thKy = { nam: $('boThNam').value, ky: $('boThKy').value, tg: $('boThTG').value, dv: $('boThDv').dataset.id || '', tu: vTu, den: vDen }; veTinhHinh();
        };
        $('boThXoa').onclick = () => { st.thKy = { nam: '', ky: '', tg: '', dv: '', tu: '', den: '' }; veTinhHinh(); };   // về mặc định: kỳ mới nhất đã lập
        // Click thẻ số liệu: lọc theo mục của thẻ, giữ các ô lọc khác; Click lại thẻ đang lọc thì bỏ lọc. Danh sách về trang đầu
        document.querySelectorAll('#boPanel_th [data-th-loc]').forEach(t => {
            const chon = () => { const gt = t.dataset.thLoc; st.thKy = Object.assign({}, st.thKy, { nam: String(y), ky: p, tg: st.thKy.tg === gt ? '' : gt }); veTinhHinh(); const k = document.querySelector('#boPanel_th .table-container'); if (k && k.scrollIntoView) k.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
            t.addEventListener('click', chon);
            t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chon(); } });
        });
    }

    // Trang chi tiết báo cáo của Sở toàn trang (06/11/2026): số liệu mới nhất Sở đang lưu, chỉ đọc, không có Lịch sử xử lý (nhanhl2 chọn).
    // Dựng trong khung #bcttApp của tab Tổng hợp báo cáo, ẩn thanh tab; «Quay lại» về tab Tình hình gửi báo cáo
    function moChiTietToanTrang(id) {
        $('boMainTabs').classList.add('hidden');
        $('boPanel_th').classList.add('hidden'); $('boPanel_xl').classList.add('hidden'); $('boPanel_tong').classList.remove('hidden');
        B.showDetail(id, () => { B.showList(); st.chinh = 'th'; veChinh(); window.scrollTo(0, 0); },
            { anLichSu: true, ghi: 'Số liệu mới nhất của đơn vị, tính tới ' + B.nowText() + ' (chỉ đọc).' });
        window.scrollTo(0, 0);
    }

    // ---------------- Khởi tạo ----------------
    function init() {
        if (damBao()) B.refresh();   // 16/11/2026 (lỗi U3): vẽ lại MH01 sau khi nạp dữ liệu mẫu 02 đơn vị gửi chậm
        $('boMainTabs').onclick = e => { const b = e.target.closest('[data-chinh]'); if (!b) return; st.chinh = b.dataset.chinh; if (st.chinh === 'tong') B.refresh(); veChinh(); };
        window.BCTT_KHI_DOI_VAI_TRO = () => { st.chinh = 'xl'; veChinh(); };
        veChinh();
    }
    window.BCTT_BO = { ve: veChinh, moChiTietToanTrang: moChiTietToanTrang, capNhatDem: capNhatDem, veTab: k => { st.chinh = k; if (k === 'tong') B.refresh(); veChinh(); } };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
