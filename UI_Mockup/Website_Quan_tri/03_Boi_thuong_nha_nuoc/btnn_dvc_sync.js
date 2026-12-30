/*
 * [dvc1] Mô phỏng gửi kết quả xử lý hồ sơ về Dịch vụ công (dùng chung các trang BTNN) - BTNN_DVC
 * - record(claim, stepCode, opt): ghi 01 bản tin (hồ sơ Nguồn hồ sơ = Dịch vụ công) vào localStorage 'btnn_dvc_sync_log_new';
 *   màn Nhật ký đồng bộ Dịch vụ công (nhat_ky_dong_bo_dvc.js) nạp vào danh sách.
 * - Theo dõi kho dữ liệu của trang khác (bọc localStorage.setItem):
 *   + 'btnn_qd_gqbt_v2' (Quyết định giải quyết bồi thường): Đã ban hành -> QUYET_DINH_GIAI_QUYET; Hủy quyết định -> QUYET_DINH_HUY (bị chặn);
 *     thêm 01 lần sửa chữa, bổ sung -> QUYET_DINH_SUA_DOI_BO_SUNG (bị chặn).
 *   + 'claimsList': vụ việc chỉ yêu cầu phục hồi danh dự chuyển Trạng thái Phục hồi danh dự Hoàn thành -> VU_VIEC_HOAN_THANH (bước 19, mã 9).
 * - [dvc10] Không gửi: Thông báo chi trả (Mẫu 32/BTNN), vụ việc đổi trạng thái do kinh phí sau Quyết định giải quyết bồi thường
 *   (Hoàn thành chi trả / Trả lại ngân sách nhà nước, chi thêm, thu hồi tiền): record() bỏ qua THONG_BAO_CHI_TRA, VU_VIEC_HOAN_THANH không có opt.phddOnly.
 * - [dvc10] Mỗi bản tin ghi dvcStatusCode / dvcStatusName (mục 3.3) theo trạng thái vụ việc sau bước: Chờ chi trả (bước 7) -> 10 Đã trả kết quả.
 * - [dvc11] Mã kết thúc (mục 3): hồ sơ đã gửi mã 8 (Dừng xử lý), 9 (Đã xử lý xong) hoặc 10 (Đã trả kết quả) -> record() không gửi bản tin nào khác.
 *   Bước 8 (Quyết định hủy), 9 (Quyết định sửa chữa, bổ sung), 20 (Giải quyết lại) luôn sau bước 7 (mã 10) nên không bao giờ gửi;
 *   vẫn theo dõi QUYET_DINH_HUY / QUYET_DINH_SUA_DOI_BO_SUNG để record() chặn tập trung. Bỏ cơ chế gửi lại mã gần nhất.
 * - Trang Giải quyết yêu cầu bồi thường ghi bản tin qua quan_ly_boi_thuong_lth.js (theo đổi trạng thái hồ sơ).
 * - [dvc12] Chốt 17/11/2026: áp dụng cho hồ sơ có Mã hồ sơ DVC; hồ sơ chuyển cơ quan (Chuyển CQGQBT, Không thụ lý KTL_01, hồ sơ từ Xác định CQGQBT)
 *   kế thừa Mã hồ sơ DVC của hồ sơ đầu chuỗi (dvcKey); Chuyển CQGQBT gửi bước 21 mã 4, nội dung ghi tên cơ quan tiếp nhận mới;
 *   bước 3 (Thông báo thụ lý) của hồ sơ chuyển đến gửi mã 4; mã kết thúc tính theo Mã hồ sơ DVC.
 * - [dvc14] Chốt 18/11/2026: Xác định CQGQBT gửi khi hồ sơ XD- có Mã hồ sơ DVC (Hình thức tiếp nhận Dịch vụ công) ban hành văn bản:
 *   bước 22 Kết quả xác định CQGQBT (KET_QUA_XDCQ, mã 4), 23 Yêu cầu bổ sung (XDCQ_YEU_CAU_BO_SUNG, mã 5), 24 Không thụ lý (XDCQ_KHONG_THU_LY, mã 8)
 *   - gọi từ btnn_luong_xu_ly.js xdDvcSend(). Không lùi mã: hồ sơ đã gửi mã 4 không gửi lại mã 1, 2, 3
 *   (Thông báo thụ lý -> mã 4; Không thụ lý lý do khác -> mã 8); Yêu cầu bổ sung vẫn gửi mã 5.
 * - [dvc15] Chốt 18/11/2026 (quy định Dịch vụ công): tên trạng thái gửi kèm mã (TenTrangThai, lưu dvcStatusName) -
 *   mã 4: tên trạng thái của hồ sơ trên hệ thống BTNN sau bước (caseStatusName), không gửi 'Đang xử lý'; mã khác: tên trạng thái Dịch vụ công.
 * - [dvc17] Chốt 20/11/2026: hồ sơ Đã chuyển CQGQBT gửi mã 4 luôn kèm tên 'Đã chuyển CQGQBT [Mã cơ quan nhận mới]' (bước 2 Không thụ lý
 *   không thuộc thẩm quyền, bước 21 Chuyển CQGQBT, bước 22 Kết quả xác định CQGQBT); mã cơ quan nhận: receiverCode().
 * - [dvc18] Chốt 20/11/2026: Lưu hồ sơ tồn không gửi (window.BTNN_DVC_MUTE); hồ sơ tồn Giải quyết YCBT đang dở có Mã hồ sơ DVC: bước làm tiếp gửi như hồ sơ thường.
 * - [dvc19] Chốt 20/11/2026: hồ sơ tồn Xác định CQGQBT không gửi Dịch vụ công ở mọi bước (isTonXd).
 * - [dvc26] Vụ việc chỉ yêu cầu phục hồi danh dự: Thông báo thụ lý -> Cử người phục hồi danh dự (bước 3, mã 2; hồ sơ chuyển đến: mã 4);
 *   Chuyển chuyên viên phụ trách trực tiếp lần đầu tại Popup Cử người phục hồi danh dự -> bước 26 (CU_NGUOI_PHUC_HOI_DANH_DU), mã 4 Đang phục hồi danh dự,
 *   không gửi tệp; Phân công, Thu hồi và lượt chuyển lại sau khi thu hồi không gửi (quan_ly_boi_thuong_lth.js dvcStepOf).
 * Bước, mã trạng thái: Tài liệu kết nối, chia sẻ dữ liệu với Dịch vụ công quốc gia (Ket_noi_chia_se_Dich_vu_cong_BTNN.md) - mục 3.1, 3.2, 3.3.
 */
(function () {
    if (window.BTNN_DVC) return;
    var KEY_NEW = 'btnn_dvc_sync_log_new';
    var CASE = { 'Cử người giải quyết bồi thường': 'CU_NGUOI_GIAI_QUYET', 'Cử người phục hồi danh dự': 'CU_NGUOI_PHUC_HOI_DANH_DU', 'Xác minh thiệt hại': 'XAC_MINH_THIET_HAI', 'Thương lượng': 'THUONG_LUONG', 'Chờ ban hành QĐ': 'CHO_BAN_HANH_QD',
        'Chờ chi trả': 'CHO_CHI_TRA', 'Hoàn thành': 'HOAN_THANH', 'Đang phục hồi danh dự': 'DANG_PHUC_HOI_DANH_DU', 'Hoãn phục hồi danh dự': 'HOAN_PHUC_HOI_DANH_DU', 'Từ chối phục hồi danh dự': 'TU_CHOI_PHUC_HOI_DANH_DU',
        'Hoãn giải quyết': 'HOAN_GIAI_QUYET', 'Tạm đình chỉ': 'TAM_DINH_CHI', 'Đình chỉ giải quyết': 'DINH_CHI_GIAI_QUYET', 'Dừng giải quyết': 'DUNG_GIAI_QUYET',
        'Đã chuyển CQGQBT': 'DA_CHUYEN_CQGQBT', 'Không thụ lý': 'KHONG_THU_LY', 'Yêu cầu bổ sung': 'YEU_CAU_BO_SUNG' };
    var origSet = Storage.prototype.setItem;
    function noAcc(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
    function parse(v) { try { return JSON.parse(v); } catch (e) { return null; } }
    function srcDvc(r) { return !!r && /dich vu cong/.test(noAcc(r.nguonHoSo)); }
    function digOf(code) { return (String(code || '').match(/\d+/g) || ['0']).join('').slice(-6).padStart(6, '0'); }
    // [dvc12] Mã hồ sơ DVC: hồ sơ nguồn Dịch vụ công; hồ sơ chuyển cơ quan kế thừa của hồ sơ đầu chuỗi (lần theo transferFromCode)
    function dvcKey(c) {
        if (!c) return '';
        if (c.dvcDossierCode) return c.dvcDossierCode;
        var Wf = window.BTNN_WF, wr = Wf && Wf.getRecord ? Wf.getRecord(c.code) : null;
        if (wr && Wf.dvcDossierCodeOf) { var k = Wf.dvcDossierCodeOf(wr); if (k) return k; }
        if (srcDvc(c)) return 'H48.12.2026.' + digOf(c.code);
        var W = window.BTNN_WF, get = W && typeof W.getRecord === 'function' ? W.getRecord : null;
        var r = (get && get(c.code)) || c, seen = {};
        while (r && r.transferFromCode && !seen[r.code]) {
            seen[r.code] = 1;
            var p = get ? get(r.transferFromCode) : null;
            if (!p) break;
            if (p.dvcDossierCode) return p.dvcDossierCode;
            if (srcDvc(p)) return 'H48.12.2026.' + digOf(p.code);
            r = p;
        }
        return '';
    }
    function isDvc(c) { return !!dvcKey(c); }
    function inherited(c) { return isDvc(c) && !srcDvc(c); }
    function claimOf(code) {
        var l = parse(localStorage.getItem('claimsList')) || [];
        return l.find(function (c) { return c && (c.code === code || c.id === code); }) || null;
    }
    function nowText() {
        var p = function (x) { return String(x).padStart(2, '0'); }, n = new Date();
        return p(n.getDate()) + '/' + p(n.getMonth() + 1) + '/' + n.getFullYear() + ' ' + p(n.getHours()) + ':' + p(n.getMinutes()) + ':' + p(n.getSeconds());
    }
    // [dvc10] Mã trạng thái DVC theo trạng thái vụ việc (Bảng trạng thái liên thông - mục 3.3)
    var DVC_NAME = { 2: 'Được tiếp nhận', 3: 'Không được tiếp nhận', 4: 'Đang xử lý', 5: 'Yêu cầu bổ sung', 8: 'Dừng xử lý', 9: 'Đã xử lý xong', 10: 'Đã trả kết quả' };
    // [dvc15] Tên trạng thái gửi kèm mã (TenTrangThai): mã 4 -> tên trạng thái BTNN của hồ sơ sau bước; mã khác -> tên trạng thái Dịch vụ công
    function statusNameOf(code, caseName) { return Number(code) === 4 && caseName ? caseName : (DVC_NAME[code] || ''); }
    // [dvc17] Mã cơ quan nhận mới (Mã cơ quan, đơn vị trên Quản lý cơ cấu tổ chức): bước 22 - cơ quan giải quyết bồi thường đã xác định (đơn vị gốc);
    // bước 2, 21 - cơ quan nhận hồ sơ (Chuyển hồ sơ cho / Cơ quan tiếp nhận mới)
    function receiverCode(c, step) {
        var W = window.BTNN_WF, get = W && W.getUnit ? W.getUnit : null;
        if (!c || !get) return '';
        var id = '';
        if (step === 'KET_QUA_XDCQ') id = c.procTargetUnitId || '';
        else {
            var r = W.getRecord ? W.getRecord(c.code) : null, gq = (r && r.gqData) || c.gqData || {};
            var t = (r && r.transferTo) || c.transferTo || gq.transferRequest || c.transferRequest || {};
            id = t.targetUnitId || '';
        }
        var u = id ? get(id) : null;
        if (step === 'KET_QUA_XDCQ') while (u && u.parentId && get(u.parentId)) u = get(u.parentId);
        return u ? (u.code || u.id) : id;
    }
    function transferName(code, st, rc) { return Number(code) === 4 && st === 'Đã chuyển CQGQBT' && rc ? st + ' ' + rc : statusNameOf(code, st); }
    var DVC_OF = { CU_NGUOI_GIAI_QUYET: 2, CU_NGUOI_PHUC_HOI_DANH_DU: 2, KHONG_THU_LY: 3, YEU_CAU_BO_SUNG: 5, TU_CHOI_PHUC_HOI_DANH_DU: 8, DINH_CHI_GIAI_QUYET: 8, DUNG_GIAI_QUYET: 8, HOAN_THANH: 9, CHO_CHI_TRA: 10 };
    // [dvc11] Mã kết thúc: sau mã 8, 9, 10 không gửi bản tin nào khác của hồ sơ
    var END_CODES = { 8: 1, 9: 1, 10: 1 };
    var NEVER_STEPS = { QUYET_DINH_HUY: 1, QUYET_DINH_SUA_DOI_BO_SUNG: 1, GIAI_QUYET_LAI: 1 }; // bước 8, 9, 20: luôn sau mã 10
    // Hồ sơ đã gửi mã kết thúc: bản tin đã ghi có mã 8/9/10 (bản tin chưa điền mã: suy theo caseStatus);
    // mockup bổ sung: vụ việc đã có Quyết định giải quyết bồi thường ban hành (đã gửi mã 10 tại bước 7) - trừ chính bản tin bước 7
    function isClosed(c, step) {
        if (!c) return false;
        var all = (parse(localStorage.getItem('btnn_dvc_sync_log')) || []).concat(parse(localStorage.getItem(KEY_NEW)) || []);
        var key = dvcKey(c);
        if (all.some(function (x) { return x && (x.dvcCode && key ? x.dvcCode === key : x.dossierCode === c.code) && END_CODES[Number(x.dvcStatusCode) || DVC_OF[x.caseStatus] || 0]; })) return true;
        if (step === 'QUYET_DINH_GIAI_QUYET') return false;
        var decs = parse(localStorage.getItem('btnn_qd_gqbt_v2')) || [];
        return decs.some(function (d) { return d && (d.claimCode === c.code || d.claimCode === c.id) && (d.status === 'Đã ban hành' || d.status === 'Hủy quyết định'); });
    }
    // [dvc18] 20/11/2026 (chốt lại): hồ sơ tồn không gửi tại thời điểm nhập (BTNN_DVC_MUTE bật trong lúc Lưu hồ sơ tồn);
    // hồ sơ tồn đang giải quyết dở có Mã hồ sơ DVC: các bước làm tiếp trên hệ thống gửi như hồ sơ thường.
    // Hồ sơ nhập ở trạng thái đã kết thúc (Hoàn thành, Đã chuyển CQGQBT...) không có bước tiếp theo nên không gửi.
    function isTon(c) {
        if (!c) return false;
        if (c.ton) return true;
        try {
            var W = window.BTNN_WF, r = W && W.getRecord && c.code ? W.getRecord(c.code) : null;
            if (r && r.ton) return true;
            var cl = claimOf(c.code); if (cl && cl.ton) return true;
            if (typeof claimsList !== 'undefined' && Array.isArray(claimsList)) return claimsList.some(function (x) { return x && x.code === c.code && x.ton; });
        } catch (e) { /* mockup */ }
        return false;
    }
    // [dvc19] 20/11/2026: hồ sơ tồn Xác định CQGQBT không gửi Dịch vụ công ở mọi bước (kể cả bước làm tiếp sau khi nhập)
    function isTonXd(c) {
        if (!c) return false;
        try {
            var W = window.BTNN_WF, r = c.module === 'XD' ? c : (W && W.getRecord && c.code ? W.getRecord(c.code) : null);
            return !!(r && r.module === 'XD' && r.ton);
        } catch (e) { return false; }
    }
    function blocked(c, step) { return !!window.BTNN_DVC_MUTE || isTonXd(c) || !!NEVER_STEPS[step] || isClosed(c, step); }
    // [dvc14] Hồ sơ đã gửi mã 4 (tính theo Mã hồ sơ DVC): hồ sơ kế thừa khi chuyển cơ quan, hoặc đã có bản tin mã 4
    function reached4(c) {
        if (inherited(c)) return true;
        var key = dvcKey(c);
        if (!key) return false;
        var all = (parse(localStorage.getItem('btnn_dvc_sync_log')) || []).concat(parse(localStorage.getItem(KEY_NEW)) || []);
        return all.some(function (x) { return x && x.dvcCode === key && Number(x.dvcStatusCode) === 4; });
    }
    // [dvc14] Xác định CQGQBT: bước 22, 23, 24
    var XD_STEP_CODE = { KET_QUA_XDCQ: 4, XDCQ_YEU_CAU_BO_SUNG: 5, XDCQ_KHONG_THU_LY: 8 };
    function dvcCodeOf(c, step, caseCode) {
        if (step === 'CHUYEN_CQGQBT') return 4; // [dvc12] bước 21
        if (XD_STEP_CODE[step]) return XD_STEP_CODE[step];
        var code = DVC_OF[caseCode] || 4;
        // [dvc14] Không lùi mã: đã gửi mã 4 thì Thông báo thụ lý (bước 3) gửi mã 4, Không thụ lý lý do khác (bước 2) gửi mã 8
        if (code < 4 && reached4(c)) return caseCode === 'KHONG_THU_LY' ? 8 : 4;
        return code;
    }
    // opt: { fileName, fileSize, caseStatusName, phddOnly, content, processingUnit, doc: { docNo, docDate, signingMethod, signerName, signerPosition } | null }
    function record(c, step, opt) {
        if (!isDvc(c) || !step) return null;
        opt = opt || {};
        // [dvc10] Không gửi Thông báo chi trả; Hoàn thành chỉ gửi với vụ việc chỉ yêu cầu phục hồi danh dự
        if (step === 'THONG_BAO_CHI_TRA' || (step === 'VU_VIEC_HOAN_THANH' && !opt.phddOnly)) return null;
        // [dvc11] Bước 8, 9, 20 không gửi; hồ sơ đã gửi mã kết thúc (8, 9, 10) không gửi bản tin nào khác
        if (blocked(c, step)) return null;
        var now = nowText();
        var dig = (String(c.code || '').match(/\d+/g) || ['0']).join('').slice(-6).padStart(6, '0');
        var st = opt.caseStatusName || c.status || '';
        var dvcCode = dvcCodeOf(c, step, CASE[st] || '');
        var rc = st === 'Đã chuyển CQGQBT' ? (opt.receiverCode || receiverCode(c, step)) : '';
        var noFile = step === 'VU_VIEC_HOAN_THANH' || step === 'CU_NGUOI_PHUC_HOI_DANH_DU'; // [dvc26] bước 19, 26: không gửi tệp
        var noDoc = step === 'BAO_CAO_XAC_MINH' || step === 'BIEN_BAN_THUONG_LUONG' || noFile;
        var entry = {
            transactionId: 'KQ-' + c.code + '-' + step + '-' + Date.now().toString(36).toUpperCase(),
            dvcCode: dvcKey(c) || ('H48.12.2026.' + dig), receiptNo: c.dvcReceiptNo || ('API-2026-' + dig),
            caseCode: c.maVuViec || '', dossierCode: c.code, agency: c.agency || '', stepCode: step,
            processingUnit: opt.processingUnit || c.agency || '', content: opt.content || '',
            caseStatus: CASE[st] || '', caseStatusName: st, dvcStatusCode: dvcCode, dvcStatusName: transferName(dvcCode, st, rc), receiverCode: rc, eventTime: now,
            document: noDoc ? null : Object.assign({ docNo: '', docDate: now.slice(0, 10), signingMethod: 'KY_SO', signerName: '', signerPosition: '' }, opt.doc || {}),
            fileName: noFile ? '' : (opt.fileName || (step.toLowerCase() + '_' + c.code + '_da_ky.pdf')),
            fileSize: noFile ? 0 : (Number(opt.fileSize) || (200000 + (Number(dig) % 300000))),
            result: 'SUCCESS', sentAt: now
        };
        try { var l = parse(localStorage.getItem(KEY_NEW)) || []; l.push(entry); origSet.call(localStorage, KEY_NEW, JSON.stringify(l)); } catch (e) { /* mockup */ }
        return entry;
    }
    var WATCH = {};
    Storage.prototype.setItem = function (k, v) {
        var fn = this === window.localStorage ? WATCH[k] : null;
        var prev = fn ? parse(this.getItem(k)) : null;
        var r = origSet.apply(this, arguments);
        if (fn) { try { fn(Array.isArray(prev) ? prev : [], parse(v) || []); } catch (e) { console.warn('dvc watch', k, e); } }
        return r;
    };
    function byId(list) { var m = {}; (list || []).forEach(function (x) { if (x && x.id) m[x.id] = x; }); return m; }
    function signMethod(m) { return /ngoài/i.test(m || '') ? 'KY_NGOAI' : 'KY_SO'; }
    // Quyết định giải quyết bồi thường
    WATCH.btnn_qd_gqbt_v2 = function (prev, next) {
        var pm = byId(prev);
        next.forEach(function (d) {
            var p = pm[d.id];
            if (!d || !p) return;
            var c = claimOf(d.claimCode);
            if (!isDvc(c)) return;
            if (d.status === 'Hủy quyết định' && p.status !== 'Hủy quyết định') {
                var cr = d.cancel || d.request || {};
                record(c, 'QUYET_DINH_HUY', { fileName: cr.signedFile || cr.fileName || ('QD_huy_QD_GQBT_' + c.code + '.pdf'), doc: { docNo: cr.decNo || '', signingMethod: signMethod(cr.signMethod) } });
            } else if ((d.amendments || []).length > (p.amendments || []).length) {
                var a = d.amendments[d.amendments.length - 1] || {};
                record(c, 'QUYET_DINH_SUA_DOI_BO_SUNG', { fileName: (a.draftDoc && a.draftDoc.uploadedName) || ('QD_sua_chua_bo_sung_' + c.code + '.pdf'), doc: { docNo: a.decNo || '', signingMethod: signMethod(a.signMethod) } });
            } else if (d.status === 'Đã ban hành' && p.status !== 'Đã ban hành' && !(d.amendments || []).length) {
                record(c, 'QUYET_DINH_GIAI_QUYET', { caseStatusName: 'Chờ chi trả', fileName: d.signedFile || ('QD_giai_quyet_boi_thuong_' + c.code + '.pdf'), doc: { docNo: d.decNo || '', docDate: d.issueDate || '', signingMethod: signMethod(d.signMethod) } });
            }
        });
    };
    // [dvc10] Thông báo chi trả tiền bồi thường (Mẫu 32/BTNN): không gửi Dịch vụ công (bỏ theo dõi 'proposalsList')
    // Bước 19: vụ việc chỉ yêu cầu phục hồi danh dự - Hoàn thành phục hồi danh dự (Trạng thái vụ việc Hoàn thành, mã 9)
    WATCH.claimsList = function (prev, next) {
        var pm = byId(prev);
        next.forEach(function (c) {
            var p = pm[c && c.id];
            if (!c || !p || c.requestType !== 'honor' || !isDvc(c)) return;
            if (c.phddStatus === 'Hoàn thành' && p.phddStatus && p.phddStatus !== 'Hoàn thành') record(c, 'VU_VIEC_HOAN_THANH', { caseStatusName: 'Hoàn thành', phddOnly: true, fileName: '', fileSize: 0 });
        });
    };
    window.BTNN_DVC = { record: record, isDvc: isDvc, dvcKey: dvcKey, inherited: inherited, reached4: reached4, claimOf: claimOf, dvcCodeOf: dvcCodeOf, isClosed: isClosed, blocked: blocked, isTon: isTon, dvcName: DVC_NAME, statusNameOf: statusNameOf, receiverCode: receiverCode, transferName: transferName, watch: function (k, fn) { WATCH[k] = fn; } };
})();
