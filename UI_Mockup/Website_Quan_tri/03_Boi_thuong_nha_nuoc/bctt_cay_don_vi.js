/*
 * Ô lọc «Đơn vị báo cáo» dạng cây dùng chung của Tổng hợp báo cáo Công tác BTNN (SRS Tổng hợp, MH07 và MH08).
 * Tách ngày 07/12/2026 (nhanhl2 yêu cầu MH08 giống hệt MH07). Dữ liệu cây: ../01_Quan_tri_he_thong/cctc_du_lieu.js (nạp trước tệp này).
 * - Cây gồm các đơn vị gốc truyền vào, mọi đơn vị trực thuộc chúng (chọn được) và các đơn vị cha của chúng (chữ xám, không chọn được).
 * - Dòng «Tất cả» ở đầu; nhánh có con mặc định thu gọn, mở sẵn nhánh chứa đơn vị đang chọn; tìm theo mã hoặc tên, không dấu.
 * - Ô đang «Tất cả» thì bấm vào xóa chữ để hiện placeholder; rời ô trống thì về «Tất cả». Mã đơn vị đang chọn ở input.dataset.id.
 * CSS: các lớp th-tv-* trong xu_ly_bao_cao_cong_tac_btnn.html và bao_cao_cong_tac_btnn.html.
 * 07/12/2026 lần 2 (SRS Báo cáo quy tắc 18, MH02 ô «Đơn vị báo cáo» của người tạo thay): thêm tùy chọn để dùng làm ô chọn bắt buộc:
 * - duoc(id): nút chọn được; có hàm này thì cây gồm mọi đơn vị, nút khác chữ xám (title tatTitle).
 * - mo(id): trả về Tooltip khi nút là đơn vị chọn được về loại nhưng đang khóa (hiện mờ, không chọn được), ví dụ «Đơn vị đã có báo cáo của kỳ này».
 * - tatCa: false thì không có dòng «Tất cả», ô trống hiện placeholder. bat: false thì ô mờ, không mở được. doi(id): gọi khi chọn.
 */
(function () {
    'use strict';
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const cay = () => (window.CCTC_DU_LIEU || []).filter(n => !n.trangThai || n.trangThai === 'Đang hoạt động');
    const boDau = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
    const icon = n => n.loai === 'Nội bộ' ? `<span class="bctt-cay-ic"><i class="fa-solid ${n.parentId ? 'fa-building' : 'fa-building-shield'}"></i></span>` : '<span class="bctt-cay-ic ngoai"><i class="fa-solid fa-building-columns"></i></span>';
    const ten = id => { const n = cay().find(x => x.id === id); return n ? n.name : ''; };
    const tien = id => { const c = cay(), kq = []; let n = c.find(x => x.id === id), dem = 0; while (n && n.parentId && dem++ < 50) { kq.push(n.parentId); const cha = n.parentId; n = c.find(x => x.id === cha); } return kq; };
    const idTheoTen = t => { const n = cay().find(x => boDau(x.name) === boDau(t)); return n ? n.id : ''; };
    // Báo cáo của đơn vị gửi báo cáo k (mã nút) khớp đơn vị đã chọn sel khi: k là sel hoặc trực thuộc sel (nếu choCon), hoặc cơ quan ký ban hành dvBc là sel
    function khop(sel, k, dvBc, choCon) {
        if (!sel) return true;
        if (choCon !== false && k && (k === sel || tien(k).indexOf(sel) >= 0)) return true;
        return !!dvBc && boDau(dvBc) === boDau(ten(sel));
    }
    // Vẽ ô lọc vào khối hop. o: { id, nhan, goc: [mã nút], chonId, tatTitle, duoc, mo, tatCa, placeholder, bat, batBuoc, doi }
    function ve(hop, o) {
        const c = cay(), coTrong = {}, hienCay = {}, tatCa = o.tatCa !== false, rong = tatCa ? 'Tất cả' : '';
        const moTip = id => (typeof o.mo === 'function' ? o.mo(id) || '' : '');
        if (typeof o.duoc === 'function') c.forEach(n => { hienCay[n.id] = 1; if (o.duoc(n.id) && !moTip(n.id)) coTrong[n.id] = 1; });
        (o.goc || []).forEach(id => { coTrong[id] = 1; hienCay[id] = 1; tien(id).forEach(a => { hienCay[a] = 1; }); });
        const them = id => c.filter(n => n.parentId === id).forEach(x => { coTrong[x.id] = 1; hienCay[x.id] = 1; them(x.id); });
        (o.goc || []).forEach(them);
        const nut = c.filter(n => hienCay[n.id]), con = id => nut.filter(n => (n.parentId || null) === id);
        const chonId = o.chonId && coTrong[o.chonId] ? o.chonId : '';
        const tenCua = id => { const n = nut.find(x => x.id === id); return n ? n.name : rong; };
        hop.innerHTML = `<label class="form-label" for="${o.id}">${esc(o.nhan || 'Đơn vị báo cáo')}${o.batBuoc ? '<span style="color:red;">*</span>' : ''}</label><div class="th-tv"><input id="${o.id}" class="form-control" data-kieu="Enum(String(255))" autocomplete="off" placeholder="${esc(o.placeholder || 'Tìm theo tên đơn vị...')}" value="${esc(chonId ? tenCua(chonId) : rong)}" data-id="${esc(chonId)}"${o.bat === false ? ' disabled' : ''}><i class="fa-solid fa-chevron-down th-tv-mui"></i><div class="th-tv-list" role="listbox" hidden></div></div>`;
        const inp = hop.querySelector('input'), list = hop.querySelector('.th-tv-list'), moNhanh = {};
        const moSan = () => { Object.keys(moNhanh).forEach(k => delete moNhanh[k]); if (inp.dataset.id) tien(inp.dataset.id).forEach(a => { moNhanh[a] = true; }); };
        moSan();
        const veDs = () => {
            const q = boDau(inp.value === tenCua(inp.dataset.id) || (tatCa && inp.value === 'Tất cả') ? '' : inp.value.trim());
            let hien = null;
            if (q) { hien = {}; nut.forEach(n => { if (boDau(n.name).indexOf(q) >= 0 || boDau(n.id).indexOf(q) >= 0) { hien[n.id] = 1; tien(n.id).forEach(a => { hien[a] = 1; }); } }); }
            const veNut = (n, cap) => {
                if (hien && !hien[n.id]) return '';
                const cc = con(n.id).filter(x => !hien || hien[x.id]), coCon = cc.length > 0, mo = hien ? true : !!moNhanh[n.id], duoc = !!coTrong[n.id], tip = duoc ? '' : moTip(n.id);
                return `<div class="th-tv-dong${duoc ? '' : tip ? ' tat mo' : ' tat'}${inp.dataset.id === n.id ? ' chon' : ''}" data-id="${esc(n.id)}" style="padding-left:${8 + cap * 18}px"${duoc ? ' role="option"' : ` title="${esc(tip || o.tatTitle || 'Đơn vị không chọn được')}"`}>`
                    + `<span class="th-tv-mo" data-mo="${esc(n.id)}">${coCon ? `<i class="fa-solid ${mo ? 'fa-angle-down' : 'fa-angle-right'}"></i>` : ''}</span>${icon(n)}<span class="th-tv-ten">${esc(n.name)}</span></div>`
                    + (coCon && mo ? cc.map(x => veNut(x, cap + 1)).join('') : '');
            };
            const than = con(null).map(n => veNut(n, 0)).join('');
            list.innerHTML = (q || !tatCa ? '' : `<div class="th-tv-dong${inp.dataset.id ? '' : ' chon'}" data-id="" role="option" style="padding-left:8px"><span class="th-tv-mo"></span><span class="th-tv-ten">Tất cả</span></div>`)
                + (than || '<div class="combo-empty">Không tìm thấy kết quả</div>');
        };
        const moDs = () => { if (inp.disabled) return; /* 09/12/2026: ô mờ (chưa chọn đủ Năm, Loại kỳ) không mở danh sách; Chromium vẫn gửi sự kiện chuột cho ô bị khóa */ if (list.hidden) { moSan(); list.hidden = false; veDs(); } };
        const dong = () => { list.hidden = true; };
        const xoaTatCa = () => { if (tatCa && !inp.dataset.id && inp.value === 'Tất cả') inp.value = ''; };
        inp.addEventListener('pointerdown', () => { xoaTatCa(); if (inp.value && inp.value === tenCua(inp.dataset.id)) inp.select(); moDs(); });
        inp.addEventListener('focus', () => { xoaTatCa(); moDs(); });
        inp.addEventListener('input', () => { if (inp.disabled) return; list.hidden = false; veDs(); });
        inp.addEventListener('keydown', e => { if (e.key === 'Escape') { dong(); inp.blur(); } if (e.key === 'ArrowDown') moDs(); });
        inp.addEventListener('blur', () => setTimeout(() => { dong(); inp.value = inp.dataset.id ? tenCua(inp.dataset.id) : rong; }, 160));
        list.addEventListener('mousedown', e => {
            e.preventDefault();
            const m = e.target.closest('[data-mo]');
            if (m && m.innerHTML) { const id = m.dataset.mo; moNhanh[id] = !moNhanh[id]; veDs(); return; }
            const d = e.target.closest('.th-tv-dong'); if (!d || d.classList.contains('tat')) return;
            inp.dataset.id = d.dataset.id; inp.value = d.dataset.id ? tenCua(d.dataset.id) : rong; dong(); inp.blur();
            if (typeof o.doi === 'function') o.doi(d.dataset.id);
        });
        return inp;
    }
    window.BCTT_TV = { cay, boDau, icon, ten, tien, idTheoTen, khop, ve };
})();
