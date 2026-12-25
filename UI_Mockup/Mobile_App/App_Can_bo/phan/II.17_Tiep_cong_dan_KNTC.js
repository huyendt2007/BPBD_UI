/* Phần II.17 Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo - Ứng dụng Cán bộ.
   Căn cứ: SRS Phân hệ Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo (Quan_ly_tiep_dan_va_giai_quyet_khieu_nai_to_cao.md:
   UC260.MH01, UC260.MH02, UC260.MH03, UC261.MH01, UC262.MH01); trang Website quan_ly_tiep_dan_kntc.html.
   Viết theo cách của phần mẫu App_Khach_hang/phan/II.01_Xac_thuc.js. */
(function () {
  /* ---------- Hàm cục bộ của phần (đề xuất đưa vào dùng chung: xem báo cáo) ---------- */
  var NAY = '22/12/2026', CAN_BO = 'Nguyễn Thị Thu Trang', DON_VI_CB = 'Phòng Nghiệp vụ 1';
  /* Màu nhãn theo bảng màu dùng chung của Website (xám, xanh, tím, vàng, xanh lá, đỏ) */
  var MAU = { 'Lưu nháp': 'neu', 'Mới tiếp nhận': 'neu', 'Đang xử lý': 'info', 'Chờ bổ sung hồ sơ': 'warn', 'Đã trả lời': 'ok', 'Đã chuyển đơn': 'info', 'Không thụ lý': 'err' };
  function mau(t) { return MAU[t] || mauTag(t); }
  function nhan(t) { return '<span class="tg tg-' + mau(t) + '">' + t + '</span>'; }
  function ngay(s) { var p = String(s || '').split('/'); return p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]).getTime() : NaN; }
  function cach(a, b) { return Math.round((ngay(b) - ngay(a)) / 864e5); }
  function congNgay(s, n) { var t = ngay(s); if (isNaN(t)) return ''; var d = new Date(t + n * 864e5); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function chep(o) { return JSON.parse(JSON.stringify(o)); }
  function dauTT(tt, ma, phu, ic) { return theTT({ tt: tt, ma: ma, phu: phu, ic: ic }).replace(/the-tt t-\w+/, 'the-tt t-' + mau(tt)); }
  function niLop(html, lop) { return html.replace('class="ni"', 'class="ni ' + lop + '"'); }
  function chipsCuon(ds, on) { return chips(ds, on).replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"'); }
  /* Thanh bước 5 phần: thu hẹp ô bước để vừa màn hình */
  function buocN(ds, on) { return buoc(ds, on).replace(/class="st /g, 'style="flex:0 0 62px" class="st '); }
  /* Thanh tiêu đề của form nhiều phần: bên trái là «Hủy bỏ» (đóng form, không lưu), bên phải là nút phụ */
  function navForm(tieuDe, phai) {
    if (AND()) return '<div class="nav"><span class="nv-b" aria-label="Hủy bỏ"><i class="fa-solid fa-xmark"></i></span><span class="nv-t">' + tieuDe + '</span><span class="nv-r">' + (phai || '') + '</span></div>';
    return '<div class="nav nav-ios"><span class="nv-l"><span>Hủy bỏ</span></span><span class="nv-t">' + tieuDe + '</span><span class="nv-r">' + (phai || '') + '</span></div>';
  }
  function nhomXem(dau, ds, k) { return '<div class="gh">' + dau + (k ? '<span class="sua" data-di="' + k + '" style="color:var(--tint)">Sửa</span>' : '') + '</div><div class="grp">' + ds.join('') + '</div>'; }
  function an(html, anDi) { return '<div' + (anDi ? ' style="display:none"' : '') + '>' + html + '</div>'; }
  function khoa(html, k) { return html.replace('class="ck"', 'class="ck" data-k="' + k + '"').replace('class="khoi-tep"', 'class="khoi-tep" data-k="' + k + '"').replace('class="seg"', 'class="seg" data-k="' + k + '"'); }
  function doan(nhanDoan, chu) { return '<div class="card"><div class="r-p">' + nhanDoan + '</div><div style="font-size:15px;line-height:21px;margin-top:2px;white-space:pre-line">' + chu + '</div></div>'; }
  function tenFl(fl) { var n = fl.querySelector('.fl-n'); return n && n.firstChild ? n.firstChild.textContent.replace('*', '').trim() : ''; }
  function flCua(goc, nhanO) { var r = null; [].forEach.call(goc.querySelectorAll('.fl'), function (fl) { if (!r && tenFl(fl) === nhanO) r = fl; }); return r; }
  function docFl(fl) { var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)'); return o ? o.value.trim() : (s ? s.textContent.trim() : ''); }
  function doc(goc, nhanO) { var fl = flCua(goc, nhanO); return fl ? docFl(fl) : ''; }
  function datGt(ip, v) { var o = ip.querySelector('input, textarea'); if (o) { o.value = v; return; } var s = ip.querySelector(':scope > span'); if (s) { s.className = v ? '' : 'ph'; s.textContent = v || 'Chọn'; } }
  function datPh(ip, ph) { var s = ip.querySelector(':scope > span'); if (s) { s.className = 'ph'; s.textContent = ph; } }
  function xoaLoi(goc) { [].forEach.call(goc.querySelectorAll('.er'), function (e) { e.remove(); }); [].forEach.call(goc.querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  function loi(goc, nhanO, chu) {
    var fl = flCua(goc, nhanO); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }
  function loiDuoi(el, chu) { var cu = el.querySelector(':scope > .er'); if (cu) cu.remove(); el.insertAdjacentHTML('beforeend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'); }
  function cuonLoi(goc) { var e = goc.querySelector('.body .er'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function hien(el, on) { if (el) el.style.display = on ? '' : 'none'; }

  /* ---------- Danh mục theo SRS ---------- */
  var HINH_THUC = ['Trực tiếp tại trụ sở', 'Qua bưu điện', 'Qua email', 'Qua điện thoại', 'Khác'];
  var LOAI_VV = ['Khiếu nại', 'Tố cáo', 'Kiến nghị', 'Phản ánh', 'Yêu cầu cung cấp thông tin'];
  var SO_NGAY = { 'Khiếu nại': 30, 'Tố cáo': 30, 'Kiến nghị': 20, 'Phản ánh': 20, 'Yêu cầu cung cấp thông tin': 10 };
  var TT_XL = ['Mới tiếp nhận', 'Đang xử lý', 'Chờ bổ sung hồ sơ', 'Đã trả lời'];
  var TT_LOC = ['Mới tiếp nhận', 'Đang xử lý', 'Chờ bổ sung hồ sơ', 'Đã trả lời', 'Đã chuyển đơn', 'Không thụ lý'];
  var XONG = ['Đã trả lời', 'Đã chuyển đơn', 'Không thụ lý'];
  var TQ = 'Thuộc thẩm quyền giải quyết', CQ = 'Chuyển cơ quan có thẩm quyền khác', KTL = 'Không đủ điều kiện thụ lý (Trả hồ sơ)';
  var KET_LUAN = ['Chấp nhận toàn bộ', 'Chấp nhận một phần', 'Bác đơn phản ánh', 'Đình chỉ giải quyết'];
  var CO_QUAN = ['Sở Tư pháp TP Hà Nội', 'Văn phòng Đăng ký Đất đai', 'Thanh tra Bộ Tư pháp'];
  var GIOI_TINH = ['Nam', 'Nữ'];
  /* Giá trị mẫu của danh mục địa bàn (cấp Tỉnh/Thành phố, Phường/Xã) */
  var DIA_BAN = { 'Thành phố Hà Nội': ['Phường Ba Đình', 'Phường Hoàn Kiếm', 'Phường Cầu Giấy', 'Phường Đống Đa'],
    'Thành phố Hồ Chí Minh': ['Phường Sài Gòn', 'Phường Bến Thành', 'Phường Tân Định'], 'Tỉnh Bắc Ninh': ['Phường Kinh Bắc', 'Phường Bắc Giang'] };
  var BUOC17 = ['II.17-03', 'II.17-04', 'II.17-05', 'II.17-06', 'II.17-07'];
  var CAN_BO_XL = ['Nguyễn Thị Thu Trang', 'Phạm Quang Minh', 'Lê Thị Hồng Nhung', 'Vũ Đức Anh'];
  /* Giá trị mẫu của Cơ sở dữ liệu đăng ký biện pháp bảo đảm, dùng cho nút Liên thông */
  var CSDL = {
    '2612150231': { 'Số hợp đồng bảo đảm': 'HĐTC-0458/2026/HT-HN', 'Loại hình giao dịch': 'Thế chấp tài sản', 'Bên bảo đảm': 'Công ty TNHH Thương mại Minh Phát', 'Bên nhận bảo đảm': 'Ngân hàng TMCP Hưng Thịnh - Chi nhánh Hà Nội', 'Tài sản bảo đảm mô tả': 'Xe ô tô tải nhãn hiệu Hino, biển số 29H-123.45, số khung RLHJF1840LY123456' },
    '2611270458': { 'Số hợp đồng bảo đảm': 'HĐCC-1127/2026/PN', 'Loại hình giao dịch': 'Cầm cố tài sản', 'Bên bảo đảm': 'Bà Phạm Thị Hoa', 'Bên nhận bảo đảm': 'Công ty Cổ phần Dịch vụ cầm đồ Phương Nam', 'Tài sản bảo đảm mô tả': 'Xe mô tô nhãn hiệu Honda, biển số 29E1-456.78' }
  };

  /* Hồ sơ lưu theo nhãn trường (v), ô tích (ck), tệp theo khối (tep) */
  function hs(ma, tt, nguoiTao, v, ck, tep) {
    v['Mã hồ sơ tiếp công dân'] = ma; v['Cán bộ tiếp nhận'] = v['Cán bộ tiếp nhận'] || nguoiTao; v['Đơn vị tiếp nhận'] = v['Đơn vị tiếp nhận'] || DON_VI_CB;
    v['Thời hạn giải quyết theo luật định'] = congNgay(v['Ngày tiếp nhận'], SO_NGAY[v['Loại vụ việc']]);
    return { ma: ma, tt: tt, nguoiTao: nguoiTao, v: v, ck: ck || {}, tep: tep || {} };
  }
  var DU_LIEU = [
    hs('TCD-2026-12-0017', 'Lưu nháp', CAN_BO, { 'Ngày tiếp nhận': '22/12/2026', 'Hình thức tiếp nhận': 'Qua điện thoại', 'Loại vụ việc': 'Phản ánh', 'Loại đối tượng': 'Cá nhân',
      'Họ và tên công dân': 'Đỗ Thị Mai', 'Số CMND/CCCD/Hộ chiếu': '', 'Số điện thoại liên hệ': '0912345678', 'Tóm tắt nội dung yêu cầu, phản ánh': 'Phản ánh việc chậm cung cấp thông tin về biện pháp bảo đảm đối với xe ô tô',
      'Cán bộ được phân công xử lý': CAN_BO, 'Trạng thái xử lý hồ sơ': 'Mới tiếp nhận' }),
    hs('TCD-2026-12-0015', 'Đang xử lý', CAN_BO, { 'Ngày tiếp nhận': '15/12/2026', 'Hình thức tiếp nhận': 'Trực tiếp tại trụ sở', 'Loại vụ việc': 'Khiếu nại', 'Loại đối tượng': 'Cá nhân',
      'Họ và tên công dân': 'Trần Văn Bình', 'Số CMND/CCCD/Hộ chiếu': '001085012345', 'Ngày sinh': '12/08/1985', 'Giới tính': 'Nam', 'Ngày cấp định danh': '20/04/2021',
      'Số điện thoại liên hệ': '0983456123', 'Email nhận phản hồi': 'tranvanbinh85@gmail.com', 'Tỉnh/Thành phố': 'Thành phố Hà Nội', 'Phường/Xã': 'Phường Cầu Giấy', 'Địa chỉ liên hệ / Thường trú': 'Số 18 ngõ 75 phố Trần Quốc Vượng',
      'Họ tên người được ủy quyền': 'Trần Minh Đức', 'CMND/CCCD người được ủy quyền': '001092004567',
      'Số đăng ký BPBĐ liên quan': '2612150231', 'Số hợp đồng bảo đảm': 'HĐTC-0458/2026/HT-HN', 'Loại hình giao dịch': 'Thế chấp tài sản', 'Bên bảo đảm': 'Công ty TNHH Thương mại Minh Phát', 'Bên nhận bảo đảm': 'Ngân hàng TMCP Hưng Thịnh - Chi nhánh Hà Nội', 'Tài sản bảo đảm mô tả': 'Xe ô tô tải nhãn hiệu Hino, biển số 29H-123.45, số khung RLHJF1840LY123456',
      'Tóm tắt nội dung yêu cầu, phản ánh': 'Khiếu nại việc Trung tâm từ chối đăng ký thay đổi nội dung biện pháp bảo đảm',
      'Nội dung chi tiết vụ việc': 'Ngày 05/12/2026, ông Bình nộp hồ sơ đăng ký thay đổi bên bảo đảm. Trung tâm từ chối với lý do phiếu yêu cầu kê khai không đúng số khung của phương tiện.\nÔng Bình cho rằng thông tin kê khai đúng với giấy chứng nhận đăng ký xe.',
      'Căn cứ pháp lý do công dân nêu': 'Điều 15 Nghị định số 99/2022/NĐ-CP', 'Yêu cầu cụ thể của công dân': 'Đề nghị Trung tâm tiếp nhận lại hồ sơ và thực hiện đăng ký thay đổi.',
      'Cán bộ được phân công xử lý': CAN_BO, 'Trạng thái xử lý hồ sơ': 'Đang xử lý', 'Phân loại nội dung xử lý': TQ, 'Ghi chú nội bộ cơ quan': 'Đã đề nghị bộ phận một cửa cung cấp bản chụp phiếu yêu cầu.' },
      { uyQuyen: true }, { uq: [['Giay_uy_quyen_Tran_Minh_Duc.pdf', '420 KB']], tc: [['Don_khieu_nai_Tran_Van_Binh.pdf', '1,1 MB'], ['Giay_chung_nhan_dang_ky_xe.jpg', '860 KB']] }),
    hs('TCD-2026-12-0014', 'Mới tiếp nhận', 'Phạm Quang Minh', { 'Ngày tiếp nhận': '12/12/2026', 'Hình thức tiếp nhận': 'Qua bưu điện', 'Loại vụ việc': 'Tố cáo', 'Loại đối tượng': 'Cá nhân',
      'Họ và tên công dân': 'Lê Văn Hùng', 'Số CMND/CCCD/Hộ chiếu': '036088007788', 'Ngày sinh': '03/02/1988', 'Giới tính': 'Nam', 'Số điện thoại liên hệ': '0904112233', 'Email nhận phản hồi': 'levanhung88@gmail.com',
      'Tỉnh/Thành phố': 'Tỉnh Bắc Ninh', 'Phường/Xã': 'Phường Kinh Bắc', 'Địa chỉ liên hệ / Thường trú': 'Số 6 đường Lý Thái Tổ',
      'Tóm tắt nội dung yêu cầu, phản ánh': 'Tố cáo hành vi nhận tiền để giải quyết hồ sơ đăng ký nhanh', 'Nội dung chi tiết vụ việc': 'Người tố cáo nêu một cá nhân tự xưng là người của Trung tâm đề nghị nộp thêm tiền để giải quyết hồ sơ trong ngày.',
      'Cán bộ được phân công xử lý': 'Phạm Quang Minh', 'Trạng thái xử lý hồ sơ': 'Mới tiếp nhận', 'Phân loại nội dung xử lý': TQ }, { baoMat: true }),
    hs('TCD-2026-12-0009', 'Chờ bổ sung hồ sơ', CAN_BO, { 'Ngày tiếp nhận': '15/12/2026', 'Hình thức tiếp nhận': 'Qua email', 'Loại vụ việc': 'Yêu cầu cung cấp thông tin', 'Loại đối tượng': 'Tổ chức',
      'Tên tổ chức/doanh nghiệp': 'Công ty Cổ phần Đầu tư Hoàng Long', 'Mã số thuế / Số đăng ký doanh nghiệp': '0109876543', 'Người đại diện pháp luật': 'Nguyễn Hoàng Long', 'Chức vụ đại diện': 'Giám đốc',
      'Số điện thoại liên hệ': '02437654321', 'Email nhận phản hồi': 'phaply@hoanglonginvest.vn', 'Tỉnh/Thành phố': 'Thành phố Hà Nội', 'Phường/Xã': 'Phường Đống Đa', 'Địa chỉ liên hệ / Thường trú': 'Tầng 8, số 102 phố Thái Thịnh',
      'Số đăng ký BPBĐ liên quan': '2611270458', 'Tóm tắt nội dung yêu cầu, phản ánh': 'Yêu cầu cung cấp thông tin về các biện pháp bảo đảm đã đăng ký đối với xe mô tô',
      'Nội dung chi tiết vụ việc': 'Công ty đề nghị cung cấp văn bản xác nhận thông tin đăng ký biện pháp bảo đảm để phục vụ việc mua bán tài sản.',
      'Cán bộ được phân công xử lý': CAN_BO, 'Trạng thái xử lý hồ sơ': 'Chờ bổ sung hồ sơ', 'Phân loại nội dung xử lý': TQ,
      'Nội dung yêu cầu bổ sung chi tiết': 'Đề nghị bổ sung văn bản ủy quyền của người đại diện theo pháp luật cho người nộp yêu cầu.' }, { emailBs: true }, { tc: [['Van_ban_de_nghi_cung_cap_thong_tin.pdf', '380 KB']] }),
    hs('TCD-2026-11-0021', 'Đang xử lý', 'Lê Thị Hồng Nhung', { 'Ngày tiếp nhận': '20/11/2026', 'Hình thức tiếp nhận': 'Trực tiếp tại trụ sở', 'Loại vụ việc': 'Kiến nghị', 'Loại đối tượng': 'Tổ chức',
      'Tên tổ chức/doanh nghiệp': 'Hợp tác xã Vận tải Thành Công', 'Mã số thuế / Số đăng ký doanh nghiệp': '0312345678', 'Người đại diện pháp luật': 'Võ Văn Thành', 'Chức vụ đại diện': 'Giám đốc',
      'Số điện thoại liên hệ': '0938777666', 'Email nhận phản hồi': 'htxthanhcong@gmail.com', 'Tỉnh/Thành phố': 'Thành phố Hồ Chí Minh', 'Phường/Xã': 'Phường Tân Định', 'Địa chỉ liên hệ / Thường trú': 'Số 45 đường Hai Bà Trưng',
      'Tóm tắt nội dung yêu cầu, phản ánh': 'Kiến nghị rút ngắn thời gian giải quyết hồ sơ xóa đăng ký biện pháp bảo đảm', 'Nội dung chi tiết vụ việc': 'Hợp tác xã kiến nghị Trung tâm giải quyết hồ sơ xóa đăng ký trong ngày làm việc đối với hồ sơ nộp trực tuyến.',
      'Cán bộ được phân công xử lý': 'Lê Thị Hồng Nhung', 'Trạng thái xử lý hồ sơ': 'Đang xử lý', 'Phân loại nội dung xử lý': TQ }),
    hs('TCD-2026-11-0012', 'Đã trả lời', CAN_BO, { 'Ngày tiếp nhận': '05/11/2026', 'Hình thức tiếp nhận': 'Trực tiếp tại trụ sở', 'Loại vụ việc': 'Khiếu nại', 'Loại đối tượng': 'Cá nhân',
      'Họ và tên công dân': 'Phạm Thị Hoa', 'Số CMND/CCCD/Hộ chiếu': '001179005432', 'Ngày sinh': '21/07/1979', 'Giới tính': 'Nữ', 'Số điện thoại liên hệ': '0976543210', 'Email nhận phản hồi': 'phamthihoa79@gmail.com',
      'Tỉnh/Thành phố': 'Thành phố Hà Nội', 'Phường/Xã': 'Phường Ba Đình', 'Địa chỉ liên hệ / Thường trú': 'Số 12 phố Đội Cấn', 'Số đăng ký BPBĐ liên quan': '2611270458',
      'Tóm tắt nội dung yêu cầu, phản ánh': 'Khiếu nại việc chậm xóa đăng ký biện pháp cầm cố xe mô tô', 'Nội dung chi tiết vụ việc': 'Bà Hoa đã trả hết nợ nhưng biện pháp cầm cố chưa được xóa đăng ký sau 05 ngày làm việc.',
      'Cán bộ được phân công xử lý': CAN_BO, 'Trạng thái xử lý hồ sơ': 'Đã trả lời', 'Phân loại nội dung xử lý': TQ, 'Kết luận giải quyết': 'Chấp nhận một phần', 'Số văn bản kết quả': '125/QĐ-ĐKGDBĐ',
      'Ngày ban hành kết quả': '28/11/2026', 'Tóm tắt kết luận trả lời công dân': 'Trung tâm đã xóa đăng ký biện pháp cầm cố ngày 27/11/2026; việc chậm xóa do bên nhận bảo đảm chưa nộp văn bản đồng ý xóa đăng ký.' },
      { email: true }, { qd: [['Quyet_dinh_giai_quyet_khieu_nai_125.pdf', '640 KB']], tc: [['Don_khieu_nai_Pham_Thi_Hoa.pdf', '720 KB']] }),
    hs('TCD-2026-10-0030', 'Đã chuyển đơn', 'Vũ Đức Anh', { 'Ngày tiếp nhận': '28/10/2026', 'Hình thức tiếp nhận': 'Qua bưu điện', 'Loại vụ việc': 'Phản ánh', 'Loại đối tượng': 'Cá nhân',
      'Họ và tên công dân': 'Hoàng Văn Toàn', 'Số CMND/CCCD/Hộ chiếu': '027090001234', 'Ngày sinh': '15/09/1990', 'Giới tính': 'Nam', 'Số điện thoại liên hệ': '0868123456', 'Email nhận phản hồi': 'hoangvantoan90@gmail.com',
      'Tỉnh/Thành phố': 'Tỉnh Bắc Ninh', 'Phường/Xã': 'Phường Bắc Giang', 'Địa chỉ liên hệ / Thường trú': 'Số 21 đường Xương Giang',
      'Tóm tắt nội dung yêu cầu, phản ánh': 'Phản ánh việc đăng ký thế chấp quyền sử dụng đất chưa được cập nhật', 'Nội dung chi tiết vụ việc': 'Nội dung phản ánh liên quan đến đăng ký thế chấp quyền sử dụng đất, thuộc thẩm quyền của cơ quan đăng ký đất đai.',
      'Cán bộ được phân công xử lý': 'Vũ Đức Anh', 'Trạng thái xử lý hồ sơ': 'Đang xử lý', 'Phân loại nội dung xử lý': CQ, 'Cơ quan được chuyển đến': 'Văn phòng Đăng ký Đất đai', 'Số văn bản chuyển đơn': '98/CV-ĐKGDBĐ' },
      {}, { cv: [['Cong_van_chuyen_don_98.pdf', '310 KB']] }),
    hs('TCD-2026-10-0018', 'Không thụ lý', CAN_BO, { 'Ngày tiếp nhận': '12/10/2026', 'Hình thức tiếp nhận': 'Qua email', 'Loại vụ việc': 'Khiếu nại', 'Loại đối tượng': 'Cá nhân',
      'Họ và tên công dân': 'Bùi Thị Ngọc', 'Số CMND/CCCD/Hộ chiếu': '034185006789', 'Ngày sinh': '08/11/1985', 'Giới tính': 'Nữ', 'Số điện thoại liên hệ': '0915667788', 'Email nhận phản hồi': 'buithingoc85@gmail.com',
      'Tỉnh/Thành phố': 'Thành phố Hà Nội', 'Phường/Xã': 'Phường Hoàn Kiếm', 'Địa chỉ liên hệ / Thường trú': 'Số 9 phố Hàng Bông',
      'Tóm tắt nội dung yêu cầu, phản ánh': 'Khiếu nại kết quả đăng ký biện pháp bảo đảm năm 2023', 'Nội dung chi tiết vụ việc': 'Bà Ngọc khiếu nại kết quả đăng ký biện pháp bảo đảm thực hiện năm 2023.',
      'Cán bộ được phân công xử lý': CAN_BO, 'Trạng thái xử lý hồ sơ': 'Đang xử lý', 'Phân loại nội dung xử lý': KTL, 'Lý do từ chối thụ lý (nêu rõ căn cứ)': 'Đơn khiếu nại gửi sau khi đã hết thời hiệu khiếu nại theo quy định của Luật Khiếu nại.' },
      {}, { tl: [['Van_ban_tu_choi_thu_ly.pdf', '280 KB']] })
  ];
  var LOC_MD = { ma: '', loai: 'Tất cả', tt: 'Tất cả', ten: '', dinhDanh: '', soDk: '', tu: '', den: '', quaHan: false };

  function ds(tt) { if (!tt.ds17) { tt.ds17 = chep(DU_LIEU); tt.so17 = 18; } return tt.ds17; }
  function loc(tt) { if (!tt.loc17) tt.loc17 = chep(LOC_MD); return tt.loc17; }
  function hsoCua(tt) { var l = ds(tt), m = tt.hs17 || 'TCD-2026-12-0015'; for (var i = 0; i < l.length; i++) if (l[i].ma === m) return l[i]; return l[0]; }
  function laTc(r) { return r.v['Loại đối tượng'] === 'Tổ chức'; }
  function tenNguoi(r) { return laTc(r) ? r.v['Tên tổ chức/doanh nghiệp'] : r.v['Họ và tên công dân']; }
  function dinhDanh(r) { return laTc(r) ? r.v['Mã số thuế / Số đăng ký doanh nghiệp'] : r.v['Số CMND/CCCD/Hộ chiếu']; }
  /* Tố cáo có bảo mật: chỉ cán bộ nhập hồ sơ và Lãnh đạo đơn vị được xem danh tính */
  function biAn(r) { return r.v['Loại vụ việc'] === 'Tố cáo' && r.ck.baoMat && r.nguoiTao !== CAN_BO; }
  function daKhoa(r) { return XONG.indexOf(r.tt) >= 0; }
  function han(r) { return r.v['Thời hạn giải quyết theo luật định']; }
  function quaHan(r) { return !daKhoa(r) && ngay(han(r)) < ngay(NAY); }
  function sapHan(r) { var c = cach(NAY, han(r)); return !daKhoa(r) && c >= 0 && c <= 5; }
  var BAO_MAT = '<i class="fa-solid fa-lock"></i> [Được bảo mật danh tính]';
  function khop(r, l) {
    function co(a, b) { return !b || String(a || '').toLowerCase().indexOf(b.toLowerCase()) >= 0; }
    if (!co(r.ma, l.ma)) return false;
    if (l.loai !== 'Tất cả' && r.v['Loại vụ việc'] !== l.loai) return false;
    if (l.tt !== 'Tất cả' && r.tt !== l.tt) return false;
    if (l.ten && (biAn(r) || !co(tenNguoi(r), l.ten))) return false;
    if (l.dinhDanh && (biAn(r) || !co(dinhDanh(r), l.dinhDanh))) return false;
    if (l.soDk && r.v['Số đăng ký BPBĐ liên quan'] !== l.soDk) return false;
    if (l.tu && ngay(r.v['Ngày tiếp nhận']) < ngay(l.tu)) return false;
    if (l.den && ngay(r.v['Ngày tiếp nhận']) > ngay(l.den)) return false;
    if (l.quaHan && !quaHan(r)) return false;
    return true;
  }
  function dongHan(r) {
    if (quaHan(r)) return '<div class="hs-p" style="color:var(--red);font-weight:700"><i class="fa-solid fa-triangle-exclamation"></i> Hạn xử lý ' + han(r) + ' · Quá hạn ' + cach(han(r), NAY) + ' ngày</div>';
    if (sapHan(r)) return '<div class="hs-p" style="color:var(--orange);font-weight:600"><i class="fa-regular fa-clock"></i> Hạn xử lý ' + han(r) + ' · Còn ' + cach(NAY, han(r)) + ' ngày</div>';
    return '<div class="hs-p"><i class="fa-regular fa-calendar"></i> Hạn xử lý ' + han(r) + '</div>';
  }
  function theHs(r) {
    var soDk = r.v['Số đăng ký BPBĐ liên quan'];
    return '<div class="card vien v-' + mau(r.tt) + '" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + nhan(r.tt) + '</div>' +
      '<div class="hs-p">' + r.v['Loại vụ việc'] + ' · Tiếp nhận ' + r.v['Ngày tiếp nhận'] + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + (biAn(r) ? BAO_MAT : (laTc(r) ? '<i class="fa-solid fa-building"></i> ' : '<i class="fa-solid fa-user"></i> ') + tenNguoi(r)) + '</div>' +
      '<div class="hs-p" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + r.v['Tóm tắt nội dung yêu cầu, phản ánh'] + '</div>' +
      (soDk ? '<div class="hs-p"><i class="fa-solid fa-link"></i> Số đăng ký BPBĐ ' + soDk + '</div>' : '') + dongHan(r) +
      '<div class="hs-p"><i class="fa-solid fa-user-pen"></i> ' + r.v['Cán bộ được phân công xử lý'] + '</div></div>';
  }
  function moTaLoc(l) {
    var c = [];
    if (l.ma) c.push('Mã hồ sơ «' + l.ma + '»');
    if (l.tt !== 'Tất cả') c.push('Trạng thái «' + l.tt + '»');
    if (l.ten) c.push('Người gửi «' + l.ten + '»');
    if (l.dinhDanh) c.push('Số định danh «' + l.dinhDanh + '»');
    if (l.soDk) c.push('Số đăng ký BPBĐ «' + l.soDk + '»');
    if (l.tu || l.den) c.push('Ngày tiếp nhận ' + (l.tu || '...') + ' - ' + (l.den || '...'));
    if (l.quaHan) c.push('Quá hạn xử lý');
    return c;
  }
  function veLai() { MB.di('II.17-01', 0); }
  /* Bảng Bộ lọc tìm kiếm (khối I của UC261.MH01) */
  function moLoc() {
    var l = loc(MB.tt), d;
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm',
      noiDung: truong('Mã hồ sơ tiếp công dân', l.ma, { ph: 'Nhập mã hồ sơ tiếp công dân' }) +
        truong('Loại vụ việc', l.loai, { ds: ['Tất cả'].concat(LOAI_VV) }) + truong('Trạng thái hồ sơ', l.tt, { ds: ['Tất cả'].concat(TT_LOC) }) +
        truong('Họ tên/Tên tổ chức gửi đơn', l.ten, { ph: 'Nhập họ tên hoặc tên tổ chức' }) + truong('Số định danh (CCCD/MST/Hộ chiếu)', l.dinhDanh, { ph: 'Nhập số giấy tờ định danh' }) +
        truong('Số đăng ký BPBĐ liên quan', l.soDk, { ph: 'Nhập số đăng ký biện pháp bảo đảm' }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Ngày tiếp nhận: Từ ngày', l.tu, { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Ngày tiếp nhận: Đến ngày', l.den, { ngay: 1 }) + '</div></div>' +
        khoa(oTich('Quá hạn xử lý', l.quaHan), 'quaHan'),
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [
        ['.btn', 'Tìm kiếm', function () {
          var tu = doc(d, 'Ngày tiếp nhận: Từ ngày'), den = doc(d, 'Ngày tiếp nhận: Đến ngày');
          xoaLoi(d);
          if (tu && den && ngay(tu) > ngay(den)) { loi(d, 'Ngày tiếp nhận: Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); return; }
          MB.tt.loc17 = { ma: doc(d, 'Mã hồ sơ tiếp công dân'), loai: doc(d, 'Loại vụ việc'), tt: doc(d, 'Trạng thái hồ sơ'), ten: doc(d, 'Họ tên/Tên tổ chức gửi đơn'), dinhDanh: doc(d, 'Số định danh (CCCD/MST/Hộ chiếu)'),
            soDk: doc(d, 'Số đăng ký BPBĐ liên quan'), tu: tu, den: den, quaHan: !!d.querySelector('[data-k="quaHan"] .fa-square-check') };
          MB.dong(); veLai();
          MB.bao(ds(MB.tt).filter(function (r) { return khop(r, MB.tt.loc17); }).length ? 'Đã lọc danh sách kết quả' : 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.');
        }],
        ['.btn', 'Xóa bộ lọc', function () { MB.tt.loc17 = chep(LOC_MD); MB.dong(); veLai(); }]
      ] });
  }
  function xuatExcel() {
    var l = loc(MB.tt), so = ds(MB.tt).filter(function (r) { return khop(r, l); }).length;
    if (!so) { MB.bao('Không có dữ liệu để kết xuất Excel'); return; }
    MB.bao('Hệ thống đang kết xuất Sổ theo dõi tiếp công dân và giải quyết KNTC ra file Excel (.xlsx)...');
    MB.sau(function () { MB.bao('Kết xuất file Excel thành công!'); MB.chiaSe('So_theo_doi_tiep_cong_dan_KNTC_22122026.xlsx'); }, 1500);
  }

  /* ---------- Màn danh sách (UC261.MH01) ---------- */
  function veDs(tt) {
    var l = loc(tt), tat = ds(tt), c = moTaLoc(l);
    var kq = tat.filter(function (r) { return khop(r, l); }).sort(function (a, b) { return ngay(b.v['Ngày tiếp nhận']) - ngay(a.v['Ngày tiếp nhận']) || (a.ma < b.ma ? 1 : -1); });
    var dem = function (f) { return tat.filter(f).length; };
    return khung({ nav: nav({ tieuDe: 'Tiếp công dân, KNTC', lui: 'Nghiệp vụ', phai: niLop(ni('fa-plus'), 'ni-them') + niLop(nutLoc(), 'ni-loc') }),
      body: '<div style="height:4px"></div>' +
        oSo([['Mới tiếp nhận', dem(function (r) { return r.tt === 'Mới tiếp nhận'; }), '#6B7280'], ['Đang xử lý', dem(function (r) { return r.tt === 'Đang xử lý'; }), '#2563EB'],
          ['Chờ bổ sung hồ sơ', dem(function (r) { return r.tt === 'Chờ bổ sung hồ sơ'; }), '#D97706'], ['Quá hạn xử lý', dem(quaHan), '#DC2626']]) +
        tim('Tìm theo mã hồ sơ, người gửi, nội dung') + chipsCuon(['Tất cả'].concat(LOAI_VV), Math.max(0, ['Tất cả'].concat(LOAI_VV).indexOf(l.loai))) +
        (c.length ? ghiNho('<i class="fa-solid fa-filter"></i> Đang lọc: ' + c.join('; ') + ' · <span class="lk">Xóa bộ lọc</span>') : '') +
        '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + kq.length + '</b> hồ sơ</span><span class="lk"><i class="fa-solid fa-file-excel"></i> Xuất Excel</span></div>' +
        (kq.length ? kq.map(theHs).join('') : trongKq('Không tìm thấy hồ sơ phù hợp.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function apNhanh(i) {
    var l = chep(LOC_MD);
    if (i === 3) l.quaHan = true; else l.tt = ['Mới tiếp nhận', 'Đang xử lý', 'Chờ bổ sung hồ sơ'][i];
    MB.tt.loc17 = l; veLai();
  }

  /* ---------- Màn chi tiết (UC260.MH02) ---------- */
  function veCt(tt) {
    var r = hsoCua(tt), v = r.v, aN = biAn(r), sua = !daKhoa(r) && !aN;
    function kvN(n, bb) { var g = v[n]; return g || bb ? kv(n, g || '--') : ''; }
    function kvAn(n) { return aN ? kv(n, BAO_MAT) : kvN(n, 1); }
    function ds2(a) { return a.filter(function (x) { return x; }); }
    var nguoi = laTc(r) ? [kv('Loại đối tượng', 'Tổ chức'), kvAn('Tên tổ chức/doanh nghiệp'), kvAn('Mã số thuế / Số đăng ký doanh nghiệp'), kvN('Người đại diện pháp luật', 1), kvN('Chức vụ đại diện')]
      : [kv('Loại đối tượng', 'Cá nhân'), kvAn('Họ và tên công dân'), kvAn('Số CMND/CCCD/Hộ chiếu'), aN ? '' : kvN('Ngày sinh', 1), aN ? '' : kvN('Giới tính', 1), aN ? '' : kvN('Ngày cấp định danh')];
    nguoi = nguoi.concat([kvAn('Số điện thoại liên hệ'), kvAn('Email nhận phản hồi'), aN ? '' : kvN('Tỉnh/Thành phố', 1), aN ? '' : kvN('Phường/Xã', 1), kvAn('Địa chỉ liên hệ / Thường trú')]);
    var pl = v['Phân loại nội dung xử lý'], xl = [kvN('Cán bộ được phân công xử lý', 1), kv('Trạng thái hồ sơ', nhan(r.tt)), kvN('Trạng thái xử lý hồ sơ', 1),
      kv('Thời hạn giải quyết theo luật định', han(r) + (quaHan(r) ? ' <b style="color:var(--red)">(quá hạn)</b>' : '')), kvN('Phân loại nội dung xử lý', 1)];
    var ketQua = '';
    if (pl === TQ && v['Trạng thái xử lý hồ sơ'] === 'Đã trả lời') ketQua = nhom('Kết quả giải quyết', ds2([kvN('Kết luận giải quyết', 1), kvN('Số văn bản kết quả', 1), kvN('Ngày ban hành kết quả', 1),
      kv('Hình thức gửi kết quả', [r.ck.email ? 'Email' : '', r.ck.giay ? 'Bản giấy' : ''].filter(function (x) { return x; }).join(', ') || '--')])) + (v['Tóm tắt kết luận trả lời công dân'] ? '<div style="height:10px"></div>' + doan('Tóm tắt kết luận trả lời công dân', v['Tóm tắt kết luận trả lời công dân']) : '') + tepXem(r.tep.qd, 'Quyết định giải quyết chính thức');
    if (pl === CQ) ketQua = nhom('Chuyển đơn', [kvN('Cơ quan được chuyển đến', 1), kvN('Số văn bản chuyển đơn', 1)]) + tepXem(r.tep.cv, 'Công văn chuyển đơn');
    if (pl === KTL) ketQua = '<div style="height:10px"></div>' + doan('Lý do từ chối thụ lý (nêu rõ căn cứ)', v['Lý do từ chối thụ lý (nêu rõ căn cứ)'] || '--') + tepXem(r.tep.tl, 'Văn bản từ chối thụ lý');
    if (v['Trạng thái xử lý hồ sơ'] === 'Chờ bổ sung hồ sơ') ketQua += '<div style="height:10px"></div>' + doan('Nội dung yêu cầu bổ sung chi tiết', v['Nội dung yêu cầu bổ sung chi tiết'] || '--');
    var bpbd = ds2([kvN('Số đăng ký BPBĐ liên quan'), kvN('Số hợp đồng bảo đảm'), kvN('Loại hình giao dịch'), kvN('Bên bảo đảm'), kvN('Bên nhận bảo đảm'), kvN('Tài sản bảo đảm mô tả')]);
    return khung({ nav: nav({ tieuDe: 'Chi tiết hồ sơ', lui: 'Danh sách', phai: sua ? niLop(nutThem(), 'ni-menu') : '' }),
      body: dauTT(r.tt, r.ma, v['Tóm tắt nội dung yêu cầu, phản ánh'], 'fa-people-arrows') +
        (daKhoa(r) ? ghiNho('<i class="fa-solid fa-lock"></i> Hồ sơ đã hoàn thành giải quyết, chỉ được xem.') : '') +
        (aN ? ghiNho('<i class="fa-solid fa-user-shield"></i> Tố cáo được bảo mật danh tính người tố cáo. Chỉ cán bộ nhập hồ sơ và Lãnh đạo đơn vị được xem thông tin người tố cáo.') : '') +
        muc('Thông tin tiếp nhận', 'fa-inbox') +
        nhom('', [kv('Ngày tiếp nhận', v['Ngày tiếp nhận']), kv('Hình thức tiếp nhận', v['Hình thức tiếp nhận']), kv('Loại vụ việc', v['Loại vụ việc']), kv('Cán bộ tiếp nhận', v['Cán bộ tiếp nhận']), kv('Đơn vị tiếp nhận', v['Đơn vị tiếp nhận'])]) +
        muc('Người gửi đơn', 'fa-user') + nhom('', ds2(nguoi)) +
        (r.ck.uyQuyen && !aN ? nhom('Người được ủy quyền', [kvN('Họ tên người được ủy quyền', 1), kvN('CMND/CCCD người được ủy quyền', 1)]) + tepXem(r.tep.uq, 'Văn bản ủy quyền') : '') +
        muc('Nội dung vụ việc', 'fa-file-lines') + (bpbd.length ? nhom('', bpbd) : '') +
        '<div style="height:10px"></div>' + ['Nội dung chi tiết vụ việc', 'Căn cứ pháp lý do công dân nêu', 'Yêu cầu cụ thể của công dân'].map(function (n) { return v[n] ? doan(n, v[n]) : ''; }).join('') +
        tepXem(r.tep.tc, 'Tài liệu, tài sản chứng minh đính kèm') +
        muc('Phân công, theo dõi giải quyết', 'fa-list-check') + nhom('', xl) + ketQua +
        (v['Ghi chú nội bộ cơ quan'] ? '<div style="height:10px"></div>' + doan('Ghi chú nội bộ cơ quan', v['Ghi chú nội bộ cơ quan']) : '') +
        (r.v['Loại vụ việc'] === 'Tố cáo' ? ghiNho('<i class="fa-solid fa-user-shield"></i> Bảo mật thông tin danh tính người tố cáo: ' + (r.ck.baoMat ? 'Có' : 'Không')) : ''),
      duoi: btn('Đóng', 't') + (sua ? btn('Chỉnh sửa', 'f', 'fa-pen') : '') });
  }
  function tepXem(ds, nhanK) { return ds && ds.length ? khoiTep(ds, nhanK, { chiXem: 1 }) : ''; }
  function moXoa() {
    var r = hsoCua(MB.tt), d;
    d = MB.bang({ tieuDe: 'Xác nhận xóa hồ sơ',
      noiDung: ghiNho('Mã hồ sơ tiếp công dân: <b>' + r.ma + '</b>') + truong('Lý do xóa hồ sơ tiếp dân', '', { bb: 1, cao: 1, ph: 'Nhập lý do xóa hồ sơ' }),
      duoi: btn('Hủy', 't') + btn('Xác nhận', 'r', 'fa-trash'),
      bam: [['.btn', 'Hủy', MB.dong], ['.btn', 'Xác nhận', function () {
        if (!MB.kiem(d)) return;
        MB.tt.ds17 = ds(MB.tt).filter(function (x) { return x.ma !== r.ma; }); MB.tt.hs17 = null;
        MB.dong(); MB.di('II.17-01', -1); MB.bao('Đã xóa hồ sơ ' + r.ma + ' thành công!');
      }]] });
  }

  /* ---------- Form 4 bước (UC260.MH01): dữ liệu đang nhập giữ ở MB.tt.f17 ---------- */
  function moiF() {
    var v = { 'Mã hồ sơ tiếp công dân': 'TCD-2026-12-' + ('000' + (ds(MB.tt), MB.tt.so17)).slice(-4), 'Ngày tiếp nhận': NAY, 'Hình thức tiếp nhận': 'Trực tiếp tại trụ sở', 'Loại vụ việc': 'Khiếu nại',
      'Cán bộ tiếp nhận': CAN_BO, 'Đơn vị tiếp nhận': DON_VI_CB, 'Loại đối tượng': 'Cá nhân', 'Giới tính': 'Nam', 'Cán bộ được phân công xử lý': CAN_BO, 'Trạng thái xử lý hồ sơ': 'Mới tiếp nhận', 'Ngày ban hành kết quả': NAY };
    return { che: 'them', v: v, ck: { email: true, emailBs: true }, tep: {} };
  }
  function f(tt) {
    if (!tt.f17) {
      if (tt.suaMa17) { var r = hsoCua(tt), b = chep(r); tt.f17 = { che: 'sua', ma: r.ma, tt: r.tt, nguoiTao: r.nguoiTao, v: b.v, ck: b.ck, tep: b.tep }; if (!tt.f17.v['Ngày ban hành kết quả']) tt.f17.v['Ngày ban hành kết quả'] = NAY; }
      else tt.f17 = moiF();
    }
    return tt.f17;
  }
  function g(F, n) { return F.v[n] || ''; }
  /* Ghi các ô của bước đang mở vào MB.tt.f17 */
  function luuBuoc() {
    var scr = MB.scr(), F = MB.tt.f17; if (!F || !scr) return;
    [].forEach.call(scr.querySelectorAll('.body .fl'), function (fl) { var n = tenFl(fl); if (n && fl.querySelector('.ip') && !fl.querySelector('.ip').dataset.chiDoc) F.v[n] = docFl(fl); });
    [].forEach.call(scr.querySelectorAll('.body .ck[data-k]'), function (c) { F.ck[c.dataset.k] = !!c.querySelector('.fa-square-check'); });
    [].forEach.call(scr.querySelectorAll('.body .khoi-tep[data-k]'), function (k) { F.tep[k.dataset.k] = [].map.call(k.querySelectorAll('.kt-ds .tep-r'), function (r) { return [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || { textContent: '' }).textContent]; }); });
    var sg = scr.querySelector('.body .seg[data-k]'); if (sg) F.v[sg.dataset.k] = sg.querySelector('.on').textContent.trim();
  }
  function navBuoc(F, i) { return navForm(F.che === 'sua' ? 'Cập nhật hồ sơ' : 'Thêm mới hồ sơ', i ? '<span class="t-lk">Lưu nháp</span>' : ''); }
  function dauBuoc(i) { return '<div style="height:6px"></div>' + buocN(['Tiếp nhận', 'Người gửi', 'Nội dung', 'Xử lý', 'Xem lại'], i); }
  function huyForm() { MB.tt.f17 = null; MB.tt.suaMa17 = null; BUOC17.forEach(function (k) { MB.xoaGt(k); }); MB.di('II.17-01', -1); }
  function quayLai() { luuBuoc(); MB.lui(); }
  function toiBuoc(k) { luuBuoc(); MB.xoaGt(k); MB.di(k); }
  /* Ghi hồ sơ: trạng thái mới (null = giữ hoặc Lưu nháp) */
  function ghiHs(ttMoi) {
    var F = MB.tt.f17, l = ds(MB.tt);
    F.v['Thời hạn giải quyết theo luật định'] = congNgay(F.v['Ngày tiếp nhận'], SO_NGAY[F.v['Loại vụ việc']]);
    if (F.che === 'sua') { l.forEach(function (r) { if (r.ma === F.ma) { r.v = F.v; r.ck = F.ck; r.tep = F.tep; r.tt = ttMoi || r.tt; } }); MB.tt.hs17 = F.ma; }
    else { var ma = F.v['Mã hồ sơ tiếp công dân']; l.push({ ma: ma, tt: ttMoi || 'Lưu nháp', nguoiTao: CAN_BO, v: F.v, ck: F.ck, tep: F.tep }); MB.tt.so17++; MB.tt.hs17 = ma; }
    MB.tt.f17 = null; MB.tt.suaMa17 = null; BUOC17.forEach(function (k) { MB.xoaGt(k); });
    MB.di('II.17-01', -1);
  }
  function luuNhap() {
    luuBuoc();
    var F = MB.tt.f17, n = F.v['Loại đối tượng'] === 'Tổ chức' ? 'Tên tổ chức/doanh nghiệp' : 'Họ và tên công dân';
    if (!F.v[n]) { if (MB.DM.cur !== 'II.17-04') { MB.di('II.17-04', -1); } var s = MB.scr(); loi(s, n, 'Đây là trường bắt buộc'); cuonLoi(s); return; }
    ghiHs(null); MB.bao('Đã lưu nháp dữ liệu hồ sơ tiếp công dân thành công!');
  }
  var DUOI_BUOC = btn('Quay lại', 't', 'fa-arrow-left') + btn('Tiếp tục', 'f', 'fa-arrow-right');
  var BAM_BUOC = function (tiep, ghiDich) {
    return [['.nv-l, .nv-b', null, huyForm, 'Nút «Hủy bỏ» góc trái thanh tiêu đề', 'II.17-01, không lưu'], ['.t-lk', '?Lưu nháp', luuNhap, '«Lưu nháp» góc phải thanh tiêu đề', 'lưu trạng thái Lưu nháp, về II.17-01'],
      ['.btn', '?Quay lại', quayLai, '«Quay lại»', 'phần trước, giữ dữ liệu đã nhập'], ['.btn', 'Tiếp tục', tiep, '«Tiếp tục»', ghiDich]];
  };

  /* Bước 1: Khối A - Thông tin tiếp nhận hồ sơ */
  function veB1(tt) {
    var F = f(tt);
    return khung({ nav: navBuoc(F, 0), body: dauBuoc(0) + muc('Thông tin tiếp nhận hồ sơ', 'fa-inbox') +
        truong('Mã hồ sơ tiếp công dân', F.che === 'sua' ? F.ma : g(F, 'Mã hồ sơ tiếp công dân'), { chiDoc: 1, ph: 'Hệ thống tự sinh khi lưu' }) +
        truong('Ngày tiếp nhận', g(F, 'Ngày tiếp nhận'), { bb: 1, ngay: 1 }) +
        truong('Hình thức tiếp nhận', g(F, 'Hình thức tiếp nhận'), { bb: 1, ds: HINH_THUC, nguon: 'Danh mục hình thức tiếp nhận' }) +
        truong('Loại vụ việc', g(F, 'Loại vụ việc'), { bb: 1, ds: LOAI_VV, nguon: 'Danh mục loại vụ việc' }) +
        truong('Cán bộ tiếp nhận', g(F, 'Cán bộ tiếp nhận'), { chiDoc: 1 }) + truong('Đơn vị tiếp nhận', g(F, 'Đơn vị tiếp nhận'), { chiDoc: 1 }),
      duoi: btn('Tiếp tục', 'f', 'fa-arrow-right') });
  }
  function tiepB1() {
    var s = MB.scr(); xoaLoi(s); var ok = MB.kiem();
    if (ngay(doc(s, 'Ngày tiếp nhận')) > ngay(NAY)) { ok = false; loi(s, 'Ngày tiếp nhận', 'Ngày nhập vào không được lớn hơn ngày hiện tại'); }
    if (!ok) { cuonLoi(s); return; }
    toiBuoc('II.17-04');
  }

  /* Bước 2: Khối B - Thông tin người gửi */
  function veB2(tt) {
    var F = f(tt), tc = g(F, 'Loại đối tượng') === 'Tổ chức', tinh = g(F, 'Tỉnh/Thành phố');
    return khung({ nav: navBuoc(F, 1), body: dauBuoc(1) + muc('Thông tin người gửi', 'fa-user') +
        '<div class="fl"><div class="fl-n">Loại đối tượng<span class="sao-bb">*</span></div>' + khoa(seg(['Cá nhân', 'Tổ chức'], tc ? 1 : 0), 'Loại đối tượng') + '</div>' +
        '<div class="nhom-cn"' + (tc ? ' style="display:none"' : '') + '>' +
          truong('Họ và tên công dân', g(F, 'Họ và tên công dân'), { bb: 1, ph: 'Nhập họ và tên' }) +
          truong('Số CMND/CCCD/Hộ chiếu', g(F, 'Số CMND/CCCD/Hộ chiếu'), { bb: 1, ph: 'Nhập số giấy tờ định danh', quet: 1 }) +
          '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Ngày sinh', g(F, 'Ngày sinh'), { bb: 1, ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Giới tính', g(F, 'Giới tính'), { bb: 1, ds: GIOI_TINH, nguon: 'Danh mục Giới tính' }) + '</div></div>' +
          truong('Ngày cấp định danh', g(F, 'Ngày cấp định danh'), { ngay: 1 }) + '</div>' +
        '<div class="nhom-tc"' + (tc ? '' : ' style="display:none"') + '>' +
          truong('Tên tổ chức/doanh nghiệp', g(F, 'Tên tổ chức/doanh nghiệp'), { bb: 1, ph: 'Nhập tên tổ chức, doanh nghiệp' }) +
          truong('Mã số thuế / Số đăng ký doanh nghiệp', g(F, 'Mã số thuế / Số đăng ký doanh nghiệp'), { bb: 1, so: 1, ph: 'Nhập 10 hoặc 14 chữ số' }) +
          truong('Người đại diện pháp luật', g(F, 'Người đại diện pháp luật'), { bb: 1, ph: 'Nhập họ tên người đại diện' }) +
          truong('Chức vụ đại diện', g(F, 'Chức vụ đại diện'), { ph: 'Ví dụ: Giám đốc' }) + '</div>' +
        muc('Thông tin liên hệ', 'fa-address-book') +
        truong('Số điện thoại liên hệ', g(F, 'Số điện thoại liên hệ'), { bb: 1, so: 1, ph: 'Nhập số điện thoại' }) +
        truong('Email nhận phản hồi', g(F, 'Email nhận phản hồi'), { bb: 1, ph: 'Nhập email' }) +
        truong('Tỉnh/Thành phố', tinh, { bb: 1, ds: Object.keys(DIA_BAN), nguon: 'Danh mục địa bàn', ph: 'Chọn Tỉnh/Thành phố' }) +
        truong('Phường/Xã', g(F, 'Phường/Xã'), { bb: 1, ds: tinh ? DIA_BAN[tinh] : [], nguon: 'Danh mục địa bàn', ph: tinh ? 'Chọn Phường/Xã' : 'Vui lòng chọn Tỉnh/Thành phố trước' }) +
        truong('Địa chỉ liên hệ / Thường trú', g(F, 'Địa chỉ liên hệ / Thường trú'), { bb: 1, ph: 'Số nhà, tên đường' }) +
        khoa(oTich('Có văn bản ủy quyền hợp pháp của bên liên quan', !!F.ck.uyQuyen), 'uyQuyen') +
        '<div class="nhom-uq"' + (F.ck.uyQuyen ? '' : ' style="display:none"') + '>' +
          truong('Họ tên người được ủy quyền', g(F, 'Họ tên người được ủy quyền'), { bb: 1, ph: 'Nhập họ tên' }) +
          truong('CMND/CCCD người được ủy quyền', g(F, 'CMND/CCCD người được ủy quyền'), { bb: 1, ph: 'Nhập số giấy tờ định danh' }) +
          khoa(khoiTep(F.tep.uq || [], 'Tệp đính kèm văn bản ủy quyền', { bb: 1, ghi: 'Định dạng PDF, JPG, PNG. Dung lượng tối đa 20MB.' }), 'uq') + '</div>',
      duoi: DUOI_BUOC });
  }
  function sauB2(scr) {
    scr.addEventListener('mb-doi', function (e) {
      var sg = e.target.closest && e.target.closest('.seg');
      if (sg) { hien(scr.querySelector('.nhom-cn'), e.detail === 0); hien(scr.querySelector('.nhom-tc'), e.detail === 1); xoaLoi(scr); return; }
      var ck = e.target.closest && e.target.closest('.ck[data-k="uyQuyen"]');
      if (ck) { hien(scr.querySelector('.nhom-uq'), e.detail); return; }
      var fl = e.target.closest && e.target.closest('.fl');
      if (fl && tenFl(fl) === 'Tỉnh/Thành phố') { var ip = flCua(scr, 'Phường/Xã').querySelector('.ip'); ip.dataset.ds = JSON.stringify(DIA_BAN[e.detail] || []); datPh(ip, 'Chọn Phường/Xã'); }
    });
  }
  /* Quét mã QR trên thẻ căn cước: điền số định danh, họ tên, ngày sinh, giới tính, ngày cấp (bổ sung cho mobile) */
  function quetCccd() {
    MB.quet(function () {
      var s = MB.scr(), dl = { 'Họ và tên công dân': 'Ngô Thị Lan', 'Số CMND/CCCD/Hộ chiếu': '001190023456', 'Ngày sinh': '14/03/1990', 'Giới tính': 'Nữ', 'Ngày cấp định danh': '10/05/2021' };
      Object.keys(dl).forEach(function (n) { var fl = flCua(s, n); if (fl) { datGt(fl.querySelector('.ip'), dl[n]); fl.querySelector('.ip').classList.remove('err'); var e = fl.querySelector('.er'); if (e) e.remove(); } });
      MB.bao('Đã đọc thông tin từ mã QR trên thẻ căn cước.');
    }, { tieuDe: 'Quét mã QR trên thẻ căn cước', ghi: 'Đưa mã QR ở mặt trước thẻ căn cước vào giữa khung' });
  }
  function tiepB2() {
    var s = MB.scr(); xoaLoi(s); var ok = MB.kiem();
    function sai(n, c) { ok = false; loi(s, n, c); }
    var tc = s.querySelector('.seg[data-k] .on').textContent.trim() === 'Tổ chức';
    if (!tc) {
      var so = doc(s, 'Số CMND/CCCD/Hộ chiếu'), ns = doc(s, 'Ngày sinh'), nc = doc(s, 'Ngày cấp định danh');
      if (so && /^\d+$/.test(so) && so.length !== 12 && so.length !== 9) sai('Số CMND/CCCD/Hộ chiếu', 'Số CMND/CCCD/Hộ chiếu không đúng định dạng. Số căn cước gồm đúng 12 chữ số.');
      if (ns && ngay(ns) >= ngay(NAY)) sai('Ngày sinh', 'Ngày sinh phải nhỏ hơn ngày hiện tại.');
      if (nc && (ngay(nc) >= ngay(NAY) || (ns && ngay(nc) <= ngay(ns)))) sai('Ngày cấp định danh', 'Ngày cấp định danh phải nhỏ hơn ngày hiện tại và lớn hơn Ngày sinh.');
    } else {
      var mst = doc(s, 'Mã số thuế / Số đăng ký doanh nghiệp').replace(/[-\s]/g, '');
      if (mst && !/^(\d{10}|\d{14})$/.test(mst)) sai('Mã số thuế / Số đăng ký doanh nghiệp', 'Mã số thuế / Số đăng ký doanh nghiệp phải gồm 10 hoặc 14 chữ số.');
    }
    var dt = doc(s, 'Số điện thoại liên hệ'), em = doc(s, 'Email nhận phản hồi');
    if (dt && !/^0\d{9}$/.test(dt) && !/^\+?[\d\s]{8,15}$/.test(dt)) sai('Số điện thoại liên hệ', 'Số điện thoại liên hệ không đúng định dạng.');
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) sai('Email nhận phản hồi', 'Email nhận phản hồi không đúng định dạng.');
    if (!ok) { cuonLoi(s); return; }
    toiBuoc('II.17-05');
  }

  /* Bước 3: Khối C - Nội dung vụ việc liên quan đăng ký biện pháp bảo đảm */
  var TRUONG_LT = ['Số hợp đồng bảo đảm', 'Loại hình giao dịch', 'Bên bảo đảm', 'Bên nhận bảo đảm', 'Tài sản bảo đảm mô tả'];
  function veB3(tt) {
    var F = f(tt);
    return khung({ nav: navBuoc(F, 2), body: dauBuoc(2) + muc('Nội dung vụ việc', 'fa-file-lines') +
        '<div style="display:flex;gap:8px;align-items:flex-start"><div style="flex:1;min-width:0">' + truong('Số đăng ký BPBĐ liên quan', g(F, 'Số đăng ký BPBĐ liên quan'), { so: 1, ph: 'Nhập số đăng ký' }) +
        '</div><div style="flex:0 0 auto;margin-top:22px">' + btn('Liên thông', 't', 'fa-right-left') + '</div></div>' +
        TRUONG_LT.map(function (n) { return truong(n, g(F, n), { cao: n === 'Tài sản bảo đảm mô tả', ph: 'Nhập thông tin' }); }).join('') +
        truong('Tóm tắt nội dung yêu cầu, phản ánh', g(F, 'Tóm tắt nội dung yêu cầu, phản ánh'), { bb: 1, cao: 1, ph: 'Nhập tóm tắt nội dung vụ việc' }) +
        truong('Nội dung chi tiết vụ việc', g(F, 'Nội dung chi tiết vụ việc'), { bb: 1, cao: 1, ph: 'Trình bày chi tiết vụ việc, diễn biến và nội dung phản ánh' }) +
        truong('Căn cứ pháp lý do công dân nêu', g(F, 'Căn cứ pháp lý do công dân nêu'), { cao: 1, ph: 'Các điều khoản pháp luật công dân nêu trong đơn' }) +
        truong('Yêu cầu cụ thể của công dân', g(F, 'Yêu cầu cụ thể của công dân'), { cao: 1, ph: 'Yêu cầu cụ thể đề nghị giải quyết' }) +
        khoa(khoiTep(F.tep.tc || [], 'Tài liệu, tài sản chứng minh đính kèm', { ghi: 'Đơn thư gốc, giấy tờ tài sản. Định dạng: pdf, doc, docx, xlsx, xls, jpg, jpeg, png. Dung lượng tối đa 20MB mỗi tệp.' }), 'tc'),
      duoi: DUOI_BUOC });
  }
  function lienThong() {
    var s = MB.scr(), so = doc(s, 'Số đăng ký BPBĐ liên quan'), fl = flCua(s, 'Số đăng ký BPBĐ liên quan');
    var e = fl.querySelector('.er'); if (e) e.remove(); fl.querySelector('.ip').classList.remove('err');
    if (!so) { loi(s, 'Số đăng ký BPBĐ liên quan', 'Đây là trường bắt buộc'); return; }
    var kq = CSDL[so];
    if (!kq) { loi(s, 'Số đăng ký BPBĐ liên quan', 'Không tìm thấy Số đăng ký này trên CSDL đăng ký BPBĐ. Cán bộ vui lòng tự nhập tay các thông tin.'); return; }
    TRUONG_LT.forEach(function (n) { datGt(flCua(s, n).querySelector('.ip'), kq[n]); });
    MB.bao('Đã đối chiếu thông tin đăng ký liên thông tự động thành công!');
  }
  /* Thông báo khi thêm, gỡ tệp theo SRS */
  function theoDoiTep(scr) {
    [].forEach.call(scr.querySelectorAll('.khoi-tep .kt-ds'), function (k) {
      new MutationObserver(function (m) { m.forEach(function (x) { if (x.addedNodes.length) MB.bao('Đã tải tệp lên thành công'); else if (x.removedNodes.length) MB.bao('Đã gỡ bỏ tệp đính kèm'); }); }).observe(k, { childList: true });
    });
  }
  function tiepB3() {
    var s = MB.scr(); xoaLoi(s);
    if (!MB.kiem()) return;
    toiBuoc('II.17-06');
  }

  /* Bước 4: Khối D - Phân công, theo dõi giải quyết và cập nhật kết quả */
  function veB4(tt) {
    var F = f(tt), ttXl = g(F, 'Trạng thái xử lý hồ sơ'), pl = g(F, 'Phân loại nội dung xử lý');
    return khung({ nav: navBuoc(F, 3), body: dauBuoc(3) + muc('Phân công, theo dõi giải quyết', 'fa-list-check') +
        truong('Cán bộ được phân công xử lý', g(F, 'Cán bộ được phân công xử lý'), { bb: 1, ds: CAN_BO_XL, nguon: 'Danh sách cán bộ nghiệp vụ' }) +
        truong('Trạng thái xử lý hồ sơ', ttXl, { bb: 1, ds: TT_XL }) +
        truong('Thời hạn giải quyết theo luật định', congNgay(g(F, 'Ngày tiếp nhận'), SO_NGAY[g(F, 'Loại vụ việc')]), { chiDoc: 1 }) +
        truong('Phân loại nội dung xử lý', pl, { bb: 1, ds: [TQ, CQ, KTL], ph: 'Chọn phân loại' }) +
        '<div class="nh-tq"' + (pl === TQ && ttXl === 'Đã trả lời' ? '' : ' style="display:none"') + '>' + muc('Kết quả giải quyết', 'fa-gavel') +
          truong('Kết luận giải quyết', g(F, 'Kết luận giải quyết'), { bb: 1, ds: KET_LUAN, ph: 'Chọn kết luận' }) +
          truong('Số văn bản kết quả', g(F, 'Số văn bản kết quả'), { bb: 1, ph: 'Nhập số hiệu văn bản' }) +
          truong('Ngày ban hành kết quả', g(F, 'Ngày ban hành kết quả'), { bb: 1, ngay: 1 }) +
          truong('Tóm tắt kết luận trả lời công dân', g(F, 'Tóm tắt kết luận trả lời công dân'), { bb: 1, cao: 1, ph: 'Nhập tóm tắt nội dung xử lý gửi người dân' }) +
          khoa(khoiTep(F.tep.qd || [], 'Tải lên Quyết định giải quyết chính thức', { bb: 1, ghi: 'Tệp quét quyết định đã ký số, định dạng .pdf, .jpg, .jpeg, .png, tối đa 20MB.' }), 'qd') +
          '<div class="fl nhom-gui"><div class="fl-n">Hình thức gửi kết quả<span class="sao-bb">*</span></div>' + khoa(oTich('Email', F.ck.email), 'email') + khoa(oTich('Bản giấy', F.ck.giay), 'giay') + '</div></div>' +
        '<div class="nh-cq"' + (pl === CQ ? '' : ' style="display:none"') + '>' + muc('Chuyển đơn', 'fa-share-from-square') +
          truong('Cơ quan được chuyển đến', g(F, 'Cơ quan được chuyển đến'), { bb: 1, ds: CO_QUAN, ph: 'Chọn cơ quan' }) +
          truong('Số văn bản chuyển đơn', g(F, 'Số văn bản chuyển đơn'), { bb: 1, ph: 'Nhập số hiệu công văn' }) +
          khoa(khoiTep(F.tep.cv || [], 'Tải lên Công văn chuyển đơn', { bb: 1, ghi: 'Công văn có đóng dấu hoặc ký số, định dạng .pdf, .jpg, .jpeg, .png, tối đa 20MB.' }), 'cv') + '</div>' +
        '<div class="nh-tl"' + (pl === KTL ? '' : ' style="display:none"') + '>' + muc('Từ chối thụ lý', 'fa-ban') +
          truong('Lý do từ chối thụ lý (nêu rõ căn cứ)', g(F, 'Lý do từ chối thụ lý (nêu rõ căn cứ)'), { bb: 1, cao: 1, ph: 'Nêu rõ căn cứ pháp lý không thụ lý hồ sơ' }) +
          khoa(khoiTep(F.tep.tl || [], 'Đính kèm Văn bản từ chối thụ lý', { bb: 1, ghi: 'Văn bản thông báo trả hồ sơ hoặc từ chối thụ lý, định dạng .pdf, .jpg, .jpeg, .png, tối đa 20MB.' }), 'tl') + '</div>' +
        '<div class="nh-bs"' + (ttXl === 'Chờ bổ sung hồ sơ' ? '' : ' style="display:none"') + '>' + muc('Yêu cầu bổ sung hồ sơ', 'fa-file-circle-plus') +
          truong('Nội dung yêu cầu bổ sung chi tiết', g(F, 'Nội dung yêu cầu bổ sung chi tiết'), { bb: 1, cao: 1, ph: 'Liệt kê hồ sơ còn thiếu hoặc không hợp lệ' }) +
          '<div class="fl nhom-bs"><div class="fl-n">Hình thức thông báo yêu cầu bổ sung<span class="sao-bb">*</span></div>' + khoa(oTich('Gửi Email tự động cho người dân', F.ck.emailBs), 'emailBs') +
          khoa(oTich('In Phiếu yêu cầu bổ sung hồ sơ (Bản giấy)', F.ck.inPhieu), 'inPhieu') + '</div>' +
          '<div class="nut-in"' + (F.ck.inPhieu ? '' : ' style="display:none"') + '>' + btn('In Phiếu yêu cầu bổ sung', 't', 'fa-print') + '</div></div>' +
        muc('Thông tin nội bộ', 'fa-lock') +
        truong('Ghi chú nội bộ cơ quan', g(F, 'Ghi chú nội bộ cơ quan'), { cao: 1, ph: 'Chỉ hiển thị cho cán bộ' }) +
        (g(F, 'Loại vụ việc') === 'Tố cáo' ? khoa(oTich('Bảo mật thông tin danh tính người tố cáo', F.ck.baoMat), 'baoMat') : '') + '<div style="height:8px"></div>',
      duoi: DUOI_BUOC });
  }
  function nhanhB4(scr) {
    var ttXl = doc(scr, 'Trạng thái xử lý hồ sơ'), pl = doc(scr, 'Phân loại nội dung xử lý');
    hien(scr.querySelector('.nh-tq'), pl === TQ && ttXl === 'Đã trả lời'); hien(scr.querySelector('.nh-cq'), pl === CQ);
    hien(scr.querySelector('.nh-tl'), pl === KTL); hien(scr.querySelector('.nh-bs'), ttXl === 'Chờ bổ sung hồ sơ');
    [].forEach.call(scr.querySelectorAll('.nh-tq .er, .nh-cq .er, .nh-tl .er, .nh-bs .er'), function (e) { if (e.offsetParent === null) e.remove(); });
  }
  function sauB4(scr) {
    scr.addEventListener('mb-doi', function (e) {
      var ck = e.target.closest && e.target.closest('.ck[data-k="inPhieu"]');
      if (ck) { hien(scr.querySelector('.nut-in'), e.detail); return; }
      nhanhB4(scr);
    });
    theoDoiTep(scr);
  }
  function inPhieu() {
    MB.bao('Hệ thống đang sinh Phiếu yêu cầu sửa đổi, bổ sung hồ sơ theo Mẫu số 02/TCD...');
    MB.sau(function () { MB.bao('Đã xuất file Word phiếu yêu cầu bổ sung thành công! Bấm In để in ấn ra giấy.'); MB.chiaSe('Phieu_yeu_cau_bo_sung_' + g(MB.tt.f17, 'Mã hồ sơ tiếp công dân').replace(/-/g, '_') + '.docx'); }, 1500);
  }
  /* Phần 4 «Tiếp tục»: kiểm bắt buộc theo nhánh rồi sang phần Xem lại */
  function tiepB4() {
    var s = MB.scr(); xoaLoi(s); var ok = MB.kiem();
    var ttXl = doc(s, 'Trạng thái xử lý hồ sơ'), pl = doc(s, 'Phân loại nội dung xử lý');
    function coTich(k) { return !!s.querySelector('.ck[data-k="' + k + '"] .fa-square-check'); }
    var gui = s.querySelector('.nhom-gui'), bs = s.querySelector('.nhom-bs');
    if (gui.offsetParent !== null && !coTich('email') && !coTich('giay')) { ok = false; loiDuoi(gui, 'Đây là trường bắt buộc'); }
    if (bs.offsetParent !== null && !coTich('emailBs') && !coTich('inPhieu')) { ok = false; loiDuoi(bs, 'Đây là trường bắt buộc'); }
    var nbh = doc(s, 'Ngày ban hành kết quả');
    if (pl === TQ && ttXl === 'Đã trả lời' && nbh && ngay(nbh) > ngay(NAY)) { ok = false; loi(s, 'Ngày ban hành kết quả', 'Ngày nhập vào không được lớn hơn ngày hiện tại'); }
    if (!ok) { cuonLoi(s); return; }
    toiBuoc('II.17-07');
  }
  /* Trạng thái hồ sơ sau khi hoàn thành, theo nhánh của Khối D */
  function trangThaiSau(v) {
    var ttXl = v['Trạng thái xử lý hồ sơ'], pl = v['Phân loại nội dung xử lý'];
    if (ttXl === 'Chờ bổ sung hồ sơ') return 'Chờ bổ sung hồ sơ';
    if (ttXl === 'Đã trả lời' && pl === TQ) return 'Đã trả lời';
    if (pl === CQ) return 'Đã chuyển đơn';
    if (pl === KTL) return 'Không thụ lý';
    return ttXl || 'Mới tiếp nhận';
  }
  /* Phần 5: Xem lại trước khi hoàn thành giải quyết */
  function veXL(tt) {
    var F = f(tt), v = F.v, tc = v['Loại đối tượng'] === 'Tổ chức', ttXl = v['Trạng thái xử lý hồ sơ'], pl = v['Phân loại nội dung xử lý'], ttSau = trangThaiSau(v);
    function kvN(n, bb) { var x = v[n]; return x || bb ? kv(n, x || '--') : ''; }
    function loc2(a) { return a.filter(function (x) { return x; }); }
    function tich(ds2) { return ds2.filter(function (d) { return F.ck[d[0]]; }).map(function (d) { return d[1]; }).join(', ') || '--'; }
    var nguoi = tc ? [kv('Loại đối tượng', 'Tổ chức'), kvN('Tên tổ chức/doanh nghiệp', 1), kvN('Mã số thuế / Số đăng ký doanh nghiệp', 1), kvN('Người đại diện pháp luật', 1), kvN('Chức vụ đại diện')]
      : [kv('Loại đối tượng', 'Cá nhân'), kvN('Họ và tên công dân', 1), kvN('Số CMND/CCCD/Hộ chiếu', 1), kvN('Ngày sinh', 1), kvN('Giới tính', 1), kvN('Ngày cấp định danh')];
    nguoi = nguoi.concat([kvN('Số điện thoại liên hệ', 1), kvN('Email nhận phản hồi', 1), kvN('Tỉnh/Thành phố', 1), kvN('Phường/Xã', 1), kvN('Địa chỉ liên hệ / Thường trú', 1),
      kv('Văn bản ủy quyền hợp pháp', F.ck.uyQuyen ? 'Có' : 'Không')]);
    if (F.ck.uyQuyen) nguoi = nguoi.concat([kvN('Họ tên người được ủy quyền', 1), kvN('CMND/CCCD người được ủy quyền', 1)]);
    var nd = loc2([kvN('Số đăng ký BPBĐ liên quan')].concat(TRUONG_LT.map(function (n) { return kvN(n); })));
    var xl = [kvN('Cán bộ được phân công xử lý', 1), kvN('Trạng thái xử lý hồ sơ', 1), kv('Thời hạn giải quyết theo luật định', congNgay(v['Ngày tiếp nhận'], SO_NGAY[v['Loại vụ việc']]) || '--'), kvN('Phân loại nội dung xử lý', 1)];
    var kq = '';
    if (pl === TQ && ttXl === 'Đã trả lời') kq = nhom('Kết quả giải quyết', loc2([kvN('Kết luận giải quyết', 1), kvN('Số văn bản kết quả', 1), kvN('Ngày ban hành kết quả', 1), kv('Hình thức gửi kết quả', tich([['email', 'Email'], ['giay', 'Bản giấy']]))])) +
      '<div style="height:10px"></div>' + doan('Tóm tắt kết luận trả lời công dân', v['Tóm tắt kết luận trả lời công dân'] || '--') + tepXem(F.tep.qd, 'Quyết định giải quyết chính thức');
    if (pl === CQ) kq = nhom('Chuyển đơn', [kvN('Cơ quan được chuyển đến', 1), kvN('Số văn bản chuyển đơn', 1)]) + tepXem(F.tep.cv, 'Công văn chuyển đơn');
    if (pl === KTL) kq = '<div style="height:10px"></div>' + doan('Lý do từ chối thụ lý (nêu rõ căn cứ)', v['Lý do từ chối thụ lý (nêu rõ căn cứ)'] || '--') + tepXem(F.tep.tl, 'Văn bản từ chối thụ lý');
    if (ttXl === 'Chờ bổ sung hồ sơ') kq += nhom('Yêu cầu bổ sung hồ sơ', [kv('Hình thức thông báo yêu cầu bổ sung', tich([['emailBs', 'Gửi Email tự động'], ['inPhieu', 'In Phiếu yêu cầu bổ sung hồ sơ']]))]) +
      '<div style="height:10px"></div>' + doan('Nội dung yêu cầu bổ sung chi tiết', v['Nội dung yêu cầu bổ sung chi tiết'] || '--');
    return khung({ nav: navBuoc(F, 4), body: dauBuoc(4) +
        nhomXem('Thông tin tiếp nhận', [kv('Mã hồ sơ tiếp công dân', F.che === 'sua' ? F.ma : v['Mã hồ sơ tiếp công dân']), kvN('Ngày tiếp nhận', 1), kvN('Hình thức tiếp nhận', 1), kvN('Loại vụ việc', 1), kvN('Cán bộ tiếp nhận', 1), kvN('Đơn vị tiếp nhận', 1)], 'II.17-03') +
        nhomXem('Người gửi đơn', loc2(nguoi), 'II.17-04') + (F.ck.uyQuyen ? tepXem(F.tep.uq, 'Văn bản ủy quyền') : '') +
        nhomXem('Nội dung vụ việc', nd.length ? nd : [kv('Số đăng ký BPBĐ liên quan', '--')], 'II.17-05') +
        '<div style="height:10px"></div>' + ['Tóm tắt nội dung yêu cầu, phản ánh', 'Nội dung chi tiết vụ việc', 'Căn cứ pháp lý do công dân nêu', 'Yêu cầu cụ thể của công dân'].map(function (n, i) { return v[n] || i < 2 ? doan(n, v[n] || '--') : ''; }).join('') +
        tepXem(F.tep.tc, 'Tài liệu, tài sản chứng minh đính kèm') +
        nhomXem('Phân công, theo dõi giải quyết', xl, 'II.17-06') + kq +
        (v['Ghi chú nội bộ cơ quan'] ? '<div style="height:10px"></div>' + doan('Ghi chú nội bộ cơ quan', v['Ghi chú nội bộ cơ quan']) : '') +
        (v['Loại vụ việc'] === 'Tố cáo' ? ghiNho('<i class="fa-solid fa-user-shield"></i> Bảo mật thông tin danh tính người tố cáo: ' + (F.ck.baoMat ? 'Có' : 'Không')) : '') +
        ghiNho('<i class="fa-solid fa-circle-info"></i> Sau khi hoàn thành giải quyết, hồ sơ ở trạng thái ' + nhan(ttSau) + '.' + (XONG.indexOf(ttSau) >= 0 ? ' Hồ sơ bị khóa, chỉ được xem.' : '')),
      duoi: btn('Quay lại', 't', 'fa-arrow-left') + btn('Hoàn thành giải quyết', 'f', 'fa-check') });
  }
  function hoanThanh() {
    var F = MB.tt.f17 || f(MB.tt), ck = F.ck, ttSau = trangThaiSau(F.v);
    ghiHs(ttSau);
    if (ttSau === 'Chờ bổ sung hồ sơ') { MB.bao(ck.emailBs ? 'Hồ sơ đã chuyển trạng thái chờ bổ sung. Đã gửi Email tự động yêu cầu tài liệu đính kèm đến công dân thành công!' : 'Hồ sơ đã chuyển trạng thái chờ bổ sung.'); return; }
    if (ttSau === 'Đã trả lời') { MB.bao(ck.email ? 'Ban hành quyết định giải quyết thành công! Đã gửi Email kết quả PDF tự động đến công dân.' : 'Ban hành quyết định giải quyết thành công!'); return; }
    if (ttSau === 'Đã chuyển đơn') { MB.bao('Đã chuyển đơn thư đến cơ quan có thẩm quyền. Đã gửi Email thông báo kèm bản sao công văn.'); return; }
    if (ttSau === 'Không thụ lý') { MB.bao('Từ chối thụ lý giải quyết hồ sơ thành công. Đã gửi Email thông báo kèm file PDF.'); return; }
    MB.bao('Cập nhật tiến trình xử lý hồ sơ tiếp công dân thành công!');
  }

  MB.phan({
    ma: 'II.17', ten: 'Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo',
    uc: [['UC388', 'Nhập thông tin công tác tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ'],
      ['UC389', 'Tra cứu thông tin công tác tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ']],
    nguon: ['SRS Phân hệ Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo (Quan_ly_tiep_dan_va_giai_quyet_khieu_nai_to_cao.md: UC260.MH01, UC260.MH02, UC260.MH03, UC261.MH01, UC262.MH01)', 'Website quản trị: quan_ly_tiep_dan_kntc.html'],
    ghi: ['Lối vào II.17-01 mở từ màn Nghiệp vụ (TC-04). Dữ liệu mẫu tính tại ngày hiện tại 22/12/2026; cán bộ đăng nhập là Nguyễn Thị Thu Trang, Phòng Nghiệp vụ 1.',
      'Form UC260.MH01 dài nên chia 5 phần đi tuần tự: 4 phần theo 4 khối A, B, C, D và phần Xem lại. Đáy mỗi phần có «Quay lại» (về phần trước, giữ dữ liệu) và «Tiếp tục» (kiểm bắt buộc rồi sang phần sau); phần Xem lại có «Hoàn thành giải quyết». «Hủy bỏ» ở góc trái thanh tiêu đề; «Lưu nháp» ở góc phải từ phần 2.',
      'Màu nhãn trạng thái theo bảng màu dùng chung của Website: Lưu nháp, Mới tiếp nhận xám; Đang xử lý, Đã chuyển đơn xanh; Chờ bổ sung hồ sơ vàng; Đã trả lời xanh lá; Không thụ lý đỏ.',
      'Hồ sơ Đã trả lời, Đã chuyển đơn, Không thụ lý bị khóa (chỉ xem), theo Nguyên tắc chung «khóa cứng dữ liệu sau khi hoàn thành giải quyết» và Website.',
      'Cần BA xác nhận: [BR_TCD_02] cho sửa hạn giải quyết nhưng bảng mô tả ghi trường Thời hạn giải quyết chỉ đọc; bản dựng để chỉ đọc. Trường «Quốc gia» được nhắc ở Tỉnh/Thành phố nhưng không có trong bảng; bản dựng chỉ làm địa bàn Việt Nam.'],
    man: [
      { ma: 'II.17-01', ten: 'Danh sách hồ sơ tiếp công dân', uc: 'UC389', cha: 'TC-04',
        ghi: ['Căn cứ: UC261.MH01. Sắp xếp Ngày tiếp nhận giảm dần; Website phân trang 20 dòng, mobile cuộn liên tục.',
          'Bộ lọc (nút phễu): Mã hồ sơ tiếp công dân, Loại vụ việc, Trạng thái hồ sơ, Họ tên/Tên tổ chức gửi đơn, Số định danh, Số đăng ký BPBĐ liên quan (tìm chính xác), Ngày tiếp nhận Từ ngày, Đến ngày, ô tích Quá hạn xử lý. Tìm kiếm có kết quả: «Đã lọc danh sách kết quả»; không có: [MSG-INF-SYS-001], danh sách ghi «Không tìm thấy hồ sơ phù hợp.» (TH1). Từ ngày lớn hơn Đến ngày: [MSG-ERR-VAL-007].',
          'Lọc nhanh: nút chọn theo Loại vụ việc; 4 ô số liệu (Mới tiếp nhận, Đang xử lý, Chờ bổ sung hồ sơ, Quá hạn xử lý) chạm để lọc (bổ sung cho mobile).',
          'Thẻ hồ sơ: Hạn xử lý đỏ, đậm, biểu tượng cảnh báo khi quá hạn mà chưa hoàn thành giải quyết; màu cam, biểu tượng đồng hồ khi còn từ 5 ngày trở xuống. Tố cáo có bảo mật hiện «[Được bảo mật danh tính]» kèm biểu tượng khóa với cán bộ không phải người nhập hồ sơ [BR_TCD_04].',
          'Xuất Excel: rỗng báo «Không có dữ liệu để kết xuất Excel»; hợp lệ báo «Hệ thống đang kết xuất Sổ theo dõi...», sau 1,5 giây báo «Kết xuất file Excel thành công!» rồi mở bảng chia sẻ tệp. Khác Website: bỏ vế «Trình duyệt bắt đầu tải xuống» vì ứng dụng không có trình duyệt. Cần BA xác nhận tên tệp; bản dựng dùng So_theo_doi_tiep_cong_dan_KNTC_22122026.xlsx.',
          'Chạm thẻ luôn mở màn chi tiết II.17-02 (Website mở form sửa hoặc màn chi tiết tùy hồ sơ đã khóa); Chỉnh sửa, Xóa đặt ở màn chi tiết.'],
        ve: veDs,
        bam: [
          ['.ni-them', null, function () { MB.tt.f17 = null; MB.tt.suaMa17 = null; BUOC17.forEach(function (k) { MB.xoaGt(k); }); MB.di('II.17-03'); }, 'Nút «+» Thêm mới hồ sơ', 'II.17-03 phần 1'],
          ['.ni-loc', null, moLoc, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.tile', '?', function (el, i) { apNhanh(i); }, 'Ô số liệu', 'lọc nhanh danh sách'],
          ['.card.vien', '?', function (el) { MB.tt.hs17 = el.dataset.ma; MB.di('II.17-02'); }, 'Thẻ hồ sơ', 'II.17-02 Chi tiết hồ sơ'],
          ['.lk', '?~Xuất Excel', xuatExcel, '«Xuất Excel»', 'kết xuất sổ theo dõi, mở bảng chia sẻ'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.loc17 = chep(LOC_MD); veLai(); }, '«Xóa bộ lọc»', 'đặt lại bộ lọc']
        ],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { loc(MB.tt).loai = ['Tất cả'].concat(LOAI_VV)[e.detail]; veLai(); }); } },

      { ma: 'II.17-02', ten: 'Xem chi tiết hồ sơ tiếp công dân', uc: 'UC389, UC388', cha: 'II.17-01',
        ghi: ['Căn cứ: UC260.MH02 (chỉ đọc). Trường không bắt buộc mà trống thì ẩn. Tệp đính kèm chỉ có thao tác xem (UC260.MH03); nút chia sẻ trong màn xem tệp dùng để lưu về máy hoặc in.',
          'Nút «Chỉnh sửa» mở II.17-03 với dữ liệu của hồ sơ; chỉ có khi hồ sơ chưa khóa. Menu ⋯ (chỉ khi chưa khóa) có «Xóa hồ sơ»: bảng xác nhận UC262.MH01 có Lý do xóa hồ sơ tiếp dân bắt buộc ([MSG-ERR-VAL-001]); xác nhận thì báo «Đã xóa hồ sơ [Mã hồ sơ] thành công!» và về danh sách (xóa logic).',
          'Tố cáo có bảo mật mà cán bộ đang xem không phải người nhập hồ sơ: họ tên, số định danh, địa chỉ, số điện thoại, email thay bằng «[Được bảo mật danh tính]» [BR_TCD_04]. Cần BA xác nhận: cán bộ này có được Chỉnh sửa, Xóa hồ sơ không; bản dựng ẩn hai thao tác.'],
        ve: veCt,
        bam: [
          ['.btn', 'Đóng', 'lui', '«Đóng»'],
          ['.btn', '?Chỉnh sửa', function () { MB.tt.f17 = null; MB.tt.suaMa17 = hsoCua(MB.tt).ma; BUOC17.forEach(function (k) { MB.xoaGt(k); }); MB.di('II.17-03'); }, '«Chỉnh sửa»', 'II.17-03 với dữ liệu hồ sơ'],
          ['.ni-menu', '?', function () { MB.hanhDong(hsoCua(MB.tt).ma, [['Xóa hồ sơ', 'fa-trash', moXoa, 'do']]); }, 'Menu ⋯', 'Xóa hồ sơ']
        ] },

      { ma: 'II.17-03', ten: 'Thêm mới, cập nhật hồ sơ - Phần 1 Thông tin tiếp nhận', uc: 'UC388', cha: 'II.17-01',
        ghi: ['Căn cứ: UC260.MH01 Khối A. Mã hồ sơ chỉ đọc, sinh theo TCD-[NĂM]-[THÁNG]-[STT], STT tăng dần từ 0001 mỗi tháng [BR_TCD_01]. Cán bộ tiếp nhận, Đơn vị tiếp nhận chỉ đọc theo tài khoản đăng nhập.',
          'Mặc định: Ngày tiếp nhận là ngày hiện tại; Hình thức tiếp nhận «Trực tiếp tại trụ sở»; Loại vụ việc «Khiếu nại».',
          '«Tiếp tục»: kiểm trường bắt buộc [MSG-ERR-VAL-001]; Ngày tiếp nhận lớn hơn ngày hiện tại báo [MSG-ERR-VAL-008] (TH9). Phần 1 chưa có Họ tên nên không có «Lưu nháp»; phần đầu không có «Quay lại».',
          '«Hủy bỏ» (góc trái thanh tiêu đề; Android là biểu tượng dấu nhân): không lưu, về danh sách (chức năng 6).'],
        ve: veB1, bam: BAM_BUOC(tiepB1, 'II.17-04 phần 2') },

      { ma: 'II.17-04', ten: 'Thêm mới, cập nhật hồ sơ - Phần 2 Người gửi', uc: 'UC388', cha: 'II.17-03',
        ghi: ['Căn cứ: UC260.MH01 Khối B. Loại đối tượng Cá nhân hiện Họ và tên công dân, Số CMND/CCCD/Hộ chiếu, Ngày sinh, Giới tính (mặc định Nam), Ngày cấp định danh; Tổ chức hiện Tên tổ chức/doanh nghiệp, Mã số thuế, Người đại diện pháp luật, Chức vụ đại diện.',
          'Bổ sung cho mobile: biểu tượng máy ảnh ở ô Số CMND/CCCD/Hộ chiếu quét mã QR trên thẻ căn cước, điền sẵn số định danh, họ tên, ngày sinh, giới tính, ngày cấp.',
          'Phường/Xã nạp theo Tỉnh/Thành phố (danh mục địa bàn), chưa chọn tỉnh thì ghi «Vui lòng chọn Tỉnh/Thành phố trước». Tích «Có văn bản ủy quyền...» hiện Họ tên, CMND/CCCD người được ủy quyền và tệp văn bản ủy quyền (bắt buộc).',
          'Kiểm tra định dạng (TH8): CCCD 12 chữ số; Mã số thuế 10 hoặc 14 chữ số; số điện thoại Việt Nam 10 số bắt đầu bằng 0 hoặc nước ngoài 8 đến 15 ký tự có dấu +; email. Ngày sinh nhỏ hơn ngày hiện tại; Ngày cấp nhỏ hơn ngày hiện tại và lớn hơn Ngày sinh. Cần BA xác nhận câu thông báo lỗi định dạng (SRS chưa ghi câu chữ) và giá trị danh mục Giới tính [DM_23] (bản dựng dùng Nam, Nữ).',
          '«Lưu nháp» (góc phải thanh tiêu đề, có từ phần 2 đến Xem lại): chỉ bắt buộc Họ và tên công dân hoặc Tên tổ chức (TH1); lưu trạng thái Lưu nháp (sửa hồ sơ thì giữ trạng thái cũ), báo «Đã lưu nháp dữ liệu hồ sơ tiếp công dân thành công!», về danh sách. Cần BA xác nhận: bộ lọc Trạng thái hồ sơ chưa có giá trị Lưu nháp.'],
        ve: veB2, bam: BAM_BUOC(tiepB2, 'II.17-05 phần 3').concat([['.ip-ic.fa-camera', null, quetCccd, 'Biểu tượng máy ảnh', 'quét mã QR trên thẻ căn cước']]), sau: function (scr) { sauB2(scr); theoDoiTep(scr); } },

      { ma: 'II.17-05', ten: 'Thêm mới, cập nhật hồ sơ - Phần 3 Nội dung vụ việc', uc: 'UC388', cha: 'II.17-04',
        ghi: ['Căn cứ: UC260.MH01 Khối C. Nút «Liên thông» (chức năng 1) tra Cơ sở dữ liệu đăng ký biện pháp bảo đảm nội bộ [BR_TCD_03]: tìm thấy thì điền Số hợp đồng, Loại hình giao dịch, Bên bảo đảm, Bên nhận bảo đảm, Tài sản bảo đảm và báo thành công; không tìm thấy thì báo lỗi dưới ô (TH1). Số mẫu tra được: 2612150231, 2611270458.',
          'Tóm tắt nội dung tối đa 250 ký tự. Tài liệu chứng minh: nút Chụp ảnh của máy để chụp đơn thư giấy; thêm tệp báo «Đã tải tệp lên thành công», gỡ tệp báo «Đã gỡ bỏ tệp đính kèm» (chức năng 2, 3); định dạng, dung lượng theo [BR_TCD_05].',
          'Cần BA xác nhận: chức năng 2 TH2 ghi điều kiện lớn hơn 20MB nhưng câu báo ghi «vượt quá 25MB».'],
        ve: veB3, bam: BAM_BUOC(tiepB3, 'II.17-06 phần 4').concat([['.btn', 'Liên thông', lienThong, '«Liên thông»', 'tra số đăng ký, tự điền thông tin']]),
        sau: function (scr) { var o = flCua(scr, 'Tóm tắt nội dung yêu cầu, phản ánh').querySelector('textarea'); if (o) o.maxLength = 250; theoDoiTep(scr); } },

      { ma: 'II.17-06', ten: 'Thêm mới, cập nhật hồ sơ - Phần 4 Xử lý và kết quả', uc: 'UC388', cha: 'II.17-05',
        ghi: ['Căn cứ: UC260.MH01 Khối D. Thời hạn giải quyết chỉ đọc, tự tính từ Ngày tiếp nhận: Khiếu nại, Tố cáo cộng 30 ngày; Kiến nghị, Phản ánh cộng 20 ngày; Yêu cầu cung cấp thông tin cộng 10 ngày.',
          'Các nhánh: Thuộc thẩm quyền và Đã trả lời hiện Kết luận, Số văn bản, Ngày ban hành (mặc định ngày hiện tại), Tóm tắt kết luận, Quyết định giải quyết (.pdf), Hình thức gửi kết quả (Email tích sẵn); Chuyển cơ quan hiện Cơ quan được chuyển đến, Số văn bản, Công văn chuyển đơn; Không đủ điều kiện thụ lý hiện Lý do, Văn bản từ chối; Trạng thái Chờ bổ sung hồ sơ hiện Nội dung yêu cầu bổ sung và Hình thức thông báo. Ô tích Bảo mật danh tính chỉ hiện khi Loại vụ việc là Tố cáo.',
          'Tích «In Phiếu yêu cầu bổ sung hồ sơ» hiện nút «In Phiếu yêu cầu bổ sung» (chức năng 7): báo «Hệ thống đang sinh Phiếu...», sau 1,5 giây báo xuất tệp Word thành công và mở bảng chia sẻ để In.',
          '«Tiếp tục»: kiểm bắt buộc theo nhánh của chức năng 5 (TH1 đến TH7, [MSG-ERR-VAL-001]); Ngày ban hành lớn hơn ngày hiện tại báo [MSG-ERR-VAL-008] (TH9); hợp lệ thì sang phần Xem lại.'],
        ve: veB4,
        bam: BAM_BUOC(tiepB4, 'II.17-07 Xem lại').concat([['.btn', 'In Phiếu yêu cầu bổ sung', inPhieu, '«In Phiếu yêu cầu bổ sung»', 'sinh Phiếu Mẫu số 02/TCD, mở bảng chia sẻ']]),
        sau: sauB4 },

      { ma: 'II.17-07', ten: 'Thêm mới, cập nhật hồ sơ - Xem lại', uc: 'UC388', cha: 'II.17-06', them: true,
        ghi: ['Bổ sung cho mobile theo quy tắc form nhiều phần: tổng hợp 4 phần (Thông tin tiếp nhận, Người gửi đơn, Nội dung vụ việc, Phân công và kết quả) trước khi hoàn thành; mỗi khối có «Sửa» mở đúng phần đó, «Tiếp tục» ở phần đó đi tiếp theo thứ tự tới Xem lại. Dòng cuối báo trạng thái hồ sơ sau khi hoàn thành.',
          '«Hoàn thành giải quyết» (UC260.MH01 chức năng 5): Chờ bổ sung hồ sơ, Đã trả lời, Đã chuyển đơn, Không thụ lý hoặc cập nhật tiến trình, mỗi trường hợp một câu thông báo theo SRS, rồi về danh sách.',
          'Cần BA xác nhận: khi không tích gửi Email, câu thông báo bỏ vế «Đã gửi Email...» (bản dựng chỉ giữ vế đầu).'],
        ve: veXL,
        bam: [['.nv-l, .nv-b', null, huyForm, 'Nút «Hủy bỏ» góc trái thanh tiêu đề', 'II.17-01, không lưu'], ['.t-lk', 'Lưu nháp', luuNhap, '«Lưu nháp» góc phải thanh tiêu đề', 'lưu nháp, về II.17-01'],
          ['.btn', 'Quay lại', quayLai, '«Quay lại»', 'II.17-06 phần 4'], ['.btn', 'Hoàn thành giải quyết', hoanThanh, '«Hoàn thành giải quyết»', 'lưu theo nhánh, về II.17-01'],
          ['.sua', '*', function (el) { MB.xoaGt(el.dataset.di); MB.di(el.dataset.di, -1); }, '«Sửa» của từng khối', 'mở đúng phần đó']] }
    ]
  });
})();
