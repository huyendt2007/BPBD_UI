/*
 * btnn_hoi_dap_tu_dong.js — Trả lời tự động từ thư viện «Câu hỏi và trả lời thường gặp» của phân hệ BTNN.
 * Dùng chung cho btnn_chatbot.js (khung chat Hỏi đáp tự động) và kiem_tra_thu_nghiem_hoi_dap.html (Kiểm tra thử nghiệm ứng dụng hỏi đáp).
 * SRS: Tai_lieu_SRS/03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoiDap_TuDong.md, SRS_BTNN_KiemTra_ThuNghiem_HoiDap.md
 *
 * Thư viện đọc và ghi chung khóa localStorage faq_documents_btnn với trang quan_ly_cau_hoi_faq.html?system=btnn,
 * nên câu trả lời sửa ở trang nào cũng có hiệu lực ngay ở trang kia. Chưa có dữ liệu thì nạp bộ mẫu dưới đây (chép từ trang FAQ).
 */
(function () {
    'use strict';
    const KHOA_TV = 'faq_documents_btnn', KHOA_LS = 'btnn_hdtd_lich_su_v1', KHOA_KT = 'btnn_hdtd_kiem_tra_v1';
    const HD = 'Hoạt động', DA_TL = 'Đã trả lời', CHUA_TL = 'Chưa tìm thấy câu trả lời';
    const NGUONG = 60;      // mức độ khớp tối thiểu (%) để trả lời
    const TOI_THIEU = 2;    // câu hỏi có ít hơn 02 từ khóa thì mẫu số của mức độ khớp tính là 02
    const SO_GOI_Y = 3;     // số câu hỏi gợi ý khi chưa tìm thấy câu trả lời
    const NGUOI_DUNG = 'Nguyễn Văn Cán Bộ';

    const MAU = [
        { id: 101, cauHoi: "Thời hiệu yêu cầu bồi thường nhà nước là bao lâu kể từ ngày nhận được văn bản làm căn cứ?", thuTuHienThi: 1, ngayTao: "15/01/2026", traLoi: "Theo khoản 1 Điều 6 Luật Trách nhiệm bồi thường của Nhà nước 2017, thời hiệu yêu cầu bồi thường là 03 năm kể từ ngày người có quyền yêu cầu nhận được văn bản làm căn cứ yêu cầu bồi thường, trừ trường hợp yêu cầu bồi thường trong quá trình tố tụng hình sự hoặc có trở ngại khách quan.", tags: "thời hiệu, yêu cầu bồi thường, Điều 6", files: ["Luat_TNBTCNN_2017.pdf"], media: [], isDeleted: 0 },
        { id: 102, cauHoi: "Cơ quan nào có trách nhiệm giải quyết bồi thường trong hoạt động quản lý hành chính?", thuTuHienThi: 2, ngayTao: "18/01/2026", traLoi: "Theo Điều 33 Luật TNBTCNN 2017, cơ quan giải quyết bồi thường trong quản lý hành chính là cơ quan quản lý trực tiếp người thi hành công vụ gây thiệt hại tại thời điểm thụ lý hồ sơ yêu cầu bồi thường.", tags: "cơ quan giải quyết bồi thường, quản lý hành chính, Điều 33", files: [], media: [], isDeleted: 0 },
        { id: 103, cauHoi: "Hồ sơ yêu cầu bồi thường nhà nước bao gồm những tài liệu gì?", thuTuHienThi: 3, ngayTao: "22/01/2026", traLoi: "Hồ sơ yêu cầu bồi thường theo Điều 41 Luật TNBTCNN gồm:<br>1. Văn bản yêu cầu bồi thường (theo mẫu quy định).<br>2. Văn bản làm căn cứ yêu cầu bồi thường.<br>3. Giấy tờ chứng minh nhân thân, tư cách đại diện.<br>4. Tài liệu, chứng cứ chứng minh thiệt hại thực tế phát sinh.", tags: "hồ sơ bồi thường, văn bản yêu cầu, Điều 41", files: ["Mau_VanBan_YeuCau_BoiThuong.pdf"], media: [], isDeleted: 0 },
        { id: 104, cauHoi: "Các khoản thiệt hại nào được Nhà nước bồi thường theo quy định?", thuTuHienThi: 4, ngayTao: "25/01/2026", traLoi: "Nhà nước bồi thường các khoản thiệt hại quy định tại Mục 2 Chương II Luật TNBTCNN gồm: Thiệt hại do tài sản bị xâm phạm; Thiệt hại do thu nhập thực tế bị mất hoặc giảm sút; Thiệt hại về vật chất do người bị thiệt hại chết hoặc bị tổn hại sức khỏe; Thiệt hại về tinh thần; và Các chi phí hợp lý khác phát sinh.", tags: "phạm vi bồi thường, thiệt hại tinh thần, chi phí hợp lý", files: [], media: [], isDeleted: 0 },
        { id: 105, cauHoi: "Việc tạm ứng kinh phí bồi thường được thực hiện trong những trường hợp nào?", thuTuHienThi: 5, ngayTao: "28/01/2026", traLoi: "Theo Điều 44 Luật TNBTCNN, cơ quan giải quyết bồi thường thực hiện tạm ứng kinh phí bồi thường đối với các khoản thiệt hại về tinh thần, thiệt hại do tính mạng, sức khỏe bị xâm phạm khi người yêu cầu có đơn đề nghị tạm ứng.", tags: "tạm ứng kinh phí, Điều 44", files: [], media: [], isDeleted: 0 },
        { id: 106, cauHoi: "Thời hạn thương lượng việc bồi thường thiệt hại được quy định là bao nhiêu ngày?", thuTuHienThi: 6, ngayTao: "02/02/2026", traLoi: "Theo khoản 1 Điều 46 Luật TNBTCNN, thời hạn thương lượng bồi thường tối đa không quá 20 ngày; đối với vụ việc phức tạp, thời hạn thương lượng có thể được gia hạn một lần nhưng không quá 15 ngày.", tags: "thời hạn thương lượng, gia hạn thương lượng, Điều 46", files: ["QuyTrinh_ThuongLuong_BoiThuong.pdf"], media: [], isDeleted: 0 },
        { id: 107, cauHoi: "Phục hồi danh dự cho người bị thiệt hại trong tố tụng hình sự được thực hiện theo những hình thức nào?", thuTuHienThi: 7, ngayTao: "06/02/2026", traLoi: "Theo Điều 56 Luật TNBTCNN, phục hồi danh dự được thực hiện bằng 02 hình thức:<br>1. Trực tiếp xin lỗi và cải chính công khai tại nơi cư trú hoặc nơi làm việc của người bị thiệt hại.<br>2. Đăng báo xin lỗi và cải chính công khai trên 01 tờ báo trung ương và 01 tờ báo địa phương trong 03 số liên tiếp.", tags: "phục hồi danh dự, xin lỗi cải chính, đăng báo, Điều 56", files: [], media: [], isDeleted: 0 },
        { id: 108, cauHoi: "Thời hạn chi trả tiền bồi thường sau khi có quyết định giải quyết bồi thường có hiệu lực pháp luật?", thuTuHienThi: 8, ngayTao: "10/02/2026", traLoi: "Theo Điều 54 Luật TNBTCNN, trong thời hạn 02 ngày làm việc kể từ ngày nhận được kinh phí từ cơ quan tài chính, cơ quan giải quyết bồi thường phải thực hiện chi trả ngay cho người bị thiệt hại hoặc người đại diện hợp pháp.", tags: "chi trả tiền bồi thường, thời hạn cấp phát, Điều 54", files: [], media: [], isDeleted: 0 },
        { id: 109, cauHoi: "Trách nhiệm hoàn trả của người thi hành công vụ có lỗi gây ra thiệt hại được xác định ra sao?", thuTuHienThi: 9, ngayTao: "15/02/2026", traLoi: "Theo Điều 65 Luật TNBTCNN, người thi hành công vụ có lỗi cố ý gây thiệt hại mà chưa đến mức bị truy cứu trách nhiệm hình sự thì mức hoàn trả từ 30 đến 50 tháng lương của người đó. Nếu có lỗi vô ý thì mức hoàn trả từ 03 đến 05 tháng lương.", tags: "trách nhiệm hoàn trả, lỗi cố ý, mức lương hoàn trả, Điều 65", files: ["NghiDinh_QuyDinh_HoanTra.pdf"], media: [], isDeleted: 0 },
        { id: 110, cauHoi: "Người yêu cầu bồi thường có phải nộp án phí khi khởi kiện ra Tòa án giải quyết bồi thường không?", thuTuHienThi: 10, ngayTao: "20/02/2026", traLoi: "Theo khoản 3 Điều 52 Luật TNBTCNN, người yêu cầu bồi thường không phải nộp tiền án phí, lệ phí Tòa án khi khởi kiện yêu cầu Tòa án giải quyết bồi thường nhà nước.", tags: "án phí, miễn lệ phí Tòa án, Điều 52", files: [], media: [], isDeleted: 0 },
        { id: 111, cauHoi: "Trường hợp văn bản làm căn cứ yêu cầu bồi thường bị hủy bỏ hoặc đình chỉ thì xử lý như thế nào?", thuTuHienThi: 11, ngayTao: "24/02/2026", traLoi: "Theo Điều 10 Luật TNBTCNN, cơ quan giải quyết bồi thường phải tạm đình chỉ hoặc đình chỉ việc giải quyết bồi thường khi văn bản làm căn cứ yêu cầu bồi thường đang bị khiếu nại, kháng nghị hoặc bị cơ quan có thẩm quyền tạm đình chỉ thi hành.", tags: "tạm đình chỉ, hủy bỏ văn bản căn cứ, Điều 10", files: [], media: [], trangThaiHD: "Ngưng hoạt động", isDeleted: 0 },
        { id: 112, cauHoi: "Người yêu cầu bồi thường có được ủy quyền cho luật sư nộp hồ sơ và tham gia thương lượng không?", thuTuHienThi: 12, ngayTao: "28/02/2026", traLoi: "Có. Theo khoản 2 Điều 41 Luật TNBTCNN, người yêu cầu bồi thường có quyền ủy quyền bằng văn bản công chứng/chứng thực cho luật sư hoặc người đại diện hợp pháp để thực hiện các thủ tục yêu cầu bồi thường và tham gia phiên thương lượng.", tags: "ủy quyền, luật sư, người đại diện hợp pháp", files: ["Mau_GiayUyQuyen_LuatSu.pdf"], media: [], isDeleted: 0 },
        { id: 113, cauHoi: "Cơ quan nào giải quyết bồi thường khi có nhiều người thuộc các cơ quan khác nhau cùng thi hành công vụ gây thiệt hại?", thuTuHienThi: 13, ngayTao: "03/03/2026", traLoi: "Theo Điều 38 Luật TNBTCNN, cơ quan chủ trì thực hiện nhiệm vụ công vụ là cơ quan có trách nhiệm thụ lý và giải quyết bồi thường. Các cơ quan khác có trách nhiệm phối hợp và đóng góp kinh phí bồi thường theo tỷ lệ lỗi.", tags: "nhiều cơ quan cùng gây thiệt hại, cơ quan chủ trì, Điều 38", files: [], media: [], isDeleted: 0 },
        { id: 114, cauHoi: "Khi nào người bị thiệt hại có quyền khởi kiện yêu cầu Tòa án giải quyết bồi thường?", thuTuHienThi: 14, ngayTao: "08/03/2026", traLoi: "Theo Điều 52 Luật TNBTCNN, người bị thiệt hại có quyền khởi kiện ra Tòa án trong thời hạn 15 ngày kể từ ngày nhận được quyết định giải quyết bồi thường mà không đồng ý, hoặc kể từ ngày hết thời hạn ra quyết định mà cơ quan giải quyết không ban hành quyết định.", tags: "khởi kiện Tòa án, thời hạn khởi kiện, Điều 52", files: [], media: [], isDeleted: 0 },
        { id: 115, cauHoi: "Mức bồi thường thiệt hại về tinh thần trong trường hợp bị tạm giữ, tạm giam oan sai được tính thế nào?", thuTuHienThi: 15, ngayTao: "12/03/2026", traLoi: "Theo khoản 1 Điều 27 Luật TNBTCNN, thiệt hại về tinh thần do bị tạm giữ, tạm giam, chấp hành hình phạt tù oan được xác định bằng 01 ngày tạm giữ, tạm giam bằng 03 ngày lương cơ sở do Nhà nước quy định tại thời điểm thụ lý.", tags: "tạm giam oan, thiệt hại tinh thần, lương cơ sở, Điều 27", files: [], media: [], isDeleted: 0 },
        { id: 116, cauHoi: "Thời hạn xem xét, ra quyết định hoàn trả của người thi hành công vụ là bao lâu?", thuTuHienThi: 16, ngayTao: "18/03/2026", traLoi: "Theo Điều 66 Luật TNBTCNN, trong thời hạn 20 ngày kể từ ngày hoàn thành việc chi trả tiền bồi thường, Thủ trưởng cơ quan giải quyết bồi thường phải thành lập Hội đồng xem xét trách nhiệm hoàn trả và ban hành quyết định hoàn trả.", tags: "Hội đồng hoàn trả, quyết định hoàn trả, Điều 66", files: [], media: [], isDeleted: 0 },
        { id: 117, cauHoi: "Hồ sơ đề nghị cơ quan tài chính cấp kinh phí chi trả bồi thường bao gồm những tài liệu gì?", thuTuHienThi: 17, ngayTao: "22/03/2026", traLoi: "Hồ sơ cấp kinh phí gửi cơ quan tài chính gồm: Văn bản đề nghị cấp kinh phí; Bản sao Quyết định giải quyết bồi thường hoặc Bản án có hiệu lực pháp luật; và Biên bản thương lượng thành (nếu có).", tags: "cấp phát kinh phí bồi thường, cơ quan tài chính", files: ["Mau_HoSo_XinCapKinhPhi.pdf"], media: [], isDeleted: 0 },
        { id: 118, cauHoi: "Các trường hợp Nhà nước không chịu trách nhiệm bồi thường theo Điều 32 Luật TNBTCNN?", thuTuHienThi: 18, ngayTao: "26/03/2026", traLoi: "Nhà nước không bồi thường trong các trường hợp: Thiệt hại xảy ra hoàn toàn do lỗi của người bị thiệt hại; Thiệt hại xảy ra trong trường hợp bất khả kháng hoặc tình thế cấp thiết theo quy định của Bộ luật Dân sự; Người bị thiệt hại cố ý khai báo gian dối để nhận bồi thường.", tags: "miễn trách nhiệm bồi thường, bất khả kháng, Điều 32", files: [], media: [], trangThaiHD: "Ngưng hoạt động", isDeleted: 0 },
        { id: 119, cauHoi: "Thủ tục xin lỗi và cải chính công khai tại nơi cư trú của người bị oan được tiến hành như thế nào?", thuTuHienThi: 19, ngayTao: "30/03/2026", traLoi: "Theo Điều 58 Luật TNBTCNN, trong thời hạn 15 ngày kể từ ngày văn bản làm căn cứ phục hồi danh dự có hiệu lực, cơ quan có thẩm quyền phải phối hợp với UBND cấp xã nơi người bị thiệt hại cư trú để tổ chức buổi trực tiếp xin lỗi và cải chính công khai với sự tham gia của đại diện chính quyền, đoàn thể và người dân.", tags: "thủ tục xin lỗi công khai, UBND cấp xã, Điều 58", files: [], media: [], isDeleted: 0 },
        { id: 200, cauHoi: "Cơ quan quản lý nhà nước về công tác bồi thường ở địa phương là cơ quan nào và có nhiệm vụ gì?", thuTuHienThi: 20, ngayTao: "05/04/2026", traLoi: "Theo Điều 74 Luật TNBTCNN, Ủy ban nhân dân cấp tỉnh thực hiện quản lý nhà nước về công tác bồi thường tại địa phương; Sở Tư pháp là cơ quan chuyên môn giúp UBND cấp tỉnh thực hiện nhiệm vụ theo dõi, đôn đốc, kiểm tra và thống kê công tác bồi thường nhà nước trên địa bàn tỉnh.", tags: "quản lý nhà nước, Sở Tư pháp, Điều 74", files: ["HuongDan_NghiepVu_STP.pdf"], media: [], isDeleted: 0 }
    ];

    /* ---------- Thư viện câu hỏi ---------- */
    const doc = (k, macDinh) => { try { return JSON.parse(localStorage.getItem(k)) || macDinh; } catch (e) { return macDinh; } };
    const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* trình duyệt hết chỗ lưu: giữ dữ liệu trong phiên */ } };
    let nhoTv = null;
    function thuVien() {
        let ds = doc(KHOA_TV, nhoTv);
        if (!ds || !ds.length) { ds = JSON.parse(JSON.stringify(MAU)); ghi(KHOA_TV, ds); }
        nhoTv = ds;
        return ds;
    }
    const luuThuVien = ds => { nhoTv = ds; ghi(KHOA_TV, ds); };
    const trangThaiTv = d => d.trangThaiHD || (MAU.find(m => m.id === d.id) || {}).trangThaiHD || HD;

    /* ---------- So khớp câu hỏi ----------
       Chữ thường, bỏ dấu câu; dấu thanh đưa về cuối âm tiết nên «Tòa» và «Toà» như nhau.
       Câu hỏi nhập không dấu thì so không dấu, nhập có dấu thì so có dấu. */
    const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    const chuanHoa = s => boDau(String(s || '').toLowerCase()).replace(/[^a-z0-9]+/g, ' ').trim();
    const coDau = s => String(s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').map(t => {
        const tach = t.normalize('NFD'), thanh = (tach.match(/[\u0300\u0301\u0303\u0309\u0323]/g) || []).join('');
        return tach.replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC') + thanh;
    }).join(' ');
    const CUM_CHUNG = ['bồi thường', 'nhà nước', 'yêu cầu', 'trường hợp', 'như thế nào', 'thế nào', 'bao nhiêu', 'bao lâu', 'bao gồm'];
    const TU_CHUNG = 'là và của có cho trong theo khi thì như nào gì mấy được bị về tại với hay hoặc không những các một ai đâu sao ra đến từ kể phải cần nếu gồm tôi đó'.split(' ');
    const BO = { co: { cum: CUM_CHUNG.map(coDau), tu: new Set(TU_CHUNG.map(coDau)), doi: coDau }, khong: { cum: CUM_CHUNG.map(chuanHoa), tu: new Set(TU_CHUNG.map(chuanHoa)), doi: chuanHoa } };
    const kieu = cauHoi => BO[/[^\u0000-\u007f]/.test(String(cauHoi || '').normalize('NFC').replace(/[^\p{L}]/gu, '')) ? 'co' : 'khong'];
    function tuKhoa(s, k) {
        let c = ' ' + k.doi(s) + ' ';
        k.cum.forEach(x => { c = c.split(' ' + x + ' ').join('  '); });
        return [...new Set(c.split(' ').filter(t => t && !k.tu.has(t)))];
    }
    /* Trả về mọi câu Hoạt động có từ khóa trùng, xếp từ mức độ khớp cao xuống thấp */
    function xepHang(cauHoi) {
        const k = kieu(cauHoi), q = tuKhoa(cauHoi, k), goc = k.doi(cauHoi);
        return thuVien().filter(d => trangThaiTv(d) === HD).map(d => {
            const t = tuKhoa(d.cauHoi, k), trung = q.filter(x => t.includes(x)).length, giong = k.doi(d.cauHoi) === goc;
            return { d, muc: giong ? 100 : Math.round(trung / Math.max(q.length, TOI_THIEU) * 100), phu: giong ? 2 : (t.length ? trung / t.length : 0) };
        }).filter(x => x.muc > 0)
            .sort((a, b) => b.muc - a.muc || b.phu - a.phu || (a.d.thuTuHienThi || 1e9) - (b.d.thuTuHienThi || 1e9));
    }
    function traLoi(cauHoi) {
        const ds = xepHang(cauHoi), nhat = ds[0];
        const goiY = ds.slice(0, SO_GOI_Y).map(x => ({ id: x.d.id, cauHoi: x.d.cauHoi, muc: x.muc }));
        if (nhat && nhat.muc >= NGUONG) {
            return { ketQua: DA_TL, muc: nhat.muc, idTv: nhat.d.id, cauHoiTv: nhat.d.cauHoi, traLoi: nhat.d.traLoi || '', files: nhat.d.files || [], goiY };
        }
        return { ketQua: CHUA_TL, muc: nhat ? nhat.muc : 0, idTv: null, cauHoiTv: '', traLoi: '', files: [], goiY };
    }

    /* ---------- Ngày giờ, chữ ---------- */
    const hai = n => String(n).padStart(2, '0');
    const gio = d => `${hai(d.getDate())}/${hai(d.getMonth() + 1)}/${d.getFullYear()} ${hai(d.getHours())}:${hai(d.getMinutes())}:${hai(d.getSeconds())}`;
    const ngay = d => gio(d).slice(0, 10);
    const soNgay = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : null; };
    const chu = html => { const x = document.createElement('div'); x.innerHTML = String(html || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n'); return x.textContent.replace(/\n{2,}/g, '\n').trim(); };
    const chua = (s, tim) => !tim || chuanHoa(s).includes(chuanHoa(tim));

    /* ---------- Lịch sử hỏi đáp, lịch sử kiểm tra (dữ liệu mẫu tính theo ngày hiện tại) ---------- */
    const lui = (ngayTruoc, h, m, s) => { const d = new Date(); d.setDate(d.getDate() - ngayTruoc); d.setHours(h, m, s, 0); return d; };
    function mauLichSu() {
        return [
            [1, 16, 5, 12, 'Hồ sơ yêu cầu bồi thường gồm những tài liệu gì?', 5, 'Hữu ích', ''],
            [1, 9, 41, 3, 'Chi phí giám định thiệt hại do ai chịu?', 0, '', ''],
            [2, 14, 22, 47, 'Thời hiệu yêu cầu bồi thường là mấy năm?', 5, 'Hữu ích', 'Câu trả lời nêu rõ điều luật, dùng được ngay.'],
            [3, 10, 8, 30, 'Tạm ứng kinh phí bồi thường khi nào?', 4, 'Hữu ích', ''],
            [5, 15, 37, 9, 'Thời hạn chi trả tiền bồi thường là bao lâu?', 3, 'Hữu ích', ''],
            [6, 8, 54, 26, 'Luật sư có được nộp hồ sơ thay không?', 4, 'Hữu ích', ''],
            [8, 11, 13, 55, 'Mức hoàn trả của người thi hành công vụ', 2, 'Chưa hữu ích', 'Cần trả lời về mức hoàn trả, không phải thời hạn.'],
            [9, 16, 46, 18, 'Người yêu cầu bồi thường có phải nộp án phí không?', 5, 'Hữu ích', ''],
            [12, 9, 27, 41, 'Phục hồi danh dự được thực hiện theo hình thức nào?', 0, '', ''],
            [14, 13, 59, 2, 'Nộp hồ sơ yêu cầu bồi thường qua ứng dụng định danh điện tử được không?', 0, '', ''],
            [17, 10, 31, 36, 'Bị tạm giam oan được bồi thường tinh thần thế nào?', 5, 'Hữu ích', ''],
            [20, 15, 2, 14, 'Khi nào người bị thiệt hại được khởi kiện ra Tòa án?', 4, 'Hữu ích', ''],
            [23, 8, 40, 50, 'Thời hạn thương lượng việc bồi thường', 1, 'Chưa hữu ích', 'Chưa nêu trường hợp được kéo dài thời hạn.'],
            [27, 14, 18, 7, 'Sở Tư pháp có nhiệm vụ gì trong công tác bồi thường ở địa phương?', 0, '', '']
        ].map(([n, h, m, s, cauHoi, diem, danhGia, nhanXet], i) => Object.assign({ id: 'LS' + (100 - i), thoiDiem: gio(lui(n, h, m, s)), nguoi: NGUOI_DUNG, cauHoi, diem, danhGia, nhanXet }, traLoi(cauHoi)));
    }
    function mauKiemTra() {
        return [
            [1, 10, 12, 20, 'Thời hiệu yêu cầu bồi thường nhà nước là mấy năm?', 'Đạt', '', ''],
            [1, 10, 5, 44, 'Ai có quyền yêu cầu bồi thường?', '', '', ''],
            [2, 15, 30, 11, 'Hồ sơ yêu cầu bồi thường gồm những gì?', 'Đạt', '', ''],
            [2, 15, 21, 8, 'Tạm ứng kinh phí bồi thường khi nào?', 'Đạt', 'Câu trả lời đúng, đủ căn cứ.', ''],
            [4, 9, 48, 35, 'Án phí khi khởi kiện yêu cầu bồi thường', 'Đạt', '', ''],
            [4, 9, 33, 2, 'Thời hạn chi trả tiền bồi thường', 'Không đạt', 'Cần nêu rõ mốc bắt đầu tính thời hạn.', 'sua', 'Cơ quan giải quyết bồi thường chi trả tiền bồi thường sau khi nhận được kinh phí.'],
            [6, 14, 26, 57, 'Người thừa kế có được yêu cầu bồi thường không?', '', '', ''],
            [7, 8, 59, 13, 'Bị tạm giam oan được bồi thường tinh thần thế nào?', 'Đạt', '', ''],
            [9, 16, 7, 29, 'Thời hạn ra quyết định hoàn trả là bao lâu?', 'Đạt', '', ''],
            [11, 11, 44, 50, 'Thời hạn thương lượng là bao nhiêu ngày?', 'Đạt', '', ''],
            [13, 13, 38, 6, 'Phục hồi danh dự theo hình thức nào?', 'Đạt', '', ''],
            [15, 10, 16, 32, 'Cơ quan nào quản lý nhà nước về công tác bồi thường ở địa phương?', 'Không đạt', 'Bổ sung nhiệm vụ của Sở Tư pháp.', 'sua', 'Ủy ban nhân dân cấp tỉnh thực hiện quản lý nhà nước về công tác bồi thường tại địa phương.']
        ].map(([n, h, m, s, cauHoi, danhGia, ghiChu, cach, traLoiCu], i) => {
            const kq = traLoi(cauHoi), r = Object.assign({ id: 'KT' + (100 - i), thoiDiem: gio(lui(n, h, m, s)), nguoi: NGUOI_DUNG, cauHoi, danhGia, ghiChu, cach, mongDoi: '' }, kq);
            if (cach) { r.mongDoi = kq.traLoi; r.traLoi = traLoiCu; }
            return r;
        });
    }
    const kho = (khoa, mau) => {
        let ds = null;
        const lay = () => ds || (ds = doc(khoa, null)) || (ds = mau(), ghi(khoa, ds), ds);
        return {
            ds: lay,
            them(r) { lay().unshift(r); ghi(khoa, ds); return r; },
            sua(id, moi) { const r = lay().find(x => x.id === id); Object.assign(r, moi); ghi(khoa, ds); return r; }
        };
    };

    window.HDTD = {
        NGUONG, DA_TL, CHUA_TL, NGUOI_DUNG, traLoi, xepHang, thuVien, luuThuVien, trangThaiTv, trungTen: (a, b) => coDau(a) === coDau(b), chua, chu, gio, ngay, soNgay,
        lichSu: kho(KHOA_LS, mauLichSu), kiemTra: kho(KHOA_KT, mauKiemTra),
        ma: tt => tt + Date.now(),
        /* Hoàn tác dữ liệu mẫu khi chạy thử: HDTD.lamLai() */
        lamLai() { [KHOA_TV, KHOA_LS, KHOA_KT].forEach(k => localStorage.removeItem(k)); location.reload(); }
    };
})();
