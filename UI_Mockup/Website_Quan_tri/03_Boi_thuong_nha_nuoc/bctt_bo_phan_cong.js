/*
 * bctt_bo_phan_cong.js — Tab «Xử lý báo cáo» của trang Tổng hợp báo cáo Công tác BTNN, phía Bộ Tư pháp (xu_ly_bao_cao_cong_tac_btnn.html).
 * Sinh bởi skill /tao-ui ngày 07/12/2026 từ SRS Tổng hợp báo cáo Công tác BTNN (quy tắc 7, 11, 12; MH08, MH09); nhanhl2 chốt cùng ngày:
 *   - Báo cáo của đơn vị đã gửi Bộ Tư pháp được phân công xuống các cấp, tới cán bộ phụ trách tổng hợp. Không rà soát, không đánh giá,
 *     không trả lại, không trình ký ở bước này.
 *   - Phân công theo quyền «Phân công» và đơn vị công tác (không theo Nhóm lãnh đạo), 02 hình thức như Tiếp nhận hồ sơ: «Phân công» (giao đơn vị
 *     trực thuộc cấp dưới trực tiếp, chọn thêm Lãnh đạo nhận) và «Chuyển chuyên viên phụ trách trực tiếp» (cán bộ chủ trì, cán bộ phối hợp).
 *   - Báo cáo «Chờ phân công»: Lãnh đạo Bộ hoặc Lãnh đạo Cục (có quyền Phân công) đều phân công được.
 *   - 08/12/2026: bỏ «Phân công lại», thay bằng «Thu hồi» như Tiếp nhận hồ sơ (SRS Tổng hợp quy tắc 12). Chỉ thu hồi lượt chuyển gần nhất, tại
 *     tab con «Đã xử lý» hoặc trang chi tiết mở từ tab đó; lượt bị thu hồi bị xóa khỏi «Quá trình phân công», báo cáo về trạng thái trước lượt.
 *     Lượt «Chuyển chuyên viên phụ trách trực tiếp» luôn thu hồi được. Mockup coi quyền «Thu hồi» gán cùng tài khoản có quyền «Phân công».
 *   - 07/12/2026 lần 2 (nhanhl2): chỉ còn 03 trạng thái «Chờ phân công», «Đang phân công», «Đã phân công» (đã có cán bộ chủ trì);
 *     việc đưa số liệu vào báo cáo tổng hợp không đổi trạng thái, chỉ ghi ở cột «Đưa vào tổng hợp» và dòng phụ.
 *   - Không gửi thông báo chuông (giống phân công tại Tiếp nhận hồ sơ); việc mới báo bằng Badge.
 * Dữ liệu phân công lưu trong khóa pcBo của dữ liệu chung window.BCTT (localStorage của bctt_bao_cao.js).
 */
(function () {
    'use strict';
    const B = window.BCTT;
    if (!B || B.MODE !== 'bo' || !window.UI || B.NHUNG) return;
    const ST = B.ST, esc = B.esc, $ = id => document.getElementById(id);

    // ---------------- Cơ cấu tổ chức và tài khoản giả lập ----------------
    const DV = {
        BTP: { ten: 'Bộ Tư pháp', cap: 0, cha: null },
        CUC: { ten: 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', cap: 1, cha: 'BTP' },
        PHONG: { ten: 'Phòng Quản lý nghiệp vụ về bồi thường nhà nước', cap: 2, cha: 'CUC' }
    };
    // pc: có quyền Phân công; ld: thuộc Nhóm Lãnh đạo; sua: có quyền Lập, Đồng bộ số liệu, Sửa, Lưu báo cáo tổng hợp; vai: vai trò giả lập
    const NG = [
        { id: 'oanhdh', ten: 'Đặng Hoàng Oanh', cv: 'Lãnh đạo Bộ', dv: 'BTP', pc: true, ld: true, vai: 'ld_bo' },
        { id: 'cuctruong', ten: 'Nguyễn Văn Cục Trưởng', cv: 'Cục trưởng', dv: 'CUC', pc: true, ld: true, sua: true, vai: 'ld_cuc' },
        { id: 'hanglm', ten: 'Lê Thị Minh Hằng', cv: 'Phó Cục trưởng', dv: 'CUC', pc: true, ld: true, sua: true },
        { id: 'tpbt', ten: 'Trần Văn Bồi Thường', cv: 'Trưởng phòng', dv: 'PHONG', pc: true, ld: true, sua: true, vai: 'ld_phong_btp' },
        { id: 'tuanpq', ten: 'Phạm Quốc Tuấn', cv: 'Phó Trưởng phòng', dv: 'PHONG', pc: true, ld: true, sua: true },
        { id: 'canbonv', ten: 'Nguyễn Văn Cán Bộ', cv: 'Chuyên viên', dv: 'PHONG', sua: true, vai: 'cb_btp' },
        { id: 'hatt', ten: 'Trần Thị Thu Hà', cv: 'Chuyên viên', dv: 'PHONG', sua: true, vai: 'cb_btp2' },
        { id: 'thanhvv', ten: 'Vũ Văn Thành', cv: 'Chuyên viên', dv: 'CUC', sua: true }
    ];
    // 07/12/2026 lần 5 (SRS Tổng hợp quy tắc 12, MH09): lấy thêm các cục, vụ, phòng trực thuộc Bộ Tư pháp từ cây cơ cấu tổ chức dùng chung,
    // để Lãnh đạo Bộ chọn được mọi đơn vị trực thuộc Bộ ở mọi cấp khi chọn Hình thức «Phân công»
    (function () {
        const ds = window.CCTC_DU_LIEU || [], MA = { 'BTP-01': 'BTP', 'CĐK-01': 'CUC', 'PLN-02': 'PHONG' }, ma = id => MA[id] || id;
        let thuTu = 0;
        const them = (pid, cap) => ds.filter(x => x.parentId === pid && x.trangThai !== 'Ngừng hoạt động').forEach(x => {
            const k = ma(x.id);
            if (!DV[k]) DV[k] = { ten: x.name, cap: cap, cha: ma(pid) };
            DV[k].thuTu = ++thuTu; them(x.id, cap + 1);
        });
        them('BTP-01', 1);
    })();
    const ng = id => NG.find(n => n.id === id);
    const toi = () => NG.find(n => n.vai === B.role()) || { id: '', ten: '', dv: '' };
    const conCua = (dv, goc) => { for (let d = dv; d; d = DV[d].cha) if (d === goc) return true; return false; };

    // ---------------- Thời gian ----------------
    const tg = s => { const m = /(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(String(s || '')); return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime() : 0; };
    const pad = n => String(n).padStart(2, '0');
    const chu = t => { const d = new Date(t); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };

    // ---------------- Báo cáo trên tab ----------------
    const db = () => B.db();
    const kho = () => { const d = db(); d.pcBo = d.pcBo || {}; return d.pcBo; };
    // Báo cáo đã từng gửi Bộ Tư pháp (đang Đã gửi BTP, hoặc đang trình phê duyệt lại sau khi đã gửi) ở lại tab (quy tắc 11)
    const dsBaoCao = () => (db() ? db().reports : []).filter(r => !B.isBtpReport(r) && (r.status === ST.BH || (r.bkKy && r.bkKy.length)));
    // 07/12/2026 (SRS Tổng hợp quy tắc 1): cột, ô lọc «Đơn vị báo cáo» ghi tên đơn vị gửi báo cáo (Ủy ban nhân dân tỉnh hoặc cơ quan trung ương);
    // dòng phụ «Cơ quan ký ban hành» chỉ khi cơ quan ký khác đơn vị gửi báo cáo
    const diaPhuong = r => B.tenGui(B.khoaDv(r));
    // 07/12/2026 lần 6: mã nút trên cây cơ cấu tổ chức của đơn vị gửi báo cáo
    const nutDv = r => { const k = B.nutCuaKhoa(B.khoaDv(r)); return window.BCTT_TV.ten(k) ? k : window.BCTT_TV.idTheoTen(diaPhuong(r)); };
    const dvBc = r => r.dvBc || r.unitName;
    const lanGui = r => (r.bkKy ? r.bkKy.length : 0) + (r.status === ST.BH ? 1 : 0);
    const ngayGui = r => (r.issued && r.issued.at) || ((r.bkKy || []).slice(-1)[0] || {}).at || r.sentAt || '';
    const guiCham = r => { const t = tg(ngayGui(r)); return !!t && t >= B.hanGui(r.year, r.period).quaTu.getTime(); };
    const dangTrinhLai = r => r.status !== ST.BH && !!(r.bkKy && r.bkKy.length);
    // Lần đổi số liệu gần nhất của đơn vị: lần ký số ban hành, hoặc lần Cán bộ Sở Click «Lưu» sau khi gửi (quy tắc 11)
    const lanDoi = r => Math.max(tg(r.issued && r.issued.at), tg(r.capNhatSauGui && r.capNhatSauGui.at), ...(r.bkKy || []).map(k => tg(k.at)));
    // Số liệu của báo cáo đã được đưa vào báo cáo tổng hợp của kỳ chưa (theo bản chụp lần lập hoặc đồng bộ gần nhất)
    function tongHop(r) {
        const b = B.btpReportOf(r.year, r.period);
        if (!b || !b.src || !b.src.at) return null;
        // Báo cáo tổng hợp có bản chụp: xét theo bản chụp. Báo cáo tổng hợp mẫu chưa có bản chụp: báo cáo được tổng hợp khi đã gửi lần đầu trước thời điểm đó
        const dau = tg(((r.bkKy || [])[0] || {}).at || (r.issued && r.issued.at));
        if (b.src.snap ? !b.src.snap[r.id] : !(dau && dau <= tg(b.src.at))) return null;
        return { at: b.src.at, cu: tg(b.src.at) < lanDoi(r) };
    }
    const hs = r => { const k = kho(); if (!k[r.id]) k[r.id] = { luot: [], ls: [] }; return k[r.id]; };
    const hieuLuc = r => hs(r).luot.filter(l => l.tt !== 'thay');
    const cuoi = r => { const L = hieuLuc(r); return L[L.length - 1] || null; };
    function trangThai(r) {
        const c = cuoi(r);
        if (!c) return 'cho';
        if (c.ht === 'pc') return 'dang';
        return 'da';
    }
    const TEN_TT = { cho: 'Chờ phân công', dang: 'Đang phân công', da: 'Đã phân công' };
    const LOP_TT = { cho: 'badge-warning', dang: 'badge-info', da: 'badge-success' };
    // 14/12/2026 (SRS Tổng hợp quy tắc 11, ý «Dấu rà soát của cán bộ chủ trì»): dấu gắn với lượt chuyển chuyên viên, mặc định «Chưa rà soát»; lượt bị thu hồi thì dấu mất theo
    const daRaSoat = r => { const c = cuoi(r); return trangThai(r) === 'da' && !!(c && c.raSoat); };
    const TEN_RS = { chua: 'Chưa rà soát', da: 'Đã rà soát' };
    const duocRaSoat = (r, u) => trangThai(r) === 'da' && cuoi(r).chuTri === u.id;
    const lyDoKhongRaSoat = (r, u) => trangThai(r) !== 'da' ? 'Báo cáo chưa giao cho cán bộ chủ trì' : (cuoi(r).chuTri !== u.id ? 'Chỉ cán bộ chủ trì được đánh dấu rà soát' : '');
    const nutRaSoat = (r, u) => { const ly = lyDoKhongRaSoat(r, u), da = daRaSoat(r);
        return UI.nutThaoTac(da ? 'danh-dau-chua-ra-soat' : 'danh-dau-da-ra-soat', { title: da ? 'Đánh dấu chưa rà soát' : 'Đánh dấu đã rà soát', tat: !!ly, lyDo: ly, data: { rs: 1, id: r.id } }); };
    // Số liệu mới nhất của báo cáo chưa được đưa vào báo cáo tổng hợp (chưa tổng hợp, hoặc đơn vị đổi số liệu sau lần tổng hợp gần nhất)
    const chuaDua = r => { const th = tongHop(r); return !th || th.cu; };
    const chuTri = r => { const c = cuoi(r); return c && c.ht === 'ccv' ? c.chuTri : ''; };
    const phoiHop = r => { const c = cuoi(r); return c && c.ht === 'ccv' ? (c.phoiHop || []) : []; };

    // Người được giao phân công (quy tắc 12)
    function duocGiao(r, u) {
        if (!u.pc) return false;
        const t = trangThai(r);
        if (t === 'cho') return u.dv === 'BTP' || u.dv === 'CUC';
        if (t !== 'dang') return false;
        const c = cuoi(r), ld = (c.ldNhan || []).filter(id => { const n = ng(id); return n && n.pc && n.dv === c.nhan; });
        return ld.length ? ld.indexOf(u.id) >= 0 : u.dv === c.nhan;
    }
    // Người được thu hồi (quy tắc 12): có quyền Thu hồi (mockup: tài khoản có quyền Phân công), thuộc đơn vị đã thực hiện lượt chuyển gần nhất,
    // hoặc là Lãnh đạo nhận của lượt Phân công liền trước. Chỉ thu hồi lượt chuyển gần nhất; lượt Chuyển chuyên viên luôn thu hồi được
    function lyDoKhongThuHoi(r, u) {
        const L = hieuLuc(r), c = L[L.length - 1], truoc = L[L.length - 2];
        if (!c) return 'Báo cáo chưa được phân công';
        if (!u.pc) return 'Bạn không có quyền thu hồi';
        if (u.dv === c.tu || (truoc && truoc.ht === 'pc' && (truoc.ldNhan || []).indexOf(u.id) >= 0)) return '';
        if (L.some(l => l.tu === u.dv)) return c.ht === 'pc' ? 'Đơn vị nhận đã phân công tiếp' : 'Đơn vị nhận đã chuyển chuyên viên phụ trách trực tiếp';
        return 'Bạn không thực hiện lượt chuyển gần nhất';
    }
    const duocThuHoi = (r, u) => !lyDoKhongThuHoi(r, u);
    // 07/12/2026 lần 3 (SRS quy tắc 11, nhanhl2 chốt): Chờ xử lý = báo cáo đang chờ chính người dùng phân công, và báo cáo `Đã phân công` mà người dùng là cán bộ chủ trì
    // 07/12/2026 lần 6 (nhanhl2 chốt): báo cáo `Đã phân công` luôn ở Chờ xử lý của chuyên viên được giao, gồm cán bộ chủ trì và cán bộ phối hợp
    // 14/12/2026 (nhanhl2, SRS quy tắc 11): báo cáo «Đã phân công» ở «Chờ xử lý» của chuyên viên khi còn «Chưa rà soát»; «Đã rà soát» thì sang «Đã xử lý»
    const chuyenVien = (r, u) => trangThai(r) === 'da' && (chuTri(r) === u.id || phoiHop(r).indexOf(u.id) >= 0);
    const choToi = (r, u) => duocGiao(r, u) || (chuyenVien(r, u) && !daRaSoat(r));
    // Đã xử lý = báo cáo người dùng đã Phân công hoặc Chuyển chuyên viên và không còn chờ người dùng; lượt bị thu hồi đã bị xóa nên bên nhận cũ
    // không còn thấy báo cáo (08/12/2026, bỏ Phân công lại); người không có việc gì với báo cáo thì không thấy
    const daXuLy = (r, u) => !choToi(r, u) && (hieuLuc(r).some(l => l.nguoi === u.id) || (chuyenVien(r, u) && daRaSoat(r)));
    // 07/12/2026 lần 2: bỏ BCTT_CHU_TRI_KY - mọi người có quyền Lập… cập nhật báo cáo tổng hợp của mọi kỳ, không cần là cán bộ chủ trì

    // ---------------- Nội dung lượt chuyển và lịch sử ----------------
    function noiDung(l) {
        const ai = (ng(l.nguoi) || {}).ten || l.nguoi, tu = DV[l.tu].ten;
        let s = l.ht === 'pc'
            ? ai + ' (' + tu + ') phân công ' + DV[l.nhan].ten + ' - ' + ((l.ldNhan || []).length ? l.ldNhan.map(id => (ng(id) || {}).ten || id).join(', ') : 'Người được phân quyền phân công của ' + DV[l.nhan].ten)
            : ai + ' (' + tu + ') chuyển chuyên viên phụ trách trực tiếp ' + ((ng(l.chuTri) || {}).ten || l.chuTri);
        if (l.ht === 'ccv' && (l.phoiHop || []).length) s += '\nPhối hợp: ' + l.phoiHop.map(id => (ng(id) || {}).ten || id).join(', ');
        if (l.yk) s += '\nÝ kiến chỉ đạo: ' + l.yk;
        return s;
    }
    function tinhTrangLuot(r, l) {
        const c = cuoi(r);
        if (c !== l) return 'Đã xử lý';
        if (l.ht === 'ccv') { const t = tongHop(r); if (t && !t.cu && tg(t.at) >= tg(l.at)) return 'Đã xử lý'; }
        return l.xemAt ? 'Chưa xử lý - Đã xem lúc ' + l.xemAt : 'Chưa xử lý - Chưa xem';
    }
    // Lịch sử xử lý tại Bộ Tư pháp: sự kiện của đơn vị (gửi, trình lại, cập nhật số liệu), lần đưa vào báo cáo tổng hợp và các lượt phân công
    function lichSu(r) {
        const ds = [], bk = r.bkKy || [];
        bk.forEach((k, i) => {
            ds.push({ at: k.at, ai: k.signer || '', tt: 'Gửi báo cáo', nd: dvBc(r) + ' gửi báo cáo lần ' + (i + 1) + '.' });
            if (k.thayLuc) ds.push({ at: k.thayLuc, ai: k.thayBoi || '', tt: 'Đơn vị trình phê duyệt lại', nd: '' });
        });
        if (r.status === ST.BH && r.issued) ds.push({ at: r.issued.at, ai: r.issued.signer || '', tt: 'Gửi báo cáo', nd: dvBc(r) + ' gửi báo cáo lần ' + (bk.length + 1) + '.' });
        if (r.capNhatSauGui) ds.push({ at: r.capNhatSauGui.at, ai: r.capNhatSauGui.by || '', tt: 'Đơn vị cập nhật số liệu', nd: '' });
        const b = B.btpReportOf(r.year, r.period), dau = tg(bk.length ? bk[0].at : ngayGui(r));
        if (b) (b.history || []).forEach(h => {
            if ((h.action === 'Lập báo cáo tổng hợp' || h.action === 'Đồng bộ số liệu từ các đơn vị') && tg(h.at) >= dau && r.status === ST.BH)
                ds.push({ at: h.at, ai: h.actor, tt: 'Đưa vào báo cáo tổng hợp', nd: h.action === 'Lập báo cáo tổng hợp' ? 'Lập báo cáo tổng hợp' : 'Đồng bộ số liệu từ các đơn vị' });
        });
        hs(r).ls.forEach(x => ds.push(x));
        return ds.sort((a, b2) => tg(b2.at) - tg(a.at));
    }

    // ---------------- Dữ liệu mẫu phân công (chạy một lần) ----------------
    function seed() {
        const d = db();
        if (!d || d.pcSeed === 'pc1') return;
        // Báo cáo tổng hợp mẫu (chưa có bản chụp) ghi thời điểm đồng bộ là lúc tải trang; đặt lại theo lần lập hoặc đồng bộ gần nhất trong
        // Lịch sử xử lý của chính báo cáo đó, để báo cáo đơn vị gửi sau lần đó hiện đúng «Đang tổng hợp», «Có số liệu mới chưa tổng hợp»
        d.reports.filter(b => B.isBtpReport(b) && b.src && !b.src.snap).forEach(b => {
            const h = (b.history || []).filter(x => x.action === 'Lập báo cáo tổng hợp' || x.action === 'Đồng bộ số liệu từ các đơn vị').slice(-1)[0];
            if (h && tg(h.at) < tg(b.src.at)) b.src.at = h.at;
        });
        // Kỳ của các năm trước năm mới nhất: thêm 01 lần đồng bộ số liệu sau ngày gửi cuối của kỳ, để có báo cáo «Đã tổng hợp»;
        // kỳ của năm mới nhất giữ nguyên để có báo cáo «Chưa tổng hợp», «Đang tổng hợp»
        const namMoi = Math.max(...d.reports.map(x => x.year));
        d.reports.filter(b => B.isBtpReport(b) && b.src && !b.src.snap && b.year < namMoi).forEach(b => {
            const ky = dsBaoCao().filter(x => x.year === b.year && x.period === b.period);
            const t = Math.max(0, ...ky.map(lanDoi));
            if (!t || t < tg(b.src.at)) return;
            const at = chu(t + 3600000), n = ky.filter(x => x.status === ST.BH).length;
            b.src.at = at;
            b.history = (b.history || []).concat([{ at: at, actor: 'Nguyễn Văn Cán Bộ', action: 'Đồng bộ số liệu từ các đơn vị', note: 'Tổng hợp từ ' + n + ' báo cáo đã gửi (' + n + '/' + B.PROVINCES.length + ' đơn vị).' }])
                .sort((x, y) => tg(x.at) - tg(y.at));
        });
        const ds = dsBaoCao().slice().sort((a, b) => tg(ngayGui(b)) - tg(ngayGui(a)));
        const them = (r, phut, l) => { const t = tg(ngayGui(r)) + phut * 60000; l.at = chu(t); l.tt = l.tt || ''; hs(r).luot.push(l); hs(r).ls.push({ at: l.at, ai: ng(l.nguoi).ten, tt: l.ht === 'pc' ? 'Phân công' : 'Chuyển chuyên viên phụ trách trực tiếp', nd: noiDung(l) }); };
        ds.forEach((r, i) => {
            switch (i % 6) {
                case 1: them(r, 90, { ht: 'pc', tu: 'BTP', nguoi: 'oanhdh', nhan: 'CUC', ldNhan: ['cuctruong'], yk: 'Giao Cục chỉ đạo tổng hợp số liệu của địa phương.' }); break;
                case 2: them(r, 120, { ht: 'pc', tu: 'CUC', nguoi: 'cuctruong', nhan: 'PHONG', ldNhan: [] }); break;
                case 3:
                    them(r, 60, { ht: 'pc', tu: 'CUC', nguoi: 'cuctruong', nhan: 'PHONG', ldNhan: ['tpbt'] });
                    them(r, 180, { ht: 'ccv', tu: 'PHONG', nguoi: 'tpbt', chuTri: 'canbonv', phoiHop: [], yk: 'Tổng hợp trước ngày 10 của tháng.' }); break;
                case 4:
                    them(r, 45, { ht: 'pc', tu: 'BTP', nguoi: 'oanhdh', nhan: 'CUC', ldNhan: [] });
                    them(r, 150, { ht: 'pc', tu: 'CUC', nguoi: 'hanglm', nhan: 'PHONG', ldNhan: ['tpbt'] });
                    them(r, 240, { ht: 'ccv', tu: 'PHONG', nguoi: 'tpbt', chuTri: 'hatt', phoiHop: ['canbonv'] }); break;
                case 5: them(r, 100, { ht: 'ccv', tu: 'CUC', nguoi: 'cuctruong', chuTri: 'canbonv', phoiHop: ['thanhvv'], yk: 'Đồng chí trực tiếp tổng hợp báo cáo này.' }); break;
                default: break;   // Chờ phân công
            }
            const l = hs(r).luot;
            if (l.length > 1) l.slice(0, -1).forEach(x => { x.xemAt = x.xemAt || chu(tg(x.at) + 20 * 60000); });
        });
        d.pcSeed = 'pc1'; B.save();
    }

    // ---------------- MH08 - Danh sách báo cáo cần xử lý ----------------
    // 07/12/2026 (nhanhl2): ô Năm báo cáo mặc định là năm hiện tại
    const NAM_HT = String(new Date().getFullYear());
    // 07/12/2026 lần 7 (nhanhl2, SRS MH08): thêm ô «Ngày gửi BTP: Từ ngày», «Đến ngày»; Đến ngày mặc định là ngày hiện tại
    const homNay = () => { const d = new Date(), h = n => String(n).padStart(2, '0'); return h(d.getDate()) + '/' + h(d.getMonth() + 1) + '/' + d.getFullYear(); };
    const ngayHop = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim()); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null; };
    const locMacDinh = () => ({ nam: NAM_HT, ky: '', dp: '', tt: '', tu: '', den: homNay() });
    const st = { con: 'cho', loc: locMacDinh(), chon: new Set(), luoi: null };
    // 07/12/2026 lần 2 (nhanhl2 báo ô chỉ có «Tất cả»): UI.combo lọc danh sách theo chữ đang có trong ô, nên ô ghi sẵn «Tất cả» chỉ hiện đúng mục đó.
    // Bấm hoặc gõ vào ô thì xóa chữ «Tất cả» để hiện đủ danh sách; rời ô mà để trống thì trả lại «Tất cả»
    function demCho() { seed(); const u = toi(); return dsBaoCao().filter(r => choToi(r, u)).length; }
    function ve(panel) {
        panel = panel || $('boPanel_xl');
        if (!panel) return;
        seed();   // dữ liệu chung nạp sau khi tệp này chạy, nên dữ liệu mẫu phân công tạo ở lần vẽ đầu
        const u = toi(), tatCa = dsBaoCao(), nCho = tatCa.filter(r => choToi(r, u)).length;
        const nam = [...new Set(tatCa.map(r => r.year).concat(+NAM_HT))].sort((a, b) => b - a);
        const coThanh = !!u.pc && st.con === 'cho';
        panel.innerHTML = `
        <div class="tab-bar tab-con" id="pcTabCon" role="tablist">
            <button type="button" class="tab-btn${st.con === 'cho' ? ' active' : ''}" data-con="cho"><i class="fa-solid fa-inbox"></i> Chờ xử lý <span class="tab-count" id="pcDemCho"${nCho ? '' : ' style="display:none"'}>${nCho}</span></button>
            <button type="button" class="tab-btn${st.con === 'da' ? ' active' : ''}" data-con="da"><i class="fa-solid fa-check-double"></i> Đã xử lý</button>
        </div>
        <div class="card-section" data-bpbd-filter>
            <div class="section-title" data-bpbd-filter-title><span><i class="fa-solid fa-filter"></i> Bộ lọc tìm kiếm</span></div>
            <div class="grid-4-cols">
                <div class="form-group"><label class="form-label" for="pcLocNam">Năm báo cáo</label><select id="pcLocNam" class="form-select" data-kieu="Enum(Integer(4))"><option value="">Tất cả</option>${nam.map(v => `<option${String(v) === st.loc.nam ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
                <div class="form-group"><label class="form-label" for="pcLocKy">Loại kỳ báo cáo</label><select id="pcLocKy" class="form-select" data-kieu="Enum(String(100))"><option value="">Tất cả</option>${Object.keys(B.PERIODS).map(k => `<option value="${k}"${k === st.loc.ky ? ' selected' : ''}>${esc(B.PERIODS[k].label)}</option>`).join('')}</select></div>
                <div class="form-group" id="pcLocDpO"></div>
                <div class="form-group"><label class="form-label" for="pcLocTt">Trạng thái xử lý</label><select id="pcLocTt" class="form-select" data-kieu="Enum(String(50))"><option value="">Tất cả</option>${Object.keys(TEN_TT).map(k => `<option value="${k}"${k === st.loc.tt ? ' selected' : ''}>${TEN_TT[k]}</option>`).join('')}</select></div>
                <div class="form-group"><label class="form-label" for="pcLocTu">Ngày gửi BTP: Từ ngày</label><input id="pcLocTu" class="form-control" data-kieu="Date" placeholder="dd/mm/yyyy" value="${esc(st.loc.tu || '')}"><div class="error-message" id="pcLocTuErr"></div></div>
                <div class="form-group"><label class="form-label" for="pcLocDen">Ngày gửi BTP: Đến ngày</label><input id="pcLocDen" class="form-control" data-kieu="Date" placeholder="dd/mm/yyyy" value="${esc(st.loc.den || '')}"><div class="error-message" id="pcLocDenErr"></div></div>
            </div>
            <div class="filter-actions">
                <button type="button" class="btn btn-secondary" id="pcXoaLoc"><i class="fa-solid fa-filter-circle-xmark"></i> Xóa bộ lọc</button>
                <button type="button" class="btn btn-primary" id="pcTim"><i class="fa-solid fa-magnifying-glass"></i> Tìm kiếm</button>
            </div>
        </div>
        <div class="card-section">
            ${coThanh ? `<div class="pc-thanh-chon"><span id="pcDaChon">Chưa chọn báo cáo nào</span><button type="button" class="btn btn-primary btn-sm" id="pcPcNhieu" disabled title="Chọn ít nhất 01 báo cáo để phân công"><i class="fa-solid fa-diagram-project"></i> Phân công</button></div>` : ''}
            <div class="table-container"><table class="custom-table" id="pcBang"><thead><tr>
                ${coThanh ? '<th class="pc-cot-chon"><input type="checkbox" id="pcChonHet" aria-label="Chọn mọi báo cáo trên trang"></th>' : ''}
                <th>STT</th><th>Năm báo cáo</th><th>Loại kỳ báo cáo</th><th>Đơn vị báo cáo</th><th>Lần gửi</th><th>Ngày gửi BTP</th><th>Cán bộ chủ trì</th><th>Trạng thái xử lý</th><th>Thao tác</th>
            </tr></thead><tbody></tbody></table></div>
        </div>`;
    // 14/12/2026 (lỗi U10 phiếu rà soát): giữ chữ người dùng gõ khi ngày không có thật (31/02/2026), vì lịch tự đổi thành ngày khác; nút Tìm kiếm báo `Ngày không hợp lệ (dd/mm/yyyy)`
    // Giá trị ô ngày khi bấm Tìm kiếm: chữ người dùng gõ nếu không phải ngày có thật (lịch chưa kịp trả lại chữ gõ)
    const giaTriNgay = el => { const t = el._tho; if (t != null && t.trim() && !UI.ngayHopLe(t.trim())) { el.value = t; return t.trim(); } return el.value.trim(); };
    const giuChuNgay = el => { if (!el) return; el.addEventListener('input', e => { if (e.isTrusted) el._tho = el.value; }); el.addEventListener('blur', () => setTimeout(() => { const t = el._tho; el._tho = null; if (t != null && t.trim() && !UI.ngayHopLe(t.trim())) el.value = t; }, 0)); };
        if (UI.lich) ['pcLocTu', 'pcLocDen'].forEach(id => { UI.lich($(id)); giuChuNgay($(id)); });
        if (window.BpbdFilterToggle) window.BpbdFilterToggle.autoAttach();
        // 07/12/2026 lần 2 (SRS MH08): ô Đơn vị báo cáo gồm mọi đơn vị gửi báo cáo có ít nhất 01 báo cáo tại tab Xử lý báo cáo
        // 07/12/2026 lần 6 (nhanhl2: giống hệt ô lọc dạng cây của MH07; SRS MH08): gốc cây là mọi đơn vị gửi báo cáo có ít nhất 01 báo cáo tại tab, cùng đơn vị trực thuộc; không khóa theo kỳ
        const gocDv = [...new Set(tatCa.map(nutDv).filter(Boolean))];
        window.BCTT_TV.ve($('pcLocDpO'), { id: 'pcLocDp', nhan: 'Đơn vị báo cáo', goc: gocDv, chonId: st.loc.dp || '', tatTitle: 'Đơn vị chưa có báo cáo tại tab Xử lý báo cáo' });
        const loc = r => (st.con === 'cho' ? choToi(r, u) : daXuLy(r, u))
            && (!st.loc.nam || String(r.year) === st.loc.nam) && (!st.loc.ky || r.period === st.loc.ky)
            && (!st.loc.dp || st.loc.dp === 'Tất cả' || window.BCTT_TV.khop(st.loc.dp, nutDv(r), r.status === ST.BH ? r.dvBc : '')) && (!st.loc.tt || trangThai(r) === st.loc.tt)
            && (() => { const tu = ngayHop(st.loc.tu), den = ngayHop(st.loc.den); if (!tu && !den) return true; const g = tg(ngayGui(r)); if (!g) return false; if (den) den.setHours(23, 59, 59); return (!tu || g >= tu.getTime()) && (!den || g <= den.getTime()); })();
        // Sắp xếp theo Ngày gửi BTP giảm dần, báo cáo mới gửi ở trên (SRS MH08)
        const dl = tatCa.filter(loc).sort((a, b) => tg(ngayGui(b)) - tg(ngayGui(a)));
        const cot = [];
        if (coThanh) cot.push({ hien: r => duocGiao(r, u) ? `<input type="checkbox" class="pc-chon" data-id="${esc(r.id)}"${st.chon.has(r.id) ? ' checked' : ''} aria-label="Chọn báo cáo ${esc(diaPhuong(r))}">` : '' });
        cot.push({ hien: (r, i) => i }, { hien: r => r.year }, { hien: r => `<span class="nowrap">${esc(B.PERIODS[r.period].label)}</span>` },
            { hien: r => `<span class="pc-dv"><span class="cell-strong">${esc(diaPhuong(r))}</span>${r.dvBc && r.dvBc !== diaPhuong(r) ? `<span class="badge-sub">Cơ quan ký ban hành: ${esc(r.dvBc)}</span>` : ''}</span>` },
            { hien: r => `<div class="text-right">${lanGui(r)}</div>` },
            { hien: r => `<span class="nowrap">${esc(ngayGui(r) || '--')}</span>${guiCham(r) ? '<span class="badge badge-warning pc-cham"><i class="fa-solid fa-clock"></i> Gửi chậm</span>' : ''}` },
            { hien: r => { const c = chuTri(r), p = phoiHop(r); return c ? `${esc((ng(c) || {}).ten || c)}${p.length ? `<span class="badge-sub">Phối hợp: ${esc(p.map(id => (ng(id) || {}).ten || id).join(', '))}</span>` : ''}` : '--'; } },
            { hien: r => { const t = trangThai(r), c = cuoi(r), th = tongHop(r);
                let phu = '';
                if (t === 'dang') phu = 'Đơn vị đang phân công: ' + DV[c.nhan].ten;
                else if (t === 'da') phu = 'Cán bộ chủ trì: ' + ((ng(c.chuTri) || {}).ten || c.chuTri);
                return `<span class="badge ${LOP_TT[t]}">${TEN_TT[t]}</span>${t === 'da' ? `<span class="badge-sub pc-rs">${TEN_RS[daRaSoat(r) ? 'da' : 'chua']}</span>` : ''}${phu ? `<span class="badge-sub">${esc(phu)}</span>` : ''}${dangTrinhLai(r) ? '<span class="badge-sub pc-trinh-lai">Đơn vị đang trình phê duyệt lại</span>' : ''}`; } });
        st.luoi = UI.luoi({
            bang: '#pcBang', duLieu: dl, kichThuoc: 10, rong: 'Không có dữ liệu', cot: cot,
            thaoTac: r => {
                // Không có nút Xem chi tiết: quy ước chung của nhóm là Click dòng để xem chi tiết (admin-ui-standardizer.js tự bỏ nút này)
                // 08/12/2026: tab con Chờ xử lý có nút Phân công, tab con Đã xử lý có nút Thu hồi (SRS MH08)
                if (st.con === 'da') { const ly = lyDoKhongThuHoi(r, u); return UI.nutThaoTac('thu-hoi', { title: 'Thu hồi', tat: !!ly, lyDo: ly, data: { th: 1, id: r.id } }) + nutRaSoat(r, u); }
                return UI.nutThaoTac('phan-cong', { title: 'Phân công', tat: !duocGiao(r, u), lyDo: 'Bạn không được phân công báo cáo này', data: { pc: 'pc', id: r.id } }) + nutRaSoat(r, u);
            },
            khiBamDong: r => moChiTiet(r.id),
            sauKhiVe: phan => {
                document.querySelectorAll('#pcBang tbody tr.admin-row-clickable').forEach(tr => { tr.title = 'Bấm để xem chi tiết báo cáo'; });
                document.querySelectorAll('#pcBang [data-pc]').forEach(b => b.addEventListener('click', e => {
                    e.stopPropagation(); if (b.disabled) return;
                    moPopup([b.dataset.id]);
                }));
                const ganRs = b => b.addEventListener('click', e => { e.stopPropagation(); if (b.disabled) return; doiRaSoat(b.dataset.id, false, b); });
                document.querySelectorAll('#pcBang [data-rs]').forEach(ganRs);
                st.ganRs = ganRs;
                document.querySelectorAll('#pcBang [data-th]').forEach(b => b.addEventListener('click', e => {
                    e.stopPropagation(); if (b.disabled) return;
                    thuHoi(b.dataset.id);
                }));
                document.querySelectorAll('#pcBang .pc-chon').forEach(c => c.addEventListener('change', () => { if (c.checked) st.chon.add(c.dataset.id); else st.chon.delete(c.dataset.id); capNhatChon(); }));
                const het = $('pcChonHet');
                if (het) {
                    const cs = [...document.querySelectorAll('#pcBang .pc-chon')];
                    het.checked = cs.length > 0 && cs.every(c => c.checked); het.disabled = !cs.length;
                    het.onchange = () => { cs.forEach(c => { c.checked = het.checked; if (het.checked) st.chon.add(c.dataset.id); else st.chon.delete(c.dataset.id); }); capNhatChon(); };
                }
                capNhatChon();
            }
        });
        // Về lại trang đang xem trước khi mở chi tiết (Quay lại)
        if (st.trangXem) {
            const tx = st.trangXem; st.trangXem = null;
            const thanh = $('pcBang').closest('.table-container').nextElementSibling, s = thanh && thanh.querySelector('.page-size-select');
            if (s && +s.value !== tx.kich) { s.value = String(tx.kich); s.dispatchEvent(new Event('change')); }
            for (let k = 1; k < tx.trang; k++) { const sau = thanh.querySelector('.page-btn[title="Trang sau"]'); if (!sau || sau.disabled) break; sau.click(); }
        }
        panel.querySelectorAll('[data-con]').forEach(b => b.onclick = () => { st.con = b.dataset.con; st.chon.clear(); ve(); });
        const baoLoiNgay = (id, msg) => { const el = $(id), er = $(id + 'Err'); el.classList.toggle('is-invalid', !!msg); er.textContent = msg || ''; er.style.display = msg ? 'block' : ''; };
        $('pcTim').onclick = () => {
            const vTu = giaTriNgay($('pcLocTu')), vDen = giaTriNgay($('pcLocDen')), dTu = ngayHop(vTu), dDen = ngayHop(vDen);
            const lTu = vTu && !dTu ? 'Ngày không hợp lệ (dd/mm/yyyy)' : '', lDen = vDen && !dDen ? 'Ngày không hợp lệ (dd/mm/yyyy)' : (dTu && dDen && dTu > dDen ? 'Từ ngày không được lớn hơn Đến ngày' : '');   // [MSG-ERR-VAL-007]
            baoLoiNgay('pcLocTu', lTu); baoLoiNgay('pcLocDen', lDen);
            if (lTu) { $('pcLocTu').focus(); return; } if (lDen) { $('pcLocDen').focus(); return; }
            st.loc = { nam: $('pcLocNam').value, ky: $('pcLocKy').value, dp: $('pcLocDp').dataset.id || '', tt: $('pcLocTt').value, tu: vTu, den: vDen }; st.chon.clear(); ve();
        };
        $('pcXoaLoc').onclick = () => { st.loc = locMacDinh(); st.chon.clear(); ve(); };
        if ($('pcPcNhieu')) $('pcPcNhieu').onclick = () => moPopup([...st.chon]);
        if (window.BCTT_BO && window.BCTT_BO.capNhatDem) window.BCTT_BO.capNhatDem();
    }
    function capNhatChon() {
        const n = st.chon.size, t = $('pcDaChon'), b = $('pcPcNhieu');
        if (t) t.textContent = n ? 'Đã chọn ' + n + ' báo cáo' : 'Chưa chọn báo cáo nào';
        if (b) { b.disabled = !n; b.title = n ? 'Phân công ' + n + ' báo cáo đã chọn' : 'Chọn ít nhất 01 báo cáo để phân công'; }
    }

    // Người dùng là bên nhận của lượt chuyển gần nhất mở báo cáo lần đầu: ghi thời điểm xem
    function ghiXem(r) {
        const c = cuoi(r), u = toi();
        if (!c || c.xemAt) return;
        const benNhan = c.ht === 'pc' ? duocGiao(r, u) : c.chuTri === u.id;
        if (benNhan) { c.xemAt = B.nowText(); B.save(); }
    }

    // ---------------- Trang chi tiết báo cáo của đơn vị mở từ MH08 ----------------
    function moChiTiet(id) {
        const r = B.getR(id); if (!r) return;
        // 07/12/2026 lần 2 (lỗi U3 phiếu rà soát): nhớ trang và số dòng đang xem của MH08, để «Quay lại» về đúng trang
        const thanh = $('pcBang') && $('pcBang').closest('.table-container').nextElementSibling;
        if (thanh) { const a = thanh.querySelector('.page-btn.active'), s = thanh.querySelector('.page-size-select'); st.trangXem = { trang: a ? +a.dataset.p : 1, kich: s ? +s.value : 10 }; }
        ghiXem(r);
        const tuTab = st.con;
        $('boMainTabs').classList.add('hidden');
        ['xl', 'th'].forEach(k => $('boPanel_' + k).classList.add('hidden'));
        $('boPanel_tong').classList.remove('hidden');
        B.showDetail(id, () => { B.showList(); if (window.BCTT_BO) window.BCTT_BO.veTab('xl'); window.scrollTo(0, 0); }, {
            anLichSu: true, ghi: 'Số liệu mới nhất của đơn vị, tính tới ' + B.nowText() + ' (chỉ đọc).',
            them: khoiPhanCong, truong: truongTrangThai,
            // 08/12/2026 (SRS MH08 chức năng 8): mở từ tab con Chờ xử lý thì có nút Phân công, mở từ tab con Đã xử lý thì có nút Thu hồi
            nut: rr => { const u = toi();
                if (tuTab === 'da') return (duocThuHoi(rr, u) ? '<button class="btn btn-outline-primary" id="pcNutTh"><i class="fa-solid fa-rotate-left"></i> Thu hồi</button>' : '') + (duocRaSoat(rr, u) ? htmlNutRsCt(rr) : '');
                return (duocGiao(rr, u) ? '<button class="btn btn-primary" id="pcNutCt"><i class="fa-solid fa-diagram-project"></i> Phân công</button>' : '') + (duocRaSoat(rr, u) ? htmlNutRsCt(rr) : ''); },
            sauVe: rr => { const b = $('pcNutCt'), t = $('pcNutTh'), rs = $('pcNutRs'); if (b) b.onclick = () => moPopup([rr.id], true); if (rs) rs.onclick = () => doiRaSoat(rr.id, true, rs); if (t) t.onclick = () => thuHoi(rr.id, true); if (B.ganGapLichSu) B.ganGapLichSu($('bcttApp')); ganGap(); }
        });
        window.scrollTo(0, 0);
    }
    // 14/12/2026 (SRS quy tắc 7, MH08 chức năng 8): khối «Thông tin báo cáo» có thêm trường «Trạng thái xử lý», đặt bên phải «Ngày ban hành»,
    // hiển thị như ô «Trạng thái xử lý» của danh sách (nhãn, dòng ghi chú rà soát, các dòng chữ nhỏ)
    function truongTrangThai(r) {
        const t = trangThai(r), c = cuoi(r);
        const phu = t === 'dang' ? 'Đơn vị đang phân công: ' + DV[c.nhan].ten : (t === 'da' ? 'Cán bộ chủ trì: ' + ((ng(c.chuTri) || {}).ten || c.chuTri) : '');
        return `<div class="pc-tt-ct"><label>Trạng thái xử lý</label><strong><span class="badge ${LOP_TT[t]}">${TEN_TT[t]}</span>${t === 'da' ? `<span class="badge-sub pc-rs" id="pcRsCt">${TEN_RS[daRaSoat(r) ? 'da' : 'chua']}</span>` : ''}${phu ? `<span class="badge-sub">${esc(phu)}</span>` : ''}${dangTrinhLai(r) ? '<span class="badge-sub pc-trinh-lai">Đơn vị đang trình phê duyệt lại</span>' : ''}</strong></div>`;
    }
    // 14/12/2026 (SRS quy tắc 11): khối «Quá trình phân công» và «Lịch sử xử lý tại Bộ Tư pháp» mở rộng / thu gọn được, mặc định mở rộng, khối nào khối nấy
    function khoiGap(ma, icon, ten, than) {
        return `<div class="card-section pc-khoi pc-gap" data-mo="1" data-gap="${ma}"><div class="section-title pc-gap-dau" role="button" tabindex="0" aria-expanded="true"><span><i class="fa-solid ${icon}"></i> ${ten}</span>
            <button type="button" class="btn btn-secondary btn-sm pc-gap-nut"><i class="fa-solid fa-chevron-up"></i> <span>Thu gọn</span></button></div><div class="pc-gap-than">${than}</div></div>`;
    }
    function ganGap() {
        document.querySelectorAll('.pc-gap').forEach(k => {
            const dau = k.querySelector('.pc-gap-dau'), nut = k.querySelector('.pc-gap-nut');
            const dat = mo => { k.dataset.mo = mo ? '1' : '0'; dau.setAttribute('aria-expanded', String(mo)); nut.querySelector('span').textContent = mo ? 'Thu gọn' : 'Mở rộng'; nut.querySelector('i').className = 'fa-solid ' + (mo ? 'fa-chevron-up' : 'fa-chevron-down'); };
            dau.onclick = () => dat(k.dataset.mo !== '1');
            dau.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dau.onclick(); } };
        });
        if (!document.getElementById('pcGapCss')) { const st2 = document.createElement('style'); st2.id = 'pcGapCss';
            st2.textContent = '.pc-gap-dau{display:flex !important;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;user-select:none;}.pc-gap[data-mo="0"] .pc-gap-than{display:none;}.pc-gap[data-mo="0"] .pc-gap-dau{margin-bottom:0 !important;border-bottom:0 !important;padding-bottom:0 !important;}.pc-tt-ct strong .badge-sub{display:block;font-weight:400;}';
            document.head.appendChild(st2); }
    }
    function khoiPhanCong(r) {
        const L = hieuLuc(r);
        const qt = L.length ? L.map((l, i) => `<tr><td>${i + 1}</td><td class="text-left pc-nd">${esc(noiDung(l)).replace(/\n/g, '<br>')}</td><td class="nowrap">${esc(l.at)}</td><td class="text-left">${esc(tinhTrangLuot(r, l))}</td></tr>`).join('')
            : '<tr class="empty-row"><td colspan="4">Không có dữ liệu</td></tr>';
        const ls = lichSu(r).map(x => `<tr><td class="text-left">${esc(x.tt)}</td><td class="text-left">${esc(x.ai)}</td><td class="nowrap">${esc(x.at)}</td><td class="text-left pc-nd">${esc(x.nd).replace(/\n/g, '<br>')}</td></tr>`).join('');
        return khoiGap('qt', 'fa-diagram-project', 'Quá trình phân công', `<div class="table-container"><table class="custom-table"><thead><tr><th>STT</th><th>Nội dung phân công</th><th>Thời điểm</th><th>Tình trạng</th></tr></thead><tbody>${qt}</tbody></table></div>`)
            + khoiGap('ls', 'fa-clock-rotate-left', 'Lịch sử xử lý tại Bộ Tư pháp', `<div class="table-container"><table class="custom-table"><thead><tr><th>Thao tác</th><th>Người thực hiện</th><th>Thời điểm</th><th>Nội dung</th></tr></thead><tbody>${ls || '<tr class="empty-row"><td colspan="4">Không có dữ liệu</td></tr>'}</tbody></table></div>`);
    }

    // ---------------- Đánh dấu rà soát (SRS MH08 chức năng 12) ----------------
    const htmlNutRsCt = r => daRaSoat(r) ? '<button class="btn btn-outline-primary" id="pcNutRs"><i class="fa-solid fa-eraser"></i> Đánh dấu chưa rà soát</button>' : '<button class="btn btn-outline-primary" id="pcNutRs"><i class="fa-solid fa-check-double"></i> Đánh dấu đã rà soát</button>';
    function doiRaSoat(id, tuChiTiet, nut) {
        const r = B.getR(id), u = toi();
        // Kiểm tra lại tại máy chủ: không còn là cán bộ chủ trì, hoặc báo cáo không còn «Đã phân công»
        if (!r || !duocRaSoat(r, u)) { UI.toast('Bạn không còn là cán bộ chủ trì của báo cáo này. Danh sách đã được tải lại.', 'error'); veLaiDs(tuChiTiet); return; }   // [MSG-ERR-BTNN-LXL-029]
        const c = cuoi(r); c.raSoat = !c.raSoat; B.save();
        // Không popup, không thông báo, giữ nguyên tab con, bộ lọc, trang đang xem và báo cáo đang chọn: chỉ đổi dòng ghi chú và nút
        if (tuChiTiet) { nut.outerHTML = htmlNutRsCt(r); const m = $('pcNutRs'); if (m) m.onclick = () => doiRaSoat(id, true, m); const gc = $('pcRsCt'); if (gc) gc.textContent = TEN_RS[daRaSoat(r) ? 'da' : 'chua']; return; }
        ve();   // báo cáo chuyển tab con theo dấu mới; giữ tab con đang xem và bộ lọc, Badge «Chờ xử lý» cập nhật
    }

    // ---------------- Thu hồi lượt chuyển gần nhất (quy tắc 12, như Tiếp nhận hồ sơ MH06) ----------------
    const veLaiDs = tuChiTiet => { if (tuChiTiet) { B.showList(); if (window.BCTT_BO) window.BCTT_BO.veTab('xl'); window.scrollTo(0, 0); } else ve(); };
    function thuHoi(id, tuChiTiet) {
        const r = B.getR(id), u = toi();
        const khongDuoc = () => { UI.toast('Không thể thu hồi: bên nhận đã xử lý báo cáo.', 'error'); veLaiDs(tuChiTiet); };   // [MSG-ERR-BTNN-LXL-004]
        if (!r || !duocThuHoi(r, u)) return khongDuoc();
        const c = cuoi(r), ten = 'báo cáo năm ' + r.year + ' - ' + diaPhuong(r);
        // [MSG-CFM-BTNN-LXL-001]: thêm thời điểm bên nhận đã xem khi bên nhận đã mở báo cáo
        UI.xacNhan({ tieuDe: 'Xác nhận', noiDung: 'Bạn có chắc chắn muốn thu hồi ' + ten + '?' + (c.xemAt ? ' Bên nhận đã xem lúc ' + c.xemAt + '.' : '') }).then(ok => {
            if (!ok) return;
            if (!duocThuHoi(r, u) || cuoi(r) !== c) return khongDuoc();
            const h = hs(r);
            h.luot.splice(h.luot.indexOf(c), 1);   // xóa lượt bị thu hồi; lượt liền trước trở lại «Chưa xử lý»
            h.ls.push({ at: B.nowText(), ai: u.ten, tt: 'Thu hồi', nd: c.ht === 'pc' ? 'Thu hồi báo cáo đã phân công ' + DV[c.nhan].ten + '.' : 'Thu hồi báo cáo đã chuyển chuyên viên ' + ((ng(c.chuTri) || {}).ten || c.chuTri) + '.' });
            B.save();
            UI.toast('Đã thu hồi ' + ten + '. Trạng thái: ' + TEN_TT[trangThai(r)] + '.', 'success');   // [MSG-SUC-BTNN-LXL-002]
            st.chon.clear();
            veLaiDs(tuChiTiet);
        });
    }

    // ---------------- MH09 - Popup Phân công xử lý báo cáo ----------------
    function moPopup(ids, tuChiTiet) {
        const u = toi();
        let rs = ids.map(id => B.getR(id)).filter(Boolean);
        const hopLe = r => duocGiao(r, u);
        // Chức năng 1 TH1: mọi báo cáo không còn hợp lệ thì không mở popup
        if (!rs.some(hopLe)) { UI.toast('Hồ sơ đã được xử lý bởi người khác. Danh sách đã được tải lại.', 'error'); st.chon.clear(); ve(); return; }
        rs.forEach(ghiXem);
        // Lãnh đạo Bộ (đơn vị gốc) thấy mọi cục, vụ, phòng trực thuộc Bộ; người khác chỉ thấy đơn vị cấp dưới trực tiếp. Đơn vị chưa có người có quyền Phân công thì hiện mờ, không chọn được
        const laBo = u.dv === 'BTP', coNguoi = k => NG.some(n => n.pc && n.dv === k);
        const dsNhan = laBo ? Object.keys(DV).filter(k => k !== 'BTP' && conCua(k, 'BTP')).sort((a, b) => (DV[a].thuTu || 0) - (DV[b].thuTu || 0))
            : Object.keys(DV).filter(k => DV[k].cha === u.dv);
        const donViNhan = dsNhan.filter(coNguoi);
        const canBo = NG.filter(n => n.sua && !n.ld && conCua(n.dv, u.dv));
        const coPc = donViNhan.length > 0;
        const lyDoTat = !dsNhan.length ? 'Đơn vị không có đơn vị trực thuộc' : 'Đơn vị trực thuộc chưa có người được phân quyền phân công';
        const tieu = 'Phân công' + (rs.length === 1 ? ' xử lý báo cáo năm ' + rs[0].year + ' - ' + diaPhuong(rs[0]) : ' xử lý ' + rs.length + ' báo cáo');
        const o = document.createElement('div');
        o.className = 'modal-overlay'; o.id = 'pcPopup';
        o.innerHTML = `<div class="modal-content pc-popup" role="dialog" aria-modal="true" aria-labelledby="pcPopTieu">
            <div class="modal-header"><div><h3 id="pcPopTieu">${esc(tieu)}</h3><div class="pc-ngu-canh">Đơn vị đang phân công: ${esc(DV[u.dv].ten)}</div></div><button type="button" class="close-modal" data-dong-pc aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button></div>
            <div class="modal-body">
                ${rs.length > 1 ? `<div class="pc-ds-chon">${rs.map(r => `<div>${esc(diaPhuong(r))} - năm ${r.year} - ${esc(B.PERIODS[r.period].label)}</div>`).join('')}</div>` : ''}
                <div class="form-group"><span class="form-label">Hình thức <span class="required-mark">*</span></span>
                    <div class="pc-ht">
                        <label class="pc-ht-muc${coPc ? '' : ' tat'}"><input type="radio" name="pcHt" value="pc"${coPc ? ' checked' : ' disabled'}><span><b>Phân công</b><small>${coPc ? (laBo ? 'Giao cục, vụ, phòng trực thuộc Bộ' : 'Giao đơn vị trực thuộc cấp dưới trực tiếp') : esc(lyDoTat)}</small></span></label>
                        <label class="pc-ht-muc"><input type="radio" name="pcHt" value="ccv"${coPc ? '' : ' checked'}><span><b>Chuyển chuyên viên phụ trách trực tiếp</b><small>Giao 01 cán bộ của đơn vị đang phân công chủ trì tổng hợp</small></span></label>
                    </div></div>
                <div data-ht="pc">
                    <div class="form-group"><label class="form-label" for="pcDvNhan">Đơn vị nhận <span class="required-mark">*</span></label><input id="pcDvNhan" class="form-control" data-kieu="Enum(String(255))" placeholder="Chọn đơn vị nhận..."></div>
                    <div class="form-group"><label class="form-label" for="pcLdNhan">Lãnh đạo nhận</label><div class="pc-the" id="pcLdThe"></div><div id="pcLdHop"></div><div class="form-hint">Để trống: giao mọi người được phân quyền phân công của đơn vị nhận.</div></div>
                </div>
                <div data-ht="ccv">
                    <div class="form-group"><label class="form-label" for="pcChuTri">Cán bộ chủ trì <span class="required-mark">*</span></label><input id="pcChuTri" class="form-control" data-kieu="Enum(String(255))" placeholder="Chọn cán bộ chủ trì..."></div>
                    <div class="form-group"><label class="form-label" for="pcPhoiHop">Cán bộ phối hợp</label><div class="pc-the" id="pcPhThe"></div><input id="pcPhoiHop" class="form-control" data-kieu="List(String(255))" placeholder="Chọn cán bộ phối hợp (không bắt buộc)..."></div>
                </div>
                <div class="form-group"><label class="form-label" for="pcYk">Ý kiến chỉ đạo</label><textarea id="pcYk" class="form-control" rows="3" maxlength="2000" data-kieu="Text(2000)" placeholder="Nhập ý kiến chỉ đạo..."></textarea></div>
            </div>
            <div class="modal-footer"><button type="button" class="btn btn-secondary" data-dong-pc>Hủy bỏ</button><button type="button" class="btn btn-primary" id="pcXacNhan"><i class="fa-solid fa-check"></i> Xác nhận</button></div></div>`;
        document.body.appendChild(o);
        UI.mo(o);
        const dong = () => { UI.dong(o); o.remove(); };
        o._esc = dong;
        o.querySelectorAll('[data-dong-pc]').forEach(b => b.onclick = dong);
        const chon = { dv: '', ld: [], ct: '', ph: [] };
        const nhan = n => n.ten + ' - ' + n.cv;
        const veThe = (k, hop) => { $(hop).innerHTML = chon[k].map(id => `<span class="pc-chip">${esc(nhan(ng(id)))}<button type="button" data-bo="${id}" aria-label="Bỏ ${esc(ng(id).ten)}">&times;</button></span>`).join(''); $(hop).querySelectorAll('[data-bo]').forEach(b => b.onclick = () => { chon[k] = chon[k].filter(x => x !== b.dataset.bo); veThe(k, hop); }); };
        const doiHt = () => { const v = (o.querySelector('[name=pcHt]:checked') || {}).value; o.querySelectorAll('[data-ht]').forEach(x => x.classList.toggle('hidden', x.dataset.ht !== v)); };
        o.querySelectorAll('[name=pcHt]').forEach(x => x.onchange = doiHt); doiHt();
        // Lãnh đạo nhận: danh sách theo Đơn vị nhận đang chọn; đổi Đơn vị nhận thì xóa các Lãnh đạo nhận đã chọn và dựng lại ô
        const veLd = () => {
            $('pcLdHop').innerHTML = `<input id="pcLdNhan" class="form-control" data-kieu="List(String(255))" placeholder="Chọn Lãnh đạo nhận (không bắt buộc)..."${chon.dv ? '' : ' disabled'}>`;
            if (chon.dv) UI.combo($('pcLdNhan'), NG.filter(n => n.pc && n.dv === chon.dv).map(n => ({ ma: n.id, ten: nhan(n) })), m => {
                if (chon.ld.indexOf(m.ma) < 0) chon.ld.push(m.ma); $('pcLdNhan').value = ''; veThe('ld', 'pcLdThe');
            });
        };
        veLd();
        UI.combo($('pcDvNhan'), (laBo ? dsNhan : donViNhan).map(k => ({ ma: k, ten: DV[k].ten })), m => {
            if (!coNguoi(m.ma)) { $('pcDvNhan').value = chon.dv ? DV[chon.dv].ten : ''; return; } setTimeout(() => { $('pcDvNhan').value = DV[m.ma].ten; }, 0);
            if (chon.dv !== m.ma) { chon.dv = m.ma; chon.ld = []; veThe('ld', 'pcLdThe'); veLd(); }
        });
        if (laBo) {
            const list = $('pcDvNhan').parentElement.querySelector('.combo-list');
            const trangTri = () => list.querySelectorAll('div[data-ma]').forEach(d => {
                if (d.dataset.tt) return; d.dataset.tt = '1';
                const k = d.dataset.ma, dv = DV[k]; if (!dv) return;
                d.style.paddingLeft = (12 + ((dv.cap || 1) - 1) * 18) + 'px';
                if (dv.cha && dv.cha !== 'BTP') d.insertAdjacentHTML('beforeend', '<span class="pc-dv-cha">Thuộc ' + esc(DV[dv.cha].ten) + '</span>');
                if (!coNguoi(k)) { d.classList.add('pc-dv-tat'); d.title = 'Đơn vị chưa có người được phân quyền phân công'; }
            });
            list.addEventListener('mousedown', e => { if (e.target.closest('.pc-dv-tat')) { e.preventDefault(); e.stopPropagation(); } }, true);
            list.addEventListener('click', e => { if (e.target.closest('.pc-dv-tat')) { e.preventDefault(); e.stopPropagation(); } }, true);
            new MutationObserver(trangTri).observe(list, { childList: true }); trangTri();
        }
        UI.combo($('pcChuTri'), canBo.map(n => ({ ma: n.id, ten: nhan(n) })), m => { chon.ct = m.ma; chon.ph = chon.ph.filter(x => x !== m.ma); veThe('ph', 'pcPhThe'); });
        UI.combo($('pcPhoiHop'), NG.filter(n => n.dv === u.dv && !n.ld).map(n => ({ ma: n.id, ten: nhan(n) })), m => {
            if (m.ma !== chon.ct && chon.ph.indexOf(m.ma) < 0) chon.ph.push(m.ma); $('pcPhoiHop').value = ''; veThe('ph', 'pcPhThe');
        });
        $('pcXacNhan').onclick = () => {
            const ht = o.querySelector('[name=pcHt]:checked').value;
            const o1 = ht === 'pc' ? $('pcDvNhan') : $('pcChuTri'), gt = ht === 'pc' ? chon.dv : chon.ct;
            if (!gt || !o1.value.trim()) { UI.baoLoi(o1, 'Đây là trường bắt buộc'); o1.focus(); return; }   // TH1, MSG-ERR-VAL-001
            UI.xoaLoi(o1);
            const con = rs.filter(hopLe), boQua = rs.length - con.length;
            if (!con.length) { dong(); UI.toast('Hồ sơ đã được xử lý bởi người khác hoặc bạn không có quyền phân công. Vui lòng tải lại danh sách.', 'error'); st.chon.clear(); ve(); return; }   // TH2
            const at = B.nowText(), yk = $('pcYk').value.trim();
            con.forEach(r => {
                const h = hs(r);
                const l = ht === 'pc' ? { ht: 'pc', tu: u.dv, nguoi: u.id, nhan: chon.dv, ldNhan: chon.ld.slice(), yk: yk, at: at, tt: '' }
                    : { ht: 'ccv', tu: u.dv, nguoi: u.id, chuTri: chon.ct, phoiHop: chon.ph.slice(), yk: yk, at: at, tt: '' };
                h.luot.push(l);
                h.ls.push({ at: at, ai: u.ten, tt: ht === 'pc' ? 'Phân công' : 'Chuyển chuyên viên phụ trách trực tiếp', nd: noiDung(l) });
            });
            B.save(); dong();
            const r0 = con[0];
            let tb = con.length === 1 ? 'Đã phân công báo cáo năm ' + r0.year + ' - ' + dvBc(r0) + '. Trạng thái: ' + TEN_TT[trangThai(r0)] + '.' : 'Đã phân công ' + con.length + ' báo cáo.';
            if (boQua) tb += ' ' + boQua + ' báo cáo đã được người khác xử lý nên không được phân công.';
            UI.toast(tb, 'success');
            st.chon.clear();
            veLaiDs(tuChiTiet);
        };
    }

    window.BCTT_PC = { ve: ve, demCho: demCho };
})();
