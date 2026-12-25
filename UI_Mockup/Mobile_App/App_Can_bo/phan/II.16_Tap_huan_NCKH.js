/* Phần II.16 Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (SRS_Quan_ly_tap_huan_NCKH.md, MH01 đến MH08);
   trang Website quan_ly_tap_huan_nckh.html. Viết theo cách của phần mẫu App_Khach_hang/phan/II.01_Xac_thuc.js. */
(function () {
  /* ---------- Hàm cục bộ của phần (đề xuất đưa vào dùng chung: xem báo cáo) ---------- */
  var NAY = '22/12/2026', CAN_BO = 'Nguyễn Thị Thu Trang';
  /* Màu nhãn theo SRS và bảng màu dùng chung của Website */
  var MAU = { 'Chưa thực hiện': 'neu', 'Đang triển khai': 'info', 'Đã hoàn thành': 'ok', 'Hoãn/Hủy': 'err', 'Đang thực hiện': 'info', 'Chậm tiến độ': 'err', 'Tạm dừng': 'warn',
    'Đã hoàn thành tiến độ - Chờ nghiệm thu': 'warn', 'Đã nghiệm thu/Kết thúc': 'ok', 'Trễ hạn': 'err' };
  var MAU_TL = { ok: '#059669', info: '#2563EB', warn: '#D97706', err: '#DC2626', neu: '#9CA3AF' };
  function mau(t) { return MAU[t] || mauTag(t); }
  function nhan(t, lop) { return '<span class="tg tg-' + (lop || mau(t)) + '">' + t + '</span>'; }
  function ngay(s) { var p = String(s || '').split('/'); return p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]).getTime() : NaN; }
  function thang(s) { var p = String(s || '').split('/'); return p.length === 2 ? +p[1] * 12 + +p[0] : NaN; }
  function chep(o) { return JSON.parse(JSON.stringify(o)); }
  function tien(v) { return v ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ' : '-'; }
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
  function khoa(html, k) { return html.replace('class="khoi-tep"', 'class="khoi-tep" data-k="' + k + '"').replace('class="seg"', 'class="seg" data-k="' + k + '"'); }
  function an(html, anDi) { return anDi ? html.replace('class="fl"', 'class="fl" style="display:none"') : html; }
  function doan(nhanDoan, chu) { return '<div class="card"><div class="r-p">' + nhanDoan + '</div><div style="font-size:15px;line-height:21px;margin-top:2px;white-space:pre-line">' + chu + '</div></div>'; }
  function doanN(nhanDoan, chu) { return chu ? doan(nhanDoan, chu) : ''; }
  function capNgay(nhanNhom, bb, a, b) { return '<div class="fl-n" style="margin-top:2px">' + nhanNhom + (bb ? '<span class="sao-bb">*</span>' : '') + '</div><div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + a + '</div><div style="flex:1;min-width:0">' + b + '</div></div>'; }
  function tenFl(fl) { var n = fl.querySelector('.fl-n'); return n && n.firstChild ? n.firstChild.textContent.replace('*', '').trim() : ''; }
  function flCua(goc, nhanO) { var r = null; [].forEach.call(goc.querySelectorAll('.fl'), function (fl) { if (!r && tenFl(fl) === nhanO) r = fl; }); return r; }
  function docFl(fl) { var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)'); return o ? o.value.trim() : (s ? s.textContent.trim() : ''); }
  function doc(goc, nhanO) { var fl = flCua(goc, nhanO); return fl ? docFl(fl) : ''; }
  function datGt(ip, v) { var o = ip.querySelector('input, textarea'); if (o) { o.value = v; return; } var s = ip.querySelector(':scope > span'); if (s) { s.className = ''; s.textContent = v; } }
  function xoaLoi(goc) { [].forEach.call(goc.querySelectorAll('.er'), function (e) { e.remove(); }); [].forEach.call(goc.querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  function loiFl(fl, chu) { if (!fl) return; var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove(); ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'); }
  function loi(goc, nhanO, chu) { loiFl(flCua(goc, nhanO), chu); }
  function cuonLoi(goc) { var e = goc.querySelector('.body .er'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function hien(el, on) { if (el) el.style.display = on ? '' : 'none'; }
  function sao(goc, nhanO, on) { var fl = flCua(goc, nhanO); if (!fl) return; var n = fl.querySelector('.fl-n'), s = n.querySelector('.sao-bb'); if (on && !s) n.insertAdjacentHTML('beforeend', '<span class="sao-bb">*</span>'); if (!on && s) s.remove(); }
  function tepBb(goc, k, on) { var t = goc.querySelector('.khoi-tep[data-k="' + k + '"]'); if (!t) return; var n = t.querySelector(':scope > .fl-n'), s = n.querySelector('.sao-bb'); if (on) { t.dataset.bb = '1'; if (!s) n.insertAdjacentHTML('beforeend', '<span class="sao-bb">*</span>'); } else { delete t.dataset.bb; if (s) s.remove(); var e = t.querySelector('.er'); if (e) e.remove(); } }
  function tepCua(goc, k) { var t = goc.querySelector('.khoi-tep[data-k="' + k + '"]'); return t ? [].map.call(t.querySelectorAll('.kt-ds .tep-r'), function (r) { return [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || { textContent: '' }).textContent]; }) : []; }
  function tepXem(ds, nhanK) { return ds && ds.length ? khoiTep(ds, nhanK, { chiXem: 1 }) : ''; }
  /* Thông báo khi tải lên, gỡ tệp theo Quy tắc chung số 8 */
  function theoDoiTep(scr) {
    [].forEach.call(scr.querySelectorAll('.khoi-tep .kt-ds'), function (k) {
      new MutationObserver(function (m) { m.forEach(function (x) { if (x.addedNodes.length) { var n = x.addedNodes[0].querySelector && x.addedNodes[0].querySelector('.r-n'); MB.bao('Đã tải lên tệp "' + (n ? n.textContent : '') + '" thành công.'); } else if (x.removedNodes.length) MB.bao('Đã gỡ file đính kèm.'); }); }).observe(k, { childList: true });
    });
  }
  function laSoNguyen(v) { return /^\d+$/.test(String(v).replace(/\./g, '')); }
  function so(v) { return String(v || '').replace(/\./g, ''); }
  function xuatExcel(ten, soBg) { if (!soBg) { MB.bao('Không có dữ liệu để xuất Excel.'); return; } MB.bao('Kết xuất tệp thành công.'); MB.chiaSe(ten); }

  /* ---------- Danh mục theo SRS ---------- */
  var LOAI_HD = ['Tập huấn', 'Hội nghị', 'Hội thảo', 'Tọa đàm'];
  var TT_KH = ['Chưa thực hiện', 'Đang triển khai', 'Đã hoàn thành', 'Hoãn/Hủy'];
  var DANH_GIA = ['Xuất sắc', 'Đạt yêu cầu', 'Cần rút kinh nghiệm'];
  var DV_KH = ['Phòng Nghiệp vụ 1', 'Phòng Nghiệp vụ 2', 'Văn phòng Cục', 'Phòng Hành chính - Tổng hợp'];
  var DV_DT = ['Phòng Nghiệp vụ 1', 'Phòng Nghiệp vụ 2', 'Văn phòng Cục'];
  var CAP = ['Cấp Bộ', 'Cấp Cục', 'Cấp Cơ sở'];
  var NGUON_KP = ['Ngân sách nhà nước', 'Quỹ phát triển KHCN', 'Nguồn tài trợ/Vốn tự có'];
  var CHO = 'Đã hoàn thành tiến độ - Chờ nghiệm thu', XONG = 'Đã nghiệm thu/Kết thúc';
  var TT_DT = ['Đang thực hiện', 'Chậm tiến độ', 'Tạm dừng', CHO, XONG];
  var TT_TONG = ['Đang thực hiện', CHO, 'Chậm tiến độ', 'Tạm dừng'];
  var TT_MOC = ['Chưa thực hiện', 'Đang triển khai', 'Đã hoàn thành', 'Trễ hạn'];
  var XEP_LOAI = ['Xuất sắc', 'Khá', 'Trung bình', 'Không đạt'];
  var LOAI_ND = ['Văn bản hướng dẫn đột xuất', 'Khảo sát thực địa', 'Tài liệu tham khảo nước ngoài', 'Khác'];
  var THANG = []; (function () { for (var y = 2025; y <= 2028; y++) for (var m = 1; m <= 12; m++) THANG.push(('0' + m).slice(-2) + '/' + y); })();
  var WIZ = ['II.16-08', 'II.16-09', 'II.16-10', 'II.16-11', 'II.16-12'];

  /* ---------- Dữ liệu mẫu ---------- */
  function kh(o) { return Object.assign({ phoiHop: '', kinhPhi: '', diaDiem: '', noiDung: '', tepKh: [], ttTu: '', ttDen: '', tienDo: '', soDb: '', danhGia: '', thanhPhan: '', baoCao: '', tepKq: [] }, o); }
  var KH = [
    kh({ ma: 'KH-TH-2026-0007', ten: 'Hội nghị sơ kết 06 tháng công tác đăng ký biện pháp bảo đảm năm 2026', loai: 'Hội nghị', donVi: 'Văn phòng Cục', phoiHop: 'Các Trung tâm Đăng ký giao dịch, tài sản',
      kinhPhi: '60000000', hinhThuc: 'Trực tiếp', diaDiem: 'Hội trường Bộ Tư pháp, số 58 - 60 Trần Phú, Hà Nội', tu: '15/07/2026', den: '15/07/2026', noiDung: 'Đánh giá kết quả công tác đăng ký biện pháp bảo đảm 06 tháng đầu năm 2026; triển khai nhiệm vụ 06 tháng cuối năm.',
      tepKh: [['Ke_hoach_hoi_nghi_so_ket.pdf', '420 KB']], tt: 'Hoãn/Hủy', tienDo: 'Hoãn để lồng ghép vào Hội nghị tổng kết năm 2026 theo chỉ đạo của Lãnh đạo Cục.' }),
    kh({ ma: 'KH-TH-2026-0008', ten: 'Tập huấn nghiệp vụ đăng ký biện pháp bảo đảm bằng động sản cho cán bộ các Trung tâm', loai: 'Tập huấn', donVi: 'Phòng Nghiệp vụ 1', phoiHop: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh',
      kinhPhi: '45000000', hinhThuc: 'Trực tiếp', diaDiem: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh', tu: '15/09/2026', den: '16/09/2026', noiDung: 'Tập huấn quy trình đăng ký, cung cấp thông tin về biện pháp bảo đảm bằng động sản theo Nghị định số 99/2022/NĐ-CP đã được sửa đổi, bổ sung.',
      tepKh: [['Ke_hoach_tap_huan_092026.pdf', '512 KB']], tt: 'Đã hoàn thành', ttTu: '15/09/2026', ttDen: '16/09/2026', tienDo: 'Tổ chức đúng kế hoạch.',
      soDb: '85', danhGia: 'Xuất sắc', thanhPhan: 'Cán bộ 05 Trung tâm Đăng ký giao dịch, tài sản; đại diện Sở Tư pháp các tỉnh, thành phố phía Nam', baoCao: 'Hội nghị tập huấn đạt mục tiêu đề ra; 100% học viên hoàn thành bài kiểm tra cuối khóa.',
      tepKq: [['Ky_yeu_tap_huan_092026.pdf', '3,2 MB'], ['Bao_cao_tong_ket_tap_huan.docx', '210 KB']] }),
    kh({ ma: 'KH-TH-2026-0009', ten: 'Hội thảo góp ý dự thảo Thông tư hướng dẫn đăng ký trực tuyến biện pháp bảo đảm', loai: 'Hội thảo', donVi: 'Phòng Nghiệp vụ 2', phoiHop: 'Vụ Pháp luật dân sự - kinh tế, Bộ Tư pháp',
      kinhPhi: '30000000', hinhThuc: 'Trực tiếp', diaDiem: 'Hội trường Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', tu: '20/10/2026', den: '20/10/2026', tt: 'Đã hoàn thành', ttTu: '20/10/2026', ttDen: '20/10/2026',
      soDb: '60', danhGia: 'Đạt yêu cầu', thanhPhan: 'Đại diện các tổ chức tín dụng, Hiệp hội Ngân hàng Việt Nam, các Trung tâm', baoCao: 'Tiếp thu 34 ý kiến góp ý cho dự thảo Thông tư.',
      tepKq: [['Tong_hop_y_kien_hoi_thao.docx', '186 KB']] }),
    kh({ ma: 'KH-TH-2026-0010', ten: 'Hội thảo trực tuyến trao đổi kinh nghiệm giải quyết hồ sơ đăng ký trực tuyến', loai: 'Hội thảo', donVi: 'Phòng Nghiệp vụ 1', phoiHop: 'Các Trung tâm Đăng ký giao dịch, tài sản',
      hinhThuc: 'Trực tuyến', tu: '28/12/2026', den: '28/12/2026', noiDung: 'Trao đổi các vướng mắc thường gặp khi giải quyết hồ sơ đăng ký trực tuyến và thống nhất cách xử lý.',
      tepKh: [['Ke_hoach_hoi_thao_truc_tuyen.pdf', '305 KB']], tt: 'Đang triển khai', tienDo: 'Đã gửi giấy mời các Trung tâm; đang hoàn thiện tài liệu hội thảo.' }),
    kh({ ma: 'KH-TH-2026-0011', ten: 'Tọa đàm về đăng ký biện pháp bảo đảm đối với tài sản hình thành trong tương lai', loai: 'Tọa đàm', donVi: 'Văn phòng Cục', kinhPhi: '15000000',
      hinhThuc: 'Trực tiếp', diaDiem: 'Phòng họp số 2, Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', tu: '08/01/2027', den: '08/01/2027', tt: 'Chưa thực hiện' }),
    kh({ ma: 'KH-TH-2026-0012', ten: 'Tập huấn kỹ năng sử dụng Hệ thống đăng ký trực tuyến cho tổ chức tín dụng', loai: 'Tập huấn', donVi: 'Phòng Nghiệp vụ 2', kinhPhi: '80000000',
      hinhThuc: 'Trực tiếp', diaDiem: 'Hà Nội', tu: '20/01/2027', den: '21/01/2027', tt: 'Chưa thực hiện' })
  ];
  function moc(nd, tu, den, ttm, btt, ktt, gc) { return { nd: nd, tu: tu, den: den, ttm: ttm || 'Chưa thực hiện', btt: btt || '', ktt: ktt || '', gc: gc || '' }; }
  function dt(o) { return Object.assign({ thanhVien: '', mucTieu: '', phamVi: '', noiDungNc: '', phuongPhap: '', ketQuaDk: '', tongKp: '', nguonKp: 'Ngân sách nhà nước', chiTietKp: '', tepKh: [], tepTd: [], nt: { coQuan: 'Bộ Tư pháp', tepBc: [], tepKy: [] } }, o); }
  var DT = [
    dt({ ma: 'ĐT-2026-0002', ten: 'Nghiên cứu hoàn thiện pháp luật về đăng ký biện pháp bảo đảm bằng động sản', cap: 'Cấp Bộ', chuNhiem: 'TS. Lê Minh Tuấn', donVi: 'Phòng Nghiệp vụ 2', thanhVien: 'ThS. Phạm Thu Hà, ThS. Đỗ Minh Khôi',
      bd: '01/2026', kt: '10/2026', soThang: '10', tu: '05/01/2026', den: '30/10/2026', mucTieu: 'Đề xuất giải pháp hoàn thiện quy định về đăng ký biện pháp bảo đảm bằng động sản.', ketQuaDk: 'Báo cáo tổng hợp, bản kiến nghị sửa đổi Nghị định số 99/2022/NĐ-CP.',
      mocs: [moc('Nghiên cứu cơ sở lý luận', '05/01/2026', '30/04/2026', 'Đã hoàn thành', '05/01/2026', '28/04/2026'), moc('Thu thập số liệu thực tiễn', '01/05/2026', '31/07/2026', 'Đã hoàn thành', '04/05/2026', '31/07/2026'),
        moc('Hoàn thiện báo cáo tổng hợp', '01/08/2026', '30/10/2026', 'Đã hoàn thành', '01/08/2026', '26/10/2026')],
      tongKp: '150000000', tepKh: [['Thuyet_minh_de_tai_DT_2026_0002.pdf', '1,6 MB']], tyLe: 100, tt: XONG, tepTd: [['Bao_cao_tien_do_quy_II.pdf', '640 KB']],
      nt: { ngay: '25/11/2026', xepLoai: 'Khá', kpQt: '145000000', hoiDong: 'PGS.TS. Trần Quang Huy (Chủ tịch), TS. Nguyễn Thị Minh Hằng, TS. Bùi Văn Long', soQd: '2156/QĐ-BTP', ngayKy: '05/12/2026', coQuan: 'Bộ Tư pháp',
        tepBc: [['Bao_cao_toan_van_DT_2026_0002.pdf', '4,8 MB']], tepKy: [['Bien_ban_hop_nghiem_thu_DT_2026_0002.pdf', '520 KB']] } }),
    dt({ ma: 'ĐT-2026-0003', ten: 'Nghiên cứu giải pháp kết nối dữ liệu đăng ký biện pháp bảo đảm với Cơ sở dữ liệu quốc gia về dân cư', cap: 'Cấp Cục', chuNhiem: 'TS. Nguyễn Văn Hùng', donVi: 'Phòng Nghiệp vụ 1', thanhVien: 'ThS. Phạm Quang Minh, CN. Nguyễn Thị Thu Trang',
      bd: '03/2026', kt: '02/2027', soThang: '12', tu: '02/03/2026', den: '26/02/2027', mucTieu: 'Đề xuất mô hình kết nối, xác thực thông tin bên bảo đảm là cá nhân với Cơ sở dữ liệu quốc gia về dân cư.',
      phamVi: 'Hồ sơ đăng ký biện pháp bảo đảm bằng động sản tại các Trung tâm giai đoạn 2024 - 2026.', phuongPhap: 'Phân tích, tổng hợp; khảo sát thực tế; thử nghiệm kết nối.', ketQuaDk: 'Báo cáo tổng hợp và mô hình kết nối thử nghiệm.',
      mocs: [moc('Nghiên cứu cơ sở lý luận', '02/03/2026', '30/06/2026', 'Đã hoàn thành', '02/03/2026', '26/06/2026'), moc('Thu thập số liệu thực tiễn', '01/07/2026', '30/10/2026', 'Đã hoàn thành', '01/07/2026', '30/10/2026'),
        moc('Xây dựng mô hình kết nối thử nghiệm', '01/11/2026', '31/01/2027', 'Đang triển khai', '02/11/2026', '', 'Đã xây dựng xong đặc tả dịch vụ, đang thử nghiệm với 01 Trung tâm.'), moc('Hoàn thiện báo cáo tổng hợp', '01/02/2027', '26/02/2027')],
      tongKp: '120000000', chiTietKp: 'Thuê chuyên gia: 60.000.000 đ; khảo sát: 35.000.000 đ; hội thảo: 25.000.000 đ.', tepKh: [['Thuyet_minh_de_tai_DT_2026_0003.pdf', '1,2 MB'], ['Quyet_dinh_giao_de_tai.pdf', '260 KB']],
      tyLe: 65, tt: 'Đang thực hiện', tepTd: [['Bao_cao_tien_do_thang_10.docx', '230 KB']] }),
    dt({ ma: 'ĐT-2026-0005', ten: 'Nghiên cứu thực trạng đăng ký biện pháp bảo đảm bằng quyền tài sản', cap: 'Cấp Cơ sở', chuNhiem: 'ThS. Phạm Thu Hà', donVi: 'Văn phòng Cục',
      bd: '04/2026', kt: '12/2026', soThang: '9', tu: '01/04/2026', den: '31/12/2026', ketQuaDk: 'Báo cáo thực trạng và kiến nghị.',
      mocs: [moc('Nghiên cứu cơ sở lý luận', '01/04/2026', '30/06/2026', 'Đã hoàn thành', '01/04/2026', '30/06/2026'), moc('Thu thập số liệu thực tiễn', '01/07/2026', '30/09/2026', 'Đang triển khai', '01/07/2026', '', 'Chậm do các Trung tâm gửi số liệu muộn; đã nhận số liệu của 03 trên 05 Trung tâm.'),
        moc('Hoàn thiện báo cáo tổng hợp', '01/10/2026', '31/12/2026')], tongKp: '40000000', tyLe: 40, tt: 'Chậm tiến độ' }),
    dt({ ma: 'ĐT-2026-0006', ten: 'Nghiên cứu kinh nghiệm quốc tế về hệ thống đăng ký giao dịch bảo đảm trực tuyến', cap: 'Cấp Cục', chuNhiem: 'TS. Hoàng Minh Đức', donVi: 'Phòng Nghiệp vụ 2', thanhVien: 'ThS. Lê Thị Hồng Nhung',
      bd: '02/2026', kt: '11/2026', soThang: '10', tu: '02/02/2026', den: '30/11/2026', ketQuaDk: 'Báo cáo kinh nghiệm quốc tế và đề xuất áp dụng.',
      mocs: [moc('Nghiên cứu cơ sở lý luận', '02/02/2026', '31/05/2026', 'Đã hoàn thành', '02/02/2026', '29/05/2026'), moc('Thu thập số liệu thực tiễn', '01/06/2026', '31/08/2026', 'Đã hoàn thành', '01/06/2026', '31/08/2026'),
        moc('Hoàn thiện báo cáo tổng hợp', '01/09/2026', '30/11/2026', 'Đã hoàn thành', '01/09/2026', '27/11/2026')], tongKp: '90000000', tepKh: [['Thuyet_minh_de_tai_DT_2026_0006.pdf', '980 KB']], tyLe: 100, tt: CHO }),
    dt({ ma: 'ĐT-2026-0007', ten: 'Nghiên cứu xây dựng bộ chỉ số đánh giá chất lượng dịch vụ đăng ký biện pháp bảo đảm', cap: 'Cấp Cơ sở', chuNhiem: 'ThS. Vũ Đức Anh', donVi: 'Văn phòng Cục',
      bd: '06/2026', kt: '05/2027', soThang: '12', tu: '01/06/2026', den: '31/05/2027',
      mocs: [moc('Nghiên cứu cơ sở lý luận', '01/06/2026', '30/09/2026', 'Đã hoàn thành', '01/06/2026', '30/09/2026'), moc('Thu thập số liệu thực tiễn', '01/10/2026', '28/02/2027', 'Đang triển khai', '05/10/2026', '', 'Tạm dừng chờ ý kiến của Lãnh đạo Cục về phạm vi khảo sát.'),
        moc('Hoàn thiện báo cáo tổng hợp', '01/03/2027', '31/05/2027')], tyLe: 20, tt: 'Tạm dừng' })
  ];
  var ND = [
    { ma: 'LQ-2026-0008', tieuDe: 'Tổng hợp kết quả khảo sát mức độ hài lòng của người yêu cầu đăng ký quý III năm 2026', loai: 'Khảo sát thực địa', ngay: '15/09/2026', moTa: 'Kết quả khảo sát tại 05 Trung tâm.', tep: [['Ket_qua_khao_sat_quy_III.xlsx', '96 KB']], nguoiNhap: 'Phạm Quang Minh' },
    { ma: 'LQ-2026-0009', tieuDe: 'Văn bản hướng dẫn xử lý hồ sơ đăng ký trong thời gian nâng cấp Hệ thống đăng ký trực tuyến', loai: 'Văn bản hướng dẫn đột xuất', ngay: '28/10/2026', moTa: 'Hướng dẫn tiếp nhận hồ sơ bản giấy và cập nhật lên Hệ thống sau khi nâng cấp xong.', tep: [['Cong_van_huong_dan_1025.pdf', '310 KB']], nguoiNhap: CAN_BO },
    { ma: 'LQ-2026-0010', tieuDe: 'Khảo sát thực địa tại Trung tâm Đăng ký giao dịch, tài sản tại thành phố Đà Nẵng', loai: 'Khảo sát thực địa', ngay: '12/11/2026', moTa: 'Khảo sát quy trình tiếp nhận, trả kết quả và hạ tầng phục vụ đăng ký trực tuyến.', tep: [['Bien_ban_khao_sat_Da_Nang.pdf', '450 KB'], ['Anh_khao_sat_01.jpg', '1,8 MB']], nguoiNhap: 'Phạm Quang Minh' },
    { ma: 'LQ-2026-0011', tieuDe: 'Bản dịch Luật mẫu về giao dịch bảo đảm của Ủy ban Liên hợp quốc về Luật thương mại quốc tế', loai: 'Tài liệu tham khảo nước ngoài', ngay: '02/12/2026', moTa: 'Bản dịch tham khảo phục vụ nghiên cứu hoàn thiện pháp luật.', tep: [['Ban_dich_Luat_mau_giao_dich_bao_dam.pdf', '2,4 MB']], nguoiNhap: 'Lê Thị Hồng Nhung' },
    { ma: 'LQ-2026-0012', tieuDe: 'Tổng hợp câu hỏi thường gặp của tổ chức tín dụng về đăng ký trực tuyến', loai: 'Khác', ngay: '18/12/2026', moTa: 'Tổng hợp 25 câu hỏi thường gặp và câu trả lời thống nhất.', tep: [], nguoiNhap: CAN_BO }
  ];
  var LOC_KH = { ma: '', ten: '', loai: 'Tất cả', tt: 'Tất cả' }, LOC_DT = { ma: '', ten: '', chuNhiem: '', tt: 'Tất cả' }, LOC_ND = { tuKhoa: '', loai: 'Tất cả', tu: '22/10/2026', den: NAY };

  function dsKh(tt) { if (!tt.kh16) { tt.kh16 = chep(KH); tt.soKh16 = 13; } return tt.kh16; }
  function dsDt(tt) { if (!tt.dt16) { tt.dt16 = chep(DT); tt.soDt16 = 8; } return tt.dt16; }
  function dsNd(tt) { if (!tt.nd16) { tt.nd16 = chep(ND); tt.soNd16 = 13; } return tt.nd16; }
  function tim1(l, ma) { for (var i = 0; i < l.length; i++) if (l[i].ma === ma) return l[i]; return null; }
  function khCua(tt) { if (!tt.khMa16) tt.khMa16 = 'KH-TH-2026-0010'; return tim1(dsKh(tt), tt.khMa16) || dsKh(tt)[0]; }
  function dtCua(tt, md) { if (!tt.dtMa16) tt.dtMa16 = md || 'ĐT-2026-0003'; return tim1(dsDt(tt), tt.dtMa16) || dsDt(tt)[0]; }
  function ndCua(tt) { return tim1(dsNd(tt), tt.ndMa16) || dsNd(tt)[0]; }
  function locKh(tt) { if (!tt.lkh16) tt.lkh16 = chep(LOC_KH); return tt.lkh16; }
  function locDt(tt) { if (!tt.ldt16) tt.ldt16 = chep(LOC_DT); return tt.ldt16; }
  function locNd(tt) { if (!tt.lnd16) tt.lnd16 = chep(LOC_ND); return tt.lnd16; }
  function co(a, b) { return !b || String(a || '').toLowerCase().indexOf(b.toLowerCase()) >= 0; }
  function khopKh(r, l) { return co(r.ma, l.ma) && co(r.ten, l.ten) && (l.loai === 'Tất cả' || r.loai === l.loai) && (l.tt === 'Tất cả' || r.tt === l.tt); }
  function khopDt(r, l) { return co(r.ma, l.ma) && co(r.ten, l.ten) && co(r.chuNhiem, l.chuNhiem) && (l.tt === 'Tất cả' || r.tt === l.tt); }
  function khopNd(r, l) { return co(r.tieuDe + ' ' + r.moTa, l.tuKhoa) && (l.loai === 'Tất cả' || r.loai === l.loai) && (!l.tu || ngay(r.ngay) >= ngay(l.tu)) && (!l.den || ngay(r.ngay) <= ngay(l.den)); }
  function theoMa(a, b) { return a.ma < b.ma ? -1 : 1; }
  function dangLoc(c) { return c.length ? ghiNho('<i class="fa-solid fa-filter"></i> Đang lọc: ' + c.join('; ') + ' · <span class="lk">Xóa bộ lọc</span>') : ''; }
  function thanhTren(soBg, chu, xuat) { return '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + soBg + '</b> ' + chu + '</span>' + (xuat ? '<span class="lk"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</span>' : '') + '</div>'; }
  function huyForm() { MB.xoaGt(); MB.tt.suaKh16 = 0; MB.lui(); }

  /* ---------- II.16-01: Lối vào ---------- */
  function veVao(tt) {
    var k = dsKh(tt), d = dsDt(tt), n = dsNd(tt), cho = d.filter(function (x) { return x.tt === CHO; }), cham = d.filter(function (x) { return x.tt === 'Chậm tiến độ'; });
    return khung({ nav: nav({ tieuDe: 'Tập huấn, nghiên cứu khoa học', lui: 'Nghiệp vụ' }),
      body: '<div style="height:4px"></div>' +
        oSo([['Kế hoạch đang triển khai', k.filter(function (x) { return x.tt === 'Đang triển khai'; }).length, '#2563EB'], ['Kế hoạch chưa thực hiện', k.filter(function (x) { return x.tt === 'Chưa thực hiện'; }).length, '#6B7280'],
          ['Đề tài chậm tiến độ', cham.length, '#DC2626'], ['Đề tài chờ nghiệm thu', cho.length, '#D97706']]) +
        cho.map(function (x) { return canh({ ic: 'fa-award', tieu: 'Đề tài chờ nghiệm thu', phu: x.ma + ' đã hoàn thành tiến độ.' }).replace('class="canh"', 'class="canh" data-ma="' + x.ma + '"'); }).join('') +
        nhom('Nhóm công việc', [dong({ ic: 'fa-chalkboard-user', mau: '#2563EB', chu: 'Tập huấn, hội nghị, hội thảo, tọa đàm', phu: k.length + ' kế hoạch' }),
          dong({ ic: 'fa-flask', mau: '#7C3AED', chu: 'Nghiên cứu khoa học', phu: d.length + ' đề tài' }), dong({ ic: 'fa-folder-open', mau: '#0E7490', chu: 'Nội dung khác liên quan', phu: n.length + ' nội dung' })]),
      tab: 2 });
  }

  /* ---------- II.16-02: Danh sách kế hoạch (MH01) ---------- */
  function theKh(r) {
    return '<div class="card vien v-' + mau(r.tt) + '" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + nhan(r.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + r.ten + '</div><div class="hs-p"><i class="fa-solid fa-tag"></i> ' + r.loai + ' · ' + r.hinhThuc + '</div>' +
      '<div class="hs-p"><i class="fa-regular fa-calendar"></i> ' + r.tu + ' - ' + r.den + '</div><div class="hs-p"><i class="fa-solid fa-coins"></i> Kinh phí dự kiến ' + tien(r.kinhPhi) + '</div>' +
      '<div class="hs-p"><i class="fa-solid fa-building"></i> ' + r.donVi + '</div></div>';
  }
  function veDsKh(tt) {
    var l = locKh(tt), kq = dsKh(tt).filter(function (r) { return khopKh(r, l); }).sort(theoMa), c = [];
    if (l.ma) c.push('Mã kế hoạch «' + l.ma + '»'); if (l.ten) c.push('Tên kế hoạch «' + l.ten + '»'); if (l.tt !== 'Tất cả') c.push('Tình trạng «' + l.tt + '»');
    return khung({ nav: nav({ tieuDe: 'Tập huấn, hội nghị', lui: 'Quay lại', phai: niLop(ni('fa-plus'), 'ni-them') + niLop(nutLoc(), 'ni-loc') }),
      body: '<div style="height:10px"></div>' + tim('Tìm theo mã, tên kế hoạch') + chipsCuon(['Tất cả'].concat(LOAI_HD), Math.max(0, ['Tất cả'].concat(LOAI_HD).indexOf(l.loai))) + dangLoc(c) +
        thanhTren(kq.length, 'kế hoạch', 1) + (kq.length ? kq.map(theKh).join('') : trongKq('Không tìm thấy kế hoạch phù hợp.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function locKhBang() {
    var l = locKh(MB.tt), d;
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: truong('Mã kế hoạch', l.ma, { ph: 'Ví dụ: KH-TH-2026-0001' }) + truong('Tên kế hoạch', l.ten, { ph: 'Nhập từ khóa tên kế hoạch...' }) +
        truong('Phân loại hoạt động', l.loai, { ds: ['Tất cả'].concat(LOAI_HD) }) + truong('Tình trạng thực hiện', l.tt, { ds: ['Tất cả'].concat(TT_KH) }),
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [['.btn', 'Tìm kiếm', function () { MB.tt.lkh16 = { ma: doc(d, 'Mã kế hoạch'), ten: doc(d, 'Tên kế hoạch'), loai: doc(d, 'Phân loại hoạt động'), tt: doc(d, 'Tình trạng thực hiện') }; MB.dong(); MB.di('II.16-02', 0); }],
        ['.btn', 'Xóa bộ lọc', function () { MB.tt.lkh16 = chep(LOC_KH); MB.dong(); MB.di('II.16-02', 0); MB.bao('Đã thiết lập lại bộ lọc.'); }]] });
  }

  /* ---------- II.16-03: Chi tiết kế hoạch ---------- */
  function veCtKh(tt) {
    var r = khCua(tt), ht = r.tt === 'Đã hoàn thành';
    return khung({ nav: nav({ tieuDe: 'Chi tiết kế hoạch', lui: 'Danh sách', phai: niLop(nutThem(), 'ni-menu') }),
      body: dauTT(r.tt, r.ma, r.ten, 'fa-chalkboard-user') + muc('Thông tin lập kế hoạch hoạt động', 'fa-circle-info') +
        nhom('', [kv('Phân loại hoạt động', r.loai), kv('Đơn vị chủ trì', r.donVi), kv('Đơn vị phối hợp', r.phoiHop || '-'), kv('Kinh phí dự kiến (VNĐ)', tien(r.kinhPhi)), kv('Hình thức tổ chức', r.hinhThuc)]
          .concat(r.hinhThuc === 'Trực tiếp' ? [kv('Địa điểm dự kiến', r.diaDiem || '-')] : []).concat([kv('Thời gian dự kiến tổ chức', r.tu + ' - ' + r.den)])) +
        '<div style="height:10px"></div>' + doanN('Nội dung kế hoạch chi tiết', r.noiDung) + tepXem(r.tepKh, 'Tài liệu đính kèm kế hoạch') +
        muc('Tiến độ thực hiện thực tế', 'fa-list-check') +
        nhom('', [kv('Tình trạng thực hiện', nhan(r.tt)), kv('Thời gian thực tế tổ chức', r.ttTu ? r.ttTu + ' - ' + (r.ttDen || '...') : '-')]) + '<div style="height:10px"></div>' + doanN('Nội dung tiến độ / Lý do điều chỉnh', r.tienDo) +
        (ht ? muc('Kết quả thực hiện hoạt động', 'fa-trophy') + nhom('', [kv('Số lượng đại biểu tham dự thực tế', r.soDb), kv('Đánh giá kết quả', r.danhGia)]) + '<div style="height:10px"></div>' +
          doan('Thành phần tham dự chính', r.thanhPhan) + doan('Báo cáo tổng kết kết quả', r.baoCao) + tepXem(r.tepKq, 'Tài liệu kết quả / Kỷ yếu / Nghị quyết') : ''),
      duoi: btn('Cập nhật tiến độ', 'f', 'fa-list-check') });
  }
  function menuKh() {
    var r = khCua(MB.tt);
    MB.hanhDong(r.ma, [['Sửa thông tin kế hoạch', 'fa-pen', function () { MB.tt.suaKh16 = 1; MB.xoaGt('II.16-04'); MB.di('II.16-04'); }],
      ['Kết xuất tiến độ', 'fa-file-excel', function () { xuatExcel('Tien_do_' + r.ma + '_22122026.xlsx', 1); }],
      ['Xóa kế hoạch', 'fa-trash', function () {
        MB.hoi('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa bản ghi ' + r.ma + ' không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
          MB.tt.kh16 = dsKh(MB.tt).filter(function (x) { return x.ma !== r.ma; }); MB.tt.khMa16 = null; MB.di('II.16-02', -1); MB.bao('Xóa bản ghi thành công.'); }]]);
      }, 'do']]);
  }

  /* ---------- II.16-04: Tạo kế hoạch mới, sửa thông tin kế hoạch (MH02 khối I; form ngắn một màn) ---------- */
  function veFormKh(tt) {
    var sua = !!tt.suaKh16, r = sua ? khCua(tt) : kh({ ma: 'KH-TH-2026-' + ('000' + (dsKh(tt), tt.soKh16)).slice(-4), ten: '', loai: '', donVi: '', hinhThuc: 'Trực tiếp', tu: '', den: '', tt: 'Chưa thực hiện' });
    var tt0 = r.hinhThuc === 'Trực tuyến';
    return khung({ nav: nav({ tieuDe: sua ? 'Sửa kế hoạch' : 'Tạo kế hoạch mới', lui: 'Quay lại' }),
      body: muc('Thông tin lập kế hoạch hoạt động', 'fa-circle-info') +
        truong('Mã kế hoạch', r.ma, { bb: 1, chiDoc: 1 }) + truong('Tên kế hoạch', r.ten, { bb: 1, cao: 1, ph: 'Nhập tên kế hoạch...' }) +
        truong('Phân loại hoạt động', r.loai, { bb: 1, ds: LOAI_HD, ph: 'Chọn phân loại' }) + truong('Đơn vị chủ trì', r.donVi, { bb: 1, ds: DV_KH, nguon: 'Cơ cấu tổ chức', ph: 'Chọn đơn vị' }) +
        truong('Đơn vị phối hợp', r.phoiHop, { ph: 'Ngăn cách bằng dấu phẩy...' }) + truong('Kinh phí dự kiến (VNĐ)', r.kinhPhi, { so: 1, ph: 'Ví dụ: 50000000' }) +
        '<div class="fl"><div class="fl-n">Hình thức tổ chức<span class="sao-bb">*</span></div>' + khoa(seg(['Trực tiếp', 'Trực tuyến'], tt0 ? 1 : 0), 'ht') + '</div>' +
        an(truong('Địa điểm dự kiến', r.diaDiem, { bb: 1, ph: 'Nhập địa điểm dự kiến...' }), tt0) +
        capNgay('Thời gian dự kiến tổ chức', 1, truong('Từ ngày', r.tu, { bb: 1, ngay: 1, ph: 'Từ ngày' }), truong('Đến ngày', r.den, { bb: 1, ngay: 1, ph: 'Đến ngày' })) +
        truong('Nội dung kế hoạch chi tiết', r.noiDung, { cao: 1, ph: 'Nhập tóm tắt nội dung kế hoạch...' }) +
        khoa(khoiTep(r.tepKh, 'Tài liệu đính kèm kế hoạch', { ghi: 'Định dạng .pdf, .docx, .xlsx, .jpg, .jpeg, .png; tối đa 20MB mỗi tệp; nhiều tệp.' }), 'kh'),
      duoi: btn('Hủy bỏ', 't') + btn('Cập nhật', 'f', 'fa-check') });
  }
  function sauFormKh(scr) {
    scr.querySelector('.seg[data-k="ht"]').addEventListener('mb-doi', function (e) {
      var fl = flCua(scr, 'Địa điểm dự kiến'); hien(fl, e.detail === 0);
      if (e.detail === 1) {
        var ip = fl.querySelector('.ip'), o = ip.querySelector('input, textarea'), sp = ip.querySelector(':scope > span');
        if (o) o.value = ''; else if (sp) { sp.className = 'ph'; sp.textContent = 'Nhập địa điểm dự kiến...'; }
        ip.classList.remove('err'); var er = fl.querySelector('.er'); if (er) er.remove();
      }
    });
    theoDoiTep(scr);
  }
  function luuKh() {
    var s = MB.scr(), sua = !!MB.tt.suaKh16; xoaLoi(s); var ok = MB.kiem();
    var kp = so(doc(s, 'Kinh phí dự kiến (VNĐ)')), tu = doc(s, 'Từ ngày'), den = doc(s, 'Đến ngày');
    if (kp && !laSoNguyen(kp)) { ok = false; loi(s, 'Kinh phí dự kiến (VNĐ)', 'Kinh phí dự kiến (VNĐ) chỉ nhận số nguyên không âm.'); }
    if (tu && den && ngay(tu) > ngay(den)) { ok = false; loi(s, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); }
    if (!ok) { cuonLoi(s); return; }
    var tructuyen = s.querySelector('.seg[data-k="ht"] .on').textContent.trim() === 'Trực tuyến';
    var r = sua ? khCua(MB.tt) : kh({ ma: doc(s, 'Mã kế hoạch'), tt: 'Chưa thực hiện' });
    r.ten = doc(s, 'Tên kế hoạch'); r.loai = doc(s, 'Phân loại hoạt động'); r.donVi = doc(s, 'Đơn vị chủ trì'); r.phoiHop = doc(s, 'Đơn vị phối hợp'); r.kinhPhi = kp;
    r.hinhThuc = tructuyen ? 'Trực tuyến' : 'Trực tiếp'; r.diaDiem = tructuyen ? '' : doc(s, 'Địa điểm dự kiến'); r.tu = tu; r.den = den; r.noiDung = doc(s, 'Nội dung kế hoạch chi tiết'); r.tepKh = tepCua(s, 'kh');
    MB.xoaGt();
    if (sua) { MB.tt.suaKh16 = 0; MB.lui(); MB.bao('Cập nhật thông tin và tiến độ kế hoạch thành công.'); return; }
    dsKh(MB.tt).push(r); MB.tt.soKh16++; MB.di('II.16-02', -1); MB.bao('Tạo mới kế hoạch tập huấn thành công.');
  }

  /* ---------- II.16-05: Cập nhật tiến độ, kết quả kế hoạch (MH02 khối II, III) ---------- */
  function veTdKh(tt) {
    var r = khCua(tt), ht = r.tt === 'Đã hoàn thành';
    return khung({ nav: nav({ tieuDe: 'Cập nhật tiến độ', lui: 'Quay lại' }),
      body: '<div class="card" style="margin-top:10px"><div class="hs-m">' + r.ma + '</div><div class="hs-l" style="font-weight:600">' + r.ten + '</div><div class="hs-p">' + r.loai + ' · Dự kiến ' + r.tu + ' - ' + r.den + '</div></div>' +
        muc('Tiến độ thực hiện thực tế', 'fa-list-check') +
        truong('Tình trạng thực hiện', r.tt, { bb: 1, ds: TT_KH }) +
        '<div class="ghi-xoa-kq" style="display:none">' + ghiNho('<i class="fa-solid fa-triangle-exclamation"></i> Khi cập nhật, thông tin kết quả thực hiện hoạt động và các tệp kết quả đã lưu bị xóa.') + '</div>' +
        capNgay('Thời gian thực tế tổ chức', 0, truong('Từ ngày', r.ttTu, { ngay: 1, ph: 'Từ ngày' }), truong('Đến ngày', r.ttDen, { ngay: 1, ph: 'Đến ngày' })) +
        truong('Nội dung tiến độ / Lý do điều chỉnh', r.tienDo, { bb: r.tt === 'Hoãn/Hủy', cao: 1, ph: 'Nhập các việc đã thực hiện hoặc lý do điều chỉnh kế hoạch' }) +
        '<div class="khoi-kq"' + (ht ? '' : ' style="display:none"') + '>' + muc('Kết quả thực hiện hoạt động', 'fa-trophy') +
          truong('Số lượng đại biểu tham dự thực tế', r.soDb, { bb: 1, so: 1, ph: 'Ví dụ: 80' }) + truong('Đánh giá kết quả', r.danhGia, { bb: 1, ds: DANH_GIA, ph: 'Chọn đánh giá' }) +
          truong('Thành phần tham dự chính', r.thanhPhan, { bb: 1, ph: 'Các cơ quan, tổ chức tham gia...' }) + truong('Báo cáo tổng kết kết quả', r.baoCao, { bb: 1, cao: 1, ph: 'Nhập báo cáo tổng kết kết quả' }) +
          khoa(khoiTep(r.tepKq, 'Tài liệu kết quả / Kỷ yếu / Nghị quyết', { bb: 1, ghi: 'Tài liệu phê duyệt kết quả, kỷ yếu, slide trình bày. Định dạng .pdf, .docx, .xlsx, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp.' }), 'kq') + '</div>',
      duoi: btn('Hủy bỏ', 't') + btn('Cập nhật', 'f', 'fa-check') });
  }
  function sauTdKh(scr) {
    var cu = khCua(MB.tt).tt;
    scr.addEventListener('mb-doi', function (e) {
      var fl = e.target.closest && e.target.closest('.fl'); if (!fl || tenFl(fl) !== 'Tình trạng thực hiện') return;
      var v = e.detail; hien(scr.querySelector('.khoi-kq'), v === 'Đã hoàn thành'); hien(scr.querySelector('.ghi-xoa-kq'), cu === 'Đã hoàn thành' && v !== 'Đã hoàn thành');
      sao(scr, 'Nội dung tiến độ / Lý do điều chỉnh', v === 'Hoãn/Hủy');
      if (v !== 'Đã hoàn thành') [].forEach.call(scr.querySelectorAll('.khoi-kq .er'), function (x) { x.remove(); });
    });
    theoDoiTep(scr);
  }
  function luuTdKh() {
    var s = MB.scr(); xoaLoi(s); var ok = MB.kiem();
    var t = doc(s, 'Tình trạng thực hiện'), tu = doc(s, 'Từ ngày'), den = doc(s, 'Đến ngày'), sdb = doc(s, 'Số lượng đại biểu tham dự thực tế');
    if (tu && den && ngay(tu) > ngay(den)) { ok = false; loi(s, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); }
    if (t === 'Đã hoàn thành' && sdb && (!/^\d+$/.test(sdb) || +sdb <= 0)) { ok = false; loi(s, 'Số lượng đại biểu tham dự thực tế', 'Giá trị Số lượng đại biểu tham dự thực tế bắt buộc phải lớn hơn 0.'); }
    if (!ok) { cuonLoi(s); return; }
    var r = khCua(MB.tt); r.tt = t; r.ttTu = tu; r.ttDen = den; r.tienDo = doc(s, 'Nội dung tiến độ / Lý do điều chỉnh');
    if (t === 'Đã hoàn thành') { r.soDb = sdb; r.danhGia = doc(s, 'Đánh giá kết quả'); r.thanhPhan = doc(s, 'Thành phần tham dự chính'); r.baoCao = doc(s, 'Báo cáo tổng kết kết quả'); r.tepKq = tepCua(s, 'kq'); }
    else { r.soDb = r.danhGia = r.thanhPhan = r.baoCao = ''; r.tepKq = []; }
    MB.xoaGt(); MB.lui(); MB.bao('Cập nhật thông tin và tiến độ kế hoạch thành công.');
  }

  /* ---------- II.16-06: Danh sách đề tài (MH03) ---------- */
  function theDt(r) {
    return '<div class="card vien v-' + mau(r.tt) + '" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span><span class="hs-p">' + r.cap + '</span></div>' +
      '<div class="hs-l" style="font-weight:600">' + r.ten + '</div><div class="hs-p"><i class="fa-solid fa-user-graduate"></i> ' + r.chuNhiem + ' · ' + r.donVi + '</div>' +
      '<div class="hs-p"><i class="fa-regular fa-calendar"></i> Thời gian dự kiến ' + r.bd + ' - ' + r.kt + '</div>' +
      '<div class="pg p-' + mau(r.tt) + '"><i style="width:' + r.tyLe + '%"></i></div><div class="hs-1"><span class="hs-p"><b>' + r.tyLe + '%</b> hoàn thành</span>' + nhan(r.tt) + '</div></div>';
  }
  function veDsDt(tt) {
    var l = locDt(tt), kq = dsDt(tt).filter(function (r) { return khopDt(r, l); }).sort(theoMa), c = [];
    if (l.ma) c.push('Mã số đề tài «' + l.ma + '»'); if (l.ten) c.push('Tên đề tài «' + l.ten + '»'); if (l.chuNhiem) c.push('Chủ nhiệm «' + l.chuNhiem + '»');
    return khung({ nav: nav({ tieuDe: 'Nghiên cứu khoa học', lui: 'Quay lại', phai: niLop(ni('fa-plus'), 'ni-them') + niLop(nutLoc(), 'ni-loc') }),
      body: '<div style="height:10px"></div>' + tim('Tìm theo mã, tên đề tài, chủ nhiệm') + chipsCuon(['Tất cả'].concat(TT_DT), Math.max(0, ['Tất cả'].concat(TT_DT).indexOf(l.tt))) + dangLoc(c) +
        thanhTren(kq.length, 'đề tài', 1) + (kq.length ? kq.map(theDt).join('') : trongKq('Không tìm thấy đề tài nghiên cứu khoa học.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function locDtBang() {
    var l = locDt(MB.tt), d;
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: truong('Mã số đề tài', l.ma, { ph: 'Ví dụ: ĐT-2026-0001' }) + truong('Tên đề tài NCKH', l.ten, { ph: 'Nhập từ khóa tên đề tài...' }) +
        truong('Chủ nhiệm đề tài', l.chuNhiem, { ph: 'Tên chủ nhiệm...' }) + truong('Trạng thái thực hiện', l.tt, { ds: ['Tất cả'].concat(TT_DT) }),
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [['.btn', 'Tìm kiếm', function () { MB.tt.ldt16 = { ma: doc(d, 'Mã số đề tài'), ten: doc(d, 'Tên đề tài NCKH'), chuNhiem: doc(d, 'Chủ nhiệm đề tài'), tt: doc(d, 'Trạng thái thực hiện') }; MB.dong(); MB.di('II.16-06', 0); }],
        ['.btn', 'Xóa bộ lọc', function () { MB.tt.ldt16 = chep(LOC_DT); MB.dong(); MB.di('II.16-06', 0); MB.bao('Đã thiết lập lại bộ lọc đề tài.'); }]] });
  }

  /* ---------- II.16-07: Chi tiết đề tài ---------- */
  function veCtDt(tt) {
    var r = dtCua(tt), nt = r.nt || {}, xong = r.tt === XONG, cho = r.tt === CHO;
    var tl = '<div class="card" style="padding:4px 0"><div class="tl">' + r.mocs.map(function (m, i) {
      return '<div class="tl-i"><span class="tl-d" style="background:' + MAU_TL[mau(m.ttm)] + '"></span><div style="flex:1;min-width:0"><div class="hs-1"><b style="font-size:15px">Mốc ' + (i + 1) + '</b>' + nhan(m.ttm) + '</div>' +
        '<div style="font-size:15px;line-height:20px">' + m.nd + '</div><div class="hs-p">Kế hoạch: ' + m.tu + ' - ' + m.den + '</div>' +
        (m.btt ? '<div class="hs-p">Thực tế: ' + m.btt + ' - ' + (m.ktt || '...') + '</div>' : '') + (m.gc ? '<div class="hs-p" style="font-style:italic">' + m.gc + '</div>' : '') + '</div></div>';
    }).join('') + '</div></div>';
    var nut = cho ? btn('Cập nhật tiến độ', 't', 'fa-list-check') + btn('Nhập kết quả nghiệm thu', 'f', 'fa-award')
      : xong ? btn('Xóa kết quả nghiệm thu', 'r', 'fa-trash') + btn('Cập nhật kết quả', 'f', 'fa-award') : btn('Cập nhật tiến độ', 'f', 'fa-list-check');
    return khung({ nav: nav({ tieuDe: 'Chi tiết đề tài', lui: 'Danh sách', phai: niLop(nutThem(), 'ni-menu') }),
      body: dauTT(r.tt, r.ma, r.ten, 'fa-flask') +
        '<div class="card" style="margin-top:10px"><div class="hs-1"><span class="hs-p">Tỷ lệ hoàn thành tổng thể đề tài</span><b>' + r.tyLe + '%</b></div><div class="pg p-' + mau(r.tt) + '"><i style="width:' + r.tyLe + '%"></i></div></div>' +
        muc('Thông tin đề tài nghiên cứu', 'fa-circle-info') +
        nhom('', [kv('Cấp quản lý đề tài', r.cap), kv('Chủ nhiệm đề tài', r.chuNhiem), kv('Đơn vị / Phòng ban chủ trì', r.donVi), kv('Thành viên ban nghiên cứu', r.thanhVien || '-'),
          kv('Thời gian nghiên cứu dự kiến', r.bd + ' - ' + r.kt), kv('Tổng thời gian thực hiện (Số tháng)', r.soThang), kv('Thời điểm bắt đầu & kết thúc cụ thể', r.tu + ' - ' + r.den)]) +
        '<div style="height:10px"></div>' + doanN('Mục tiêu nghiên cứu', r.mucTieu) + doanN('Phạm vi & Đối tượng nghiên cứu', r.phamVi) + doanN('Nội dung nghiên cứu chi tiết', r.noiDungNc) +
        doanN('Phương pháp nghiên cứu', r.phuongPhap) + doanN('Kết quả nghiên cứu dự kiến', r.ketQuaDk) +
        muc('Tiến độ và mốc thực hiện', 'fa-timeline') + tl + tepXem(r.tepTd, 'Báo cáo tiến độ định kỳ') +
        muc('Kinh phí', 'fa-coins') + nhom('', [kv('Tổng kinh phí dự kiến (VNĐ)', tien(r.tongKp)), kv('Nguồn kinh phí', r.nguonKp || '-')]) + '<div style="height:10px"></div>' + doanN('Chi tiết các khoản chi sơ bộ', r.chiTietKp) +
        tepXem(r.tepKh, 'Tài liệu đính kèm kế hoạch (Thuyết minh đề tài, quyết định giao đề tài)') +
        (xong ? muc('Kết quả nghiệm thu đề tài nghiên cứu', 'fa-award') + nhom('', [kv('Ngày nghiệm thu chính thức', nt.ngay), kv('Kết quả xếp loại/Đánh giá', nt.xepLoai), kv('Kinh phí quyết toán thực tế (VNĐ)', tien(nt.kpQt)),
          kv('Số quyết định công nhận', nt.soQd || '-'), kv('Ngày ký quyết định', nt.ngayKy || '-'), kv('Cơ quan ban hành', nt.coQuan || '-')]) + '<div style="height:10px"></div>' + doanN('Thành viên Hội đồng nghiệm thu', nt.hoiDong) +
          tepXem(nt.tepBc, 'Báo cáo tổng hợp toàn văn đề tài') + tepXem(nt.tepKy, 'Kỷ yếu / Biên bản họp nghiệm thu') : ''),
      duoi: nut });
  }
  function menuDt() {
    var r = dtCua(MB.tt);
    MB.hanhDong(r.ma, [['Sửa thông tin đề tài', 'fa-pen', function () { moWizard(r); }], ['Kết xuất tiến độ nghiên cứu', 'fa-file-excel', function () { xuatExcel('Tien_do_' + r.ma + '_22122026.xlsx', 1); }],
      ['Xóa đề tài', 'fa-trash', function () {
        MB.hoi('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa bản ghi ' + r.ma + ' không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
          MB.tt.dt16 = dsDt(MB.tt).filter(function (x) { return x.ma !== r.ma; }); MB.tt.dtMa16 = null; MB.di('II.16-06', -1); MB.bao('Xóa bản ghi thành công.'); }]]);
      }, 'do']]);
  }

  /* ---------- II.16-08 đến 12: Đăng ký, sửa thông tin đề tài 5 phần tuần tự (MH04 khối I) ---------- */
  var KHOA_DT = { 'Mã số đề tài': 'ma', 'Tên đề tài NCKH': 'ten', 'Cấp quản lý đề tài': 'cap', 'Chủ nhiệm đề tài': 'chuNhiem', 'Đơn vị / Phòng ban chủ trì': 'donVi', 'Thành viên ban nghiên cứu': 'thanhVien',
    'Bắt đầu': 'bd', 'Kết thúc': 'kt', 'Tổng thời gian thực hiện (Số tháng)': 'soThang', 'Từ ngày': 'tu', 'Đến ngày': 'den', 'Mục tiêu nghiên cứu': 'mucTieu', 'Phạm vi & Đối tượng nghiên cứu': 'phamVi',
    'Nội dung nghiên cứu chi tiết': 'noiDungNc', 'Phương pháp nghiên cứu': 'phuongPhap', 'Kết quả nghiên cứu dự kiến': 'ketQuaDk', 'Tổng kinh phí dự kiến (VNĐ)': 'tongKp', 'Nguồn kinh phí': 'nguonKp', 'Chi tiết các khoản chi sơ bộ': 'chiTietKp' };
  function dtMoi(tt) { return dt({ che: 'them', ma: 'ĐT-2026-' + ('000' + (dsDt(tt), tt.soDt16)).slice(-4), ten: '', cap: 'Cấp Bộ', chuNhiem: '', donVi: '', bd: '', kt: '', soThang: '', tu: '', den: '', mocs: [moc('Nghiên cứu cơ sở lý luận', '', ''), moc('Thu thập số liệu thực tiễn', '', '')], tyLe: 0, tt: 'Đang thực hiện' }); }
  function fD(tt) { if (!tt.fd16) tt.fd16 = dtMoi(tt); return tt.fd16; }
  function moWizard(r) { MB.tt.fd16 = r ? Object.assign(chep(r), { che: 'sua' }) : null; WIZ.forEach(function (k) { MB.xoaGt(k); }); MB.di('II.16-08'); }
  /* Ghi các ô của phần đang mở vào MB.tt.fd16 */
  function luuBuocDt() {
    var s = MB.scr(), F = MB.tt.fd16; if (!F || !s) return;
    [].forEach.call(s.querySelectorAll('.body .fl'), function (fl) { if (fl.closest('.moc')) return; var k = KHOA_DT[tenFl(fl)]; if (k && fl.querySelector('.ip') && !(k === 'ma' && F.che === 'sua')) F[k] = docFl(fl); });
    if (s.querySelector('.body .ds-moc')) F.mocs = [].map.call(s.querySelectorAll('.body .moc'), function (c) { var cu = F.mocs[+c.dataset.i] || moc('', '', ''); return Object.assign({}, cu, { nd: doc(c, 'Nội dung công việc dự kiến'), tu: doc(c, 'Từ ngày'), den: doc(c, 'Đến ngày') }); });
    if (s.querySelector('.body .khoi-tep[data-k="kh"]')) F.tepKh = tepCua(s, 'kh');
  }
  function navDt(F) { return navForm(F.che === 'sua' ? 'Sửa đề tài' : 'Đăng ký đề tài'); }
  function dauDt(i) { return '<div style="height:6px"></div>' + buocN(['Thông tin', 'Nội dung', 'Mốc', 'Kinh phí', 'Xem lại'], i); }
  function huyDt() { var sua = MB.tt.fd16 && MB.tt.fd16.che === 'sua'; MB.tt.fd16 = null; WIZ.forEach(function (k) { MB.xoaGt(k); }); MB.di(sua ? 'II.16-07' : 'II.16-06', -1); }
  function lui() { luuBuocDt(); MB.lui(); }
  function toi(k) { luuBuocDt(); MB.xoaGt(k); MB.di(k); }
  var DUOI_DT = btn('Quay lại', 't', 'fa-arrow-left') + btn('Tiếp tục', 'f', 'fa-arrow-right');
  function bamBuoc(tiep, dich) {
    return [['.nv-l, .nv-b', null, huyDt, 'Nút «Hủy bỏ» góc trái thanh tiêu đề', 'đóng các phần, không lưu'], ['.btn', '?Quay lại', lui, '«Quay lại»', 'phần trước, giữ dữ liệu đã nhập'],
      ['.btn', 'Tiếp tục', tiep, '«Tiếp tục»', dich]];
  }

  function veB1(tt) {
    var F = fD(tt), sua = F.che === 'sua';
    return khung({ nav: navDt(F), body: dauDt(0) + muc('Thông tin đề tài nghiên cứu', 'fa-circle-info') +
        truong('Mã số đề tài', F.ma, { bb: 1, chiDoc: sua, ph: 'Nhập mã số đề tài' }) +
        truong('Tên đề tài NCKH', F.ten, { bb: 1, cao: 1, ph: 'Nhập tên đề tài nghiên cứu khoa học...' }) +
        truong('Cấp quản lý đề tài', F.cap, { bb: 1, ds: CAP }) + truong('Chủ nhiệm đề tài', F.chuNhiem, { bb: 1, ph: 'Nhập tên cán bộ phụ trách...' }) +
        truong('Đơn vị / Phòng ban chủ trì', F.donVi, { bb: 1, ds: DV_DT, nguon: 'Cơ cấu tổ chức', ph: 'Chọn đơn vị' }) +
        truong('Thành viên ban nghiên cứu', F.thanhVien, { ph: 'Họ tên các thành viên phối hợp...' }) +
        capNgay('Thời gian nghiên cứu dự kiến', 1, truong('Bắt đầu', F.bd, { bb: 1, ds: THANG, ph: 'Tháng/Năm bắt đầu', icon: 'fa-calendar-days' }), truong('Kết thúc', F.kt, { bb: 1, ds: THANG, ph: 'Tháng/Năm kết thúc', icon: 'fa-calendar-days' })) +
        truong('Tổng thời gian thực hiện (Số tháng)', F.soThang, { bb: 1, so: 1, ph: 'Ví dụ: 12' }) +
        capNgay('Thời điểm bắt đầu & kết thúc cụ thể', 1, truong('Từ ngày', F.tu, { bb: 1, ngay: 1, ph: 'Từ ngày' }), truong('Đến ngày', F.den, { bb: 1, ngay: 1, ph: 'Đến ngày' })),
      duoi: btn('Tiếp tục', 'f', 'fa-arrow-right') });
  }
  function tiepB1() {
    var s = MB.scr(), F = MB.tt.fd16 || fD(MB.tt); xoaLoi(s); var ok = MB.kiem();
    var ma = doc(s, 'Mã số đề tài'), st = doc(s, 'Tổng thời gian thực hiện (Số tháng)'), bd = doc(s, 'Bắt đầu'), kt = doc(s, 'Kết thúc'), tu = doc(s, 'Từ ngày'), den = doc(s, 'Đến ngày');
    if (F.che !== 'sua' && ma && dsDt(MB.tt).some(function (x) { return x.ma === ma; })) { ok = false; loi(s, 'Mã số đề tài', "Dữ liệu Mã số đề tài '" + ma + "' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại."); }
    if (st && (!/^\d+$/.test(st) || +st <= 0)) { ok = false; loi(s, 'Tổng thời gian thực hiện (Số tháng)', 'Giá trị Tổng thời gian thực hiện (Số tháng) bắt buộc phải lớn hơn 0.'); }
    if (bd && kt && thang(bd) > thang(kt)) { ok = false; loi(s, 'Bắt đầu', 'Từ ngày không được lớn hơn Đến ngày'); }
    if (tu && den && ngay(tu) > ngay(den)) { ok = false; loi(s, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); }
    if (!ok) { cuonLoi(s); return; }
    toi('II.16-09');
  }
  function veB2(tt) {
    var F = fD(tt);
    return khung({ nav: navDt(F), body: dauDt(1) + muc('Nội dung nghiên cứu', 'fa-book-open') +
        truong('Mục tiêu nghiên cứu', F.mucTieu, { cao: 1, ph: 'Mô tả mục tiêu nghiên cứu đề tài...' }) + truong('Phạm vi & Đối tượng nghiên cứu', F.phamVi, { cao: 1, ph: 'Nhập phạm vi, đối tượng nghiên cứu' }) +
        truong('Nội dung nghiên cứu chi tiết', F.noiDungNc, { cao: 1, ph: 'Nhập nội dung nghiên cứu chi tiết' }) + truong('Phương pháp nghiên cứu', F.phuongPhap, { cao: 1, ph: 'Nhập phương pháp nghiên cứu' }) +
        truong('Kết quả nghiên cứu dự kiến', F.ketQuaDk, { cao: 1, ph: 'Sản phẩm nghiên cứu khoa học dự kiến...' }),
      duoi: DUOI_DT });
  }
  function veB3(tt) {
    var F = fD(tt);
    return khung({ nav: navDt(F), body: dauDt(2) + muc('Kế hoạch triển khai theo mốc', 'fa-timeline') + '<div class="ds-moc"></div>' +
        F.mocs.map(function (m, i) {
          return '<div class="card moc" data-i="' + i + '"><div class="hs-1" style="margin-bottom:8px"><b>Mốc ' + (i + 1) + '</b><i class="fa-solid fa-trash xoa-moc" style="color:var(--red);padding:6px" aria-label="Xóa mốc ' + (i + 1) + '"></i></div>' +
            truong('Nội dung công việc dự kiến', m.nd, { bb: 1, ph: 'Nhập nội dung công việc' }) +
            '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Từ ngày', m.tu, { bb: 1, ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Đến ngày', m.den, { bb: 1, ngay: 1 }) + '</div></div></div>';
        }).join('') + (F.mocs.length ? '' : trongKq('Chưa có mốc tiến độ.', 'fa-timeline')) +
        '<span class="btn-de"><i class="fa-solid fa-plus"></i> Thêm mốc</span>' + ghiNho('Đề tài phải có ít nhất 01 mốc.'),
      duoi: DUOI_DT });
  }
  function tiepB3() {
    var s = MB.scr(); xoaLoi(s); var ok = MB.kiem();
    if (!s.querySelector('.moc')) { MB.bao('Đề tài nghiên cứu phải có ít nhất 1 mốc tiến độ thực hiện!'); return; }
    [].forEach.call(s.querySelectorAll('.moc'), function (c) { var tu = doc(c, 'Từ ngày'), den = doc(c, 'Đến ngày'); if (tu && den && ngay(tu) > ngay(den)) { ok = false; loi(c, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); } });
    if (!ok) { cuonLoi(s); return; }
    toi('II.16-11');
  }
  function veB4(tt) {
    var F = fD(tt);
    return khung({ nav: navDt(F), body: dauDt(3) + muc('Kinh phí và tài liệu', 'fa-coins') +
        truong('Tổng kinh phí dự kiến (VNĐ)', F.tongKp, { so: 1, ph: 'Ví dụ: 100000000' }) + truong('Nguồn kinh phí', F.nguonKp, { ds: NGUON_KP }) +
        truong('Chi tiết các khoản chi sơ bộ', F.chiTietKp, { cao: 1, ph: 'Nhập chi tiết các khoản chi' }) +
        khoa(khoiTep(F.tepKh, 'Tài liệu đính kèm kế hoạch (Thuyết minh đề tài, quyết định giao đề tài)', { ghi: 'Thuyết minh đề tài đã ký duyệt, quyết định giao đề tài. Định dạng .pdf, .docx, .xlsx, .jpg, .jpeg, .png; tối đa 20MB mỗi tệp.' }), 'kh'),
      duoi: DUOI_DT });
  }
  function tiepB4() {
    var s = MB.scr(); xoaLoi(s);
    var kp = so(doc(s, 'Tổng kinh phí dự kiến (VNĐ)'));
    if (kp && !laSoNguyen(kp)) { loi(s, 'Tổng kinh phí dự kiến (VNĐ)', 'Tổng kinh phí dự kiến (VNĐ) chỉ nhận số nguyên không âm.'); cuonLoi(s); return; }
    toi('II.16-12');
  }
  /* Phần 5: Xem lại trước khi cập nhật */
  function veXlDt(tt) {
    var F = fD(tt);
    function g(x) { return x || '-'; }
    function kh2(x, y) { return x || y ? (x || '...') + ' - ' + (y || '...') : '-'; }
    return khung({ nav: navDt(F), body: dauDt(4) +
        nhomXem('Thông tin đề tài nghiên cứu', [kv('Mã số đề tài', g(F.ma)), kv('Tên đề tài NCKH', g(F.ten)), kv('Cấp quản lý đề tài', g(F.cap)), kv('Chủ nhiệm đề tài', g(F.chuNhiem)),
          kv('Đơn vị / Phòng ban chủ trì', g(F.donVi)), kv('Thành viên ban nghiên cứu', g(F.thanhVien)), kv('Thời gian nghiên cứu dự kiến', kh2(F.bd, F.kt)),
          kv('Tổng thời gian thực hiện (Số tháng)', g(F.soThang)), kv('Thời điểm bắt đầu & kết thúc cụ thể', kh2(F.tu, F.den))], 'II.16-08') +
        nhomXem('Nội dung nghiên cứu', [kv('Mục tiêu nghiên cứu', g(F.mucTieu)), kv('Phạm vi & Đối tượng nghiên cứu', g(F.phamVi)), kv('Nội dung nghiên cứu chi tiết', g(F.noiDungNc)),
          kv('Phương pháp nghiên cứu', g(F.phuongPhap)), kv('Kết quả nghiên cứu dự kiến', g(F.ketQuaDk))], 'II.16-09') +
        nhomXem('Kế hoạch triển khai theo mốc', F.mocs.length ? F.mocs.map(function (m, i) { return kv('Mốc ' + (i + 1), g(m.nd) + '<br><span class="hs-p">' + kh2(m.tu, m.den) + '</span>'); }) : [kv('Danh sách mốc', 'Chưa có mốc tiến độ.')], 'II.16-10') +
        nhomXem('Kinh phí và tài liệu', [kv('Tổng kinh phí dự kiến (VNĐ)', tien(so(F.tongKp))), kv('Nguồn kinh phí', g(F.nguonKp)), kv('Chi tiết các khoản chi sơ bộ', g(F.chiTietKp))], 'II.16-11') +
        tepXem(F.tepKh, 'Tài liệu đính kèm kế hoạch (Thuyết minh đề tài, quyết định giao đề tài)') +
        '',
      duoi: btn('Quay lại', 't', 'fa-arrow-left') + btn('Cập nhật', 'f', 'fa-check') });
  }
  function luuDt() {
    var F = MB.tt.fd16; if (!F) return;
    F.tongKp = so(F.tongKp);
    if (!F.mocs.length) { MB.bao('Đề tài nghiên cứu phải có ít nhất 1 mốc tiến độ thực hiện!'); return; }
    var che = F.che; delete F.che; MB.tt.fd16 = null; WIZ.forEach(function (k) { MB.xoaGt(k); });
    if (che === 'sua') { var l = dsDt(MB.tt); for (var i = 0; i < l.length; i++) if (l[i].ma === F.ma) l[i] = F; MB.tt.dtMa16 = F.ma; MB.di('II.16-07', -1); MB.bao('Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công.'); return; }
    F.tt = 'Đang thực hiện'; F.tyLe = 0; dsDt(MB.tt).push(F); MB.tt.soDt16++; MB.di('II.16-06', -1); MB.bao('Đăng ký đề tài khoa học mới thành công.');
  }

  /* ---------- II.16-13: Cập nhật tiến độ đề tài (MH04 khối II) ---------- */
  function veTdDt(tt) {
    var r = dtCua(tt), khoaTt = r.tt === XONG;
    return khung({ nav: nav({ tieuDe: 'Cập nhật tiến độ', lui: 'Quay lại' }),
      body: '<div class="card" style="margin-top:10px"><div class="hs-m">' + r.ma + '</div><div class="hs-l" style="font-weight:600">' + r.ten + '</div></div>' +
        muc('Tiến độ và mốc thực hiện thực tế', 'fa-timeline') +
        r.mocs.map(function (m, i) {
          var bb = (r.tt === 'Chậm tiến độ' || r.tt === 'Tạm dừng') && m.ttm === 'Đang triển khai';
          return '<div class="card moc" data-i="' + i + '"><div style="font-weight:700">Mốc ' + (i + 1) + ': ' + m.nd + '</div><div class="hs-p" style="margin-bottom:8px">Kế hoạch: ' + m.tu + ' - ' + m.den + '</div>' +
            '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Bắt đầu thực tế', m.btt, { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Kết thúc thực tế', m.ktt, { ngay: 1 }) + '</div></div>' +
            truong('Tình trạng mốc', m.ttm, { bb: 1, ds: TT_MOC }) + truong('Ghi chú công việc đã làm', m.gc, { bb: bb, cao: 1, ph: 'Nhập các việc đã làm, lý do chậm hoặc tạm dừng' }) + '</div>';
        }).join('') +
        '<div class="fl"><div class="fl-n">Tỷ lệ hoàn thành tổng thể đề tài (%)<span class="sao-bb">*</span></div><div style="display:flex;align-items:center;gap:12px">' +
          '<input type="range" class="ty-le" min="0" max="100" step="5" value="' + r.tyLe + '" aria-label="Tỷ lệ hoàn thành tổng thể đề tài"' + (khoaTt ? ' disabled' : '') + ' style="flex:1;accent-color:var(--tint)"><b class="ty-le-so" style="min-width:44px;text-align:right">' + r.tyLe + '%</b></div></div>' +
        truong('Tình trạng thực hiện tổng thể', r.tt, khoaTt ? { bb: 1, chiDoc: 1 } : { bb: 1, ds: TT_TONG }) +
        khoa(khoiTep(r.tepTd, 'Báo cáo tiến độ định kỳ', { ghi: 'Định dạng .pdf, .docx, .xlsx, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp.' }), 'td'),
      duoi: btn('Hủy bỏ', 't') + btn('Cập nhật', 'f', 'fa-check') });
  }
  function capNhatGhiChu(scr) {
    var t = doc(scr, 'Tình trạng thực hiện tổng thể'), cham = t === 'Chậm tiến độ' || t === 'Tạm dừng';
    [].forEach.call(scr.querySelectorAll('.moc'), function (c) { sao(c, 'Ghi chú công việc đã làm', cham && doc(c, 'Tình trạng mốc') === 'Đang triển khai'); });
  }
  function sauTdDt(scr) {
    var rg = scr.querySelector('.ty-le'), sv = scr.querySelector('.ty-le-so');
    rg.addEventListener('input', function () {
      sv.textContent = rg.value + '%';
      var fl = flCua(scr, 'Tình trạng thực hiện tổng thể'), v = docFl(fl);
      if (+rg.value === 100 && ['Đang thực hiện', 'Chậm tiến độ', 'Tạm dừng'].indexOf(v) >= 0) { datGt(fl.querySelector('.ip'), CHO); MB.bao('Tình trạng thực hiện tổng thể chuyển sang Đã hoàn thành tiến độ - Chờ nghiệm thu.'); capNhatGhiChu(scr); }
    });
    scr.addEventListener('mb-doi', function (e) {
      var fl = e.target.closest && e.target.closest('.fl'); if (!fl) return;
      if (tenFl(fl) === 'Tình trạng thực hiện tổng thể' && e.detail === CHO) { rg.value = 100; sv.textContent = '100%'; }
      capNhatGhiChu(scr);
    });
    theoDoiTep(scr);
  }
  function luuTdDt() {
    var s = MB.scr(), r = dtCua(MB.tt); xoaLoi(s); var ok = MB.kiem();
    [].forEach.call(s.querySelectorAll('.moc'), function (c) { var a = doc(c, 'Bắt đầu thực tế'), b = doc(c, 'Kết thúc thực tế'); if (a && b && ngay(a) > ngay(b)) { ok = false; loi(c, 'Bắt đầu thực tế', 'Từ ngày không được lớn hơn Đến ngày'); } });
    if (!ok) { cuonLoi(s); return; }
    [].forEach.call(s.querySelectorAll('.moc'), function (c) { var m = r.mocs[+c.dataset.i]; m.btt = doc(c, 'Bắt đầu thực tế'); m.ktt = doc(c, 'Kết thúc thực tế'); m.ttm = doc(c, 'Tình trạng mốc'); m.gc = doc(c, 'Ghi chú công việc đã làm'); });
    r.tyLe = +s.querySelector('.ty-le').value; if (r.tt !== XONG) r.tt = doc(s, 'Tình trạng thực hiện tổng thể'); r.tepTd = tepCua(s, 'td');
    MB.xoaGt(); MB.lui(); MB.bao('Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công.');
  }

  /* ---------- II.16-14: Nhập kết quả nghiệm thu (MH04 khối III) ---------- */
  var DAT = ['Xuất sắc', 'Khá', 'Trung bình'];
  function veNt(tt) {
    var r = dtCua(tt, 'ĐT-2026-0006'), nt = r.nt || {}, xl = nt.xepLoai || '', coXl = !!xl, dat = DAT.indexOf(xl) >= 0;
    return khung({ nav: nav({ tieuDe: 'Kết quả nghiệm thu', lui: 'Quay lại' }),
      body: '<div class="card" style="margin-top:10px"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + nhan(r.tt) + '</div><div class="hs-l" style="font-weight:600">' + r.ten + '</div></div>' +
        muc('Kết quả nghiệm thu đề tài nghiên cứu', 'fa-award') +
        truong('Kết quả xếp loại/Đánh giá', xl, { bb: r.tt === XONG, ds: XEP_LOAI, ph: 'Chọn xếp loại' }) +
        truong('Ngày nghiệm thu chính thức', nt.ngay, { bb: coXl, ngay: 1 }) + truong('Kinh phí quyết toán thực tế (VNĐ)', nt.kpQt, { so: 1, ph: 'Ví dụ: 95000000' }) +
        truong('Thành viên Hội đồng nghiệm thu', nt.hoiDong, { bb: coXl, cao: 1, ph: 'Họ tên, chức danh các thành viên Hội đồng' }) +
        truong('Số quyết định công nhận', nt.soQd, { bb: dat, ph: 'Ví dụ: QĐ-124/BTP' }) + truong('Ngày ký quyết định', nt.ngayKy, { bb: dat, ngay: 1 }) +
        truong('Cơ quan ban hành', nt.coQuan || 'Bộ Tư pháp', { ph: 'Cơ quan ban hành quyết định công nhận' }) +
        khoa(khoiTep(nt.tepBc || [], 'Báo cáo tổng hợp toàn văn đề tài', { bb: dat, ghi: 'Định dạng .pdf, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp. Bắt buộc khi xếp loại Xuất sắc, Khá hoặc Trung bình.' }), 'bc') +
        khoa(khoiTep(nt.tepKy || [], 'Kỷ yếu / Biên bản họp nghiệm thu', { bb: xl === 'Không đạt', ghi: 'Định dạng .pdf, .docx, .xlsx, .jpg, .jpeg, .png; tối đa 25MB mỗi tệp. Bắt buộc khi xếp loại Không đạt.' }), 'ky') +
        ghiNho('Khi cập nhật có Kết quả xếp loại/Đánh giá, đề tài chuyển sang tình trạng Đã nghiệm thu/Kết thúc.'),
      duoi: btn('Hủy bỏ', 't') + btn('Cập nhật', 'f', 'fa-check') });
  }
  function bbNt(scr) {
    var xl = doc(scr, 'Kết quả xếp loại/Đánh giá'), coXl = !!xl, dat = DAT.indexOf(xl) >= 0;
    sao(scr, 'Ngày nghiệm thu chính thức', coXl); sao(scr, 'Thành viên Hội đồng nghiệm thu', coXl); sao(scr, 'Số quyết định công nhận', dat); sao(scr, 'Ngày ký quyết định', dat);
    tepBb(scr, 'bc', dat); tepBb(scr, 'ky', xl === 'Không đạt');
  }
  function luuNt() {
    var s = MB.scr(), r = dtCua(MB.tt, 'ĐT-2026-0006'); xoaLoi(s); var ok = MB.kiem();
    var xl = doc(s, 'Kết quả xếp loại/Đánh giá'), kp = so(doc(s, 'Kinh phí quyết toán thực tế (VNĐ)'));
    var khac = ['Ngày nghiệm thu chính thức', 'Kinh phí quyết toán thực tế (VNĐ)', 'Thành viên Hội đồng nghiệm thu', 'Số quyết định công nhận', 'Ngày ký quyết định'].some(function (n) { return doc(s, n); }) || tepCua(s, 'bc').length || tepCua(s, 'ky').length;
    if (!xl && khac) { ok = false; loi(s, 'Kết quả xếp loại/Đánh giá', 'Đây là trường bắt buộc'); }
    ['Ngày nghiệm thu chính thức', 'Ngày ký quyết định'].forEach(function (n) { var v = doc(s, n); if (v && ngay(v) > ngay(NAY)) { ok = false; loi(s, n, 'Ngày nhập vào không được lớn hơn ngày hiện tại'); } });
    if (kp && !laSoNguyen(kp)) { ok = false; loi(s, 'Kinh phí quyết toán thực tế (VNĐ)', 'Kinh phí quyết toán thực tế (VNĐ) chỉ nhận số nguyên không âm.'); }
    if (!ok) { cuonLoi(s); return; }
    r.nt = { ngay: doc(s, 'Ngày nghiệm thu chính thức'), xepLoai: xl, kpQt: kp, hoiDong: doc(s, 'Thành viên Hội đồng nghiệm thu'), soQd: doc(s, 'Số quyết định công nhận'), ngayKy: doc(s, 'Ngày ký quyết định'),
      coQuan: doc(s, 'Cơ quan ban hành'), tepBc: tepCua(s, 'bc'), tepKy: tepCua(s, 'ky') };
    if (xl && r.tt === CHO) { r.tt = XONG; r.tyLe = 100; }
    MB.xoaGt(); MB.lui(); MB.bao('Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công.');
  }

  /* ---------- II.16-15: Xóa kết quả nghiệm thu (MH05) ---------- */
  function veXoaNt(tt) {
    var r = dtCua(tt, 'ĐT-2026-0002');
    return khung({ nav: nav({ tieuDe: 'Xóa kết quả nghiệm thu', lui: 'Quay lại' }),
      body: '<div class="card" style="margin-top:10px;border-left:4px solid var(--red)"><div style="color:var(--red);font-weight:700;font-size:16px"><i class="fa-solid fa-triangle-exclamation"></i> Xác nhận xóa kết quả nghiệm thu</div>' +
        '<div class="hs-p" style="margin-top:6px">Hành động này sẽ thực hiện Xóa logic (Soft Delete) kết quả nghiệm thu đề tài khoa học và trả trạng thái đề tài về "Đã hoàn thành tiến độ - Chờ nghiệm thu". Hành động này yêu cầu quyền quản trị cấp cao.</div></div>' +
        nhom('', [kv('Mã số đề tài', r.ma), kv('Kết quả xếp loại/Đánh giá', (r.nt && r.nt.xepLoai) || '-')]) + '<div style="height:12px"></div>' +
        truong('Lý do xóa kết quả', '', { bb: 1, cao: 1, ph: 'Vui lòng nhập lý do xóa kết quả (tối thiểu 10 ký tự)...' }) +
        truong('Mật khẩu xác nhận quản trị', '', { bb: 1, mk: 1, ph: 'Nhập mật khẩu tài khoản...' }) +
        '<div class="hs-1"><span class="lk"><i class="fa-solid ' + (AND() ? 'fa-fingerprint' : 'fa-faceid') + '"></i> ' + (AND() ? 'Xác thực bằng vân tay' : 'Xác thực bằng Face ID') + '</span></div>',
      duoi: btn('Hủy bỏ', 't') + btn('Xác nhận xóa', 'r', 'fa-trash') });
  }
  function xacThucSt() {
    MB.sinhTrac(function () {
      var s = MB.scr(), fl = flCua(s, 'Mật khẩu xác nhận quản trị'), o = fl.querySelector('input'); if (o) o.value = 'xac-thuc-sinh-trac-hoc';
      fl.querySelector('.ip').classList.remove('err'); var e = fl.querySelector('.er'); if (e) e.remove();
      MB.tt.stXoa16 = 1; MB.bao(AND() ? 'Đã xác thực bằng vân tay.' : 'Đã xác thực bằng Face ID.');
    });
  }
  function xacNhanXoaNt() {
    var s = MB.scr(), r = dtCua(MB.tt, 'ĐT-2026-0002'); xoaLoi(s); var ok = MB.kiem();
    var ld = doc(s, 'Lý do xóa kết quả'), mk = doc(s, 'Mật khẩu xác nhận quản trị');
    if (ld && ld.length < 10) { ok = false; loi(s, 'Lý do xóa kết quả', 'Lý do xóa bắt buộc phải nhập và dài từ 10 ký tự trở lên!'); }
    if (mk && !MB.tt.stXoa16 && mk.length < 6) { ok = false; loi(s, 'Mật khẩu xác nhận quản trị', 'Mật khẩu xác nhận không đúng.'); }
    if (!ok) return;
    r.tt = CHO; r.nt = { coQuan: 'Bộ Tư pháp', tepBc: [], tepKy: [] }; MB.tt.stXoa16 = 0;
    MB.xoaGt(); MB.lui(); MB.bao('Đã xóa logic (Soft Delete) kết quả nghiệm thu thành công. Đề tài quay về Chờ nghiệm thu.');
  }

  /* ---------- II.16-16: Danh sách nội dung khác (MH06) ---------- */
  function theNd(r) {
    return '<div class="card vien v-neu" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + nhan(r.loai, 'neu') + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + r.tieuDe + '</div><div class="hs-p"><i class="fa-regular fa-calendar"></i> ' + r.ngay + ' · ' + r.nguoiNhap + '</div>' +
      '<div class="hs-p"><i class="fa-solid fa-paperclip"></i> ' + (r.tep.length ? r.tep.length + ' tài liệu' : 'Tài liệu: -') + '</div></div>';
  }
  function veDsNd(tt) {
    var l = locNd(tt), kq = dsNd(tt).filter(function (r) { return khopNd(r, l); }).sort(theoMa), c = [];
    if (l.tuKhoa) c.push('Từ khóa «' + l.tuKhoa + '»');
    c.push('Ngày phát sinh ' + (l.tu || '...') + ' - ' + (l.den || '...'));
    return khung({ nav: nav({ tieuDe: 'Nội dung khác liên quan', lui: 'Quay lại', phai: niLop(ni('fa-plus'), 'ni-them') + niLop(nutLoc(), 'ni-loc') }),
      body: '<div style="height:10px"></div>' + tim('Tìm theo tiêu đề, mô tả') + chipsCuon(['Tất cả'].concat(LOAI_ND), Math.max(0, ['Tất cả'].concat(LOAI_ND).indexOf(l.loai))) + dangLoc(c) +
        thanhTren(kq.length, 'nội dung', 0) + (kq.length ? kq.map(theNd).join('') : trongKq('Không tìm thấy nội dung liên quan nào.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function locNdBang() {
    var l = locNd(MB.tt), d;
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm', noiDung: truong('Từ khóa (Tiêu đề/Mô tả)', l.tuKhoa, { ph: 'Nhập từ khóa tìm kiếm...' }) + truong('Phân loại nội dung', l.loai, { ds: ['Tất cả'].concat(LOAI_ND) }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Từ ngày', l.tu, { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Đến ngày', l.den, { ngay: 1 }) + '</div></div>',
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [['.btn', 'Tìm kiếm', function () {
        var tu = doc(d, 'Từ ngày'), den = doc(d, 'Đến ngày'); xoaLoi(d);
        if (tu && den && ngay(tu) > ngay(den)) { loi(d, 'Từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); return; }
        MB.tt.lnd16 = { tuKhoa: doc(d, 'Từ khóa (Tiêu đề/Mô tả)'), loai: doc(d, 'Phân loại nội dung'), tu: tu, den: den }; MB.dong(); MB.di('II.16-16', 0);
      }], ['.btn', 'Xóa bộ lọc', function () { MB.tt.lnd16 = chep(LOC_ND); MB.dong(); MB.di('II.16-16', 0); MB.bao('Đã thiết lập lại bộ lọc nội dung khác.'); }]] });
  }

  /* ---------- II.16-17: Thêm mới, cập nhật nội dung khác (MH07) ---------- */
  function veFormNd(tt) {
    var sua = !!tt.ndMa16, r = sua ? ndCua(tt) : { ma: 'LQ-2026-' + ('000' + (dsNd(tt), tt.soNd16)).slice(-4), tieuDe: '', loai: '', ngay: NAY, moTa: '', tep: [] };
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật nội dung' : 'Thêm mới nội dung khác', lui: 'Quay lại', phai: sua ? niLop(nutThem(), 'ni-menu') : '' }),
      body: muc('Thông tin nội dung khác liên quan', 'fa-folder-open') +
        truong('Mã nội dung', r.ma, { bb: 1, chiDoc: 1 }) + truong('Tiêu đề nội dung/Sự kiện', r.tieuDe, { bb: 1, cao: 1, ph: 'Nhập tiêu đề nội dung hoặc sự kiện...' }) +
        truong('Phân loại nội dung', r.loai, { bb: 1, ds: LOAI_ND, ph: 'Chọn phân loại' }) + truong('Ngày phát sinh/Cập nhật', r.ngay, { bb: 1, ngay: 1 }) +
        truong('Nội dung mô tả chi tiết', r.moTa, { cao: 1, ph: 'Nhập nội dung mô tả chi tiết' }) +
        khoa(khoiTep(r.tep, 'Tài liệu liên quan đính kèm', { ghi: 'Định dạng .pdf, .docx, .xlsx, .jpg, .png; tối đa 25MB mỗi tệp.' }), 'nd'),
      duoi: btn('Hủy bỏ', 't') + btn('Lưu', 'f', 'fa-check') });
  }
  function luuNd() {
    var s = MB.scr(), sua = !!MB.tt.ndMa16; xoaLoi(s); var ok = MB.kiem(), ng = doc(s, 'Ngày phát sinh/Cập nhật');
    if (ng && ngay(ng) > ngay(NAY)) { ok = false; loi(s, 'Ngày phát sinh/Cập nhật', 'Ngày nhập vào không được lớn hơn ngày hiện tại'); }
    if (!ok) { cuonLoi(s); return; }
    var r = sua ? ndCua(MB.tt) : { ma: doc(s, 'Mã nội dung'), nguoiNhap: CAN_BO };
    r.tieuDe = doc(s, 'Tiêu đề nội dung/Sự kiện'); r.loai = doc(s, 'Phân loại nội dung'); r.ngay = ng; r.moTa = doc(s, 'Nội dung mô tả chi tiết'); r.tep = tepCua(s, 'nd');
    if (!sua) { dsNd(MB.tt).push(r); MB.tt.soNd16++; }
    MB.tt.ndMa16 = null; MB.xoaGt(); MB.di('II.16-16', -1); MB.bao(sua ? 'Cập nhật nội dung liên quan thành công.' : 'Tạo mới nội dung liên quan thành công.');
  }
  function menuNd() {
    var r = ndCua(MB.tt);
    MB.hanhDong(r.ma, [['Xóa nội dung', 'fa-trash', function () {
      MB.hoi('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa bản ghi ' + r.ma + ' không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
        MB.tt.nd16 = dsNd(MB.tt).filter(function (x) { return x.ma !== r.ma; }); MB.tt.ndMa16 = null; MB.xoaGt(); MB.di('II.16-16', -1); MB.bao('Xóa bản ghi thành công.'); }]]);
    }, 'do']]);
  }

  MB.phan({
    ma: 'II.16', ten: 'Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học',
    uc: [['UC381', 'Cập nhật tiến độ tập huấn, hội nghị, hội thảo, tọa đàm'], ['UC382', 'Quản lý kết quả tập huấn, hội nghị, hội thảo, tọa đàm'], ['UC383', 'Tra cứu thông tin tập huấn, hội nghị, hội thảo, tọa đàm'],
      ['UC384', 'Cập nhật tiến độ nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'], ['UC385', 'Quản lý kết quả nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'],
      ['UC386', 'Tra cứu thông tin nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ'], ['UC387', 'Nhập thông tin các nội dung khác liên quan']],
    nguon: ['SRS Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (SRS_Quan_ly_tap_huan_NCKH.md, MH01 đến MH08)', 'Website quản trị: quan_ly_tap_huan_nckh.html'],
    ghi: ['Lối vào II.16-01 mở từ màn Nghiệp vụ (TC-04), thay cho 3 tab của Website (Tập huấn, hội nghị, hội thảo, tọa đàm; Nghiên cứu khoa học; Nội dung khác liên quan). Dữ liệu mẫu tính tại ngày hiện tại 22/12/2026; cán bộ đăng nhập là Nguyễn Thị Thu Trang.',
      'Website mở thẳng form cập nhật (MH02, MH04) khi chạm một dòng; mobile mở màn chi tiết trước. Form kế hoạch ngắn giữ một màn; form đăng ký đề tài dài chia 5 phần đi tuần tự (Thông tin, Nội dung, Mốc, Kinh phí, Xem lại), đáy có «Quay lại» và «Tiếp tục»; tiến độ và nghiệm thu đề tài là màn riêng.',
      'Màu nhãn theo SRS: kế hoạch Chưa thực hiện xám, Đang triển khai xanh dương, Đã hoàn thành xanh lá, Hoãn/Hủy đỏ; đề tài Đang thực hiện xanh dương, Chậm tiến độ đỏ, Tạm dừng vàng, Chờ nghiệm thu vàng, Đã nghiệm thu/Kết thúc xanh lá.',
      'Cần BA xác nhận: danh sách tính năng Mobile không có Use case tạo kế hoạch tập huấn (UC238) và tạo kế hoạch nghiên cứu khoa học (UC242) của Website; bản dựng vẫn có màn tạo mới (II.16-04, II.16-08) và gắn vào UC381, UC384.'],
    man: [
      { ma: 'II.16-01', ten: 'Tập huấn, nghiên cứu khoa học', uc: 'UC383, UC386, UC387', cha: 'TC-04',
        ghi: ['Màn lối vào thay thanh 3 tab của Website (MH01 chức năng 2). Ô số liệu: kế hoạch đang triển khai, chưa thực hiện; đề tài chậm tiến độ, chờ nghiệm thu; chạm ô để mở danh sách đã lọc (bổ sung cho mobile).',
          'Thẻ nhắc màu vàng: mỗi đề tài ở tình trạng Đã hoàn thành tiến độ - Chờ nghiệm thu, chạm để nhập kết quả nghiệm thu (bổ sung cho mobile).'],
        ve: veVao,
        bam: [['.tile', '?', function (el, i) {
            if (i < 2) { MB.tt.lkh16 = Object.assign(chep(LOC_KH), { tt: ['Đang triển khai', 'Chưa thực hiện'][i] }); MB.di('II.16-02'); }
            else { MB.tt.ldt16 = Object.assign(chep(LOC_DT), { tt: ['Chậm tiến độ', CHO][i - 2] }); MB.di('II.16-06'); } }, 'Ô số liệu', 'danh sách kế hoạch hoặc đề tài đã lọc'],
          ['.canh', '?', function (el) { MB.tt.dtMa16 = el.dataset.ma; MB.xoaGt('II.16-14'); MB.di('II.16-14'); }, 'Thẻ nhắc đề tài chờ nghiệm thu', 'II.16-14 Nhập kết quả nghiệm thu'],
          ['.row', 'Tập huấn, hội nghị, hội thảo, tọa đàm', function () { MB.tt.lkh16 = chep(LOC_KH); MB.di('II.16-02'); }, '«Tập huấn, hội nghị, hội thảo, tọa đàm»', 'II.16-02'],
          ['.row', 'Nghiên cứu khoa học', function () { MB.tt.ldt16 = chep(LOC_DT); MB.di('II.16-06'); }, '«Nghiên cứu khoa học»', 'II.16-06'],
          ['.row', 'Nội dung khác liên quan', function () { MB.tt.lnd16 = chep(LOC_ND); MB.di('II.16-16'); }, '«Nội dung khác liên quan»', 'II.16-16']] },

      { ma: 'II.16-02', ten: 'Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm', uc: 'UC383', cha: 'II.16-01',
        ghi: ['Căn cứ: MH01. Sắp xếp theo Mã kế hoạch tăng dần (Quy tắc chung số 6). Thẻ kế hoạch: mã, tình trạng, tên, phân loại, hình thức, thời gian dự kiến, kinh phí dự kiến (không có thì «-»), đơn vị chủ trì.',
          'Lọc nhanh theo Phân loại hoạt động; bộ lọc đủ 4 trường: Mã kế hoạch, Tên kế hoạch, Phân loại hoạt động, Tình trạng thực hiện. «Xóa bộ lọc» báo «Đã thiết lập lại bộ lọc.» (chức năng 4). Không có dữ liệu: «Không tìm thấy kế hoạch phù hợp.» (chức năng 3 TH1).',
          'Kết xuất Excel (chức năng 6, [BR-EXP-040]): rỗng báo [MSG-WRN-SYS-001]; thành công báo [MSG-SUC-SYS-005], mở bảng chia sẻ tệp So_theo_doi_tap_huan_22122026.xlsx.',
          'Nút «+» là «Tạo kế hoạch mới» (chức năng 5). Chạm thẻ mở màn chi tiết II.16-03.'],
        ve: veDsKh,
        bam: [['.ni-them', null, function () { MB.tt.suaKh16 = 0; MB.xoaGt('II.16-04'); MB.di('II.16-04'); }, 'Nút «+» Tạo kế hoạch mới', 'II.16-04'], ['.ni-loc', null, locKhBang, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.card.vien', '?', function (el) { MB.tt.khMa16 = el.dataset.ma; MB.di('II.16-03'); }, 'Thẻ kế hoạch', 'II.16-03 Chi tiết kế hoạch'],
          ['.lk', '?~Kết xuất Excel', function () { var l = locKh(MB.tt); xuatExcel('So_theo_doi_tap_huan_22122026.xlsx', dsKh(MB.tt).filter(function (r) { return khopKh(r, l); }).length); }, '«Kết xuất Excel»', 'tải tệp, mở bảng chia sẻ'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.lkh16 = chep(LOC_KH); MB.di('II.16-02', 0); MB.bao('Đã thiết lập lại bộ lọc.'); }, '«Xóa bộ lọc»', 'đặt lại bộ lọc']],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { locKh(MB.tt).loai = ['Tất cả'].concat(LOAI_HD)[e.detail]; MB.di('II.16-02', 0); }); } },

      { ma: 'II.16-03', ten: 'Chi tiết kế hoạch', uc: 'UC383, UC381, UC382', cha: 'II.16-02',
        ghi: ['Căn cứ: MH02 chế độ cập nhật, trình bày chỉ đọc: khối I Thông tin lập kế hoạch, khối II Tiến độ thực hiện thực tế, khối III Kết quả thực hiện hoạt động (chỉ khi Đã hoàn thành). Tệp chạm để xem trước (MH08).',
          'Nút «Cập nhật tiến độ» mở II.16-05. Menu ⋯: «Sửa thông tin kế hoạch» (II.16-04), «Kết xuất tiến độ» (chức năng 7, tệp Tien_do_<mã>_22122026.xlsx, báo [MSG-SUC-SYS-005]), «Xóa kế hoạch» (MH01 chức năng 8: hỏi [MSG-CFM-SYS-001] với tên bản ghi là mã, đồng ý thì xóa logic, báo [MSG-SUC-SYS-006], về danh sách).'],
        ve: veCtKh, bam: [['.btn', 'Cập nhật tiến độ', function () { MB.xoaGt('II.16-05'); MB.di('II.16-05'); }, '«Cập nhật tiến độ»', 'II.16-05'], ['.ni-menu', null, menuKh, 'Menu ⋯', 'Sửa thông tin, Kết xuất tiến độ, Xóa kế hoạch']] },

      { ma: 'II.16-04', ten: 'Tạo kế hoạch mới, sửa thông tin kế hoạch', uc: 'UC381', cha: 'II.16-02',
        ghi: ['Căn cứ: MH02 khối I; form ngắn nên giữ một màn. Mã kế hoạch chỉ đọc, sinh KH-TH-<năm>-<số thứ tự> khi mở màn thêm mới (Quy tắc chung số 2). Hình thức tổ chức mặc định Trực tiếp; chọn Trực tuyến thì ẩn và xóa Địa điểm dự kiến; Trực tiếp thì Địa điểm bắt buộc.',
          '«Cập nhật» (chức năng 6): thiếu trường bắt buộc [MSG-ERR-VAL-001] (TH1); kinh phí không phải số nguyên không âm (TH2, cần BA xác nhận câu thông báo); Từ ngày lớn hơn Đến ngày [MSG-ERR-VAL-007] dưới ô Từ ngày (TH3).',
          'Thêm mới thành công: «Tạo mới kế hoạch tập huấn thành công.», kế hoạch ở tình trạng Chưa thực hiện, về danh sách. Sửa thành công: «Cập nhật thông tin và tiến độ kế hoạch thành công.», về màn chi tiết. «Hủy bỏ» đóng màn, không lưu, không hỏi lại (Quy tắc chung số 7).',
          'Tài liệu đính kèm kế hoạch: .pdf, .docx, .xlsx, tối đa 20MB mỗi tệp; thêm tệp báo «Đã tải lên tệp "<tên tệp>" thành công.», gỡ tệp báo «Đã gỡ file đính kèm.» (Quy tắc chung số 8). Câu xác nhận gỡ tệp do bộ khung dùng chung hiển thị.'],
        ve: veFormKh, bam: [['.btn', 'Cập nhật', luuKh, '«Cập nhật»', 'kiểm tra, lưu'], ['.btn', 'Hủy bỏ', huyForm, '«Hủy bỏ»', 'đóng, không lưu']], sau: sauFormKh },

      { ma: 'II.16-05', ten: 'Cập nhật tiến độ, kết quả kế hoạch', uc: 'UC381, UC382', cha: 'II.16-03',
        ghi: ['Căn cứ: MH02 khối II và III. Tình trạng thực hiện chọn tự do 4 giá trị (Quy tắc chung số 3). Hoãn/Hủy thì Nội dung tiến độ / Lý do điều chỉnh bắt buộc (TH4).',
          'Đã hoàn thành thì hiện khối Kết quả thực hiện hoạt động: Số lượng đại biểu (lớn hơn 0, [MSG-ERR-VAL-012] TH6), Đánh giá kết quả, Thành phần tham dự chính, Báo cáo tổng kết, Tài liệu kết quả (ít nhất 1 tệp, tối đa 25MB) (TH5).',
          'Kế hoạch đang Đã hoàn thành chuyển sang tình trạng khác thì hiện dòng nhắc; khi cập nhật, Hệ thống xóa kết quả và tệp kết quả (xóa kết quả của UC382).',
          'Thành công: «Cập nhật thông tin và tiến độ kế hoạch thành công.», về màn chi tiết. Nút «Kết xuất tiến độ» của Website đặt ở menu ⋯ của màn chi tiết.'],
        ve: veTdKh, bam: [['.btn', 'Cập nhật', luuTdKh, '«Cập nhật»', 'kiểm tra, lưu, về II.16-03'], ['.btn', 'Hủy bỏ', huyForm, '«Hủy bỏ»', 'đóng, không lưu']], sau: sauTdKh },

      { ma: 'II.16-06', ten: 'Danh sách đề tài nghiên cứu khoa học', uc: 'UC386', cha: 'II.16-01',
        ghi: ['Căn cứ: MH03. Sắp xếp Mã số đề tài tăng dần. Thẻ đề tài: mã, cấp quản lý, tên, chủ nhiệm, đơn vị, thời gian dự kiến mm/yyyy, thanh tiến độ và tình trạng.',
          'Lọc nhanh theo Trạng thái thực hiện; bộ lọc: Mã số đề tài, Tên đề tài NCKH, Chủ nhiệm đề tài, Trạng thái thực hiện. «Xóa bộ lọc» báo «Đã thiết lập lại bộ lọc đề tài.». Không có dữ liệu: «Không tìm thấy đề tài nghiên cứu khoa học.».',
          'Kết xuất Excel: tệp So_theo_doi_de_tai_NCKH_22122026.xlsx, [MSG-WRN-SYS-001] khi rỗng, [MSG-SUC-SYS-005] khi thành công. Nút «+» là «Đăng ký đề tài mới».'],
        ve: veDsDt,
        bam: [['.ni-them', null, function () { moWizard(null); }, 'Nút «+» Đăng ký đề tài mới', 'II.16-08 phần 1'], ['.ni-loc', null, locDtBang, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.card.vien', '?', function (el) { MB.tt.dtMa16 = el.dataset.ma; MB.di('II.16-07'); }, 'Thẻ đề tài', 'II.16-07 Chi tiết đề tài'],
          ['.lk', '?~Kết xuất Excel', function () { var l = locDt(MB.tt); xuatExcel('So_theo_doi_de_tai_NCKH_22122026.xlsx', dsDt(MB.tt).filter(function (r) { return khopDt(r, l); }).length); }, '«Kết xuất Excel»', 'tải tệp, mở bảng chia sẻ'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.ldt16 = chep(LOC_DT); MB.di('II.16-06', 0); MB.bao('Đã thiết lập lại bộ lọc đề tài.'); }, '«Xóa bộ lọc»', 'đặt lại bộ lọc']],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { locDt(MB.tt).tt = ['Tất cả'].concat(TT_DT)[e.detail]; MB.di('II.16-06', 0); }); } },

      { ma: 'II.16-07', ten: 'Chi tiết đề tài nghiên cứu khoa học', uc: 'UC386, UC384, UC385', cha: 'II.16-06',
        ghi: ['Căn cứ: MH04 chế độ cập nhật, trình bày chỉ đọc. Các mốc hiển thị dạng dòng thời gian, chấm màu theo Tình trạng mốc (Chưa thực hiện xám, Đang triển khai xanh, Đã hoàn thành xanh lá, Trễ hạn đỏ).',
          'Nút theo tình trạng: Đang thực hiện, Chậm tiến độ, Tạm dừng có «Cập nhật tiến độ» (II.16-13); Chờ nghiệm thu có thêm «Nhập kết quả nghiệm thu» (II.16-14); Đã nghiệm thu/Kết thúc có «Xóa kết quả nghiệm thu» (II.16-15, MH04 chức năng 10) và «Cập nhật kết quả».',
          'Menu ⋯: «Sửa thông tin đề tài» (II.16-08), «Kết xuất tiến độ nghiên cứu» (chức năng 9), «Xóa đề tài» ([MSG-CFM-SYS-001], [MSG-SUC-SYS-006]).'],
        ve: veCtDt,
        bam: [['.btn', '?Cập nhật tiến độ', function () { MB.xoaGt('II.16-13'); MB.di('II.16-13'); }, '«Cập nhật tiến độ»', 'II.16-13'], ['.btn', '?Nhập kết quả nghiệm thu', function () { MB.xoaGt('II.16-14'); MB.di('II.16-14'); }, '«Nhập kết quả nghiệm thu»', 'II.16-14'],
          ['.btn', '?Cập nhật kết quả', function () { MB.xoaGt('II.16-14'); MB.di('II.16-14'); }, '«Cập nhật kết quả»', 'II.16-14'], ['.btn', '?Xóa kết quả nghiệm thu', function () { MB.xoaGt('II.16-15'); MB.tt.stXoa16 = 0; MB.di('II.16-15'); }, '«Xóa kết quả nghiệm thu»', 'II.16-15'],
          ['.ni-menu', null, menuDt, 'Menu ⋯', 'Sửa thông tin, Kết xuất tiến độ, Xóa đề tài']] },

      { ma: 'II.16-08', ten: 'Đăng ký, sửa thông tin đề tài - Phần 1 Thông tin', uc: 'UC384', cha: 'II.16-06',
        ghi: ['Căn cứ: MH04 khối I. Mã số đề tài điền sẵn ĐT-<năm>-<số thứ tự>, được sửa khi đăng ký; trùng mã đã có báo [MSG-ERR-VAL-009] (TH5); chế độ sửa thì chỉ đọc. Cấp quản lý mặc định Cấp Bộ.',
          'Thời gian nghiên cứu dự kiến chọn tháng/năm; Tổng thời gian thực hiện lớn hơn 0 ([MSG-ERR-VAL-012], TH6); khoảng tháng, khoảng ngày sai báo [MSG-ERR-VAL-007] dưới ô bắt đầu (TH3).',
          'Các phần đi tuần tự: «Tiếp tục» kiểm bắt buộc rồi sang phần sau; phần đầu không có «Quay lại». «Hủy bỏ» ở góc trái thanh tiêu đề (Android: biểu tượng dấu nhân) đóng các phần, không lưu.'],
        ve: veB1, bam: bamBuoc(tiepB1, 'II.16-09 phần 2') },
      { ma: 'II.16-09', ten: 'Đăng ký, sửa thông tin đề tài - Phần 2 Nội dung', uc: 'UC384', cha: 'II.16-08',
        ghi: ['Căn cứ: MH04 khối I: Mục tiêu nghiên cứu, Phạm vi & Đối tượng nghiên cứu, Nội dung nghiên cứu chi tiết, Phương pháp nghiên cứu, Kết quả nghiên cứu dự kiến; đều không bắt buộc.', '«Quay lại» về phần 1, giữ dữ liệu đã nhập.'],
        ve: veB2, bam: bamBuoc(function () { toi('II.16-10'); }, 'II.16-10 phần 3') },
      { ma: 'II.16-10', ten: 'Đăng ký, sửa thông tin đề tài - Phần 3 Mốc', uc: 'UC384', cha: 'II.16-09',
        ghi: ['Căn cứ: MH04 bảng Kế hoạch triển khai theo mốc. Thêm mới có sẵn 02 mốc «Nghiên cứu cơ sở lý luận», «Thu thập số liệu thực tiễn». «Thêm mốc» thêm 01 mốc trống ở cuối (chức năng 3); thùng rác xóa mốc và đánh số lại (chức năng 4).',
          'Mỗi mốc bắt buộc Nội dung công việc dự kiến, Từ ngày, Đến ngày; Từ ngày lớn hơn Đến ngày báo [MSG-ERR-VAL-007]. Không còn mốc nào thì báo «Đề tài nghiên cứu phải có ít nhất 1 mốc tiến độ thực hiện!» (TH4).'],
        ve: veB3,
        bam: bamBuoc(tiepB3, 'II.16-11 phần 4').concat([
          ['.btn-de', 'Thêm mốc', function () { luuBuocDt(); MB.tt.fd16.mocs.push(moc('', '', '')); MB.xoaGt(); MB.di('II.16-10', 0); }, '«Thêm mốc»', 'thêm 01 mốc trống'],
          ['.xoa-moc', '?', function (el) { luuBuocDt(); MB.tt.fd16.mocs.splice(+el.closest('.moc').dataset.i, 1); MB.xoaGt(); MB.di('II.16-10', 0); }, 'Biểu tượng thùng rác của mốc', 'xóa mốc, đánh số lại']]) },
      { ma: 'II.16-11', ten: 'Đăng ký, sửa thông tin đề tài - Phần 4 Kinh phí', uc: 'UC384', cha: 'II.16-10',
        ghi: ['Căn cứ: MH04 khối I: Tổng kinh phí dự kiến (số nguyên không âm), Nguồn kinh phí (mặc định Ngân sách nhà nước), Chi tiết các khoản chi sơ bộ, Tài liệu đính kèm kế hoạch (.pdf, .docx, .xlsx, tối đa 20MB).',
          '«Tiếp tục» sang phần Xem lại.'],
        ve: veB4, bam: bamBuoc(tiepB4, 'II.16-12 Xem lại'), sau: theoDoiTep },
      { ma: 'II.16-12', ten: 'Đăng ký, sửa thông tin đề tài - Xem lại', uc: 'UC384', cha: 'II.16-11', them: true,
        ghi: ['Bổ sung cho mobile theo quy tắc form nhiều phần: tổng hợp 4 phần trước khi lưu; mỗi khối có «Sửa» mở đúng phần đó, «Tiếp tục» ở phần đó đi tiếp theo thứ tự tới Xem lại.',
          '«Cập nhật» (chức năng 8): thêm mới lưu đề tài tình trạng Đang thực hiện, tỷ lệ 0%, báo «Đăng ký đề tài khoa học mới thành công.» và về danh sách; sửa thông tin báo «Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công.» và về màn chi tiết.'],
        ve: veXlDt,
        bam: [['.nv-l, .nv-b', null, huyDt, 'Nút «Hủy bỏ» góc trái thanh tiêu đề', 'đóng các phần, không lưu'], ['.btn', 'Quay lại', lui, '«Quay lại»', 'II.16-11 phần 4'],
          ['.btn', 'Cập nhật', luuDt, '«Cập nhật»', 'lưu đề tài'], ['.sua', '*', function (el) { MB.xoaGt(el.dataset.di); MB.di(el.dataset.di, -1); }, '«Sửa» của từng khối', 'mở đúng phần đó']] },

      { ma: 'II.16-13', ten: 'Cập nhật tiến độ đề tài', uc: 'UC384', cha: 'II.16-07',
        ghi: ['Căn cứ: MH04 khối II. Mỗi mốc: Bắt đầu thực tế, Kết thúc thực tế, Tình trạng mốc (bắt buộc), Ghi chú công việc đã làm (bắt buộc khi tình trạng tổng thể là Chậm tiến độ hoặc Tạm dừng và mốc Đang triển khai, TH7).',
          'Thanh trượt Tỷ lệ hoàn thành tổng thể: kéo tới 100 khi đang Đang thực hiện, Chậm tiến độ hoặc Tạm dừng thì tự chọn Đã hoàn thành tiến độ - Chờ nghiệm thu (chức năng 5); chọn tình trạng này thì đặt tỷ lệ 100 (chức năng 6). Đề tài Đã nghiệm thu/Kết thúc thì tình trạng chỉ đọc.',
          'Thành công: «Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công.», về màn chi tiết. Báo cáo tiến độ định kỳ tối đa 25MB mỗi tệp.'],
        ve: veTdDt, bam: [['.btn', 'Cập nhật', luuTdDt, '«Cập nhật»', 'kiểm tra, lưu, về II.16-07'], ['.btn', 'Hủy bỏ', huyForm, '«Hủy bỏ»', 'đóng, không lưu']], sau: sauTdDt },

      { ma: 'II.16-14', ten: 'Nhập kết quả nghiệm thu đề tài', uc: 'UC385', cha: 'II.16-07',
        ghi: ['Căn cứ: MH04 khối III (chỉ với đề tài Chờ nghiệm thu hoặc Đã nghiệm thu/Kết thúc). Có xếp loại thì Ngày nghiệm thu chính thức, Thành viên Hội đồng bắt buộc; Xuất sắc, Khá, Trung bình thì Số quyết định, Ngày ký quyết định, Báo cáo toàn văn (.pdf) bắt buộc; Không đạt thì Kỷ yếu / Biên bản họp bắt buộc (TH8). Dấu * đổi theo xếp loại.',
          'Đã nhập trường khác mà chưa chọn xếp loại thì báo [MSG-ERR-VAL-001] dưới xếp loại. Ngày nghiệm thu, ngày ký sau ngày hiện tại báo [MSG-ERR-VAL-008] (TH9). Cơ quan ban hành mặc định Bộ Tư pháp.',
          'Cập nhật có xếp loại khi đề tài Chờ nghiệm thu thì Hệ thống chuyển sang Đã nghiệm thu/Kết thúc; báo «Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công.».'],
        ve: veNt, bam: [['.btn', 'Cập nhật', luuNt, '«Cập nhật»', 'kiểm tra, lưu, về II.16-07'], ['.btn', 'Hủy bỏ', huyForm, '«Hủy bỏ»', 'đóng, không lưu']],
        sau: function (scr) { scr.addEventListener('mb-doi', function () { bbNt(scr); }); theoDoiTep(scr); } },

      { ma: 'II.16-15', ten: 'Xóa kết quả nghiệm thu', uc: 'UC385', cha: 'II.16-07',
        ghi: ['Căn cứ: MH05 (Website là popup; mobile là màn riêng vì có 2 ô nhập). Lý do xóa bắt buộc, từ 10 ký tự («Lý do xóa bắt buộc phải nhập và dài từ 10 ký tự trở lên!», TH2); mật khẩu của tài khoản đăng nhập («Mật khẩu xác nhận không đúng.», TH3).',
          'Bổ sung cho mobile: «Xác thực bằng Face ID» (Android: vân tay) thay cho nhập mật khẩu. Cần BA xác nhận vì SRS yêu cầu mật khẩu quản trị. Bản dựng coi mật khẩu dưới 6 ký tự là sai để minh họa TH3.',
          'Xác nhận xóa: xóa logic kết quả nghiệm thu, đề tài về Đã hoàn thành tiến độ - Chờ nghiệm thu, báo «Đã xóa logic (Soft Delete) kết quả nghiệm thu thành công. Đề tài quay về Chờ nghiệm thu.», về màn chi tiết.'],
        ve: veXoaNt, bam: [['.btn', 'Xác nhận xóa', xacNhanXoaNt, '«Xác nhận xóa»', 'xóa kết quả, về II.16-07'], ['.btn', 'Hủy bỏ', function () { MB.tt.stXoa16 = 0; huyForm(); }, '«Hủy bỏ»', 'đóng, không thay đổi đề tài'],
          ['.lk', '~Xác thực bằng', xacThucSt, '«Xác thực bằng Face ID»', 'xác thực sinh trắc học thay mật khẩu']] },

      { ma: 'II.16-16', ten: 'Danh sách nội dung khác liên quan', uc: 'UC387', cha: 'II.16-01',
        ghi: ['Căn cứ: MH06. Mặc định lọc Ngày phát sinh/Cập nhật từ 22/10/2026 (ngày hiện tại lùi 02 tháng) đến 22/12/2026; sắp xếp Mã nội dung tăng dần. Lọc nhanh theo Phân loại nội dung; bộ lọc: Từ khóa (Tiêu đề/Mô tả), Phân loại nội dung, Từ ngày, Đến ngày ([MSG-ERR-VAL-007] khi Từ ngày lớn hơn Đến ngày).',
          'Thẻ nội dung: mã, phân loại (nhãn xám), tiêu đề, ngày phát sinh, người nhập, số tài liệu. Không có dữ liệu: «Không tìm thấy nội dung liên quan nào.». «Xóa bộ lọc» báo «Đã thiết lập lại bộ lọc nội dung khác.».',
          'Chạm thẻ mở II.16-17 ở chế độ cập nhật (chức năng 7); xem tệp (chức năng 6) và xóa nội dung (chức năng 8) đặt ở II.16-17.'],
        ve: veDsNd,
        bam: [['.ni-them', null, function () { MB.tt.ndMa16 = null; MB.xoaGt('II.16-17'); MB.di('II.16-17'); }, 'Nút «+» Thêm mới nội dung khác', 'II.16-17'], ['.ni-loc', null, locNdBang, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.card.vien', '?', function (el) { MB.tt.ndMa16 = el.dataset.ma; MB.xoaGt('II.16-17'); MB.di('II.16-17'); }, 'Thẻ nội dung', 'II.16-17 Cập nhật'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.lnd16 = chep(LOC_ND); MB.di('II.16-16', 0); MB.bao('Đã thiết lập lại bộ lọc nội dung khác.'); }, '«Xóa bộ lọc»', 'đặt lại bộ lọc']],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { locNd(MB.tt).loai = ['Tất cả'].concat(LOAI_ND)[e.detail]; MB.di('II.16-16', 0); }); } },

      { ma: 'II.16-17', ten: 'Thêm mới, cập nhật nội dung khác liên quan', uc: 'UC387', cha: 'II.16-16',
        ghi: ['Căn cứ: MH07; form ngắn một màn. Mã nội dung chỉ đọc, sinh LQ-<năm>-<số thứ tự>. Ngày phát sinh/Cập nhật mặc định ngày hiện tại, sau ngày hiện tại báo [MSG-ERR-VAL-008] (TH3). Tài liệu: .pdf, .docx, .xlsx, .jpg, .png, tối đa 25MB mỗi tệp; có nút Chụp ảnh của máy.',
          '«Lưu»: thiếu trường bắt buộc [MSG-ERR-VAL-001] (TH1); thành công báo «Tạo mới nội dung liên quan thành công.» hoặc «Cập nhật nội dung liên quan thành công.», về danh sách. Người nhập lấy theo tài khoản tạo nội dung.',
          'Chế độ cập nhật có menu ⋯ «Xóa nội dung» (MH06 chức năng 8): [MSG-CFM-SYS-001], [MSG-SUC-SYS-006].'],
        ve: veFormNd,
        bam: [['.btn', 'Lưu', luuNd, '«Lưu»', 'kiểm tra, lưu, về II.16-16'], ['.btn', 'Hủy bỏ', function () { MB.tt.ndMa16 = null; huyForm(); }, '«Hủy bỏ»', 'đóng, không lưu'],
          ['.ni-menu', '?', menuNd, 'Menu ⋯ (chế độ cập nhật)', 'Xóa nội dung']],
        sau: theoDoiTep }
    ]
  });
})();
