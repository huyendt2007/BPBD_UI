/* Phần II.19 Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Ứng dụng Cán bộ.
   Căn cứ: SRS Quản lý thực hiện theo phân công của lãnh đạo đơn vị (SRS_Quan_ly_cong_tac_khac_phan_cong.md, MH01 đến MH03);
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
  var VB = 'Giao theo văn bản chỉ đạo';
  var NGUON = [VB, 'Giao tại cuộc họp', 'Giao trực tiếp'];
  var TIEN_TO = { 'Giao theo văn bản chỉ đạo': 'PC-VB', 'Giao tại cuộc họp': 'PC-CH', 'Giao trực tiếp': 'PC-TT' };
  var LANH_DAO = ['Cục trưởng', 'Phó Cục trưởng phụ trách'];
  var TT = ['Chưa thực hiện', 'Đang thực hiện', 'Đã hoàn thành', 'Hủy'];
  /* Đơn vị, cán bộ: giá trị mẫu, lấy từ chức năng Quản lý cơ cấu tổ chức */
  var DON_VI = {
    'Văn phòng Cục': ['Lê Thị Hồng Nhung', 'Vũ Đức Anh'],
    'Phòng Nghiệp vụ 1': ['Nguyễn Thị Thu Trang', 'Phạm Quang Minh'],
    'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội': ['Hoàng Văn Sơn', 'Đặng Thị Lan Anh'],
    'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh': ['Bùi Thanh Tùng', 'Trịnh Minh Châu']
  };
  var DS_DV = Object.keys(DON_VI);
  var DU_LIEU = [
    { ma: 'PC-CH-2026-0018', ten: 'Chuẩn bị nội dung làm việc với Ngân hàng Nhà nước Việt Nam về chia sẻ dữ liệu đăng ký biện pháp bảo đảm', nguon: 'Giao tại cuộc họp', lanhDao: 'Cục trưởng', soVb: '', ngayVb: '',
      noiDung: 'Chuẩn bị đề cương làm việc, số liệu tra cứu thông tin về biện pháp bảo đảm của các tổ chức tín dụng năm 2026 và đề xuất phương án kết nối, chia sẻ dữ liệu.', donVi: 'Văn phòng Cục', canBo: 'Vũ Đức Anh',
      ngayGiao: '18/12/2026', han: '15/01/2027', tt: 'Chưa thực hiện', ngayHT: '', ketQua: '', lyDoHuy: '', ghiChu: '', tep: [],
      nguoiTao: 'Vũ Đức Anh', tgTao: '18/12/2026 15:30', nguoiSua: 'Vũ Đức Anh', tgSua: '18/12/2026 15:30' },
    { ma: 'PC-TT-2026-0009', ten: 'Rà soát số liệu đăng ký biện pháp bảo đảm năm 2026 phục vụ báo cáo tổng kết', nguon: 'Giao trực tiếp', lanhDao: 'Phó Cục trưởng phụ trách', soVb: '', ngayVb: '',
      noiDung: 'Đối chiếu số liệu đăng ký, cung cấp thông tin của Trung tâm năm 2026 giữa sổ theo dõi và Hệ thống đăng ký trực tuyến; báo cáo các trường hợp chênh lệch.', donVi: 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội', canBo: 'Hoàng Văn Sơn',
      ngayGiao: '10/12/2026', han: '31/12/2026', tt: 'Đang thực hiện', ngayHT: '', ketQua: 'Đã đối chiếu số liệu từ tháng 01 đến tháng 10 năm 2026.', lyDoHuy: '', ghiChu: '',
      tep: [['Bang_doi_chieu_so_lieu_2026.xlsx', '214 KB']], nguoiTao: 'Hoàng Văn Sơn', tgTao: '10/12/2026 08:20', nguoiSua: 'Hoàng Văn Sơn', tgSua: '19/12/2026 17:05' },
    { ma: 'PC-VB-2026-0032', ten: 'Chuẩn bị báo cáo phục vụ Đoàn giám sát về thi hành pháp luật đăng ký biện pháp bảo đảm', nguon: VB, lanhDao: 'Phó Cục trưởng phụ trách', soVb: '845/PGV-ĐKGDBĐ', ngayVb: '01/12/2026',
      noiDung: 'Xây dựng báo cáo tình hình thi hành pháp luật về đăng ký biện pháp bảo đảm giai đoạn 2022 - 2026, kèm phụ lục số liệu theo từng Trung tâm.\nGửi dự thảo báo cáo cho Lãnh đạo Cục cho ý kiến trước ngày 20/12/2026.', donVi: 'Phòng Nghiệp vụ 1', canBo: 'Nguyễn Thị Thu Trang',
      ngayGiao: '02/12/2026', han: '20/12/2026', tt: 'Đang thực hiện', ngayHT: '', ketQua: 'Đã hoàn thành dự thảo phần đánh giá chung; đang tổng hợp phụ lục số liệu.', lyDoHuy: '', ghiChu: 'Chờ số liệu của Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh.',
      tep: [['Phieu_giao_viec_845.pdf', '312 KB'], ['Du_thao_bao_cao_giam_sat.docx', '540 KB']], nguoiTao: 'Nguyễn Thị Thu Trang', tgTao: '02/12/2026 10:12', nguoiSua: 'Nguyễn Thị Thu Trang', tgSua: '19/12/2026 16:48' },
    { ma: 'PC-VB-2026-0029', ten: 'Góp ý dự thảo quy trình nội bộ tiếp nhận hồ sơ đăng ký trực tuyến', nguon: VB, lanhDao: 'Cục trưởng', soVb: '790/PGV-ĐKGDBĐ', ngayVb: '10/11/2026',
      noiDung: 'Nghiên cứu, góp ý dự thảo quy trình nội bộ tiếp nhận, giải quyết hồ sơ đăng ký trực tuyến tại các Trung tâm.', donVi: 'Phòng Nghiệp vụ 1', canBo: 'Phạm Quang Minh',
      ngayGiao: '11/11/2026', han: '30/11/2026', tt: 'Đã hoàn thành', ngayHT: '27/11/2026', ketQua: 'Đã gửi văn bản góp ý 12 nội dung; Văn phòng Cục đã tiếp thu và hoàn thiện dự thảo.', lyDoHuy: '', ghiChu: '',
      tep: [['Van_ban_gop_y_quy_trinh.pdf', '268 KB']], nguoiTao: 'Phạm Quang Minh', tgTao: '11/11/2026 09:00', nguoiSua: 'Phạm Quang Minh', tgSua: '27/11/2026 16:30' },
    { ma: 'PC-CH-2026-0015', ten: 'Chuẩn bị tài liệu hội nghị trực tuyến với các Trung tâm về đăng ký trực tuyến', nguon: 'Giao tại cuộc họp', lanhDao: 'Phó Cục trưởng phụ trách', soVb: '', ngayVb: '',
      noiDung: 'Chuẩn bị tài liệu, chương trình hội nghị trực tuyến trao đổi vướng mắc trong đăng ký trực tuyến.', donVi: 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh', canBo: 'Bùi Thanh Tùng',
      ngayGiao: '05/11/2026', han: '25/11/2026', tt: 'Hủy', ngayHT: '', ketQua: '', lyDoHuy: 'Lãnh đạo Cục quyết định lồng ghép nội dung vào hội nghị tổng kết năm 2026.', ghiChu: '',
      tep: [], nguoiTao: 'Bùi Thanh Tùng', tgTao: '05/11/2026 14:10', nguoiSua: 'Bùi Thanh Tùng', tgSua: '16/11/2026 10:25' },
    { ma: 'PC-TT-2026-0008', ten: 'Tổng hợp ý kiến của các Trung tâm về mẫu phiếu yêu cầu đăng ký', nguon: 'Giao trực tiếp', lanhDao: 'Cục trưởng', soVb: '', ngayVb: '',
      noiDung: 'Tổng hợp ý kiến của các Trung tâm về các mẫu phiếu yêu cầu đăng ký đang sử dụng.', donVi: 'Văn phòng Cục', canBo: 'Lê Thị Hồng Nhung',
      ngayGiao: '20/10/2026', han: '05/11/2026', tt: 'Đã hoàn thành', ngayHT: '10/11/2026', ketQua: 'Đã tổng hợp 27 ý kiến và báo cáo Cục trưởng.', lyDoHuy: '', ghiChu: '',
      tep: [['Bao_cao_tong_hop_y_kien.docx', '196 KB']], nguoiTao: 'Lê Thị Hồng Nhung', tgTao: '20/10/2026 09:40', nguoiSua: 'Lê Thị Hồng Nhung', tgSua: '10/11/2026 15:15' }
  ];
  var SO_MA = { 'PC-VB-2026': 32, 'PC-CH-2026': 18, 'PC-TT-2026': 9 };
  var LOC_MD = { tuKhoa: '', nguon: 'Tất cả', lanhDao: 'Tất cả', tt: 'Tất cả', donVi: 'Tất cả', han: 'Tất cả', tu: '01/01/2026', den: '31/12/2026' };

  function ds(tt) { if (!tt.ds19) { tt.ds19 = chep(DU_LIEU); tt.soMa19 = chep(SO_MA); } return tt.ds19; }
  function loc(tt) { if (!tt.loc19) tt.loc19 = chep(LOC_MD); return tt.loc19; }
  function nv(tt) { var l = ds(tt), m = tt.nv19 || 'PC-VB-2026-0032'; for (var i = 0; i < l.length; i++) if (l[i].ma === m) return l[i]; return l[0]; }
  /* Tình hình thời hạn (Quy tắc chung số 5), tính tại ngày hiện tại 22/12/2026 */
  function thoiHan(r) {
    if (r.tt === 'Hủy') return '';
    if (r.tt === 'Đã hoàn thành') return ngay(r.ngayHT) > ngay(r.han) ? 'Quá hạn' : 'Trong hạn';
    return ngay(r.han) < ngay(NAY) ? 'Quá hạn' : 'Trong hạn';
  }
  function khop(r, l) {
    var q = (l.tuKhoa || '').toLowerCase();
    if (q && (r.ma + ' ' + r.ten).toLowerCase().indexOf(q) < 0) return false;
    if (l.nguon !== 'Tất cả' && r.nguon !== l.nguon) return false;
    if (l.lanhDao !== 'Tất cả' && r.lanhDao !== l.lanhDao) return false;
    if (l.tt !== 'Tất cả' && r.tt !== l.tt) return false;
    if (l.donVi !== 'Tất cả' && r.donVi !== l.donVi) return false;
    if (l.han !== 'Tất cả' && thoiHan(r) !== l.han) return false;
    if (l.tu && ngay(r.ngayGiao) < ngay(l.tu)) return false;
    if (l.den && ngay(r.ngayGiao) > ngay(l.den)) return false;
    return true;
  }
  function sapXep(a, b) { return ngay(b.ngayGiao) - ngay(a.ngayGiao) || (a.ma < b.ma ? 1 : -1); }
  function theNv(r) {
    var m = mau(r.tt), th = thoiHan(r), h = '';
    if (th === 'Quá hạn' && r.tt !== 'Đã hoàn thành') h = '<div class="hs-p" style="color:var(--red);font-weight:700"><i class="fa-solid fa-triangle-exclamation"></i> Quá hạn ' + cach(r.han, NAY) + ' ngày</div>';
    if (r.tt === 'Đã hoàn thành') h = '<div class="hs-p">Ngày hoàn thành ' + r.ngayHT + (th === 'Quá hạn' ? ' (quá hạn)' : '') + '</div>';
    return '<div class="card vien v-' + m + '" data-ma="' + r.ma + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + nhan(r.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600">' + r.ten + '</div>' + (r.nguon === VB ? '<div class="hs-p">Văn bản số ' + r.soVb + ' ngày ' + r.ngayVb + '</div>' : '') +
      '<div class="hs-p"><i class="fa-solid fa-user-tie"></i> ' + r.nguon + ' · ' + r.lanhDao + '</div>' +
      '<div class="hs-p"><i class="fa-solid fa-building"></i> ' + r.donVi + ' · ' + r.canBo + '</div>' +
      '<div class="hs-p"><i class="fa-regular fa-calendar"></i> Giao ' + r.ngayGiao + ' · Hạn ' + r.han + '</div>' + h + '</div>';
  }
  function moTaLoc(l) {
    var c = [];
    if (l.tuKhoa) c.push('Từ khóa «' + l.tuKhoa + '»');
    ['lanhDao', 'tt', 'donVi', 'han'].forEach(function (k, i) { if (l[k] !== 'Tất cả') c.push(['Lãnh đạo giao việc', 'Trạng thái', 'Đơn vị thực hiện', 'Tình hình thời hạn'][i] + ' «' + l[k] + '»'); });
    if (l.tu !== LOC_MD.tu || l.den !== LOC_MD.den) c.push('Ngày giao nhiệm vụ ' + (l.tu || '...') + ' - ' + (l.den || '...'));
    return c;
  }
  function veLai() { MB.di('II.19-01', 0); }
  /* Bảng Bộ lọc tìm kiếm (khối I của MH01) */
  function moLoc() {
    var l = loc(MB.tt), d;
    d = MB.bang({ tieuDe: 'Bộ lọc tìm kiếm',
      noiDung: truong('Từ khóa', l.tuKhoa, { ph: 'Nhập mã hồ sơ hoặc tên nhiệm vụ...' }) +
        truong('Nguồn giao việc', l.nguon, { ds: ['Tất cả'].concat(NGUON) }) + truong('Lãnh đạo giao việc', l.lanhDao, { ds: ['Tất cả'].concat(LANH_DAO) }) +
        truong('Trạng thái', l.tt, { ds: ['Tất cả'].concat(TT) }) + truong('Đơn vị thực hiện', l.donVi, { ds: ['Tất cả'].concat(DS_DV), nguon: 'Quản lý cơ cấu tổ chức' }) +
        truong('Tình hình thời hạn', l.han, { ds: ['Tất cả', 'Trong hạn', 'Quá hạn'] }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Ngày giao nhiệm vụ từ ngày', l.tu, { ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Ngày giao nhiệm vụ đến ngày', l.den, { ngay: 1 }) + '</div></div>',
      duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f', 'fa-magnifying-glass'),
      bam: [
        ['.btn', 'Tìm kiếm', function () {
          var tu = doc(d, 'Ngày giao nhiệm vụ từ ngày'), den = doc(d, 'Ngày giao nhiệm vụ đến ngày');
          xoaLoi(d);
          if (tu && den && ngay(tu) > ngay(den)) { loi(d, 'Ngày giao nhiệm vụ từ ngày', 'Từ ngày không được lớn hơn Đến ngày'); return; }
          MB.tt.loc19 = { tuKhoa: doc(d, 'Từ khóa'), nguon: doc(d, 'Nguồn giao việc'), lanhDao: doc(d, 'Lãnh đạo giao việc'), tt: doc(d, 'Trạng thái'), donVi: doc(d, 'Đơn vị thực hiện'), han: doc(d, 'Tình hình thời hạn'), tu: tu, den: den };
          MB.dong(); veLai();
          if (!ds(MB.tt).filter(function (r) { return khop(r, MB.tt.loc19); }).length) MB.bao('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.');
        }],
        ['.btn', 'Xóa bộ lọc', function () { MB.tt.loc19 = chep(LOC_MD); MB.dong(); veLai(); }]
      ] });
  }

  /* ---------- Màn danh sách (MH01) ---------- */
  function veDs(tt) {
    var l = loc(tt), tat = ds(tt), kq = tat.filter(function (r) { return khop(r, l); }).sort(sapXep), c = moTaLoc(l);
    var dem = function (f) { return tat.filter(f).length; };
    return khung({ nav: nav({ tieuDe: 'Phân công của lãnh đạo', lui: 'Nghiệp vụ', phai: niLop(ni('fa-plus'), 'ni-them') + niLop(nutLoc(), 'ni-loc') }),
      body: '<div style="height:4px"></div>' +
        oSo([['Đang thực hiện', dem(function (r) { return r.tt === 'Đang thực hiện'; }), '#2563EB'], ['Quá hạn', dem(function (r) { return thoiHan(r) === 'Quá hạn'; }), '#DC2626'],
          ['Chưa thực hiện', dem(function (r) { return r.tt === 'Chưa thực hiện'; }), '#6B7280'], ['Đã hoàn thành', dem(function (r) { return r.tt === 'Đã hoàn thành'; }), '#059669']]) +
        tim('Nhập mã hồ sơ hoặc tên nhiệm vụ') + chipsCuon(['Tất cả'].concat(NGUON), Math.max(0, ['Tất cả'].concat(NGUON).indexOf(l.nguon))) +
        (c.length ? ghiNho('<i class="fa-solid fa-filter"></i> Đang lọc: ' + c.join('; ') + ' · <span class="lk">Xóa bộ lọc</span>') : '') +
        '<div class="hs-1" style="margin:4px 0 8px"><span class="hs-p">Tìm thấy <b>' + kq.length + '</b> nhiệm vụ</span><span class="lk"><i class="fa-solid fa-file-excel"></i> Kết xuất Excel</span></div>' +
        (kq.length ? kq.map(theNv).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-magnifying-glass')),
      tab: 2 });
  }
  function apNhanh(i) {
    var l = chep(LOC_MD);
    if (i === 0) l.tt = 'Đang thực hiện'; else if (i === 1) l.han = 'Quá hạn'; else if (i === 2) l.tt = 'Chưa thực hiện'; else l.tt = 'Đã hoàn thành';
    MB.tt.loc19 = l; veLai();
  }

  /* ---------- Màn chi tiết (MH03) ---------- */
  function veCt(tt) {
    var r = nv(tt), th = thoiHan(r), menu = r.tt === 'Hủy' ? '' : niLop(nutThem(), 'ni-menu');
    return khung({ nav: nav({ tieuDe: 'Chi tiết nhiệm vụ', lui: 'Danh sách', phai: menu }),
      body: dauTT(r.tt, r.ma, r.ten, r.tt === 'Đã hoàn thành' ? 'fa-circle-check' : r.tt === 'Hủy' ? 'fa-ban' : 'fa-list-check') +
        (th ? '<div style="margin:8px 0 2px">Tình hình thời hạn: ' + nhan(th) + (th === 'Quá hạn' && r.tt !== 'Đã hoàn thành' ? ' <span class="hs-p" style="color:var(--red);font-weight:700">Quá hạn ' + cach(r.han, NAY) + ' ngày</span>' : '') + '</div>' : '') +
        (r.tt === 'Hủy' ? ghiNho('<i class="fa-solid fa-lock"></i> Hồ sơ đã hủy, không cập nhật được.') : '') +
        muc('Thông tin nhiệm vụ', 'fa-circle-info') +
        nhom('', [kv('Mã hồ sơ', r.ma), kv('Nguồn giao việc', r.nguon), kv('Lãnh đạo giao việc', r.lanhDao)].concat(r.nguon === VB ? [kv('Số, ký hiệu văn bản chỉ đạo', r.soVb), kv('Ngày văn bản chỉ đạo', r.ngayVb)] : [])) +
        '<div style="height:10px"></div>' + doan('Nội dung nhiệm vụ', r.noiDung) +
        muc('Phân công và thời hạn', 'fa-user-clock') +
        nhom('', [kv('Đơn vị thực hiện', r.donVi), kv('Cán bộ phụ trách', r.canBo), kv('Ngày giao nhiệm vụ', r.ngayGiao), kv('Hạn hoàn thành', r.han)]) +
        muc('Tiến độ và kết quả', 'fa-list-check') +
        nhom('', [kv('Trạng thái', nhan(r.tt)), kv('Ngày hoàn thành', r.ngayHT || '--'), kv('Tình hình thời hạn', th ? nhan(th) : '--')]) +
        '<div style="height:10px"></div>' + doan('Kết quả thực hiện', r.ketQua) + doan('Ghi chú', r.ghiChu) + (r.tt === 'Hủy' ? doan('Lý do hủy', r.lyDoHuy) : '') +
        muc('Tài liệu đính kèm', 'fa-paperclip') + (r.tep.length ? khoiTep(r.tep, 'Tài liệu đính kèm', { chiXem: 1, anNhan: 1 }) : '<div class="hs-p">--</div>') +
        muc('Thông tin hệ thống', 'fa-clock-rotate-left') +
        nhom('', [kv('Người tạo', r.nguoiTao), kv('Thời điểm tạo', r.tgTao), kv('Người cập nhật gần nhất', r.nguoiSua), kv('Thời điểm cập nhật gần nhất', r.tgSua)]),
      duoi: btn('Đóng', 't') + (r.tt === 'Hủy' ? '' : btn('Cập nhật', 'f', 'fa-pen')) });
  }
  function xoaNv() {
    var r = nv(MB.tt);
    MB.hoi('Xác nhận xóa', 'Bạn có chắc chắn muốn xóa bản ghi ' + r.ma + ' không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () {
      MB.tt.ds19 = ds(MB.tt).filter(function (x) { return x.ma !== r.ma; }); MB.tt.nv19 = null;
      MB.di('II.19-01', -1); MB.bao('Xóa bản ghi thành công.');
    }]]);
  }
  /* Menu ⋯: thêm hạn vào lịch của máy (bổ sung cho mobile), xóa khi Chưa thực hiện */
  function menuCt() {
    var r = nv(MB.tt), m = [];
    if (r.tt !== 'Đã hoàn thành') m.push(['Thêm hạn hoàn thành vào lịch', 'fa-calendar-plus', function () { MB.bao('Đã thêm hạn hoàn thành ' + r.han + ' vào lịch của thiết bị.'); }]);
    if (r.tt === 'Chưa thực hiện') m.push(['Xóa nhiệm vụ', 'fa-trash', xoaNv, 'do']);
    if (!m.length) m.push(['Chia sẻ thông tin nhiệm vụ', 'fa-share-nodes', function () { MB.bao('Đã chia sẻ thông tin nhiệm vụ ' + r.ma + '.'); }]);
    MB.hanhDong(r.ma, m);
  }

  /* ---------- Màn thêm mới, cập nhật (MH02) ---------- */
  function veForm(tt, sua) {
    if (sua && !tt.nv19) tt.nv19 = 'PC-VB-2026-0032';
    var r = sua ? nv(tt) : { ma: '', ten: '', nguon: '', lanhDao: '', soVb: '', ngayVb: '', noiDung: '', donVi: '', canBo: '', ngayGiao: '', han: '', tt: 'Chưa thực hiện', ngayHT: '', ketQua: '', lyDoHuy: '', ghiChu: '', tep: [], nguoiTao: CAN_BO, tgTao: '' };
    var ht = r.tt === 'Đã hoàn thành', laVb = r.nguon === VB;
    return khung({ nav: nav({ tieuDe: sua ? 'Cập nhật nhiệm vụ' : 'Thêm mới nhiệm vụ', lui: sua ? 'Chi tiết' : 'Danh sách' }),
      body: '<div style="height:8px"></div>' + nhom('Thông tin hệ thống', [kv('Mã hồ sơ', sua ? r.ma : 'Tự sinh sau khi lưu'), kv('Người tạo', r.nguoiTao), kv('Thời điểm tạo', sua ? r.tgTao : 'Tự sinh sau khi lưu'), kv('Trạng thái hiện tại', nhan(r.tt))]) +
        muc('Thông tin nhiệm vụ', 'fa-circle-info') +
        truong('Tên nhiệm vụ', r.ten, { bb: 1, cao: 1, ph: 'Nhập tên nhiệm vụ' }) +
        truong('Nguồn giao việc', r.nguon, { bb: 1, ds: NGUON, ph: 'Chọn nguồn giao việc' }) +
        truong('Lãnh đạo giao việc', r.lanhDao, { bb: 1, ds: LANH_DAO, ph: 'Chọn lãnh đạo giao việc' }) +
        anNeu(truong('Số, ký hiệu văn bản chỉ đạo', r.soVb, { bb: 1, ph: 'Nhập số, ký hiệu văn bản' }), !laVb) +
        anNeu(truong('Ngày văn bản chỉ đạo', r.ngayVb, { bb: 1, ngay: 1 }), !laVb) +
        truong('Nội dung nhiệm vụ', r.noiDung, { bb: 1, cao: 1, ph: 'Nhập nội dung nhiệm vụ' }) +
        muc('Phân công và thời hạn', 'fa-user-clock') +
        truong('Đơn vị thực hiện', r.donVi, { bb: 1, ds: DS_DV, nguon: 'Quản lý cơ cấu tổ chức', ph: 'Chọn đơn vị' }) +
        truong('Cán bộ phụ trách', r.canBo, { bb: 1, ds: r.donVi ? DON_VI[r.donVi] : [], ph: r.donVi ? 'Chọn cán bộ' : 'Chọn đơn vị thực hiện trước' }) +
        '<div style="display:flex;gap:10px"><div style="flex:1;min-width:0">' + truong('Ngày giao nhiệm vụ', r.ngayGiao, { bb: 1, ngay: 1 }) + '</div><div style="flex:1;min-width:0">' + truong('Hạn hoàn thành', r.han, { bb: 1, ngay: 1 }) + '</div></div>' +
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
    MB.tt.daDoi19 = 0;
    scr.addEventListener('input', function () { MB.tt.daDoi19 = 1; });
    scr.addEventListener('mb-doi', function (e) {
      MB.tt.daDoi19 = 1;
      var fl = e.target.closest ? e.target.closest('.fl') : null, n = fl && fl.querySelector('.fl-n') ? fl.querySelector('.fl-n').firstChild.textContent.trim() : '';
      if (n === 'Nguồn giao việc') { hienFl(scr, 'Số, ký hiệu văn bản chỉ đạo', e.detail === VB); hienFl(scr, 'Ngày văn bản chỉ đạo', e.detail === VB); }
      if (n === 'Đơn vị thực hiện') { var ipC = flCua(scr, 'Cán bộ phụ trách').querySelector('.ip'); ipC.dataset.ds = JSON.stringify(DON_VI[e.detail] || []); datPh(ipC, 'Chọn cán bộ'); }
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
    var nguon = doc(scr, 'Nguồn giao việc'), giao = doc(scr, 'Ngày giao nhiệm vụ'), han = doc(scr, 'Hạn hoàn thành'), nvb = doc(scr, 'Ngày văn bản chỉ đạo'), t = doc(scr, 'Trạng thái'), ht = doc(scr, 'Ngày hoàn thành');
    if (giao && han && ngay(han) < ngay(giao)) sai('Hạn hoàn thành', 'Hạn hoàn thành không được nhỏ hơn Ngày giao nhiệm vụ.');
    if (giao && ngay(giao) > ngay(NAY)) sai('Ngày giao nhiệm vụ', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (nguon === VB && nvb && giao && ngay(nvb) > ngay(giao)) sai('Ngày văn bản chỉ đạo', 'Ngày văn bản chỉ đạo không được lớn hơn Ngày giao nhiệm vụ.');
    if (t === 'Đã hoàn thành' && ht) {
      if (ngay(ht) > ngay(NAY)) sai('Ngày hoàn thành', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
      else if (giao && ngay(ht) < ngay(giao)) sai('Ngày hoàn thành', 'Ngày hoàn thành không được nhỏ hơn Ngày giao nhiệm vụ.');
    }
    if (!ok) { cuonLoi(scr); return; }
    var r = sua ? nv(MB.tt) : { nguoiTao: CAN_BO, tgTao: NAY + ' ' + GIO };
    r.ten = doc(scr, 'Tên nhiệm vụ'); r.nguon = nguon; r.lanhDao = doc(scr, 'Lãnh đạo giao việc');
    r.soVb = nguon === VB ? doc(scr, 'Số, ký hiệu văn bản chỉ đạo') : ''; r.ngayVb = nguon === VB ? nvb : '';
    r.noiDung = doc(scr, 'Nội dung nhiệm vụ'); r.donVi = doc(scr, 'Đơn vị thực hiện'); r.canBo = doc(scr, 'Cán bộ phụ trách'); r.ngayGiao = giao; r.han = han;
    r.tt = t; r.ngayHT = t === 'Đã hoàn thành' ? ht : ''; r.ketQua = doc(scr, 'Kết quả thực hiện');
    r.lyDoHuy = t === 'Hủy' ? doc(scr, 'Lý do hủy') : ''; r.ghiChu = doc(scr, 'Ghi chú'); r.tep = tepTrenMan(scr); r.nguoiSua = CAN_BO; r.tgSua = NAY + ' ' + GIO;
    if (!sua) {
      ds(MB.tt);
      var k = TIEN_TO[nguon] + '-' + giao.slice(6); MB.tt.soMa19[k] = (MB.tt.soMa19[k] || 0) + 1;
      r.ma = k + '-' + ('000' + MB.tt.soMa19[k]).slice(-4); MB.tt.ds19.push(r);
    }
    MB.tt.nv19 = r.ma; MB.xoaGt();
    MB.lui(); MB.di('II.19-02');
    MB.bao(sua ? 'Cập nhật dữ liệu thành công.' : 'Thêm mới thành công.');
  }
  function huyBo() {
    if (!MB.tt.daDoi19) { MB.lui(); return; }
    MB.hoi('Xác nhận hủy bỏ', 'Dữ liệu vừa nhập chưa được lưu. Bạn có chắc chắn muốn hủy bỏ không?', [['Hủy bỏ'], ['Đồng ý', 'do', function () { MB.xoaGt(); MB.lui(); }]]);
  }

  MB.phan({
    ma: 'II.19', ten: 'Quản lý thực hiện theo phân công của lãnh đạo đơn vị',
    uc: [['UC392', 'Nhập thông tin công tác khác theo phân công của lãnh đạo đơn vị'], ['UC393', 'Tra cứu thông tin công tác khác theo phân công của lãnh đạo đơn vị']],
    nguon: ['SRS Quản lý thực hiện theo phân công của lãnh đạo đơn vị (SRS_Quan_ly_cong_tac_khac_phan_cong.md, MH01 đến MH03)', 'Website quản trị: quan_ly_hop_tac_va_cong_tac_khac.html'],
    ghi: ['Lối vào II.19-01 mở từ màn Nghiệp vụ (TC-04). Dữ liệu mẫu tính tại ngày hiện tại 22/12/2026; cán bộ đăng nhập là Nguyễn Thị Thu Trang, Phòng Nghiệp vụ 1.',
      'Mobile thay lưới nhiều cột bằng thẻ nhiệm vụ có vạch màu theo trạng thái; bộ lọc 8 tiêu chí đặt trong bảng trượt; lọc nhanh theo Nguồn giao việc bằng nút chọn nhanh và 4 ô số liệu.',
      'Thao tác Cập nhật, Xóa của cột Thao tác (Website) chuyển vào màn chi tiết (nút Cập nhật và menu ⋯).',
      'Cần BA xác nhận: Lãnh đạo Cục, Lãnh đạo đơn vị chỉ được xem, tra cứu, kết xuất. Danh sách tính năng Mobile chỉ ghi Cán bộ nghiệp vụ dùng phần này; nếu Lãnh đạo dùng ứng dụng thì ẩn nút thêm mới, Cập nhật, menu ⋯.',
      'Cần BA xác nhận: giá trị lãnh đạo giao việc theo SRS chỉ gồm Cục trưởng, Phó Cục trưởng phụ trách; nhiệm vụ do lãnh đạo Trung tâm giao chưa có giá trị phù hợp.'],
    man: [
      { ma: 'II.19-01', ten: 'Danh sách tra cứu nhiệm vụ', uc: 'UC393', cha: 'TC-04',
        ghi: ['Căn cứ: SRS MH01. Mặc định lọc Ngày giao nhiệm vụ trong năm hiện tại (01/01/2026 - 31/12/2026), sắp xếp Ngày giao nhiệm vụ giảm dần, cùng ngày thì Mã hồ sơ giảm dần.',
          'Bộ lọc (nút phễu): Từ khóa, Nguồn giao việc, Lãnh đạo giao việc, Trạng thái, Đơn vị thực hiện, Tình hình thời hạn, Ngày giao nhiệm vụ từ ngày, đến ngày. Từ ngày lớn hơn Đến ngày: [MSG-ERR-VAL-007] dưới ô. Không có kết quả: [MSG-INF-SYS-001].',
          'Thẻ nhiệm vụ: nhiệm vụ giao theo văn bản có dòng «Văn bản số ... ngày ...»; dòng nguồn giao việc và lãnh đạo giao việc; đơn vị thực hiện và cán bộ phụ trách; ngày giao và hạn; quá hạn có dòng đỏ «Quá hạn n ngày»; đã hoàn thành có «Ngày hoàn thành ... (quá hạn)» khi hoàn thành sau hạn (Quy tắc chung số 5).',
          'Kết xuất Excel theo [BR-EXP-040]: danh sách rỗng báo [MSG-WRN-SYS-001]; thành công báo [MSG-SUC-SYS-005] rồi mở bảng chia sẻ tệp DS_Cong_tac_khac_phan_cong_22122026.xlsx.',
          'Ô số liệu bổ sung cho mobile: chạm để lọc nhanh theo Trạng thái hoặc Tình hình thời hạn.'],
        ve: veDs,
        bam: [
          ['.ni-them', null, function () { MB.xoaGt('II.19-03'); MB.di('II.19-03'); }, 'Nút «+» Thêm mới', 'II.19-03 Thêm mới nhiệm vụ'],
          ['.ni-loc', null, moLoc, 'Nút bộ lọc', 'bảng Bộ lọc tìm kiếm'],
          ['.tile', '?', function (el, i) { apNhanh(i); }, 'Ô số liệu', 'lọc nhanh danh sách'],
          ['.card.vien', '?', function (el) { MB.tt.nv19 = el.dataset.ma; MB.di('II.19-02'); }, 'Thẻ nhiệm vụ', 'II.19-02 Chi tiết nhiệm vụ'],
          ['.lk', '?~Kết xuất Excel', function () { var l = loc(MB.tt); xuatExcel('DS_Cong_tac_khac_phan_cong_22122026.xlsx', ds(MB.tt).filter(function (r) { return khop(r, l); }).length); }, '«Kết xuất Excel»', 'tải tệp Excel, mở bảng chia sẻ'],
          ['.lk', '?Xóa bộ lọc', function () { MB.tt.loc19 = chep(LOC_MD); veLai(); }, '«Xóa bộ lọc»', 'đặt lại bộ lọc mặc định']
        ],
        sau: function (scr) {
          scr.querySelector('.chips').addEventListener('mb-doi', function (e) { loc(MB.tt).nguon = ['Tất cả'].concat(NGUON)[e.detail]; veLai(); });
        } },

      { ma: 'II.19-02', ten: 'Xem chi tiết nhiệm vụ', uc: 'UC393, UC392', cha: 'II.19-01',
        ghi: ['Căn cứ: SRS MH03. Chỉ xem. Giá trị trống hiển thị «--». Nhiệm vụ giao theo văn bản chỉ đạo có thêm Số, ký hiệu và Ngày văn bản chỉ đạo.',
          'Khối Tài liệu đính kèm: chạm tệp để xem trước; nút chia sẻ trong màn xem tệp dùng để lưu về máy (tương ứng «Tải file» của Website).',
          'Nút «Cập nhật» mở II.19-04. Nhiệm vụ «Hủy»: không có nút Cập nhật, không có menu ⋯, hiện dòng «Hồ sơ đã hủy, không cập nhật được.» (TH1).',
          'Menu ⋯: «Thêm hạn hoàn thành vào lịch» (bổ sung cho mobile, giúp cán bộ nhận nhắc hạn trên lịch của máy; không có khi đã hoàn thành); «Xóa nhiệm vụ» chỉ có khi Chưa thực hiện (MH01 chức năng 9), hỏi [MSG-CFM-SYS-001], đồng ý thì báo [MSG-SUC-SYS-006] và về danh sách. Nhiệm vụ đã hoàn thành chỉ có «Chia sẻ thông tin nhiệm vụ» (bổ sung cho mobile).',
          'Thông tin hệ thống: Người tạo, Thời điểm tạo, Người cập nhật gần nhất, Thời điểm cập nhật gần nhất (Quy tắc chung số 8).'],
        ve: veCt,
        bam: [
          ['.btn', 'Đóng', 'lui', '«Đóng»'],
          ['.btn', '?Cập nhật', 'II.19-04', '«Cập nhật»'],
          ['.ni-menu', '?', menuCt, 'Menu ⋯', 'Thêm hạn vào lịch, Xóa nhiệm vụ']
        ] },

      { ma: 'II.19-03', ten: 'Thêm mới nhiệm vụ', uc: 'UC392', cha: 'II.19-01',
        ghi: ['Căn cứ: SRS MH02 chế độ thêm mới. Mã hồ sơ ghi «Tự sinh sau khi lưu»; sinh theo <Tiền tố>-<năm của Ngày giao nhiệm vụ>-<số thứ tự 4 chữ số>, tiền tố PC-VB, PC-CH, PC-TT theo nguồn giao việc (Quy tắc chung số 2, 3).',
          'Chọn Nguồn giao việc «Giao theo văn bản chỉ đạo» thì hiện và bắt buộc Số, ký hiệu văn bản chỉ đạo và Ngày văn bản chỉ đạo; nguồn khác thì ẩn hai trường này. Cán bộ phụ trách nạp theo Đơn vị thực hiện; đổi đơn vị thì ô cán bộ về trống.',
          'Trạng thái khi thêm mới: Chưa thực hiện, Đang thực hiện, Đã hoàn thành. Chọn Đã hoàn thành: hiện Ngày hoàn thành (điền sẵn ngày hiện tại), Kết quả thực hiện thành bắt buộc.',
          'Lưu: thiếu trường bắt buộc [MSG-ERR-VAL-001] (TH1); hạn trước ngày giao (TH3); ngày giao sau ngày hiện tại [MSG-ERR-VAL-008] (TH4); ngày văn bản sau ngày giao (TH5); ngày hoàn thành sau ngày hiện tại [MSG-ERR-VAL-008] (TH6) hoặc trước ngày giao (TH7).',
          'Thành công: «Thêm mới thành công.» rồi mở màn chi tiết của nhiệm vụ vừa lưu. Hủy bỏ khi đã nhập dữ liệu: hỏi «Xác nhận hủy bỏ».',
          'Tài liệu đính kèm: có nút Chụp ảnh của máy để chụp phiếu giao việc bản giấy; định dạng, dung lượng theo Quy tắc chung số 7.'],
        ve: function (tt) { return veForm(tt, false); },
        bam: [['.btn', 'Lưu', function () { luu(false); }, '«Lưu»', 'kiểm tra, lưu rồi mở II.19-02'], ['.btn', 'Hủy bỏ', huyBo, '«Hủy bỏ»', 'hỏi xác nhận khi đã nhập dữ liệu']],
        sau: sauForm },

      { ma: 'II.19-04', ten: 'Cập nhật nhiệm vụ', uc: 'UC392', cha: 'II.19-02',
        ghi: ['Căn cứ: SRS MH02 chế độ cập nhật (ảnh minh họa nhiệm vụ giao theo văn bản chỉ đạo). Mã hồ sơ giữ nguyên kể cả khi đổi nguồn giao việc hoặc Ngày giao nhiệm vụ.',
          'Trạng thái có thêm «Hủy»: chọn Hủy thì hiện Lý do hủy (bắt buộc). Chuyển khỏi Đã hoàn thành thì Hệ thống xóa Ngày hoàn thành đã lưu (Quy tắc chung số 4).',
          'Thành công: [MSG-SUC-SYS-002] rồi quay lại màn chi tiết; Thông tin hệ thống ghi người cập nhật, thời điểm cập nhật.'],
        ve: function (tt) { return veForm(tt, true); },
        bam: [['.btn', 'Lưu', function () { luu(true); }, '«Lưu»', 'kiểm tra, lưu rồi về II.19-02'], ['.btn', 'Hủy bỏ', huyBo, '«Hủy bỏ»', 'hỏi xác nhận khi đã sửa dữ liệu']],
        sau: sauForm }
    ]
  });
})();
