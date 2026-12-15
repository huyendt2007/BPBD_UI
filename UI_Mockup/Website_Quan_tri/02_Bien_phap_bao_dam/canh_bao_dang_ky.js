/* =========================================================================
   KIỂM TRA CHỈ TIÊU CẢNH BÁO - MODULE DÙNG CHUNG (window.CanhBaoDK)
   Theo SRS Quản lý cảnh báo đăng ký (SRS_Quan_ly_canh_bao_dang_ky.md) và quy tắc [BR-DK-042].
   Dùng tại: quan_ly_canh_bao_dang_ky.html (thiết lập), kiem_tra_ho_so.js (Duyệt, Trình ký),
   xem_chi_tiet_lich_su_can_bo.js (khối Kết quả kiểm tra cảnh báo), ky_duyet_ho_so (Ký duyệt),
   ban_hanh_van_ban.html (Đóng dấu, ban hành).
   Dữ liệu giả lập: bộ chỉ tiêu và văn bản yêu cầu lưu trong localStorage để các trang dùng chung,
   đối tượng của hồ sơ (bên bảo đảm, tài sản) và kết quả API thi hành án dân sự là dữ liệu mẫu cố định.
   Thêm ?apiLoi=1 vào địa chỉ trang để giả lập API hệ thống thi hành án dân sự lỗi.
   ========================================================================= */
(function (global) {
    'use strict';
    const KHOA_CT = 'bpbd-canh-bao-chi-tieu-v1';
    const KHOA_VB = 'bpbd-canh-bao-van-ban-v2';   // v2: thêm Đơn vị tiếp nhận, danh mục DM_07, DM_10
    const LOAI_HS = ['Đăng ký lần đầu', 'Đăng ký thay đổi', 'Xóa đăng ký', 'Thông báo xử lý tài sản bảo đảm lần đầu', 'Thay đổi thông báo xử lý tài sản bảo đảm', 'Xóa đăng ký thông báo xử lý tài sản bảo đảm'];
    const MUC = { chan: 'Chặn duyệt', canh_bao: 'Chỉ cảnh báo' };
    const TRANG_THAI = { ap_dung: 'Đang áp dụng', ngung: 'Ngừng áp dụng' };

    // Quy tắc 2 của mục c - 05 chỉ tiêu cố định
    const CT_MAC_DINH = [
        { ma: 'CT01', ten: 'Tài sản bảo đảm đang bị kê biên', cach: 'API hệ thống thi hành án dân sự trả về tài sản đang bị kê biên hoặc ngăn chặn, tra theo số khung và biển số.', nguon: 'API hệ thống thi hành án dân sự', muc: 'chan' },
        { ma: 'CT02', ten: 'Có văn bản yêu cầu tạm dừng, dừng đăng ký', cach: 'Bên bảo đảm hoặc tài sản trùng đối tượng của văn bản Tạm dừng đăng ký, Dừng đăng ký đang có hiệu lực.', nguon: 'Văn bản yêu cầu tạm dừng, dừng đăng ký', muc: 'chan' },
        { ma: 'CT03', ten: 'Có văn bản yêu cầu không thực hiện đăng ký', cach: 'Bên bảo đảm hoặc tài sản trùng đối tượng của văn bản Không thực hiện đăng ký đang có hiệu lực.', nguon: 'Văn bản yêu cầu không thực hiện đăng ký', muc: 'chan' },
        { ma: 'CT04', ten: 'Hồ sơ trùng lặp chưa rà soát', cach: 'Hồ sơ thuộc nhóm phiếu trùng lặp chưa được đánh dấu đã rà soát.', nguon: 'Lọc phiếu trùng lặp', muc: 'canh_bao' },
        { ma: 'CT05', ten: 'Tài sản trùng với hồ sơ khác đang có hiệu lực', cach: 'Tài sản là cùng một tài sản với tài sản của Phiếu đăng ký khác đã Hoàn thành, theo đặc điểm đối chiếu của quy tắc xác định phiếu trùng lặp; không tính hồ sơ đã xóa đăng ký, đã hủy đăng ký toàn phần và các phiếu cùng Số đăng ký lần đầu.', nguon: 'Cơ sở dữ liệu biện pháp bảo đảm', muc: 'canh_bao' }
    ].map(c => Object.assign(c, { loai: LOAI_HS.slice(), trangThai: 'ap_dung', nguoiCapNhat: 'Hệ thống', thoiDiem: '01/12/2026 08:00', lichSu: [] }));
    // Lịch sử mẫu: CT05 đã được thu hẹp loại hồ sơ áp dụng một lần
    Object.assign(CT_MAC_DINH[4], { loai: LOAI_HS.slice(0, 2), nguoiCapNhat: 'Trần Thị Thu Hà', thoiDiem: '08/12/2026 14:20', lichSu: [{ luc: '08/12/2026 14:20', nguoi: 'Trần Thị Thu Hà', truoc: ['Loại hồ sơ áp dụng: Tất cả loại Phiếu đăng ký'], sau: ['Loại hồ sơ áp dụng: Đăng ký lần đầu, Đăng ký thay đổi'], lyDo: 'Xóa đăng ký và thông báo xử lý không phát sinh tài sản mới, không cần cảnh báo trùng tài sản.' }] });

    // Văn bản yêu cầu mẫu (giả)
    const VB_MAC_DINH = [
        { id: 'VB01', so: '46/CV-CCTHADS', ngayVb: '02/12/2026', ngayTn: '03/12/2026', donVi: 'Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', loai: 'Tạm dừng đăng ký', coQuan: 'Cơ quan thi hành án dân sự', tenCq: 'Chi cục Thi hành án dân sự quận Cầu Giấy', tu: '03/12/2026', den: '', noiDung: 'Tạm dừng đăng ký biện pháp bảo đảm đối với tài sản của người phải thi hành án Công ty Cổ phần Đầu tư Minh Tâm.', ben: [{ loai: 'Mã số thuế', so: '0108123456', ten: 'Công ty Cổ phần Đầu tư Minh Tâm' }], ts: [], tinhTrang: 'Đang có hiệu lực' },
        { id: 'VB02', so: '112/QĐ-TA', ngayVb: '05/12/2026', ngayTn: '06/12/2026', donVi: 'Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội', loai: 'Không thực hiện đăng ký', coQuan: 'Tòa án', tenCq: 'Tòa án nhân dân Thành phố Hà Nội', tu: '06/12/2026', den: '', noiDung: 'Áp dụng biện pháp khẩn cấp tạm thời, yêu cầu không thực hiện đăng ký đối với xe ô tô biển số 30H-246.80.', ben: [], ts: [{ loai: 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)', soKhung: 'RLHJC5210NY024680', soMay: '', bienSo: '30H-246.80', moTa: 'Xe ô tô con 05 chỗ' }], tinhTrang: 'Đang có hiệu lực' },
        { id: 'VB03', so: '89/CV-CCTHADS', ngayVb: '20/11/2026', ngayTn: '21/11/2026', loai: 'Dừng đăng ký', coQuan: 'Cơ quan thi hành án dân sự', tenCq: 'Chi cục Thi hành án dân sự huyện Gia Lâm', tu: '21/11/2026', den: '', noiDung: 'Dừng đăng ký đối với tài sản của người phải thi hành án Nguyễn Văn Hùng.', ben: [{ loai: 'Căn cước công dân', so: '001080009876', ten: 'Nguyễn Văn Hùng' }], ts: [], tinhTrang: 'Đã chấm dứt', chamDut: { so: '95/CV-CCTHADS', ngay: '10/12/2026', ghiChu: 'Người phải thi hành án đã thi hành xong.', nguoi: 'Trần Thị Thu Hà', luc: '11/12/2026 09:15' } },
        { id: 'VB04', so: '07/CV-CSĐT', ngayVb: '01/10/2026', ngayTn: '02/10/2026', loai: 'Không thực hiện đăng ký', coQuan: 'Cơ quan điều tra', tenCq: 'Cơ quan Cảnh sát điều tra Công an Thành phố Hà Nội', tu: '02/10/2026', den: '30/11/2026', noiDung: 'Yêu cầu không thực hiện đăng ký đối với tài sản liên quan vụ án đang điều tra.', ben: [{ loai: 'Căn cước công dân', so: '001090054321', ten: 'Lê Minh Quân' }], ts: [], tinhTrang: 'Đang có hiệu lực' }
    ];
    for (let i = 5; i <= 14; i++) {
        const n = String(i).padStart(2, '0');
        VB_MAC_DINH.push({ id: 'VB' + n, so: `${100 + i}/CV-CCTHADS`, ngayVb: `${String(i).padStart(2, '0')}/11/2026`, ngayTn: `${String(i + 1).padStart(2, '0')}/11/2026`, donVi: i % 2 ? 'Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội' : 'Trung tâm đăng ký, giao dịch tài sản tại TP HCM', loai: i % 3 === 0 ? 'Dừng đăng ký' : 'Tạm dừng đăng ký', coQuan: 'Cơ quan thi hành án dân sự', tenCq: i % 2 ? 'Chi cục Thi hành án dân sự quận Đống Đa' : 'Cục Thi hành án dân sự Thành phố Hồ Chí Minh', tu: `${String(i + 1).padStart(2, '0')}/11/2026`, den: '', noiDung: 'Tạm dừng đăng ký đối với tài sản của người phải thi hành án.', ben: [{ loai: 'Căn cước công dân', so: '0790850' + String(10000 + i), ten: 'Người phải thi hành án ' + n }], ts: i % 2 ? [{ loai: 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)', soKhung: '', soMay: '', bienSo: `51K-${300 + i}.${10 + i}`, moTa: 'Xe ô tô tải' }] : [], tinhTrang: 'Đang có hiệu lực' });
    }

    // Đối tượng của hồ sơ mẫu (khóa: Số đăng ký hoặc mã hồ sơ của trang prototype)
    const HO_SO_MAU = {
        'GDBD-2026-000812': { ben: [{ loai: 'Mã số thuế', so: '0108123456' }], ts: [{ soKhung: 'RLHJC5210NY012345', bienSo: '30G-112.34' }] },
        'GDBD-2026-000813': { ben: [{ loai: 'Căn cước công dân', so: '001085011111' }], ts: [{ soKhung: 'RLHJC5210NY055555', bienSo: '29A-555.55' }] },
        'GDBD-2026-000818': { ben: [{ loai: 'Căn cước công dân', so: '001085022222' }], ts: [{ soKhung: 'MHFJB8EM0K1234567', bienSo: '30G-567.89' }] },
        'GDBD-2026-000804': { ben: [{ loai: 'Căn cước công dân', so: '001085033333' }], ts: [{ soKhung: 'RLHJC5210NY077777', bienSo: '' }] },
        'GDBD-2026-000851': { ben: [{ loai: 'Căn cước công dân', so: '001085044444' }], ts: [{ soKhung: 'RLHJC5210NY024680', bienSo: '30H-246.80' }] },
        'GDBD-2026-000801': { ben: [{ loai: 'Căn cước công dân', so: '001085066666' }], ts: [{ soKhung: 'RLHJC5210NY099999', bienSo: '30E-999.99' }] },
        '1505170802': { ben: [{ loai: 'Căn cước công dân', so: '001085066666' }], ts: [{ soKhung: 'RLHJC5210NY099999', bienSo: '30E-999.99' }] },
        '1505170855': { ben: [{ loai: 'Căn cước công dân', so: '001085044444' }], ts: [{ soKhung: 'RLHJC5210NY024680', bienSo: '30H-246.80' }] }
    };
    // Kết quả trả về của API hệ thống thi hành án dân sự (giả)
    const KE_BIEN = [{ bienSo: '30G-567.89', soKhung: 'MHFJB8EM0K1234567', soQd: '125/QĐ-CCTHADS', ngay: '10/12/2026', coQuan: 'Chi cục Thi hành án dân sự quận Cầu Giấy' }];
    // Tài sản trùng hồ sơ khác đang có hiệu lực (giả)
    const TRUNG_HL = {
        'GDBD-2026-000813': { soKhung: 'RLHJC5210NY055555', hoSo: '2026-0012345', coQuan: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hà Nội' },
        'GDBD-2026-000804': { soKhung: 'RLHJC5210NY077777', hoSo: '2026-0010987', coQuan: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hà Nội' },
        'GDBD-2026-000801': { soKhung: 'RLHJC5210NY099999', hoSo: '2026-0008765', coQuan: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh' },
        '1505170802': { soKhung: 'RLHJC5210NY099999', hoSo: '2026-0008765', coQuan: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh' }
    };

    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const doc = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); if (Array.isArray(v) && v.length) return v; } catch (e) { /* bỏ qua */ } return JSON.parse(JSON.stringify(md)); };
    const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
    const chiTieu = () => doc(KHOA_CT, CT_MAC_DINH);
    const luuChiTieu = ds => ghi(KHOA_CT, ds);
    const vanBan = () => doc(KHOA_VB, VB_MAC_DINH);
    const luuVanBan = ds => ghi(KHOA_VB, ds);
    // Quy tắc 3 (như BR-DK-037): chữ in hoa, bỏ dấu tiếng Việt, bỏ khoảng trắng và các ký tự - . /
    const chuan = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'D').toUpperCase().replace(/[\s.\-/]/g, '');
    // Giá trị không dùng để đối chiếu theo BR-DK-037: trống hoặc '-', dưới 04 ký tự, chỉ gồm chữ số 0, giá trị không có ý nghĩa
    const VO_NGHIA = ['KHONG', 'KHONGCO', 'CHUACO', 'CHUACAP', 'KHONGXACDINH'];
    const coNghia = s => { const c = chuan(s); return c.length >= 4 && !/^0+$/.test(c) && !VO_NGHIA.includes(c); };
    const trungSo = (a, b) => coNghia(a) && coNghia(b) && chuan(a) === chuan(b);
    // Quy tắc 3: cùng tài sản khi trùng ít nhất 01 cặp số cùng loại; ngoại lệ như BR-DK-037: cả hai có số khung mà khác nhau thì không trùng
    const cungTaiSan = (t, x) => {
        if (coNghia(t.soKhung) && coNghia(x.soKhung) && chuan(t.soKhung) !== chuan(x.soKhung)) return false;
        return ['soKhung', 'soMay', 'bienSo'].some(k => trungSo(t[k], x[k]));
    };
    const ngaySo = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; };
    const homNay = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
    const gioNay = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
    const apiLoi = () => /[?&]apiLoi=1/.test(location.search);
    // Tên Loại đăng ký trên các trang prototype -> tên theo SRS
    const loaiChuan = t => {
        const s = String(t || '');
        if (/^Xóa (đăng ký )?thông báo xử lý/i.test(s)) return LOAI_HS[5];
        if (/^Thay đổi thông báo xử lý/i.test(s)) return LOAI_HS[4];
        if (/^Thông báo xử lý/i.test(s)) return LOAI_HS[3];
        if (/^Xóa đăng ký/i.test(s)) return LOAI_HS[2];
        if (/^Đăng ký thay đổi/i.test(s)) return LOAI_HS[1];
        return LOAI_HS[0];
    };
    // Quy tắc 1 của mục c - văn bản đang có hiệu lực
    const vbHieuLuc = vb => { const n = homNay(); return vb.tinhTrang === 'Đang có hiệu lực' && ngaySo(vb.tu) <= n && (!vb.den || ngaySo(vb.den) >= n); };
    const vbHetHan = vb => vb.tinhTrang === 'Đang có hiệu lực' && vb.den && ngaySo(vb.den) < homNay();

    // Kiểm 01 hồ sơ theo [BR-DK-042]. hs = { so, loai }
    function kiem(hs) {
        const so = String(hs.so || hs.id || ''), loai = loaiChuan(hs.loai), dt = HO_SO_MAU[so] || { ben: [], ts: [] };
        const kq = [];
        chiTieu().forEach(ct => {
            if (ct.trangThai !== 'ap_dung' || !(ct.loai || []).includes(loai)) return;
            const dong = (kqua, chiTiet, nguon) => kq.push({ ma: ct.ma, ten: ct.ten, muc: ct.muc, kq: kqua, chiTiet, nguon: nguon || null });
            if (ct.ma === 'CT01') {
                const tsKiem = dt.ts.filter(t => t.soKhung || t.bienSo);
                if (!tsKiem.length) return;                                   // Không áp dụng
                if (apiLoi()) { dong('chua_kiem', 'Chưa kiểm tra được với hệ thống thi hành án dân sự (API lỗi hoặc quá thời gian chờ).'); return; }
                tsKiem.forEach(t => {
                    const kb = KE_BIEN.find(k => trungSo(k.bienSo, t.bienSo) || trungSo(k.soKhung, t.soKhung));
                    if (kb) dong('vi_pham', `Tài sản biển số ${kb.bienSo} đang bị kê biên theo quyết định số ${kb.soQd} ngày ${kb.ngay} của ${kb.coQuan}.`, { loai: 'ke_bien', kb });
                });
            } else if (ct.ma === 'CT02' || ct.ma === 'CT03') {
                const hopLoai = ct.ma === 'CT02' ? ['Tạm dừng đăng ký', 'Dừng đăng ký'] : ['Không thực hiện đăng ký'];
                vanBan().filter(v => hopLoai.includes(v.loai) && vbHieuLuc(v)).forEach(v => {
                    const ben = dt.ben.find(b => v.ben.some(x => trungSo(x.so, b.so)));   // so theo Số giấy tờ; Loại giấy tờ chỉ để hiển thị
                    const ts = dt.ts.find(t => v.ts.some(x => cungTaiSan(t, x)));   // so từng cặp cùng loại số, có ngoại lệ số khung
                    if (!ben && !ts) return;
                    const doiTuong = ben ? `Bên bảo đảm có ${ben.loai} số ${ben.so}` : `Tài sản ${ts.bienSo ? 'biển số ' + ts.bienSo : 'số khung ' + ts.soKhung}`;
                    dong('vi_pham', `${doiTuong} trùng đối tượng của văn bản số ${v.so} ngày ${v.ngayVb} của ${v.tenCq} (${v.loai}).`, { loai: 'van_ban', vb: v });
                });
            } else if (ct.ma === 'CT04') {
                if (global.TRUNGLAP && TRUNGLAP.hasUnreviewed && TRUNGLAP.hasUnreviewed(so)) dong('vi_pham', 'Thuộc nhóm phiếu trùng lặp chưa rà soát.', { loai: 'trung_lap', so });
            } else if (ct.ma === 'CT05') {
                const t = TRUNG_HL[so];
                if (t) dong('vi_pham', `Tài sản số khung ${t.soKhung} trùng hồ sơ ${t.hoSo} đang có hiệu lực.`, { loai: 'ho_so', so: t.hoSo, coQuan: t.coQuan });
            }
        });
        kq.sort((a, b) => (a.muc === b.muc ? 0 : a.muc === 'chan' ? -1 : 1) || a.ma.localeCompare(b.ma));
        return { luc: gioNay(), ketQua: kq, chan: kq.filter(x => x.muc === 'chan'), canhBao: kq.filter(x => x.muc !== 'chan') };
    }
    // CT01 ở mức Chặn duyệt mà API lỗi: chặn theo [MSG-ERR-DK-032]
    const chanApi = r => r.chan.some(x => x.ma === 'CT01' && x.kq === 'chua_kiem');
    const dsTen = list => [...new Set(list.map(x => `${x.ma} - ${x.ten}`))].join('; ');

    function toastMacDinh(msg, loai) {
        if (global.UI && UI.toast) return UI.toast(msg, loai === 'error' ? 'error' : loai);
        if (global.TRUNGLAP && TRUNGLAP.toast) return TRUNGLAP.toast(msg, loai === 'error' ? 'error' : 'success');
        alert(msg);
    }
    // Hộp xác nhận [MSG-CFM-DK-019]
    function hopXacNhan(dongCanhBao, tenThaoTac, onContinue) {
        const noiDung = `<div style="margin-bottom:8px">Hồ sơ có cảnh báo:</div><ul style="margin:0 0 10px 18px;padding:0">${dongCanhBao.map(d => `<li style="margin-bottom:4px">${d}</li>`).join('')}</ul><div>Bạn có chắc chắn muốn tiếp tục ${esc(tenThaoTac.toLowerCase())} không?</div>`;
        if (global.TRUNGLAP && TRUNGLAP.modal) {
            const m = TRUNGLAP.modal('<i class="fa-solid fa-triangle-exclamation" style="color:#EA580C"></i> Cảnh báo hồ sơ', `<div class="tl-warn-ic"><i class="fa-solid fa-shield-halved"></i><div>${noiDung}</div></div>`,
                '<button type="button" class="tl-btn" data-close>Hủy bỏ</button><button type="button" class="tl-btn tl-btn-primary" data-ok>Tiếp tục</button>');
            m.el.querySelector('[data-ok]').onclick = () => { m.close(); onContinue(); };
            return;
        }
        if (confirm(noiDung.replace(/<[^>]+>/g, ' '))) onContinue();
    }
    // Duyệt, Trình ký (quy tắc 7 của SRS Xử lý Phiếu đăng ký). list = [{ so, loai }]
    function kiemTruocThaoTac(list, tenThaoTac, onContinue, toast) {
        toast = toast || toastMacDinh;
        const kq = list.map(h => ({ h, r: kiem(h) }));
        const biChan = kq.filter(x => x.r.chan.length);
        if (biChan.length) {
            if (biChan.some(x => chanApi(x.r)) && biChan.every(x => x.r.chan.every(c => c.kq === 'chua_kiem'))) {
                toast(`Chưa kiểm tra được tài sản kê biên với hệ thống thi hành án dân sự. Không thể ${tenThaoTac.toLowerCase()}, vui lòng thử lại sau.`, 'error');   // [MSG-ERR-DK-032]
            } else if (list.length > 1) {
                toast(`Các hồ sơ sau vi phạm chỉ tiêu chặn duyệt: ${biChan.map(x => x.h.so).join(', ')}. Vui lòng bỏ chọn các hồ sơ này.`, 'error');   // [MSG-ERR-DK-031]
            } else {
                toast(`Hồ sơ ${biChan[0].h.so} vi phạm chỉ tiêu chặn duyệt: ${dsTen(biChan[0].r.chan)}. Không thể ${tenThaoTac.toLowerCase()}, vui lòng xem khối Kết quả kiểm tra cảnh báo.`, 'error');   // [MSG-ERR-DK-030]
            }
            return;
        }
        const coCb = kq.filter(x => x.r.canhBao.length);
        if (!coCb.length) { onContinue(); return; }
        const dong = coCb.flatMap(x => x.r.canhBao.map(c => (list.length > 1 ? `<b>${esc(x.h.so)}</b>: ` : '') + `${esc(c.ma)} - ${esc(c.ten)}${c.kq === 'chua_kiem' ? ' (chưa kiểm tra được với hệ thống thi hành án dân sự)' : ''}`));
        hopXacNhan(dong, tenThaoTac, onContinue);   // [MSG-CFM-DK-019]
    }
    // Ký duyệt, Đóng dấu ban hành: chỉ kiểm chỉ tiêu Chặn duyệt. Trả về chuỗi thông báo lỗi hoặc ''
    function loiChan(hs, tenThaoTac) {
        const r = kiem(hs);
        if (!r.chan.length) return '';
        if (r.chan.every(c => c.kq === 'chua_kiem')) return `Chưa kiểm tra được tài sản kê biên với hệ thống thi hành án dân sự. Không thể ${tenThaoTac.toLowerCase()}, vui lòng thử lại sau.`;   // [MSG-ERR-DK-032]
        return `Hồ sơ ${hs.so} vi phạm chỉ tiêu chặn duyệt: ${dsTen(r.chan)}. Không thể ${tenThaoTac.toLowerCase()}, vui lòng xem khối Kết quả kiểm tra cảnh báo.`;   // [MSG-ERR-DK-030]
    }
    // Lý do từ chối điền sẵn (quy tắc 7 của SRS Xử lý Phiếu đăng ký)
    function lyDoTuChoi(hs) {
        const r = kiem(hs);
        return r.chan.filter(c => c.kq === 'vi_pham').map(c => {
            const n = c.nguon || {};
            if (n.loai === 'ke_bien') return `Từ chối đăng ký theo điểm i khoản 1 Điều 15 Nghị định số 99/2022/NĐ-CP. Tài sản biển số ${n.kb.bienSo} đang bị kê biên theo quyết định số ${n.kb.soQd} ngày ${n.kb.ngay} của ${n.kb.coQuan}.`;
            if (n.loai === 'van_ban') return `Từ chối đăng ký theo điểm i khoản 1 Điều 15 Nghị định số 99/2022/NĐ-CP. Cơ quan đăng ký đã nhận được văn bản số ${n.vb.so} ngày ${n.vb.ngayVb} của ${n.vb.tenCq} về việc ${n.vb.loai.toLowerCase()}.`;
            return `Từ chối đăng ký: hồ sơ vi phạm chỉ tiêu ${c.ma} - ${c.ten}.`;
        }).join('\n');
    }

    // Khối «Kết quả kiểm tra cảnh báo» (UCPS005 khối IX)
    function veKhoi(host, hs) {
        if (!host) return;
        const r = kiem(hs);
        const nhanMuc = m => `<span class="cbdk-badge ${m === 'chan' ? 'do' : 'cam'}">${MUC[m]}</span>`;
        const nhanKq = k => `<span class="cbdk-badge ${k === 'vi_pham' ? 'do-nhat' : 'xam'}">${k === 'vi_pham' ? 'Vi phạm' : 'Chưa kiểm tra được'}</span>`;
        const nguon = c => {
            const n = c.nguon || {};
            if (n.loai === 'van_ban') return `<a href="quan_ly_canh_bao_dang_ky.html?menu=van-ban&xem=${encodeURIComponent(n.vb.id)}" target="_blank" rel="noopener">${esc(n.vb.so)}</a>`;
            if (n.loai === 'trung_lap') {   // 01 liên kết cho mỗi nhóm chưa rà soát, mở MH02 Lọc phiếu trùng lặp tại tab mới
                if (hs.khongQuyenLocTrung) return '-';   // không có quyền Lọc phiếu trùng lặp: không có Xem so sánh
                const gs = global.TRUNGLAP && TRUNGLAP.groupsOf ? TRUNGLAP.groupsOf(n.so).filter(g => !TRUNGLAP.reviewOf(g)) : [];
                return gs.length ? gs.map((g, i) => `<a href="loc_phieu_trung_lap_chi_tiet.html?id=${encodeURIComponent(g.id)}&tab=1" target="_blank" rel="noopener">Xem so sánh${gs.length > 1 ? ' nhóm ' + (i + 1) : ''}</a>`).join('<br>') : '-';
            }
            if (n.loai === 'ho_so') return hs.khongQuyenLocTrung && hs.donVi && n.coQuan && n.coQuan !== hs.donVi ? esc(n.so) : `<a href="xem_chi_tiet_lich_su_can_bo.html?id=${encodeURIComponent(n.so)}&from=chi_tiet" target="_blank" rel="noopener">${esc(n.so)}</a>`;   // hồ sơ trùng CT05 thuộc Trung tâm khác và người dùng không có quyền Lọc phiếu trùng lặp: dạng chữ
            return '-';
        };
        const than = r.ketQua.length
            ? r.ketQua.map(c => `<tr class="${c.muc === 'chan' ? 'cbdk-chan' : 'cbdk-cb'}"><td>${esc(c.ma)}</td><td>${esc(c.ten)}</td><td>${nhanMuc(c.muc)}</td><td>${nhanKq(c.kq)}</td><td>${esc(c.chiTiet)}</td><td>${nguon(c)}</td></tr>`).join('')
            : '<tr class="cbdk-ok"><td colspan="6"><i class="fa-solid fa-circle-check"></i> Không phát hiện cảnh báo.</td></tr>';
        host.innerHTML = `<div class="cbdk-khoi" id="sectionCanhBao">
            <div class="cbdk-dau"><span class="cbdk-tieu-de"><i class="fa-solid fa-shield-halved"></i> Kết quả kiểm tra cảnh báo</span>
                <span class="cbdk-luc">Kiểm lúc ${esc(r.luc)} <button type="button" class="cbdk-nut" title="Kiểm tra lại" aria-label="Kiểm tra lại"><i class="fa-solid fa-rotate"></i></button></span></div>
            <div class="cbdk-bang-khung"><table class="cbdk-bang"><thead><tr><th>Mã chỉ tiêu</th><th>Tên chỉ tiêu</th><th>Mức xử lý</th><th>Kết quả</th><th>Chi tiết</th><th>Nguồn đối chiếu</th></tr></thead><tbody>${than}</tbody></table></div>
            ${r.chan.some(c => c.kq === 'vi_pham') ? '<div class="cbdk-chan-ghi"><i class="fa-solid fa-ban"></i> Hồ sơ vi phạm chỉ tiêu chặn duyệt, không thể Duyệt, Trình ký, Ký duyệt hoặc ban hành Văn bản chứng nhận. Vui lòng từ chối hồ sơ.</div>'
                : r.chan.length ? '<div class="cbdk-chan-ghi cbdk-chua-kiem"><i class="fa-solid fa-triangle-exclamation"></i> Chưa kiểm tra được tài sản kê biên với hệ thống thi hành án dân sự. Hồ sơ chưa thể Duyệt, Trình ký, Ký duyệt hoặc ban hành Văn bản chứng nhận. Vui lòng click Kiểm tra lại sau.</div>' : ''}
        </div>`;
        host.querySelector('.cbdk-nut').onclick = () => veKhoi(host, hs);
        napCss();
    }
    function napCss() {
        if (document.getElementById('cbdkCss')) return;
        const st = document.createElement('style'); st.id = 'cbdkCss';
        st.textContent = `.cbdk-khoi{border:1px solid #E2E8F0;border-radius:10px;background:#fff;margin:14px 0;overflow:hidden}
.cbdk-dau{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#F8FAFC;border-bottom:1px solid #E2E8F0}
.cbdk-tieu-de{font-weight:700;color:#1E3A8A;font-size:14px}.cbdk-tieu-de i{margin-right:6px}
.cbdk-luc{font-size:12px;color:#64748B;display:flex;align-items:center;gap:6px}
.cbdk-nut{border:1px solid #CBD5E1;background:#fff;border-radius:6px;width:28px;height:28px;cursor:pointer;color:#1E3A8A}
.cbdk-bang-khung{overflow-x:auto}.cbdk-bang{width:100%;border-collapse:collapse;font-size:13px}
.cbdk-bang th{background:#F1F5F9;text-align:left;padding:8px 10px;font-weight:600;color:#334155;white-space:nowrap}
.cbdk-bang td{padding:8px 10px;border-top:1px solid #E2E8F0;vertical-align:top}
.cbdk-chan td{background:#FEF2F2}.cbdk-cb td{background:#FFF7ED}.cbdk-ok td{background:#F0FDF4;color:#166534;font-weight:600}
.cbdk-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
.cbdk-badge.do{background:#DC2626;color:#fff}.cbdk-badge.cam{background:#F59E0B;color:#fff}.cbdk-badge.do-nhat{background:#FEE2E2;color:#B91C1C}.cbdk-badge.xam{background:#E2E8F0;color:#475569}
.cbdk-chan-ghi{padding:10px 14px;color:#B91C1C;font-weight:600;font-size:13px;border-top:1px solid #FECACA;background:#FFF}`;
        document.head.appendChild(st);
    }

    global.CanhBaoDK = { LOAI_HS, MUC, TRANG_THAI, CT_MAC_DINH, chiTieu, luuChiTieu, vanBan, luuVanBan, vbHieuLuc, vbHetHan, loaiChuan, kiem, kiemTruocThaoTac, loiChan, lyDoTuChoi, veKhoi, gioNay, esc, chuan, coNghia, cungTaiSan };
})(window);
