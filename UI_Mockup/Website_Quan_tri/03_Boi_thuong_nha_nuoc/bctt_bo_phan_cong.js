/*
 * bctt_bo_phan_cong.js — Tab «Xử lý báo cáo» của trang Tổng hợp báo cáo Công tác BTNN, phía Bộ Tư pháp (xu_ly_bao_cao_cong_tac_btnn.html).
 * Sinh bởi skill /tao-ui ngày 07/12/2026 từ SRS Tổng hợp báo cáo Công tác BTNN (quy tắc 7, 11, 12; MH08, MH09); nhanhl2 chốt cùng ngày:
 *   - Báo cáo của đơn vị đã gửi Bộ Tư pháp được phân công xuống các cấp, tới cán bộ phụ trách tổng hợp. Không rà soát, không đánh giá,
 *     không trả lại, không trình ký ở bước này.
 *   - Phân công theo quyền «Phân công» và đơn vị công tác (không theo Nhóm lãnh đạo), 02 hình thức như Tiếp nhận hồ sơ: «Phân công» (giao đơn vị
 *     trực thuộc cấp dưới trực tiếp, chọn thêm Lãnh đạo nhận) và «Chuyển chuyên viên phụ trách trực tiếp» (cán bộ chủ trì, cán bộ phối hợp).
 *   - Báo cáo «Chờ phân công»: Lãnh đạo Bộ hoặc Lãnh đạo Cục (có quyền Phân công) đều phân công được.
 *   - 08/12/2026: bỏ «Phân công lại», thay bằng «Thu hồi» như Tiếp nhận hồ sơ (SRS Tổng hợp quy tắc 12). Chỉ thu hồi lượt chuyển gần nhất, tại
 *     tab con «Đã xử lý» hoặc trang chi tiết mở từ tab đó; lượt bị thu hồi chỉ còn ở «Lịch sử xử lý tại Bộ Tư pháp», báo cáo về trạng thái trước lượt.
 *     Lượt «Chuyển chuyên viên phụ trách trực tiếp» luôn thu hồi được. Mockup coi quyền «Thu hồi» gán cùng tài khoản có quyền «Phân công».
 *   - 07/12/2026 lần 2 (nhanhl2): chỉ còn 03 trạng thái «Chờ phân công», «Đang phân công», «Đã phân công» (đã có cán bộ chủ trì);
 *     việc đưa số liệu vào báo cáo tổng hợp không đổi trạng thái, chỉ ghi ở cột «Đưa vào tổng hợp» và dòng phụ.
 *   - Không gửi thông báo chuông (giống phân công tại Tiếp nhận hồ sơ); việc mới báo bằng Badge.
 * Dữ liệu phân công lưu trong khóa pcBo của dữ liệu chung window.BCTT (localStorage của bctt_bao_cao.js).
 * 15/12/2026 (khách hàng yêu cầu, QDDA_053; SRS Tổng hợp quy tắc 11, 12, 15, MH08, MH11, MH12): có lại luồng rà soát. Cán bộ chủ trì giữ dấu rà soát và
 *   kết luận «Xác nhận Đạt» (không trình ký) hoặc «Yêu cầu hiệu chỉnh» (tải tệp văn bản lên, trình ký theo các cấp tự thiết lập hoặc Ký ngoài).
 *   07 trạng thái xử lý: Chờ phân công, Đang phân công, Đã phân công, Chờ duyệt, Bị trả lại, Đạt, Yêu cầu hiệu chỉnh. Văn bản ban hành thì báo cáo của
 *   đơn vị chuyển `Yêu cầu hiệu chỉnh` (r.ychc, xử lý phía đơn vị ở bctt_bao_cao.js). Đơn vị gửi lại thì về Chờ phân công, phân công lại từ đầu ([pcl]).
 * [ycvt] 29/12/2026 (người dùng chốt): Bước 2 của MH11 có khối Số, ký hiệu và ngày văn bản, khối Đóng dấu cơ quan, đơn vị ban hành như popup dùng chung; tích Đóng dấu
 *   thì Lãnh đạo cấp cuối ký xong văn bản chờ Văn thư (v.choVanThu), Văn thư đóng dấu hoặc trả lại tại ban_hanh_van_ban.html.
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
    const dsBaoCao = () => (db() ? db().reports : []).filter(r => !B.isBtpReport(r) && (r.status === ST.BH || r.status === ST.TL || (r.bkKy && r.bkKy.length)));
    // 07/12/2026 (SRS Tổng hợp quy tắc 1): cột, ô lọc «Đơn vị báo cáo» ghi tên đơn vị gửi báo cáo (Ủy ban nhân dân tỉnh hoặc cơ quan trung ương);
    // dòng phụ «Cơ quan ký ban hành» chỉ khi cơ quan ký khác đơn vị gửi báo cáo
    const diaPhuong = r => B.tenGui(B.khoaDv(r));
    // 07/12/2026 lần 6: mã nút trên cây cơ cấu tổ chức của đơn vị gửi báo cáo
    const nutDv = r => { const k = B.nutCuaKhoa(B.khoaDv(r)); return window.BCTT_TV.ten(k) ? k : window.BCTT_TV.idTheoTen(diaPhuong(r)); };
    const dvBc = r => r.dvBc || r.unitName;
    const lanGui = r => (r.bkKy ? r.bkKy.length : 0) + (r.status === ST.BH || r.status === ST.TL ? 1 : 0);   // 15/12/2026: báo cáo Yêu cầu hiệu chỉnh vẫn giữ bản đã ký của lần gửi
    const ngayGui = r => (r.issued && r.issued.at) || ((r.bkKy || []).slice(-1)[0] || {}).at || r.sentAt || '';
    const guiCham = r => { const t = tg(B.guiDau(r));   // [bay] theo lần gửi đầu tiên
        return !!t && t >= B.hanGui(r.year, r.period).quaTu.getTime(); };
    const dangTrinhLai = r => r.status !== ST.BH && r.status !== ST.TL && !!(r.bkKy && r.bkKy.length);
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
    const hs = r => { const k = kho(); if (!k[r.id]) k[r.id] = { luot: [], ls: [] }; if (!k[r.id].kq) k[r.id].kq = []; return k[r.id]; };
    const hieuLuc = r => hs(r).luot.filter(l => l.tt !== 'thay');
    // [pcl] 29/12/2026 (người dùng chốt): đơn vị gửi lại báo cáo bị yêu cầu hiệu chỉnh thì phân công lại từ đầu, báo cáo về Chờ phân công. Các lượt tới hết lượt có
    // văn bản yêu cầu hiệu chỉnh của lần gửi trước là lần phân công cũ: chỉ xem ở Đã xử lý, không thu hồi được
    const luotNay = r => { const L = hieuLuc(r), n = lanGui(r); let d = 0; L.forEach((l, i) => { if (l.kq === 'ychc' && l.kqLan < n) d = i + 1; }); return L.slice(d); };
    // [pcl2] 29/12/2026: người đã tham gia lần phân công trước (người chuyển, chủ trì, phối hợp, người ký văn bản yêu cầu hiệu chỉnh) vẫn xem được báo cáo ở Đã xử lý
    const thamGiaTruoc = (r, u) => { const L = hieuLuc(r); return L.slice(0, L.length - luotNay(r).length).some(l => l.nguoi === u.id || l.chuTri === u.id || (l.phoiHop || []).indexOf(u.id) >= 0 || (l.vbKy || []).indexOf(u.id) >= 0); };
    // Số lần đơn vị đã gửi lại sau yêu cầu hiệu chỉnh
    const lanDaHc = r => hs(r).kq.filter(k => k.loai === 'ychc' && k.lan < lanGui(r)).length;
    const cuoi = r => { const L = luotNay(r); return L[L.length - 1] || null; };
    // 15/12/2026 (SRS quy tắc 11): c.vb là văn bản yêu cầu hiệu chỉnh đang trình (tt: cho, tralai); c.kq, c.kqLan là kết luận Đạt / Yêu cầu hiệu chỉnh của lần gửi kqLan.
    // Đơn vị gửi lần mới (lanGui tăng) thì kết luận Đạt cũ hết hiệu lực, báo cáo về Đã phân công; kết luận Yêu cầu hiệu chỉnh thì về Chờ phân công (luotNay)
    function trangThai(r) {
        const c = cuoi(r);
        if (!c) return 'cho';
        if (c.ht === 'pc') return 'dang';
        if (c.vb && c.vb.tt === 'cho') return 'cd';
        if (c.vb && c.vb.tt === 'tralai') return 'tl';
        if (c.kq && c.kqLan === lanGui(r)) return c.kq;
        return 'da';
    }
    const TEN_TT = { cho: 'Chờ phân công', dang: 'Đang phân công', da: 'Đã phân công', cd: 'Chờ duyệt', tl: 'Bị trả lại', dat: 'Đạt', ychc: 'Yêu cầu hiệu chỉnh' };
    const LOP_TT = { cho: 'badge-warning', dang: 'badge-info', da: 'badge-success', cd: 'badge-primary', tl: 'badge-danger', dat: 'badge-dat', ychc: 'badge-purple' };
    const LOAI_TRINH = 'Yêu cầu hiệu chỉnh báo cáo công tác BTNN';
    // 15/12/2026 (nhanhl2): MH11 cùng kích thước, thiết kế với popup Trình ký chuẩn (chép lớp xs-* của xac_dinh_co_quan_boi_thuong.css; ảnh UC484_486_Popup_Trinh_ky_Buoc1, Buoc2)
    (function () { if (document.getElementById('pcYcTkCss')) return; const s2 = document.createElement('style'); s2.id = 'pcYcTkCss';
        s2.textContent = [
            '#pcYcPop.yc-rong{padding:0 !important;z-index:9500 !important;}',   // Bước 2 toàn màn hình phủ cả thanh Người dùng giả lập
            '.xs-modal-box{width:1050px;max-width:96vw;max-height:94vh;display:flex;flex-direction:column;padding:0;overflow:hidden;background:#fff;border-radius:10px;box-shadow:0 20px 50px rgba(15,23,42,.25);}',
            '.xs-modal-box.xs-wide{width:100vw;max-width:100vw;height:100vh;max-height:100vh;border-radius:0;}',
            '.xs-head{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:16px 24px 12px;background:#f8fafc;border-bottom:1px solid #e2e8f0;}',
            '.xs-head-title{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:700;color:#1e3a8a;}.xs-head-title i{color:#2563eb;font-size:18px;}',
            '.xs-head-sub{font-size:12.5px;color:#64748b;margin-top:3px;}.xs-head-sub strong{color:#0f172a;}',
            '.yc-x{border:0;background:transparent;font-size:26px;line-height:1;color:#64748b;cursor:pointer;padding:0 4px;}.yc-x:hover{color:#0f172a;}',
            '.xs-stepper{flex-shrink:0;background:#f8fafc;border-bottom:1px solid #e2e8f0;padding:12px 24px;display:flex;justify-content:center;align-items:center;gap:14px;}',
            '.xs-step{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:#64748b;}.xs-step.on{color:#1d4ed8;}.xs-step.xong{color:#16a34a;}',
            '.xs-stepper-divider{flex:0 0 80px;height:2px;background:#cbd5e1;}',
            '.require-step-badge{width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;background:#cbd5e1;}.xs-step.on .require-step-badge{background:#2563eb;}.xs-step.xong .require-step-badge{background:#16a34a;}',
            '.xs-body{padding:22px 28px;overflow-y:auto;flex:1 1 auto;min-height:0;text-align:left;}',
            '.xs-sec{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:16px 18px;margin-bottom:16px;box-shadow:0 1px 2px rgba(15,23,42,.04);}',
            '.xs-sec-title{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#1e293b;text-transform:uppercase;letter-spacing:.2px;margin:0 0 14px;padding-bottom:10px;border-bottom:1px solid #f1f5f9;}.xs-sec-title>i{color:#2563eb;width:16px;text-align:center;}.xs-req{color:#dc2626;margin-left:-5px;}',
            '.xs-sign-cards-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:10px;align-items:stretch;}',
            '.xs-sign-card{position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;min-height:58px;box-sizing:border-box;border:1.5px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer;margin:0;}',
            '.xs-sign-card:hover{border-color:#93c5fd;background:#f8fafc;}.xs-sign-card.active{border-color:#2563eb;background:#eff6ff;box-shadow:0 2px 6px rgba(37,99,235,.1);}.xs-sign-card input[type=radio]{position:absolute;opacity:0;pointer-events:none;}',
            '.xs-sign-card-content{display:flex;align-items:center;gap:8px;flex:1;min-width:0;}.xs-sign-card-icon{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;background:#dbeafe;color:#1d4ed8;}.xs-sign-card-icon.offline{background:#fef3c7;color:#b45309;}',
            '.xs-sign-card-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.xs-sign-card-title{font-size:13px;font-weight:700;color:#1e293b;}.xs-sign-card-desc{font-size:12px;color:#64748b;}.xs-sign-card.active .xs-sign-card-title{color:#1d4ed8;}',
            '.xs-sign-card-check{font-size:15px;color:#cbd5e1;margin-left:8px;}.xs-sign-card.active .xs-sign-card-check{color:#2563eb;}',
            '.xs-drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:96px;box-sizing:border-box;padding:14px 16px;border:1.5px dashed #93c5fd;border-radius:10px;background:#f8fbff;text-align:center;cursor:pointer;}.xs-drop:hover{border-color:#2563eb;background:#eff6ff;}.xs-drop.is-error{border-color:#dc2626;background:#fef2f2;}',
            '.xs-drop-ico{font-size:22px;color:#2563eb;}.xs-drop-main{font-size:13px;color:#334155;}.xs-drop-main a{color:#2563eb;font-weight:700;text-decoration:underline;}.xs-drop-sub{font-size:12px;color:#64748b;}',
            '.xs-fcard{display:flex;align-items:center;gap:12px;min-height:96px;box-sizing:border-box;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;}.xs-fcard-ico{font-size:30px;width:32px;text-align:center;}.xs-fcard-ico.pdf{color:#dc2626;}',
            '.xs-fcard-info{flex:1;min-width:0;}.xs-fcard-name{font-weight:700;font-size:13.5px;color:#1e293b;overflow-wrap:anywhere;}.xs-fcard-meta{font-size:12px;color:#64748b;margin-top:3px;}.xs-fcard-btns{display:flex;gap:6px;}.xs-fcard-btns .btn{min-width:84px;justify-content:center;}',
            '.xs-status-note{margin-top:12px;font-size:12.5px;color:#1e3a8a;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:9px 12px;line-height:1.55;}.yc-2cot{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;}',
            '.xs-step2{flex:1 1 auto;min-height:0;overflow:hidden;flex-direction:row;}.xs-canvas{flex:1;background:#334155;overflow:auto;display:flex;justify-content:center;padding:30px 20px;}',
            '.a4-document-page{width:794px;min-width:794px;min-height:1123px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.3);position:relative;box-sizing:border-box;}',
            '.xs-a4-file{position:absolute;top:12px;right:16px;font:11px Inter,sans-serif;color:#64748b;background:#f1f5f9;border-radius:4px;padding:2px 8px;z-index:1;}.xs-a4-file i{color:#ef4444;}',
            '.yc-a4-if{position:absolute;left:0;top:40px;width:100%;height:calc(100% - 40px);border:0;}.yc-a4-trong{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#475569;font-family:Inter,sans-serif;text-align:center;padding:40px;}.yc-a4-trong i{font-size:46px;color:#94a3b8;}',
            '.xs-side{width:420px;min-width:420px;background:#f8fafc;border-left:1px solid #e2e8f0;padding:20px;display:flex;flex-direction:column;gap:14px;overflow-y:auto;text-align:left;}',
            '.yc-tk-td{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;color:#1e3a8a;}.yc-tk-td i{color:#2563eb;}.yc-tk-ghi{font-size:12px;color:#64748b;margin-top:4px;}',
            '.yc-lv{background:#fff;border:1.5px solid #bfdbfe;border-left:4px solid #2563eb;border-radius:8px;padding:12px 14px;}.yc-lv.cuoi{border-color:#fecaca;border-left-color:#dc2626;}',
            '.yc-lv .dau{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-weight:700;color:#2563eb;}.yc-lv.cuoi .dau{color:#dc2626;}',
            '.yc-lv .nut{display:flex;gap:6px;}.yc-lv .nut button{width:28px;height:28px;border:1px solid #e2e8f0;background:#fff;border-radius:6px;color:#334155;cursor:pointer;}.yc-lv .nut button:disabled{opacity:.35;cursor:not-allowed;}.yc-lv .nut button.xoa{color:#dc2626;border-color:#fecaca;}',
            '.yc-lv .tc{display:flex;gap:18px;align-items:center;margin-top:10px;font-size:13px;}.yc-lv .tc label{display:inline-flex;align-items:center;gap:6px;cursor:pointer;}.yc-lv .tc label.khoa{opacity:.6;cursor:not-allowed;}',
            '.yc-sw input{position:absolute;opacity:0;width:0;height:0;}.yc-sw .nen{width:34px;height:18px;border-radius:999px;background:#cbd5e1;position:relative;display:inline-block;transition:background .15s;}.yc-sw .nen::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s;}',
            '.yc-sw input:checked + .nen{background:#16a34a;}.yc-sw input:checked + .nen::after{left:18px;}.yc-sw input:disabled + .nen{opacity:.8;}.yc-sw i{font-size:10px;color:#94a3b8;}',
            '.yc-tralai{margin-bottom:16px;padding:14px 16px;background:#fffbeb;border:1px solid #fde68a;border-left:5px solid #f59e0b;border-radius:8px;}.yc-tralai .t{font-weight:700;color:#b45309;margin-bottom:8px;}.yc-tralai .g{display:grid;grid-template-columns:150px 1fr;gap:6px 12px;font-size:13px;}.yc-tralai .do{color:#c2410c;}',
            '.yc-ovt{position:absolute;z-index:3;border:1.5px dashed #0f766e;background:rgba(240,253,250,.92);color:#134e4a;font:13px "Times New Roman",serif;padding:3px 22px 3px 8px;cursor:move;white-space:nowrap;touch-action:none;}.yc-ovt.dau{width:150px;height:150px;border-radius:50%;border-color:#dc2626;background:rgba(254,242,242,.75);color:#dc2626;display:flex;align-items:center;justify-content:center;padding:0;}',
            '.yc-ovt button{position:absolute;top:-9px;right:-9px;width:18px;height:18px;border-radius:50%;border:0;background:#dc2626;color:#fff;line-height:1;cursor:pointer;padding:0;}.yc-ovt.dau button{top:12px;right:12px;}.xs-side .bctt-bh{margin:0;}',
            '.xs-foot{flex-shrink:0;display:flex;justify-content:flex-end;align-items:center;gap:8px;padding:14px 24px;border-top:1px solid #e2e8f0;background:#f8fafc;}'
        ].join('');
        document.head.appendChild(s2); })();
    (function () { if (document.getElementById('pcYcCss')) return; const s = document.createElement('style'); s.id = 'pcYcCss';
        s.textContent = '.badge-purple{background:#ede9fe !important;color:#6d28d9 !important;border:1px solid #ddd6fe;}.badge-dat{background:#166534 !important;color:#fff !important;}.badge-secondary{background:#e2e8f0 !important;color:#475569 !important;border:1px solid #cbd5e1;}.badge-primary{background:#dbeafe !important;color:#1d4ed8 !important;}'
            + '.yc-pop .modal-content,.yc-pop.modal-content{max-width:96vw;}.yc-ht{display:flex;gap:10px;margin-bottom:12px;}.yc-ht label{flex:1;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px;cursor:pointer;display:flex;gap:8px;}.yc-ht label.on{border-color:#2563eb;background:#eff6ff;}'
            + '.yc-ht small{display:block;color:#64748b;font-size:12px;}.yc-tep{border:2px dashed #cbd5e1;border-radius:10px;padding:18px;text-align:center;color:#475569;cursor:pointer;}.yc-tep.loi{border-color:#dc2626;}.yc-the{display:flex;align-items:center;gap:10px;border:1px solid #bbf7d0;background:#ecfdf5;border-radius:10px;padding:10px 12px;}'
            + '.yc-the .ten{flex:1;min-width:0;word-break:break-all;}.yc-b2{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:16px;}.yc-xem{border:1px solid #e2e8f0;border-radius:10px;min-height:420px;background:#f8fafc;display:flex;align-items:center;justify-content:center;overflow:hidden;}.yc-xem iframe{width:100%;height:520px;border:0;}'
            + '.yc-cap{border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin-bottom:8px;}.yc-cap .dau{display:flex;justify-content:space-between;align-items:center;font-weight:600;margin-bottom:6px;}.yc-dem{font-size:11.5px;color:#64748b;text-align:right;}.yc-ls li{margin-bottom:6px;}.yc-khoi{border:1px solid #bfdbfe;background:#eff6ff;border-radius:10px;padding:12px 14px;}'
            + '.yc-khoi.tl{border-color:#fecaca;background:#fef2f2;}.yc-mh12{display:grid;grid-template-columns:minmax(0,1fr) 420px;gap:16px;}'
            // 16/12/2026: MH12 toàn màn hình theo màn Ký duyệt / Từ chối dùng chung (lớp bkd-* chung đặt trong bctt_bao_cao.js)
            + '#pcKyPop.bkd-pop{padding:0 !important;z-index:9500 !important;align-items:stretch;}.bkd-man{background:#fff;width:100vw;height:100vh;display:flex;flex-direction:column;}.bkd-than{flex:1;display:flex;min-height:0;}'
            + '.bkd-xem{flex:1;min-width:0;background:#334155;overflow:auto;padding:18px;}.bkd-a4{position:relative;background:#fff;width:794px;max-width:100%;min-height:1060px;margin:0 auto;padding:56px 64px;box-sizing:border-box;box-shadow:0 4px 16px rgba(0,0,0,.35);font-family:"Times New Roman",serif;font-size:14px;color:#111;line-height:1.5;}'
            + '.bkd-a4 .dau{display:flex;justify-content:space-between;gap:16px;text-align:center;font-size:13px;}.bkd-a4 .td{text-align:center;font-weight:bold;margin:28px 0 18px;}.bkd-a4.pdf{padding:0;}.bkd-a4.pdf iframe{width:100%;height:1060px;border:0;display:block;}'
            + '.bkd-oky-ds{position:absolute;right:56px;bottom:70px;display:flex;flex-direction:column;gap:10px;width:270px;}.bkd-oky{border:2px dashed #2563eb;background:rgba(239,246,255,.92);border-radius:4px;padding:6px 8px;font:11.5px Inter,sans-serif;color:#1e3a8a;}.bkd-oky.dang{border-color:#f59e0b;background:rgba(255,251,235,.95);color:#92400e;}.bkd-oky.xong{border-style:solid;}.bkd-oky .ok{color:#16a34a;margin-top:2px;}';
        document.head.appendChild(s); })();
    // 14/12/2026 (SRS Tổng hợp quy tắc 11, ý «Dấu rà soát của cán bộ chủ trì»): dấu gắn với lượt chuyển chuyên viên, mặc định «Chưa rà soát»; lượt bị thu hồi thì dấu mất theo
    // 15/12/2026: kết luận Đạt hoặc trình văn bản thì dấu là Đã rà soát; đơn vị gửi lần mới thì dấu về Chưa rà soát (c.rsLan)
    const coDau = r => ['da', 'cd', 'tl', 'dat'].indexOf(trangThai(r)) >= 0;
    // 16/12/2026 (nhanhl2): bỏ dấu tự theo dõi; «Đánh dấu đã rà soát» mở popup Kết quả rà soát, nên dấu Đã rà soát chỉ có khi đã kết luận (Đạt, trình hoặc ban hành văn bản)
    const daRaSoat = r => { const t = trangThai(r); return t === 'cd' || t === 'tl' || t === 'dat'; };
    const TEN_RS = { chua: 'Chưa rà soát', da: 'Đã rà soát' };
    // 15/12/2026 (nhanhl2): báo cáo Đạt cũng đổi dấu được; Đánh dấu chưa rà soát trên báo cáo Đạt là hủy kết luận Đạt, báo cáo về Đã phân công
    // 16/12/2026: nút Đánh dấu chưa rà soát chỉ còn để hủy kết luận Đạt
    const duocHuyDat = (r, u) => trangThai(r) === 'dat' && cuoi(r).chuTri === u.id;
    // 15/12/2026 (SRS quy tắc 15): cán bộ chủ trì kết luận khi báo cáo Đã phân công hoặc Bị trả lại, và đơn vị không đang trình phê duyệt lại
    const lyDoKhongKetLuan = (r, u) => { const t = trangThai(r); if (t === 'cho' || t === 'dang') return 'Báo cáo chưa giao cho cán bộ chủ trì'; if (t === 'cd') return 'Văn bản yêu cầu hiệu chỉnh đang trình ký'; if (t === 'dat' || t === 'ychc') return 'Báo cáo đã có kết luận rà soát';
        if (cuoi(r).chuTri !== u.id) return 'Chỉ cán bộ chủ trì được đánh dấu rà soát'; if (dangTrinhLai(r)) return 'Đơn vị đang trình phê duyệt lại báo cáo'; return ''; };
    const duocKetLuan = (r, u) => !lyDoKhongKetLuan(r, u);
    // 16/12/2026 (nhanhl2): kết luận Đạt nhiều báo cáo cùng lúc chỉ cho báo cáo Đã phân công (Chưa rà soát) mà người dùng là cán bộ chủ trì
    const duocDatNhieu = (r, u) => { const t = trangThai(r); return (t === 'da' || t === 'tl') && duocKetLuan(r, u); };   // 16/12/2026: gồm cả báo cáo Bị trả lại (văn bản bị trả lại bị hủy)
    // Lãnh đạo ở cấp đang chờ ký văn bản yêu cầu hiệu chỉnh
    const ldChoKy = (r, u) => { const c = cuoi(r); return trangThai(r) === 'cd' && !c.vb.choVanThu && !!c.vb.cap[c.vb.cur] && c.vb.cap[c.vb.cur].ld === u.id; };
    const daKyVb = (r, u) => { const c = cuoi(r); return !!(c && (c.vbKy || []).indexOf(u.id) >= 0); };
    // 16/12/2026 (nhanhl2, SRS MH08 chức năng 12): 01 nút rà soát thay 03 nút. Báo cáo Đạt: Đánh dấu chưa rà soát (hủy Đạt).
    // Báo cáo khác: Đánh dấu đã rà soát, mở popup Kết quả rà soát; dùng được khi cán bộ chủ trì kết luận được (Đã phân công, Bị trả lại)
    const nutRaSoat = (r, u) => {
        if (trangThai(r) === 'dat') { const ok = duocHuyDat(r, u); return UI.nutThaoTac('danh-dau-chua-ra-soat', { title: 'Đánh dấu chưa rà soát', tat: !ok, lyDo: 'Chỉ cán bộ chủ trì được đánh dấu rà soát', data: { rs: 1, id: r.id } }); }
        const ly = lyDoKhongKetLuan(r, u);
        return UI.nutThaoTac('danh-dau-da-ra-soat', { title: trangThai(r) === 'tl' && !ly ? 'Đánh dấu đã rà soát - Kết luận lại báo cáo có văn bản bị trả lại' : 'Đánh dấu đã rà soát', tat: !!ly, lyDo: ly, data: { rs: 1, id: r.id } }); };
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
        const L = luotNay(r), c = L[L.length - 1], truoc = L[L.length - 2];
        if (!c) return 'Báo cáo chưa được phân công';
        if (!u.pc) return 'Bạn không có quyền thu hồi';
        const t = trangThai(r);   // 15/12/2026 (SRS quy tắc 12): lượt chuyển chuyên viên chỉ thu hồi được khi Đã phân công hoặc Bị trả lại
        if (t === 'cd') return 'Văn bản yêu cầu hiệu chỉnh đang trình ký';
        if (t === 'dat') return 'Báo cáo đã được kết luận Đạt';
        if (t === 'ychc') return 'Đã ban hành yêu cầu hiệu chỉnh, đang chờ đơn vị gửi lại';
        if (u.dv === c.tu || (truoc && truoc.ht === 'pc' && (truoc.ldNhan || []).indexOf(u.id) >= 0)) return '';
        if (L.some(l => l.tu === u.dv)) return c.ht === 'pc' ? 'Đơn vị nhận đã phân công tiếp' : 'Đơn vị nhận đã chuyển chuyên viên phụ trách trực tiếp';
        return 'Bạn không thực hiện lượt chuyển gần nhất';
    }
    const duocThuHoi = (r, u) => !lyDoKhongThuHoi(r, u);
    // 07/12/2026 lần 3 (SRS quy tắc 11, nhanhl2 chốt): Chờ xử lý = báo cáo đang chờ chính người dùng phân công, và báo cáo `Đã phân công` mà người dùng là cán bộ chủ trì
    // 07/12/2026 lần 6 (nhanhl2 chốt): báo cáo `Đã phân công` luôn ở Chờ xử lý của chuyên viên được giao, gồm cán bộ chủ trì và cán bộ phối hợp
    // 14/12/2026 (nhanhl2, SRS quy tắc 11): báo cáo «Đã phân công» ở «Chờ xử lý» của chuyên viên khi còn «Chưa rà soát»; «Đã rà soát» thì sang «Đã xử lý»
    // 15/12/2026 (SRS quy tắc 11): Chờ xử lý thêm báo cáo Bị trả lại của cán bộ chủ trì và báo cáo Chờ duyệt của Lãnh đạo ở cấp đang chờ ký
    const chuyenVien = (r, u) => { const c = cuoi(r); return !!c && c.ht === 'ccv' && (chuTri(r) === u.id || phoiHop(r).indexOf(u.id) >= 0); };
    const choToi = (r, u) => duocGiao(r, u) || (chuyenVien(r, u) && trangThai(r) === 'da' && !daRaSoat(r)) || (trangThai(r) === 'tl' && chuTri(r) === u.id) || ldChoKy(r, u);
    // Đã xử lý = báo cáo người dùng đã Phân công hoặc Chuyển chuyên viên và không còn chờ người dùng; lượt bị thu hồi đã bị xóa nên bên nhận cũ
    // không còn thấy báo cáo (08/12/2026, bỏ Phân công lại); người không có việc gì với báo cáo thì không thấy
    // [bay] 29/12/2026 (người dùng chốt): người đã phân công vẫn thấy báo cáo khi Chờ duyệt, Bị trả lại; người ký chưa tới lượt và không tham gia phân công thì chưa thấy.
    // Người có quyền Thu hồi cùng đơn vị với người đã phân công cũng thấy báo cáo để thu hồi thay
    const daXuLy = (r, u) => !choToi(r, u) && (duocThuHoi(r, u) || luotNay(r).some(l => l.nguoi === u.id) || (chuyenVien(r, u) && (trangThai(r) !== 'da' || daRaSoat(r))) || daKyVb(r, u) || thamGiaTruoc(r, u));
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
    // Lịch sử xử lý tại Bộ Tư pháp: sự kiện của đơn vị (gửi, trình lại, cập nhật số liệu), lần đưa vào báo cáo tổng hợp và các lượt phân công
    const ndGui = (r, n) => dvBc(r) + ' gửi báo cáo' + (n > 1 ? ' lần ' + n : '') + '.';   // 29/12/2026: lần đầu không ghi số lần
    function lichSu(r) {
        const ds = [], bk = r.bkKy || [];
        bk.forEach((k, i) => {
            ds.push({ at: k.at, ai: k.signer || '', tt: 'Gửi báo cáo', nd: ndGui(r, i + 1) });
            if (k.thayLuc) ds.push({ at: k.thayLuc, ai: k.thayBoi || '', tt: 'Đơn vị trình phê duyệt lại', nd: '' });
        });
        if ((r.status === ST.BH || r.status === ST.TL) && r.issued) ds.push({ at: r.issued.at, ai: r.issued.signer || '', tt: 'Gửi báo cáo', nd: ndGui(r, bk.length + 1) });
        if (r.capNhatSauGui) ds.push({ at: r.capNhatSauGui.at, ai: r.capNhatSauGui.by || '', tt: 'Đơn vị cập nhật số liệu', nd: '' });
        const b = B.btpReportOf(r.year, r.period), dau = tg(bk.length ? bk[0].at : ngayGui(r));
        if (b) (b.history || []).forEach(h => {
            if ((h.action === 'Lập báo cáo tổng hợp' || h.action === 'Đồng bộ số liệu từ các đơn vị') && tg(h.at) >= dau && r.status === ST.BH)
                ds.push({ at: h.at, ai: h.actor, tt: 'Đưa vào báo cáo tổng hợp', nd: h.action === 'Lập báo cáo tổng hợp' ? 'Lập báo cáo tổng hợp' : 'Đồng bộ số liệu từ các đơn vị' });
        });
        hs(r).ls.forEach(x => ds.push(x));
        // Mới nhất ở trên; cùng thời điểm thì sự kiện ghi sau ở trên
        return ds.map((x, i) => ({ x: x, i: i })).sort((a, b2) => tg(b2.x.at) - tg(a.x.at) || b2.i - a.i).map(o => o.x);
    }
    // 25/12/2026: một sự kiện thành một dòng Thời gian | Người thực hiện | Thao tác | Nội dung xử lý (B.lsBang). Bước Trình, Ký duyệt, Từ chối ghi hành động
    // như Lịch sử trình ký của MH12 (trình ký đến ai, chuyển xử lý đến ai); bản ghi cũ chưa có `hd` thì suy từ nội dung hoặc từ lịch sử của lượt trình
    const cvNguoi = (r, ten) => { const n = NG.find(k => k.ten === ten); return n ? [n.cv, (DV[n.dv] || {}).ten].filter(Boolean).join(' - ') : B.cvDv(r, ten); };
    function dongLs(r, x) {
        const ten = String(x.ai || '').replace(/^Ký ngoài \((.+)\)$/, '$1');   // báo cáo ban hành bằng Ký ngoài: người thực hiện là cán bộ đã ban hành
        const d = { at: x.at, ten: ten, sub: cvNguoi(r, ten), tt: x.tt, hd: x.hd || '', nd: x.nd || '', them: x.yc ? 'Nội dung yêu cầu hiệu chỉnh: ' + x.yc : '' };
        if (x.tt === 'Văn thư trả lại' && !d.sub) { const v = (cuoi(r) || {}).vb; d.sub = ['Văn thư', v && v.bh && B.vtTenDv(v.bh.dv)].filter(Boolean).join(' - '); }
        if (d.hd) return d;
        const tk = ((((cuoi(r) || {}).vb || {}).lsTk) || []).find(k => k.at === x.at && k.ai === x.ai);
        if (x.tt === 'Trình văn bản yêu cầu hiệu chỉnh') {
            const m = /^Trình (.+?)\. Nội dung yêu cầu: ([\s\S]*)$/.exec(d.nd);
            if (m) { d.hd = 'Trình ký đến ' + m[1]; d.nd = tk ? tk.nd : ''; d.them = 'Nội dung yêu cầu hiệu chỉnh: ' + m[2]; }
        } else if (x.tt === 'Ký duyệt') d.hd = tk ? tk.hd : 'Ký duyệt';
        else if (x.tt === 'Từ chối') d.hd = 'Từ chối - trả lại cán bộ trình';
        return d;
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
            if (hs(r).luot.length) return;   // 15/12/2026: báo cáo đã có dữ liệu xử lý (ví dụ mẫu Yêu cầu hiệu chỉnh tạo ở trang đơn vị) thì giữ nguyên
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
    // 15/12/2026: dữ liệu mẫu luồng rà soát - 01 báo cáo Đạt, 01 báo cáo đang trình văn bản yêu cầu hiệu chỉnh (chờ Trưởng phòng ký nháy, Cục trưởng ký số),
    // 01 báo cáo của Thành phố Hà Nội đã bị yêu cầu hiệu chỉnh (đơn vị đang hiệu chỉnh)
    function seedYc() {
        const d = db();
        if (!d || d.ycSeed === 'yc1') return;   // 15/12/2026: báo cáo năm 2026 của Hà Nội (BC-2026-01) giữ Đã gửi BTP, Chờ phân công; mẫu Yêu cầu hiệu chỉnh của Hà Nội dùng kỳ khác
        const ds = dsBaoCao().filter(r => r.status === ST.BH).sort((a, b) => tg(ngayGui(b)) - tg(ngayGui(a)));
        // Thời điểm tính từ lượt chuyển trước đó (nếu có) để Lịch sử xử lý đúng thứ tự thời gian; lượt trước mới tới Cục thì thêm lượt Cục phân công Phòng
        const ganCcv = r => {
            if (trangThai(r) === 'da') return cuoi(r);
            const truoc = cuoi(r); let t = truoc ? tg(truoc.at) : tg(ngayGui(r));
            const themLuot = (l, tt) => { t += 3600000; l.at = chu(t); l.tt = ''; hs(r).luot.push(l); hs(r).ls.push({ at: l.at, ai: ng(l.nguoi).ten, tt: tt, nd: noiDung(l) }); };
            if (truoc && truoc.nhan === 'CUC') themLuot({ ht: 'pc', tu: 'CUC', nguoi: 'cuctruong', nhan: 'PHONG', ldNhan: ['tpbt'] }, 'Phân công');
            themLuot({ ht: 'ccv', tu: 'PHONG', nguoi: 'tpbt', chuTri: 'canbonv', phoiHop: [] }, 'Chuyển chuyên viên phụ trách trực tiếp');
            return cuoi(r);
        };
        const hn = ds.find(r => r.unitId === 'STP-HN' && r.id !== 'BC-2026-01'), khac = ds.filter(r => r !== hn && r.unitId !== 'STP-HN');
        const tep = ten => ({ ten: ten, kt: '0.35 MB', url: '' });
        if (khac[0]) { const c = ganCcv(khac[0]), at = chu(tg(c.at) + 7200000); c.xemAt = c.xemAt || chu(tg(c.at) + 20 * 60000); c.kq = 'dat'; c.kqLan = lanGui(khac[0]); c.raSoat = true; c.rsLan = c.kqLan; hs(khac[0]).kq.push({ lan: c.kqLan, loai: 'dat', ct: c.chuTri, nd: 'Số liệu khớp với hồ sơ.', at: at }); hs(khac[0]).ls.push({ at: at, ai: ng(c.chuTri).ten, tt: 'Kết luận Đạt', nd: 'Số liệu khớp với hồ sơ.' }); }
        if (khac[1]) { const r = khac[1], c = ganCcv(r), at = chu(tg(c.at) + 7200000); c.raSoat = true; c.rsLan = lanGui(r);
            c.vb = { ht: 'so', nd: 'Đề nghị bổ sung số vụ việc đã thụ lý trong kỳ tại Mẫu 43/BTNN và giải trình chênh lệch với Mẫu 41/BTNN.', tep: tep('Cong_van_yeu_cau_hieu_chinh_' + r.year + '.pdf'), cap: [{ ld: 'tpbt', kyNhay: true, kq: null }, { ld: 'cuctruong', kyNhay: false, kq: null }], cur: 0, tt: 'cho', nt: 'Kính trình Lãnh đạo ký duyệt văn bản yêu cầu hiệu chỉnh.', lan: lanGui(r), at: at, nguoiTrinh: c.chuTri, lsTk: [{ at: at, ai: ng(c.chuTri).ten, hd: 'Trình ký đến ' + ng('tpbt').ten, nd: 'Kính trình Lãnh đạo ký duyệt văn bản yêu cầu hiệu chỉnh.' }] };
            hs(r).ls.push({ at: at, ai: ng(c.chuTri).ten, tt: 'Trình văn bản yêu cầu hiệu chỉnh', hd: 'Trình ký đến ' + ng('tpbt').ten, nd: c.vb.nt, yc: c.vb.nd }); }
        if (hn && !dsBaoCao().some(x => x.unitId === 'STP-HN' && x.status === ST.TL)) { const c = ganCcv(hn), at = chu(tg(c.at) + 7200000); c.raSoat = true; c.rsLan = lanGui(hn);
            c.vb = { ht: 'so', nd: 'Đề nghị Thành phố Hà Nội rà soát lại Mẫu 41/BTNN: bổ sung 02 vụ việc đã có quyết định giải quyết bồi thường trong kỳ nhưng chưa có trong danh mục.', tep: tep('Cong_van_yeu_cau_hieu_chinh_HN_' + hn.year + '.pdf'), cap: [{ ld: 'tpbt', kyNhay: true, kq: 'ok', at: at }, { ld: 'cuctruong', kyNhay: false, kq: 'ok', at: at }], cur: 1, tt: 'cho', lan: lanGui(hn), at: at, nguoiTrinh: c.chuTri, so: '125/ĐKGDBĐ-BTNN', ngay: at.slice(0, 10), lsTk: [] };
            hs(hn).ls.push({ at: at, ai: ng(c.chuTri).ten, tt: 'Trình văn bản yêu cầu hiệu chỉnh', hd: 'Trình ký đến ' + ng('tpbt').ten, nd: 'Kính trình Lãnh đạo ký duyệt văn bản yêu cầu hiệu chỉnh.', yc: c.vb.nd },
                { at: chu(tg(at) + 3600000), ai: ng('tpbt').ten, tt: 'Ký duyệt', hd: 'Ký duyệt và chuyển xử lý đến ' + ng('cuctruong').ten, nd: 'Kính trình Lãnh đạo Cục xem xét, ký ban hành.' },
                { at: B.nowText(), ai: ng('cuctruong').ten, tt: 'Ký duyệt', hd: 'Ký duyệt', nd: '' });
            banHanhVb(hn, ng('cuctruong').ten, ng('cuctruong').ten); }
        d.ycSeed = 'yc1'; B.save();
    }

    // ---------------- MH08 - Danh sách báo cáo cần xử lý ----------------
    const NAM_HT = String(new Date().getFullYear());
    // 07/12/2026 lần 7 (nhanhl2, SRS MH08): thêm ô «Ngày gửi BTP: Từ ngày», «Đến ngày»; Đến ngày mặc định là ngày hiện tại
    const homNay = () => { const d = new Date(), h = n => String(n).padStart(2, '0'); return h(d.getDate()) + '/' + h(d.getMonth() + 1) + '/' + d.getFullYear(); };
    const ngayHop = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || '').trim()); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null; };
    // 29/12/2026: ô Năm báo cáo mặc định là năm mới nhất có báo cáo trên tab (chưa có báo cáo thì năm hiện tại); nam null thì ve() tính
    const locMacDinh = () => ({ nam: null, ky: '', dp: '', tt: '', tu: '', den: homNay() });
    const st = { con: 'cho', loc: locMacDinh(), chon: new Set(), luoi: null };
    // 07/12/2026 lần 2 (nhanhl2 báo ô chỉ có «Tất cả»): UI.combo lọc danh sách theo chữ đang có trong ô, nên ô ghi sẵn «Tất cả» chỉ hiện đúng mục đó.
    // Bấm hoặc gõ vào ô thì xóa chữ «Tất cả» để hiện đủ danh sách; rời ô mà để trống thì trả lại «Tất cả»
    function demCho() { seed(); seedYc(); const u = toi(); return dsBaoCao().filter(r => choToi(r, u)).length; }
    function ve(panel) {
        panel = panel || $('boPanel_xl');
        if (!panel) return;
        seed(); seedYc();   // dữ liệu chung nạp sau khi tệp này chạy, nên dữ liệu mẫu phân công tạo ở lần vẽ đầu
        const u = toi(), tatCa = dsBaoCao(), nCho = tatCa.filter(r => choToi(r, u)).length;
        if (st.loc.nam == null) st.loc.nam = tatCa.length ? String(Math.max(...tatCa.map(r => r.year))) : NAM_HT;
        const nam = [...new Set(tatCa.map(r => r.year).concat(+NAM_HT))].sort((a, b) => b - a);
        // 16/12/2026: tính danh sách trước để biết có hiện Thanh chọn báo cáo (Phân công hoặc Đánh dấu đã rà soát Đạt) không
        const loc = r => (st.con === 'cho' ? choToi(r, u) : daXuLy(r, u))
            && (!st.loc.nam || String(r.year) === st.loc.nam) && (!st.loc.ky || r.period === st.loc.ky)
            && (!st.loc.dp || st.loc.dp === 'Tất cả' || window.BCTT_TV.khop(st.loc.dp, nutDv(r), r.status === ST.BH ? r.dvBc : '')) && (!st.loc.tt || trangThai(r) === st.loc.tt)
            && (() => { const tu = ngayHop(st.loc.tu), den = ngayHop(st.loc.den); if (!tu && !den) return true; const g = tg(ngayGui(r)); if (!g) return false; if (den) den.setHours(23, 59, 59); return (!tu || g >= tu.getTime()) && (!den || g <= den.getTime()); })();
        // Sắp xếp theo Ngày gửi BTP giảm dần, báo cáo mới gửi ở trên (SRS MH08)
        const dl = tatCa.filter(loc).sort((a, b) => tg(ngayGui(b)) - tg(ngayGui(a)));
        const coDat = st.con === 'cho' && dl.some(r => duocDatNhieu(r, u));
        // 16/12/2026 (nhanhl2): tab con Đã xử lý có Thanh chọn báo cáo để Đánh dấu chưa rà soát nhiều báo cáo Đạt
        const coHuy = st.con === 'da' && dl.some(r => duocHuyDat(r, u));
        const coThanh = (st.con === 'cho' && (!!u.pc || coDat)) || coHuy;
        const chonDong = r => st.con === 'cho' ? (duocGiao(r, u) || duocDatNhieu(r, u)) : duocHuyDat(r, u);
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
            ${coThanh ? `<div class="pc-thanh-chon"><span id="pcDaChon">Chưa chọn báo cáo nào</span><span class="pc-thanh-nut">${u.pc && st.con === 'cho' ? '<button type="button" class="btn btn-primary btn-sm" id="pcPcNhieu" disabled title="Chọn ít nhất 01 báo cáo để phân công"><i class="fa-solid fa-diagram-project"></i> Phân công</button>' : ''}${coDat ? '<button type="button" class="btn btn-success btn-sm" id="pcDatNhieu" disabled title="Chọn ít nhất 01 báo cáo Đã phân công mà bạn chủ trì để kết luận Đạt"><i class="fa-solid fa-thumbs-up"></i> Đánh dấu đã rà soát Đạt</button>' : ''}${coHuy ? '<button type="button" class="btn btn-outline-primary btn-sm" id="pcHuyNhieu" disabled title="Chọn ít nhất 01 báo cáo Đạt mà bạn chủ trì để đánh dấu chưa rà soát"><i class="fa-solid fa-eraser"></i> Đánh dấu chưa rà soát</button>' : ''}</span></div>` : ''}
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
        const cot = [];
        if (coThanh) cot.push({ hien: r => chonDong(r) ? `<input type="checkbox" class="pc-chon" data-id="${esc(r.id)}"${st.chon.has(r.id) ? ' checked' : ''} aria-label="Chọn báo cáo ${esc(diaPhuong(r))}">` : '' });
        cot.push({ hien: (r, i) => i }, { hien: r => r.year }, { hien: r => `<span class="nowrap">${esc(B.PERIODS[r.period].label)}</span>` },
            { hien: r => `<span class="pc-dv"><span class="cell-strong">${esc(diaPhuong(r))}</span>${r.dvBc && r.dvBc !== diaPhuong(r) ? `<span class="badge-sub">Cơ quan ký ban hành: ${esc(r.dvBc)}</span>` : ''}</span>` },
            { hien: r => `<div class="text-right">${lanGui(r)}</div>` },
            { hien: r => `<span class="nowrap">${esc(ngayGui(r) || '--')}</span>${guiCham(r) ? '<span class="badge badge-warning pc-cham"><i class="fa-solid fa-clock"></i> Gửi chậm</span>' : ''}` },
            { hien: r => { const c = chuTri(r), p = phoiHop(r); return c ? `${esc((ng(c) || {}).ten || c)}${p.length ? `<span class="badge-sub">Phối hợp: ${esc(p.map(id => (ng(id) || {}).ten || id).join(', '))}</span>` : ''}` : '--'; } },
            { hien: r => oTrangThai(r) });
        st.luoi = UI.luoi({
            bang: '#pcBang', duLieu: dl, kichThuoc: 10, rong: 'Không có dữ liệu', cot: cot,
            thaoTac: r => {
                // Không có nút Xem chi tiết: quy ước chung của nhóm là Click dòng để xem chi tiết (admin-ui-standardizer.js tự bỏ nút này)
                // 08/12/2026: tab con Chờ xử lý có nút Phân công, tab con Đã xử lý có nút Thu hồi (SRS MH08)
                // 15/12/2026 (SRS MH08): thêm nút Xác nhận Đạt, Yêu cầu hiệu chỉnh ở cả 02 tab con
                // 15/12/2026 (nhanhl2): Lãnh đạo ở cấp đang chờ ký văn bản yêu cầu hiệu chỉnh có nút Từ chối, Ký duyệt ngay trên danh sách, thay nút rà soát
                // 16/12/2026 (nhanhl2): bỏ nút Xác nhận Đạt, Yêu cầu hiệu chỉnh; nút Đánh dấu đã rà soát mở popup chọn kết quả
                const sau = ldChoKy(r, u) ? UI.nutThaoTac('ky-duyet', { title: 'Ký duyệt', data: { kd: 1, id: r.id } }) + UI.nutThaoTac('tu-choi', { title: 'Từ chối', data: { tc: 1, id: r.id } }) : nutRaSoat(r, u);   // 16/12/2026 (nhanhl2): thứ tự Ký duyệt, Từ chối như danh sách các chức năng khác
                if (st.con === 'da') { const ly = lyDoKhongThuHoi(r, u); return UI.nutThaoTac('thu-hoi', { title: 'Thu hồi', tat: !!ly, lyDo: ly, data: { th: 1, id: r.id } }) + sau; }
                return UI.nutThaoTac('phan-cong', { title: 'Phân công', tat: !duocGiao(r, u), lyDo: 'Bạn không được phân công báo cáo này', data: { pc: 'pc', id: r.id } }) + sau;
            },
            khiBamDong: r => moChiTiet(r.id),
            sauKhiVe: phan => {
                document.querySelectorAll('#pcBang tbody tr.admin-row-clickable').forEach(tr => { tr.title = 'Bấm để xem chi tiết báo cáo'; });
                document.querySelectorAll('#pcBang [data-pc]').forEach(b => b.addEventListener('click', e => {
                    e.stopPropagation(); if (b.disabled) return;
                    moPopup([b.dataset.id]);
                }));
                document.querySelectorAll('#pcBang [data-rs]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (b.disabled) return; doiRaSoat(b.dataset.id, false); }));
                document.querySelectorAll('#pcBang [data-kd]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (b.disabled) return; moKyDuyet(b.dataset.id, 'kd', true); }));
                document.querySelectorAll('#pcBang [data-tc]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (b.disabled) return; moKyDuyet(b.dataset.id, 'tc', true); }));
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
        if ($('pcPcNhieu')) $('pcPcNhieu').onclick = () => moPopup(chonDuoc(duocGiao));
        if ($('pcDatNhieu')) $('pcDatNhieu').onclick = () => datNhieu(chonDuoc(duocDatNhieu));
        if ($('pcHuyNhieu')) $('pcHuyNhieu').onclick = () => huyDat(chonDuoc(duocHuyDat), false, true);
        if (window.BCTT_BO && window.BCTT_BO.capNhatDem) window.BCTT_BO.capNhatDem();
    }
    // Báo cáo đang chọn mà thỏa điều kiện của thao tác (Phân công hoặc Đạt nhiều báo cáo)
    const chonDuoc = dk => { const u = toi(); return [...st.chon].filter(id => { const r = B.getR(id); return r && dk(r, u); }); };
    function capNhatChon() {
        const n = st.chon.size, t = $('pcDaChon'), b = $('pcPcNhieu'), d = $('pcDatNhieu');
        if (t) t.textContent = n ? 'Đã chọn ' + n + ' báo cáo' : 'Chưa chọn báo cáo nào';
        if (b) { const k = chonDuoc(duocGiao).length; b.disabled = !k; b.title = k ? 'Phân công ' + k + ' báo cáo đã chọn' : 'Chọn ít nhất 01 báo cáo để phân công'; }
        if (d) { const k = chonDuoc(duocDatNhieu).length; d.disabled = !k; d.title = k ? 'Kết luận Đạt ' + k + ' báo cáo đã chọn' : 'Chọn ít nhất 01 báo cáo Đã phân công hoặc Bị trả lại mà bạn chủ trì để kết luận Đạt'; }
        const h = $('pcHuyNhieu'); if (h) { const k = chonDuoc(duocHuyDat).length; h.disabled = !k; h.title = k ? 'Đánh dấu chưa rà soát ' + k + ' báo cáo đã chọn' : 'Chọn ít nhất 01 báo cáo Đạt mà bạn chủ trì để đánh dấu chưa rà soát'; }
    }

    // [bay] 29/12/2026: báo cáo Đạt được đơn vị gửi lại thì tính là chưa xem, tới khi cán bộ chủ trì mở báo cáo của lần gửi mới
    const xemLuc = (r, c) => (c.xemAt && !(c.kq && c.kqLan < lanGui(r) && (c.xemLan || 0) < lanGui(r)) ? c.xemAt : '');
    // Người dùng là bên nhận của lượt chuyển gần nhất mở báo cáo lần đầu: ghi thời điểm xem
    function ghiXem(r) {
        const c = cuoi(r), u = toi();
        if (!c || xemLuc(r, c)) return;
        const benNhan = c.ht === 'pc' ? duocGiao(r, u) : c.chuTri === u.id;
        if (benNhan) { c.xemAt = B.nowText(); c.xemLan = lanGui(r); B.save(); }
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
                // 16/12/2026 (nhanhl2, SRS MH08 chức năng 8): cán bộ chủ trì có 01 nút rà soát (Đánh dấu đã rà soát mở popup Kết quả rà soát, hoặc Đánh dấu chưa rà soát khi Đạt);
                // Lãnh đạo ở cấp đang chờ ký có Từ chối, Ký duyệt
                const ky = ldChoKy(rr, u) ? '<button class="btn btn-danger" id="pcNutTc"><i class="fa-solid fa-ban"></i> Từ chối</button><button class="btn btn-primary" id="pcNutKd"><i class="fa-solid fa-file-signature"></i> Ký duyệt</button>' : '';
                const rs = htmlNutRsCt(rr, u);
                if (tuTab === 'da') return (duocThuHoi(rr, u) ? '<button class="btn btn-outline-primary" id="pcNutTh"><i class="fa-solid fa-rotate-left"></i> Thu hồi</button>' : '') + rs + ky;
                return (duocGiao(rr, u) ? '<button class="btn btn-primary" id="pcNutCt"><i class="fa-solid fa-diagram-project"></i> Phân công</button>' : '') + rs + ky; },
            sauVe: rr => { const b = $('pcNutCt'), t = $('pcNutTh'), rs = $('pcNutRs'); if (b) b.onclick = () => moPopup([rr.id], true); if (rs) rs.onclick = () => doiRaSoat(rr.id, true); if (t) t.onclick = () => thuHoi(rr.id, true); if (B.ganGapLichSu) B.ganGapLichSu($('bcttApp')); ganGap();
                if ($('pcNutKd')) $('pcNutKd').onclick = () => moKyDuyet(rr.id, 'kd'); if ($('pcNutTc')) $('pcNutTc').onclick = () => moKyDuyet(rr.id, 'tc');
                document.querySelectorAll('[data-vb-xem]').forEach(a => a.onclick = e => { e.preventDefault(); xemVb(rr, a.dataset.vbXem); }); }
        });
        window.scrollTo(0, 0);
    }
    // 14/12/2026 (SRS quy tắc 7, MH08 chức năng 8): khối «Thông tin báo cáo» có thêm trường «Trạng thái xử lý», đặt bên phải «Ngày ban hành»,
    // hiển thị như ô «Trạng thái xử lý» của danh sách (nhãn, dòng ghi chú rà soát, các dòng chữ nhỏ)
    function truongTrangThai(r) { return `<div class="pc-tt-ct"><label>Trạng thái xử lý</label><strong>${oTrangThai(r, true)}</strong></div>`; }
    // 15/12/2026 (SRS quy tắc 11, MH08): nhãn, dòng ghi chú dấu rà soát (Đã phân công, Chờ duyệt, Bị trả lại, Đạt), dòng phụ theo trạng thái
    // 16/12/2026 (nhanhl2): danh sách không hiện dòng «Đã rà soát» / «Chưa rà soát» (trạng thái xử lý đã đủ nghĩa, ví dụ Chờ duyệt kèm «Văn bản yêu cầu hiệu chỉnh»); chỉ trang chi tiết còn dòng này
    function oTrangThai(r, ct) {
        const t = trangThai(r), c = cuoi(r);
        let phu = '';
        if (t === 'dang') phu = 'Đơn vị đang phân công: ' + DV[c.nhan].ten;
        else if (t === 'da' || t === 'dat') phu = 'Cán bộ chủ trì: ' + ((ng(c.chuTri) || {}).ten || c.chuTri);
        else if (t === 'cd' || t === 'tl') phu = LOAI_TRINH + (c.vb.choVanThu ? ' - Chờ Văn thư ban hành' : '');
        // [bay] 29/12/2026: đơn vị Lưu số liệu mới sau khi báo cáo được kết luận Đạt
        const kqDat = t === 'dat' ? hs(r).kq.filter(k => k.loai === 'dat' && !k.huy).slice(-1)[0] : null;
        const doiSl = kqDat && r.capNhatSauGui && tg(r.capNhatSauGui.at) > tg(kqDat.at) ? '<span class="badge-sub">Đơn vị đã cập nhật số liệu</span>' : '';
        const guiLai = (t === 'cd' || t === 'tl') && c.vb.lan < lanGui(r) ? `<span class="badge-sub">Đơn vị đã gửi lại lần ${lanGui(r)}</span>` : '';
        return `<span class="badge ${LOP_TT[t]}">${TEN_TT[t]}</span>${ct && coDau(r) ? `<span class="badge-sub pc-rs" id="pcRsCt">${TEN_RS[daRaSoat(r) ? 'da' : 'chua']}</span>` : ''}${['cho', 'dang', 'da'].indexOf(t) >= 0 && lanDaHc(r) ? `<span class="badge-sub">Đã hiệu chỉnh lần ${lanDaHc(r)}</span>` : ''}${phu ? `<span class="badge-sub">${esc(phu)}</span>` : ''}${dangTrinhLai(r) ? '<span class="badge-sub pc-trinh-lai">Đơn vị đang trình phê duyệt lại</span>' : ''}${doiSl}${guiLai}`;
    }
    // 14/12/2026 (SRS quy tắc 11): khối «Kết quả rà soát các lần» và «Lịch sử xử lý tại Bộ Tư pháp» mở rộng / thu gọn được, mặc định mở rộng, khối nào khối nấy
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
    // 15/12/2026 (SRS MH08 chức năng 8, quy tắc 11): khối Văn bản yêu cầu hiệu chỉnh đang trình (Chờ duyệt, Bị trả lại) và khối Kết quả rà soát các lần
    function khoiVbDangTrinh(r) {
        const t = trangThai(r); if (t !== 'cd' && t !== 'tl') return '';
        const v = cuoi(r).vb, cap = v.cap[v.cur];
        return `<div class="card-section"><div class="yc-khoi${t === 'tl' ? ' tl' : ''}"><div class="section-title" style="border:0;margin-bottom:6px;"><span><i class="fa-solid fa-file-circle-question"></i> Văn bản yêu cầu hiệu chỉnh đang trình</span></div>
            <div><b>Nội dung yêu cầu hiệu chỉnh:</b> <span style="white-space:pre-wrap;">${esc(v.nd)}</span></div>
            <div><b>Văn bản:</b> ${esc(v.tep.ten)} <a href="#" data-vb-xem="dang">Xem file</a></div>
            ${t === 'cd' && v.choVanThu ? `<div><b>Đang chờ:</b> Văn thư ban hành - ${esc(v.choVanThu.vanThu || '--')}</div>` : t === 'cd' ? `<div><b>Đang chờ ký:</b> Cấp ${v.cur + 1} - ${esc((ng(cap.ld) || {}).ten || cap.ld)}</div>` : `<div style="margin-top:6px;color:#b91c1c;"><b>LÝ DO BỊ TRẢ LẠI</b><br>Lý do trả lại: <strong>${esc(v.traLai.lyDo)}</strong><br>Người trả lại: ${esc(v.traLai.ai)} • Thời điểm trả lại: ${esc(v.traLai.at)}</div>`}
            </div></div>`;
    }
    function khoiKetQua(r) {
        const ds = hs(r).kq.slice().reverse();
        const than = ds.length ? `<div class="table-container"><table class="custom-table ga-skip"><thead><tr><th style="text-align:center;">Lần gửi</th><th style="text-align:center;">Kết quả</th><th style="text-align:left;">Cán bộ chủ trì</th><th style="text-align:left;">Nội dung</th><th style="text-align:left;">Văn bản</th><th style="text-align:center;">Thời điểm</th></tr></thead><tbody>${ds.map((k, i) => `<tr><td style="text-align:center;">${k.lan}</td><td style="text-align:center;"><span class="badge ${k.huy ? 'badge-secondary' : k.loai === 'dat' ? 'badge-dat' : 'badge-purple'}">${k.loai === 'dat' ? (k.huy ? 'Đạt (đã hủy)' : 'Đạt') : 'Yêu cầu hiệu chỉnh'}</span>${k.huy ? `<span class="badge-sub">Hủy lúc ${esc(k.huy)}</span>` : ''}</td><td class="text-left">${esc((ng(k.ct) || {}).ten || k.ct)}</td><td class="text-left" style="white-space:pre-wrap;min-width:260px;">${esc(k.nd || '')}</td><td class="text-left">${k.loai === 'dat' ? '--' : `${k.so ? 'Số ' + esc(k.so) + ' ' : ''}ngày ${esc(k.ngay)}<br><a href="#" data-vb-xem="${hs(r).kq.indexOf(k)}">Xem file</a>`}</td><td class="nowrap" style="text-align:center;">${esc(k.at)}</td></tr>`).join('')}</tbody></table></div>`
            : '<div class="formula-hint">Chưa có kết quả rà soát</div>';
        return khoiGap('kq', 'fa-clipboard-check', 'Kết quả rà soát các lần', than);
    }
    function xemVb(r, k) {
        const c = cuoi(r), v = k === 'dang' ? c.vb : hs(r).kq[+k];
        if (!v) return;
        const tep = v.tep || { ten: v.tepTen }, url = tep.url || '';
        if (url) { window.open(url, '_blank'); return; }
        UI.toast('Mockup: tệp «' + (tep.ten || 'văn bản') + '» do cán bộ chủ trì tải lên, chỉ mở được trong phiên đã tải tệp.', 'info');
    }
    // [tt1] 29/12/2026: dưới lượt phân công gần nhất mà bên nhận chưa xử lý có thêm dòng «Tình trạng» (chưa xem / đã xem lúc)
    function dongLichSu(r) {
        const ds = lichSu(r), c = cuoi(r), cho = c && (c.ht === 'pc' || trangThai(r) === 'da');
        const k = cho ? ds.findIndex(x => x.at === c.at && x.tt === (c.ht === 'pc' ? 'Phân công' : 'Chuyển chuyên viên phụ trách trực tiếp')) : -1;
        return ds.map((x, i) => { const d = dongLs(r, x); if (i === k) d.them = B.lsTinhTrang({ xemAt: xemLuc(r, c) }); return d; });
    }
    function khoiPhanCong(r) {
        return khoiVbDangTrinh(r) + khoiKetQua(r)
            + khoiGap('ls', 'fa-clock-rotate-left', 'Lịch sử xử lý tại Bộ Tư pháp', B.lsBang(dongLichSu(r)));
    }

    // ---------------- Đánh dấu rà soát (SRS MH08 chức năng 12, 13, 14) ----------------
    // 16/12/2026 (nhanhl2): nút xanh lá «Đánh dấu đã rà soát» của trang chi tiết mở popup Kết quả rà soát; báo cáo Đạt có nút «Đánh dấu chưa rà soát»
    const htmlNutRsCt = (r, u) => {
        if (trangThai(r) === 'dat') return duocHuyDat(r, u) ? '<button class="btn btn-outline-primary" id="pcNutRs"><i class="fa-solid fa-eraser"></i> Đánh dấu chưa rà soát</button>' : '';
        const c = cuoi(r), t = trangThai(r);
        if (!c || c.ht !== 'ccv' || c.chuTri !== u.id || (t !== 'da' && t !== 'tl')) return '';
        const ly = lyDoKhongKetLuan(r, u);
        return `<button class="btn btn-success pc-nut-dat" id="pcNutRs"${ly ? ' disabled title="' + esc(ly) + '"' : ''}><i class="fa-solid fa-check-double"></i> Đánh dấu đã rà soát</button>`;
    };
    const tenBc = r => 'báo cáo năm ' + r.year + ' - ' + diaPhuong(r);
    const sauKetLuan = (id, tuChiTiet) => { if (tuChiTiet) moChiTietLai(id); else ve(); };
    function moChiTietLai(id) { B.showList(); if (window.BCTT_BO) window.BCTT_BO.veTab('xl'); moChiTiet(id); }
    function doiRaSoat(id, tuChiTiet) {
        const r = B.getR(id), u = toi();
        if (r && trangThai(r) === 'dat') { huyDat([id], tuChiTiet, false); return; }   // 16/12/2026: hủy kết luận Đạt qua popup xác nhận
        moKetQua(id, tuChiTiet);
    }
    // 16/12/2026 (nhanhl2, SRS MH08 chức năng 12, 15): Đánh dấu chưa rà soát 01 hoặc nhiều báo cáo Đạt, luôn qua popup xác nhận.
    // Hủy kết luận Đạt: về Đã phân công, Chưa rà soát; kết quả Đạt của lần gửi ghi «đã hủy», ghi Lịch sử xử lý
    function ghiHuyDat(r, u, at) {
        const c = cuoi(r), k = hs(r).kq.filter(x => x.loai === 'dat' && x.lan === c.kqLan && !x.huy).slice(-1)[0];
        if (k) k.huy = at;
        c.kq = null; c.kqLan = null; c.raSoat = false; c.rsLan = lanGui(r);
        hs(r).ls.push({ at: at, ai: u.ten, tt: 'Hủy kết luận Đạt', nd: 'Báo cáo trở về Đã phân công, Chưa rà soát' });
    }
    function huyDat(ids, tuChiTiet, nhieu) {
        const u = toi(), rs = ids.map(id => B.getR(id)).filter(Boolean);
        const khongDuoc = () => { UI.toast('Bạn không còn là cán bộ chủ trì của báo cáo này. Danh sách đã được tải lại.', 'error'); st.chon.clear(); veLaiDs(tuChiTiet); };   // [MSG-ERR-BTNN-LXL-029]
        if (!rs.length || rs.some(r => !duocHuyDat(r, u))) { khongDuoc(); return; }
        const bo = nhieu ? st.chon.size - rs.length : 0;
        const o = document.createElement('div'); o.className = 'modal-overlay pc-kq'; o.id = 'pcHuyPop';
        const cau = nhieu ? 'Đánh dấu chưa rà soát ' + rs.length + ' báo cáo đã chọn? Kết luận Đạt của các báo cáo sẽ bị hủy và các báo cáo trở về trạng thái xử lý Đã phân công.'   // [MSG-CFM-BTNN-LXL-005]
            : 'Đánh dấu chưa rà soát ' + tenBc(rs[0]) + '? Kết luận Đạt sẽ bị hủy và báo cáo trở về trạng thái xử lý Đã phân công.';   // [MSG-CFM-BTNN-LXL-004]
        o.innerHTML = `<div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="pcHuyTieu"><div class="modal-header"><h3 id="pcHuyTieu"><i class="fa-solid fa-eraser"></i> Xác nhận</h3><button type="button" class="close-modal" data-dong aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button></div>
            <div class="modal-body"><p style="margin:0;">${esc(cau)}</p>
            ${nhieu ? `<ul class="pc-dat-ds">${rs.map((r, i) => `<li>${i + 1}. Báo cáo năm ${r.year} - <b>${esc(diaPhuong(r))}</b> <small>• ${esc(B.PERIODS[r.period].label)} • Lần gửi ${lanGui(r)}</small></li>`).join('')}</ul>` : ''}
            ${bo > 0 ? `<div class="alert alert-warning" style="margin:0;">${bo} báo cáo đã chọn không phải báo cáo Đạt mà bạn chủ trì nên không có trong danh sách trên.</div>` : ''}</div>
            <div class="modal-footer"><button type="button" class="btn btn-secondary" data-dong>Hủy bỏ</button><button type="button" class="btn btn-primary" id="pcHuyOk"><i class="fa-solid fa-check"></i> Đồng ý</button></div></div>`;
        document.body.appendChild(o); UI.mo(o);
        const dong = () => { UI.dong(o); o.remove(); }; o._esc = dong; o.querySelectorAll('[data-dong]').forEach(b => b.onclick = dong);
        $('pcHuyOk').onclick = () => {
            // Kiểm tra lại tại máy chủ: 01 báo cáo không còn Đạt hoặc người dùng không còn chủ trì thì không hủy báo cáo nào
            if (rs.some(r => !duocHuyDat(r, u))) { dong(); khongDuoc(); return; }
            const at = B.nowText();
            rs.forEach(r => ghiHuyDat(r, u, at));
            B.save(); dong(); st.chon.clear();
            UI.toast('Đã đánh dấu chưa rà soát ' + rs.length + ' báo cáo. Kết luận Đạt đã được hủy.', 'success');   // [MSG-SUC-BTNN-LXL-013]
            if (tuChiTiet) moChiTietLai(rs[0].id); else ve();
        };
    }
    // Ghi kết luận Đạt cho 01 báo cáo (dùng chung cho popup Kết quả rà soát và Đánh dấu đã rà soát Đạt nhiều báo cáo)
    function ghiDat(r, u, yk) {
        const c = cuoi(r), at = B.nowText();
        c.vb = null; c.kq = 'dat'; c.kqLan = lanGui(r); c.raSoat = true; c.rsLan = lanGui(r);
        hs(r).kq.push({ lan: lanGui(r), loai: 'dat', ct: c.chuTri, nd: yk, at: at });
        hs(r).ls.push({ at: at, ai: u.ten, tt: 'Kết luận Đạt', nd: yk });
    }
    (function () { if (document.getElementById('pcKqCss')) return; const s3 = document.createElement('style'); s3.id = 'pcKqCss';
        s3.textContent = '.pc-thanh-nut{display:inline-flex;gap:8px;}.pc-kq .modal-content{width:680px;max-width:96vw;}.pc-kq-tt{font-size:13px;color:#475569;margin:0 0 14px;}.pc-kq-tt b{color:#1e293b;}'
            + '.pc-kq .xs-sign-cards-grid{grid-template-columns:1fr 1fr;}.xs-sign-card-icon.dat{background:#dcfce7;color:#15803d;}.xs-sign-card-icon.yc{background:#ede9fe;color:#6d28d9;}'
            + '.pc-kq-nhac{margin:14px 0 0;font-size:12.5px;color:#1e3a8a;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:9px 12px;line-height:1.55;}.pc-kq .error-message{display:none;}.pc-kq .error-message.hien{display:block;}'
            + '.pc-dat-ds{margin:8px 0 12px;padding:0;list-style:none;max-height:260px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:8px;}.pc-dat-ds li{padding:8px 12px;border-bottom:1px solid #f1f5f9;font-size:13px;}.pc-dat-ds li:last-child{border-bottom:0;}.pc-dat-ds small{color:#64748b;}.pc-dat-tl{margin-top:3px;font-size:12px;color:#b91c1c;}.pc-dat-tl i{margin-right:4px;}';
        document.head.appendChild(s3); })();
    // 16/12/2026 (nhanhl2, SRS MH08 chức năng 13): popup Kết quả rà soát. Cán bộ chủ trì chọn Đạt (nhập Ý kiến, Click Đồng ý)
    // hoặc Yêu cầu hiệu chỉnh (Click Tiếp tục, Hệ thống mở MH11). Popup mở ra luôn chọn sẵn Đạt (nhanhl2 16/12/2026), kể cả báo cáo Bị trả lại
    function moKetQua(id, tuChiTiet) {
        const r = B.getR(id), u = toi();
        if (!r || !duocKetLuan(r, u)) { UI.toast('Báo cáo không còn ở trạng thái cho phép kết luận rà soát. Danh sách đã được tải lại.', 'error'); veLaiDs(tuChiTiet); return; }   // [MSG-ERR-BTNN-LXL-030]
        const tl = trangThai(r) === 'tl';
        let chon = 'dat';
        const o = document.createElement('div'); o.className = 'modal-overlay pc-kq'; o.id = 'pcKqPop';
        const the = (v, ic, lop, ten, mt) => `<label class="xs-sign-card${chon === v ? ' active' : ''}" data-kq-the="${v}"><input type="radio" name="pcKq" value="${v}"${chon === v ? ' checked' : ''}><div class="xs-sign-card-content"><div class="xs-sign-card-icon ${lop}"><i class="fa-solid ${ic}"></i></div><div class="xs-sign-card-text"><div class="xs-sign-card-title">${ten}</div><div class="xs-sign-card-desc">${mt}</div></div></div><div class="xs-sign-card-check"><i class="fa-solid fa-circle-check"></i></div></label>`;
        o.innerHTML = `<div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="pcKqTieu"><div class="modal-header"><h3 id="pcKqTieu"><i class="fa-solid fa-check-double"></i> Kết quả rà soát</h3><button type="button" class="close-modal" data-dong aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button></div>
            <div class="modal-body"><p class="pc-kq-tt">Báo cáo năm ${r.year} - <b>${esc(diaPhuong(r))}</b> • ${esc(B.PERIODS[r.period].label)} • Lần gửi ${lanGui(r)}</p>
            <label class="form-label">Kết quả rà soát <span class="required-mark">*</span></label>
            <div class="xs-sign-cards-grid" role="radiogroup" aria-label="Kết quả rà soát">${the('dat', 'fa-thumbs-up', 'dat', 'Đạt', 'Báo cáo đạt yêu cầu, không gửi văn bản cho đơn vị')}${the('yc', 'fa-file-circle-question', 'yc', 'Yêu cầu hiệu chỉnh', tl ? 'Sửa và trình lại văn bản bị trả lại' : 'Lập văn bản yêu cầu đơn vị hiệu chỉnh, gửi lại')}</div>
            <div class="error-message" id="pcKqErr">Đây là trường bắt buộc</div>
            <div id="pcKqDat" style="display:none;margin-top:14px;">
                ${tl ? '<div class="alert alert-warning" style="margin-bottom:10px;">Văn bản yêu cầu hiệu chỉnh bị trả lại sẽ bị hủy.</div>' : ''}
                <div class="form-group" style="margin:0;"><label class="form-label" for="pcDatYk">Ý kiến</label><textarea id="pcDatYk" class="form-control" rows="3" maxlength="2000" data-kieu="Text(2000)" placeholder="Nhập ý kiến khi kết luận (không bắt buộc)..."></textarea></div>
                <div class="pc-kq-nhac">Xác nhận ${esc(tenBc(r))} đạt yêu cầu? Báo cáo sẽ chuyển trạng thái xử lý Đạt và không gửi văn bản cho đơn vị.</div></div>
            <div id="pcKqYc" class="pc-kq-nhac" style="display:none;">Khi Click Tiếp tục, Hệ thống mở popup Trình ký yêu cầu hiệu chỉnh báo cáo để tải văn bản lên và trình Lãnh đạo ký hoặc ban hành bằng Ký ngoài.${tl ? ' Popup điền sẵn theo lần trình trước.' : ''}</div></div>
            <div class="modal-footer"><button type="button" class="btn btn-secondary" data-dong>Hủy bỏ</button><button type="button" class="btn btn-success" id="pcKqOk"><i class="fa-solid fa-check"></i> Đồng ý</button></div></div>`;
        document.body.appendChild(o); UI.mo(o);
        const dong = () => { UI.dong(o); o.remove(); }; o._esc = dong; o.querySelectorAll('[data-dong]').forEach(b => b.onclick = dong);
        const ok = $('pcKqOk');
        const doi = () => {
            o.querySelectorAll('[data-kq-the]').forEach(l => l.classList.toggle('active', l.dataset.kqThe === chon));
            $('pcKqDat').style.display = chon === 'dat' ? '' : 'none'; $('pcKqYc').style.display = chon === 'yc' ? '' : 'none';
            if (chon) $('pcKqErr').classList.remove('hien');
            ok.className = 'btn ' + (chon === 'yc' ? 'btn-primary' : 'btn-success');
            ok.innerHTML = chon === 'yc' ? 'Tiếp tục <i class="fa-solid fa-arrow-right"></i>' : '<i class="fa-solid fa-check"></i> Đồng ý';
        };
        o.querySelectorAll('input[name="pcKq"]').forEach(i => i.onchange = () => { chon = i.value; doi(); });
        doi();
        ok.onclick = () => {
            if (!chon) { $('pcKqErr').classList.add('hien'); return; }
            if (!duocKetLuan(r, u)) { dong(); UI.toast('Báo cáo không còn ở trạng thái cho phép kết luận rà soát. Danh sách đã được tải lại.', 'error'); veLaiDs(tuChiTiet); return; }
            if (chon === 'yc') { dong(); moYeuCau(id, tuChiTiet); return; }
            ghiDat(r, u, $('pcDatYk').value.trim());
            B.save(); dong();
            UI.toast('Đã xác nhận ' + tenBc(r) + ' đạt yêu cầu.', 'success');   // [MSG-SUC-BTNN-LXL-009]
            sauKetLuan(id, tuChiTiet);
        };
    }
    // 16/12/2026 (nhanhl2, SRS MH08 chức năng 14): Đánh dấu đã rà soát Đạt nhiều báo cáo đã chọn trên Thanh chọn báo cáo
    function datNhieu(ids) {
        const u = toi(), rs = ids.map(id => B.getR(id)).filter(Boolean);
        if (!rs.length) return;
        const bo = st.chon.size - rs.length;
        const o = document.createElement('div'); o.className = 'modal-overlay pc-kq'; o.id = 'pcDatNhieuPop';
        o.innerHTML = `<div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="pcDnTieu"><div class="modal-header"><h3 id="pcDnTieu"><i class="fa-solid fa-thumbs-up"></i> Xác nhận</h3><button type="button" class="close-modal" data-dong aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button></div>
            <div class="modal-body"><p style="margin:0;">Xác nhận ${rs.length} báo cáo đã chọn đạt yêu cầu? Các báo cáo sẽ chuyển trạng thái xử lý Đạt và không gửi văn bản cho đơn vị.</p>
            <ul class="pc-dat-ds">${rs.map((r, i) => `<li>${i + 1}. Báo cáo năm ${r.year} - <b>${esc(diaPhuong(r))}</b> <small>• ${esc(B.PERIODS[r.period].label)} • Lần gửi ${lanGui(r)}</small>${trangThai(r) === 'tl' ? '<div class="pc-dat-tl"><i class="fa-solid fa-rotate-left"></i> Bị trả lại: văn bản yêu cầu hiệu chỉnh bị trả lại sẽ bị hủy</div>' : ''}</li>`).join('')}</ul>
            ${bo > 0 ? `<div class="alert alert-warning" style="margin-bottom:10px;">${bo} báo cáo đã chọn không được kết luận Đạt cùng lúc (không phải báo cáo Đã phân công hoặc Bị trả lại mà bạn chủ trì) nên không có trong danh sách trên.</div>` : ''}
            <div class="form-group" style="margin:0;"><label class="form-label" for="pcDnYk">Ý kiến</label><textarea id="pcDnYk" class="form-control" rows="3" maxlength="2000" data-kieu="Text(2000)" placeholder="Nhập ý kiến khi kết luận (không bắt buộc)..."></textarea></div></div>
            <div class="modal-footer"><button type="button" class="btn btn-secondary" data-dong>Hủy bỏ</button><button type="button" class="btn btn-success" id="pcDnOk"><i class="fa-solid fa-check"></i> Đồng ý</button></div></div>`;
        document.body.appendChild(o); UI.mo(o);
        const dong = () => { UI.dong(o); o.remove(); }; o._esc = dong; o.querySelectorAll('[data-dong]').forEach(b => b.onclick = dong);
        $('pcDnOk').onclick = () => {
            // Kiểm tra lại tại máy chủ: 01 báo cáo không còn kết luận được thì không kết luận báo cáo nào
            if (rs.some(r => !duocDatNhieu(r, u))) { dong(); UI.toast('Báo cáo không còn ở trạng thái cho phép kết luận rà soát. Danh sách đã được tải lại.', 'error'); st.chon.clear(); ve(); return; }   // [MSG-ERR-BTNN-LXL-030]
            const yk = $('pcDnYk').value.trim();
            rs.forEach(r => ghiDat(r, u, yk));
            B.save(); dong(); st.chon.clear();
            UI.toast('Đã xác nhận ' + rs.length + ' báo cáo đạt yêu cầu.', 'success');   // [MSG-SUC-BTNN-LXL-012]
            ve();
        };
    }
    // Lãnh đạo được chọn ở các cấp trình ký: tài khoản có quyền Ký duyệt, Từ chối của chức năng (mockup: Lãnh đạo có quyền Phân công)
    const dsLd = () => NG.filter(n => n.ld && n.pc);
    function moYeuCau(id, tuChiTiet) {
        const r = B.getR(id), u = toi();
        if (!r || !duocKetLuan(r, u)) { UI.toast('Báo cáo không còn ở trạng thái cho phép kết luận rà soát. Danh sách đã được tải lại.', 'error'); veLaiDs(tuChiTiet); return; }   // [MSG-ERR-BTNN-LXL-030]
        const c = cuoi(r), cu = trangThai(r) === 'tl' ? c.vb : null;
        const s = { ht: cu ? cu.ht : 'so', bh: Object.assign({ so: '', dia: '', diaSua: false, ngay: '', dd: true, dv: '', vt: {}, khoa: null }, cu && cu.bh ? JSON.parse(JSON.stringify(cu.bh)) : {}), nd: cu ? cu.nd : '', tep: cu ? Object.assign({}, cu.tep) : null, so: '', ngay: B.nowText().slice(0, 10), buoc: 1,
            cap: cu ? cu.cap.map(x => ({ ld: x.ld, kyNhay: x.kyNhay, kySo: x.kySo })) : [{ ld: '', kyNhay: false }], tlkt: cu && cu.tlkt ? cu.tlkt : [],
            nt: cu ? cu.nt : 'Kính trình Lãnh đạo ký duyệt văn bản yêu cầu ' + diaPhuong(r) + ' hiệu chỉnh báo cáo công tác bồi thường nhà nước năm ' + r.year + ' - ' + B.PERIODS[r.period].label + '.' };
        const o = document.createElement('div'); o.className = 'modal-overlay yc-pop'; o.id = 'pcYcPop';
        document.body.appendChild(o); UI.mo(o);
        const dong = () => { UI.dong(o); o.remove(); }; o._esc = dong;
        // [ycvt] Đơn vị ban hành: đơn vị của Lãnh đạo cấp cuối và các đơn vị cấp trên có con dấu Hoạt động, gần nhất trước
        const MA_DV = { BTP: 'BTP-01', CUC: 'CĐK-01', PHONG: 'PLN-02' };
        const dvBh = () => { const n = ng(s.cap[s.cap.length - 1].ld), ds = []; for (let d = n && n.dv; d; d = DV[d].cha) { const m = MA_DV[d] || d; if (B.vtSealsOf(m).length) ds.push(m); } return ds; };
        const bhDong = () => { const k = s.cap[s.cap.length - 1].ld, ds = dvBh(), b = s.bh; b.kKhoa = !!k && !ds.length; if (k !== b.khoa) { b.khoa = k; if (ds.indexOf(b.dv) < 0) b.dv = ds[0] || ''; } b.on = b.dd && !b.kKhoa; if (!b.diaSua) b.dia = b.on && b.dv ? 'Hà Nội' : ''; };
        const bhNgayChu = () => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s.bh.ngay), d = s.bh.dia.trim(); return (d ? d + ', ' : '') + (m ? `ngày ${m[1]} tháng ${+m[2] <= 2 ? m[2] : +m[2]} năm ${m[3]}` : 'ngày … tháng … năm …'); };
        const VT_MD = { so: { x: 80, y: 112 }, ngay: { x: 430, y: 112 }, dau: { x: 400, y: 780 } };
        const nutDat = (k, tip) => s.bh.vt[k] ? `<span class="n">Đã đặt vị trí</span><button type="button" class="btn btn-secondary btn-sm" data-vt-lai="${k}" title="Đưa ô về vị trí mặc định" style="font-size:12px;"><i class="fa-solid fa-rotate-left"></i> Đặt lại</button>` : `<button type="button" class="btn btn-secondary btn-sm" data-vt-dat="${k}" title="${tip}" style="font-size:12px;"><i class="fa-solid fa-location-crosshairs"></i> Đặt vị trí</button><span class="n">Chưa đặt: dùng vị trí mặc định</span>`;
        const bhHtml = () => { bhDong(); const b = s.bh, ds = dvBh(), ld = s.cap[s.cap.length - 1].ld;
            return `<div class="bctt-bh"><div class="bctt-bh-td"><i class="fa-solid fa-hashtag" style="color:#0f766e;"></i> SỐ, KÝ HIỆU VÀ NGÀY VĂN BẢN</div>
                <div class="bctt-bh-f"><label class="form-label" for="ycBhSo">Số, ký hiệu văn bản</label><input id="ycBhSo" class="form-control" maxlength="50" data-kieu="String(50)" placeholder="Nhập số, ký hiệu văn bản" autocomplete="off" value="${esc(b.so)}"><div class="bctt-bh-dat" style="margin-top:6px;">${nutDat('so', 'Đặt ô Số trên văn bản')}</div></div>
                <div class="bctt-bh-f"><label class="form-label" for="ycBhDia">Địa danh</label><input id="ycBhDia" class="form-control" maxlength="100" data-kieu="String(100)" placeholder="Nhập địa danh" autocomplete="off" value="${esc(b.dia)}"></div>
                <div class="bctt-bh-f"><label class="form-label" for="ycBhNgay">Ngày văn bản</label><input id="ycBhNgay" class="form-control" data-kieu="Date" data-ngay placeholder="dd/mm/yyyy" autocomplete="off" value="${esc(b.ngay)}"><div class="error-message" id="ycBhNgayErr"></div><div class="bctt-bh-dat" style="margin-top:6px;">${nutDat('ngay', 'Đặt ô Ngày trên văn bản')}</div></div></div>
                <div class="bctt-bh"><div class="bctt-bh-td"><i class="fa-solid fa-stamp"></i> ĐÓNG DẤU CƠ QUAN, ĐƠN VỊ BAN HÀNH</div>
                <label class="bctt-dd${b.kKhoa ? ' locked' : ''}"><input type="checkbox" id="ycBhDd"${b.on ? ' checked' : ''}${b.kKhoa ? ' disabled' : ''}><span><b>Đóng dấu cơ quan</b><span class="s">Sau khi Lãnh đạo cấp cuối Ký duyệt, văn bản chuyển Văn thư đóng dấu và ban hành.</span>${b.kKhoa ? '<span class="lk">Đơn vị của Lãnh đạo cấp cuối và các đơn vị cấp trên chưa có con dấu Hoạt động.</span>' : ''}</span></label>
                ${b.on ? `<div class="bctt-bh-f"><label class="form-label" for="ycBhDv">Đơn vị ban hành <span class="required-mark">*</span></label><select id="ycBhDv" class="form-control" data-kieu="Enum(String(255))"${ld ? '' : ' disabled'}><option value="">${ld ? '-- Chọn đơn vị ban hành --' : 'Chọn Lãnh đạo cấp cuối trước'}</option>${ds.map(m => `<option value="${m}"${m === b.dv ? ' selected' : ''}>${esc(B.vtTenDv(m))}</option>`).join('')}</select><div class="error-message" id="ycBhDvErr"></div></div>
                <div class="bctt-bh-f"><span class="form-label">Vị trí đóng dấu</span><div class="bctt-bh-dat">${nutDat('dau', 'Đặt ô Dấu trên văn bản')}</div></div>` : ''}</div>`; };
        // Ô Số, ô Ngày, ô Dấu đã đặt trên văn bản: kéo để đổi vị trí, × để bỏ
        const veOVt = () => { const tr = o.querySelector('.yc-a4'); if (!tr) return; tr.querySelectorAll('.yc-ovt').forEach(x => x.remove());
            ['so', 'ngay', 'dau'].forEach(k => { const p = s.bh.vt[k]; if (!p || (k === 'dau' && !s.bh.on)) return;
                const e = document.createElement('div'); e.className = 'yc-ovt ' + k; e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; e.title = 'Kéo để đổi vị trí';
                const chu = document.createElement('span'); chu.textContent = k === 'so' ? 'Số: ' + (s.bh.so.trim() || '…') : k === 'ngay' ? bhNgayChu() : 'Dấu cơ quan'; e.appendChild(chu);
                const x = document.createElement('button'); x.type = 'button'; x.title = 'Xóa vị trí đã đặt'; x.textContent = '×'; x.onclick = () => { docCapBh(); delete s.bh.vt[k]; ve2(); }; e.appendChild(x); tr.appendChild(e);
                e.onpointerdown = ev => { if (ev.target === x) return; ev.preventDefault(); e.setPointerCapture(ev.pointerId); const sx = ev.clientX, sy = ev.clientY, ox = p.x, oy = p.y;
                    e.onpointermove = m => { p.x = Math.max(4, Math.min(ox + m.clientX - sx, tr.clientWidth - e.offsetWidth - 4)); p.y = Math.max(4, Math.min(oy + m.clientY - sy, tr.clientHeight - e.offsetHeight - 4)); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; };
                    e.onpointerup = () => { e.onpointermove = null; }; }; }); };
        let docCapBh = () => {};
        const ve2 = () => {
            const b1 = s.buoc === 1, ngoai = s.ht === 'ngoai';
            if ($('ycTlkt') && window.tlktGet) s.tlkt = window.tlktGet('ycTk');   // giữ Tài liệu kèm theo khi vẽ lại
            o.classList.toggle('yc-rong', !b1);
            const per = B.PERIODS[r.period].label;
            const the = (v, on, ic, lop, ten, mt) => `<label class="xs-sign-card${on ? ' active' : ''}"><input type="radio" name="ycHt" value="${v}"${on ? ' checked' : ''}><div class="xs-sign-card-content"><div class="xs-sign-card-icon${lop}"><i class="fa-solid ${ic}"></i></div><div class="xs-sign-card-text"><div class="xs-sign-card-title">${ten}</div><div class="xs-sign-card-desc">${mt}</div></div></div><div class="xs-sign-card-check"><i class="fa-solid fa-circle-check"></i></div></label>`;
            const tralai = cu ? `<div class="yc-tralai"><div class="t"><i class="fa-solid fa-rotate-left"></i> LÝ DO BỊ TRẢ LẠI</div><div class="g"><span>Lý do trả lại:</span><b class="do">${esc(cu.traLai.lyDo)}</b><span>Người trả lại:</span><b>${esc(cu.traLai.ai)}</b><span>Thời điểm trả lại:</span><span>${esc(cu.traLai.at)}</span></div></div>` : '';
            const tep = s.tep ? `<div class="xs-fcard"><i class="fa-solid fa-file-pdf xs-fcard-ico pdf"></i><div class="xs-fcard-info"><div class="xs-fcard-name">${esc(s.tep.ten)}</div><div class="xs-fcard-meta">${esc(s.tep.kt)}${s.tep.goc ? ' • chuyển đổi từ ' + esc(s.tep.goc) : ''} • ${ngoai ? 'Văn bản đã ký và đóng dấu' : 'Văn bản trình Lãnh đạo ký số trên hệ thống'}</div></div><div class="xs-fcard-btns"><button type="button" class="btn btn-secondary btn-sm" id="ycXemTep"><i class="fa-solid fa-eye"></i> Xem file</button><button type="button" class="btn btn-outline-danger btn-sm" id="ycXoaTep"><i class="fa-solid fa-trash"></i> Xóa</button></div></div>`
                : `<div class="xs-drop" id="ycVung" tabindex="0" role="button"><i class="fa-solid fa-cloud-arrow-up xs-drop-ico"></i><div class="xs-drop-main">Kéo thả tệp vào đây hoặc <a>Chọn tệp từ máy</a></div><div class="xs-drop-sub">${ngoai ? 'Chỉ chấp nhận tệp .pdf đã ký và đóng dấu (tối đa 50MB)' : 'Chấp nhận tệp .pdf, .doc, .docx (tối đa 50MB); tệp Word được chuyển sang PDF'}</div></div>`;
            const xem = s.tep && s.tep.url && /pdf$/i.test(s.tep.ten) ? `<span class="xs-a4-file"><i class="fa-solid fa-file-pdf"></i> ${esc(s.tep.ten)}</span><iframe class="yc-a4-if" src="${s.tep.url}" title="Văn bản trình ký"></iframe>`
                : `<span class="xs-a4-file"><i class="fa-solid fa-file-pdf"></i> ${esc(s.tep ? s.tep.ten : '')}</span><div class="yc-a4-trong"><i class="fa-solid fa-file-lines"></i><b>${esc(s.tep ? s.tep.ten : '')}</b><small>Văn bản trình ký do cán bộ chủ trì tải lên${s.tep && s.tep.goc ? ', đã chuyển từ ' + esc(s.tep.goc) + ' sang PDF' : ''}</small></div>`;
            const n = s.cap.length;
            const capHtml = s.cap.map((x, i) => { const cuoiC = i === n - 1; return `<div class="yc-lv${cuoiC ? ' cuoi' : ''}"><div class="dau"><span>Cấp ${i + 1}${cuoiC ? ' - Cấp cuối' : ''}</span><span class="nut"><button type="button" title="Lên" data-len-cap="${i}"${i === 0 ? ' disabled' : ''}><i class="fa-solid fa-arrow-up"></i></button><button type="button" title="Xuống" data-xuong-cap="${i}"${cuoiC ? ' disabled' : ''}><i class="fa-solid fa-arrow-down"></i></button>${n > 1 ? `<button type="button" class="xoa" title="Xóa cấp" data-xoa-cap="${i}"><i class="fa-solid fa-trash"></i></button>` : ''}</span></div>
                <label class="form-label">Lãnh đạo <span class="required-mark">*</span></label><select class="form-select" data-cap-ld="${i}" data-kieu="Enum(String(255))"><option value="">-- Chọn Lãnh đạo --</option>${dsLd().map(nn => `<option value="${nn.id}"${x.ld === nn.id ? ' selected' : ''}>${esc(nn.ten + ' - ' + nn.cv + ' - ' + DV[nn.dv].ten)}</option>`).join('')}</select><div class="error-message" data-cap-err="${i}"></div>
                <div class="tc"><label${cuoiC ? ' title="Cấp cuối không ký nháy" class="khoa"' : ''}><input type="checkbox" data-cap-kn="${i}"${x.kyNhay && !cuoiC ? ' checked' : ''}${cuoiC ? ' disabled' : ''}> Ký nháy</label><label class="yc-sw" title="${cuoiC ? 'Cấp cuối bắt buộc Ký số' : 'Lãnh đạo cấp này ký số văn bản khi Ký duyệt'}"><input type="checkbox" data-cap-ks="${i}"${cuoiC || x.kySo ? ' checked' : ''}${cuoiC ? ' disabled' : ''}><span class="nen"></span> Ký số${cuoiC ? ' <i class="fa-solid fa-lock"></i>' : ''}</label></div></div>`; }).join('');
            o.innerHTML = `<div class="xs-modal-box${b1 ? '' : ' xs-wide'}" role="dialog" aria-modal="true" aria-labelledby="ycTieu">
                <div class="xs-head"><div><div class="xs-head-title"><i class="fa-solid fa-file-circle-question"></i> <span id="ycTieu">TRÌNH KÝ YÊU CẦU HIỆU CHỈNH BÁO CÁO</span></div><div class="xs-head-sub">Báo cáo năm ${r.year} - <strong>${esc(diaPhuong(r))}</strong> • ${esc(per)} • Lần gửi ${lanGui(r)} • Ngày gửi BTP ${esc(ngayGui(r) || '--')}</div></div><button type="button" class="yc-x" data-dong aria-label="Đóng" title="Đóng">&times;</button></div>
                ${ngoai ? '' : `<div class="xs-stepper"><div class="xs-step ${b1 ? 'on' : 'xong'}"><span class="require-step-badge">${b1 ? '1' : '<i class="fa-solid fa-check"></i>'}</span><span>Nhập thông tin</span></div><div class="xs-stepper-divider"></div><div class="xs-step${b1 ? '' : ' on'}"><span class="require-step-badge">2</span><span>Thiết lập các cấp trình ký</span></div></div>`}
                ${b1 ? `<div class="xs-body">${tralai}
                    <div class="xs-sec"><div class="xs-sec-title"><i class="fa-solid fa-signature"></i> Hình thức ký<span class="xs-req">*</span></div><div class="xs-sign-cards-grid">
                        ${the('so', !ngoai, 'fa-file-signature', '', 'Ký số trên hệ thống', 'Trình Lãnh đạo ký duyệt trên phần mềm')}${the('ngoai', ngoai, 'fa-stamp', ' offline', 'Ký ngoài (Ban hành trực tiếp)', 'Tải lên văn bản PDF đã ký và đóng dấu')}</div></div>
                    <div class="form-group"><label class="form-label" for="ycNd">Nội dung yêu cầu hiệu chỉnh <span class="required-mark">*</span></label><textarea id="ycNd" class="form-control" rows="3" maxlength="2000" data-kieu="Text(2000)" placeholder="Nhập tóm tắt nội dung đơn vị cần hiệu chỉnh...">${esc(s.nd)}</textarea><div class="yc-dem"><span id="ycDem">${s.nd.length}</span>/2000</div><div class="error-message" id="ycNdErr"></div></div>
                    <div class="xs-sec" id="ycTepBox"><div class="xs-sec-title"><i class="fa-solid fa-file-signature"></i> ${ngoai ? 'Tệp văn bản đã ký &amp; đóng dấu' : 'Tệp văn bản trình ký'}<span class="xs-req">*</span></div>${tep}
                        <input type="file" id="ycFile" accept="${ngoai ? '.pdf' : '.pdf,.doc,.docx'}" style="display:none;"><div class="error-message" id="ycTepErr"></div>
                        ${ngoai ? `<div class="yc-2cot"><div class="form-group"><label class="form-label" for="ycSo">Số, ký hiệu văn bản <span class="required-mark">*</span></label><input id="ycSo" class="form-control" data-kieu="String(100)" placeholder="Ví dụ: 125/ĐKGDBĐ-BTNN" value="${esc(s.so)}"><div class="error-message" id="ycSoErr"></div></div>
                            <div class="form-group"><label class="form-label" for="ycNgay">Ngày văn bản <span class="required-mark">*</span></label><input id="ycNgay" class="form-control" data-kieu="Date" data-ngay placeholder="dd/mm/yyyy" value="${esc(s.ngay)}"><div class="error-message" id="ycNgayErr"></div></div></div>
                            <div class="xs-status-note">Khi bấm Ban hành văn bản, văn bản được ban hành trực tiếp (không qua bước duyệt của Lãnh đạo trên hệ thống) và báo cáo của ${esc(diaPhuong(r))} chuyển Yêu cầu hiệu chỉnh.</div>` : ''}</div>
                    <div id="ycTlkt"></div></div>` : `<div class="xs-step2" style="display:flex;"><div class="xs-canvas"><div class="a4-document-page yc-a4">${xem}</div></div>
                    <div class="xs-side"><div><div class="yc-tk-td"><i class="fa-solid fa-layer-group"></i> THIẾT LẬP CÁC CẤP TRÌNH KÝ</div><div class="yc-tk-ghi">Cấp 1 là cấp sát cán bộ trình; cấp cuối là cấp ký văn bản (bắt buộc Ký số).</div></div>
                        ${capHtml}
                        <button type="button" class="btn btn-secondary btn-sm" id="ycThemCap" style="align-self:flex-start;"><i class="fa-solid fa-plus"></i> Thêm cấp</button>
                        ${bhHtml()}
                        <div class="form-group" style="margin:0;"><label class="form-label" for="ycNt">Nội dung trình <span class="required-mark">*</span></label><textarea id="ycNt" class="form-control" rows="4" maxlength="2000" data-kieu="Text(2000)" placeholder="Nhập nội dung trình Lãnh đạo...">${esc(s.nt)}</textarea><div class="error-message" id="ycNtErr"></div></div></div></div>`}
                <div class="xs-foot">${b1 ? `<button type="button" class="btn btn-secondary" data-dong>Hủy bỏ</button>${ngoai ? '<button type="button" class="btn btn-success" id="ycBanHanh"><i class="fa-solid fa-stamp"></i> Ban hành văn bản</button>' : '<button type="button" class="btn btn-primary" id="ycTiep">Tiếp tục <i class="fa-solid fa-arrow-right"></i></button>'}`
                    : '<button type="button" class="btn btn-secondary" data-dong>Hủy bỏ</button><button type="button" class="btn btn-secondary" id="ycQuayLai"><i class="fa-solid fa-arrow-left"></i> Quay lại</button><button type="button" class="btn btn-success" id="ycTrinh"><i class="fa-solid fa-paper-plane"></i> Trình Lãnh đạo</button>'}</div></div>`;
            if (b1 && window.tlktMount) { window.tlktMount('ycTk', 'ycTlkt', { rows: s.tlkt && s.tlkt.length ? s.tlkt : [{ name: '', file: null }], secClass: 'xs-sec', titleClass: 'xs-sec-title' }); if (window.tlktMode) window.tlktMode('ycTk', ngoai ? 'offline' : 'online'); }
            o.querySelectorAll('[data-dong]').forEach(b => b.onclick = dong);
            const loi = (id2, msg) => { const e = $(id2 + 'Err'), el = $(id2); if (e) { e.textContent = msg || ''; e.style.display = msg ? 'block' : ''; } if (el) el.classList.toggle('is-invalid', !!msg); };
            if (b1) {
                o.querySelectorAll('[name=ycHt]').forEach(x => x.onchange = () => { s.nd = $('ycNd').value; if (x.value === 'ngoai' && s.tep && !/\.pdf$/i.test(s.tep.goc || s.tep.ten)) s.tep = null; s.ht = x.value; ve2(); });
                $('ycNd').oninput = () => { s.nd = $('ycNd').value; $('ycDem').textContent = s.nd.length; };
                const f = $('ycFile'), vung = $('ycVung');
                const nhan = file => {
                    if (!file) return; const ok = s.ht === 'ngoai' ? /\.pdf$/i.test(file.name) : /\.(pdf|docx?|DOCX?)$/i.test(file.name);
                    if (!ok) { loi('ycTep', 'Định dạng tệp không hợp lệ.'); return; }   // [MSG-ERR-FILE-001]
                    if (file.size > 50 * 1024 * 1024) { loi('ycTep', 'Dung lượng tệp vượt quá 50MB.'); return; }   // [MSG-ERR-FILE-006]
                    const laWord = /\.docx?$/i.test(file.name);
                    s.nd = $('ycNd').value;
                    s.tep = { ten: laWord ? file.name.replace(/\.docx?$/i, '.pdf') : file.name, goc: laWord ? file.name : '', kt: (file.size / 1024 / 1024).toFixed(2) + ' MB', url: laWord ? '' : URL.createObjectURL(file) };
                    if (s.ht === 'ngoai') { s.so = ($('ycSo') || {}).value || s.so; s.ngay = ($('ycNgay') || {}).value || s.ngay; }
                    ve2();
                };
                if (vung) { vung.onclick = () => f.click(); vung.onkeydown = e => { if (e.key === 'Enter') f.click(); };
                    vung.ondragover = e => { e.preventDefault(); }; vung.ondrop = e => { e.preventDefault(); nhan(e.dataTransfer.files[0]); }; }
                f.onchange = () => nhan(f.files[0]);
                if ($('ycXoaTep')) $('ycXoaTep').onclick = () => { s.nd = $('ycNd').value; s.tep = null; ve2(); };
                if ($('ycXemTep')) $('ycXemTep').onclick = () => { if (s.tep.url) window.open(s.tep.url, '_blank'); else UI.toast('Mockup: tệp Word đã được chuyển sang PDF; bản xem thử chỉ có khi tải tệp PDF.', 'info'); };
                if (UI.lich && $('ycNgay')) UI.lich($('ycNgay'));
                const kiem1 = () => {
                    let ok = true; s.nd = $('ycNd').value.trim();
                    if (!s.nd) { loi('ycNd', 'Đây là trường bắt buộc'); ok = false; } else loi('ycNd', '');
                    if (!s.tep) { loi('ycTep', 'Đây là trường bắt buộc'); if (vung) vung.classList.add('is-error'); ok = false; }
                    if (window.tlktValidate && !window.tlktValidate('ycTk')) ok = false; else if (window.tlktGet) s.tlkt = window.tlktGet('ycTk');
                    if (s.ht === 'ngoai') {
                        s.so = $('ycSo').value.trim(); s.ngay = $('ycNgay').value.trim();
                        if (!s.so) { loi('ycSo', 'Đây là trường bắt buộc'); ok = false; } else loi('ycSo', '');
                        const d = UI.ngayHopLe ? UI.ngayHopLe(s.ngay) : true;
                        if (!s.ngay) { loi('ycNgay', 'Đây là trường bắt buộc'); ok = false; } else if (!d) { loi('ycNgay', 'Ngày không hợp lệ (dd/mm/yyyy)'); ok = false; }
                        else if (tg(s.ngay) > Date.now()) { loi('ycNgay', 'Ngày văn bản không được sau ngày hiện tại.'); ok = false; } else loi('ycNgay', '');
                    }
                    if (!ok) { const e = o.querySelector('.is-invalid,.xs-drop.is-error'); if (e) e.focus(); }
                    return ok;
                };
                if ($('ycTiep')) $('ycTiep').onclick = () => { if (kiem1()) { s.buoc = 2; ve2(); } };
                if ($('ycBanHanh')) $('ycBanHanh').onclick = () => {
                    if (!kiem1()) return;
                    if (!duocKetLuan(r, u)) { dong(); UI.toast('Báo cáo không còn ở trạng thái cho phép kết luận rà soát. Danh sách đã được tải lại.', 'error'); veLaiDs(tuChiTiet); return; }
                    if (dangTrinhLai(r)) { UI.toast('Đơn vị đang trình phê duyệt lại báo cáo. Chưa thể ban hành văn bản yêu cầu hiệu chỉnh.', 'error'); return; }   // [MSG-ERR-BTNN-LXL-031]
                    UI.xacNhan({ tieuDe: 'Xác nhận ban hành văn bản', noiDung: 'Văn bản yêu cầu hiệu chỉnh sẽ được ban hành trực tiếp, bỏ qua bước ký duyệt trên hệ thống, và báo cáo của ' + diaPhuong(r) + ' chuyển Yêu cầu hiệu chỉnh.', nutDongY: 'Ban hành' }).then(ok => {
                        if (!ok) return;
                        const c2 = cuoi(r); c2.vb = { ht: 'ngoai', nd: s.nd, tep: s.tep, so: s.so, ngay: s.ngay, tlkt: s.tlkt || [], cap: [], cur: 0, tt: 'cho', lan: lanGui(r), at: B.nowText(), nguoiTrinh: u.id };
                        banHanhVb(r, 'Ký ngoài (' + u.ten + ')', u.ten);
                        dong(); UI.toast('Đã ban hành văn bản yêu cầu hiệu chỉnh. Báo cáo năm ' + r.year + ' - ' + diaPhuong(r) + ' chuyển Yêu cầu hiệu chỉnh.', 'success');   // [MSG-SUC-BTNN-LXL-011]
                        sauKetLuan(id, tuChiTiet);
                    });
                };
            } else {
                const docCap = () => { o.querySelectorAll('[data-cap-ld]').forEach(x => { s.cap[+x.dataset.capLd].ld = x.value; }); o.querySelectorAll('[data-cap-kn]').forEach(x => { if (!x.disabled) s.cap[+x.dataset.capKn].kyNhay = x.checked; }); o.querySelectorAll('[data-cap-ks]').forEach(x => { if (!x.disabled) s.cap[+x.dataset.capKs].kySo = x.checked; }); s.nt = $('ycNt').value; s.bh.so = $('ycBhSo').value; s.bh.dia = $('ycBhDia').value; s.bh.ngay = $('ycBhNgay').value.trim(); };
                docCapBh = docCap; veOVt();
                const veGiu = () => { docCap(); const td = o.querySelector('.xs-side').scrollTop; ve2(); o.querySelector('.xs-side').scrollTop = td; };
                o.querySelectorAll('[data-cap-ld]').forEach(x => x.addEventListener('change', () => { if (+x.dataset.capLd === s.cap.length - 1) veGiu(); }));
                $('ycBhSo').oninput = () => { s.bh.so = $('ycBhSo').value; veOVt(); };
                $('ycBhDia').oninput = () => { s.bh.dia = $('ycBhDia').value; s.bh.diaSua = true; veOVt(); };
                if (UI.lich) UI.lich($('ycBhNgay')); $('ycBhNgay').addEventListener('change', () => { s.bh.ngay = $('ycBhNgay').value.trim(); loi('ycBhNgay', ''); veOVt(); });
                $('ycBhDd').onchange = () => { s.bh.dd = $('ycBhDd').checked; if (!s.bh.dd) delete s.bh.vt.dau; veGiu(); };
                if ($('ycBhDv')) $('ycBhDv').onchange = () => { s.bh.dv = $('ycBhDv').value; veGiu(); };
                o.querySelectorAll('[data-vt-dat],[data-vt-lai]').forEach(x => x.onclick = () => { const k = x.dataset.vtDat || x.dataset.vtLai; s.bh.vt[k] = Object.assign({}, VT_MD[k]); veGiu(); const e = o.querySelector('.yc-ovt.' + k); if (e) e.scrollIntoView({ block: 'center' }); });
                const doiCho = (i, j) => { docCap(); const a2 = s.cap[i]; s.cap[i] = s.cap[j]; s.cap[j] = a2; ve2(); };
                o.querySelectorAll('[data-len-cap]').forEach(b2 => b2.onclick = () => { const i = +b2.dataset.lenCap; if (i > 0) doiCho(i, i - 1); });
                o.querySelectorAll('[data-xuong-cap]').forEach(b2 => b2.onclick = () => { const i = +b2.dataset.xuongCap; if (i < s.cap.length - 1) doiCho(i, i + 1); });
                $('ycThemCap').onclick = () => { docCap(); const cu2 = s.cap[s.cap.length - 1]; cu2.kyNhay = true; cu2.kySo = false; s.cap.push({ ld: '', kyNhay: false }); ve2(); };   // cấp thôi là cấp cuối: tự tích Ký nháy, tắt Ký số (SRS Trình ký, chức năng Thêm cấp)
                o.querySelectorAll('[data-xoa-cap]').forEach(b => b.onclick = () => { docCap(); s.cap.splice(+b.dataset.xoaCap, 1); ve2(); });
                $('ycQuayLai').onclick = () => { docCap(); s.buoc = 1; ve2(); };
                $('ycTrinh').onclick = () => {
                    docCap(); let ok = true;
                    s.cap.forEach((x, i) => { const e = o.querySelector(`[data-cap-err="${i}"]`); e.textContent = x.ld ? '' : 'Đây là trường bắt buộc'; e.style.display = x.ld ? '' : 'block'; if (!x.ld) ok = false; });
                    if (!s.nt.trim()) { loi('ycNt', 'Đây là trường bắt buộc'); ok = false; } else loi('ycNt', '');
                    if (s.bh.ngay && UI.ngayHopLe && !UI.ngayHopLe(s.bh.ngay)) { loi('ycBhNgay', 'Ngày không hợp lệ (dd/mm/yyyy)'); ok = false; } else loi('ycBhNgay', '');
                    if (s.bh.on) { if (!s.bh.dv) { loi('ycBhDv', 'Đây là trường bắt buộc'); ok = false; } else loi('ycBhDv', ''); }
                    if (!ok) return;
                    if (!duocKetLuan(r, u)) { dong(); UI.toast('Báo cáo không còn ở trạng thái cho phép kết luận rà soát. Danh sách đã được tải lại.', 'error'); veLaiDs(tuChiTiet); return; }   // [MSG-ERR-BTNN-LXL-030]
                    const c2 = cuoi(r), at = B.nowText();
                    c2.vb = { ht: 'so', dongDau: s.bh.on, bh: JSON.parse(JSON.stringify(s.bh)), nd: s.nd, tep: s.tep, so: s.bh.so.trim(), ngay: s.bh.ngay, cap: s.cap.map((x, i) => ({ ld: x.ld, kyNhay: i < s.cap.length - 1 && x.kyNhay, kySo: i === s.cap.length - 1 || !!x.kySo, kq: null, at: '', yk: '' })), cur: 0, tt: 'cho', nt: s.nt.trim(), tlkt: s.tlkt || [], lan: lanGui(r), at: at, nguoiTrinh: u.id, lsTk: [{ at: at, ai: u.ten, hd: 'Trình ký đến ' + ng(s.cap[0].ld).ten, nd: s.nt.trim() }] };
                    c2.kq = null; c2.raSoat = true; c2.rsLan = lanGui(r);
                    hs(r).ls.push({ at: at, ai: u.ten, tt: 'Trình văn bản yêu cầu hiệu chỉnh', hd: 'Trình ký đến ' + ng(s.cap[0].ld).ten, nd: s.nt.trim(), yc: s.nd });
                    B.save(); dong();
                    UI.toast('Đã trình văn bản yêu cầu hiệu chỉnh ' + tenBc(r) + ' tới ' + ng(s.cap[0].ld).ten + '.', 'success');   // [MSG-SUC-BTNN-LXL-010]
                    sauKetLuan(id, tuChiTiet);
                };
            }
        };
        ve2();
    }
    // MH12 - Màn hình Ký duyệt / Từ chối văn bản yêu cầu hiệu chỉnh (dùng chung Trình ký - Phê duyệt)
    function moKyDuyet(id, loai, tuDs) {
        const xong = () => { if (tuDs) ve(); else veLaiDs(true); };   // 15/12/2026: mở từ cột Thao tác của danh sách thì xong vẽ lại danh sách
        const r = B.getR(id), u = toi();
        if (!r || !ldChoKy(r, u)) { UI.toast('Hồ sơ đã được xử lý bởi người khác. Danh sách đã được tải lại.', 'error'); veLaiDs(!tuDs); return; }   // [MSG-ERR-BTNN-LXL-001]
        const c = cuoi(r), v = c.vb, kd = loai === 'kd';
        const o = document.createElement('div'); o.className = 'modal-overlay yc-pop bkd-pop'; o.id = 'pcKyPop';
        // 16/12/2026: MH12 theo màn Ký duyệt / Từ chối dùng chung của BTNN (toàn màn hình; vùng trái xem văn bản trình ký nền tối, vùng phải 480px:
        // Thông tin tổng quan nhãn bên trái, Tài liệu kèm theo, Lịch sử trình ký dạng dòng thời gian, ô Ý kiến / Lý do từ chối; chân màn `Hủy bỏ`, `Ký duyệt` / `Từ chối`)
        const nguoi = ten => NG.find(n => n.ten === ten);
        const sub = ten => { const n = nguoi(ten); return n ? [n.cv, (DV[n.dv] || {}).ten].filter(Boolean).join(' - ') : ''; };
        const items = (v.lsTk || []).map(x => { const h = B.kdHd(x.hd); return { st: h.st, cls: h.cls, icon: h.icon, act: h.act, ten: x.ai, at: x.at, sub: sub(x.ai), msg: x.nd }; });
        v.cap.forEach((x, i) => { if (i < v.cur) return; const ten = ng(x.ld).ten; items.push(i === v.cur ? { st: 'wait', cls: 'wait', icon: 'fa-solid fa-hourglass-half', act: 'Chờ ký duyệt - Cấp ' + (i + 1), ten: ten, sub: sub(ten) } : { st: 'todo', cls: 'todo', icon: '', act: 'Chưa tới - Cấp ' + (i + 1), ten: ten, sub: sub(ten) }); });
        const oKy = v.cap.map((x, i) => `<div class="bkd-oky${x.kq === 'ok' ? ' xong' : ''}${i === v.cur ? ' dang' : ''}"><b>Cấp ${i + 1} - ${esc(ng(x.ld).ten)}</b>${x.kyNhay ? ' <span class="bctt-kn">Ký nháy</span>' : ''}${x.kq === 'ok' ? `<div class="ok">✓ Đã ký duyệt ${esc(x.at)}</div>` : ''}</div>`).join('');
        const xem = v.tep.url && /pdf$/i.test(v.tep.ten)
            ? `<div class="bkd-a4 pdf"><iframe src="${v.tep.url}" title="Văn bản trình ký"></iframe><div class="bkd-oky-ds">${oKy}</div></div>`
            : `<div class="bkd-a4"><div class="dau"><div><b>BỘ TƯ PHÁP</b><br><b>CỤC ĐĂNG KÝ GIAO DỊCH BẢO ĐẢM<br>VÀ BỒI THƯỜNG NHÀ NƯỚC</b><br>Số: ${esc(v.so || "......")}</div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><u>Độc lập - Tự do - Hạnh phúc</u><br><i>${esc((v.bh && v.bh.dia) || 'Hà Nội')}, ${/^\d{2}\/\d{2}\/\d{4}$/.test(v.ngay || '') ? `ngày ${v.ngay.slice(0, 2)} tháng ${+v.ngay.slice(3, 5) <= 2 ? v.ngay.slice(3, 5) : +v.ngay.slice(3, 5)} năm ${v.ngay.slice(6)}` : `ngày ... tháng ... năm ${r.year}`}</i></div></div>
                <div class="td">V/v yêu cầu hiệu chỉnh báo cáo công tác bồi thường nhà nước năm ${r.year}</div><p><b>Kính gửi:</b> ${esc(diaPhuong(r))}</p><p style="white-space:pre-wrap;">${esc(v.nd)}</p><div class="bkd-oky-ds">${oKy}</div></div>`;
        o.innerHTML = `<div class="bkd-man" role="dialog" aria-modal="true" aria-labelledby="bkdTieuDe">${B.kdHead(kd, `${kd ? 'Ký duyệt' : 'Từ chối'} văn bản yêu cầu hiệu chỉnh báo cáo năm ${r.year} - ${esc(diaPhuong(r))}`, '')}
            <div class="bkd-than"><div class="bkd-xem"><div class="bkd-file"><i class="fa-solid fa-file-pdf"></i>${esc(v.tep.ten)} · Trang 1/1</div>${xem}</div>
            <div class="bkd-side">${B.kdTq([
                ['Đơn vị báo cáo', esc(diaPhuong(r))], ['Năm báo cáo', String(r.year)], ['Loại kỳ báo cáo', esc(B.PERIODS[r.period].label)], ['Lần gửi', v.lan + ' - ' + esc(ngayGui(r) || '--')],
                ['Nội dung yêu cầu hiệu chỉnh', `<span style="white-space:pre-wrap;">${esc(v.nd)}</span>`], ['Loại trình', LOAI_TRINH], ['Cán bộ trình', `${esc(ng(v.nguoiTrinh).ten)} <span class="ph">- ${esc(v.at)}</span>`],
                v.cur === v.cap.length - 1 ? ['Đóng dấu cơ quan', v.dongDau ? 'Có - sau khi Ký duyệt, văn bản chuyển Văn thư ban hành' : 'Không'] : null,
                v.cur === v.cap.length - 1 && v.dongDau ? ['Đơn vị ban hành', esc(B.vtTenDv(v.bh.dv))] : null
            ].filter(Boolean), '<div style="margin-top:8px;"><a href="#" id="ycXemBc">Xem báo cáo của đơn vị</a></div>')}
            ${typeof window.tlktViewHtml === 'function' ? window.tlktViewHtml(v.tlkt || [], { boxClass: 'bkd-box', titleClass: 'bkd-box-title' }) : ''}
            ${B.kdLs(items.reverse())}
            <div class="bkd-group"><label class="bkd-label" for="ycKyYk">${kd ? 'Ý kiến' : 'Lý do từ chối<span class="bkd-req">*</span>'}</label><textarea id="ycKyYk" class="bkd-input" maxlength="2000" data-kieu="Text(2000)" placeholder="${kd ? 'Nhập ý kiến (không bắt buộc)...' : 'Nhập lý do từ chối...'}"></textarea><div class="error-message" id="ycKyYkErr"></div></div></div></div>
            <div class="bctt-mf"><button type="button" class="btn btn-secondary" data-dong>Hủy bỏ</button>${kd ? '<button type="button" class="btn btn-primary" id="ycKyOk"><i class="fa-solid fa-file-signature"></i> Ký duyệt</button>' : '<button type="button" class="btn btn-danger" id="ycKyOk"><i class="fa-solid fa-ban"></i> Từ chối</button>'}</div></div>`;
        o.querySelectorAll('[data-close]').forEach(x => x.setAttribute('data-dong', ''));
        document.body.appendChild(o); UI.mo(o);
        const dong = () => { UI.dong(o); o.remove(); }; o._esc = dong; o.querySelectorAll('[data-dong]').forEach(b => b.onclick = dong);
        $('ycXemBc').onclick = e => { e.preventDefault(); UI.toast('Mockup: trang chi tiết báo cáo của đơn vị đang mở ở phía sau.', 'info'); };
        $('ycKyOk').onclick = () => {
            const yk = $('ycKyYk').value.trim(), e = $('ycKyYkErr');
            if (!kd && !yk) { e.textContent = 'Đây là trường bắt buộc'; e.style.display = 'block'; $('ycKyYk').classList.add('is-invalid'); $('ycKyYk').focus(); return; }   // [MSG-ERR-VAL-001]
            if (!ldChoKy(r, u)) { dong(); UI.toast('Hồ sơ không còn hợp lệ để ký duyệt. Danh sách đã được tải lại.', 'error'); veLaiDs(!tuDs); return; }   // [MSG-ERR-BTNN-LXL-005]
            const at = B.nowText(), cap = v.cap[v.cur];
            c.vbKy = c.vbKy || []; if (c.vbKy.indexOf(u.id) < 0) c.vbKy.push(u.id);
            if (!kd) {
                cap.kq = 'tc'; cap.at = at; cap.yk = yk; v.tt = 'tralai'; v.traLai = { lyDo: yk, ai: u.ten + ' (Cấp ' + (v.cur + 1) + ')', at: at };
                v.lsTk.push({ at: at, ai: u.ten, hd: 'Từ chối - trả lại cán bộ trình', nd: yk });
                hs(r).ls.push({ at: at, ai: u.ten, tt: 'Từ chối', hd: 'Từ chối - trả lại cán bộ trình', nd: yk });
                B.save(); dong(); UI.toast('Văn bản yêu cầu hiệu chỉnh ' + tenBc(r) + ': Bị trả lại.', 'success');   // [MSG-SUC-BTNN-LXL-004]
                xong(); return;
            }
            if (v.cur < v.cap.length - 1) {
                cap.kq = 'ok'; cap.at = at; cap.yk = yk; v.cur++;
                v.lsTk.push({ at: at, ai: u.ten, hd: 'Ký duyệt và chuyển xử lý đến ' + ng(v.cap[v.cur].ld).ten, nd: yk });
                hs(r).ls.push({ at: at, ai: u.ten, tt: 'Ký duyệt', hd: 'Ký duyệt và chuyển xử lý đến ' + ng(v.cap[v.cur].ld).ten, nd: yk });
                B.save(); dong(); UI.toast('Văn bản yêu cầu hiệu chỉnh ' + tenBc(r) + ': Chờ duyệt - chuyển ' + ng(v.cap[v.cur].ld).ten + '.', 'success');   // [MSG-SUC-BTNN-LXL-004]
                xong(); return;
            }
            // [ycvt] Cấp cuối, tích Đóng dấu cơ quan: văn bản chuyển Văn thư ban hành, trạng thái xử lý giữ Chờ duyệt
            if (v.dongDau) {
                cap.kq = 'ok'; cap.at = at; cap.yk = yk;
                const nt = ng(v.nguoiTrinh), hd = 'Ký duyệt và chuyển Văn thư ban hành';
                v.choVanThu = { at: at, by: u.ten, byTitle: u.cv, canBoTrinh: nt.ten, donViTrinh: DV[nt.dv].ten, donViBanHanh: v.bh.dv, donViBanHanhTen: B.vtTenDv(v.bh.dv), vanThu: B.vtText(v.bh.dv), donViBaoCao: diaPhuong(r), capTruoc: v.cap.slice(0, -1).map(x => [ng(x.ld).ten, x.at]) };
                v.lsTk.push({ at: at, ai: u.ten, hd: hd, nd: yk });
                hs(r).ls.push({ at: at, ai: u.ten, tt: 'Ký duyệt', hd: hd, nd: yk });
                B.save(); dong(); UI.toast('Văn bản yêu cầu hiệu chỉnh ' + tenBc(r) + ': Chờ duyệt - chuyển Văn thư ban hành.', 'success');   // [MSG-SUC-BTNN-LXL-004]
                xong(); return;
            }
            // Cấp cuối, không Đóng dấu cơ quan: ban hành; chặn khi đơn vị đang trình phê duyệt lại (quy tắc 15)
            if (dangTrinhLai(r)) { UI.toast('Đơn vị đang trình phê duyệt lại báo cáo. Chưa thể ban hành văn bản yêu cầu hiệu chỉnh.', 'error'); return; }   // [MSG-ERR-BTNN-LXL-031]
            cap.kq = 'ok'; cap.at = at; cap.yk = yk;
            v.ngay = v.ngay || at.slice(0, 10);
            v.lsTk.push({ at: at, ai: u.ten, hd: 'Ký duyệt', nd: yk });
            hs(r).ls.push({ at: at, ai: u.ten, tt: 'Ký duyệt', hd: 'Ký duyệt', nd: yk });
            banHanhVb(r, u.ten, u.ten);
            dong(); UI.toast('Đã ban hành văn bản yêu cầu hiệu chỉnh. Báo cáo năm ' + r.year + ' - ' + diaPhuong(r) + ' chuyển Yêu cầu hiệu chỉnh.', 'success');   // [MSG-SUC-BTNN-LXL-011]
            xong();
        };
    }
    // Ban hành văn bản yêu cầu hiệu chỉnh (quy tắc 15): Bộ - Yêu cầu hiệu chỉnh; đơn vị - báo cáo chuyển `Yêu cầu hiệu chỉnh`, chờ phân công
    const banHanhVb = (r, nguoiKy, ai) => { hs(r); B.ycBanHanh(r, nguoiKy, ai, B.nowText()); };   // [ycvt] phần xử lý nằm ở bctt_bao_cao.js, dùng chung với bước Văn thư

    // ---------------- Thu hồi lượt chuyển gần nhất (quy tắc 12, như Tiếp nhận hồ sơ MH06) ----------------
    const veLaiDs = tuChiTiet => { if (tuChiTiet) { B.showList(); if (window.BCTT_BO) window.BCTT_BO.veTab('xl'); window.scrollTo(0, 0); } else ve(); };
    function thuHoi(id, tuChiTiet) {
        const r = B.getR(id), u = toi();
        const khongDuoc = () => { UI.toast('Không thể thu hồi: bên nhận đã xử lý báo cáo.', 'error'); veLaiDs(tuChiTiet); };   // [MSG-ERR-BTNN-LXL-004]
        if (!r || !duocThuHoi(r, u)) return khongDuoc();
        const c = cuoi(r), ten = 'báo cáo năm ' + r.year + ' - ' + diaPhuong(r);
        // [MSG-CFM-BTNN-LXL-001]: thêm thời điểm bên nhận đã xem khi bên nhận đã mở báo cáo
        UI.xacNhan({ tieuDe: 'Xác nhận', noiDung: 'Bạn có chắc chắn muốn thu hồi ' + ten + '?' + (xemLuc(r, c) ? ' Bên nhận đã xem lúc ' + xemLuc(r, c) + '.' : '') }).then(ok => {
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

    window.BCTT_PC = { trangThai: trangThai, ve: ve, demCho: demCho };
})();
