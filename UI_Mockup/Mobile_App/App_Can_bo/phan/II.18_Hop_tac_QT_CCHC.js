/* Phần II.18 Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp (SRS_Quan_ly_hop_tac_quoc_te_cai_cach.md, MH01 đến MH03);
   trang Website quan_ly_hop_tac_va_cong_tac_khac.html. Viết theo cách của phần mẫu App_Khach_hang/phan/II.01_Xac_thuc.js. */
(function () {
  /* ---------- Hàm cục bộ của phần (đề xuất đưa vào dùng chung: xem báo cáo) ---------- */
  var NAY = '22/12/2026', CAN_BO = 'Nguyễn Thị Thu Trang', GIO = '09:41';
  var MAU = { 'Chưa thực hiện': 'neu', 'Đang thực hiện': 'info', 'Đã hoàn thành': 'ok', 'Hủy': 'err', 'Trong hạn': 'ok', 'Quá hạn': 'err' };
  function mau(t) { return MAU[t] || mauTag(t); }
  function nhan(t) { return '<span class="tg tg-' + mau(t) + '">' + t + '</span>'; }
  function ngay(s) { var p = String(s || '').split('/'); return p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]).getTime() : NaN; }
  function cach(a, b) { return Math.round((ngay(b) - ngay(a)) / 864e5); }
  function chep(o) { return JSON.parse(JSON.stringify(o)); }
  function dauTT(tt, ma, phu, ic) { return theTT({ tt: tt, ma: ma, phu: phu, ic: ic }).replace(/the-tt t-\w+/, 'the-tt t-' + mau(tt)); }
  function niLop(html, lop) { return html.replace('class="ni"', 'class="ni ' + lop + '"'); }
  function chipsCuon(ds, on) { return chips(ds, on).replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"'); }
  function anNeu(html, an) { return an ? html.replace('class="fl"', 'class="fl" style="display:none"') : html; }
  function doan(nhanDoan, chu) { return '<div class="card"><div class="r-p">' + nhanDoan + '</div><div style="font-size:15px;line-height:21px;margin-top:2px;white-space:pre-line">' + (chu || '--') + '</div></div>'; }
  function flCua(goc, nhanO) {
    var r = null;
    [].forEach.call(goc.querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); if (!r && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhanO) r = fl; });
    return r;
  }
  function doc(goc, nhanO) {
    var fl = flCua(goc, nhanO); if (!fl) return '';
    var o = fl.querySelector('input, textarea'), s = fl.querySelector('.ip > span:not(.ph)');
    return o ? o.value.trim() : (s ? s.textContent.trim() : '');
  }
  function datPh(ip, ph) { var s = ip.querySelector(':scope > span'); if (s) { s.className = 'ph'; s.textContent = ph; } }
  function datGt(ip, v) { var o = ip.querySelector('input, textarea'); if (o) { o.value = v; return; } var s = ip.querySelector(':scope > span'); if (s) { s.className = ''; s.textContent = v; } }
  function xoaLoi(goc) { [].forEach.call(goc.querySelectorAll('.er'), function (e) { e.remove(); }); [].forEach.call(goc.querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  function loi(goc, nhanO, chu) {
    var fl = flCua(goc, nhanO); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }
  function cuonLoi(goc) { var e = goc.querySelector('.body .er'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function sao(goc, nhanO, on) {
    var fl = flCua(goc, nhanO); if (!fl) return;
    var n = fl.querySelector('.fl-n'), s = n.querySelector('.sao-bb');
    if (on && !s) n.insertAdjacentHTML('beforeend', '<span class="sao-bb">*</span>');
    if (!on && s) s.remove();
  }
  function hienFl(goc, nhanO, on) { var fl = flCua(goc, nhanO); if (!fl) return; fl.style.display = on ? '' : 'none'; if (!on) { var e = fl.querySelector('.er'); if (e) e.remove(); var ip = fl.querySelector('.ip'); if (ip) ip.classList.remove('err'); } }
  function tepTrenMan(goc) { return [].map.call(goc.querySelectorAll('.kt-ds .tep-r'), function (r) { return [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || { textContent: '' }).textContent]; }); }
  function xuatExcel(ten, so) { if (!so) { MB.bao('Không có dữ liệu để xuất Excel.'); return; } MB.bao('Kết xuất tệp thành công.'); MB.chiaSe(ten); }

  /* ---------- Danh mục theo SRS (Quy tắc chung số 2) ---------- */
  var NHOM = {
    'Hợp tác quốc tế': ['Hội nghị, hội thảo quốc tế', 'Đoàn ra', 'Đón đoàn vào', 'Dự án hợp tác, tài trợ'],
    'Cải cách hành chính': ['Rà soát, đơn giản hóa thủ tục hành chính', 'Ứng dụng công nghệ thông tin, chuyển đổi số', 'Kiểm soát thủ tục hành chính'],
    'Cải cách tư pháp': ['Nhiệm vụ cải cách tư pháp']
  };
  var DS_NHOM = ['Hợp tác quốc tế', 'Cải cách hành chính', 'Cải cách tư pháp'];
  var TIEN_TO = { 'Hợp tác quốc tế': 'HTQT', 'Cải cách hành chính': 'CCHC', 'Cải cách tư pháp': 'CCTP' };
  var TT = ['Chưa thực hiện', 'Đang thực hiện', 'Đã hoàn thành', 'Hủy'];
  var NGUON_KP = ['Ngân sách nhà nước', 'Tài trợ của tổ chức quốc tế', 'Nguồn khác'];
  /* Đơn vị, cán bộ: giá trị mẫu, lấy từ chức năng Quản lý cơ cấu tổ chức */
  var DON_VI = {
    'Văn phòng Cục': ['Lê Thị Hồng Nhung', 'Vũ Đức Anh'],
    'Phòng Nghiệp vụ 1': ['Nguyễn Thị Thu Trang', 'Phạm Quang Minh'],
    'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội': ['Hoàng Văn Sơn', 'Đặng Thị Lan Anh'],
    'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh': ['Bùi Thanh Tùng', 'Trịnh Minh Châu']
  };
  var DS_DV = Object.keys(DON_VI);
  var DU_LIEU = [
    { ma: 'HTQT-2026-0031', ten: 'Đón đoàn chuyên gia quốc tế trao đổi kinh nghiệm đăng ký tài sản bảo đảm', nhom: 'Hợp tác quốc tế', loai: 'Đón đoàn vào', phoiHop: 'Vụ Hợp tác quốc tế, Bộ Tư pháp',
      noiDung: 'Chuẩn bị chương trình làm việc, tài liệu trao đổi về mô hình đăng ký trực tuyến và cơ sở dữ liệu biện pháp bảo đảm.', donVi: 'Phòng Nghiệp vụ 1', canBo: 'Phạm Quang Minh',
      batDau: '28/12/2026', han: '30/01/2027', kinhPhi: '', nguonKP: '', tt: 'Chưa thực hiện', ngayHT: '', ketQua: '', lyDoHuy: '', ghiChu: '', tep: [['Du_kien_chuong_trinh_lam_viec.docx', '180 KB']],
      nguoiTao: 'Phạm Quang Minh', tgTao: '15/12/2026 10:05', nguoiSua: 'Phạm Quang Minh', tgSua: '15/12/2026 10:05' },
    { ma: 'HTQT-2026-0029', ten: 'Hội thảo quốc tế về hiện đại hóa hệ thống đăng ký giao dịch bảo đảm', nhom: 'Hợp tác quốc tế', loai: 'Hội nghị, hội thảo quốc tế', phoiHop: 'Vụ Hợp tác quốc tế, Bộ Tư pháp',
      noiDung: 'Tổ chức hội thảo trao đổi kinh nghiệm xây dựng hệ thống đăng ký trực tuyến, có sự tham gia của chuyên gia các nước trong khu vực.\nXuất bản kỷ yếu hội thảo sau khi kết thúc.', donVi: 'Văn phòng Cục', canBo: 'Lê Thị Hồng Nhung',
      batDau: '05/10/2026', han: '15/12/2026', kinhPhi: '1250', nguonKP: 'Tài trợ của tổ chức quốc tế', tt: 'Đang thực hiện', ngayHT: '', ketQua: 'Đã tổ chức hội thảo ngày 25/11/2026; đang hoàn thiện kỷ yếu hội thảo.', lyDoHuy: '', ghiChu: 'Kỷ yếu cần gửi Vụ Hợp tác quốc tế trước khi phát hành.',
      tep: [['Ke_hoach_hoi_thao_quoc_te.pdf', '1,4 MB'], ['Danh_sach_dai_bieu.xlsx', '86 KB']], nguoiTao: 'Lê Thị Hồng Nhung', tgTao: '28/09/2026 09:15', nguoiSua: 'Lê Thị Hồng Nhung', tgSua: '18/12/2026 16:40' },
    { ma: 'CCHC-2026-0016', ten: 'Triển khai ký số trên Hệ thống đăng ký trực tuyến biện pháp bảo đảm', nhom: 'Cải cách hành chính', loai: 'Ứng dụng công nghệ thông tin, chuyển đổi số', phoiHop: 'Cục Công nghệ thông tin, Bộ Tư pháp',
      noiDung: 'Phối hợp triển khai ký số văn bản chứng nhận đăng ký, thông báo kết quả trên Hệ thống đăng ký trực tuyến.', donVi: 'Phòng Nghiệp vụ 1', canBo: 'Nguyễn Thị Thu Trang',
      batDau: '01/09/2026', han: '31/03/2027', kinhPhi: '850', nguonKP: 'Ngân sách nhà nước', tt: 'Đang thực hiện', ngayHT: '', ketQua: '', lyDoHuy: '', ghiChu: '',
      tep: [['Ke_hoach_trien_khai_ky_so.pdf', '940 KB']], nguoiTao: 'Nguyễn Thị Thu Trang', tgTao: '25/08/2026 14:20', nguoiSua: 'Nguyễn Thị Thu Trang', tgSua: '10/12/2026 08:55' },
    { ma: 'CCHC-2026-0012', ten: 'Kiểm soát thủ tục hành chính lĩnh vực đăng ký biện pháp bảo đảm quý IV năm 2026', nhom: 'Cải cách hành chính', loai: 'Kiểm soát thủ tục hành chính', phoiHop: '',
      noiDung: 'Kiểm tra việc công khai, tiếp nhận và giải quyết thủ tục đăng ký biện pháp bảo đảm tại các Trung tâm Đăng ký giao dịch, tài sản.', donVi: 'Văn phòng Cục', canBo: 'Vũ Đức Anh',
      batDau: '01/10/2026', han: '15/12/2026', kinhPhi: '45', nguonKP: 'Ngân sách nhà nước', tt: 'Đã hoàn thành', ngayHT: '20/12/2026', ketQua: 'Đã kiểm tra 04 Trung tâm; ban hành báo cáo kết quả kiểm soát thủ tục hành chính quý IV.', lyDoHuy: '', ghiChu: '',
      tep: [['Bao_cao_kiem_soat_TTHC_quy_IV.pdf', '1,1 MB']], nguoiTao: 'Vũ Đức Anh', tgTao: '28/09/2026 08:30', nguoiSua: 'Vũ Đức Anh', tgSua: '20/12/2026 17:10' },
    { ma: 'CCHC-2026-0014', ten: 'Rà soát, đơn giản hóa thủ tục đăng ký thay đổi nội dung biện pháp bảo đảm', nhom: 'Cải cách hành chính', loai: 'Rà soát, đơn giản hóa thủ tục hành chính', phoiHop: '',
      noiDung: 'Rà soát thành phần hồ sơ, thời hạn giải quyết thủ tục đăng ký thay đổi và đề xuất phương án đơn giản hóa.', donVi: 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội', canBo: 'Hoàng Văn Sơn',
      batDau: '01/08/2026', han: '30/11/2026', kinhPhi: '', nguonKP: '', tt: 'Đã hoàn thành', ngayHT: '30/11/2026', ketQua: 'Đề xuất cắt giảm 02 thành phần hồ sơ và rút ngắn thời hạn giải quyết từ 03 ngày làm việc xuống 01 ngày làm việc.', lyDoHuy: '', ghiChu: '',
      tep: [['Phuong_an_don_gian_hoa_TTHC.docx', '320 KB']], nguoiTao: 'Hoàng Văn Sơn', tgTao: '30/07/2026 15:00', nguoiSua: 'Hoàng Văn Sơn', tgSua: '30/11/2026 16:45' },
    { ma: 'CCTP-2026-0003', ten: 'Rà soát nhiệm vụ cải cách tư pháp liên quan đến đăng ký biện pháp bảo đảm', nhom: 'Cải cách tư pháp', loai: 'Nhiệm vụ cải cách tư pháp', phoiHop: 'Vụ Pháp luật dân sự - kinh tế, Bộ Tư pháp',
      noiDung: 'Rà soát các nhiệm vụ cải cách tư pháp có liên quan đến công tác đăng ký biện pháp bảo đảm.', donVi: 'Phòng Nghiệp vụ 1', canBo: 'Phạm Quang Minh',
      batDau: '15/06/2026', han: '30/09/2026', kinhPhi: '', nguonKP: '', tt: 'Hủy', ngayHT: '', ketQua: '', lyDoHuy: 'Nhiệm vụ đã được giao cho đơn vị khác của Bộ Tư pháp chủ trì thực hiện.', ghiChu: '',
      tep: [], nguoiTao: 'Phạm Quang Minh', tgTao: '10/06/2026 09:00', nguoiSua: 'Phạm Quang Minh', tgSua: '02/09/2026 11:20' }
  ];
  var SO_MA = { 'HTQT-2026': 31, 'CCHC-2026': 16, 'CCTP-2026': 3 };
  var LOC_MD = { tuKhoa: '', nhom: 'Tất cả', loai: 'Tất cả', tt: 'Tất cả', donVi: 'Tất cả', han: 'Tất cả', tu: '01/01/2026', den: '31/12/2026' };

  function ds(tt) { if (!tt.ds18) { tt.ds18 = chep(DU_LIEU); tt.soMa18 = chep(SO_MA); } return tt.ds18; }
  function loc(tt) { if (!tt.loc18) tt.loc18 = chep(LOC_MD); return tt.loc18; }
  function cv(tt, maMd) { var l = ds(tt), m = tt.cv18 || maMd || 'HTQT-2026-0029'; for (var i = 0; i < l.length; i++) if (l[i].ma === m) return l[i]; return l[0]; }
  /* Tình hình thời hạn (Quy tắc chung số 5), tính tại ngày hiện tại 22/12/2026 */
  function thoiHan(r) {
    if (r.tt === 'Hủy') return '';
    if (r.tt === 'Đã hoàn thành') return ngay(r.ngayHT) > ngay(r.han) ? 'Quá hạn' : 'Trong hạn';
    return ngay(r.han) < ngay(NAY) ? 'Quá hạn' : 'Trong hạn';
  }
  function tien(v) { return v ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '--'; }
  function khop(r, l) {
    var q = (l.tuKhoa || '').toLowerCase();
    if (q && (r.ma + ' ' + r.ten).toLowerCase().indexOf(q) < 0) return false;
    if (l.nhom !== 'Tất cả' && r.nhom !== l.nhom) return false;
    if (l.loai !== 'Tất cả' && r.loai !== l.loai) return false;
    if (l.tt !== 'Tất cả' && r.tt !== l.tt) return false;
    if (l.donVi !== 'Tất cả' && r.donVi !== l.donVi) return false;
    if (l.han !== 'Tất cả' && thoiHan(r) !== l.han) return false;
    if (l.tu && ngay(r.batDau) < ngay(l.tu)) return false;
    if (l.den && ngay(r.batDau) > ngay(l.den)) return false;
    return true;
  }
  function sapXep(a, b) { return ngay(b.batDau) - ngay(a.batDau) || (a.ma < b.ma ? 1 : -1); }
  function theCv(r) {
    var m = mau(r.tt), th = thoiHan(r), h = '';
    if (th === 'Quá hạn' && r.tt !== 'Đã hoàn thành') h = '<div class="hs-p" style="color:var(--red);font-weight:700"><i class="fa-solid fa-triangle-exclamation"></i> Quá hạn ' + cach(r.han, NAY) + ' ngày</div>';
    if (r.tt === 'Đã hoàn thành') h = '<div class="hs-p">Ngày hoàn thành ' + r.ngayHT + (th === 'Quá hạn' ? ' (quá hạn)' : '') + '</div>';
    return '<div class="card vien v-' + m + '" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + nhan(r.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + r.ten + '</div>' + (r.phoiHop ? '<div class="hs-p">Phối hợp: ' + r.phoiHop + '</div>' : '') +
      '<div class="hs-p"><i class="fa-solid fa-layer-group"></i> ' + r.nhom + ' · ' + r.loai + '</div>' +
      '<div class="hs-p"><i class="fa-solid fa-building"></i> ' + r.donVi + ' · ' + r.canBo + '</div>' +
      '<div class="hs-p"><i class="fa-regular fa-calendar"></i> Bắt đầu ' + r.batDau + ' · Hạn ' + r.han + '</div>' + h + '</div>';
  }
  function moTaLoc(l) {
    var c = [];
    if (l.tuKhoa) c.push('Từ khóa «' + l.tuKhoa + '»');
    ['loai', 'tt', 'donVi', 'han'].forEach(function (k, i) { if (l[k] !== 'Tất cả') c.push(['Loại hoạt động', 'Trạng thái', 'Đơn vị chủ trì', 'Tình hình thời hạn'][i] + ' «' + l[k] + '»'); });
    if (l.tu !== LOC_MD.tu || l.den !== LOC_MD.den) c.push('Ngày bắt đầu ' + (l.tu || '...') + ' - ' + (l.den || '...'));
    return c;
  }
  function veLai() { MB.di('II.18-01', 0); }
  /* Bảng Bộ lọc tìm kiếm (khối I của MH01) */
  function moLoc() {
    var l = loc(MB.tt), d;
    var loaiDs = ['Tất cả'].concat(l.nhom === 'Tất cả' ? [].concat.apply([], DS_NHOM.map(function (n) { return NHOM[n]; })) : NHOM[l.nhom]);
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm',
      noiDung: truong('Từ khóa', l.tuKhoa, { ph: 'Nhập mã hồ sơ hoặc tên công việc...' }) +
        truong('Nhóm công việc', l.nhom, { ds: ['Tất cả'].concat(DS_NHOM) }) + truong('Loại hoạt động', l.loai, { ds: loaiDs }) +
        truong('Trạng thái', l.tt, { ds: ['Tất cả'].concat(TT) }) + truong('Đơn vị chủ trì', l.donVi, { ds: ['Tất cả'].concat(DS_DV), nguon: 'Quản lý cơ cấu tổ chức' }) +
        truong('Tình hình thời hạn', l.han, { ds: ['Tất cả', 'Trong hạn', 'Quá hạn'] }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Ngày bắt đầu từ ngày', l.tu, { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Ngày bắt đầu đến ngày', l.den, { ngay: 1 }) + '</div></div>',
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [
        ['.btn', 'Tìm kiếm', function () {
          var tu = doc(d, 'Ngày bắt đầu từ ngày'), den = doc(d, 'Ngày bắt đầu đến ngày');
          xoaLoi(d);
          if (tu && den && ngay(tu) > ngay(den)) { loi(d, 'Ngày bắt đầu từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); return; }
          MB.tt.loc18 = { tuKhoa: doc(d, 'Từ khóa'), nhom: doc(d, 'Nhóm công việc'), loai: doc(d, 'Loại hoạt động'), tt: doc(d, 'Trạng thái'), donVi: doc(d, 'Đơn vị chủ trì'), han: doc(d, 'Tình hình thời hạn'), tu: tu, den: den };
          MB.dong(); veLai();
          if (!ds(MB.tt).filter(function (r) { return khop(r, MB.tt.loc18); }).length) MB.bao('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.');
        }],
        ['.btn', 'Xóa bộ lọc', function () { MB.tt.loc18 = chep(LOC_MD); MB.dong(); veLai(); }]
      ],
      sau: function (el) {
        var ipN = flCua(el, 'Nhóm công việc').querySelector('.ip'), ipL = flCua(el, 'Loại hoạt động').querySelector('.ip');
        ipN.addEventListener('mb-doi', function (e) {
          ipL.dataset.ds = JSON.stringify(['Tất cả'].concat(e.detail === 'Tất cả' ? [].concat.apply([], DS_NHOM.map(function (n) { return NHOM[n]; })) : NHOM[e.detail]));
          datGt(ipL, 'Tất cả');
        });
      } });
  }

  /* ---------- Màn danh sách (MH01) ---------- */
  function veDs(tt) {
    var l = loc(tt), tat = ds(tt), kq = tat.filter(function (r) { return khop(r, l); }).sort(sapXep), c = moTaLoc(l);
    var dem = function (f) { return tat.filter(f).length; };
    return khung({ nav: nav({ tieuDe: 'Hợp tác quốc tế, cải cách', lui: 'Nghiệp vụ', phai: niLop(ni('fa-plus'), 'ni-them') + niLop(nutLoc(), 'ni-loc') }),
      body: '<div style="height:4px"></div>' +
        oSo([['Đang thực hiện', dem(function (r) { return r.tt === 'Đang thực hiện'; }), '#2563EB'], ['Quá hạn', dem(function (r) { return thoiHan(r) === 'Quá hạn'; }), '#DC2626'],
          ['Chưa thực hiện', dem(function (r) { return r.tt === 'Chưa thực hiện'; }), '#6B7280'], ['Đã hoàn thành', dem(function (r) { return r.tt === 'Đã hoàn thành'; }), '#059669']]) +
        tim('Nhập mã hồ sơ hoặc tên công việc') + chipsCuon(['Tất cả'].concat(DS_NHOM), Math.max(0, ['Tất cả'].concat(DS_NHOM).indexOf(l.nhom))) +
        (c.length ? ghiNho('<i class="fa-solid fa-filter"></i> Đang lọc: ' + c.join('; ') + ' · <span class="lk">Xóa bộ lọc</span>') : '') +
        '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + kq.length + '</b> công việc</span><span class="lk"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</span></div>' +
        (kq.length ? kq.map(theCv).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function apNhanh(i) {
    var l = chep(LOC_MD);
    if (i === 0) l.tt = 'Đang thực hiện'; else if (i === 1) l.han = 'Quá hạn'; else if (i === 2) l.tt = 'Chưa thực hiện'; else l.tt = 'Đã hoàn thành';
    MB.tt.loc18 = l; veLai();
  }

  /* ---------- Màn chi tiết (MH03) ---------- */
  function veCt(tt) {
    var r = cv(tt), th = thoiHan(r);
    var menu = r.tt === 'Chưa thực hiện' ? niLop(nutThem(), 'ni-menu') : '';
    return khung({ nav: nav({ tieuDe: 'Chi tiết công việc', lui: 'Danh sách', phai: menu }),
      body: dauTT(r.tt, r.ma, r.ten, r.tt === 'Đã hoàn thành' ? 'fa-circle-check' : r.tt === 'Hủy' ? 'fa-ban' : 'fa-handshake') +
        (th ? '<div style="margin:8px 0 2px">Tình hình thời hạn: ' + nhan(th) + (th === 'Quá hạn' && r.tt !== 'Đã hoàn thành' ? ' <span class="hs-p" style="color:var(--red);font-weight:700">Quá hạn ' + cach(r.han, NAY) + ' ngày</span>' : '') + '</div>' : '') +
        (r.tt === 'Hủy' ? ghiNho('<i class="fa-solid fa-lock"></i> Hồ sơ đã hủy, không cập nhật được.') : '') +
        muc('Thông tin công việc', 'fa-circle-info') +
        nhom('', [kv('Mã hồ sơ', r.ma), kv('Nhóm công việc', r.nhom), kv('Loại hoạt động', r.loai), kv('Cơ quan, tổ chức phối hợp', r.phoiHop || '--')]) +
        '<div style="height:10px"></div>' + doan('Nội dung công việc', r.noiDung) +
        muc('Phân công, thời hạn và kinh phí', 'fa-user-clock') +
        nhom('', [kv('Đơn vị chủ trì', r.donVi), kv('Cán bộ phụ trách', r.canBo), kv('Ngày bắt đầu', r.batDau), kv('Hạn hoàn thành', r.han),
          kv('Kinh phí thực hiện (triệu đồng)', tien(r.kinhPhi)), kv('Nguồn kinh phí', r.nguonKP || '--')]) +
        muc('Tiến độ và kết quả', 'fa-list-check') +
        nhom('', [kv('Trạng thái', nhan(r.tt)), kv('Ngày hoàn thành', r.ngayHT || '--'), kv('Tình hình thời hạn', th ? nhan(th) : '--')]) +
        '<div style="height:10px"></div>' + doan('Kết quả thực hiện', r.ketQua) + doan('Ghi chú', r.ghiChu) + (r.tt === 'Hủy' ? doan('Lý do hủy', r.lyDoHuy) : '') +
        muc('Tài liệu đính kèm', 'fa-paperclip') + (r.tep.length ? khoiTep(r.tep, 'Tài liệu đính kèm', { chiXem: 1, anNhan: 1 }) : '<div class="hs-p">--</div>') +
        muc('Thông tin hệ thống', 'fa-clock-rotate-left') +
        nhom('', [kv('Người tạo', r.nguoiTao), kv('Thời điểm tạo', r.tgTao), kv('Người cập nhật gần nhất', r.nguoiSua), kv('Thời điểm cập nhật gần nhất', r.tgSua)]),
      duoi: btn('Đóng', 't') + (r.tt === 'Hủy' ? '' : btn('Cập nhật', 'f', 'fa-pen')) });
  }
  function xoaCv() {
    var r = cv(MB.tt);
    MB.hoi('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa bản ghi ' + r.ma + ' không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
      MB.tt.ds18 = ds(MB.tt).filter(function (x) { return x.ma !== r.ma; }); MB.tt.cv18 = null;
      MB.di('II.18-01', -1); MB.bao('Xóa bản ghi thành công.');
    }]]);
  }
  function menuCt() { MB.hanhDong(cv(MB.tt).ma, [['Xóa công việc', 'fa-trash', xoaCv, 'do']]); }

  /* ---------- Màn thêm mới, cập nhật (MH02) ---------- */
  function veForm(tt, sua) {
    if (sua && !tt.cv18) tt.cv18 = 'CCHC-2026-0014';
    var r = sua ? cv(tt) : { ma: '', ten: '', nhom: '', loai: '', phoiHop: '', noiDung: '', donVi: '', canBo: '', batDau: '', han: '', kinhPhi: '', nguonKP: '', tt: 'Chưa thực hiện', ngayHT: '', ketQua: '', lyDoHuy: '', ghiChu: '', tep: [], nguoiTao: CAN_BO, tgTao: '' };
    var ht = r.tt === 'Đã hoàn thành';
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật công việc' : 'Thêm mới công việc', lui: sua ? 'Chi tiết' : 'Danh sách' }),
      body: '<div style="height:8px"></div>' + nhom('Thông tin hệ thống', [kv('Mã hồ sơ', sua ? r.ma : 'Tự sinh sau khi lưu'), kv('Người tạo', r.nguoiTao), kv('Thời điểm tạo', sua ? r.tgTao : 'Tự sinh sau khi lưu'), kv('Trạng thái hiện tại', nhan(r.tt))]) +
        muc('Thông tin công việc', 'fa-circle-info') +
        truong('Tên công việc', r.ten, { bb: 1, cao: 1, ph: 'Nhập tên công việc' }) +
        truong('Nhóm công việc', r.nhom, { bb: 1, ds: DS_NHOM, ph: 'Chọn nhóm công việc' }) +
        truong('Loại hoạt động', r.loai, { bb: 1, ds: r.nhom ? NHOM[r.nhom] : [], ph: r.nhom ? 'Chọn loại hoạt động' : 'Chọn nhóm công việc trước' }) +
        truong('Cơ quan, tổ chức phối hợp', r.phoiHop, { ph: 'Nhập cơ quan, tổ chức phối hợp' }) +
        truong('Nội dung công việc', r.noiDung, { cao: 1, ph: 'Nhập nội dung công việc' }) +
        muc('Phân công và thời hạn', 'fa-user-clock') +
        truong('Đơn vị chủ trì', r.donVi, { bb: 1, ds: DS_DV, nguon: 'Quản lý cơ cấu tổ chức', ph: 'Chọn đơn vị' }) +
        truong('Cán bộ phụ trách', r.canBo, { bb: 1, ds: r.donVi ? DON_VI[r.donVi] : [], ph: r.donVi ? 'Chọn cán bộ' : 'Chọn đơn vị chủ trì trước' }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Ngày bắt đầu', r.batDau, { bb: 1, ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Hạn hoàn thành', r.han, { bb: 1, ngay: 1 }) + '</div></div>' +
        muc('Kinh phí', 'fa-coins') +
        truong('Kinh phí thực hiện (triệu đồng)', r.kinhPhi, { so: 1, ph: 'Nhập số tiền, đơn vị triệu đồng' }) +
        truong('Nguồn kinh phí', r.nguonKP, { ds: NGUON_KP, ph: 'Chọn nguồn kinh phí' }) +
        muc('Tiến độ và kết quả', 'fa-list-check') +
        truong('Trạng thái', r.tt, { bb: 1, ds: sua ? TT : TT.slice(0, 3) }) +
        anNeu(truong('Ngày hoàn thành', r.ngayHT, { bb: 1, ngay: 1 }), !ht) +
        truong('Kết quả thực hiện', r.ketQua, { bb: ht, cao: 1, ph: 'Nhập kết quả thực hiện' }) +
        anNeu(truong('Lý do hủy', r.lyDoHuy, { bb: 1, cao: 1, ph: 'Nhập lý do hủy' }), r.tt !== 'Hủy') +
        truong('Ghi chú', r.ghiChu, { cao: 1, ph: 'Nhập ghi chú' }) +
        muc('Tài liệu đính kèm', 'fa-paperclip') +
        khoiTep(r.tep, 'Tài liệu đính kèm', { anNhan: 1, ghi:'Định dạng: pdf, doc, docx, xls, xlsx, jpg, png. Dung lượng tối đa 50 MB mỗi tệp.' }),
      duoi: btn('Hủy bỏ', 't') + btn('Lưu', 'f', 'fa-floppy-disk') });
  }
  function sauForm(scr) {
    MB.tt.daDoi18 = 0;
    scr.addEventListener('input', function () { MB.tt.daDoi18 = 1; });
    scr.addEventListener('mb-doi', function (e) {
      MB.tt.daDoi18 = 1;
      var fl = e.target.closest ? e.target.closest('.fl') : null, n = fl && fl.querySelector('.fl-n') ? fl.querySelector('.fl-n').firstChild.textContent.trim() : '';
      if (n === 'Nhóm công việc') { var ipL = flCua(scr, 'Loại hoạt động').querySelector('.ip'); ipL.dataset.ds = JSON.stringify(NHOM[e.detail] || []); datPh(ipL, 'Chọn loại hoạt động'); }
      if (n === 'Đơn vị chủ trì') { var ipC = flCua(scr, 'Cán bộ phụ trách').querySelector('.ip'); ipC.dataset.ds = JSON.stringify(DON_VI[e.detail] || []); datPh(ipC, 'Chọn cán bộ'); }
      if (n === 'Trạng thái') theoTrangThai(scr);
    });
  }
  function theoTrangThai(scr) {
    var v = doc(scr, 'Trạng thái'), ht = v === 'Đã hoàn thành';
    hienFl(scr, 'Ngày hoàn thành', ht);
    if (ht && !doc(scr, 'Ngày hoàn thành')) datGt(flCua(scr, 'Ngày hoàn thành').querySelector('.ip'), NAY);
    sao(scr, 'Kết quả thực hiện', ht);
    if (!ht) { var f = flCua(scr, 'Kết quả thực hiện'), e = f.querySelector('.er'); if (e) e.remove(); f.querySelector('.ip').classList.remove('err'); }
    hienFl(scr, 'Lý do hủy', v === 'Hủy');
  }
  function luu(sua) {
    var scr = MB.scr(); xoaLoi(scr);
    var ok = MB.kiem();
    function sai(n, c) { ok = false; loi(scr, n, c); }
    var kp = doc(scr, 'Kinh phí thực hiện (triệu đồng)').replace(/\./g, ''), bd = doc(scr, 'Ngày bắt đầu'), han = doc(scr, 'Hạn hoàn thành'), t = doc(scr, 'Trạng thái'), ht = doc(scr, 'Ngày hoàn thành');
    if (kp && !/^-?\d+$/.test(kp)) sai('Kinh phí thực hiện (triệu đồng)', 'Chỉ được nhập số nguyên.');
    else if (kp && +kp < 0) sai('Kinh phí thực hiện (triệu đồng)', 'Kinh phí thực hiện không được nhỏ hơn 0.');
    if (bd && han && ngay(han) < ngay(bd)) sai('Hạn hoàn thành', 'Hạn hoàn thành không được nhỏ hơn Ngày bắt đầu.');
    if (t === 'Đã hoàn thành' && ht) {
      if (ngay(ht) > ngay(NAY)) sai('Ngày hoàn thành', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
      else if (bd && ngay(ht) < ngay(bd)) sai('Ngày hoàn thành', 'Ngày hoàn thành không được nhỏ hơn Ngày bắt đầu.');
    }
    if (t === 'Đang thực hiện' && bd && ngay(bd) > ngay(NAY)) sai('Trạng thái', 'Chưa đến Ngày bắt đầu, không chọn được trạng thái Đang thực hiện.');
    if (!ok) { cuonLoi(scr); return; }
    var r = sua ? cv(MB.tt) : { nguoiTao: CAN_BO, tgTao: NAY + ' ' + GIO };
    r.ten = doc(scr, 'Tên công việc'); r.nhom = doc(scr, 'Nhóm công việc'); r.loai = doc(scr, 'Loại hoạt động'); r.phoiHop = doc(scr, 'Cơ quan, tổ chức phối hợp');
    r.noiDung = doc(scr, 'Nội dung công việc'); r.donVi = doc(scr, 'Đơn vị chủ trì'); r.canBo = doc(scr, 'Cán bộ phụ trách'); r.batDau = bd; r.han = han;
    r.kinhPhi = kp; r.nguonKP = doc(scr, 'Nguồn kinh phí'); r.tt = t; r.ngayHT = t === 'Đã hoàn thành' ? ht : ''; r.ketQua = doc(scr, 'Kết quả thực hiện');
    r.lyDoHuy = t === 'Hủy' ? doc(scr, 'Lý do hủy') : ''; r.ghiChu = doc(scr, 'Ghi chú'); r.tep = tepTrenMan(scr); r.nguoiSua = CAN_BO; r.tgSua = NAY + ' ' + GIO;
    if (!sua) {
      ds(MB.tt);
      var k = TIEN_TO[r.nhom] + '-' + bd.slice(6); MB.tt.soMa18[k] = (MB.tt.soMa18[k] || 0) + 1;
      r.ma = k + '-' + ('000' + MB.tt.soMa18[k]).slice(-4); MB.tt.ds18.push(r);
    }
    MB.tt.cv18 = r.ma; MB.xoaGt();
    MB.lui(); MB.di('II.18-02');
    MB.bao(sua ? 'Cập nhật dữ liệu thành công.' : 'Thêm mới thành công.');
  }
  function huyBo() {
    if (!MB.tt.daDoi18) { MB.lui(); return; }
    MB.hoi('Xác nhận hủy bỏ', 'Dữ liệu vừa nhập chưa được lưu. Bạn có chắc chắn muốn hủy bỏ không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () { MB.xoaGt(); MB.lui(); }]]);
  }

  MB.phan({
    ma: 'II.18', ten: 'Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp',
    uc: [['UC390', 'Nhập thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ'],
      ['UC391', 'Tra cứu thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ']],
    nguon: ['SRS Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp (SRS_Quan_ly_hop_tac_quoc_te_cai_cach.md, MH01 đến MH03)', 'Website quản trị: quan_ly_hop_tac_va_cong_tac_khac.html'],
    ghi: ['Lối vào II.18-01 mở từ màn Nghiệp vụ (TC-04). Dữ liệu mẫu tính tại ngày hiện tại 22/12/2026; cán bộ đăng nhập là Nguyễn Thị Thu Trang, Phòng Nghiệp vụ 1.',
      'Mobile thay lưới nhiều cột bằng thẻ công việc có vạch màu theo trạng thái; bộ lọc 8 tiêu chí đặt trong bảng trượt; lọc nhanh theo Nhóm công việc bằng nút chọn nhanh và 4 ô số liệu.',
      'Thao tác Cập nhật, Xóa của cột Thao tác (Website) chuyển vào màn chi tiết (nút Cập nhật và menu ⋯).',
      'Cần BA xác nhận: Lãnh đạo Cục, Lãnh đạo đơn vị chỉ được xem, tra cứu, kết xuất. Danh sách tính năng Mobile chỉ ghi Cán bộ nghiệp vụ dùng phần này; nếu Lãnh đạo dùng ứng dụng thì ẩn nút thêm mới, Cập nhật, menu ⋯.',
      'Đề xuất cho người phụ trách khung: hàm mauTag() chưa có màu cho «Chưa thực hiện», «Đã hoàn thành» (chữ h thường), «Hủy», «Quá hạn»; phần này dùng bảng màu cục bộ theo SRS.'],
    man: [
      { ma: 'II.18-01', ten: 'Danh sách tra cứu công việc', uc: 'UC391', cha: 'TC-04',
        ghi: ['Căn cứ: SRS MH01. Mặc định lọc Ngày bắt đầu trong năm hiện tại (01/01/2026 - 31/12/2026), sắp xếp Ngày bắt đầu giảm dần, cùng ngày thì Mã hồ sơ giảm dần.',
          'Bộ lọc (nút phễu): Từ khóa, Nhóm công việc, Loại hoạt động (đổi theo nhóm), Trạng thái, Đơn vị chủ trì, Tình hình thời hạn, Ngày bắt đầu từ ngày, đến ngày. Từ ngày lớn hơn Đến ngày: [MSG-ERR-VAL-007] dưới ô. Không có kết quả: [MSG-INF-SYS-001] trong danh sách và dạng thông báo nhanh (TH3).',
          'Thẻ công việc: dòng «Phối hợp», nhóm và loại hoạt động, đơn vị chủ trì và cán bộ phụ trách, ngày bắt đầu và hạn; quá hạn có dòng đỏ «Quá hạn n ngày»; đã hoàn thành có «Ngày hoàn thành ... (quá hạn)» khi hoàn thành sau hạn (Quy tắc chung số 5).',
          'Kết xuất Excel theo [BR-EXP-040]: danh sách rỗng báo [MSG-WRN-SYS-001]; thành công báo [MSG-SUC-SYS-005] rồi mở bảng chia sẻ tệp DS_Hop_tac_quoc_te_cai_cach_22122026.xlsx.',
          'Ô số liệu bổ sung cho mobile: chạm để lọc nhanh theo Trạng thái hoặc Tình hình thời hạn.'],
        ve: veDs,
        bam: [
          ['.ni-them', null, function () { MB.xoaGt('II.18-03'); MB.di('II.18-03'); }, 'Nút «+» Thêm mới', 'II.18-03 Thêm mới công việc'],
          ['.ni-loc', null, moLoc, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.tile', '?', function (el, i) { apNhanh(i); }, 'Ô số liệu', 'lọc nhanh danh sách'],
          ['.card.vien', '?', function (el) { MB.tt.cv18 = el.dataset.ma; MB.di('II.18-02'); }, 'Thẻ công việc', 'II.18-02 Chi tiết công việc'],
          ['.lk', '?~Kết xuất Excel', function () { var l = loc(MB.tt); xuatExcel('DS_Hop_tac_quoc_te_cai_cach_22122026.xlsx', ds(MB.tt).filter(function (r) { return khop(r, l); }).length); }, '«Kết xuất Excel»', 'tải tệp Excel, mở bảng chia sẻ'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.loc18 = chep(LOC_MD); veLai(); }, '«Xóa bộ lọc»', 'đặt lại bộ lọc mặc định']
        ],
        sau: function (scr) {
          var c = scr.querySelector('.chips');
          c.addEventListener('mb-doi', function (e) { var l = loc(MB.tt); l.nhom = ['Tất cả'].concat(DS_NHOM)[e.detail]; l.loai = 'Tất cả'; veLai(); });
        } },

      { ma: 'II.18-02', ten: 'Xem chi tiết công việc', uc: 'UC391, UC390', cha: 'II.18-01',
        ghi: ['Căn cứ: SRS MH03. Chỉ xem. Giá trị trống hiển thị «--». Tình hình thời hạn: Trong hạn (xanh), Quá hạn (đỏ); công việc Hủy không có tình hình thời hạn.',
          'Khối Tài liệu đính kèm: chạm tệp để xem trước; nút chia sẻ trong màn xem tệp dùng để lưu về máy (tương ứng «Tải file» của Website).',
          'Nút «Cập nhật» mở II.18-04. Công việc «Hủy»: không có nút Cập nhật, hiện dòng «Hồ sơ đã hủy, không cập nhật được.» (TH1).',
          'Menu ⋯ chỉ có khi trạng thái là Chưa thực hiện, gồm «Xóa công việc» (MH01 chức năng 9). Xóa hỏi [MSG-CFM-SYS-001], đồng ý thì báo [MSG-SUC-SYS-006] và về danh sách.',
          'Thông tin hệ thống: Người tạo, Thời điểm tạo, Người cập nhật gần nhất, Thời điểm cập nhật gần nhất (Quy tắc chung số 8).'],
        ve: veCt,
        bam: [
          ['.btn', 'Đóng', 'lui', '«Đóng»'],
          ['.btn', '?Cập nhật', 'II.18-04', '«Cập nhật»'],
          ['.ni-menu', '?', menuCt, 'Menu ⋯ (chỉ khi Chưa thực hiện)', 'Xóa công việc']
        ] },

      { ma: 'II.18-03', ten: 'Thêm mới công việc', uc: 'UC390', cha: 'II.18-01',
        ghi: ['Căn cứ: SRS MH02 chế độ thêm mới. Mã hồ sơ ghi «Tự sinh sau khi lưu»; sinh theo <Tiền tố>-<năm của Ngày bắt đầu>-<số thứ tự 4 chữ số>, tiền tố HTQT, CCHC, CCTP theo nhóm (Quy tắc chung số 2, 3).',
          'Loại hoạt động nạp theo Nhóm công việc; Cán bộ phụ trách nạp theo Đơn vị chủ trì. Đổi nhóm hoặc đơn vị thì ô phụ thuộc về trống.',
          'Trạng thái khi thêm mới: Chưa thực hiện, Đang thực hiện, Đã hoàn thành. Chọn Đã hoàn thành: hiện Ngày hoàn thành (điền sẵn ngày hiện tại), Kết quả thực hiện thành bắt buộc.',
          'Lưu: thiếu trường bắt buộc [MSG-ERR-VAL-001] (TH1); kinh phí không phải số nguyên «Chỉ được nhập số nguyên.», nhỏ hơn 0 «Kinh phí thực hiện không được nhỏ hơn 0.» (TH3); hạn trước ngày bắt đầu (TH4); Ngày hoàn thành sau ngày hiện tại [MSG-ERR-VAL-008] (TH5) hoặc trước ngày bắt đầu (TH6); Đang thực hiện khi chưa tới ngày bắt đầu (TH7).',
          'Thành công: «Thêm mới thành công.» rồi mở màn chi tiết của công việc vừa lưu. Hủy bỏ khi đã nhập dữ liệu: hỏi «Xác nhận hủy bỏ».',
          'Tài liệu đính kèm: có nút Chụp ảnh của máy để chụp văn bản giấy; định dạng, dung lượng theo Quy tắc chung số 7.'],
        ve: function (tt) { return veForm(tt, false); },
        bam: [['.btn', 'Lưu', function () { luu(false); }, '«Lưu»', 'kiểm tra, lưu rồi mở II.18-02'], ['.btn', 'Hủy bỏ', huyBo, '«Hủy bỏ»', 'hỏi xác nhận khi đã nhập dữ liệu']],
        sau: sauForm },

      { ma: 'II.18-04', ten: 'Cập nhật công việc', uc: 'UC390', cha: 'II.18-02',
        ghi: ['Căn cứ: SRS MH02 chế độ cập nhật (ảnh minh họa công việc Đã hoàn thành). Mã hồ sơ giữ nguyên kể cả khi đổi nhóm hoặc Ngày bắt đầu.',
          'Trạng thái có thêm «Hủy»: chọn Hủy thì hiện Lý do hủy (bắt buộc). Chuyển khỏi Đã hoàn thành thì Hệ thống xóa Ngày hoàn thành đã lưu (Quy tắc chung số 4).',
          'Thành công: [MSG-SUC-SYS-002] rồi quay lại màn chi tiết; Thông tin hệ thống ghi người cập nhật, thời điểm cập nhật.'],
        ve: function (tt) { return veForm(tt, true); },
        bam: [['.btn', 'Lưu', function () { luu(true); }, '«Lưu»', 'kiểm tra, lưu rồi về II.18-02'], ['.btn', 'Hủy bỏ', huyBo, '«Hủy bỏ»', 'hỏi xác nhận khi đã sửa dữ liệu']],
        sau: sauForm }
    ]
  });
})();
