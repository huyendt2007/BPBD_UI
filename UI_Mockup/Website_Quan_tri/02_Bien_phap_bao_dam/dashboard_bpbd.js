/* Dashboard trực quan về đăng ký biện pháp bảo đảm (mockup, số liệu giả lập).
   Chọn màn hình bằng ?module=. Mọi màn hình tính từ một nguồn: danh sách từng phiếu, từng yêu cầu, từng mã số sinh một lần
   với hạt giống cố định, nên cùng điều kiện lọc thì cùng chỉ tiêu ra cùng con số trên mọi màn hình. */
'use strict';
// ===================== Danh mục =====================
const YEARS = [2022, 2023, 2024, 2025, 2026], CUR_YEAR = 2026;
const g1 = (ten, ngan) => ({ ten, ngan: ngan || ten });
const CHU = 'ABCDEGHKLMNPQRSTUVXY'.split('');
// Tổ chức, cá nhân giả lập: 84 tổ chức, 240 cá nhân, 24 cơ quan, người có thẩm quyền
const KH = [];
[['Ngân hàng TMCP', 14, 100], ['Công ty Tài chính', 8, 42], ['Công ty Cho thuê tài chính', 6, 26], ['Quỹ tín dụng nhân dân', 12, 7], ['Công ty cổ phần', 20, 4], ['Công ty TNHH', 20, 3], ['Hợp tác xã', 4, 2]]
    .forEach(([n, sl, w]) => { for (let i = 0; i < sl; i++) KH.push({ ten: `${n} ${CHU[i]}`, loai: 0, w: w / Math.pow(i + 1, 0.55) }); });
const SO_TO_CHUC = KH.length;
['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô', 'Dương', 'Lý'].forEach((ho, h) => ['Văn', 'Thị'].forEach((dem, d) => 'ABCDGHKLMN'.split('').forEach((c, i) => KH.push({ ten: `${ho} ${dem} ${c}`, loai: 1, w: 1 / Math.pow(1 + ((h * 7 + d * 5 + i * 3) % 40), 0.5) }))));
const SO_KHACH = KH.length;
[['Tòa án nhân dân', 5, 9], ['Viện kiểm sát nhân dân', 3, 4], ['Cơ quan Công an', 4, 8], ['Cơ quan Thi hành án dân sự', 6, 11]].forEach(([n, sl, w]) => { for (let i = 0; i < sl; i++) KH.push({ ten: `${n} ${CHU[i]}`, loai: 0, w: w / (i + 1), cq: 1 }); });
['Nguyễn Văn P', 'Trần Thị Q', 'Lê Văn S', 'Phạm Thị T', 'Hoàng Văn V', 'Vũ Thị X'].forEach((t, i) => KH.push({ ten: `Chấp hành viên ${t}`, loai: 1, w: 3 / (i + 1), cq: 1 }));
const SO_CQ = KH.length - SO_KHACH;
KH.forEach((k, i) => {
    const s = String(i + 1);
    k.giayTo = k.cq ? '-' : k.loai ? 'CCCD\u00a0' + s.padStart(12, '0') : 'MST\u00a0' + s.padStart(10, '0');
    k.maSo = k.cq ? 'CQ-' + s.padStart(6, '0') : !k.loai ? 'TX-' + s.padStart(6, '0') : i % 4 === 0 ? 'TX-' + s.padStart(6, '0') : '-';
    k.diaChi = `Số ${(i * 7) % 180 + 1}, đường ${CHU[i % 20]}, phường ${CHU[(i * 3) % 20]}, ${['thành phố Hà Nội', 'thành phố Đà Nẵng', 'Thành phố Hồ Chí Minh'][i % 3]}`;
});
const KH_LOAI = Uint8Array.from(KH, k => k.loai), KH_CQ = Uint16Array.from(KH, (k, i) => k.cq ? i - SO_KHACH : 65535), QUY = Uint8Array.from({ length: 12 }, (_, i) => Math.floor(i / 3));

const TT_TEN = [['Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội', 'Trung tâm tại thành phố Hà Nội'], ['Trung tâm Đăng ký giao dịch, tài sản tại thành phố Đà Nẵng', 'Trung tâm tại thành phố Đà Nẵng'], ['Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh', 'Trung tâm tại Thành phố Hồ Chí Minh']];
// Chiều phân tích: ten là nhãn «Xem theo», gt là các giá trị theo danh mục, khac là tên phần gộp khi biểu đồ tròn không vẽ hết
const CHIEU = {
    thang: { ten: 'Tháng', gt: Array.from({ length: 12 }, (_, i) => g1(`Tháng ${i + 1}`)), khac: 'Các tháng khác', tg: true },
    quy: { ten: 'Quý', gt: [1, 2, 3, 4].map(i => g1(`Quý ${i}`)), khac: 'Các quý khác', tg: true },
    nam: { ten: 'Năm', gt: YEARS.map(y => g1(String(y), `Năm ${y}`)), khac: 'Các năm khác', tg: true },
    tt: { ten: 'Đơn vị giải quyết', gt: TT_TEN.map(x => g1(...x)), khac: 'Các đơn vị khác' },
    loai: { ten: 'Loại đăng ký', gt: [g1('Đăng ký lần đầu'), g1('Đăng ký thay đổi'), g1('Xóa đăng ký'), g1('Văn bản thông báo xử lý tài sản')], khac: 'Các loại khác' },
    nguon: { ten: 'Nguồn tiếp nhận', gt: [g1('Trực tuyến'), g1('Dịch vụ công'), g1('Trực tiếp')], khac: 'Các nguồn khác' },
    kq: { ten: 'Kết quả giải quyết', gt: [g1('Đã đăng ký'), g1('Bị từ chối'), g1('Đang giải quyết')], gtCC: [g1('Đã cung cấp'), g1('Bị từ chối'), g1('Đang giải quyết')], khac: 'Khác' },
    nyc: { ten: 'Loại người yêu cầu', gt: [g1('Tổ chức'), g1('Cá nhân')], khac: 'Khác' },
    kh: { ten: 'Tổ chức, cá nhân', gt: KH.map(k => g1(k.ten)), khac: 'Các tổ chức, cá nhân khác' },
    bp: { ten: 'Loại hình biện pháp bảo đảm, hợp đồng', gt: [g1('Thế chấp tài sản'), g1('Cầm cố tài sản'), g1('Bảo lưu quyền sở hữu'), g1('Hợp đồng thuê tài sản'), g1('Hợp đồng cho thuê tài chính'), g1('Hợp đồng chuyển giao quyền đòi nợ')], khac: 'Các loại hình khác' },
    taiSan: { ten: 'Loại tài sản bảo đảm', gt: [
        g1('Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)', 'PTGT cơ giới có số khung'),
        g1('Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt', 'Tàu cá, phương tiện thủy, đường sắt'),
        g1('Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản', 'Quyền tài sản'),
        g1('Cây hằng năm, công trình tạm'),
        g1('Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ', 'Hàng hóa luân chuyển, kho hàng'),
        g1('Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung', 'Chứng khoán chuyển thành không đăng ký tập trung'),
        g1('Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)', 'Động sản khác')], khac: 'Các loại tài sản khác', bangNgan: true },
    tieuChi: { ten: 'Tiêu chí tìm kiếm', gt: [g1('Số đăng ký'), g1('Bên bảo đảm'), g1('Số khung')], khac: 'Khác' },
    maSo: { ten: 'Mã số sử dụng CSDL', gt: [g1('Sử dụng thường xuyên'), g1('Sử dụng một lần'), g1('Cơ quan'), g1('Không có mã số')], khac: 'Khác' },
    dtq: { ten: 'Đối tượng yêu cầu', gt: [g1('Cơ quan có thẩm quyền'), g1('Người có thẩm quyền')], khac: 'Khác' },
    cq: { ten: 'Cơ quan, người yêu cầu', gt: KH.slice(SO_KHACH).map(k => g1(k.ten)), khac: 'Các cơ quan, người yêu cầu khác' },
    loaiPhi: { ten: 'Loại phí', gt: [g1('Phí đăng ký lần đầu'), g1('Phí đăng ký thay đổi'), g1('Phí đăng ký văn bản thông báo xử lý tài sản', 'Phí đăng ký VB thông báo xử lý tài sản'), g1('Phí cung cấp thông tin'), g1('Phí cấp bản sao văn bản chứng nhận', 'Phí cấp bản sao VB chứng nhận')], khac: 'Các loại phí khác' },
    hinhThuc: { ten: 'Hình thức thu', gt: [g1('Thanh toán trực tuyến'), g1('Chuyển khoản'), g1('Tiền mặt')], khac: 'Khác' },
    nguoiNop: { ten: 'Người nộp phí', gt: [g1('Tổ chức'), g1('Cá nhân')], khac: 'Khác' },
    loaiVb: { ten: 'Loại văn bản chứng nhận', gt: [g1('Văn bản chứng nhận đăng ký lần đầu', 'Đăng ký lần đầu'), g1('Văn bản chứng nhận đăng ký thay đổi', 'Đăng ký thay đổi'), g1('Văn bản chứng nhận xóa đăng ký', 'Xóa đăng ký'), g1('Văn bản chứng nhận đăng ký văn bản thông báo xử lý tài sản', 'Đăng ký VB thông báo xử lý tài sản')], khac: 'Khác' },
    hinhThucVb: { ten: 'Hình thức văn bản', gt: [g1('Bản điện tử'), g1('Bản giấy')], khac: 'Khác' },
    doiTuong: { ten: 'Loại đối tượng', gt: [g1('Cơ quan có thẩm quyền'), g1('Tổ chức'), g1('Cá nhân')], khac: 'Khác' },
    loaiMa: { ten: 'Loại mã số CSDL', gt: [g1('Sử dụng thường xuyên'), g1('Sử dụng một lần')], khac: 'Khác' },
    trangThai: { ten: 'Trạng thái mã số', gt: [g1('Hoạt động'), g1('Hết hạn'), g1('Khóa'), g1('Ngưng sử dụng')], khac: 'Khác' }
};
const gtChieu = (d, so) => (so === 'CC' || so === 'CQ') && CHIEU[d].gtCC || CHIEU[d].gt;
// Nguồn số liệu: mỗi chiều đọc từ cột nào (kèm bảng đổi), phan là các chiều được đếm thành cột của bảng số liệu
const TG = { thang: ['m'], quy: ['m', QUY], nam: ['y'], tt: ['tt'] };
const COT_CC = { ...TG, tieuChi: ['tc'], nguon: ['nguon'], kq: ['kq'], nyc: ['kh', KH_LOAI], kh: ['kh'], maSo: ['ms'] };
const FACT = {
    DK: { ten: 'Đăng ký biện pháp bảo đảm', donVi: 'Phiếu', cot: { ...TG, loai: ['loai'], nguon: ['nguon'], kq: ['kq'], nyc: ['kh', KH_LOAI], kh: ['kh'], bp: ['bp'], taiSan: ['ts'] }, phan: ['loai', 'nguon', 'kq'] },
    CC: { ten: 'Cung cấp thông tin', donVi: 'Phiếu', cot: COT_CC, phan: ['tieuChi', 'nguon', 'kq'] },
    CQ: { ten: 'Cung cấp thông tin cho cơ quan, người có thẩm quyền', donVi: 'Phiếu', cot: { ...TG, tieuChi: ['tc'], nguon: ['nguon'], kq: ['kq'], dtq: ['kh', KH_LOAI], cq: ['kh', KH_CQ] }, phan: ['tieuChi', 'nguon', 'kq'] },
    PHI: { ten: 'Thu phí đăng ký, cung cấp thông tin', donVi: 'Hồ sơ', tien: true, cot: { ...TG, loaiPhi: ['lp'], hinhThuc: ['ht'], nguoiNop: ['kh', KH_LOAI] }, phan: ['loaiPhi', 'hinhThuc'] },
    VB: { ten: 'Cấp văn bản chứng nhận', donVi: 'Văn bản', cot: { ...TG, loaiVb: ['loai'], hinhThucVb: ['hv'], nguon: ['nguon'], kh: ['kh'] }, phan: ['loaiVb', 'hinhThucVb', 'nguon'] },
    MS: { ten: 'Cấp mã số sử dụng CSDL', donVi: 'Mã số', tien: true, cot: { ...TG, doiTuong: ['dt'], loaiMa: ['lm'], trangThai: ['st'] }, phan: ['doiTuong', 'loaiMa', 'trangThai'] }
};

// ===================== Số liệu giả lập =====================
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const MUC_PHI = [80000, 60000, 0, 30000], PHI_CC = 15000, PHI_BS_GIAY = 25000, PHI_BS_DT = 50000, PHI_TX = 300000, PHI_1L = 20000;
const MUA = [0.90, 0.62, 0.99, 0.94, 1.01, 1.07, 1.02, 0.97, 1.06, 1.12, 1.17, 1.26];   // mức cao thấp theo tháng: thấp dịp Tết, cao cuối năm
function sinhSoLieu() {
    const R = rng(20261231);
    const bang = w => { const t = w.reduce((a, b) => a + b, 0); let s = 0; return Float64Array.from(w, x => (s += x / t)); };
    const rut = c => { const r = R(), n = c.length - 1; let i = 0; while (i < n && r >= c[i]) i++; return i; };
    const rutLon = c => { const r = R(); let a = 0, b = c.length - 1; while (a < b) { const g = a + b >> 1; if (r < c[g]) b = g; else a = g + 1; } return a; };
    const taoCot = (n, ten) => Object.fromEntries(ten.map(t => [t, t === 'kh' ? new Uint16Array(n) : t === 'tien' ? new Uint32Array(n) : new Uint8Array(n)]));
    const chia = nam => { const o = []; nam.forEach((n, y) => MUA.forEach((k, m) => o.push([y, m, Math.round(n / 12.13 * k * (0.96 + R() * 0.08))]))); return o; };   // số bản ghi từng tháng
    const wTC = KH.slice(0, SO_TO_CHUC).map(k => k.w * (0.8 + R() * 0.45)), cTC = bang(wTC), cCN = bang(KH.slice(SO_TO_CHUC, SO_KHACH).map(k => k.w)), cCQ = bang(KH.slice(SO_KHACH).map(k => k.w));
    const cTT = bang([0.45, 0.17, 0.38]), cNguon = YEARS.map((_, y) => bang([0.58 + y * 0.03, 0.07 + y * 0.022, 0.35 - y * 0.052]));
    const cLoai = bang([0.55, 0.21, 0.20, 0.04]), cBP = bang([0.83, 0.02, 0.025, 0.02, 0.07, 0.035]), cTS = bang([0.56, 0.05, 0.13, 0.03, 0.10, 0.01, 0.12]);
    const cHT = [bang([0.78, 0.22, 0]), bang([0.96, 0.04, 0]), bang([0, 0.42, 0.58])];
    const dang = (y, m, p) => y === 4 && m === 11 ? p : y === 4 && m === 10 ? p * 0.07 : 0;   // chỉ phiếu tiếp nhận gần đây còn đang giải quyết
    const tao = (nam, ten, ghi) => {
        const th = chia(nam), n = th.reduce((s, x) => s + x[2], 0), f = { n, ...taoCot(n, ['y', 'm', ...ten]), dau: new Uint32Array(61) };
        let i = 0; th.forEach(([y, m, sl], t) => { f.dau[t] = i; for (let j = 0; j < sl; j++, i++) { f.y[i] = y; f.m[i] = m; ghi(f, i, y, m); } }); f.dau[60] = i; return f;
    };
    const DK = tao([61800, 68300, 74600, 83100, 91500], ['tt', 'loai', 'nguon', 'kq', 'kh', 'bp', 'ts', 'hv', 'ht'], (f, i, y, m) => {
        f.tt[i] = rut(cTT); f.loai[i] = rut(cLoai); const ng = f.nguon[i] = rut(cNguon[y]);
        const p = dang(y, m, 0.085), r = R(); f.kq[i] = r < p ? 2 : r < p + [0.034, 0.028, 0.066][ng] ? 1 : 0;
        f.kh[i] = R() < 0.89 ? rutLon(cTC) : SO_TO_CHUC + rutLon(cCN);
        f.bp[i] = rut(cBP); f.ts[i] = rut(cTS); f.hv[i] = R() < [0.98, 0.99, 0.24][ng] ? 0 : 1; f.ht[i] = rut(cHT[ng]);
    });
    const cTcCC = bang([0.30, 0.33, 0.37]), cMsTC = bang([0.82, 0.06, 0, 0.12]), cMsCN = bang([0.24, 0.46, 0, 0.30]), cNgCC = bang([0.80, 0.07, 0.13]), cNgCQ = bang([0.60, 0.06, 0.34]);
    const CC = tao([40700, 46100, 51900, 58400, 65800], ['tt', 'tc', 'nguon', 'kq', 'kh', 'ms', 'ht'], (f, i, y, m) => {
        const l = R(), cq = l < 0.12, k = cq ? SO_KHACH + rutLon(cCQ) : l < 0.74 ? rutLon(cTC) : SO_TO_CHUC + rutLon(cCN);
        f.tt[i] = rut(cTT); f.tc[i] = rut(cTcCC); const ng = f.nguon[i] = rut(cq ? cNgCQ : cNgCC); f.kh[i] = k;
        const p = dang(y, m, 0.022), r = R(); f.kq[i] = r < p ? 2 : r < p + 0.021 ? 1 : 0;
        f.ms[i] = cq ? 2 : rut(KH_LOAI[k] ? cMsCN : cMsTC); f.ht[i] = rut(cHT[ng]);
    });
    const BS = tao([3100, 3400, 3800, 4300, 4700], ['tt', 'kh', 'ht', 'tien'], (f, i, y) => {   // yêu cầu cấp bản sao văn bản chứng nhận
        f.tt[i] = rut(cTT); f.kh[i] = R() < 0.7 ? rutLon(cTC) : SO_TO_CHUC + rutLon(cCN); f.ht[i] = rut(cHT[rut(cNguon[y])]);
        f.tien[i] = R() < 0.55 ? PHI_BS_DT : PHI_BS_GIAY * (1 + Math.floor(R() * 3));
    });
    const MS = tao([1380, 1530, 1720, 1960, 2240], ['tt', 'dt', 'lm', 'st', 'tien'], (f, i, y, m) => {
        const d = R(); f.tt[i] = rut(cTT); const dt = f.dt[i] = d < 0.03 ? 0 : d < 0.42 ? 1 : 2, lm = f.lm[i] = dt === 0 ? 0 : R() < (dt === 1 ? 0.8 : 0.3) ? 0 : 1, r = R();
        f.st[i] = dt === 0 ? (r < 0.95 ? 0 : r < 0.98 ? 2 : 3) : lm === 0 ? (y < 4 ? (r < 0.94 ? 1 : 3) : r < 0.96 ? 0 : r < 0.98 ? 2 : 3) : (r < (y < 4 ? 0.04 : 0.15) ? 0 : r < 0.98 ? 1 : 3);
        f.tien[i] = dt === 0 ? 0 : lm === 0 ? (m < 6 ? PHI_TX : PHI_TX / 2) : PHI_1L;
    });
    return { DK, CC, BS, MS };
}
const GOC = sinhSoLieu(), DA_SUY = {};
// Các nguồn suy ra từ nguồn gốc: yêu cầu của cơ quan, người có thẩm quyền; văn bản chứng nhận của phiếu Đã đăng ký; khoản phí của từng phiếu
function loc1(f, dk, ten) { const v = []; for (let i = 0; i < f.n; i++) if (dk(i)) v.push(i); const o = { n: v.length, goc: v }; ten.forEach(t => { o[t] = f[t].constructor.from(v, i => f[t][i]); }); return o; }
function nguonSo(so) {
    if (GOC[so]) return GOC[so];
    if (DA_SUY[so]) return DA_SUY[so];
    const { DK, CC, BS } = GOC;
    if (so === 'CQ') return DA_SUY.CQ = loc1(CC, i => CC.ms[i] === 2, ['y', 'm', 'tt', 'tc', 'nguon', 'kq', 'kh', 'ms']);
    if (so === 'VB') return DA_SUY.VB = loc1(DK, i => DK.kq[i] === 0, ['y', 'm', 'tt', 'loai', 'hv', 'nguon', 'kh']);
    const max = DK.n + CC.n + BS.n, o = { n: 0, y: new Uint8Array(max), m: new Uint8Array(max), tt: new Uint8Array(max), lp: new Uint8Array(max), ht: new Uint8Array(max), kh: new Uint16Array(max), tien: new Uint32Array(max) };
    const them = (f, i, lp, tien) => { const k = o.n++; o.y[k] = f.y[i]; o.m[k] = f.m[i]; o.tt[k] = f.tt[i]; o.lp[k] = lp; o.ht[k] = f.ht[i]; o.kh[k] = f.kh[i]; o.tien[k] = tien; };
    for (let i = 0; i < DK.n; i++) if (DK.loai[i] !== 2) them(DK, i, [0, 1, 0, 2][DK.loai[i]], MUC_PHI[DK.loai[i]]);   // danh sách loại phí của báo cáo thu phí không có phí xóa đăng ký
    for (let i = 0; i < CC.n; i++) if (CC.ms[i] !== 2 && CC.kq[i] !== 1) them(CC, i, 3, PHI_CC);   // cơ quan, yêu cầu bị từ chối: 0 đồng
    for (let i = 0; i < BS.n; i++) them(BS, i, 4, BS.tien[i]);
    return DA_SUY.PHI = o;
}
// Cộng số liệu: loc là các giá trị được chọn của từng chiều (không có là lấy tất cả), chieu là chiều chia nhóm (không có là cộng chung)
const NHO = new Map();
function gom(so, loc, chieu) {
    const khoa = `${so}|${chieu || ''}|${JSON.stringify(loc)}`; if (NHO.has(khoa)) return NHO.get(khoa);
    const f = nguonSo(so), sp = FACT[so], n = f.n, dk = [];
    Object.keys(loc).forEach(d => {
        if (loc[d] === undefined) return; if (!sp.cot[d]) throw new Error(`Nguồn ${so} không có chiều ${d}`);
        const [c, m] = sp.cot[d], chon = new Uint8Array(CHIEU[d].gt.length); loc[d].forEach(i => { chon[i] = 1; });
        dk.push([f[c], m ? Uint8Array.from(m, v => chon[v] || 0) : chon]);
    });
    const [gc, gm] = chieu ? sp.cot[chieu] : [], G = chieu ? CHIEU[chieu].gt.length : 1, gcot = gc && f[gc];
    const tong = new Float64Array(G), tien = new Float64Array(G), ft = sp.tien && f.tien;
    const ph = sp.phan.map(d => { const [c, m] = sp.cot[d], s = CHIEU[d].gt.length; return { d, c: f[c], m, s, a: new Float64Array(G * s), t: new Float64Array(ft ? G * s : 0) }; });
    lap: for (let i = 0; i < n; i++) {
        for (let j = 0; j < dk.length; j++) if (!dk[j][1][dk[j][0][i]]) continue lap;
        const g = gcot ? (gm ? gm[gcot[i]] : gcot[i]) : 0, t = ft ? ft[i] : 0; tong[g]++; tien[g] += t;
        for (let j = 0; j < ph.length; j++) { const p = ph[j], v = g * p.s + p.c[i]; p.a[v]++; if (ft) p.t[v] += t; }
    }
    const kq = { tong, tien, phan: Object.fromEntries(ph.map(p => [p.d, p])) }; if (NHO.size > 400) NHO.clear(); NHO.set(khoa, kq); return kq;
}
// Mã chỉ tiêu: <nguồn>.tong | <nguồn>.tien | <nguồn>.<chiều>.<thứ tự> | <nguồn>.tien.<chiều>.<thứ tự>
function lay(r, ma, g = 0) { const p = ma.split('.'); if (p.length === 2) return r[p[1]][g]; const t = p[1] === 'tien', x = r.phan[t ? p[2] : p[1]], i = +p[p.length - 1]; return (t ? x.t : x.a)[g * x.s + i]; }

// ===================== Chỉ tiêu =====================
const CT = {};
const ct1 = (ma, ten, ngan) => { const p = ma.split('.'); CT[ma] = { ma, so: p[0], ten, ngan: ngan || ten, tien: p[1] === 'tien', chieu: p.length > 2 ? p[p.length - 2] : '', donVi: p[1] === 'tien' ? 'Đồng' : FACT[p[0]].donVi }; };
const ctDs = (goc, ds) => ds.forEach((x, i) => ct1(`${goc}.${i}`, ...(Array.isArray(x) ? x : [x])));
ct1('DK.tong', 'Tổng số phiếu đăng ký tiếp nhận', 'Phiếu đăng ký tiếp nhận');
ctDs('DK.loai', ['Số phiếu đăng ký lần đầu', 'Số phiếu đăng ký thay đổi', 'Số phiếu xóa đăng ký', 'Số phiếu đăng ký văn bản thông báo xử lý tài sản']);
ctDs('DK.nguon', ['Số phiếu đăng ký nộp trực tuyến', 'Số phiếu đăng ký nộp qua Dịch vụ công', 'Số phiếu đăng ký nộp trực tiếp']);
ctDs('DK.kq', ['Số phiếu đã đăng ký', 'Số phiếu đăng ký bị từ chối', 'Số phiếu đăng ký đang giải quyết']);
[['CC', ''], ['CQ', ' của cơ quan, người có thẩm quyền']].forEach(([s, duoi]) => {
    ct1(`${s}.tong`, `Tổng số phiếu yêu cầu cung cấp thông tin${duoi}`, 'Phiếu yêu cầu cung cấp thông tin');
    ctDs(`${s}.tieuChi`, ['số đăng ký', 'bên bảo đảm', 'số khung'].map(x => `Số phiếu yêu cầu tìm theo ${x}${duoi}`));
    ctDs(`${s}.nguon`, ['trực tuyến', 'qua Dịch vụ công', 'trực tiếp'].map(x => `Số phiếu yêu cầu nộp ${x}${duoi}`));
    ctDs(`${s}.kq`, ['đã cung cấp thông tin', 'bị từ chối', 'đang giải quyết'].map(x => `Số phiếu yêu cầu ${x}${duoi}`));
});
ct1('PHI.tien', 'Số tiền phí đã thu'); ct1('PHI.tong', 'Số hồ sơ thu phí');
ctDs('PHI.tien.loaiPhi', CHIEU.loaiPhi.gt.map(x => `Số tiền ${x.ten.charAt(0).toLowerCase() + x.ten.slice(1)}`));
ctDs('PHI.tien.hinhThuc', CHIEU.hinhThuc.gt.map(x => `Số tiền phí thu bằng ${x.ten.charAt(0).toLowerCase() + x.ten.slice(1)}`));
ct1('MS.tong', 'Số mã số sử dụng CSDL đã cấp', 'Mã số đã cấp'); ctDs('MS.doiTuong', ['cơ quan có thẩm quyền', 'tổ chức', 'cá nhân'].map(x => `Số mã số đã cấp cho ${x}`));
ctDs('MS.loaiMa', ['Số mã số sử dụng thường xuyên đã cấp', 'Số mã số sử dụng một lần đã cấp']); ctDs('MS.trangThai', CHIEU.trangThai.gt.map(x => `Số mã số ở trạng thái ${x.ten}`)); ct1('MS.tien', 'Số tiền phí cấp mã số đã thu');
ct1('VB.tong', 'Số văn bản chứng nhận đã cấp', 'Văn bản chứng nhận đã cấp'); ctDs('VB.loaiVb', CHIEU.loaiVb.gt.map(x => `Số ${x.ten.charAt(0).toLowerCase() + x.ten.slice(1)}`)); ctDs('VB.hinhThucVb', ['Số văn bản chứng nhận bản điện tử', 'Số văn bản chứng nhận bản giấy']);
// Chỉ tiêu của nội dung «Đăng ký và cung cấp thông tin»: vẽ hai nguồn cạnh nhau
const CHUNG = 'CHUNG', TEN_HAI = ['Phiếu đăng ký', 'Phiếu yêu cầu cung cấp thông tin'];
const CT_CHUNG = { 'CHUNG.tong': ['Tổng số phiếu tiếp nhận', 'DK.tong', 'CC.tong'], 'CHUNG.xong': ['Số phiếu đã đăng ký, đã cung cấp thông tin', 'DK.kq.0', 'CC.kq.0'], 'CHUNG.tuchoi': ['Số phiếu bị từ chối', 'DK.kq.1', 'CC.kq.1'], 'CHUNG.dang': ['Số phiếu đang giải quyết', 'DK.kq.2', 'CC.kq.2'] };
const soCua = ma => ma.split('.')[0], tenNd = so => so === CHUNG ? 'Đăng ký và cung cấp thông tin' : FACT[so].ten;
const ctCua = ma => CT_CHUNG[ma] ? { ten: CT_CHUNG[ma][0], donVi: 'Phiếu', day: [1, 2].map(i => [TEN_HAI[i - 1], CT_CHUNG[ma][i]]) } : { ...CT[ma], day: [[CT[ma].ngan, ma]] };
const coChieu = (so, d) => so === CHUNG ? !!CHIEU[d].tg : !!FACT[so].cot[d];
// Chỉ tiêu chọn được khi xem theo chiều d; bỏ chỉ tiêu chia theo chính chiều đó hoặc theo chiều đang lọc một giá trị
const dsChiTieu = (so, d, loc = {}) => so === CHUNG ? Object.keys(CT_CHUNG) : Object.keys(CT).filter(k => CT[k].so === so && (!CT[k].chieu || CT[k].chieu !== d && !loc[CT[k].chieu]));

// ===================== Màn hình và cấu hình hiển thị =====================
const SCREENS = {
    tong_quan: { title: 'Màn hình trực quan thông tin chung về đăng ký BPBĐ', icon: 'fa-gauge-high' },
    cau_hinh: { title: 'Cấu hình lựa chọn hình thức hiển thị', icon: 'fa-sliders' },
    pt_thoi_gian: { title: 'Phân tích tình hình chung đăng ký, cung cấp thông tin theo thời gian', icon: 'fa-chart-line' },
    pt_dang_ky: { title: 'Phân tích tình hình đăng ký, cung cấp thông tin', icon: 'fa-magnifying-glass-chart' },
    pt_thu_phi: { title: 'Phân tích tình hình thu phí đăng ký, cung cấp thông tin', icon: 'fa-sack-dollar' },
    pt_cung_cap: { title: 'Phân tích tình hình cung cấp thông tin cho cơ quan, người có thẩm quyền', icon: 'fa-building-columns' },
    pt_ma_so: { title: 'Phân tích tình hình cấp mã số sử dụng CSDL', icon: 'fa-key' },
    pt_nguoi_dung: { title: 'Phân tích thống kê số lượng hồ sơ theo người dùng', icon: 'fa-users' },
    pt_tai_san: { title: 'Phân tích thống kê số lượng hồ sơ theo loại tài sản bảo đảm', icon: 'fa-car-side' },
    top10: { title: 'Danh sách tổ chức, cá nhân có số lượng hồ sơ đăng ký nhiều nhất (TOP 10)', icon: 'fa-ranking-star' },
    bc_dang_ky: { title: 'Báo cáo về đăng ký BPBĐ dạng biểu đồ', icon: 'fa-chart-column' },
    bc_chung_nhan: { title: 'Báo cáo về cấp văn bản chứng nhận dạng biểu đồ', icon: 'fa-certificate' }
};
// Màn phân tích: nội dung thống kê, chiều «Xem theo», trường lọc thêm; phần tử đầu là mặc định
const PT = {
    pt_thoi_gian: { [CHUNG]: { chieu: ['thang', 'quy', 'nam'], loc: ['tt'], ct: 'CHUNG.tong' }, DK: { chieu: ['thang', 'quy', 'nam'], loc: ['tt', 'loai', 'nguon'], ct: 'DK.tong' }, CC: { chieu: ['thang', 'quy', 'nam'], loc: ['tt', 'tieuChi', 'nguon'], ct: 'CC.tong' } },
    pt_dang_ky: { DK: { chieu: ['tt', 'loai', 'nguon', 'kq', 'nyc', 'bp'], loc: ['tt', 'loai', 'nguon', 'kq'], ct: 'DK.tong' }, CC: { chieu: ['tt', 'tieuChi', 'nguon', 'kq', 'nyc', 'maSo'], loc: ['tt', 'tieuChi', 'nguon', 'kq'], ct: 'CC.tong' } },
    pt_thu_phi: { PHI: { chieu: ['loaiPhi', 'hinhThuc', 'nguoiNop', 'tt', 'thang', 'quy', 'nam'], loc: ['tt', 'loaiPhi', 'hinhThuc', 'nguoiNop'], ct: 'PHI.tien' } },
    pt_cung_cap: { CQ: { chieu: ['cq', 'dtq', 'tt', 'tieuChi', 'nguon', 'kq', 'thang', 'quy', 'nam'], loc: ['tt', 'dtq', 'tieuChi', 'nguon', 'kq'], ct: 'CQ.tong' } },
    pt_ma_so: { MS: { chieu: ['doiTuong', 'loaiMa', 'trangThai', 'tt', 'thang', 'quy', 'nam'], loc: ['tt', 'doiTuong', 'loaiMa', 'trangThai'], ct: 'MS.tong' } },
    pt_nguoi_dung: { DK: { chieu: ['kh', 'nyc'], loc: ['tt', 'nyc'], ten: true, ct: 'DK.tong' }, CC: { chieu: ['kh', 'nyc'], loc: ['tt', 'nyc'], ten: true, ct: 'CC.tong' } },
    pt_tai_san: { DK: { chieu: ['taiSan'], loc: ['tt', 'taiSan', 'loai', 'nguon'], ct: 'DK.kq.0' } }
};
const NHIEU = { tt: 1, taiSan: 1 };   // trường lọc chọn được nhiều giá trị
const CHART_TYPES = [['bar', 'Biểu đồ cột', 'fa-chart-column'], ['pie', 'Biểu đồ tròn', 'fa-chart-pie'], ['line', 'Biểu đồ hình sin', 'fa-wave-square']];
const CFG_MAN = [['tong_quan', 'Màn hình trực quan thông tin chung']].concat(Object.keys(PT).map(k => [k, SCREENS[k].title]));
// Khối có sẵn: tên, Xem theo, Chỉ tiêu cố định; khối thêm mới đổi được mọi trường
const KHOI_SAN = {
    w_dien_bien: { ten: 'Diễn biến đăng ký, cung cấp thông tin theo tháng', chieu: 'thang', ct: 'CHUNG.tong' },
    w_loai: { ten: 'Phiếu đăng ký theo loại đăng ký', chieu: 'loai', ct: 'DK.tong' },
    w_don_vi: { ten: 'Phiếu đăng ký theo đơn vị giải quyết', chieu: 'tt', ct: 'DK.tong' },
    w_ket_qua: { ten: 'Kết quả giải quyết phiếu đăng ký', chieu: 'kq', ct: 'DK.tong' },
    w_nguon: { ten: 'Phiếu đăng ký theo nguồn tiếp nhận', chieu: 'nguon', ct: 'DK.tong' },
    w_phi: { ten: 'Phí đã thu theo loại phí', chieu: 'loaiPhi', ct: 'PHI.tien' },
    w_tai_san: { ten: 'Phiếu đã đăng ký theo loại tài sản bảo đảm', chieu: 'taiSan', ct: 'DK.kq.0' },
    w_top: { ten: 'Tổ chức, cá nhân có nhiều phiếu đăng ký nhất', chieu: 'kh', ct: 'DK.tong', mo: 'top10' },
    w_cung_cap: { ten: 'Cung cấp thông tin cho cơ quan, người có thẩm quyền', chieu: 'thang', ct: 'CQ.tong' },
    w_ma_so: { ten: 'Mã số sử dụng CSDL đã cấp theo loại đối tượng', chieu: 'doiTuong', ct: 'MS.tong' },
    w_chung_nhan: { ten: 'Văn bản chứng nhận đã cấp theo loại', chieu: 'loaiVb', ct: 'VB.tong' }
};
Object.keys(PT).forEach(k => { const d = Object.values(PT[k])[0]; KHOI_SAN[k] = { ten: `Biểu đồ ${SCREENS[k].title.charAt(0).toLowerCase() + SCREENS[k].title.slice(1)}`, man: k, chieu: d.chieu[0], ct: d.ct }; });
const CFG_KEY = 'bpbd_dashboard_cfg_v1';
function defaultCfg() {
    const r = (id, chart, order, status = 'Áp dụng', at = '01/12/2026 09:00') => ({ id, man: KHOI_SAN[id].man || 'tong_quan', ten: KHOI_SAN[id].ten, chieu: KHOI_SAN[id].chieu, ct: KHOI_SAN[id].ct, chart, order, status, user: 'Nguyễn Văn Quản Trị', at }), kad = 'Không áp dụng', l2 = '05/12/2026 14:20';
    return [r('w_dien_bien', 'line', 1), r('w_don_vi', 'bar', 2), r('w_loai', 'pie', 3), r('w_ket_qua', 'pie', 4), r('w_nguon', 'pie', 5), r('w_phi', 'bar', 6), r('w_tai_san', 'bar', 7), r('w_top', 'bar', 8), r('w_cung_cap', 'line', 9, kad, l2), r('w_ma_so', 'pie', 10, kad, l2), r('w_chung_nhan', 'pie', 11, kad, l2)]
        .concat(Object.keys(PT).map(k => r(k, k === 'pt_thoi_gian' ? 'line' : 'bar', 0)));
}
function loadCfg() { try { const v = JSON.parse(localStorage.getItem(CFG_KEY) || 'null'); if (Array.isArray(v) && Object.keys(KHOI_SAN).every(id => v.some(c => c.id === id))) return v; } catch (e) { /* bộ nhớ trình duyệt bị chặn: dùng cấu hình mặc định */ } const d = defaultCfg(); saveCfgStore(d); return d; }
function saveCfgStore(v) { try { localStorage.setItem(CFG_KEY, JSON.stringify(v)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ } }
let CFG = loadCfg();
const cfgOf = id => CFG.find(c => c.id === id);
const cfgKhoi = () => CFG.filter(c => c.man === 'tong_quan').sort((a, b) => a.order - b.order);

// ===================== Tiện ích =====================
const P = new URLSearchParams(location.search), MODULE = SCREENS[P.get('module')] ? P.get('module') : 'tong_quan';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => (Math.round(n) || 0).toLocaleString('vi-VN');
const pct = (a, b) => b ? (a / b * 100).toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%' : '-';
const soLieu = (n, donVi) => fmt(n) + (donVi === 'Đồng' ? ' đ' : '');
const thuong = s => s.charAt(0).toLowerCase() + s.slice(1);
const khongDau = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const p2 = n => String(n).padStart(2, '0');
const nowStr = () => { const d = new Date(); return `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const val = id => ($(id) || {}).value;
const opt = (v, l, sel) => `<option value="${esc(v)}" ${String(v) === String(sel) ? 'selected' : ''}>${esc(l)}</option>`;
const KHONG_CO = '<div class="empty">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</div>';
function showToast(t) { const el = $('toast'); $('toastText').textContent = t; el.style.display = 'flex'; clearTimeout(window.__t); window.__t = setTimeout(() => { el.style.display = 'none'; }, 2400); }
function dgLoi(el, msg) { el.classList.add('is-invalid'); el.closest('.form-group').insertAdjacentHTML('beforeend', `<div class="dg-loi">${esc(msg)}</div>`); }
function dgXoaLoi(fg) { (fg || document).querySelectorAll('.dg-loi').forEach(x => x.remove()); (fg || document).querySelectorAll('.is-invalid').forEach(x => x.classList.remove('is-invalid')); }

// ===================== Biểu đồ =====================
const CAT = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#4a3aa7', '#e34948'], XAM = '#c3c2b7';
const FONT = 'Arial, Helvetica, sans-serif', MUC = '#52514e';
if (window.Chart) { Chart.defaults.font.family = FONT; Chart.defaults.font.size = 12; Chart.defaults.color = MUC; }
const charts = {};
const doChu = (() => { const c = document.createElement('canvas').getContext('2d'); c.font = `12px ${FONT}`; return t => c.measureText(t).width; })();
function xuongDong(t, rong) { const o = []; let d = ''; String(t).split(' ').forEach(w => { const s = d ? d + ' ' + w : w; if (d && doChu(s) > rong) { o.push(d); d = w; } else d = s; }); o.push(d); return o; }
// Ghi số ở đầu cột: biểu đồ một chỉ tiêu ghi giá trị, biểu đồ chồng ghi tổng; hết chỗ thì không ghi
const ghiSo = {
    id: 'ghiSo', afterDatasetsDraw(ch, _a, o) {
        if (!o || !o.bat) return; const ctx = ch.ctx, ngang = ch.options.indexAxis === 'y', ds = ch.data.datasets.map((d, i) => ({ d, i })).filter(x => ch.isDatasetVisible(x.i)); if (!ds.length || (ds.length > 1 && !o.chong)) return;
        const n = ch.data.labels.length, so = ch.data.labels.map((_, k) => ds.reduce((s, x) => s + (x.d.data[k] || 0), 0)), chu = so.map(v => soLieu(v, o.donVi));
        ctx.save(); ctx.font = `12px ${FONT}`; ctx.fillStyle = '#334155'; ctx.textBaseline = ngang ? 'middle' : 'bottom'; ctx.textAlign = ngang ? 'left' : 'center';
        if (ngang || !chu.some(t => ctx.measureText(t).width > ch.scales.x.width / n - 4)) for (let k = 0; k < n; k++) {
            const el = ch.getDatasetMeta(ds[0].i).data[k], q = ngang ? ch.scales.x.getPixelForValue(so[k]) : ch.scales.y.getPixelForValue(so[k]); if (!el) continue;
            if (ngang) ctx.fillText(chu[k], q + 6, el.y); else ctx.fillText(chu[k], el.x, q - 4);
        }
        ctx.restore();
    }
};
function chart(id, cf, moTa) { if (charts[id]) { charts[id].destroy(); delete charts[id]; } const el = $(id); if (!el || !window.Chart) return null; el.setAttribute('role', 'img'); el.setAttribute('aria-label', moTa || 'Biểu đồ'); cf.plugins = [ghiSo]; return charts[id] = new Chart(el, cf); }
const nhanGiai = { color: MUC, boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: 'rectRounded', padding: 14 };
const tip = { backgroundColor: '#ffffff', titleColor: '#0b0b0b', bodyColor: MUC, borderColor: 'rgba(11,11,11,0.12)', borderWidth: 1, padding: 10, boxPadding: 4, usePointStyle: true };
function baseOpts({ ngang, chong, legend, donVi, ghi, le }) {
    const gt = { beginAtZero: true, stacked: !!chong, grid: { color: '#e1e0d9' }, border: { display: false }, ticks: { color: '#6b6a63', precision: 0, maxRotation: 0, autoSkipPadding: 12, maxTicksLimit: ngang ? 6 : 7, callback: v => fmt(v) }, title: { display: true, text: donVi, color: '#6b6a63' } };
    const muc = { stacked: !!chong, grid: { display: false }, border: { color: '#c3c2b7' }, ticks: { color: MUC, autoSkip: false, maxRotation: 0 } };
    return {
        responsive: true, maintainAspectRatio: false, animation: { duration: 200 }, indexAxis: ngang ? 'y' : 'x', interaction: { mode: 'index', intersect: false, axis: ngang ? 'y' : 'x' }, layout: { padding: ghi ? (ngang ? { right: le || 60 } : { top: 20 }) : { top: 6, right: 8 } },
        plugins: { ghiSo: { bat: !!ghi, donVi, chong: !!chong }, legend: { display: !!legend, position: 'bottom', labels: nhanGiai }, tooltip: { ...tip, callbacks: { title: c => { const l = c.length ? c[0].chart.data.day ? c[0].chart.data.day[c[0].dataIndex] : c[0].label : ''; return xuongDong(l, 320); }, label: c => ` ${c.dataset.label}: ${soLieu(c.raw, donVi)}` } } },
        scales: ngang ? { x: gt, y: muc } : { x: muc, y: gt }
    };
}
const barDs = (label, data, color, them) => ({ label, data, backgroundColor: color, borderRadius: 4, borderSkipped: 'start', maxBarThickness: 40, categoryPercentage: 0.72, barPercentage: 0.9, ...them });
const chongDs = (label, data, color) => ({ label, data, backgroundColor: color, borderColor: '#ffffff', borderWidth: 1, maxBarThickness: 40, categoryPercentage: 0.72 });
const lineDs = (label, data, color) => ({ label, data, borderColor: color, backgroundColor: color, borderWidth: 2, tension: 0.4, cubicInterpolationMode: 'monotone', pointRadius: 4, pointHoverRadius: 6, pointBackgroundColor: color, pointBorderColor: '#ffffff', pointBorderWidth: 2 });
// Khung hẹp không đủ chỗ cho chữ «Tháng 12»: trục chỉ ghi số tháng, chữ «Tháng» chuyển xuống tên trục
const chiSoThang = (nhan, o) => o < doChu('Tháng') + 4 && nhan.every(t => /^Tháng \d+$/.test(t));
const tenTruc = (opt, ten) => { opt.scales.x.title = { display: true, text: ten, color: '#6b6a63' }; return opt; };
function veTron(id, nhan, so, mau, donVi, moTa) {
    const rong = $(id).parentNode.clientWidth, duoi = rong < 560, gioi = duoi ? rong - 60 : Math.max(200, rong * 0.46);
    const ghi = (l, v, t) => { const s = `${l}: ${soLieu(v, donVi)} (${pct(v, t)})`; return doChu(s) > gioi ? xuongDong(s, gioi) : s; };
    return chart(id, { type: 'doughnut', data: { labels: nhan, datasets: [{ data: so, backgroundColor: mau, borderColor: '#ffffff', borderWidth: 2, hoverOffset: 6 }] }, options: { responsive: true, maintainAspectRatio: false, cutout: '58%', animation: { duration: 200 }, layout: { padding: 6 },
        plugins: { legend: { position: duoi ? 'bottom' : 'right', align: duoi ? 'start' : 'center', labels: { ...nhanGiai, padding: duoi ? 8 : 12, generateLabels: ch => { const d = ch.data.datasets[0], t = d.data.reduce((a, b) => a + b, 0); return ch.data.labels.map((l, i) => ({ text: ghi(l, d.data[i], t), fillStyle: d.backgroundColor[i], strokeStyle: d.backgroundColor[i], fontColor: MUC, index: i, hidden: !ch.getDataVisibility(i), pointStyle: 'rectRounded' })); } } },
            tooltip: { ...tip, callbacks: { title: () => '', label: c => ` ${c.label}: ${soLieu(c.raw, donVi)} (${pct(c.raw, c.dataset.data.reduce((a, b) => a + b, 0))})` } } } } }, moTa);
}
function veCot(id, muc, day, donVi, { chong, rongCot, ngangHet, moTa } = {}) {
    const hop = $(id).parentNode, n = muc.length, rong = hop.clientWidth, o = (rong - (donVi === 'Đồng' ? 110 : 76)) / n - 8, soTh = !ngangHet && chiSoThang(muc.map(x => x.ngan), o), tach = muc.map(x => soTh ? [x.ngan.slice(6)] : xuongDong(x.ngan, o));
    const ngang = ngangHet || n > 12 || tach.some(d => d.length > 3 || d.some(t => doChu(t) > o + 6)), nhieu = day.length > 1;
    const ghi = !nhieu || chong, chuNgang = Math.min(210, rong * 0.32);
    const nhanNgang = ngang ? muc.map(x => xuongDong(x.ngan, chuNgang)) : [], hang = Math.max(27, ...nhanNgang.map(d => d.length * 15 + 8));   // đủ chỗ cho nhãn nhiều dòng
    if (ngang) hop.style.height = Math.max(300, n * hang + (nhieu ? 100 : 66)) + 'px'; else hop.style.height = '';
    const le = 14 + Math.max(...muc.map((_, k) => doChu(soLieu(day.reduce((s, d) => s + (chong || !nhieu ? d[1][k] : 0), 0), donVi))));
    const cf = { type: 'bar', data: { labels: ngang ? nhanNgang : tach, day: muc.map(x => x.ten), datasets: day.map(([t, v, c], i) => chong ? chongDs(t, v, c || CAT[i]) : barDs(t, v, c || CAT[i], { maxBarThickness: ngang ? 18 : rongCot || 44 })) }, options: baseOpts({ ngang, chong, legend: nhieu, donVi, ghi, le }) };
    if (soTh && !ngang) tenTruc(cf.options, 'Tháng');
    return chart(id, cf, moTa);
}
function veDuong(id, nhan, day, donVi, moTa) {
    const o = ($(id).parentNode.clientWidth - (donVi === 'Đồng' ? 110 : 76)) / nhan.length - 6;   // bề ngang của một mốc thời gian: nhãn dài hơn thì xuống dòng
    const soTh = chiSoThang(nhan, o), opt = baseOpts({ legend: true, donVi }); if (soTh) tenTruc(opt, 'Tháng');
    return chart(id, { type: 'line', data: { labels: nhan.map(t => soTh ? t.slice(6) : xuongDong(t, o)), day: nhan, datasets: day.map(([t, v, mau], i) => lineDs(t, v, mau || CAT[i % CAT.length])) }, options: opt }, moTa);
}

// ===================== Vẽ một biểu đồ theo cấu hình =====================
// A là điều kiện đang áp dụng: { nam, tu, den, ky, loc: { chiều: [thứ tự giá trị] } }, nam/tu/den ghi theo năm
const KY = [['', 'Cả năm']].concat([1, 2, 3, 4].map(i => ['q' + i, 'Quý ' + i]), Array.from({ length: 12 }, (_, i) => ['t' + (i + 1), 'Tháng ' + (i + 1)]));
const tenKy = ky => KY.find(k => k[0] === (ky || ''))[1];
const thangKy = ky => !ky ? undefined : ky[0] === 'q' ? [0, 1, 2].map(i => (+ky.slice(1) - 1) * 3 + i) : [+ky.slice(1) - 1];
const chuKy = A => (A.ky ? KY.find(k => k[0] === A.ky)[1] + ' năm ' : 'Năm ') + A.nam;
function locA(A, so, chieu) {   // điều kiện lọc của một nguồn; chiều không có ở nguồn đó thì bỏ
    const l = {}; Object.keys(A.loc || {}).forEach(d => { if (A.loc[d] !== undefined && FACT[so].cot[d]) l[d] = A.loc[d]; });
    const nams = chieu === 'nam' ? YEARS.filter(y => y >= (A.tu || YEARS[0]) && y <= (A.den || A.nam)) : [A.nam]; l.nam = nams.map(y => YEARS.indexOf(y));
    if (A.ky) l.thang = thangKy(A.ky);
    if (A.ten && FACT[so].cot.kh) { const t = khongDau(A.ten); l.kh = KH.map((k, i) => i).filter(i => khongDau(KH[i].ten).includes(t)); }
    return l;
}
// Các mục của chiều đang xem, theo thứ tự danh mục; tổ chức, cá nhân chỉ lấy mục có phát sinh
function cacMuc(chieu, so, A) {
    const s = so === CHUNG ? 'DK' : so, l = locA(A, s, chieu), gt = gtChieu(chieu, s); let ds = gt.map((x, i) => i);
    if (chieu === 'quy' && l.thang) ds = ds.filter(q => l.thang.some(m => QUY[m] === q)); else if (l[chieu]) ds = l[chieu].slice();
    if (chieu === 'kh' || chieu === 'cq') { const r = gom(s, l, chieu); ds = gt.map((x, i) => i).filter(i => r.tong[i]); }
    return ds.map(i => ({ i, ten: CHIEU[chieu].bangNgan ? gt[i].ngan : gt[i].ten, ngan: gt[i].ngan, day: gt[i].ten }));
}
const giaTri = (ma, A, chieu, i) => { const s = soCua(ma); return lay(gom(s, locA(A, s, chieu), chieu), ma, i); };
// Đường diễn biến của từng mục: 12 tháng của năm đang chọn; khi lọc theo quý hoặc tháng thì so cùng kỳ của các năm
function dienBien(ma, A, chieu, i) {
    const s = soCua(ma), l = { ...locA(A, s), [chieu]: [i] };
    if (A.ky) { l.nam = YEARS.filter(y => y <= A.nam).map(y => YEARS.indexOf(y)); const r = gom(s, l, 'nam'); return l.nam.map(y => lay(r, ma, y)); }
    const r = gom(s, l, 'thang'); return CHIEU.thang.gt.map((_, m) => lay(r, ma, m));
}
const nhanDienBien = A => A.ky ? YEARS.filter(y => y <= A.nam).map(y => 'Năm ' + y) : CHIEU.thang.gt.map(x => x.ten);
// Khối xem theo tháng (hoặc quý) mà kỳ số liệu chỉ còn một tháng (hoặc một quý, một tháng) thì so cùng kỳ của các năm
const motKy = (chieu, A) => A.ky && (chieu === 'quy' || (chieu === 'thang' && A.ky[0] === 't'));
const cungKy = ({ chieu, kieu }, A) => kieu !== 'pie' && A.ky && (motKy(chieu, A) || (kieu === 'line' && !CHIEU[chieu].tg)) ? ', cùng kỳ các năm' : '';
function veBieuDo(id, { chieu, ct, kieu }, A, { soMuc = 0, sapXep = 'lon' } = {}) {
    if (kieu !== 'pie' && motKy(chieu, A)) { chieu = 'nam'; A = { ...A, tu: YEARS[0], den: A.nam }; }
    const so = soCua(ct), d = ctCua(ct), C = CHIEU[chieu], hop = $(id).parentNode; let muc = cacMuc(chieu, so, A);
    hop.style.height = '';
    if (!muc.length) { hop.innerHTML = KHONG_CO; hop.style.height = 'auto'; return null; }
    const moTa = tieuDeBieuDo({ chieu, ct, kieu }, A), gt = (ma, m) => giaTri(ma, A, chieu, m.i);
    if (C.tg && kieu !== 'pie') { const day = d.day.map(([t, ma]) => [t, muc.map(m => gt(ma, m))]); return kieu === 'line' ? veDuong(id, muc.map(m => m.ngan), day, d.donVi, moTa) : veCot(id, muc, day, d.donVi, { moTa }); }
    // Biểu đồ tròn theo tháng, quý, năm: đủ mọi mốc, đúng thứ tự thời gian, không dồn vào mục «khác»
    if (C.tg) { const M = CAT.concat('#0b7f93', '#9c6b30', '#8fb339', '#7f7f9f'); return veTron(id, muc.map(m => m.ngan), muc.map(m => d.day.reduce((s, [, ma]) => s + gt(ma, m), 0)), muc.map((m, k) => M[k % M.length]), d.donVi, moTa); }
    const co = m => d.day.reduce((s, [, ma]) => s + gt(ma, m), 0), dai = muc.length > 5;
    const mau = (m, k) => gtChieu(chieu, so).length <= CAT.length ? CAT[m.i] : CAT[k % CAT.length];   // màu đi theo giá trị danh mục, không đổi khi lọc hoặc sắp xếp
    if (dai || chieu === 'bp') muc = muc.map(m => ({ ...m, v: co(m) })).sort((a, b) => (sapXep === 'nho' ? a.v - b.v : b.v - a.v) || a.i - b.i);
    const gioi = kieu === 'bar' ? soMuc : Math.min(soMuc || CAT.length, CAT.length), chon = gioi ? muc.slice(0, gioi) : muc;
    if (kieu === 'pie') {
        const V = chon.map(co), L = chon.map(m => m.ngan), M = chon.map(mau);
        if (chon.length < muc.length) { V.push(muc.slice(chon.length).reduce((s, m) => s + co(m), 0)); L.push(C.khac); M.push(XAM); }
        return veTron(id, L, V, M, d.donVi, moTa);
    }
    if (kieu === 'line') return veDuong(id, nhanDienBien(A), chon.map((m, k) => [m.ngan, dienBien(ct, A, chieu, m.i), mau(m, k)]), d.donVi, moTa);
    return veCot(id, chon, [[d.ten, chon.map(co)]], d.donVi, { moTa });
}
// Màn hình phân tích cung cấp thông tin cho cơ quan, người có thẩm quyền: tên chỉ tiêu bỏ phần đã nêu ở tiêu đề trang
const tenCt = ma => MODULE === 'pt_cung_cap' ? ctCua(ma).ten.replace(' của cơ quan, người có thẩm quyền', '') : ctCua(ma).ten;
function tieuDeBieuDo({ chieu, ct, kieu }, A) {
    const t = tenCt(ct), C = CHIEU[chieu], theo = `theo ${thuong(C.ten)}${chieu === 'nam' && A.ky ? ` (${thuong(tenKy(A.ky))})` : ''}`;
    if (kieu === 'pie') return `Cơ cấu ${thuong(t)} ${theo}`;
    if (kieu === 'line') return `Diễn biến ${thuong(t)} ${theo}${C.tg ? '' : A.ky ? ', cùng kỳ các năm' : ' qua các tháng'}`;
    return `${t} ${theo}`;
}

// ===================== Bảng số liệu và kết xuất =====================
// cot: [{ t, nhom, num, giua, sx }] không gồm STT; items: [{ cells, khoa }]; total: [ô]; lay(a, z): lấy từng trang cho danh sách dài
const BANG = {};
function taoBang(id, def) { BANG[id] = { sapCot: -1, sapHuong: 1, trang: 1, co: 10, phanTrang: true, ...def }; veBang(id); }
function dongBang(b) { const its = b.items.slice(); if (b.sapCot >= 0) its.sort((x, y) => { const u = x.khoa[b.sapCot], v = y.khoa[b.sapCot]; return b.sapHuong * (typeof u === 'string' ? u.localeCompare(v, 'vi') : u - v); }); return its; }
function veBang(id) {
    const b = BANG[id], n = b.lay ? b.n : b.items.length, hop = $(id); if (!n) { hop.innerHTML = KHONG_CO; return; }
    const co = b.phanTrang ? b.co : n, sl = Math.max(1, Math.ceil(n / co)); b.trang = Math.min(Math.max(1, b.trang), sl);
    const a = (b.trang - 1) * co, z = Math.min(n, a + co), ds = b.lay ? b.lay(a, z) : dongBang(b).slice(a, z), coNhom = b.cot.some(c => c.nhom), gh = i => b.ghim && i === 0 ? ' g2' : '';
    const dau = i => b.cot[i].nhom && (i === 0 || b.cot[i - 1].nhom !== b.cot[i].nhom) || (i > 0 && !b.cot[i].nhom && b.cot[i - 1].nhom) ? ' dau-nhom' : '', lop = (c, i) => `${c.num ? 'num' : c.giua ? 'giua' : ''}${c.tt ? ' cot-tt' : ''}${gh(i)}${dau(i)}`;
    const nut = (c, i) => c.sx === false || b.lay ? esc(c.t) : `<button type="button" class="th-sort" onclick="sapBang('${id}',${i})" title="Bấm để sắp xếp theo cột này"><span>${esc(c.t)}</span>${b.sapCot === i ? `<i class="fa-solid ${b.sapHuong === 1 ? 'fa-arrow-up-short-wide' : 'fa-arrow-down-wide-short'}"></i>` : ''}</button>`;
    let h1 = '', h2 = ''; const r2 = coNhom ? ' rowspan="2"' : '';
    b.cot.forEach((c, i) => { if (!c.nhom) h1 += `<th${r2} class="${lop(c, i)}">${nut(c, i)}</th>`; else { if (i === 0 || b.cot[i - 1].nhom !== c.nhom) h1 += `<th class="nhom" colspan="${b.cot.filter(x => x.nhom === c.nhom).length}">${esc(c.nhom)}</th>`; h2 += `<th class="${lop(c, i)}">${nut(c, i)}</th>`; } });
    const o = (v, i) => `<td class="${lop(b.cot[i], i)}">${v}</td>`, g = b.ghim ? ' g1' : '';
    hop.innerHTML = `<div class="table-wrap"><table class="tbl${b.ghim ? ' ghim' : ''}"><thead><tr>${b.boStt ? '' : `<th${r2} class="giua${g}">STT</th>`}${h1}</tr>${coNhom ? `<tr>${h2}</tr>` : ''}</thead><tbody>${ds.map((r, k) => `<tr>${b.boStt ? '' : `<td class="giua${g}">${a + k + 1}</td>`}${r.cells.map(o).join('')}</tr>`).join('')}${b.total ? `<tr class="total">${b.boStt ? '' : `<td class="giua${g}"></td>`}${b.total.map(o).join('')}</tr>` : ''}</tbody></table></div>`;
    if (!b.phanTrang) return;
    const nu = [], them = (t, p, on, off, ten) => nu.push(`<button type="button" ${on ? 'class="on" aria-current="page"' : ''} ${off ? 'disabled' : ''} onclick="trangBang('${id}',${p})" ${ten ? `aria-label="${ten}" title="${ten}"` : ''}>${t}</button>`), T = b.trang;
    them('<i class="fa-solid fa-angles-left"></i>', 1, false, T === 1, 'Trang đầu'); them('<i class="fa-solid fa-angle-left"></i>', T - 1, false, T === 1, 'Trang trước');
    let truoc = 0; [...new Set([1, sl, T - 1, T, T + 1])].filter(x => x >= 1 && x <= sl).sort((x, y) => x - y).forEach(x => { if (x - truoc > 1) nu.push('<span>…</span>'); them(fmt(x), x, x === T, false); truoc = x; });
    them('<i class="fa-solid fa-angle-right"></i>', T + 1, false, T === sl, 'Trang sau'); them('<i class="fa-solid fa-angles-right"></i>', sl, false, T === sl, 'Trang cuối');
    hop.insertAdjacentHTML('beforeend', `<div class="pg-bar"><label class="pg-size">Số dòng hiển thị <select onchange="coBang('${id}',this.value)">${[10, 20, 50, 100].map(x => opt(x, x, b.co)).join('')}</select></label><span>Hiển thị ${fmt(a + 1)}-${fmt(z)} trong tổng số ${fmt(n)} bản ghi</span><div class="pg-nut">${nu.join('')}</div></div>`);
}
function sapBang(id, i) { const b = BANG[id]; if (b.sapCot !== i) { b.sapCot = i; b.sapHuong = 1; } else if (b.sapHuong === 1) b.sapHuong = -1; else { b.sapCot = -1; b.sapHuong = 1; } b.trang = 1; veBang(id); }
function trangBang(id, p) { BANG[id].trang = p; veBang(id); }
function coBang(id, v) { BANG[id].co = +v; BANG[id].trang = 1; veBang(id); }
const nutExcel = id => `<button type="button" class="btn btn-excel" onclick="xuatExcel('${id}')"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</button>`;
function xuatExcel(id) {
    const b = BANG[id]; if (!b || !b.items || !b.items.length) { showToast('Không có dữ liệu để xuất Excel.'); return; }
    const strip = v => { const d = document.createElement('div'); d.innerHTML = String(v == null ? '' : v); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
    const cot = b.cot.map((c, i) => ({ ...c, i })).filter(c => !c.tt), n = cot.length + (b.boStt ? 0 : 1), f = "font-family:'Times New Roman';", nhom = cot.some(c => c.nhom), th = (t, x = '') => `<th ${x} style="${f}font-size:12pt;background:#e5e7eb;">${esc(t)}</th>`, r2 = nhom ? 'rowspan="2"' : '';
    const td = (v, c) => `<td style="${f}font-size:12pt;mso-number-format:'\\@';text-align:${c.num ? 'right' : c.giua ? 'center' : 'left'};">${esc(strip(v))}</td>`, dong = r => cot.map(c => td(r[c.i], c)).join('');
    const h1 = cot.map((c, k) => !c.nhom ? th(c.t, r2) : k && cot[k - 1].nhom === c.nhom ? '' : th(c.nhom, `colspan="${cot.filter(x => x.nhom === c.nhom).length}"`)).join(''), h2 = nhom ? `<tr>${cot.filter(c => c.nhom).map(c => th(c.t)).join('')}</tr>` : '';
    const td1 = SCREENS[MODULE].title, dau = (t, s) => `<tr><td colspan="${n}" style="${f}${s}border:none;">${esc(t)}</td></tr>`;
    const html = `<meta charset="UTF-8"><table border="1">${dau((b.tieuDe || td1).toUpperCase(), 'font-size:15pt;font-weight:bold;text-align:center;')}${dau(b.dieuKien || '', 'font-size:11pt;font-style:italic;text-align:center;')}<tr>${b.boStt ? '' : th('STT', r2)}${h1}</tr>${h2}${dongBang(b).map((r, k) => `<tr>${b.boStt ? '' : td(k + 1, { giua: 1 })}${dong(r.cells)}</tr>`).join('')}${b.total ? `<tr>${b.boStt ? '' : td('', {})}${dong(b.total)}</tr>` : ''}${dau(`Xuất ngày ${nowStr()} bởi Nguyễn Văn Cán Bộ`, 'font-size:10pt;font-style:italic;text-align:right;')}</table>`;
    const a = document.createElement('a'), d = new Date(); a.href = URL.createObjectURL(new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel;charset=utf-8' }));
    a.download = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}_${khongDau(td1).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').replace(/^./, c => c.toUpperCase())}.xls`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0); showToast('Đã kết xuất Bảng số liệu ra tệp Excel.');
}
// Các cột số của bảng số liệu theo nguồn; nhóm cột trùng chiều đang xem hoặc đang lọc một giá trị thì bỏ
const CAN_TEN = { DK: 'Tổng số phiếu tiếp nhận', CC: 'Tổng số phiếu tiếp nhận', CQ: 'Tổng số phiếu tiếp nhận', PHI: 'Số hồ sơ thu phí', VB: 'Tổng số văn bản đã cấp', MS: 'Tổng số mã số đã cấp' };
function cotBang(so, chieu, A) {
    const tyLe = (s, nhom) => ({ t: 'Tỷ lệ giải quyết', nhom, num: true, tyLe: s });
    if (so === CHUNG) return ['DK', 'CC'].flatMap((s, k) => [{ t: 'Tổng số tiếp nhận', nhom: TEN_HAI[k], num: true, ma: `${s}.tong` }].concat(gtChieu('kq', s).map((x, i) => ({ t: x.ten, nhom: TEN_HAI[k], num: true, ma: `${s}.kq.${i}` })), tyLe(s, TEN_HAI[k])));
    const L = A.loc || {}, ds = [{ t: CAN_TEN[so], num: true, ma: `${so}.tong` }]; if (FACT[so].tien) ds.push({ t: 'Số tiền phí đã thu (đ)', num: true, ma: `${so}.tien` });
    FACT[so].phan.forEach(d => { if (d === chieu || (L[d] && L[d].length === 1)) return; const tien = so === 'PHI', nhom = `Theo ${thuong(CHIEU[d].ten)}${tien ? ' (đ)' : ''}`; gtChieu(d, so).forEach((x, i) => { if (!L[d] || L[d].includes(i)) ds.push({ t: x.ngan, nhom, num: true, ma: `${so}.${tien ? 'tien.' : ''}${d}.${i}` }); }); });
    if (FACT[so].cot.kq && chieu !== 'kq' && !L.kq) ds.push(tyLe(so)); return ds;
}
const oSo = (c, lm) => c.tyLe ? pct(lm(`${c.tyLe}.kq.0`) + lm(`${c.tyLe}.kq.1`), lm(`${c.tyLe}.tong`)) : fmt(lm(c.ma));
const khoaSo = (c, lm) => c.tyLe ? (lm(`${c.tyLe}.kq.0`) + lm(`${c.tyLe}.kq.1`)) / (lm(`${c.tyLe}.tong`) || 1) : lm(c.ma);
function bangSoLieu(id, so, chieu, A, ct, dieuKien) {
    const cot = cotBang(so, chieu, A); let muc = cacMuc(chieu, so, A); if (muc.length > 12) muc = muc.map(m => ({ ...m, v: ctCua(ct).day.reduce((s, [, ma]) => s + giaTri(ma, A, chieu, m.i), 0) })).sort((a, b) => b.v - a.v || a.i - b.i);
    const cua = i => ma => giaTri(ma, A, chieu, i), chung = {}, tat = ma => { const s = soCua(ma); chung[s] = chung[s] || gom(s, locA(A, s, chieu)); return lay(chung[s], ma); };
    taoBang(id, { ghim: true, co: muc.length <= 12 ? 20 : 10, dieuKien, cot: [{ t: CHIEU[chieu].ten }].concat(cot), items: muc.map(m => ({ i: m.i, cells: [`<span title="${esc(m.day)}">${esc(m.ten)}</span>`].concat(cot.map(c => oSo(c, cua(m.i)))), khoa: [CHIEU[chieu].tg ? m.i : m.ten].concat(cot.map(c => khoaSo(c, cua(m.i)))) })), total: ['Tổng cộng'].concat(cot.map(c => oSo(c, tat))) });
}

// ===================== Bộ lọc =====================
// F là lựa chọn đang có trên bộ lọc, AP là điều kiện của lần Tìm kiếm gần nhất; thẻ số liệu, biểu đồ, bảng đều tính theo AP
let F = {}, AP = {}, KIEU = 'bar', CTI = '', SX = 'lon', SL = { bar: 10, pie: 5, line: 5 };
const LOC_MAN = { tong_quan: ['nam', 'ky', 'tt'], top10: ['nam', 'ky', 'tt', 'loai', 'nyc', 'ten'], bc_dang_ky: ['nam', 'ky', 'tt', 'loai', 'nguon', 'kq', 'nyc'], bc_chung_nhan: ['nam', 'ky', 'tt', 'loaiVb', 'hinhThucVb', 'nguon'] };
const ptDef = f => PT[MODULE][f.nd];
function macDinh() {
    F = { nd: '', chieu: '', nam: CUR_YEAR, tu: YEARS[0], den: CUR_YEAR, ky: '', loc: {}, ten: '' };
    if (PT[MODULE]) { F.nd = Object.keys(PT[MODULE])[0]; F.chieu = ptDef(F).chieu[0]; }
}
// Các trường của bộ lọc theo nội dung thống kê và chiều đang chọn
function truongLoc() {
    if (!PT[MODULE]) return LOC_MAN[MODULE];
    const d = ptDef(F), t = [];
    if (Object.keys(PT[MODULE]).length > 1) t.push('nd');
    if (d.chieu.length > 1) t.push('chieu');
    if (F.chieu === 'nam') t.push('tu', 'den'); else t.push('nam');
    if (MODULE !== 'pt_thoi_gian' && !['thang', 'quy'].includes(F.chieu)) t.push('ky');
    return t.concat(d.loc, d.ten ? ['ten'] : []);
}
const namMoi = YEARS.slice().reverse().map(y => [y, y]);
const nhanTruong = k => ({ nd: 'Nội dung thống kê', chieu: 'Xem theo', nam: 'Năm', tu: 'Từ năm', den: 'Đến năm', ky: 'Kỳ số liệu', ten: 'Tên tổ chức, cá nhân' }[k] || CHIEU[k].ten);
const batBuoc = k => ['nd', 'chieu', 'nam', 'tu', 'den', 'ky'].includes(k) || !!NHIEU[k];
const nhanO = (k, ma) => `<label class="form-label" ${NHIEU[k] ? '' : `for="${ma}"`}>${nhanTruong(k)}${batBuoc(k) ? ' <span class="req">*</span>' : ''}</label>`;
const chonHtml = (k, ds, gt, tat) => `<div class="form-group">${nhanO(k, 'f_' + k)}<select class="form-control" id="f_${k}" onchange="doiLoc('${k}')">${tat ? opt('', 'Tất cả', gt) : ''}${ds.map(x => opt(x[0], x[1], gt)).join('')}</select></div>`;
function veLoc() {
    if (MODULE === 'cau_hinh') { veLocCauHinh(); return; }
    const so = F.nd === CHUNG ? 'DK' : F.nd || 'DK';
    $('filterGrid').innerHTML = truongLoc().map(k => {
        if (k === 'nd') return chonHtml(k, Object.keys(PT[MODULE]).map(x => [x, tenNd(x)]), F.nd);
        if (k === 'chieu') return chonHtml(k, ptDef(F).chieu.map(x => [x, CHIEU[x].ten]), F.chieu);
        if (k === 'nam' || k === 'tu' || k === 'den') return chonHtml(k, namMoi, F[k]);
        if (k === 'ky') return chonHtml(k, KY, F.ky);
        if (k === 'ten') return `<div class="form-group">${nhanO(k, 'f_ten')}<input class="form-control" id="f_ten" maxlength="255" placeholder="Nhập tên tổ chức, cá nhân" value="${esc(F.ten)}" oninput="doiLoc('ten')" onkeydown="if (event.key === 'Enter') applyFilters()"></div>`;
        const ds = gtChieu(k, so).map((x, i) => [i, CHIEU[k].bangNgan ? x.ngan : x.ten]);
        return NHIEU[k] ? msHtml(k, ds, F.loc[k]) : chonHtml(k, ds, F.loc[k] ? F.loc[k][0] : '', true);
    }).join('');
    document.querySelectorAll('#filterGrid .ms').forEach(msGan);
}
function doiLoc(k) {
    const v = val('f_' + k), ve = () => { const id = document.activeElement && document.activeElement.id; veLoc(); if (id && $(id)) $(id).focus(); };
    dgXoaLoi($('f_' + k).closest('.form-group'));
    if (k === 'tu' || k === 'den') dgXoaLoi($('filterGrid'));
    if (k === 'nd') {   // đổi nội dung thống kê: giữ các điều kiện còn dùng được
        const cu = F.loc; F.nd = v; const d = ptDef(F);
        if (!d.chieu.includes(F.chieu)) F.chieu = d.chieu[0];
        F.loc = Object.fromEntries(d.loc.filter(x => cu[x]).map(x => [x, cu[x]])); ve();
    } else if (k === 'chieu') { F.chieu = v; if (['thang', 'quy'].includes(v)) F.ky = ''; ve(); }
    else if (k === 'nam' || k === 'tu' || k === 'den') F[k] = +v;
    else if (k === 'ky' || k === 'ten') F[k] = v;
    else if (v === '') delete F.loc[k]; else F.loc[k] = [+v];
}
function msHtml(k, items, chon) {
    const co = i => !chon || chon.includes(i) ? 'checked' : '';
    return `<div class="form-group">${nhanO(k)}<div class="ms" id="f_${k}" data-k="${k}"><button type="button" class="form-control ms-nut" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(nhanTruong(k))}"><span class="ms-chu"></span><i class="fa-solid fa-chevron-down"></i></button>
        <div class="ms-hop" hidden><div class="ms-ds" role="listbox" aria-multiselectable="true"><label class="ms-muc ms-tat"><input type="checkbox"> Tất cả</label>${items.map(([v, l]) => `<label class="ms-muc"><input type="checkbox" value="${v}" ${co(v)}> ${esc(l)}</label>`).join('')}</div></div></div></div>`;
}
function msGan(box) {
    const nut = box.querySelector('.ms-nut'), hop = box.querySelector('.ms-hop'), [tat, ...cac] = box.querySelectorAll('input'), k = box.dataset.k;
    const veChu = () => {
        const ch = cac.filter(x => x.checked), ten = ch.map(x => x.parentNode.textContent.trim()), het = ch.length === cac.length;
        box.querySelector('.ms-chu').textContent = het ? 'Tất cả' : !ch.length ? 'Chưa chọn mục nào' : ch.length === 1 ? ten[0] : `Đã chọn ${ch.length} mục`;
        nut.title = het ? 'Tất cả' : ten.join('; '); dgXoaLoi(box.closest('.form-group')); tat.checked = het;
        if (het) delete F.loc[k]; else F.loc[k] = ch.map(x => +x.value);
    };
    nut.onclick = e => {
        e.stopPropagation(); const mo = hop.hidden; dongMs(); hop.hidden = !mo; nut.setAttribute('aria-expanded', String(mo));
        if (mo) { hop.classList.remove('phai'); if (hop.getBoundingClientRect().right > document.documentElement.clientWidth - 8) hop.classList.add('phai'); }
    };
    hop.onclick = e => e.stopPropagation();
    tat.onchange = () => { cac.forEach(x => { x.checked = tat.checked; }); veChu(); };
    cac.forEach(x => { x.onchange = veChu; }); veChu();
}
function dongMs() { document.querySelectorAll('.ms-hop').forEach(x => { x.hidden = true; x.parentNode.querySelector('.ms-nut').setAttribute('aria-expanded', 'false'); }); }
document.addEventListener('click', dongMs);
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; dongMs(); if ($('ctModal').classList.contains('visible')) dongChiTiet(); else if ($('cfgModal').classList.contains('visible')) closeCfgModal(); });
function kiemLoc() {
    dgXoaLoi($('filterGrid')); let ok = true;
    truongLoc().filter(k => NHIEU[k]).forEach(k => { if (F.loc[k] && !F.loc[k].length) { dgLoi(document.querySelector(`#f_${k} .ms-nut`), 'Đây là trường bắt buộc'); ok = false; } });
    if (F.chieu === 'nam' && F.tu > F.den) { dgLoi($('f_tu'), 'Từ năm không được lớn hơn Đến năm.'); ok = false; }
    return ok;
}
function chotLoc() {
    const t = truongLoc(); AP = JSON.parse(JSON.stringify(F)); AP.ten = t.includes('ten') ? AP.ten.trim() : '';
    if (!t.includes('ky')) AP.ky = '';
    if (F.chieu === 'nam') AP.nam = AP.den;
}
function applyFilters() { if (MODULE === 'cau_hinh') { renderConfig(); return; } if (!kiemLoc()) return; chotLoc(); render(); }
function resetFilters() {
    if (MODULE === 'cau_hinh') { veLoc(); renderConfig(); return; }
    macDinh(); SX = 'lon'; SL = { bar: 10, pie: 5, line: 5 }; CTI = ''; const c = cfgOf(MODULE); if (c) KIEU = c.chart; veLoc(); applyFilters();
}
function thuGonLoc() { const c = $('filterCard'), thu = c.classList.toggle('loc-thu'), n = $('nutThu'); n.setAttribute('aria-expanded', String(!thu)); n.querySelector('i').className = `fa-solid fa-chevron-${thu ? 'down' : 'up'}`; n.querySelector('span').textContent = thu ? 'Mở rộng' : 'Thu gọn'; }
// Câu ghi điều kiện lọc trên tệp Excel
function cauDieuKien(A = AP) {
    const gt = k => k === 'nd' ? tenNd(A.nd) : k === 'chieu' ? CHIEU[A.chieu].ten : k === 'ky' ? tenKy(A.ky) : ['nam', 'tu', 'den', 'ten'].includes(k) ? A[k] : A.loc[k] ? A.loc[k].map(i => gtChieu(k, A.nd || 'DK')[i].ten).join(', ') : 'Tất cả';
    return truongLoc().filter(k => k !== 'ten' || A.ten).map(k => `${nhanTruong(k)}: ${gt(k)}`).join('; ');
}
// Mở màn hình khác, mang theo điều kiện đang áp dụng
function moMan(module, them = {}) {
    const q = new URLSearchParams({ module, nam: AP.nam }); if (AP.ky) q.set('ky', AP.ky);
    Object.keys(AP.loc).forEach(k => q.set(k, AP.loc[k].join(',')));
    Object.entries(them).forEach(([k, v]) => { if (v !== '' && v !== undefined) q.set(k, v); });
    location.href = location.pathname.split('/').pop() + '?' + q;
}
function locTuDiaChi() {
    const so = v => YEARS.includes(+v) ? +v : 0, nd = P.get('nd'), ch = P.get('chieu');
    if (PT[MODULE]) { if (PT[MODULE][nd]) { F.nd = nd; F.chieu = ptDef(F).chieu[0]; } if (ptDef(F).chieu.includes(ch)) F.chieu = ch; }
    ['nam', 'tu', 'den'].forEach(k => { if (so(P.get(k))) F[k] = so(P.get(k)); });
    const t = truongLoc(); if (t.includes('ky') && KY.some(k => k[0] === P.get('ky'))) F.ky = P.get('ky');
    t.filter(k => CHIEU[k] && P.get(k)).forEach(k => { const ds = P.get(k).split(',').map(Number).filter(i => gtChieu(k, F.nd)[i]); if (ds.length) F.loc[k] = ds; });
    if (CHART_TYPES.some(x => x[0] === P.get('chart'))) KIEU = P.get('chart');
    if (CT[P.get('ct')] || CT_CHUNG[P.get('ct')]) CTI = P.get('ct');
}

// ===================== Màn hình trực quan thông tin chung =====================
const THE_TQ = [['fa-file-signature', 'DK.tong', 'Phiếu đăng ký tiếp nhận'], ['fa-circle-check', 'DK.kq.0', 'Phiếu đã đăng ký'], ['fa-circle-info', 'CC.tong', 'Phiếu yêu cầu cung cấp thông tin'], ['fa-sack-dollar', 'PHI.tien', 'Số tiền phí đã thu'], ['fa-certificate', 'VB.tong', 'Văn bản chứng nhận đã cấp'], ['fa-key', 'MS.tong', 'Mã số sử dụng CSDL đã cấp']];
const THE_DK = [['fa-file-signature', 'DK.tong', 'Phiếu đăng ký tiếp nhận'], ['fa-circle-check', 'DK.kq.0', 'Đã đăng ký'], ['fa-circle-xmark', 'DK.kq.1', 'Bị từ chối'], ['fa-hourglass-half', 'DK.kq.2', 'Đang giải quyết']];
const THE_VB = [['fa-certificate', 'VB.tong', 'Văn bản chứng nhận đã cấp'], ['fa-file-pdf', 'VB.hinhThucVb.0', 'Bản điện tử'], ['fa-file-lines', 'VB.hinhThucVb.1', 'Bản giấy']];
const tongCt = (ma, A) => { const s = soCua(ma); return lay(gom(s, locA(A, s)), ma); };
// Thẻ số liệu; dòng so sánh chỉ ghi khi có số liệu của năm trước
function theSo(ds, A, lop) {
    return `<div class="kpi-row ${lop}">${ds.map(([ic, ma, ten]) => {
        const v = tongCt(ma, A), tr = A.nam > YEARS[0] ? tongCt(ma, { ...A, nam: A.nam - 1 }) : 0, d = tr ? (v - tr) / tr * 100 : null, moc = A.ky ? 'cùng kỳ năm trước' : 'năm trước';
        const ss = d === null ? '' : Math.abs(d) < 0.05 ? `Không đổi so với ${moc}` : `<i class="fa-solid ${d > 0 ? 'fa-arrow-up' : 'fa-arrow-down'}"></i> ${d > 0 ? 'Tăng' : 'Giảm'} ${Math.abs(d).toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% so với ${moc}`;
        return `<div class="kpi"><div class="lbl"><i class="fa-solid ${ic}"></i> ${ten}</div><div class="val" data-ma="${ma}">${soLieu(v, CT[ma].donVi)}</div><div class="so-sanh">${ss}</div></div>`;
    }).join('')}</div>`;
}
const luoiKhoi = the => `<div class="widget-grid">${[0, 1].map(k => `<div class="widget-col">${the.map((t, i) => i % 2 === k ? t.replace('<div class="card"', `<div class="card" style="order:${i}"`) : '').join('')}</div>`).join('')}</div>`;
const theKhoi = (ten, goi, canvas) => `<div class="card"><div class="card-title"><span class="left">${esc(ten)}</span><button type="button" class="btn-link" onclick="${goi}">Xem chi tiết <i class="fa-solid fa-arrow-right"></i></button></div><div class="chart-box"><canvas id="${canvas}"></canvas></div></div>`;
function renderOverview() {
    const ds = cfgKhoi().filter(c => c.status === 'Áp dụng');
    $('content').innerHTML = theSo(THE_TQ, AP, 'kpi-6') + (ds.length ? luoiKhoi(ds.map(w => theKhoi(w.ten + cungKy({ chieu: w.chieu, kieu: w.chart }, AP), `xemKhoi('${esc(w.id)}')`, 'wc_' + esc(w.id)))) : '<div class="card empty">Chưa có khối hiển thị nào ở trạng thái Áp dụng.</div>');
    ds.forEach(w => veBieuDo('wc_' + w.id, { chieu: w.chieu, ct: w.ct, kieu: w.chart }, AP, { soMuc: w.chart === 'bar' ? 10 : 5 }));
}
// Xem chi tiết của khối: mở màn hình phân tích hoặc báo cáo cùng nội dung, đúng chiều, chỉ tiêu và hình thức hiển thị
function xemKhoi(id) {
    const w = cfgOf(id), so = soCua(w.ct), san = KHOI_SAN[id];
    if (san && san.mo) { moMan(san.mo); return; }
    if (so === 'VB') { moMan('bc_chung_nhan'); return; }
    const m = Object.keys(PT).find(k => PT[k][so] && PT[k][so].chieu.includes(w.chieu)) || 'pt_dang_ky';
    moMan(m, { nd: so, chieu: w.chieu, ct: w.ct, chart: w.chart, ...(w.chieu === 'nam' ? { tu: YEARS[0], den: AP.nam } : {}) });
}

// ===================== Cấu hình lựa chọn hình thức hiển thị =====================
const TT_CFG = ['Áp dụng', 'Không áp dụng'].map(x => [x, x]), tenHT = k => CHART_TYPES.find(x => x[0] === k)[1], tenMan = k => CFG_MAN.find(x => x[0] === k)[1];
function veLocCauHinh() {
    const o = (id, nhan, ds) => `<div class="form-group"><label class="form-label" for="${id}">${nhan}</label><select class="form-control" id="${id}">${opt('', 'Tất cả', '')}${ds.map(x => opt(x[0], x[1], '')).join('')}</select></div>`;
    $('filterGrid').innerHTML = `<div class="form-group"><label class="form-label" for="f_ten">Tên khối hiển thị</label><input class="form-control" id="f_ten" maxlength="255" placeholder="Nhập tên khối hiển thị" onkeydown="if (event.key === 'Enter') applyFilters()"></div>` + o('f_man', 'Màn hình áp dụng', CFG_MAN) + o('f_kieu', 'Hình thức hiển thị', CHART_TYPES) + o('f_tt', 'Trạng thái', TT_CFG);
}
function renderConfig() {
    const ten = khongDau((val('f_ten') || '').trim()), man = val('f_man'), kieu = val('f_kieu'), tt = val('f_tt'), thu = c => CFG_MAN.findIndex(x => x[0] === c.man);
    const ds = CFG.filter(c => (!ten || khongDau(c.ten).includes(ten)) && (!man || c.man === man) && (!kieu || c.chart === kieu) && (!tt || c.status === tt)).sort((a, b) => thu(a) - thu(b) || a.order - b.order);
    const td = (x, l = '') => `<td class="${l}">${x}</td>`;
    const dong = ds.map((c, i) => `<tr>${td(i + 1, 'giua')}${td(esc(c.ten))}${td(esc(tenMan(c.man)))}${td(esc(CHIEU[c.chieu].ten))}${td(esc(ctCua(c.ct).ten))}${td(tenHT(c.chart))}${td(c.order || '-', 'giua')}${td(`<span class="badge ${c.status === 'Áp dụng' ? 'on' : 'off'}">${c.status}</span>`)}${td(esc(c.user))}${td(esc(c.at))}${td(`<button type="button" class="icon-btn edit" title="Cập nhật" aria-label="Cập nhật" onclick="openCfgModal('${esc(c.id)}')"><i class="fa-solid fa-pen-to-square"></i></button>`, 'cot-tt')}</tr>`).join('');
    const dau = ['STT', 'Tên khối hiển thị', 'Màn hình áp dụng', 'Xem theo', 'Chỉ tiêu', 'Hình thức hiển thị', 'Thứ tự hiển thị', 'Trạng thái', 'Người cập nhật', 'Thời điểm cập nhật', 'Thao tác'].map(t => `<th class="${t === 'STT' || t === 'Thứ tự hiển thị' ? 'giua' : t === 'Thao tác' ? 'cot-tt' : ''}">${t}</th>`).join('');
    $('content').innerHTML = `<div class="card"><div class="cfg-cong-cu"><button type="button" class="btn btn-primary" onclick="openCfgModal()"><i class="fa-solid fa-plus"></i> Thêm mới</button></div><div id="cfgBang">${ds.length ? `<div class="table-wrap"><table class="tbl"><thead><tr>${dau}</tr></thead><tbody>${dong}</tbody></table></div>` : KHONG_CO}</div>${ds.length ? `<div class="cfg-tong">Tổng số: ${ds.length} bản ghi</div>` : ''}</div>`;
}
let editingId = null;   // mã bản ghi đang cập nhật; null là thêm mới
// Chiều phân tích chọn được cho khối thêm mới; danh sách chỉ tiêu đi theo chiều đã chọn
const SO_CT = [CHUNG, 'DK', 'CC', 'CQ', 'PHI', 'MS', 'VB'], CHIEU_CFG = Object.keys(CHIEU).filter(d => SO_CT.some(s => coChieu(s, d)));
const ctOpt = (chieu, gt) => opt('', '-- Chọn --', gt) + SO_CT.filter(s => !chieu || coChieu(s, chieu)).map(s => `<optgroup label="${esc(tenNd(s))}">${dsChiTieu(s, chieu).map(k => opt(k, ctCua(k).ten, gt)).join('')}</optgroup>`).join('');
function openCfgModal(id) {
    editingId = id || null;
    const c = id ? cfgOf(id) : null, san = c && KHOI_SAN[id], pt = san && san.man, n = cfgKhoi().length, cuoi = c ? n : n + 1;
    $('cfgModalTitle').textContent = c ? 'Cập nhật cấu hình hiển thị' : 'Thêm mới cấu hình hiển thị';
    const o = (nhan, ma, ruot, bb, lop) => `<div class="form-group ${lop || ''}"><label class="form-label" for="${ma}">${nhan}${bb ? ' <span class="req">*</span>' : ''}</label>${ruot}</div>`;
    const doc = (ma, chu) => `<input class="form-control" id="${ma}" value="${esc(chu)}" title="${esc(chu)}" disabled>`;
    const chon = (ma, ruot) => `<select class="form-control" id="${ma}" onchange="cfgDoi('${ma}')">${ruot}</select>`, cac = (ds, gt) => ds.map(x => opt(x[0], x[1], gt)).join('');
    $('cfgForm').innerHTML = o('Màn hình áp dụng', 'm_man', doc('m_man', tenMan(c ? c.man : 'tong_quan')))
        + o('Tên khối hiển thị', 'm_ten', san ? doc('m_ten', c.ten) : `<input class="form-control" id="m_ten" maxlength="255" placeholder="Nhập tên khối hiển thị" value="${esc(c ? c.ten : '')}" oninput="cfgDoi('m_ten')">`, !san, 'o2')
        + o('Xem theo', 'm_chieu', san ? doc('m_chieu', CHIEU[c.chieu].ten) : chon('m_chieu', opt('', '-- Chọn --', c ? c.chieu : '') + cac(CHIEU_CFG.map(d => [d, CHIEU[d].ten]), c ? c.chieu : '')), !san)
        + o('Chỉ tiêu', 'm_ct', san ? doc('m_ct', ctCua(c.ct).ten) : chon('m_ct', ctOpt(c ? c.chieu : '', c ? c.ct : '')), !san, 'o2')
        + o('Hình thức hiển thị', 'm_kieu', chon('m_kieu', (c ? '' : opt('', '-- Chọn --', '')) + cac(CHART_TYPES, c ? c.chart : '')), true)
        + (pt ? '' : o('Thứ tự hiển thị', 'm_tt', chon('m_tt', cac(Array.from({ length: cuoi }, (_, i) => [i + 1, i + 1]), c ? c.order : cuoi)), true)
            + o('Trạng thái', 'm_st', chon('m_st', cac(TT_CFG, c ? c.status : 'Áp dụng')), true));
    $('cfgModal').classList.add('visible'); cfgXemTruoc();
    const dau = document.querySelector('#cfgForm .form-control:not(:disabled)'); if (dau) dau.focus();
}
function cfgDoi(ma) {
    dgXoaLoi($(ma).closest('.form-group'));
    if (ma === 'm_chieu') { const cu = val('m_ct'); $('m_ct').innerHTML = ctOpt(val('m_chieu'), cu); if ($('m_ct').value !== cu) $('m_ct').value = ''; }
    if (['m_chieu', 'm_ct', 'm_kieu'].includes(ma)) cfgXemTruoc();
}
// Xem trước theo tham số mặc định của màn hình trực quan: năm hiện tại, cả năm, mọi đơn vị
function cfgXemTruoc() {
    const c = editingId && cfgOf(editingId), san = c && KHOI_SAN[editingId], hop = $('cfgXemHop');
    const w = { chieu: san ? c.chieu : val('m_chieu'), ct: san ? c.ct : val('m_ct'), kieu: val('m_kieu') };
    if (!w.chieu || !w.ct || !w.kieu) { hop.innerHTML = '<div class="empty">Chọn Xem theo, Chỉ tiêu và Hình thức hiển thị để xem trước biểu đồ.</div>'; return; }
    hop.innerHTML = '<div class="chart-box"><canvas id="wc_xem"></canvas></div>';
    veBieuDo('wc_xem', w, { nam: CUR_YEAR, ky: '', loc: {} }, { soMuc: w.kieu === 'bar' ? 10 : 5 });
}
function closeCfgModal() { $('cfgModal').classList.remove('visible'); }
function saveCfg() {
    const cu = editingId ? cfgOf(editingId) : null, san = cu && KHOI_SAN[cu.id], pt = san && san.man, ten = san ? cu.ten : val('m_ten').trim().replace(/\s+/g, ' ');
    dgXoaLoi($('cfgForm'));
    (san ? ['m_kieu'] : ['m_ten', 'm_chieu', 'm_ct', 'm_kieu']).forEach(ma => { if (!(ma === 'm_ten' ? ten : val(ma))) dgLoi($(ma), 'Đây là trường bắt buộc'); });
    if (!san && ten && CFG.some(c => c !== cu && c.ten.toLowerCase() === ten.toLowerCase())) dgLoi($('m_ten'), `Dữ liệu Tên khối hiển thị '${ten}' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.`);
    const dau = document.querySelector('#cfgForm .is-invalid'); if (dau) { dau.focus(); return; }
    const c = cu || { id: 'k_' + Date.now(), man: 'tong_quan' };
    Object.assign(c, { ten, chart: val('m_kieu'), user: 'Nguyễn Văn Cán Bộ', at: nowStr() }, san ? {} : { chieu: val('m_chieu'), ct: val('m_ct') }, pt ? {} : { status: val('m_st') });
    if (!pt) { const ds = cfgKhoi().filter(x => x !== c); ds.splice(+val('m_tt') - 1, 0, c); ds.forEach((x, i) => { x.order = i + 1; }); }   // chèn vào thứ tự đã chọn, các khối đứng sau lùi xuống
    if (!cu) CFG.push(c);
    saveCfgStore(CFG); closeCfgModal(); renderConfig(); showToast(cu ? 'Cập nhật cấu hình hiển thị thành công.' : 'Thêm mới cấu hình hiển thị thành công.');
}

// ===================== Màn hình phân tích =====================
function doiKieu(k) { KIEU = k; renderPhanTich(); }
function doiChiTieu(v) { CTI = v; renderPhanTich(); }
function doiSapXep(v) { SX = v; renderPhanTich(); }
function doiSoMuc(v) { SL[KIEU] = +v; renderPhanTich(); }
function renderPhanTich() {
    const A = AP, so = A.nd, motGt = Object.fromEntries(Object.keys(A.loc).filter(k => A.loc[k].length === 1).map(k => [k, 1])), ds = dsChiTieu(so, A.chieu, motGt);
    if (!ds.includes(CTI)) CTI = ds.includes(ptDef(A).ct) ? ptDef(A).ct : ds[0];
    // Biểu đồ nhiều mục: chọn cách sắp xếp và số mục hiển thị; biểu đồ tròn, hình sin vẽ tối đa 8 mục
    const n = cacMuc(A.chieu, so, A).length, dai = n > 5 && !CHIEU[A.chieu].tg;
    const cacSo = (KIEU === 'bar' ? [5, 10, 15, 20] : [3, 5, 8]).filter(x => x < n).map(x => [x, x]).concat(KIEU === 'bar' || n <= CAT.length ? [[0, 'Tất cả']] : []);
    let sl = SL[KIEU]; if (!cacSo.some(x => x[0] === sl)) sl = cacSo[cacSo.length - 1][0];
    const nhomCt = k => CT[k] ? CT[k].chieu : '', oCt = [...new Set(ds.map(nhomCt))].map(g => { const o = ds.filter(k => nhomCt(k) === g).map(k => opt(k, tenCt(k), CTI)).join(''); return g ? `<optgroup label="Theo ${esc(thuong(CHIEU[g].ten))}">${o}</optgroup>` : o; }).join('');
    const chon = (nhan, id, goi, ruot) => `<label class="dg-ct">${nhan} <select id="${id}" onchange="${goi}(this.value)">${ruot}</select></label>`;
    $('content').innerHTML = `<div class="card"><div class="card-title"><span class="left" id="tdBieuDo">${esc(tieuDeBieuDo({ chieu: A.chieu, ct: CTI, kieu: KIEU }, A))}</span><div class="seg" role="group" aria-label="Hình thức hiển thị">${CHART_TYPES.map(([k, t, ic]) => `<button type="button" class="${KIEU === k ? 'active' : ''}" aria-pressed="${KIEU === k}" data-kieu="${k}" onclick="doiKieu('${k}')"><i class="fa-solid ${ic}"></i> ${t}</button>`).join('')}</div></div>
        <div class="dg-ctrl">${chon('Chỉ tiêu', 'c_ct', 'doiChiTieu', oCt)}${dai ? chon('Sắp xếp', 'c_sx', 'doiSapXep', opt('lon', 'Lớn nhất', SX) + opt('nho', 'Nhỏ nhất', SX)) + chon('Số mục hiển thị', 'c_sl', 'doiSoMuc', cacSo.map(x => opt(x[0], x[1], sl)).join('')) : ''}</div>
        <div class="chart-box tall"><canvas id="mainChart"></canvas></div></div>
        <div class="card"><div class="card-title"><span class="left">Bảng số liệu</span>${nutExcel('bangChinh')}</div><div id="bangChinh"></div></div>`;
    veBieuDo('mainChart', { chieu: A.chieu, ct: CTI, kieu: KIEU }, A, { soMuc: dai ? sl : 0, sapXep: SX });
    bangSoLieu('bangChinh', so, A.chieu, A, CTI, cauDieuKien(A));
}

// ===================== Danh sách từng phiếu =====================
const soNgay = (y, m) => new Date(YEARS[y], m + 1, 0).getDate();
function chiSo(so, loc) {   // các phiếu khớp điều kiện, mới nhất trước
    const f = nguonSo(so), sp = FACT[so], o = [];
    const dk = Object.keys(loc).filter(d => loc[d] !== undefined).map(d => { const [c, m] = sp.cot[d], ch = new Uint8Array(CHIEU[d].gt.length); loc[d].forEach(i => { ch[i] = 1; }); return [f[c], m, ch]; });
    for (let i = f.n - 1; i >= 0; i--) if (dk.every(([c, m, ch]) => ch[m ? m[c[i]] : c[i]])) o.push(i);
    return o;
}
function hoSo(i) {
    const f = GOC.DK, y = f.y[i], m = f.m[i], t = y * 12 + m, d = Math.floor((i - f.dau[t]) / (f.dau[t + 1] - f.dau[t]) * soNgay(y, m)) + 1;
    return { ma: `HS-${YEARS[y]}-${String(i - f.dau[y * 12] + 1).padStart(6, '0')}`, ngay: `${p2(d)}/${p2(m + 1)}/${YEARS[y]}` };
}
const nhanKq = i => `<span class="badge ${['on', 'loi', 'cho'][i]}">${CHIEU.kq.gt[i].ten}</span>`;
function bangPhieu(id, so, loc, anKh) {
    const f = nguonSo(so), ds = chiSo(so, loc), vb = so === 'VB', t = (d, v) => esc(CHIEU[d].gt[v].ngan);
    const cot = [{ t: 'Mã hồ sơ' }, { t: vb ? 'Tháng cấp' : 'Ngày tiếp nhận', giua: true }].concat(anKh ? [] : [{ t: 'Người yêu cầu' }], [{ t: vb ? 'Loại văn bản chứng nhận' : 'Loại đăng ký' }, { t: 'Nguồn tiếp nhận' }, { t: 'Đơn vị giải quyết' }, { t: vb ? 'Hình thức văn bản' : 'Kết quả giải quyết' }]);
    const dong = k => { const h = hoSo(vb ? f.goc[k] : k); return { cells: [h.ma, vb ? h.ngay.slice(3) : h.ngay].concat(anKh ? [] : [esc(KH[f.kh[k]].ten)], [t(vb ? 'loaiVb' : 'loai', f.loai[k]), t('nguon', f.nguon[k]), t('tt', f.tt[k]), vb ? t('hinhThucVb', f.hv[k]) : nhanKq(f.kq[k])]) }; };
    taoBang(id, { cot, n: ds.length, lay: (a, z) => ds.slice(a, z).map(dong) });
}

// ===================== Danh sách TOP 10 =====================
function renderTop10() {
    // Hạng tính trên toàn bộ tổ chức, cá nhân theo điều kiện; ô tên chỉ lọc trong danh sách TOP 10
    const A = AP, B = { ...A, ten: '' }, r = gom('DK', locA(B, 'DK', 'kh'), 'kh'), tong = tongCt('DK.tong', B), q = khongDau(A.ten);
    const ds = [...r.tong].map((v, i) => ({ i, v })).filter(x => x.v).sort((a, b) => b.v - a.v || a.i - b.i).slice(0, 10).map((x, k) => ({ ...x, hang: k + 1 })).filter(x => !q || khongDau(KH[x.i].ten).includes(q));
    if (!ds.length) { $('content').innerHTML = `<div class="card">${KHONG_CO}</div>`; return; }
    const loai = CHIEU.loai.gt.map((x, i) => [x.ten, i]).filter(x => !A.loc.loai || A.loc.loai.includes(x[1])), so = (i, k) => lay(r, `DK.loai.${k}`, i), cong = ds.reduce((s, x) => s + x.v, 0);
    $('content').innerHTML = `<div class="card"><div class="card-title"><span class="left">Số phiếu đăng ký của tổ chức, cá nhân theo loại đăng ký</span></div><div class="chart-box tall"><canvas id="topChart"></canvas></div></div>
        <div class="card"><div class="card-title"><span class="left">Bảng số liệu</span>${nutExcel('bangTop')}</div><div id="bangTop"></div></div>`;
    veCot('topChart', ds.map(x => ({ ten: KH[x.i].ten, ngan: KH[x.i].ten })), loai.map(([t, k]) => [t, ds.map(x => so(x.i, k)), CAT[k]]), 'Phiếu', { chong: true, ngangHet: true, moTa: 'Số phiếu đăng ký của các tổ chức, cá nhân đứng đầu' });
    const cot = [{ t: 'Hạng', giua: true }, { t: 'Tên tổ chức, cá nhân' }, { t: 'Loại người yêu cầu' }, { t: 'Số giấy tờ' }, { t: 'Mã số sử dụng CSDL' }, { t: 'Tổng số phiếu đăng ký', num: true }].concat(loai.map(([t]) => ({ t, nhom: 'Theo loại đăng ký', num: true })), [{ t: 'Tỷ trọng', num: true }, { t: 'Thao tác', tt: true, sx: false }]);
    taoBang('bangTop', {
        phanTrang: false, boStt: true, dieuKien: cauDieuKien(A), cot,
        items: ds.map(x => {
            const k = KH[x.i], c = loai.map(([, j]) => so(x.i, j)), nut = `<button type="button" class="icon-btn view" title="Xem chi tiết" aria-label="Xem chi tiết" onclick="xemKhach(${x.i})"><i class="fa-solid fa-eye"></i></button>`;
            return { cells: [x.hang, esc(k.ten), CHIEU.nyc.gt[k.loai].ten, k.giayTo, k.maSo, fmt(x.v), ...c.map(fmt), pct(x.v, tong), nut], khoa: [x.hang, k.ten, k.loai, k.giayTo, k.maSo, x.v, ...c, x.v] };
        }),
        total: ['', 'Tổng cộng', '', '', '', fmt(cong), ...loai.map(([, j]) => fmt(ds.reduce((s, x) => s + so(x.i, j), 0))), pct(cong, tong), '']
    });
}
function moChiTiet(tieuDe, ruot) { $('ctModalTitle').textContent = tieuDe; $('ctBody').innerHTML = ruot; $('ctModal').classList.add('visible'); $('ctBody').scrollTop = 0; }
function dongChiTiet() { $('ctModal').classList.remove('visible'); }
const khoiCt = (ten, ruot, nut = '') => `<div class="khoi"><div class="khoi-td"><span>${esc(ten)}</span>${nut}</div>${ruot}</div>`;
function xemKhach(i) {
    const A = { ...AP, ten: '', loc: { ...AP.loc, kh: [i] } }, k = KH[i], mt = (t, v) => `<div><span>${t}</span>${esc(v)}</div>`;
    moChiTiet('Chi tiết tổ chức, cá nhân', `<div class="mo-ta">${mt('Tên tổ chức, cá nhân', k.ten)}${mt('Loại người yêu cầu', CHIEU.nyc.gt[k.loai].ten)}${mt('Số giấy tờ', k.giayTo)}${mt('Mã số sử dụng CSDL', k.maSo)}${mt('Địa chỉ', k.diaChi)}${mt('Kỳ số liệu', chuKy(A))}</div>`
        + khoiCt('Số phiếu đăng ký theo tháng' + cungKy({ chieu: 'thang', kieu: 'bar' }, A), '<div class="chart-box"><canvas id="ctChart"></canvas></div>')
        + khoiCt('Số phiếu theo loại đăng ký', '<div id="ctBang"></div>') + khoiCt('Danh sách phiếu đăng ký', '<div id="ctPhieu"></div>'));
    veKhoiChong('ctChart', { so: 'DK', chieu: 'thang', phan: 'loai' }, A);
    bangSoLieu('ctBang', 'DK', 'loai', A, 'DK.tong'); BANG.ctBang.phanTrang = false; veBang('ctBang');
    bangPhieu('ctPhieu', 'DK', locA(A, 'DK'), true);
}

// ===================== Báo cáo dạng biểu đồ =====================
const BC = {
    bc_dang_ky: {
        so: 'DK', the: THE_DK, lop: 'kpi-4', khoi: [
            { id: 'dv', ten: 'Phiếu đăng ký theo đơn vị giải quyết', chieu: 'tt', phan: 'loai' }, { id: 'kq', ten: 'Kết quả giải quyết theo tháng', chieu: 'thang', phan: 'kq' },
            { id: 'ng', ten: 'Phiếu đăng ký theo nguồn tiếp nhận', chieu: 'nguon', kieu: 'pie' }, { id: 'bp', ten: 'Phiếu đăng ký theo loại hình biện pháp bảo đảm, hợp đồng', chieu: 'bp', kieu: 'bar' }]
    },
    bc_chung_nhan: {
        so: 'VB', the: THE_VB, lop: '', khoi: [
            { id: 'th', ten: 'Văn bản chứng nhận đã cấp theo tháng', chieu: 'thang', phan: 'hinhThucVb' }, { id: 'dv', ten: 'Văn bản chứng nhận đã cấp theo đơn vị giải quyết', chieu: 'tt', phan: 'loaiVb' },
            { id: 'lo', ten: 'Văn bản chứng nhận đã cấp theo loại', chieu: 'loaiVb', kieu: 'pie' }, { id: 'ng', ten: 'Văn bản chứng nhận đã cấp theo nguồn tiếp nhận', chieu: 'nguon', kieu: 'bar' }]
    }
};
// Biểu đồ cột chồng: mỗi cột một giá trị của chiều, mỗi phần một giá trị của chiều phụ, màu cố định theo giá trị danh mục
function veKhoiChong(id, { so, chieu, phan }, A) {
    if (motKy(chieu, A)) { chieu = 'nam'; A = { ...A, tu: YEARS[0], den: A.nam }; }
    const muc = cacMuc(chieu, so, A), L = A.loc[phan];
    const ds = gtChieu(phan, so).map((x, i) => [x.ngan, muc.map(m => giaTri(`${so}.${phan}.${i}`, A, chieu, m.i)), CAT[i], i]).filter(x => !L || L.includes(x[3]));
    if (!ds.some(x => x[1].some(v => v))) { $(id).parentNode.outerHTML = KHONG_CO; return; }
    veCot(id, muc, ds, FACT[so].donVi, { chong: ds.length > 1, moTa: 'Biểu đồ cột chồng' });
}
function renderBaoCao() {
    const b = BC[MODULE];
    $('content').innerHTML = theSo(b.the, AP, b.lop) + luoiKhoi(b.khoi.map(k => theKhoi(k.ten + cungKy({ chieu: k.chieu, kieu: k.kieu || 'bar' }, AP), `xemBaoCao('${k.id}')`, 'bc_' + k.id)));
    b.khoi.forEach(k => { if (k.phan) veKhoiChong('bc_' + k.id, { so: b.so, ...k }, AP); else veBieuDo('bc_' + k.id, { chieu: k.chieu, ct: b.so + '.tong', kieu: k.kieu }, AP); });
}
function xemBaoCao(id) {
    const b = BC[MODULE], k = b.khoi.find(x => x.id === id), muc = cacMuc(k.chieu, b.so, AP);
    const loc = `<label class="dg-ct" style="font-weight:400">${esc(CHIEU[k.chieu].ten)} <select id="ctLoc" onchange="locPhieu('${id}')">${opt('', 'Tất cả', '')}${muc.map(m => opt(m.i, m.ten, '')).join('')}</select></label>`;
    moChiTiet(k.ten, khoiCt('Bảng số liệu', '<div id="ctBang"></div>', nutExcel('ctBang')) + khoiCt(b.so === 'VB' ? 'Danh sách văn bản chứng nhận' : 'Danh sách phiếu đăng ký', '<div id="ctPhieu"></div>', loc));
    bangSoLieu('ctBang', b.so, k.chieu, AP, b.so + '.tong', cauDieuKien()); Object.assign(BANG.ctBang, { phanTrang: false, tieuDe: k.ten }); veBang('ctBang'); locPhieu(id);
}
function locPhieu(id) { const b = BC[MODULE], k = b.khoi.find(x => x.id === id), v = val('ctLoc'), l = locA(AP, b.so); if (v !== '') l[k.chieu] = [+v]; bangPhieu('ctPhieu', b.so, l); }

// ===================== Khởi tạo =====================
const VE = { tong_quan: renderOverview, cau_hinh: renderConfig, top10: renderTop10, bc_dang_ky: renderBaoCao, bc_chung_nhan: renderBaoCao };
function render() { (VE[MODULE] || renderPhanTich)(); }
(function init() {
    const s = SCREENS[MODULE], c = cfgOf(MODULE);
    document.title = s.title; $('pageTitle').innerHTML = `<i class="fa-solid ${s.icon}"></i> ${esc(s.title)}`;
    // Báo Trang chủ đánh dấu đúng mục menu của màn hình đang xem
    if (window.parent !== window) window.parent.postMessage({ type: 'admin:activeMenu', activeUrl: `dashboard_bpbd.html?module=${MODULE}` }, '*');
    macDinh(); if (c) KIEU = c.chart;
    if (MODULE !== 'cau_hinh') { locTuDiaChi(); chotLoc(); }
    veLoc();
    if (!window.Chart) $('content').insertAdjacentHTML('beforebegin', '<div class="card empty">Không tải được thư viện biểu đồ. Vui lòng kiểm tra kết nối mạng.</div>');
    render();
    // Đổi bề ngang trang thì vẽ lại để chọn cách đặt nhãn, chú giải phù hợp
    let rong = innerWidth, hen;
    addEventListener('resize', () => { if (Math.abs(innerWidth - rong) < 40) return; clearTimeout(hen); hen = setTimeout(() => { rong = innerWidth; if (MODULE !== 'cau_hinh' && !document.querySelector('.modal-backdrop.visible')) render(); }, 250); });
})();
