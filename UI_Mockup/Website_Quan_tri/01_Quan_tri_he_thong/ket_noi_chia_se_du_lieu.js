/*
 * Kết nối chia sẻ dữ liệu (Quản trị hệ thống > Tích hợp và đồng bộ) - mockup theo giao diện môi trường Dev ngày 07/12/2026.
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/01_Quan_tri_he_thong/Ket_noi_chia_se_du_lieu.md (MH01 - MH09).
 * Dữ liệu mẫu chạy trong bộ nhớ, lưu localStorage (khóa kncs-du-lieu-v1). Khóa ký HMAC chỉ là gợi ý giả đã che (4 ký tự đầu … 4 ký tự cuối).
 */
(function () {
    'use strict';
    const $ = (s, g) => (g || document).querySelector(s);
    const $$ = (s, g) => Array.from((g || document).querySelectorAll(s));
    const esc = UI.esc;
    const boDau = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    const pad = n => String(n).padStart(2, '0');
    const ngayStr = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    const gioStr = d => `${ngayStr(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const soNgay = s => { const [d, m, y] = String(s).split(' ')[0].split('/').map(Number); return new Date(y, m - 1, d).getTime(); };
    const HOM_NAY = new Date(); HOM_NAY.setHours(0, 0, 0, 0);
    const truNgay = n => { const d = new Date(HOM_NAY); d.setDate(d.getDate() - n); return d; };
    // Số giả ngẫu nhiên lặp lại được (cùng dữ liệu mỗi lần mở trang)
    let hat = 20261207;
    const ngauNhien = () => { hat = (hat * 1103515245 + 12345) % 2147483648; return hat / 2147483648; };
    const hex = n => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(ngauNhien() * 16)]).join('');

    const LOAI_DT = ['Ngân hàng / Tổ chức tín dụng', 'Cổng Dịch vụ công Quốc gia', 'Cơ quan nhà nước', 'Khác'];
    const NHOM_API = ['Tiếp nhận hồ sơ', 'Chia sẻ địa bàn & tổ chức', 'Chia sẻ danh mục'];
    const TT_BADGE = { 'Đang hoạt động': 'badge-success', 'Ngừng hoạt động': 'badge-secondary' };
    const TT_HS = { 'Chờ xử lý': 'badge-warning', 'Đã tiếp nhận': 'badge-success', 'Từ chối': 'badge-danger' };
    const PT_TEN = { HMAC: 'Token + chữ ký HMAC', SECRET: 'Client ID + Client secret (header)' };
    const KHOA_HMAC_MO_TA = 'Header: Authorization (Bearer), X-Partner-Code, X-Timestamp, X-Nonce, X-Signature (HMAC-SHA256, ký gồm cả query string).';

    /* ------------------------------------------------------------ Dữ liệu mẫu: API chia sẻ */
    const moTaDanhMuc = ma => `GET /api/share/v1/catalogs/${ma}?parent_code=MA_GIA_TRI_CHA&include_descendants=false&last_sync_time=2026-10-26T09:00:00%2B07:00&include_inactive=false&page=0&size=500&keyword=tu_khoa\nTham số (không bắt buộc): parent_id / parent_code (chỉ lấy con trực tiếp của bản ghi cha), include_descendants (true: lấy cả nhánh con cháu, tối đa 20 tầng), root_only (true: chỉ cấp gốc), last_sync_time (ISO-8601 có múi giờ, chỉ trả bản ghi đổi từ mốc đó), include_inactive, page (từ 0), size (mặc định 500, tối đa 1000), keyword.\n${KHOA_HMAC_MO_TA}`;
    const moTaDangKy = (duong, ma) => `POST ${duong}\nHeader: Content-Type: application/json, Authorization: Bearer [JWT_Token], X-Partner-Code: ${ma}, X-Signature: [HMAC_SHA256_Signature_of_Body]\nThân JSON mẫu:\n{\n  "requester_type": "DM_17_02",\n  "general_info": { "agency_code": "DM_08_01", "transaction_type": "DM_01_01", "secure_method": "DM_02_01", "contract_number": "HD-2026/ACB-0199" },\n  "mortgagors": [ { "subject_type": "DM_06_01", "full_name": "NGUYỄN VĂN A", "identity_type": "DM_10_01" } ],\n  "assets": { "asset_type_codes": ["DM_07_01"] }\n}`;
    const API_GOC = [
        ['UC652', 'Tiếp nhận hồ sơ Đăng ký mới BPBĐ', 'Receive new secured transaction registration', 0, 'POST', '/api/share/v1/registration/new-secure-transaction'],
        ['UC653', 'Tiếp nhận hồ sơ cấp bản sao văn bản chứng nhận', 'Receive certified copy request', 0, 'POST', '/api/share/v1/registration/copy-request'],
        ['UC654', 'Tiếp nhận hồ sơ Đăng ký thay đổi BPBĐ', 'Receive registration amendment', 0, 'POST', '/api/share/v1/registration/amendment'],
        ['UC655', 'Tiếp nhận hồ sơ Xóa đăng ký BPBĐ', 'Receive registration deletion', 0, 'POST', '/api/share/v1/registration/deletion'],
        ['UC656', 'Tiếp nhận hồ sơ xử lý tài sản bảo đảm', 'Receive collateral disposal notice', 0, 'POST', '/api/share/v1/registration/disposal-notice'],
        ['UC657', 'Tiếp nhận hồ sơ cung cấp thông tin về BPBĐ', 'Receive secured transaction information request', 0, 'POST', '/api/share/v1/registration/info-request'],
        ['DVC_CLAIM_REQUEST', 'Tiếp nhận hồ sơ Yêu cầu bồi thường từ Dịch vụ công', 'Receive compensation claim from the National Public Service Portal', 0, 'POST', '/api/share/v1/compensation/claim-requests'],
        ['GQTTHC_NHAN_HO_SO', 'GQTTHC gửi hồ sơ Yêu cầu bồi thường (khởi tạo, bổ sung, hủy)', 'GQTTHC sends compensation claim dossier', 0, 'POST', '/api/share/v1/gqtthc/MCLT/GuiHoSoLienThong'],
        ['GQTTHC_THONG_TIN_XU_LY', 'GQTTHC đồng bộ quá trình xử lý hồ sơ về BTNN', 'GQTTHC syncs dossier processing progress', 0, 'POST', '/api/share/v1/gqtthc/MCLT/DongBo/ThongTinXuLy'],
        ['SHARE_CATALOG_TYPES', 'Chia sẻ danh sách loại danh mục', 'Share catalog types', 2, 'GET', '/api/share/v1/catalog-types'],
        ['SHARE_AREA', 'Chia sẻ địa bàn (Tỉnh/Thành phố, Phường/Xã)', 'Share administrative areas', 1, 'GET', '/api/share/v1/areas'],
        ['SHARE_ORG_UNIT', 'Chia sẻ cơ cấu tổ chức', 'Share organization units', 1, 'GET', '/api/share/v1/org-units']
    ];
    const DM_GOC = [
        ['APPLICABLE_LAW', 'Pháp luật áp dụng để giải quyết bồi thường', 'Applicable law for compensation'],
        ['DECISION_STATUS', 'Trạng thái quyết định giải quyết bồi thường', 'Compensation decision status'],
        ['DECISION_TYPE', 'Loại quyết định giải quyết bồi thường', 'Compensation decision type'],
        ['DM_01', 'Loại hình giao dịch', 'Transaction type'], ['DM_02', 'Loại biện pháp bảo đảm', 'Security measure type'],
        ['DM_03', 'Loại hợp đồng', 'Contract type'], ['DM_04', 'Loại hình đăng ký', 'Registration type'],
        ['DM_06', 'Loại chủ thể', 'Subject type'], ['DM_07', 'Loại tài sản bảo đảm', 'Secured asset type'],
        ['DM_08', 'Trung tâm giao dịch bảo đảm', 'Secured transaction center'], ['DM_09', 'Quốc gia', 'Country'],
        ['DM_10', 'Loại giấy tờ pháp lý', 'Legal document type'], ['DM_22', 'Lĩnh vực phát sinh thiệt hại', 'Damage field'],
        ['DM_25', 'Hình thức tiếp nhận hồ sơ bồi thường', 'Compensation dossier receiving method'],
        ['DM_26', 'Tư cách người yêu cầu bồi thường', 'Claimant capacity'], ['DM_27', 'Loại thiệt hại yêu cầu bồi thường', 'Claimed damage type'],
        ['DM_28', 'Phương thức nhận tiền bồi thường/tạm ứng', 'Compensation payment method'],
        ['RESOLUTION_SCOPE', 'Loại yêu cầu giải quyết bồi thường', 'Compensation resolution scope']
    ];
    // API đã cài ở cổng đối tác mà chưa khai ở danh sách (nguồn ô Mã API khi thêm mới)
    const CHUA_KHAI_GOC = [
        { ma: 'SHARE_CATALOG_DM_11', nhom: 'Chia sẻ danh mục', pt: 'GET', path: '/api/share/v1/catalogs/DM_11' },
        { ma: 'SHARE_CATALOG_DM_12', nhom: 'Chia sẻ danh mục', pt: 'GET', path: '/api/share/v1/catalogs/DM_12' },
        { ma: 'SHARE_CATALOG_DM_23', nhom: 'Chia sẻ danh mục', pt: 'GET', path: '/api/share/v1/catalogs/DM_23' }
    ];
    function taoApiMau() {
        const ds = API_GOC.map(([ma, vi, en, nhom, pt, path], i) => ({
            ma, vi, en, nhom: NHOM_API[nhom], pt, path, tt: 'Đang hoạt động', thuTu: 10 + i * 10, capNhat: '27/10/2026 07:10',
            moTa: pt === 'GET' ? `GET ${path}?parent_code=&last_sync_time=2026-10-26T09:00:00%2B07:00&page=0&size=500\nTham số (không bắt buộc): parent_code, last_sync_time, page, size.\n${KHOA_HMAC_MO_TA}`
                : /gqtthc/.test(path) ? `POST ${path}\nHeader: Content-Type: application/json, X-Client-ID: CLIENT_GQTTHC, X-Client-Secret: [gửi riêng qua kênh bảo mật], X-Request-Id (tùy chọn)\nThân JSON theo Tài liệu thiết kế API Hệ thống GQTTHC bản 1.2.`
                    : moTaDangKy(path, 'BANK_ACB_01')
        }));
        DM_GOC.forEach(([ma, vi, en], i) => ds.push({
            ma: 'SHARE_CATALOG_' + ma, vi: 'Chia sẻ danh mục: ' + vi, en: 'Share catalog: ' + en, nhom: 'Chia sẻ danh mục', pt: 'GET',
            path: '/api/share/v1/catalogs/' + ma, tt: ma === 'DM_08' ? 'Ngừng hoạt động' : 'Đang hoạt động', thuTu: 201 + i, capNhat: '27/10/2026 07:10', moTa: moTaDanhMuc(ma)
        }));
        return ds;
    }

    /* ------------------------------------------------------------ Dữ liệu mẫu: đối tác kết nối */
    const DM_DVC = ['DM_09', 'DM_10', 'DM_22', 'DM_25', 'DM_26', 'DM_27', 'DM_28', 'RESOLUTION_SCOPE'].map(m => 'SHARE_CATALOG_' + m);
    function taoDoiTacMau() {
        return [
            { ma: 'BANK_ACB_01', ten: 'Ngân hàng TMCP Á Châu - Chi nhánh Hà Nội', loai: LOAI_DT[0], apis: ['UC652', 'UC654'], luot: 60, tt: 'Ngừng hoạt động', khoa: '', capKhoa: '', pt: ['HMAC'], ip: '', moTa: 'Tạm ngừng kết nối theo đề nghị của ngân hàng ngày 01/12/2026.' },
            { ma: 'BIDV', ten: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam', loai: LOAI_DT[0], apis: ['UC652', 'UC654', 'UC655', 'UC657'], luot: 120, tt: 'Đang hoạt động', khoa: 'Zp4L…8kWd', capKhoa: '25/11/2026 08:15', pt: ['HMAC', 'SECRET'], ip: '14.161.40.10, 14.161.40.11', moTa: '' },
            { ma: 'DVC', ten: 'Cổng Dịch vụ công quốc gia', loai: LOAI_DT[1], apis: ['SHARE_AREA', 'SHARE_ORG_UNIT', 'SHARE_CATALOG_TYPES'].concat(DM_DVC, ['DVC_CLAIM_REQUEST']), luot: 100, tt: 'Đang hoạt động', khoa: 'Q3vX…9LkA', capKhoa: '27/10/2026 10:47', pt: ['HMAC'], ip: '', moTa: 'Lấy danh mục, địa bàn, cơ cấu tổ chức cho E-Form Yêu cầu bồi thường; gửi hồ sơ Yêu cầu bồi thường.' },
            { ma: 'GQTTHC', ten: 'Hệ thống giải quyết thủ tục hành chính Bộ Tư pháp (GQTTHC)', loai: LOAI_DT[1], apis: ['GQTTHC_NHAN_HO_SO', 'GQTTHC_THONG_TIN_XU_LY', 'SHARE_CATALOG_TYPES', 'SHARE_AREA', 'SHARE_ORG_UNIT'].concat(DM_DVC), luot: 1000, tt: 'Đang hoạt động', khoa: 'mT8w…Zr4E', capKhoa: '06/11/2026 15:20', pt: ['SECRET'], ip: '203.162.71.15, 203.162.71.16', moTa: 'Gửi hồ sơ liên thông, đồng bộ quá trình xử lý; lấy danh mục dùng chung.' },
            { ma: 'LGSP_BTP', ten: 'Nền tảng tích hợp, chia sẻ dữ liệu Bộ Tư pháp (LGSP)', loai: LOAI_DT[2], apis: ['SHARE_AREA', 'SHARE_ORG_UNIT', 'SHARE_CATALOG_TYPES', 'SHARE_CATALOG_DM_09', 'SHARE_CATALOG_DM_10'], luot: 300, tt: 'Đang hoạt động', khoa: 'Hd2K…pX7c', capKhoa: '15/10/2026 09:05', pt: ['HMAC'], ip: '10.10.20.0/24', moTa: '' },
            { ma: 'VCB', ten: 'Ngân hàng TMCP Ngoại thương Việt Nam', loai: LOAI_DT[0], apis: ['UC652', 'UC653', 'UC654', 'UC655', 'UC656', 'UC657', 'SHARE_CATALOG_DM_01', 'SHARE_CATALOG_DM_02', 'SHARE_CATALOG_DM_07'], luot: 60, tt: 'Đang hoạt động', khoa: 'b9Qe…T1sV', capKhoa: '20/11/2026 14:32', pt: ['HMAC'], ip: '113.160.12.0/24', moTa: 'Core Banking gửi hồ sơ đăng ký biện pháp bảo đảm.' },
            { ma: 'VSDC', ten: 'Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam', loai: LOAI_DT[3], apis: ['UC657', 'SHARE_CATALOG_DM_10'], luot: 30, tt: 'Đang hoạt động', khoa: 'Rn6S…c0Ya', capKhoa: '02/12/2026 16:40', pt: ['HMAC'], ip: '', moTa: '' }
        ];
    }

    /* ------------------------------------------------------------ Lưu trữ */
    const KHOA_LUU = 'kncs-du-lieu-v1';
    let DL = null;
    try { DL = JSON.parse(localStorage.getItem(KHOA_LUU) || 'null'); } catch (e) { DL = null; }
    if (!DL || !Array.isArray(DL.doiTac) || !Array.isArray(DL.api)) DL = { doiTac: taoDoiTacMau(), api: taoApiMau(), chuaKhai: CHUA_KHAI_GOC.slice() };
    if (!Array.isArray(DL.chuaKhai)) DL.chuaKhai = CHUA_KHAI_GOC.slice();
    const luu = () => { try { localStorage.setItem(KHOA_LUU, JSON.stringify(DL)); } catch (e) { /* bộ nhớ trình duyệt đầy hoặc bị chặn: vẫn chạy trong bộ nhớ */ } };
    const timApi = ma => DL.api.find(a => a.ma === ma);
    const timDT = ma => DL.doiTac.find(d => d.ma === ma);
    const soDoiTacCap = ma => DL.doiTac.filter(d => d.apis.includes(ma)).length;

    /* ------------------------------------------------------------ Dữ liệu mẫu: hồ sơ tiếp nhận qua API (ngày tính lùi từ hôm nay) */
    const DON_VI = ['Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', 'Sở Tư pháp Thành phố Hà Nội', 'Sở Tư pháp Tỉnh Bắc Ninh', 'Sở Tư pháp Thành phố Hồ Chí Minh'];
    const HO_TEN = ['Nguyễn Thị Lan', 'Trần Văn Bình', 'Lê Hoàng Nam', 'Phạm Thu Hà', 'Vũ Đức Thắng', 'Đỗ Minh Châu', 'Hoàng Văn Toàn', 'Bùi Thị Hạnh'];
    const HO_SO = (function () {
        const ds = []; const demNgay = {};
        for (let i = 0; i < 57; i++) {
            const d = truNgay(Math.floor(i * 0.62)); d.setHours(16 - (i % 8), (i * 17) % 60, 0, 0);
            const khoaNgay = ngayStr(d); demNgay[khoaNgay] = (demNgay[khoaNgay] || 0) + 1;
            const r = i % 7;
            const dt = r === 3 ? 'DVC' : r === 5 ? 'VCB' : 'GQTTHC';
            const api = dt === 'DVC' ? 'DVC_CLAIM_REQUEST' : dt === 'VCB' ? (i % 2 ? 'UC652' : 'UC654') : 'GQTTHC_NHAN_HO_SO';
            const tt = (i === 0 || i === 4) ? 'Chờ xử lý' : (i === 9 || i === 23) ? 'Từ chối' : 'Đã tiếp nhận';
            const xl = new Date(d.getTime() + 60000);
            const soTN = `API-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${String(57 - i).padStart(6, '0')}`;
            const bpbd = dt === 'VCB';
            const maHS = tt !== 'Đã tiếp nhận' ? '' : bpbd ? `HS-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${String(820 + i).padStart(5, '0')}` : `BT-2026-${1979 - i * 3}`;
            const donVi = DON_VI[i % DON_VI.length], ten = HO_TEN[i % HO_TEN.length];
            const ghiChu = tt === 'Chờ xử lý' ? '' : tt === 'Từ chối' ? (i === 9 ? 'Gói tin thiếu trường bắt buộc ChuHoSo[0].SoDinhDanh.' : 'Mã thủ tục hành chính 2.002196 không thuộc thủ tục Yêu cầu bồi thường.')
                : bpbd ? `Đã tạo hồ sơ ${api === 'UC652' ? 'Đăng ký mới' : 'Đăng ký thay đổi'} BPBĐ ${maHS}, trạng thái Chờ thanh toán.`
                    : `Đã chuyển vào màn Tiếp nhận của ${donVi}, mã vụ việc VVBT-2026-${2243 - i * 3}.`;
            const goiTin = bpbd ? { requester_type: 'DM_17_02', general_info: { agency_code: 'DM_08_01', transaction_type: 'DM_01_01', secure_method: 'DM_02_01', contract_number: `HD-2026/VCB-${String(199 + i).padStart(4, '0')}`, loan_amount: 1500000000 }, mortgagors: [{ subject_type: 'DM_06_01', full_name: ten.toUpperCase(), identity_type: 'DM_10_01', identity_number: '0010920' + String(10000 + i * 37).slice(-5), province_code: '01' }], assets: { asset_type_codes: ['DM_07_01'], common_description: 'Thế chấp 01 xe ô tô con làm tài sản bảo đảm cho khoản vay' } }
                : dt === 'DVC' ? { dvc_dossier_code: `G22.99-2612${pad(i % 28 + 1)}-${String(1500 + i).padStart(6, '0')}`, claimant: { full_name: ten, id_doc_no: '0011900' + String(12345 + i).slice(-5), phone: '0912' + String(345678 + i).slice(-6) }, agency: { unit_name: donVi }, resolution_scope: 'CHI_BOI_THUONG' }
                    : { gqtthc: { MaHoSo: `G15.30-${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${150003 - i}`, MaTTHC: '2.002195', ChuHoSo: [{ TenChuSoHuu: ten, SoDinhDanh: '0400920' + String(10547 + i).slice(-5), SoDienThoai: '0956' + String(321456 + i).slice(-6), Email: 'nguoiyeucau' + (i + 1) + '@example.com' }] }, agency: { unit_name: donVi, agency_code: 'G15.12', province_code: '01' }, payee: { full_name: ten, payment_method: 'TIEN_MAT' } };
            ds.push({ id: i + 1, so: soTN, dt, api, nhan: gioStr(d), xuLy: tt === 'Chờ xử lý' ? '' : gioStr(xl), nguoi: tt === 'Chờ xử lý' ? '' : 'system', tt, maHS, vet: hex(32), ghiChu, goiTin });
        }
        return ds;
    })();

    /* ------------------------------------------------------------ Dữ liệu mẫu: lượt gọi API chia sẻ theo ngày (60 ngày) */
    const KQ_CHIA_SE_GOC = [
        ['GQTTHC', '/api/share/v1/gqtthc/MCLT/GuiHoSoLienThong', 4, 0.62, 1900], ['GQTTHC', '/api/share/v1/gqtthc/MCLT/DongBo/ThongTinXuLy', 1, 0.15, 180],
        ['GQTTHC', '/api/share/v1/gqtthc/MCLT/TepKetQua/01a24f45-a948-7964-a942-288ea120f985', 0.4, 0.1, 249], ['GQTTHC', '/api/share/v1/gqtthc/MCLT/TepKetQua/01a21afc-4494-7ece-b8e7-92094cfdb713', 0.2, 0, 33],
        ['DVC', '/api/share/v1/catalogs/DM_27', 2, 0.02, 42], ['DVC', '/api/share/v1/areas', 3, 0.01, 65], ['DVC', '/api/share/v1/org-units', 2, 0.01, 58], ['DVC', '/api/share/v1/compensation/claim-requests', 0.6, 0.2, 320],
        ['LGSP_BTP', '/api/share/v1/catalog-types', 1.5, 0, 30], ['VCB', '/api/share/v1/registration/new-secure-transaction', 0.8, 0.12, 410], ['BIDV', '/api/share/v1/registration/amendment', 0.3, 0.1, 380],
        ['', '/api/share/v1/partner/ping', 0.3, 1, 138], ['', '/api/share/v1/catalogs/X', 0.1, 1, 4]
    ];
    const KQ_CHIA_SE_NGAY = KQ_CHIA_SE_GOC.map(([dt, path, tb, tyLeLoi, ms]) => ({
        dt, path, ms, ngay: Array.from({ length: 60 }, (_, k) => { const tong = Math.floor(tb * (0.5 + ngauNhien()) + ngauNhien()); const loi = tyLeLoi >= 1 ? tong : Math.min(tong, Math.floor(tong * tyLeLoi + ngauNhien())); return { n: soNgay(ngayStr(truNgay(k))), tong, loi }; })
    }));

    /* ------------------------------------------------------------ Tab */
    const TAB = ['doiTac', 'api', 'hoSo', 'ketQua'];
    function chonTab(ten) {
        if (!TAB.includes(ten)) ten = 'doiTac';
        $$('.kncs-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === ten));
        $$('.kncs-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === ten));
        if (ten === 'ketQua') veKetQua();
    }
    $$('.kncs-tab').forEach(b => b.addEventListener('click', () => chonTab(b.dataset.tab)));
    // Thu gọn / Mở rộng khối điều kiện tìm kiếm
    $$('[data-thu-gon-loc]').forEach(b => b.addEventListener('click', () => {
        const k = b.closest('.loc'), thu = k.classList.toggle('loc-thu');
        b.innerHTML = thu ? '<i class="fa-solid fa-chevron-down"></i> Mở rộng' : '<i class="fa-solid fa-chevron-up"></i> Thu gọn';
    }));
    const dsChon = (el, ds) => { el.innerHTML = '<option value="">-- Tất cả --</option>' + ds.map(x => typeof x === 'string' ? `<option>${esc(x)}</option>` : `<option value="${esc(x.ma)}">${esc(x.ten)}</option>`).join(''); };

    /* ================================================================ MH01 - Danh sách đối tác kết nối */
    dsChon($('#dtLocLoai'), LOAI_DT);
    const nutRieng = (icon, lop, tieuDe, du) => `<button type="button" data-admin-icon-normalized="1" class="icon-btn ${lop}" title="${esc(tieuDe)}" aria-label="${esc(tieuDe)}"${Object.entries(du).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')}><i class="fa-solid ${icon}"></i></button>`;
    function theApi(apis) {
        const dm = apis.filter(m => /^SHARE_CATALOG_(?!TYPES)/.test(m)), khac = apis.filter(m => !dm.includes(m));
        return khac.map(m => `<span class="the-api">${esc(m)}</span>`).join('') + (dm.length ? `<span class="the-api the-dm" title="${esc(dm.join(', '))}">Danh mục (${dm.length})</span>` : '');
    }
    let locDT = {};
    const luoiDT = UI.luoi({
        bang: '#bangDoiTac', kichThuoc: 20, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', soNutThaoTac: 5,
        cot: [{ hien: (d, stt) => stt }, { hien: d => `<span class="cell-strong nowrap">${esc(d.ma)}</span>` }, { hien: d => esc(d.ten) }, { hien: d => esc(d.loai) },
            { hien: d => theApi(d.apis) || '' }, { hien: d => `<span class="canh-phai">${d.luot}</span>` },
            { hien: d => d.khoa ? `<span class="ma-khoa">${esc(d.khoa)}</span>` : '—' }, { hien: d => `<span class="badge ${TT_BADGE[d.tt]}">${esc(d.tt)}</span>` }],
        thaoTac: d => UI.nutThaoTac('xem-tep', { title: 'Xem', data: { act: 'xem', ma: d.ma } })
            + UI.nutThaoTac('cap-nhat', { title: 'Sửa', data: { act: 'sua', ma: d.ma } })
            + nutRieng('fa-shield-halved', 'submit', 'Lấy client secret Keycloak', { act: 'secret', ma: d.ma })
            + nutRieng('fa-certificate', 'sign', 'Cấp khóa bí mật', { act: 'capkhoa', ma: d.ma })
            + UI.nutThaoTac('xoa', { title: 'Xóa', data: { act: 'xoa', ma: d.ma } }),
        sauKhiVe: () => $$('#bangDoiTac [data-act]').forEach(b => b.onclick = e => { e.stopPropagation(); thaoTacDT(b.dataset.act, b.dataset.ma); })
    });
    function timDoiTac() {
        const ma = $('#dtLocMa').value.trim().toLowerCase(), ten = boDau($('#dtLocTen').value.trim()), loai = $('#dtLocLoai').value, tt = $('#dtLocTT').value;
        locDT = { ma, ten, loai, tt };
        luoiDT.datDuLieu(DL.doiTac.filter(d => (!ma || d.ma.toLowerCase().includes(ma)) && (!ten || boDau(d.ten).includes(ten)) && (!loai || d.loai === loai) && (!tt || d.tt === tt))
            .sort((a, b) => a.ma.localeCompare(b.ma)));
    }
    const taiLaiDT = () => timDoiTac();   // tải lại lưới theo bộ lọc đang nhập
    $('#dtTim').onclick = timDoiTac;
    $('#dtXoaLoc').onclick = () => { $('#dtLocMa').value = ''; $('#dtLocTen').value = ''; $('#dtLocLoai').value = ''; $('#dtLocTT').value = ''; timDoiTac(); };
    ['#dtLocMa', '#dtLocTen'].forEach(s => $(s).addEventListener('keydown', e => { if (e.key === 'Enter') timDoiTac(); }));
    $('#dtThem').onclick = () => moFormDT(null);

    async function thaoTacDT(act, ma) {
        const d = timDT(ma); if (!d) return;
        if (act === 'xem') return xemDT(d);
        if (act === 'sua') return moFormDT(d);
        if (act === 'secret' || act === 'capkhoa') return UI.toast(`Mockup chưa mô phỏng thao tác «${act === 'secret' ? 'Lấy client secret Keycloak' : 'Cấp khóa bí mật'}»: nội dung popup chưa khảo sát trên môi trường Dev.`, 'info');
        if (act === 'xoa') {
            const ok = await UI.xacNhan({ tieuDe: 'Xác nhận xóa', noiDung: `Bạn có chắc chắn muốn xóa bản ghi "${d.ten}" không?`, loai: 'danger' });
            if (!ok) return;
            DL.doiTac = DL.doiTac.filter(x => x.ma !== ma); luu(); taiLaiDT(); luoiApi.ve();
            UI.toast('Xóa bản ghi thành công.');
        }
    }

    /* ------------------------------------------------------------ MH02 - Popup Thêm mới / Cập nhật đối tác kết nối */
    $('#fdtLoai').innerHTML = LOAI_DT.map(l => `<option>${esc(l)}</option>`).join('');
    let dtDang = null, apiChon = [];
    const fdtMa = $('#fdtMa');
    fdtMa.addEventListener('input', () => {   // Chữ thường tự đổi thành HOA, ký tự khác chữ, số, gạch dưới bị bỏ
        const v = fdtMa.value.toUpperCase().replace(/[^A-Z0-9_]/g, '');
        if (v !== fdtMa.value) { const p = fdtMa.selectionStart; fdtMa.value = v; fdtMa.setSelectionRange(Math.max(0, p - 1), Math.max(0, p - 1)); }
    });
    function moFormDT(d) {
        dtDang = d;
        $('#ppDoiTacTieuDe').textContent = d ? 'Cập nhật đối tác kết nối' : 'Thêm mới đối tác kết nối';
        $$('#fDoiTac input, #fDoiTac select, #fDoiTac textarea').forEach(el => UI.xoaLoi(el)); UI.xoaLoi($('#fdtApi .cn-o')); $('#fdtPtLoi').classList.remove('show');
        fdtMa.value = d ? d.ma : ''; fdtMa.disabled = !!d;
        $('#fdtTen').value = d ? d.ten : '';
        $('#fdtLoai').value = d ? d.loai : LOAI_DT[0];
        $('#fdtClient').value = d ? 'CLIENT_' + d.ma : '';
        $('#fdtLuot').value = d ? d.luot : 60;
        $$('input[name=fdtTT]').forEach(r => r.checked = r.value === (d ? d.tt : 'Đang hoạt động'));
        $$('input[name=fdtPt]').forEach(c => c.checked = (d ? d.pt : ['HMAC']).includes(c.value));
        $('#fdtIp').value = d ? d.ip : ''; $('#fdtMoTa').value = d ? d.moTa : '';
        apiChon = d ? d.apis.slice() : []; veApiChon();
        $$('#fDoiTac textarea').forEach(t => t.dispatchEvent(new Event('input')));
        UI.mo('ppDoiTac');
        if (d) setTimeout(() => $('#fdtTen').focus(), 60);
    }
    // Combobox chọn nhiều có tìm kiếm: API được phép gọi
    const apiHop = $('#fdtApi'), apiTim = $('#fdtApiTim');
    function veApiChon() {
        const o = $('.cn-o', apiHop);
        $$('.cn-the', o).forEach(x => x.remove());
        apiChon.forEach(m => apiTim.insertAdjacentHTML('beforebegin', `<span class="cn-the">${esc(m)}<button type="button" data-bo="${esc(m)}" aria-label="Bỏ ${esc(m)}" title="Bỏ">×</button></span>`));
        $$('[data-bo]', o).forEach(b => b.onclick = e => { e.stopPropagation(); apiChon = apiChon.filter(x => x !== b.dataset.bo); veApiChon(); veApiDs(); });
        apiTim.placeholder = apiChon.length ? '' : 'Tìm theo mã, tên hoặc đường dẫn API';
    }
    function veApiDs() {
        const q = boDau(apiTim.value.trim());
        const kq = DL.api.filter(a => a.tt === 'Đang hoạt động' || apiChon.includes(a.ma)).filter(a => !q || boDau(a.ma + ' ' + a.vi + ' ' + a.path).includes(q)).sort((a, b) => a.thuTu - b.thuTu);
        const list = $('.combo-list', apiHop);
        list.innerHTML = kq.length ? NHOM_API.map(n => { const ds = kq.filter(a => a.nhom === n); return ds.length ? `<div class="cn-nhom">${esc(n)}</div>` + ds.map(a => `<div data-ma="${esc(a.ma)}"><i class="fa-solid ${apiChon.includes(a.ma) ? 'fa-square-check' : 'fa-square'}"></i>${esc(a.ma)} - ${esc(a.vi)}</div>`).join('') : ''; }).join('')
            : '<div class="combo-empty">Không tìm thấy kết quả</div>';
    }
    $('.cn-o', apiHop).addEventListener('click', () => apiTim.focus());
    apiTim.addEventListener('focus', () => { veApiDs(); apiHop.classList.add('open'); });
    apiTim.addEventListener('input', () => { veApiDs(); apiHop.classList.add('open'); });
    apiTim.addEventListener('blur', () => setTimeout(() => apiHop.classList.remove('open'), 150));
    apiTim.addEventListener('keydown', e => { if (e.key === 'Backspace' && !apiTim.value && apiChon.length) { apiChon.pop(); veApiChon(); veApiDs(); } });
    $('.combo-list', apiHop).addEventListener('mousedown', e => {
        const x = e.target.closest('[data-ma]'); if (!x) return; e.preventDefault();
        apiChon = apiChon.includes(x.dataset.ma) ? apiChon.filter(m => m !== x.dataset.ma) : apiChon.concat(x.dataset.ma);
        veApiChon(); veApiDs();
    });
    $('#fdtLuu').onclick = () => {
        let ok = UI.kiemTra('#fDoiTac');
        const pt = $$('input[name=fdtPt]:checked').map(c => c.value), ptLoi = $('#fdtPtLoi');
        ptLoi.classList.toggle('show', !pt.length); ptLoi.textContent = pt.length ? '' : 'Đây là trường bắt buộc';
        if (!pt.length) ok = false;
        const ma = fdtMa.value.trim();
        if (ok && !dtDang && timDT(ma)) { UI.baoLoi(fdtMa, `Dữ liệu Mã đối tác '${ma}' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.`); fdtMa.focus(); ok = false; }
        if (!ok) return;
        const bg = {
            ma, ten: $('#fdtTen').value.trim(), loai: $('#fdtLoai').value, apis: apiChon.slice(), luot: Math.max(1, parseInt($('#fdtLuot').value, 10) || 1),
            tt: ($('input[name=fdtTT]:checked') || {}).value || 'Đang hoạt động', pt, ip: $('#fdtIp').value.trim(), moTa: $('#fdtMoTa').value.trim()
        };
        if (dtDang) Object.assign(dtDang, bg); else DL.doiTac.push(Object.assign(bg, { khoa: '', capKhoa: '' }));
        luu(); UI.dong('ppDoiTac'); timDoiTac(); luoiApi.ve();
        UI.toast('Lưu thành công.');
    };

    /* ------------------------------------------------------------ MH03 - Popup Chi tiết đối tác kết nối */
    const ptHtml = (pt, path) => `<span class="pt pt-${pt}">${pt}</span><span class="duong-dan">${esc(path)}</span>`;
    function dsApiNhom(apis) {
        const ds = apis.map(timApi).filter(Boolean);
        if (!ds.length) return '—';
        return `<div class="ds-api">${NHOM_API.map(n => { const x = ds.filter(a => a.nhom === n).sort((a, b) => a.thuTu - b.thuTu); return x.length ? `<div class="nhom">${esc(n)} (${x.length})</div>` + x.map(a => `<div class="muc">${esc(a.ma)} - ${esc(a.vi)}<div class="dd">${ptHtml(a.pt, a.path)}</div></div>`).join('') : ''; }).join('')}</div>`;
    }
    function xemDT(d) {
        $('#xdtThan').innerHTML = `<table class="bang-nhan c4"><colgroup><col class="n"><col class="v"><col class="n"><col class="v"></colgroup><tbody>
            <tr><th>Mã đối tác</th><td>${esc(d.ma)}</td><th>Tên đối tác</th><td>${esc(d.ten)}</td></tr>
            <tr><th>Loại đối tác</th><td>${esc(d.loai)}</td><th>Client ID</th><td>CLIENT_${esc(d.ma)}</td></tr>
            <tr><th>Số lượt gọi tối đa/phút</th><td>${d.luot}</td><th>Trạng thái</th><td>${esc(d.tt)}</td></tr>
            <tr><th>Khóa ký HMAC</th><td>${d.khoa ? `<span class="ma-khoa">${esc(d.khoa)}</span>` : '—'}</td><th>Thời điểm cấp khóa</th><td>${esc(d.capKhoa) || '—'}</td></tr>
            <tr><th>API được phép gọi</th><td colspan="3">${dsApiNhom(d.apis)}</td></tr>
            <tr><th>Phương thức xác thực</th><td colspan="3">${d.pt.map(p => esc(PT_TEN[p])).join(', ')}</td></tr>
            <tr><th>Danh sách IP cho phép</th><td colspan="3">${esc(d.ip) || '—'}</td></tr>
            <tr><th>Mô tả</th><td colspan="3">${esc(d.moTa) || '—'}</td></tr></tbody></table>`;
        UI.mo('ppXemDoiTac');
    }

    /* ================================================================ MH04 - Danh sách API chia sẻ */
    dsChon($('#apiLocNhom'), NHOM_API);
    let locApi = null;
    const luoiApi = UI.luoi({
        bang: '#bangApi', kichThuoc: 20, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', soNutThaoTac: 3,
        cot: [{ hien: (d, stt) => stt }, { hien: d => `<span class="cell-strong nowrap">${esc(d.ma)}</span>` }, { hien: d => esc(d.vi) }, { hien: d => esc(d.nhom) },
            { hien: d => ptHtml(d.pt, d.path) }, { hien: d => `<span class="mo-ta-cat" title="${esc(d.moTa)}">${esc((d.moTa || '').split('\n')[0]) || '—'}</span>` },
            { hien: d => `<span class="badge ${TT_BADGE[d.tt]}">${esc(d.tt)}</span>` }, { hien: d => `<span class="canh-phai">${soDoiTacCap(d.ma)}</span>` }],
        thaoTac: d => UI.nutThaoTac('xem-tep', { title: 'Xem', data: { act: 'xem', ma: d.ma } }) + UI.nutThaoTac('cap-nhat', { title: 'Sửa', data: { act: 'sua', ma: d.ma } }) + UI.nutThaoTac('xoa', { title: 'Xóa', data: { act: 'xoa', ma: d.ma } }),
        sauKhiVe: () => $$('#bangApi [data-act]').forEach(b => b.onclick = e => { e.stopPropagation(); thaoTacApi(b.dataset.act, b.dataset.ma); })
    });
    function timApiDs() {
        const ma = $('#apiLocMa').value.trim().toLowerCase(), ten = boDau($('#apiLocTen').value.trim()), nhom = $('#apiLocNhom').value, tt = $('#apiLocTT').value;
        locApi = 1;
        luoiApi.datDuLieu(DL.api.filter(a => (!ma || a.ma.toLowerCase().includes(ma)) && (!ten || boDau(a.vi + ' ' + a.en).includes(ten)) && (!nhom || a.nhom === nhom) && (!tt || a.tt === tt)).sort((a, b) => a.thuTu - b.thuTu));
    }
    $('#apiTim').onclick = timApiDs;
    $('#apiXoaLoc').onclick = () => { $('#apiLocMa').value = ''; $('#apiLocTen').value = ''; $('#apiLocNhom').value = ''; $('#apiLocTT').value = ''; timApiDs(); };
    ['#apiLocMa', '#apiLocTen'].forEach(s => $(s).addEventListener('keydown', e => { if (e.key === 'Enter') timApiDs(); }));
    $('#apiThem').onclick = () => moFormApi(null);
    async function thaoTacApi(act, ma) {
        const a = timApi(ma); if (!a) return;
        if (act === 'xem') return xemApi(a);
        if (act === 'sua') return moFormApi(a);
        if (act === 'xoa') {
            const ok = await UI.xacNhan({ tieuDe: 'Xác nhận xóa', noiDung: `Bạn có chắc chắn muốn xóa bản ghi "${a.vi}" không?`, loai: 'danger' });
            if (!ok) return;
            DL.api = DL.api.filter(x => x.ma !== ma);
            DL.doiTac.forEach(d => d.apis = d.apis.filter(m => m !== ma));
            DL.chuaKhai.push({ ma: a.ma, nhom: a.nhom, pt: a.pt, path: a.path });
            luu(); timApiDs(); timDoiTac();
            UI.toast('Xóa bản ghi thành công.');
        }
    }

    /* ------------------------------------------------------------ MH05 - Popup Thêm mới / Cập nhật API chia sẻ */
    let apiDang = null;
    const faMa = $('#faMa');
    function dienTuMa() {
        const c = apiDang || DL.chuaKhai.find(x => x.ma === faMa.value);
        $('#faNhom').value = c ? c.nhom : ''; $('#faPt').value = c ? c.pt : ''; $('#faPath').value = c ? c.path : '';
    }
    faMa.addEventListener('change', dienTuMa);
    function moFormApi(a) {
        apiDang = a;
        $('#ppApiTieuDe').textContent = a ? 'Cập nhật API chia sẻ' : 'Thêm mới API chia sẻ';
        $$('#fApi input, #fApi select, #fApi textarea').forEach(el => UI.xoaLoi(el));
        faMa.innerHTML = a ? `<option value="${esc(a.ma)}">${esc(a.ma)}</option>` : '<option value="">Chọn mã API đã cài</option>' + DL.chuaKhai.map(x => `<option value="${esc(x.ma)}">${esc(x.ma)} - ${esc(x.pt)} ${esc(x.path)}</option>`).join('');
        faMa.value = a ? a.ma : ''; faMa.disabled = !!a; dienTuMa();
        $('#faVi').value = a ? a.vi : ''; $('#faEn').value = a ? a.en : ''; $('#faThuTu').value = a ? a.thuTu : 100;
        $$('input[name=faTT]').forEach(r => r.checked = r.value === (a ? a.tt : 'Đang hoạt động'));
        $('#faMoTa').value = a ? a.moTa : '';
        $$('#fApi textarea').forEach(t => t.dispatchEvent(new Event('input')));
        UI.mo('ppApi');
        if (a) setTimeout(() => $('#faVi').focus(), 60);
    }
    $('#faLuu').onclick = () => {
        if (!UI.kiemTra('#fApi')) return;
        const bg = { vi: $('#faVi').value.trim(), en: $('#faEn').value.trim(), thuTu: parseInt($('#faThuTu').value, 10) || 0, tt: ($('input[name=faTT]:checked') || {}).value || 'Đang hoạt động', moTa: $('#faMoTa').value, capNhat: gioStr(new Date()) };
        if (apiDang) Object.assign(apiDang, bg);
        else {
            const c = DL.chuaKhai.find(x => x.ma === faMa.value);
            DL.api.push(Object.assign({ ma: c.ma, nhom: c.nhom, pt: c.pt, path: c.path }, bg));
            DL.chuaKhai = DL.chuaKhai.filter(x => x.ma !== c.ma);
        }
        luu(); UI.dong('ppApi'); timApiDs(); timDoiTac();
        UI.toast('Lưu thành công.');
    };

    /* ------------------------------------------------------------ MH06 - Popup Chi tiết API chia sẻ */
    function xemApi(a) {
        $('#xaThan').innerHTML = `<table class="bang-nhan c4"><colgroup><col class="n"><col class="v"><col class="n"><col class="v"></colgroup><tbody>
            <tr><th>Mã API</th><td>${esc(a.ma)}</td><th>Nhóm API</th><td>${esc(a.nhom)}</td></tr>
            <tr><th>Tên API (tiếng Việt)</th><td colspan="3">${esc(a.vi)}</td></tr>
            <tr><th>Tên API (tiếng Anh)</th><td colspan="3">${esc(a.en) || '—'}</td></tr>
            <tr><th>Phương thức</th><td>${esc(a.pt)}</td><th>Trạng thái</th><td>${esc(a.tt)}</td></tr>
            <tr><th>Đường dẫn API</th><td colspan="3">${ptHtml(a.pt, a.path)}</td></tr>
            <tr><th>Thứ tự hiển thị</th><td>${a.thuTu}</td><th>Số đối tác được cấp</th><td>${soDoiTacCap(a.ma)}</td></tr>
            <tr><th>Mô tả (mẫu đầu vào)</th><td colspan="3">${a.moTa ? `<button type="button" class="btn btn-secondary btn-sm nut-chep" id="xaChep"><i class="fa-regular fa-copy"></i> Sao chép</button><pre class="khoi-json">${esc(a.moTa)}</pre>` : '—'}</td></tr>
            <tr><th>Cập nhật lần cuối</th><td colspan="3">${esc(a.capNhat) || '—'}</td></tr></tbody></table>`;
        const chep = $('#xaChep');
        if (chep) chep.onclick = () => { try { navigator.clipboard.writeText(a.moTa); } catch (e) { /* bỏ qua */ } chep.innerHTML = '<i class="fa-solid fa-check"></i> Đã sao chép'; setTimeout(() => { chep.innerHTML = '<i class="fa-regular fa-copy"></i> Sao chép'; }, 2000); };
        UI.mo('ppXemApi');
    }

    /* ================================================================ MH07 - Danh sách hồ sơ tiếp nhận qua API */
    const apiTiepNhan = () => DL.api.filter(a => a.nhom === 'Tiếp nhận hồ sơ').sort((a, b) => a.thuTu - b.thuTu);
    const tenDT = ma => (timDT(ma) || { ten: ma }).ten;
    const tenApi = ma => (timApi(ma) || { vi: '' }).vi;
    dsChon($('#hsLocDT'), DL.doiTac.slice().sort((a, b) => a.ma.localeCompare(b.ma)).map(d => ({ ma: d.ma, ten: `${d.ma} - ${d.ten}` })));
    dsChon($('#hsLocApi'), apiTiepNhan().map(a => ({ ma: a.ma, ten: `${a.ma} - ${a.vi}` })));
    const LY_DO_KHOA = 'Hồ sơ tiếp nhận qua API đã được xử lý, không thể thao tác lại.';
    const nutKhoa = (html, cho) => cho ? html : `<span class="boc-tat" title="${esc(LY_DO_KHOA)}">${html}</span>`;
    const luoiHS = UI.luoi({
        bang: '#bangHoSo', kichThuoc: 20, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', soNutThaoTac: 3,
        cot: [{ hien: (d, stt) => stt }, { hien: d => `<span class="cell-strong nowrap">${esc(d.so)}</span>` }, { hien: d => `${esc(tenDT(d.dt))}<span class="dong-phu">${esc(d.dt)}</span>` },
            { hien: d => `${esc(d.api)} - ${esc(tenApi(d.api))}` }, { hien: d => `<span class="nowrap">${esc(d.nhan)}</span>` },
            { hien: d => `<span class="badge ${TT_HS[d.tt]}">${esc(d.tt)}</span>` }, { hien: d => d.maHS ? `<span class="nowrap">${esc(d.maHS)}</span>` : '—' }],
        thaoTac: d => UI.nutThaoTac('xem-tep', { title: 'Xem', data: { act: 'xem', id: d.id } })
            + nutKhoa(UI.nutThaoTac('tiep-nhan', { title: 'Tiếp nhận', tat: d.tt !== 'Chờ xử lý', data: { act: 'tiepnhan', id: d.id } }), d.tt === 'Chờ xử lý')
            + nutKhoa(UI.nutThaoTac('tu-choi', { title: 'Từ chối', tat: d.tt !== 'Chờ xử lý', data: { act: 'tuchoi', id: d.id } }), d.tt === 'Chờ xử lý'),
        sauKhiVe: () => $$('#bangHoSo [data-act]').forEach(b => b.onclick = e => { e.stopPropagation(); thaoTacHS(b.dataset.act, +b.dataset.id); })
    });
    function kiemKhoangNgay(tu, den) {
        UI.xoaLoi(tu); UI.xoaLoi(den);
        let ok = true;
        [tu, den].forEach(el => { if (el.value.trim() && !UI.ngayHopLe(el.value.trim())) { UI.baoLoi(el, 'Ngày không hợp lệ (dd/mm/yyyy)'); ok = false; } });
        if (ok && tu.value && den.value && soNgay(tu.value) > soNgay(den.value)) { UI.baoLoi(den, 'Từ ngày không được lớn hơn Đến ngày'); ok = false; }
        return ok;
    }
    function timHoSo() {
        const tu = $('#hsLocTu'), den = $('#hsLocDen');
        if (!kiemKhoangNgay(tu, den)) return;
        const so = $('#hsLocSo').value.trim().toLowerCase(), ma = $('#hsLocMa').value.trim().toLowerCase(), dt = $('#hsLocDT').value, api = $('#hsLocApi').value, tt = $('#hsLocTT').value;
        luoiHS.datDuLieu(HO_SO.filter(h => (!so || h.so.toLowerCase().includes(so)) && (!ma || h.maHS.toLowerCase().includes(ma)) && (!dt || h.dt === dt) && (!api || h.api === api) && (!tt || h.tt === tt)
            && (!tu.value || soNgay(h.nhan) >= soNgay(tu.value)) && (!den.value || soNgay(h.nhan) <= soNgay(den.value))));
    }
    $('#hsTim').onclick = timHoSo;
    $('#hsXoaLoc').onclick = () => { ['#hsLocSo', '#hsLocMa', '#hsLocDT', '#hsLocApi', '#hsLocTT'].forEach(s => $(s).value = ''); ['#hsLocTu', '#hsLocDen'].forEach(s => { const el = $(s); if (el._flatpickr) el._flatpickr.clear(); el.value = ''; UI.xoaLoi(el); }); timHoSo(); };
    ['#hsLocSo', '#hsLocMa'].forEach(s => $(s).addEventListener('keydown', e => { if (e.key === 'Enter') timHoSo(); }));
    function thaoTacHS(act, id) {
        const h = HO_SO.find(x => x.id === id); if (!h) return;
        if (act === 'xem') return xemHS(h);
        UI.toast(`Mockup chưa mô phỏng thao tác «${act === 'tiepnhan' ? 'Tiếp nhận' : 'Từ chối'}»: môi trường Dev chưa có hồ sơ Chờ xử lý để khảo sát popup.`, 'info');
    }

    /* ------------------------------------------------------------ MH08 - Popup Chi tiết hồ sơ tiếp nhận qua API */
    function xemHS(h) {
        $('#xhsThan').innerHTML = `<table class="bang-nhan c6"><colgroup><col class="n"><col class="v"><col class="n"><col class="v"><col class="n"><col class="v"></colgroup><tbody>
            <tr><th>Số tiếp nhận</th><td>${esc(h.so)}</td><th>Đối tác</th><td>${esc(h.dt)} - ${esc(tenDT(h.dt))}</td><th>API</th><td>${esc(h.api)} - ${esc(tenApi(h.api))}</td></tr>
            <tr><th>Trạng thái</th><td><span class="badge ${TT_HS[h.tt]}">${esc(h.tt)}</span></td><th>Thời điểm nhận</th><td>${esc(h.nhan)}</td><th>Thời điểm xử lý</th><td>${esc(h.xuLy) || '—'}</td></tr>
            <tr><th>Người xử lý</th><td>${esc(h.nguoi) || '—'}</td><th>Mã hồ sơ</th><td>${esc(h.maHS) || '—'}</td><th>Mã truy vết</th><td><span class="ma-khoa">${esc(h.vet)}</span></td></tr>
            <tr><th>Ghi chú</th><td colspan="5">${esc(h.ghiChu) || '—'}</td></tr></tbody></table>
            <div class="tieu-de-phu">Dữ liệu gói tin</div><pre class="khoi-json">${esc(JSON.stringify(h.goiTin, null, 2))}</pre>`;
        UI.mo('ppXemHoSo');
    }

    /* ================================================================ MH09 - Kết quả thực hiện API */
    const luoiKqTN = UI.luoi({
        bang: '#bangKqTiepNhan', kichThuoc: 20, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.',
        cot: [{ hien: (d, stt) => stt }, { hien: d => `${esc(tenDT(d.dt))}<span class="dong-phu">${esc(d.dt)}</span>` }, { hien: d => `${esc(d.api)} - ${esc(tenApi(d.api))}` },
            { hien: d => `<span class="canh-phai">${d.cho}</span>` }, { hien: d => `<span class="canh-phai">${d.da}</span>` }, { hien: d => `<span class="canh-phai">${d.tc}</span>` }, { hien: d => `<span class="canh-phai">${d.tong}</span>` }]
    });
    const luoiKqCS = UI.luoi({
        bang: '#bangKqChiaSe', kichThuoc: 20, duLieu: [], rong: 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.',
        cot: [{ hien: (d, stt) => stt }, { hien: d => d.dt ? `${esc(tenDT(d.dt))}<span class="dong-phu">${esc(d.dt)}</span>` : '—' }, { hien: d => `<span class="duong-dan">${esc(d.path)}</span>` },
            { hien: d => `<span class="canh-phai">${d.tong}</span>` }, { hien: d => `<span class="canh-phai">${d.ok}</span>` }, { hien: d => `<span class="canh-phai">${d.loi}</span>` }, { hien: d => `<span class="canh-phai">${d.ms} ms</span>` }]
    });
    function datKqMacDinh() { const tu = $('#kqTu'), den = $('#kqDen'); [[tu, ngayStr(truNgay(29))], [den, ngayStr(HOM_NAY)]].forEach(([el, v]) => { if (el._flatpickr) el._flatpickr.setDate(v, false, 'd/m/Y'); el.value = v; UI.xoaLoi(el); }); }
    function veKetQua() {
        const tu = $('#kqTu'), den = $('#kqDen');
        if (!kiemKhoangNgay(tu, den)) return;
        const a = tu.value ? soNgay(tu.value) : -Infinity, b = den.value ? soNgay(den.value) : Infinity;
        const nhom = {};
        HO_SO.filter(h => soNgay(h.nhan) >= a && soNgay(h.nhan) <= b).forEach(h => {
            const k = h.dt + '|' + h.api, x = nhom[k] || (nhom[k] = { dt: h.dt, api: h.api, cho: 0, da: 0, tc: 0, tong: 0 });
            x.tong++; if (h.tt === 'Chờ xử lý') x.cho++; else if (h.tt === 'Đã tiếp nhận') x.da++; else x.tc++;
        });
        luoiKqTN.datDuLieu(Object.values(nhom).sort((p, q) => q.tong - p.tong));
        luoiKqCS.datDuLieu(KQ_CHIA_SE_NGAY.map(r => { const ng = r.ngay.filter(x => x.n >= a && x.n <= b), tong = ng.reduce((s, x) => s + x.tong, 0), loi = ng.reduce((s, x) => s + x.loi, 0); return { dt: r.dt, path: r.path, tong, loi, ok: tong - loi, ms: r.ms }; })
            .filter(r => r.tong > 0).sort((p, q) => q.tong - p.tong));
    }
    $('#kqTim').onclick = veKetQua;
    $('#kqXoaLoc').onclick = () => { datKqMacDinh(); veKetQua(); };

    /* ------------------------------------------------------------ Khởi động */
    timDoiTac(); timApiDs(); timHoSo();
    setTimeout(() => { datKqMacDinh(); chonTab((location.hash || '').replace('#', '') || 'doiTac'); }, 0);
    // Hàm hỗ trợ chụp ảnh SRS (srs_tu_ui.py): mở tab, popup theo mã
    window.KNCS = {
        tab: chonTab, themDoiTac: () => moFormDT(null), suaDoiTac: ma => moFormDT(timDT(ma)), xemDoiTac: ma => xemDT(timDT(ma)),
        themApi: () => moFormApi(null), suaApi: ma => moFormApi(timApi(ma)), xemApi: ma => xemApi(timApi(ma)), xemHoSo: i => xemHS(HO_SO[i || 0]),
        datLai: () => { try { localStorage.removeItem(KHOA_LUU); } catch (e) { /* bỏ qua */ } location.reload(); }
    };
})();
