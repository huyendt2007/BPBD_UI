/*
 * Quản lý mẫu văn bản (Quản trị hệ thống) - hành vi riêng của trang quan_ly_mau_van_ban.html.
 * Dựng ngày 07/12/2026 theo màn Dev /system/document-templates; SRS Quan_ly_mau_van_ban.md.
 * 31 loại văn bản, căn cứ, tên tệp, ngày tạo và trạng thái nối luồng lấy theo Dev ngày 07/12/2026.
 * Danh mục biến đủ cho «Thông báo từ chối» và «Mẫu 02» (theo Dev); các loại khác dùng bộ biến đầu văn bản chung (dữ liệu mẫu).
 * Tải lên phiên bản mới, khôi phục phiên bản chạy giả lập trên bộ nhớ và localStorage của trang.
 */
(function () {
    'use strict';
    const $ = (s, g) => (g || document).querySelector(s);
    const $$ = (s, g) => Array.from((g || document).querySelectorAll(s));
    const esc = UI.esc;
    const KHOA = 'qtht-mau-van-ban-v1';
    const NGUOI_DANG_NHAP = 'admin';
    const MSG_BAT_BUOC = 'Đây là trường bắt buộc';                                                          // [MSG-ERR-VAL-001]
    const MSG_DINH_DANG = 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .docx.';         // [MSG-ERR-FILE-001]
    const MSG_DUNG_LUONG = 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.';                       // [MSG-ERR-FILE-002]
    const ND30 = 'thể thức theo Nghị định 30/2020/NĐ-CP';

    /* ------------------------------------------------------------ Danh mục biến */
    const B = (ma, loai, bb, moTa, mau) => ({ ma, loai, bb, moTa, mau });
    const BIEN_TU_CHOI = [
        B('TenCoQuanCapTren', 't', 1, 'Tên cơ quan cấp trên của Trung tâm đăng ký (in hoa trên mẫu).', 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước'),
        B('TenCoQuanDangKy', 't', 1, 'Tên Trung tâm đăng ký xử lý hồ sơ - danh mục [DM_08].', 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội'),
        B('DiaDanh', 't', 1, 'Địa danh theo đơn vị xử lý hồ sơ, suy từ tên Trung tâm đăng ký.', 'Hà Nội'),
        B('SoThongBaoTuChoi', 't', 1, 'Số thông báo [STT]/TBTC-[Tên viết tắt Trung tâm], cấp khi ban hành; dự thảo để trống.', '15/TBTC-TTĐK1'),
        B('NgayThangNamBanHanh', 't', 1, '"ngày dd tháng mm năm yyyy" theo ngày Lãnh đạo ký; dự thảo để trống ngày tháng năm.', 'ngày 02 tháng 10 năm 2026'),
        B('TenNguoiNop', 't', 1, 'Kính gửi: họ và tên/tên tổ chức người nộp hồ sơ.', 'Công ty TNHH Mẫu'),
        B('DiaChiNguoiNop', 't', 1, 'Địa chỉ người nộp: [Địa chỉ chi tiết], [Phường/Xã], [Tỉnh/Thành phố].', 'Số 1 phố Mẫu, Phường Mẫu, Thành phố Hà Nội'),
        B('SoDangKy', 't', 1, 'Số đăng ký của hồ sơ bị từ chối.', '2610000123'),
        B('LoaiDangKy', 't', 1, 'Tên loại hình đăng ký - danh mục [DM_04].', 'Đăng ký lần đầu'),
        B('ThoiDiemTiepNhan', 't', 1, 'Thời điểm tiếp nhận hồ sơ, dd/MM/yyyy HH:mm.', '01/10/2026 14:05'),
        B('TenBenBaoDam', 't', 1, 'Tên các Bên bảo đảm, nối bằng dấu phẩy.', 'Nguyễn Văn A'),
        B('TenBenNhanBaoDam', 't', 1, 'Tên các Bên nhận bảo đảm, nối bằng dấu phẩy.', 'Ngân hàng TMCP Mẫu'),
        B('LyDoTuChoi', 't', 1, 'Nguyên văn Lý do từ chối tiếp nhận Cán bộ đã nhập.', 'Hồ sơ thiếu chữ ký của người yêu cầu đăng ký.'),
        B('HuongDanHoanThien', 't', 0, 'Hướng dẫn bổ sung, hoàn thiện hồ sơ (nếu có).', 'Đề nghị bổ sung chữ ký và nộp lại hồ sơ.'),
        B('NgayBanHanhTB', 't', 0, 'Ngày ban hành dạng dd/MM/yyyy; dự thảo để trống.', '02/10/2026'),
        B('TenTrungTamVietTat', 't', 0, 'Mã viết tắt của Trung tâm đăng ký.', 'G15.1205'),
        B('ChucDanhNguoiKy', 't', 1, 'Chức danh của Lãnh đạo được chọn ký; chưa chọn thì là "Người có thẩm quyền của Trung tâm đăng ký giao dịch, tài sản" (in hoa trên mẫu).', 'Giám đốc'),
        B('TenNguoiKy', 't', 0, 'Họ tên Lãnh đạo ký dự kiến; trống khi chưa chọn.', 'Trần Thị B')
    ];
    const BIEN_DAU_BTNN = [
        B('SoHieuNghiDinh', 't', 0, 'Số ký hiệu Nghị định. Giá trị cố định toàn hệ thống. Nếu chưa ban hành: thay bằng .../.../NĐ-CP.', '.../.../NĐ-CP'),
        B('NgayBanHanhNghiDinh', 't', 0, 'Ngày ban hành Nghị định. Định dạng dd/mm/yyyy. Nếu chưa ban hành: thay bằng .../.../...', '.../.../...'),
        B('TenCoQuanChuQuan', 't', 0, 'Tên cơ quan chủ quản của đơn vị cán bộ đang đăng nhập, theo Quản lý cơ cấu tổ chức. Viết in hoa toàn bộ.', 'ỦY BAN NHÂN DÂN THÀNH PHỐ HÀ NỘI'),
        B('TenCoQuanGiaiQuyetBoiThuong', 't', 1, 'Tên đơn vị cán bộ đang đăng nhập (Cơ quan giải quyết bồi thường), theo Quản lý cơ cấu tổ chức. Viết in hoa, in đậm.', 'SỞ TƯ PHÁP THÀNH PHỐ HÀ NỘI'),
        B('DiaDanh', 't', 1, 'Tỉnh/Thành phố của đơn vị cán bộ đang đăng nhập, theo Quản lý cơ cấu tổ chức.', 'Hà Nội'),
        B('ChucVuNguoiDungDau', 't', 0, 'Chức vụ của người đứng đầu cơ quan giải quyết bồi thường hoặc người có thẩm quyền.', 'GIÁM ĐỐC'),
        B('ChucVuNguoiKy', 't', 1, 'Chức vụ đầu tiên theo Loại cơ quan [DM_57] của cơ quan ban hành trong Danh mục Chức vụ [DM_58].', 'GIÁM ĐỐC'),
        B('HoTenNguoiKy', 't', 1, 'Họ và tên của cán bộ, lãnh đạo ký văn bản. In hoa, in đậm dưới phần chữ ký.', 'NGUYỄN VĂN AN'),
        B('SoKyHieuVanBan', 't', 0, 'Số, ký hiệu văn bản theo giá trị trường Số, ký hiệu văn bản trên giao diện.', '15/TB-STP'),
        B('NgayThangNamBanHanh', 't', 1, 'Ngày văn bản. Định dạng: ngày dd tháng mm năm yyyy. Chưa nhập: ngày … tháng … năm …', 'ngày 10 tháng 03 năm 2026')
    ];
    const BIEN_MAU_02 = BIEN_DAU_BTNN.concat([
        B('TenNguoiYeuCauBoiThuong', 't', 1, 'Họ và tên cá nhân hoặc tên tổ chức yêu cầu, lấy theo trường Loại người yêu cầu.', 'Nguyễn Văn Nam'),
        B('DiaChiNguoiYeuCauBoiThuong', 't', 1, 'Ghép các trường Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia của người yêu cầu.', 'Số 12 phố Hàng Bông, Phường Hàng Gai, Hà Nội'),
        B('SoDienThoaiNguoiYeuCau', 't', 1, 'Số điện thoại liên hệ của người yêu cầu bồi thường, lấy từ trường Số điện thoại.', '0912345678'),
        B('NgayTiepNhan', 't', 1, 'Thời điểm tiếp nhận. Định dạng: ngày dd tháng mm năm yyyy.', 'ngày 10 tháng 03 năm 2026'),
        B('HinhThucNopHoSo', 't', 1, 'Lấy theo đúng giá trị của trường Hình thức nộp hồ sơ.', 'trực tiếp'),
        B('DanhSachGiayToTiepNhan', 'k', 1, 'Tên văn bản, căn cứ và tên tài liệu, lấy từ cả hai phần tài liệu trên màn hình Tiếp nhận.', '- Bản án hình sự phúc thẩm số 18/2025/HS-PT'),
        B('NoiNhan', 'k', 1, 'Nơi nhận theo giá trị trường Nơi nhận trên giao diện. Mỗi dòng 01 nơi nhận, in đúng thứ tự.', '- Như trên;\n- Bộ Tư pháp (để biết);\n- Lưu: VT.')
    ]);
    const BIEN_QD_BTNN = BIEN_DAU_BTNN.concat([
        B('CanCu', 'k', 1, 'Căn cứ ban hành văn bản. Mỗi căn cứ 01 dòng, in đúng thứ tự trên giao diện.', 'Căn cứ Luật Trách nhiệm bồi thường của Nhà nước ngày 20 tháng 6 năm 2017;'),
        B('NoiNhan', 'k', 1, 'Nơi nhận theo giá trị trường Nơi nhận trên giao diện. Mỗi dòng 01 nơi nhận, in đúng thứ tự.', '- Như Điều 3;\n- Lưu: VT.')
    ]);
    const BIEN_TB_BTNN = BIEN_DAU_BTNN.concat([
        B('NoiNhan', 'k', 1, 'Nơi nhận theo giá trị trường Nơi nhận trên giao diện. Mỗi dòng 01 nơi nhận, in đúng thứ tự.', '- Như trên;\n- Lưu: VT.')
    ]);
    const BIEN_GCN = BIEN_TU_CHOI.filter(b => ['TenCoQuanCapTren', 'TenCoQuanDangKy', 'DiaDanh', 'SoDangKy', 'LoaiDangKy', 'ThoiDiemTiepNhan', 'TenBenBaoDam', 'TenBenNhanBaoDam', 'ChucDanhNguoiKy', 'TenNguoiKy'].includes(b.ma));

    /* ------------------------------------------------------------ 31 loại văn bản (theo Dev) */
    const L = (ma, ten, ph, canCu, tep, ngay, noi, bien, ghiChu) => ({ ma, ten, ph, canCu, noi, bien,
        phienBan: [{ so: 1, nguon: 'Mẫu dựng sẵn', tep, ghiChu: ghiChu || `Mẫu dựng sẵn theo ${canCu.split(' - ')[0]} và thể thức Nghị định 30/2020/NĐ-CP.`, nguoi: 'system', ngay, apDung: true }] });
    const BTNN = [
        ['02', 'Giấy tiếp nhận yêu cầu bồi thường'], ['03', 'Thông báo bổ sung hồ sơ yêu cầu bồi thường'], ['04', 'Thông báo thụ lý / không thụ lý hồ sơ'],
        ['05', 'Thông báo dừng giải quyết yêu cầu bồi thường'], ['06', 'Quyết định cử người giải quyết bồi thường'], ['07', 'Quyết định tạm ứng kinh phí bồi thường'],
        ['08', 'Thông báo yêu cầu cung cấp tài liệu, chứng cứ xác minh thiệt hại'], ['18', 'Quyết định giải quyết bồi thường'], ['20', 'Quyết định hủy quyết định giải quyết bồi thường'],
        ['21', 'Quyết định sửa chữa, bổ sung quyết định giải quyết'], ['22', 'Quyết định hoãn giải quyết bồi thường'], ['23', 'Quyết định tiếp tục giải quyết bồi thường'],
        ['24', 'Quyết định tạm đình chỉ giải quyết yêu cầu bồi thường'], ['25', 'Quyết định đình chỉ giải quyết yêu cầu bồi thường'], ['26', 'Thông báo tổ chức thực hiện phục hồi danh dự'],
        ['32', 'Thông báo chi trả tiền bồi thường'], ['33', 'Quyết định thành lập Hội đồng xem xét trách nhiệm hoàn trả'], ['34', 'Biên bản làm việc của Hội đồng xem xét trách nhiệm hoàn trả'],
        ['35', 'Văn bản kiến nghị ban hành quyết định hoàn trả'], ['36', 'Quyết định hoàn trả'], ['37', 'Quyết định giảm mức hoàn trả'], ['38', 'Quyết định miễn hoàn trả'],
        ['39', 'Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả'], ['41', 'Danh mục vụ việc giải quyết yêu cầu bồi thường'], ['42', 'Báo cáo công tác bồi thường nhà nước'],
        ['43', 'Tổng hợp tình hình yêu cầu bồi thường, giải quyết bồi thường và chi trả tiền bồi thường']
    ];
    function duLieuGoc() {
        const ds = [
            L('BPBD_TU_CHOI', 'Thông báo từ chối', 'BPBD', 'SRS 4.3.2.3.7 - thể thức văn bản hành chính theo Nghị định 30/2020/NĐ-CP', 'thong-bao-tu-choi.docx', '02/10/2026 15:23', true, BIEN_TU_CHOI, 'Mẫu dựng sẵn theo thể thức Nghị định 30/2020/NĐ-CP và SRS 4.3.2.3.7.'),
            L('BPBD_GCN', 'Giấy chứng nhận đăng ký', 'BPBD', 'Mẫu số 05d - Phụ lục Nghị định 99/2022/NĐ-CP; SRS 4.3.2.3.6', 'Mau_05d_BPBD_Dang_ky_lan_dau_Template.docx', '02/10/2026 15:23', true, BIEN_GCN),
            L('BPBD_GCN_TD', 'Giấy chứng nhận đăng ký thay đổi', 'BPBD', 'Mẫu số 05d - Phụ lục Nghị định 99/2022/NĐ-CP; SRS 4.3.2.3.6', 'Mau_05d_BPBD_Dang_ky_thay_doi_Template.docx', '02/10/2026 15:23', true, BIEN_GCN),
            L('BPBD_CCTT', 'Văn bản cung cấp thông tin', 'BPBD', 'Mẫu số 10d - Phụ lục Nghị định 99/2022/NĐ-CP; SRS 4.3.2.2.7; BR-CCTT-004', 'Mau_10d_BPBD_Cung_cap_thong_tin_Template.docx', '02/10/2026 15:23', false, BIEN_GCN)
        ];
        BTNN.forEach(([so, ten]) => {
            const muon = ['41', '42', '43'].includes(so);
            const bien = so === '02' ? BIEN_MAU_02 : /^(Quyết định)/.test(ten) ? BIEN_QD_BTNN : BIEN_TB_BTNN;
            ds.push(L('BTNN_' + so, `Mẫu ${so} - ${ten}`, 'BTNN', `Mẫu số ${so}/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN (SRS); ${ND30}`, `Mau_${so}_BTNN_Template.docx`, muon ? '03/11/2026 21:30' : '22/10/2026 10:00', !['05', '39'].includes(so), bien));
        });
        ds.push(L('TT08_04', 'Mẫu số 04 (TT 08/2019) - Tình hình thực hiện trách nhiệm hoàn trả', 'BTNN', `Mẫu số 04 (TT 08/2019) - Bảng mapping trường dữ liệu biểu mẫu BTNN (SRS); ${ND30}`, 'Mau_04_TT08_Template.docx', '03/11/2026 21:30', true, BIEN_TB_BTNN));
        // Một loại đã có phiên bản tải lên, để thấy Lịch sử phiên bản và thao tác Khôi phục
        const m02 = ds.find(x => x.ma === 'BTNN_02');
        m02.phienBan[0].apDung = false;
        m02.phienBan.push({ so: 2, nguon: 'Tải lên', tep: 'Mau_02_BTNN_Giay_tiep_nhan_v2.docx', ghiChu: 'Bổ sung dòng Số điện thoại người yêu cầu theo góp ý của Cục Bồi thường nhà nước.', nguoi: 'admin', ngay: '25/11/2026 14:10', apDung: true });
        return ds;
    }
    let ds;
    try { ds = JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) { ds = null; }
    if (!Array.isArray(ds) || ds.length !== 31) ds = duLieuGoc();
    const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) { /* bỏ qua: vẫn chạy trên bộ nhớ */ } };
    const apDung = l => l.phienBan.find(p => p.apDung) || l.phienBan[l.phienBan.length - 1];
    const bayGio = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };

    /* ------------------------------------------------------------ Danh sách loại văn bản (cột trái) */
    let phanHe = '', chon = ds[0].ma;
    function veDanhSach() {
        const loc = ds.filter(l => !phanHe || l.ph === phanHe);
        if (!loc.some(l => l.ma === chon) && loc.length) chon = loc[0].ma;
        $('#dsLoai').innerHTML = loc.map(l => {
            const p = apDung(l);
            return `<div class="mvb-muc${l.ma === chon ? ' chon' : ''}" role="option" aria-selected="${l.ma === chon}" data-ma="${l.ma}" tabindex="0"><i class="fa-regular fa-file-lines"></i><div><div class="mvb-muc-ten">${esc(l.ten)}</div><div class="mvb-muc-phu">Phiên bản ${p.so} · ${esc(p.nguon)}</div></div></div>`;
        }).join('');
        $$('.mvb-muc', $('#dsLoai')).forEach(m => {
            m.onclick = () => { chon = m.dataset.ma; veDanhSach(); veChiTiet(); };
            m.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); m.click(); } };
        });
    }
    $$('#segPhanHe button').forEach(b => b.onclick = () => {
        $$('#segPhanHe button').forEach(x => x.classList.toggle('active', x === b));
        phanHe = b.dataset.ph; veDanhSach(); veChiTiet();
        $('#dsLoai').scrollTop = 0;
    });

    /* ------------------------------------------------------------ Chi tiết mẫu (cột phải) */
    const loaiDang = () => ds.find(l => l.ma === chon);
    function veChiTiet() {
        const l = loaiDang(); if (!l) return;
        const p = apDung(l);
        $('#ctTen').textContent = l.ten;
        $('#ctCanCu').textContent = 'Căn cứ: ' + l.canCu;
        $('#ctPhienBan').innerHTML = `<b>Phiên bản đang áp dụng:</b><span class="the the-xanh">Phiên bản ${p.so}</span><span>${esc(p.nguon)}</span><span class="phu">${esc(p.tep)} · ${esc(p.nguoi)} · ${esc(p.ngay)}</span>`
            + (l.noi ? '<span class="the the-lam">Đã nối luồng sinh văn bản</span>'
                : '<span class="the the-cam">Chưa nối luồng sinh văn bản</span><span class="ghi-chu-noi">Mẫu đã sẵn sàng nhưng chức năng nghiệp vụ chưa dùng tới - sẽ áp dụng khi luồng xử lý được nối.</span>');
        // Danh mục biến
        $('#bangBien tbody').innerHTML = l.bien.map(b => `<tr>
            <td><span class="ma-bien">##${esc(b.ma)}##<button type="button" title="Sao chép" aria-label="Sao chép biến ${esc(b.ma)}" data-chep="##${esc(b.ma)}##"><i class="fa-regular fa-copy"></i></button></span></td>
            <td><span class="the the-xam">${b.loai === 'k' ? 'Biến khối' : 'Biến thường'}</span></td>
            <td class="text-center">${b.bb ? 'Có' : 'Không'}</td>
            <td class="c-mo-ta">${esc(b.moTa)}</td>
            <td class="c-gia-tri">${esc(b.mau).replace(/\n/g, '<br>')}</td></tr>`).join('');
        $$('[data-chep]', $('#bangBien')).forEach(n => n.onclick = () => {
            try { navigator.clipboard && navigator.clipboard.writeText(n.dataset.chep); } catch (e) { /* bỏ qua */ }
            n.classList.add('da-chep'); n.title = 'Đã sao chép'; n.innerHTML = '<i class="fa-solid fa-check"></i>';
            setTimeout(() => { n.classList.remove('da-chep'); n.title = 'Sao chép'; n.innerHTML = '<i class="fa-regular fa-copy"></i>'; }, 2000);
        });
        // Lịch sử phiên bản: phiên bản mới ở trên
        $('#bangLichSu tbody').innerHTML = l.phienBan.slice().sort((a, b) => b.so - a.so).map(v => `<tr>
            <td><div class="cell-strong">Phiên bản ${v.so}</div>${v.apDung ? '<span class="the the-xanh" style="margin-top:4px">Đang áp dụng</span>' : ''}</td>
            <td>${esc(v.nguon)}</td><td>${esc(v.tep)}</td><td style="min-width:240px;white-space:normal">${esc(v.ghiChu || '')}</td>
            <td>${esc(v.nguoi)}</td><td class="nowrap">${esc(v.ngay)}</td>
            <td class="cot-thao-tac"><div class="action-flex">
                ${UI.nutThaoTac('tai-ve', { title: 'Tải xuống', data: { tai: v.so } })}
                ${UI.nutThaoTac('xem-tep', { title: 'Xem trước', data: { xem: v.so } })}
                <button type="button" data-admin-icon-normalized="1" class="icon-btn edit${v.apDung ? ' disabled' : ''}" title="${v.apDung ? 'Khôi phục - Phiên bản đang áp dụng' : 'Khôi phục'}" aria-label="Khôi phục" data-khoi-phuc="${v.so}"${v.apDung ? ' disabled' : ''}><i class="fa-solid fa-arrow-rotate-left"></i></button>
            </div></td></tr>`).join('');
        const bang = $('#bangLichSu');
        bang.tHead.rows[0].cells[6].classList.add('cot-thao-tac');
        bang.style.setProperty('--rong-thao-tac', (3 * 36 + 32) + 'px');
        $$('[data-tai]', bang).forEach(n => n.onclick = () => UI.toast(`Đang tải tệp ${l.phienBan.find(v => v.so === +n.dataset.tai).tep}.`, 'info'));
        $$('[data-xem]', bang).forEach(n => n.onclick = () => UI.toast(`Đang mở bản xem trước PDF của Phiên bản ${n.dataset.xem}.`, 'info'));
        $$('[data-khoi-phuc]:not([disabled])', bang).forEach(n => n.onclick = () => khoiPhuc(l, +n.dataset.khoiPhuc));
    }
    $('#btnTaiMau').onclick = () => UI.toast(`Đang tải tệp ${apDung(loaiDang()).tep}.`, 'info');
    $('#btnXemWord').onclick = () => UI.toast(`Đang tải bản xem trước Word của mẫu «${loaiDang().ten}».`, 'info');
    $('#btnXemPdf').onclick = () => UI.toast(`Đang mở bản xem trước PDF của mẫu «${loaiDang().ten}».`, 'info');

    async function khoiPhuc(l, so) {
        const ok = await UI.xacNhan({ tieuDe: 'Xác nhận', noiDung: `Khôi phục Phiên bản ${so} làm phiên bản đang áp dụng của mẫu "${l.ten}"?` });
        if (!ok) return;
        l.phienBan.forEach(v => { v.apDung = v.so === so; });
        luu(); veDanhSach(); veChiTiet();
        UI.toast('Khôi phục phiên bản thành công.');
    }

    /* ------------------------------------------------------------ MH02 - Popup Tải lên phiên bản mẫu mới */
    let tep = null;
    const vung = $('#vungTep'), oTep = $('#oTep');
    function baoLoiTep(s) { vung.classList.add('is-invalid'); $('#loiTep').textContent = s; $('#loiTep').classList.add('show'); }
    function xoaLoiTep() { vung.classList.remove('is-invalid'); $('#loiTep').classList.remove('show'); }
    function veTep() {
        $('#tepDaChon').innerHTML = tep ? `<div class="tep-chon"><i class="fa-solid fa-file-word"></i><span class="ten" title="${esc(tep.name)}">${esc(tep.name)}</span><span class="co">${(tep.size / 1048576).toFixed(2)} MB</span><button type="button" class="btn-link" data-bo-tep style="color:var(--danger-color)">Xóa</button></div>` : '';
        const b = $('[data-bo-tep]'); if (b) b.onclick = () => { tep = null; veTep(); };
    }
    function nhanTep(f) {
        if (!f) return;
        xoaLoiTep();
        if (!/\.docx$/i.test(f.name)) { tep = null; veTep(); baoLoiTep(MSG_DINH_DANG); return; }
        if (f.size > 20 * 1048576) { tep = null; veTep(); baoLoiTep(MSG_DUNG_LUONG); return; }
        tep = f; veTep();
    }
    vung.addEventListener('click', () => oTep.click());
    vung.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); oTep.click(); } });
    oTep.addEventListener('change', () => { nhanTep(oTep.files[0]); oTep.value = ''; });
    ['dragenter', 'dragover'].forEach(t => vung.addEventListener(t, e => { e.preventDefault(); vung.classList.add('drag'); }));
    ['dragleave', 'drop'].forEach(t => vung.addEventListener(t, e => { e.preventDefault(); vung.classList.remove('drag'); }));
    vung.addEventListener('drop', e => nhanTep(e.dataTransfer.files[0]));

    $('#btnTaiLen').onclick = () => {
        tep = null; veTep(); xoaLoiTep();
        $('#ghiChuPB').value = ''; $('#ghiChuPB').dispatchEvent(new Event('input'));
        $('#ppTaiLenTieuDe').textContent = 'Tải lên phiên bản mẫu mới - ' + loaiDang().ten;
        UI.mo('ppTaiLen');
    };
    $('#btnXacNhanTaiLen').onclick = () => {
        if (!tep) { if (!$('#loiTep').classList.contains('show')) baoLoiTep(MSG_BAT_BUOC); vung.focus(); return; }
        const l = loaiDang(), so = Math.max(...l.phienBan.map(v => v.so)) + 1;
        l.phienBan.forEach(v => { v.apDung = false; });
        l.phienBan.push({ so, nguon: 'Tải lên', tep: tep.name, ghiChu: $('#ghiChuPB').value.trim(), nguoi: NGUOI_DANG_NHAP, ngay: bayGio(), apDung: true });
        luu(); UI.dong('ppTaiLen'); veDanhSach(); veChiTiet();
        UI.toast('Tải lên phiên bản mới thành công.');
    };

    veDanhSach(); veChiTiet();
})();
