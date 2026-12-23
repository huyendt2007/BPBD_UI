/* Phần II.04 Đăng ký biện pháp bảo đảm - Ứng dụng Khách hàng.
   Căn cứ: SRS Đăng ký mới biện pháp bảo đảm trên Website Khách hàng (Dang_ky_moi_BPBD.md: MH01 Nhập liệu, MH02 Xem trước, Popup Tra cứu thông tin chủ thể,
   Popup Import Bảng thông tin Số khung, Popup Import Bảng thông tin Phương tiện); SRS Thanh toán trực tuyến (tham chiếu);
   trang Website dang_ky_bpbd_main.html, dang_ky_bpbd_thanh_toan.html; Mẫu số 01 kèm Nghị định số 99/2022/NĐ-CP (câu cam đoan).
   II.04-01 là gốc tab «Đăng ký», lối vào mọi dịch vụ; các dịch vụ II.05 đến II.09 do phần tương ứng dựng.
   Thanh toán dùng phần TT (màn TT-01); theo dõi hồ sơ dùng phần II.10 (màn II.10-02). */
(function () {
  var MA = 'DK-2026-00905', SO_DK = '1505156461', PIN = '6153', PHI = 80000, HOM_NAY = '22/12/2026';
  var NGUOI = { ten: 'Nguyễn Thị Lan', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam',
    ben: { ct: 0, lct: 'Công dân Việt Nam', ten: 'NGUYỄN THỊ LAN', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cửa Nam', dcct: 'Số 12 phố Tràng Thi' } };

  /* ---------- Danh mục theo SRS ---------- */
  var NYC = ['Bên bảo đảm', 'Bên nhận bảo đảm', 'Quản tài viên/ Doanh nghiệp quản lý, thanh lý tài sản', 'Chi nhánh của pháp nhân, người đại diện'];
  var TH = ['Chi nhánh của pháp nhân được pháp nhân giao nhiệm vụ thực hiện yêu cầu đăng ký', 'Người đại diện, đăng ký qua tài khoản của người được đại diện', 'Người đại diện, đăng ký qua tài khoản đăng ký trực tuyến của người đại diện'];
  var NHAN_MA_TK = 'Mã số tài khoản đăng ký trực tuyến của người được đại diện';
  var CQ = ['Trung tâm đăng ký giao dịch, tài sản tại TP Hà Nội', 'Trung tâm đăng ký giao dịch, tài sản tại TP Đà Nẵng', 'Trung tâm đăng ký giao dịch, tài sản tại TP Hồ Chí Minh'];
  var LOAI_BP = ['Thế chấp', 'Bảo lưu quyền sở hữu', 'Cầm cố', 'Đặt cọc', 'Ký cược', 'Ký quỹ'];
  var LOAI_HD = ['Hợp đồng cho thuê tài chính', 'Hợp đồng thuê tài sản có thời hạn 1 năm trở lên', 'Hợp đồng chuyển giao quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác', 'Hợp đồng ký gửi'];
  var QUY_MO = ['Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân', 'Bên bảo đảm là công ty có ít hơn 10 nhân viên', 'Bên bảo đảm là công ty có từ 10 đến 299 nhân viên', 'Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn'];
  var DM_CT = ['Công dân Việt Nam', 'Tổ chức có đăng ký kinh doanh trong nước', 'Người nước ngoài', 'Tổ chức nước ngoài', 'Tổ chức khác', 'Người không quốc tịch cư trú tại Việt Nam'];
  var QG = ['Việt Nam', 'Hàn Quốc', 'Nhật Bản', 'Singapore', 'Trung Quốc', 'Hoa Kỳ', 'Pháp', 'Đức'];
  var XA = {
    'Thành phố Hà Nội': ['Phường Cửa Nam', 'Phường Hoàn Kiếm', 'Phường Ba Đình', 'Phường Cầu Giấy', 'Phường Đống Đa', 'Phường Hai Bà Trưng'],
    'Thành phố Hồ Chí Minh': ['Phường Sài Gòn', 'Phường Bến Thành', 'Phường Tân Định', 'Phường Thủ Đức'],
    'Thành phố Đà Nẵng': ['Phường Hải Châu', 'Phường Thanh Khê', 'Phường Sơn Trà'],
    'Thành phố Hải Phòng': ['Phường Hồng Bàng', 'Phường Lê Chân', 'Phường Ngô Quyền'],
    'Thành phố Cần Thơ': ['Phường Ninh Kiều', 'Phường Cái Khế'],
    'Thành phố Huế': ['Phường Thuận Hóa', 'Phường Phú Xuân']
  };
  var TINH = Object.keys(XA);
  var TEN_PT = ['Mô tô', 'Ô tô', 'Xe máy chuyên dùng'];
  var BEN_BB = { 'Thế chấp': 'Bên thế chấp', 'Bảo lưu quyền sở hữu': 'Bên mua', 'Cầm cố': 'Bên cầm cố', 'Đặt cọc': 'Bên đặt cọc', 'Ký cược': 'Bên ký cược', 'Ký quỹ': 'Bên ký quỹ' };
  var BEN_NB = { 'Thế chấp': 'Bên nhận thế chấp', 'Bảo lưu quyền sở hữu': 'Bên bán', 'Cầm cố': 'Bên nhận cầm cố', 'Đặt cọc': 'Bên nhận đặt cọc', 'Ký cược': 'Bên nhận ký cược', 'Ký quỹ': 'Bên có quyền trong ký quỹ' };
  BEN_BB[LOAI_HD[0]] = 'Bên thuê tài chính'; BEN_BB[LOAI_HD[1]] = 'Bên thuê tài sản'; BEN_BB[LOAI_HD[2]] = 'Bên chuyển giao quyền'; BEN_BB[LOAI_HD[3]] = 'Bên nhận ký gửi';
  BEN_NB[LOAI_HD[0]] = 'Bên cho thuê tài chính'; BEN_NB[LOAI_HD[1]] = 'Bên cho thuê tài sản'; BEN_NB[LOAI_HD[2]] = 'Bên nhận chuyển giao quyền'; BEN_NB[LOAI_HD[3]] = 'Bên ký gửi';
  var TEN_TS_HD = {}; TEN_TS_HD[LOAI_HD[0]] = 'Tài sản cho thuê tài chính'; TEN_TS_HD[LOAI_HD[1]] = 'Tài sản thuê';
  TEN_TS_HD[LOAI_HD[2]] = 'Quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác được chuyển giao'; TEN_TS_HD[LOAI_HD[3]] = 'Hàng hóa ký gửi';
  /* Danh mục Loại tài sản bảo đảm: 7 loại, đúng thứ tự và tên của SRS */
  var LTS = [
    ['xe', 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)'],
    ['pt', 'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt'],
    ['qts', 'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản'],
    ['cay', 'Cây hằng năm, công trình tạm'],
    ['hh', 'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ'],
    ['ck', 'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung'],
    ['ds', 'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)']
  ];
  function tenLTS(k) { for (var i = 0; i < LTS.length; i++) if (LTS[i][0] === k) return LTS[i][1]; return ''; }

  /* Dữ liệu mẫu: Cơ sở dữ liệu chủ thể (tra cứu), Cơ sở dữ liệu Quốc gia về dân cư (đối chiếu), danh sách kiểm tra khi Tiếp tục */
  var CSDL = [
    { ct: 0, so: '001192031234', ten: 'NGUYỄN THỊ LAN', ns: '14/05/1992', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cửa Nam', dcct: 'Số 12 phố Tràng Thi' },
    { ct: 0, so: '001088004567', ten: 'TRẦN VĂN HÙNG', ns: '03/09/1988', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cầu Giấy', dcct: 'Số 45 phố Trần Thái Tông' },
    { ct: 1, so: '0108765432', ten: 'CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Hoàn Kiếm', dcct: 'Số 28 phố Hàng Bài' },
    { ct: 2, so: 'M12345678', ten: 'KIM MIN JUN', qgHc: 'Hàn Quốc', qg: 'Hàn Quốc', tinh: 'Seoul', dcct: '12 Teheran-ro, Gangnam-gu' },
    { ct: 3, so: '9001234567', ten: 'SAKURA TRADING CO., LTD', qg: 'Nhật Bản', tinh: 'Tokyo', dcct: '2-1 Marunouchi, Chiyoda-ku' },
    { ct: 4, so: '', ten: 'HỢP TÁC XÃ NÔNG NGHIỆP AN PHÚ', qg: 'Việt Nam', tinh: 'Thành phố Cần Thơ', xa: 'Phường Ninh Kiều', dcct: 'Số 5 đường Hai Bà Trưng' },
    { ct: 5, so: 'TCT-0012345', ten: 'ALEX PETROV', qg: 'Việt Nam', tinh: 'Thành phố Hồ Chí Minh', xa: 'Phường Bến Thành', dcct: 'Số 10 đường Lê Lợi' }
  ];
  var DAN_CU = { '001192031234': 'NGUYỄN THỊ LAN', '001088004567': 'TRẦN VĂN HÙNG', '0108765432': 'CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG' };
  var KE_BIEN_SK = ['RLHJF1840LY000888'], KE_BIEN_SO = ['001088004567'], KHONG_CHINH_CHU = ['RLHJF1840LY777777'], VSDC = ['HPG', 'VNM', 'MWG'];
  var NGOAI_TQ = /tàu bay|tàu biển|quyền sử dụng đất|nhà ở|công trình xây dựng/i;

  /* Câu chữ theo SRS */
  var GOI_Y_MIEN = 'Chọn nộp một trong các tài liệu: hợp đồng bảo đảm, hợp đồng tín dụng hoặc văn bản khác có thông tin về việc thuộc diện được miễn nghĩa vụ nộp phí. Chỉ nộp một lần trong đăng ký cùng một biện pháp bảo đảm. Trường hợp tài liệu không chứng minh được thuộc diện miễn nghĩa vụ nộp phí, hồ sơ sẽ bị từ chối. Dung lượng tệp tin tối đa 20MB.';
  var HD_NGAY = 'Kê khai ngày công chứng, chứng thực (áp dụng đối với hợp đồng được công chứng, chứng thực); ngày có hiệu lực theo thỏa thuận trong hợp đồng (áp dụng đối với hợp đồng không được công chứng); ngày ký hợp đồng (áp dụng đối với hợp đồng không được công chứng, chứng thực và các bên không có thỏa thuận về ngày có hiệu lực trong hợp đồng).';
  var HD_NU = 'Phân loại các doanh nghiệp có yếu tố nữ giới theo một tiêu chí sau: (a) Nữ giới nắm giữ từ 51% cổ phiếu trở lên. (b) Nữ giới nắm giữ từ 20% cổ phiếu trở lên và có ít nhất một nữ giới là Tổng giám đốc (CEO)/Giám đốc điều hành (COO) hay nắm giữ một chức danh quản lý cao cấp.';
  var LUU_Y_BS = 'Lưu ý: Để có đủ thông tin đáp ứng yêu cầu kết nối, chia sẻ dữ liệu với Cục CSGT, đề nghị người yêu cầu đăng ký kê khai Biển số của phương tiện theo Giấy chứng nhận nhưng không nhập thông tin "(T)" hoặc "(V)", nếu có trên Giấy chứng nhận.';
  var CAM_DOAN = 'Người yêu cầu đăng ký chịu trách nhiệm trước pháp luật về trung thực trong kê khai và về tính chính xác của thông tin được kê khai trong Phiếu yêu cầu này.';
  var LUU_NHAP_OK = 'Lưu nháp thành công! Dữ liệu của bạn đã được ghi lại tạm thời trên máy chủ.';
  var CK_TL1 = 'Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm khi trở thành chứng khoán không đăng ký tập trung';
  var CK_TL2 = 'Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam cấp';

  /* ---------- Trạng thái hồ sơ đang kê khai: MB.tt.dk ---------- */
  function dongXe() { return { ten: TEN_PT[0], nh: '', sk: '', sm: '', bs: '', giay: false, dt: false, cq: '' }; }
  function dongPt() { return { ten: '', chu: '', sdk: '', cap: '', giay: false, dt: false, cq: '' }; }
  /* Hồ sơ mới chưa tích loại tài sản nào (như Website); loai chỉ dùng khi nạp hồ sơ lưu nháp mẫu */
  /* Phiếu đang nhập là phiếu Đăng ký mới (MB.tt.dk), hoặc phiếu do phần khác gửi sang (MB.tt.dkCho, có dk.tb):
     phần II.09 Thông báo xử lý tài sản dùng lại màn kê khai chủ thể, tài sản qua MB.phieuDK ở cuối tệp. */
  function moi(loai) {
    var tich = {}; if (loai) tich[loai] = 1;
    return { f1: null, bb: [], nb: [], f4: {}, tich: tich, xe: tich.xe ? [dongXe()] : [], pt: tich.pt ? [dongPt()] : [] };
  }
  function DK(tt) { return tt.dkCho || tt.dk || (tt.dk = moi()); }
  function F1(dk) { return dk.f1 || {}; }
  function hinh(dk) { var f = F1(dk); return f.hinh !== undefined ? f.hinh : 0; }
  function khoa(dk) { var f = F1(dk); return hinh(dk) === 1 ? (f.lhd || LOAI_HD[0]) : (f.bp || 'Thế chấp'); }
  function tenBB(dk) { return dk.tb ? 'Bên bảo đảm' : BEN_BB[khoa(dk)]; }
  function tenNB(dk) { return dk.tb ? 'Bên nhận bảo đảm' : BEN_NB[khoa(dk)]; }
  function tenTS(dk) { return hinh(dk) === 1 ? TEN_TS_HD[khoa(dk)] : 'Tài sản bảo đảm'; }
  function thuong(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function tien(so) { return String(so).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ'; }
  function soNgay(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4})$/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function gioGiay() { var d = new Date(); return gio() + ':' + ('0' + d.getSeconds()).slice(-2); }
  function diaChi(b) { return [b.dcct, b.qg === 'Việt Nam' ? b.xa : '', b.tinh, b.qg].filter(function (x) { return x; }).join(', '); }
  function gach(v) { return v ? esc(v) : '---'; }

  /* ---------- Đọc, ghi ô trên màn ---------- */
  function timFl(goc, nhan, caAn) {
    var ds = [].filter.call(goc.querySelectorAll('.fl'), function (fl) { var n = fl.querySelector('.fl-n'); return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan; });
    return ds.filter(function (fl) { return fl.offsetParent !== null; })[0] || (caAn ? ds[0] : null);
  }
  function docIp(ip) { var o = ip.querySelector('input, textarea'), s = ip.querySelector(':scope > span'); return o ? o.value.trim() : (s && !s.classList.contains('ph') ? s.textContent.trim() : ''); }
  function gtO(goc, nhan) { var fl = timFl(goc, nhan); return fl ? docIp(fl.querySelector('.ip')) : ''; }
  function gtA(goc, nhan) { var fl = timFl(goc, nhan, 1); return fl ? docIp(fl.querySelector('.ip')) : ''; }
  function datIp(ip, v, im) {
    var o = ip.querySelector('input, textarea');
    if (o) o.value = v;
    else { var s = ip.querySelector(':scope > span'); if (!s) { s = document.createElement('span'); ip.insertBefore(s, ip.firstChild); } s.className = ''; s.textContent = v; if (!im) ip.dispatchEvent(new CustomEvent('mb-doi', { bubbles: true, detail: v })); }
    ip.classList.remove('err'); var e = ip.parentNode.querySelector('.er'); if (e) e.remove();
  }
  function datO(goc, nhan, v) { var fl = timFl(goc, nhan, 1); if (fl && v !== undefined && v !== null) datIp(fl.querySelector('.ip'), v); }
  function ckOn(el) { return !!(el && el.querySelector('.fa-square-check')); }
  function rdChon(goc) { return [].map.call(goc.querySelectorAll('.rd'), function (x) { return x.classList.contains('on'); }).indexOf(true); }
  function docTep(k) { return k ? [].map.call(k.querySelectorAll('.kt-ds .row'), function (r) { var p = r.querySelector('.r-p'); return [r.querySelector('.r-n').textContent, p ? p.textContent : '']; }) : []; }
  function erH(chu) { return '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>'; }
  function boLoi(goc) { [].forEach.call(goc.querySelectorAll('.er'), function (e) { e.remove(); }); [].forEach.call(goc.querySelectorAll('.ip.err'), function (e) { e.classList.remove('err'); }); }
  function loiO(goc, nhan, chu) { var fl = timFl(goc, nhan); if (!fl) return null; var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove(); ip.classList.add('err'); ip.insertAdjacentHTML('afterend', erH(chu)); return ip; }
  function loiSau(el, chu) { if (!el) return null; el.insertAdjacentHTML('afterend', erH(chu)); return el; }
  function cuonToi(el) { if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function hop(chu, kieu) {
    var m = { vang: ['rgba(245,158,11,.16)', '#D97706', 'fa-triangle-exclamation'], xanh: ['rgba(37,99,235,.10)', '#2563EB', 'fa-circle-info'], do: ['rgba(220,38,38,.10)', '#DC2626', 'fa-circle-xmark'] }[kieu || 'vang'];
    return '<div style="background:' + m[0] + ';color:var(--label);border-radius:12px;padding:10px 12px;font-size:14px;line-height:20px;margin:8px 0"><i class="fa-solid ' + m[2] + '" style="color:' + m[1] + ';margin-right:6px"></i>' + chu + '</div>';
  }
  /* Tệp chỉ nhận 01 tệp .pdf: tệp mới ghi đè tệp cũ; ảnh chụp tài liệu được chuyển thành tệp PDF (bổ sung cho mobile) */
  function chiPdf(k) {
    var ds = k && k.querySelector('.kt-ds'); if (!ds) return;
    new MutationObserver(function () {
      var r = ds.querySelectorAll('.row'); if (!r.length) return;
      var cuoi = r[r.length - 1], n = cuoi.querySelector('.r-n');
      if (!/\.pdf$/i.test(n.textContent)) {
        n.textContent = n.textContent.replace(/\.[a-z0-9]+$/i, '') + '.pdf';
        var ic = cuoi.querySelector('.r-ic'); if (ic) { ic.style.setProperty('--m', '#DC2626'); ic.innerHTML = '<i class="fa-solid fa-file-pdf"></i>'; }
      }
      for (var i = 0; i < r.length - 1; i++) r[i].remove();
    }).observe(ds, { childList: true });
  }
  function inHoa(goc, nhan) {
    var fl = timFl(goc, nhan, 1), o = fl && fl.querySelector('input'); if (!o) return;
    o.addEventListener('input', function () { var p = o.selectionStart; o.value = o.value.toUpperCase(); try { o.setSelectionRange(p, p); } catch (e) { /* bỏ qua */ } });
  }

  /* ---------- Thanh bước dùng chung buoc(): phiếu đi tuần tự từng phần ----------
     buoc() đặt mỗi bước rộng 98px; phiếu 5 phần thu bước còn 62px để vừa màn 358px */
  var THU_TU = ['II.04-03', 'II.04-04', 'II.04-06', 'II.04-07', 'II.04-09'];
  /* Tên bước theo Loại biện pháp, Loại hợp đồng đang chọn, trùng với tiêu đề khối bên dưới (tên tài sản dài thì lấy cụm đầu) */
  function tenBuoc(dk) { return ['Thông tin chung', tenBB(dk), tenNB(dk), hinh(dk) === 1 ? tenTS(dk).split(',')[0] : 'Tài sản', 'Xem lại']; }
  function tienDo(i, dk) {
    var nhan = tenBuoc(dk), ten = ['Thông tin chung', tenBB(dk), tenNB(dk), tenTS(dk), 'Xem lại và gửi hồ sơ'];
    if (dk.capNhat) nhan = nhan.slice(0, 4);
    var thanh = buoc(nhan, i).replace(/class="st /g, 'style="flex:0 0 ' + (dk.capNhat ? 74 : 62) + 'px" class="st ').replace(/<span class="st-l"><\/span>/g, '<span class="st-l" style="min-width:6px"></span>');
    return thanh + '<div style="font-weight:600;font-size:17px;line-height:22px;margin:2px 0 10px">' + ten[i] + '</div>';
  }
  function navBuoc(dk, tieuDe) { return nav({ tieuDe: tieuDe || (dk.capNhat ? 'Cập nhật hồ sơ nháp' : 'Đăng ký mới'), lui: '', phai: '<span class="t-lk">' + (dk.capNhat ? 'Hủy' : 'Lưu nháp') + '</span>' }); }
  function tuLuu(dk, buoc) {
    if (dk.capNhat || dk.tb) return;
    dk.ma = dk.ma || MA; dk.luc = gio(); if (buoc) dk.buoc = buoc;
  }
  function duoiBuoc(dk, cuoi) { return btn('Quay lại', 't') + btn(dk.capNhat && cuoi ? 'Cập nhật' : 'Tiếp tục', 'f'); }
  function huyCapNhat() { MB.tt.dk = null; MB.tt.hoSoNhap = null; MB.di('II.10-01'); }
  /* «Quay lại» về phần trước; ở phần 1 thì rời phiếu về màn đã mở phiếu (hồ sơ được tự động lưu nháp); dữ liệu phần đang mở được giữ */
  function quayLai(maMan, luu) {
    luu(MB.scr()); tuLuu(DK(MB.tt));
    var i = THU_TU.indexOf(maMan);
    if (i > 0) MB.di(THU_TU[i - 1], -1); else MB.lui();
  }
  function bamDuoi(maMan, luu, tiep) {
    var truoc = THU_TU.indexOf(maMan) > 0 ? THU_TU[THU_TU.indexOf(maMan) - 1] + ' phần trước' : 'màn đã mở phiếu (II.04-01 Đăng ký hoặc Trang chủ)';
    return [
      ['.nv-r .t-lk', '?Lưu nháp', function () { var dk = DK(MB.tt); luu(MB.scr()); tuLuu(dk, maMan); MB.bao(LUU_NHAP_OK); }, '«Lưu nháp» trên thanh tiêu đề', 'lưu tạm hồ sơ, ở lại màn'],
      ['.nv-r .t-lk', '?Hủy', huyCapNhat, '«Hủy» trên thanh tiêu đề (cập nhật hồ sơ lưu nháp)', 'II.10-01 Hồ sơ đã thực hiện'],
      ['.bb .btn', 'Quay lại', function () { quayLai(maMan, luu); }, '«Quay lại»', truoc],
      ['.bb .btn', '?Tiếp tục', tiep, '«Tiếp tục»', 'kiểm tra bắt buộc rồi sang phần sau'],
      ['.bb .btn', '?Cập nhật', tiep, '«Cập nhật» (cập nhật hồ sơ lưu nháp)', 'kiểm tra, lưu, về II.10-01']
    ];
  }

  /* ========== II.04-01 Đăng ký (gốc tab) ========== */
  function theDV(ic, mau, ten, mo) {
    return '<div class="card vien" style="--vc:' + mau + ';display:flex;gap:12px;align-items:center">' +
      '<span class="r-ic" style="--m:' + mau + ';flex:none;width:40px;height:40px;border-radius:11px;font-size:18px"><i class="fa-solid ' + ic + '"></i></span>' +
      '<div style="flex:1;min-width:0"><div class="r-n" style="font-weight:600;font-size:16px;line-height:21px">' + ten + '</div><div class="hs-p">' + mo + '</div></div>' +
      '<i class="fa-solid fa-chevron-right" style="color:var(--l3);flex:none"></i></div>';
  }
  function manDangKy(tt) {
    tt.dkCho = null;
    var dk = tt.dk, nhap = dk && dk.luc && !dk.daGui && !dk.capNhat;
    return khung({ nav: nav({ tieuDe: 'Đăng ký', lon: 1, phu: 'Đăng ký trực tuyến biện pháp bảo đảm bằng động sản' }),
      body: (nhap ? canh({ ic: 'fa-pen-to-square', tieu: 'Tiếp tục hồ sơ đang kê khai', phu: dk.ma + ' · Lưu nháp lúc ' + dk.luc }) : '') +
        muc('Đăng ký biện pháp bảo đảm', 'fa-file-signature') +
        theDV('fa-file-circle-plus', '#4F46E5', 'Đăng ký biện pháp bảo đảm mới', 'Đăng ký lần đầu biện pháp bảo đảm, hợp đồng bằng động sản, cây hằng năm, công trình tạm') +
        theDV('fa-file-pen', '#2563EB', 'Đăng ký thay đổi', 'Thay đổi nội dung biện pháp bảo đảm đã đăng ký') +
        theDV('fa-file-circle-xmark', '#DC2626', 'Xóa đăng ký', 'Xóa đăng ký biện pháp bảo đảm đã đăng ký') +
        muc('Xử lý tài sản bảo đảm', 'fa-gavel') +
        theDV('fa-bullhorn', '#D97706', 'Thông báo xử lý tài sản bảo đảm', 'Đăng ký thông báo, thay đổi, xóa thông báo xử lý tài sản bảo đảm') +
        muc('Cung cấp thông tin', 'fa-circle-info') +
        theDV('fa-magnifying-glass', '#059669', 'Yêu cầu cung cấp thông tin', 'Yêu cầu cung cấp thông tin về biện pháp bảo đảm đã đăng ký') +
        theDV('fa-copy', '#7C3AED', 'Yêu cầu cung cấp bản sao', 'Yêu cầu cung cấp bản sao văn bản chứng nhận, phiếu yêu cầu đăng ký') +
        nhom('Tiện ích', [dong({ ic: 'fa-folder-open', mau: '#0E7490', chu: 'Hồ sơ đã thực hiện', phu: 'Theo dõi trạng thái, thanh toán và kết quả' }),
          dong({ ic: 'fa-coins', mau: '#B45309', chu: 'Biểu phí đăng ký', phu: 'Lệ phí theo từng loại dịch vụ' })]),
      tab: 1 });
  }
  function moBieuPhi() {
    MB.bang({ tieuDe: 'Biểu phí đăng ký', noiDung: '<div class="grp">' + [
      ['Đăng ký lần đầu', '80.000 VNĐ'], ['Đăng ký thay đổi', '60.000 VNĐ'], ['Xóa đăng ký', '20.000 VNĐ'],
      ['Thông báo xử lý tài sản bảo đảm lần đầu', '30.000 VNĐ'], ['Thay đổi thông báo xử lý tài sản bảo đảm', '30.000 VNĐ'], ['Xóa thông báo xử lý tài sản bảo đảm', '20.000 VNĐ'],
      ['Yêu cầu cung cấp thông tin', '15.000 VNĐ'], ['Bản sao điện tử', '50.000 VNĐ'], ['Bản sao giấy', '25.000 VNĐ/bản']
    ].map(function (d) { return kv(d[0], d[1]); }).join('') + '</div>' + ghiNho('Hồ sơ thuộc trường hợp được miễn nghĩa vụ nộp phí không phải thanh toán.') });
  }

  /* ========== Mở phiếu đăng ký mới ==========
     Như Website (MH01): bấm «Đăng ký biện pháp bảo đảm mới» mở thẳng phiếu; Loại tài sản chọn ở phần Tài sản bảo đảm (II.04-07). */
  function batDauMoi() {
    MB.tt.hoSoNhap = null; MB.tt.dkCho = null; MB.tt.dk = moi();
    MB.xoaGt('II.04-03'); MB.xoaGt('II.04-07');
    MB.di('II.04-03');
  }
  /* Cập nhật hồ sơ Lưu nháp mở từ II.10: nạp hồ sơ mẫu đã lưu (có sẵn loại tài sản Phương tiện có số khung) */
  function napNhap(tt) {
    var h = tt.hoSoNhap; if (!h || (tt.dk && tt.dk.ma === h.ma)) return;
    MB.xoaGt('II.04-03'); MB.xoaGt('II.04-07');
    var dk = moi('xe');
    dk.ma = h.ma; dk.capNhat = 1;
    dk.f1 = { nyc: 'Bên bảo đảm', th: -1, maTK: '', tl: [], cq: CQ[0], hinh: 0, bp: 'Thế chấp', lhd: LOAI_HD[0], shd: 'HĐTC-2026-0921/FPT-HN', ngay: '20/12/2026', gt: '650000000', qm: QUY_MO[0], nu: false, mien: false, tlMien: [] };
    dk.bb = [{ ct: 0, lct: DM_CT[0], ten: 'NGUYỄN THỊ LAN', so: '001192031234', ns: '14/05/1992', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cửa Nam', dcct: 'Số 12 phố Tràng Thi', khop: 1 }];
    dk.nb = [{ ten: 'NGÂN HÀNG TMCP FPT - CHI NHÁNH HÀ NỘI', qg: 'Việt Nam', tinh: 'Thành phố Hà Nội', xa: 'Phường Cầu Giấy', dcct: 'Số 10 phố Phạm Văn Bạch' }];
    dk.xe = [{ ten: 'Xe máy chuyên dùng', nh: 'Komatsu PC200, màu vàng', sk: 'KMTPC200-C51234', sm: 'SAA6D107E-1-482716', bs: '29XA-012.34', giay: false, dt: true, cq: 'Phòng Cảnh sát giao thông Công an Thành phố Hà Nội, số 86 phố Lý Thường Kiệt' }];
    tt.dk = dk;
  }

  /* ========== II.04-03 Bước 1: Thông tin chung ========== */
  function manBuoc1(tt) {
    tt.dkCho = null; napNhap(tt);
    var dk = DK(tt), f = F1(dk), h = hinh(dk);
    return khung({ nav: navBuoc(dk),
      body: tienDo(0, dk) +
        muc('Thông tin người đăng ký', 'fa-user') +
        truong('Người yêu cầu đăng ký', f.nyc || '', { bb: 1, ds: NYC, ph: 'Lựa chọn người yêu cầu đăng ký', nguon: 'Danh mục Tư cách người yêu cầu đăng ký' }) +
        '<div class="k-th"><div class="fl-n">Trường hợp<span class="sao-bb">*</span></div><div class="grp g-th">' +
          TH.map(function (t, i) { return chon(t, '', f.th === i); }).join('') + '</div><div style="height:12px"></div></div>' +
        '<div class="k-ma">' + truong(NHAN_MA_TK, f.maTK || '', { bb: 1, ph: 'Nhập mã số tài khoản', goiY: 'Thông tin biện pháp bảo đảm được cập nhật vào tài khoản của người được đại diện, không cập nhật vào tài khoản của người đại diện. Trường hợp này không phải tải văn bản về đại diện.' }) + '</div>' +
        '<div class="k-tl">' + khoiTep(f.tl || [], 'Tài liệu chứng minh', { bb: 1, ghi: 'Chỉ nhận 01 tệp định dạng .pdf. Dung lượng tệp tin tối đa 20MB.' }) + '</div>' +
        nhom('', [kv('Họ và tên', NGUOI.ten), kv('Địa chỉ', NGUOI.dc)]) +
        muc('Thông tin chung', 'fa-file-contract') +
        truong('Cơ quan tiếp nhận', f.cq || CQ[0], { bb: 1, ds: CQ, nguon: 'Danh mục Trung tâm đăng ký giao dịch bảo đảm' }) +
        '<div class="fl-n">Loại hình giao dịch<span class="sao-bb">*</span></div>' + seg(['Biện pháp bảo đảm', 'Hợp đồng'], h) + '<div style="height:14px"></div>' +
        '<div class="k-bp">' + truong('Loại biện pháp', f.bp || 'Thế chấp', { bb: 1, ds: LOAI_BP, nguon: 'Danh mục Loại biện pháp bảo đảm' }) + '</div>' +
        '<div class="k-hd">' + truong('Loại hợp đồng', f.lhd || LOAI_HD[0], { bb: 1, ds: LOAI_HD, nguon: 'Danh mục Loại hợp đồng' }) + '</div>' +
        truong('Số hợp đồng', f.shd || '', { bb: 1, ph: 'Nhập số hợp đồng hoặc «Không số»' }) +
        truong('Ngày có hiệu lực của hợp đồng', f.ngay || '', { bb: 1, ngay: 1 }) +
        '<div style="margin:-8px 0 14px"><span class="lk lk-hd-ngay" style="font-size:14px"><i class="fa-solid fa-circle-question"></i> Hướng dẫn kê khai ngày có hiệu lực</span></div>' +
        truong('Giá trị khoản vay hoặc nghĩa vụ (VNĐ)', f.gt || '', { so: 1, ph: 'Nhập giá trị' }) +
        truong('Quy mô', f.qm || '', { ds: QUY_MO, ph: 'Chọn quy mô', nguon: 'Danh mục Quy mô bên bảo đảm' }) +
        '<div style="display:flex;align-items:center;gap:10px;margin:4px 0 10px"><div class="ck ck-nu" style="flex:1"><i class="fa-' + (f.nu ? 'solid fa-square-check' : 'regular fa-square') + '"></i>Chủ doanh nghiệp là nữ giới?</div>' +
          '<span class="lk lk-hd-nu" style="font-size:14px;flex:none"><i class="fa-solid fa-circle-info"></i> Giải thích</span></div>' +
        oTich('Trường hợp được miễn nghĩa vụ nộp phí', f.mien).replace('class="ck"', 'class="ck ck-mien"') +
        '<div class="k-mien">' + khoiTep(f.tlMien || [], 'Tài liệu chứng minh được miễn nghĩa vụ nộp phí', { bb: 1, ghi: GOI_Y_MIEN }) + '</div>',
      duoi: duoiBuoc(dk) });
  }
  function docB1(scr) {
    return { nyc: gtO(scr, 'Người yêu cầu đăng ký'), th: rdChon(scr.querySelector('.g-th')), maTK: gtO(scr, NHAN_MA_TK), tl: docTep(scr.querySelector('.k-tl .khoi-tep')),
      cq: gtO(scr, 'Cơ quan tiếp nhận'), hinh: [].indexOf.call(scr.querySelector('.seg').children, scr.querySelector('.seg .on')),
      bp: gtO(scr, 'Loại biện pháp'), lhd: gtO(scr, 'Loại hợp đồng'), shd: gtO(scr, 'Số hợp đồng'), ngay: gtO(scr, 'Ngày có hiệu lực của hợp đồng'),
      gt: gtO(scr, 'Giá trị khoản vay hoặc nghĩa vụ (VNĐ)'), qm: gtO(scr, 'Quy mô'), nu: ckOn(scr.querySelector('.ck-nu')), mien: ckOn(scr.querySelector('.ck-mien')),
      tlMien: docTep(scr.querySelector('.k-mien .khoi-tep')) };
  }
  function luuB1(scr) { if (scr.querySelector('.g-th')) DK(MB.tt).f1 = docB1(scr); }
  function tenTepB1(f) { return f.nyc === NYC[3] && f.th === 0 ? 'Văn bản pháp nhân giao nhiệm vụ cho chi nhánh thực hiện chức năng của pháp nhân trong yêu cầu đăng ký' : f.nyc === NYC[3] && f.th === 1 ? 'Văn bản có nội dung về đại diện' : 'Tài liệu chứng minh'; }
  function canTepB1(f) {
    return f.nyc === NYC[2] || (f.nyc === NYC[3] && (f.th === 0 || f.th === 1)) || (f.nyc === NYC[0] && f.hinh === 0 && ['Cầm cố', 'Đặt cọc', 'Ký cược', 'Ký quỹ'].indexOf(f.bp) >= 0);
  }
  function sauB1(scr) {
    var dk = DK(MB.tt);
    function hien() {
      var f = docB1(scr);
      scr.querySelector('.k-th').style.display = f.nyc === NYC[3] ? '' : 'none';
      scr.querySelector('.k-ma').style.display = f.nyc === NYC[3] && f.th === 2 ? '' : 'none';
      scr.querySelector('.k-bp').style.display = f.hinh === 0 ? '' : 'none';
      scr.querySelector('.k-hd').style.display = f.hinh === 1 ? '' : 'none';
      var tb = tenBuoc({ f1: f }); [].forEach.call(scr.querySelectorAll('.stp .st-n'), function (n, i) { n.textContent = tb[i]; });
      var kt = scr.querySelector('.k-tl'); kt.style.display = canTepB1(f) ? '' : 'none';
      kt.querySelector('.fl-n').innerHTML = '<i class="fa-solid fa-paperclip"></i> ' + tenTepB1(f) + '<span class="sao-bb">*</span>';
      scr.querySelector('.k-mien').style.display = f.mien ? '' : 'none';
    }
    chiPdf(scr.querySelector('.k-tl .khoi-tep')); chiPdf(scr.querySelector('.k-mien .khoi-tep'));
    hien();
    scr.querySelector('.body').addEventListener('mb-doi', function () { hien(); luuB1(scr); tuLuu(dk, 'II.04-03'); });
    scr.querySelector('.body').addEventListener('input', function () { luuB1(scr); });
  }
  function tiepB1() {
    var scr = MB.scr(), dk = DK(MB.tt), f = docB1(scr), dau = null;
    boLoi(scr);
    if (f.nyc === NYC[3] && f.th < 0) dau = loiSau(scr.querySelector('.g-th'), 'Vui lòng chọn trường hợp: chi nhánh của pháp nhân hoặc người đại diện.');
    if (f.nyc === NYC[3] && f.th === 2 && !f.maTK) dau = dau || loiO(scr, NHAN_MA_TK, 'Vui lòng nhập Mã số tài khoản đăng ký trực tuyến của người được đại diện.');
    if (f.mien && !f.tlMien.length) { var km = scr.querySelector('.k-mien .khoi-tep .fl-n'); loiSau(km, 'Vui lòng đính kèm Tài liệu chứng minh được miễn nghĩa vụ nộp phí.'); dau = dau || km; }
    var ok = MB.kiem(scr);
    if (f.ngay && soNgay(f.ngay) > soNgay(HOM_NAY)) dau = dau || loiO(scr, 'Ngày có hiệu lực của hợp đồng', 'Ngày nhập vào không được lớn hơn ngày hiện tại');
    if (!ok || dau) { if (dau) cuonToi(dau); return; }
    dk.f1 = f; tuLuu(dk, 'II.04-04');
    MB.di('II.04-04');
  }

  /* ========== II.04-04, II.04-06 Danh sách Bên bảo đảm, Bên nhận bảo đảm ========== */
  function theBen(b, i, loai) {
    var dong2 = loai === 'bb' ? [b.lct, 'Số giấy tờ: ' + (b.so || '-'), 'Ngày sinh: ' + (b.ns || '-'), 'Địa chỉ: ' + esc(diaChi(b))] : ['Địa chỉ: ' + esc(diaChi(b))];
    return '<div class="card"><div class="hs-1"><span class="r-n" style="font-weight:600;font-size:15px;line-height:20px">' + esc(b.ten) + '</span>' + (b.khop ? tag('Đã đối chiếu') : '') + '</div>' +
      dong2.map(function (d) { return '<div class="hs-p">' + d + '</div>'; }).join('') +
      '<div style="display:flex;align-items:center;gap:20px;margin-top:8px;font-size:15px">' +
      (b.khop ? '<span class="hs-p" style="flex:1;min-width:0"><i class="fa-solid fa-lock"></i> Thông tin đã khớp Cơ sở dữ liệu Quốc gia về dân cư, không sửa được.</span>'
        : '<span class="lk ben-sua" data-i="' + i + '"><i class="fa-solid fa-pen-to-square"></i> Sửa</span>') +
      '<span class="lk ben-xoa" data-i="' + i + '" style="color:var(--red)"><i class="fa-solid fa-trash"></i> Xóa</span></div></div>';
  }
  function manBen(loai) {
    return function (tt) {
      tt.dkCho = null;
      var dk = DK(tt), ds = dk[loai], ten = loai === 'bb' ? tenBB(dk) : tenNB(dk);
      return khung({ nav: navBuoc(dk),
        body: tienDo(loai === 'bb' ? 1 : 2, dk) +
          '<div class="ds-ben">' + (ds.length ? ds.map(function (b, i) { return theBen(b, i, loai); }).join('') : trongKq('Chưa có dữ liệu.', 'fa-users')) + '</div>' +
          '<div class="btn-de"><i class="fa-solid fa-user-plus"></i>Thêm ' + thuong(ten) + '</div>',
        duoi: duoiBuoc(dk) });
    };
  }
  function bamBen(loai, maMan, maSau) {
    function tiep() {
      var dk = DK(MB.tt), scr = MB.scr();
      boLoi(scr);
      if (!dk[loai].length) { cuonToi(loiSau(scr.querySelector('.ds-ben'), 'Vui lòng khai báo ít nhất một chủ thể ' + (loai === 'bb' ? tenBB(dk) : tenNB(dk)) + '.')); return; }
      tuLuu(dk, maSau); MB.di(maSau);
    }
    return [
      ['.btn-de', null, function () { MB.tt.dkBen = { loai: loai, i: -1 }; MB.xoaGt('II.04-05'); MB.di('II.04-05'); }, 'Nút thêm chủ thể', 'II.04-05 Kê khai chủ thể'],
      ['.ben-sua', '?', function (el) { MB.tt.dkBen = { loai: loai, i: +el.dataset.i }; MB.xoaGt('II.04-05'); MB.di('II.04-05'); }, '«Sửa» trên thẻ chủ thể', 'II.04-05 với dữ liệu của chủ thể'],
      ['.ben-xoa', '?', function (el) {
        var dk = DK(MB.tt), b = dk[loai][+el.dataset.i];
        MB.hoi('Xóa chủ thể?', 'Chủ thể «' + esc(b.ten) + '» sẽ được xóa khỏi danh sách.', [['Hủy'], ['Xóa', 'do', function () { dk[loai].splice(+el.dataset.i, 1); tuLuu(dk); MB.ve(); }]]);
      }, '«Xóa» trên thẻ chủ thể', 'hộp xác nhận xóa']
    ].concat(bamDuoi(maMan, function () { }, tiep));
  }

  /* ========== II.04-05 Kê khai chủ thể ========== */
  function benDangSua(tt) {
    var x = tt.dkBen || { loai: 'bb', i: -1 }, dk = DK(tt);
    return { loai: x.loai, i: x.i, b: x.i >= 0 && dk[x.loai][x.i] ? dk[x.loai][x.i] : null };
  }
  function oDiaChi(b) {
    var qg = b.qg || 'Việt Nam', vn = qg === 'Việt Nam';
    return truong('Quốc gia', qg, { bb: 1, ds: QG, nguon: 'Danh mục Quốc tịch, Quốc gia (trích)' }) +
      '<div class="dc-vn"' + (vn ? '' : ' style="display:none"') + '>' +
        truong('Tỉnh/Thành phố', vn ? b.tinh || '' : '', { bb: 1, ds: TINH, ph: 'Vui lòng lựa chọn Tỉnh/Thành phố', nguon: 'Danh mục địa bàn (trích)' }) +
        truong('Phường/Xã', vn ? b.xa || '' : '', { bb: 1, ds: XA[b.tinh] || [], ph: b.tinh && vn ? 'Chọn Phường/Xã' : 'Vui lòng chọn Tỉnh/Thành phố trước', nguon: 'Danh mục địa bàn (trích)' }) + '</div>' +
      '<div class="dc-nn"' + (vn ? ' style="display:none"' : '') + '>' + truong('Tỉnh/Thành phố', vn ? '' : b.tinh || '', { bb: 1, ph: 'Nhập Tỉnh/Thành phố' }) + '</div>' +
      truong('Địa chỉ chi tiết', b.dcct || '', { bb: 1, cao: 1, ph: 'Nhập số nhà, tên đường/phố, thôn/xóm/ấp...' });
  }
  function ganDiaChi(scr) {
    var qg = timFl(scr, 'Quốc gia', 1).querySelector('.ip'), vn = scr.querySelector('.dc-vn'), nn = scr.querySelector('.dc-nn'), ips = vn.querySelectorAll('.ip');
    qg.addEventListener('mb-doi', function (e) { var la = e.detail === 'Việt Nam'; vn.style.display = la ? '' : 'none'; nn.style.display = la ? 'none' : ''; });
    ips[0].addEventListener('mb-doi', function (e) {
      ips[1].dataset.ds = JSON.stringify(XA[e.detail] || []);
      var s = ips[1].querySelector(':scope > span'); if (s) { s.className = 'ph'; s.textContent = 'Chọn Phường/Xã'; }
    });
  }
  function manChuThe(tt) {
    var x = benDangSua(tt), dk = DK(tt), b = x.b || {}, ten = x.loai === 'bb' ? tenBB(dk) : tenNB(dk), ct = b.ct || 0;
    var body;
    if (x.loai === 'bb') {
      var tenCN = [0, 2, 5].indexOf(ct) >= 0 ? b.ten : '', tenTC = [1, 3, 4].indexOf(ct) >= 0 ? b.ten : '';
      body = truong('Loại chủ thể', DM_CT[ct], { bb: 1, ds: DM_CT, nguon: 'Danh mục Loại chủ thể' }) +
        nhom('', [dong({ ic: 'fa-magnifying-glass', mau: '#2563EB', chu: 'Tìm kiếm thông tin chủ thể' }),
          dong({ ic: 'fa-qrcode', mau: '#059669', chu: 'Quét mã QR trên thẻ căn cước', cls: 'k-qr' })]) +
        '<div style="height:12px"></div>' +
        '<div class="cth" data-ct="0,2,5">' + truong('Họ và tên', tenCN || '', { bb: 1, ph: 'Nhập họ và tên' }) + '</div>' +
        '<div class="cth" data-ct="0">' + truong('Ngày tháng năm sinh', ct === 0 ? b.ns || '' : '', { bb: 1, ngay: 1 }) +
          truong('Số CMND/Căn cước công dân/Chứng minh quân đội', ct === 0 ? b.so || '' : '', { bb: 1, so: 1, ph: 'Nhập đúng 12 chữ số' }) + '</div>' +
        '<div class="cth" data-ct="1,3,4">' + truong('Tên tổ chức', tenTC || '', { bb: 1, ph: 'Nhập tên tổ chức' }) + '</div>' +
        '<div class="cth" data-ct="1,3">' + truong('Mã số thuế', ct === 1 || ct === 3 ? b.so || '' : '', { bb: 1, so: 1, ph: 'Nhập mã số thuế (10 hoặc 14 chữ số)' }) + '</div>' +
        '<div class="cth" data-ct="2">' + truong('Số Hộ chiếu', ct === 2 ? b.so || '' : '', { bb: 1, ph: 'Nhập số hộ chiếu' }) +
          truong('Quốc gia cấp hộ chiếu', b.qgHc || '', { ds: QG, ph: 'Chọn quốc gia', nguon: 'Danh mục Quốc tịch, Quốc gia (trích)' }) + '</div>' +
        '<div class="cth" data-ct="5">' + truong('Thẻ cư trú', ct === 5 ? b.so || '' : '', { bb: 1, ph: 'Nhập số thẻ cư trú' }) + '</div>' +
        muc('Địa chỉ', 'fa-location-dot') + oDiaChi(b);
    } else {
      var daThem = dk.nb.some(function (n) { return n.laNguoiDK; });
      body = (x.i < 0 && !daThem ? '<div class="btn-de"><i class="fa-solid fa-user-check"></i>Thêm người đăng ký là ' + thuong(ten) + '</div>' : '') +
        truong('Tên tổ chức/cá nhân', b.ten || '', { bb: 1, ph: 'Nhập tên tổ chức hoặc họ và tên cá nhân' }) +
        muc('Địa chỉ', 'fa-location-dot') + oDiaChi(b);
    }
    return khung({ nav: nav({ tieuDe: (x.i >= 0 ? 'Sửa ' : 'Thêm ') + thuong(ten), lui: '' }), body: body,
      duoi: x.i >= 0 ? btn('Hủy', 't') + btn('Cập nhật', 'f') : btn('Thêm vào danh sách', 'f') });
  }
  function ctHienTai(scr) { return DM_CT.indexOf(gtO(scr, 'Loại chủ thể')); }
  function sauChuThe(scr) {
    var x = benDangSua(MB.tt);
    ganDiaChi(scr);
    inHoa(scr, 'Họ và tên'); inHoa(scr, 'Tên tổ chức'); inHoa(scr, 'Tên tổ chức/cá nhân');
    if (x.loai !== 'bb') return;
    var ip = timFl(scr, 'Loại chủ thể', 1).querySelector('.ip');
    function hien() { var ct = String(ctHienTai(scr)); [].forEach.call(scr.querySelectorAll('.cth'), function (k) { k.style.display = k.dataset.ct.split(',').indexOf(ct) >= 0 ? '' : 'none'; }); scr.querySelector('.k-qr').style.display = ct === '0' ? '' : 'none'; }
    ip.addEventListener('mb-doi', hien); hien();
  }
  function dienChuThe(scr, r) {
    if (ctHienTai(scr) !== r.ct) datO(scr, 'Loại chủ thể', DM_CT[r.ct]);
    var nhanTen = [0, 2, 5].indexOf(r.ct) >= 0 ? 'Họ và tên' : 'Tên tổ chức';
    datO(scr, nhanTen, r.ten);
    if (r.ct === 0) { datO(scr, 'Ngày tháng năm sinh', r.ns); datO(scr, 'Số CMND/Căn cước công dân/Chứng minh quân đội', r.so); }
    if (r.ct === 1 || r.ct === 3) datO(scr, 'Mã số thuế', r.so);
    if (r.ct === 2) { datO(scr, 'Số Hộ chiếu', r.so); datO(scr, 'Quốc gia cấp hộ chiếu', r.qgHc); }
    if (r.ct === 5) datO(scr, 'Thẻ cư trú', r.so);
    dienDiaChi(scr, r);
  }
  function dienDiaChi(scr, r) {
    datO(scr, 'Quốc gia', r.qg);
    var vn = scr.querySelector('.dc-vn'), ips = vn.querySelectorAll('.ip');
    if (r.qg === 'Việt Nam') { datIp(ips[0], r.tinh); datIp(ips[1], r.xa, 1); }
    else datIp(scr.querySelector('.dc-nn .ip'), r.tinh);
    datO(scr, 'Địa chỉ chi tiết', r.dcct);
  }
  /* Tra cứu: dữ liệu mẫu CSDL; giá trị khác bất kỳ trả một chủ thể giả lập và coi là có trên Cơ sở dữ liệu Quốc gia về dân cư */
  function timCSDL(lct, q) {
    var ct = DM_CT.indexOf(lct), hoa = q.toLocaleUpperCase('vi');
    var ds = CSDL.filter(function (r) { return r.ct === ct && (ct === 4 ? r.ten.indexOf(hoa) >= 0 : r.so.toUpperCase() === hoa); });
    if (!ds.length) {
      var mau = {}, goc = CSDL.filter(function (r) { return r.ct === ct; })[0]; Object.keys(goc).forEach(function (k) { mau[k] = goc[k]; });
      mau.ten = ({ 0: 'NGUYỄN VĂN AN', 1: 'CÔNG TY CỔ PHẦN ĐẦU TƯ HÀ THÀNH', 2: 'PARK SEO YEON', 3: 'HANA CAPITAL CO., LTD', 5: 'IVAN SOKOLOV' })[ct] || hoa;
      if (ct !== 4) mau.so = hoa; if (ct === 0) mau.ns = '21/07/1992';
      ds = [mau];
    }
    ds.forEach(function (r) { if (r.ct < 2) DAN_CU[r.so] = r.ten; });
    return ds.map(function (r) { return { goc: r, ten: r.ten, so: r.so, ngs: ct === 0 ? r.ns : '', qghc: ct === 2 ? r.qgHc : '', dc: diaChi(r) }; });
  }
  function moTraCuu() {
    var scr = MB.scr();
    MB.traChuThe({ ds: DM_CT, lct: DM_CT[ctHienTai(scr)], tim: timCSDL, chon: function (r) { dienChuThe(scr, r.goc); } });
  }
  function quetCanCuoc() {
    MB.quet(function () { dienChuThe(MB.scr(), CSDL[0]); MB.bao('Đã điền thông tin từ thẻ căn cước.'); },
      { tieuDe: 'Quét mã QR trên thẻ căn cước', ghi: 'Đưa mã QR ở mặt trước thẻ căn cước vào giữa khung' });
  }
  function themNguoiDK(el) {
    var scr = MB.scr(), r = NGUOI.ben;
    datO(scr, 'Tên tổ chức/cá nhân', r.ten); dienDiaChi(scr, r);
    MB.tt.dkNguoi = 1; el.style.display = 'none';
  }
  function docChuThe(scr, loai) {
    var qg = gtO(scr, 'Quốc gia'), b = { qg: qg, tinh: gtO(scr, 'Tỉnh/Thành phố'), xa: qg === 'Việt Nam' ? gtO(scr, 'Phường/Xã') : '', dcct: gtO(scr, 'Địa chỉ chi tiết') };
    if (loai !== 'bb') { b.ten = gtO(scr, 'Tên tổ chức/cá nhân').toUpperCase(); return b; }
    var ct = ctHienTai(scr); b.ct = ct; b.lct = DM_CT[ct];
    b.ten = ([0, 2, 5].indexOf(ct) >= 0 ? gtO(scr, 'Họ và tên') : gtO(scr, 'Tên tổ chức')).toUpperCase();
    b.so = ct === 0 ? gtO(scr, 'Số CMND/Căn cước công dân/Chứng minh quân đội') : ct === 1 || ct === 3 ? gtO(scr, 'Mã số thuế') : ct === 2 ? gtO(scr, 'Số Hộ chiếu') : ct === 5 ? gtO(scr, 'Thẻ cư trú') : '';
    b.ns = ct === 0 ? gtO(scr, 'Ngày tháng năm sinh') : '';
    if (ct === 2) b.qgHc = gtO(scr, 'Quốc gia cấp hộ chiếu');
    return b;
  }
  function luuChuThe() {
    var scr = MB.scr(), x = benDangSua(MB.tt), dk = DK(MB.tt), b = docChuThe(scr, x.loai);
    boLoi(scr);
    if (!MB.kiem(scr)) return;
    if (!MB.kiemDai([['Họ và tên', 255], ['Tên tổ chức', 255], ['Tên tổ chức/cá nhân', 255], ['Số Hộ chiếu', 50], ['Thẻ cư trú', 255], ['Địa chỉ chi tiết', 500]], scr)) return;
    function ghi() {
      if (x.loai !== 'bb' && MB.tt.dkNguoi && x.i < 0) { b.laNguoiDK = 1; MB.tt.dkNguoi = 0; }
      if (x.i >= 0) { b.laNguoiDK = dk[x.loai][x.i].laNguoiDK; dk[x.loai][x.i] = b; } else dk[x.loai].push(b);
      tuLuu(dk); MB.lui();
      MB.bao(x.i >= 0 ? 'Cập nhật thông tin chủ thể thành công.' : 'Đã thêm «' + b.ten + '» vào danh sách.');
    }
    if (x.loai !== 'bb') { ghi(); return; }
    var dau = null;
    if (b.ct === 0 && !/^\d{12}$/.test(b.so)) dau = loiO(scr, 'Số CMND/Căn cước công dân/Chứng minh quân đội', 'Số định danh/CCCD phải đúng 12 chữ số');
    if ((b.ct === 1 || b.ct === 3) && !/^(\d{10}|\d{14})$/.test(b.so)) dau = loiO(scr, 'Mã số thuế', 'Mã số thuế/Mã số doanh nghiệp không hợp lệ (phải đúng 10 hoặc 14 chữ số)');
    if (!dau && b.so && dk.bb.some(function (o, i) { return i !== x.i && o.so === b.so; })) {
      var nhanSo = { 0: 'Số CMND/Căn cước công dân/Chứng minh quân đội', 1: 'Mã số thuế', 2: 'Số Hộ chiếu', 3: 'Mã số thuế', 5: 'Thẻ cư trú' }[b.ct];
      dau = loiO(scr, nhanSo, 'Dữ liệu ' + nhanSo + ' \'' + esc(b.so) + '\' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.');
    }
    if (dau) { cuonToi(dau); return; }
    if (b.ct === 0) {
      if (DAN_CU[b.so] === b.ten) { b.khop = 1; ghi(); }
      else MB.hoi('Xác nhận lưu thông tin', 'Thông tin Bên bảo đảm (Họ và tên, Số CMND/Căn cước công dân/Chứng minh quân đội) không khớp hoặc không tồn tại trên Cơ sở dữ liệu Quốc gia về dân cư. Bạn có chắc chắn muốn tiếp tục lưu thông tin này không?', [['Không đồng ý'], ['Đồng ý', 'dam', ghi]]);
    } else if (b.ct === 1) {
      if (DAN_CU[b.so] === b.ten) { b.khop = 1; ghi(); }
      else MB.hoi('Xác nhận lưu thông tin', 'Thông tin Bên bảo đảm (Tên tổ chức, Mã số thuế) không khớp hoặc không tồn tại trên Cơ sở dữ liệu Quốc gia về dân cư. Bạn có chắc chắn muốn tiếp tục lưu thông tin này không?', [['Không đồng ý'], ['Đồng ý', 'dam', ghi]]);
    } else ghi();
  }

  /* ========== II.04-07 Bước 4: Tài sản bảo đảm ========== */
  function theDong(r, i, loai) {
    var du = loai === 'xe' ? r.nh && r.sk : r.ten && r.chu;
    var tieu = (i + 1) + '. ' + (loai === 'xe' ? r.ten + (r.nh ? ' · ' + esc(r.nh) : '') : (r.ten ? esc(r.ten) : 'Phương tiện'));
    var ct = loai === 'xe' ? ['Số khung: ' + gach(r.sk), 'Số máy: ' + gach(r.sm), 'Biển số: ' + gach(r.bs)] : ['Chủ sở hữu: ' + gach(r.chu), 'Số đăng ký, cơ quan cấp: ' + gach(r.sdk), 'Cấp phương tiện: ' + gach(r.cap)];
    var tb = [r.giay ? 'bản giấy' : '', r.dt ? 'bản điện tử' : ''].filter(function (x) { return x; }).join(', ');
    return '<div class="card vien v-' + (du ? 'ok' : 'warn') + ' the-dong" data-loai="' + loai + '" data-i="' + i + '">' +
      '<div class="hs-1" style="gap:8px;justify-content:flex-start">' + oTich('', false).replace('class="ck"', 'class="ck chon-dong" style="flex:none"') +
      '<span class="r-n" style="flex:1;min-width:0;font-weight:600;font-size:15px;line-height:20px">' + tieu + '</span>' + (du ? '' : tag('Còn thiếu')) + '</div>' +
      ct.map(function (c) { return '<div class="hs-p">' + c + '</div>'; }).join('') +
      (tb ? '<div class="hs-p">Yêu cầu thông báo: ' + tb + '</div>' : '') + '</div>';
  }
  function khopLoc(r, loc, loai) {
    if (!loc) return true;
    function co(a, b) { return !b || String(a || '').toLowerCase().indexOf(b.toLowerCase()) >= 0; }
    return loai === 'xe' ? (!loc.ten || loc.ten === 'Tất cả' || r.ten === loc.ten) && co(r.sk, loc.sk) && co(r.sm, loc.sm) && co(r.bs, loc.bs) : co(r.ten, loc.ten) && co(r.chu, loc.chu) && co(r.sdk, loc.sdk);
  }
  function khoiDong(dk, loai) {
    var ds = dk[loai], loc = dk['loc' + loai], hien = ds.filter(function (r) { return khopLoc(r, loc, loai); }).length;
    var xe = loai === 'xe', ten = xe ? 'số khung' : 'phương tiện';
    return '<div class="fl-n" style="margin-top:4px">' + (xe ? 'Số khung' : 'Phương tiện') + '<span class="sao-bb">*</span></div>' +
      (xe ? hop(LUU_Y_BS, 'vang') : '') +
      '<div style="display:flex;gap:10px;margin:6px 0 8px">' + (btn('Thêm ' + ten, 't', 'fa-plus') + btn('Xóa ' + ten, 'r', 'fa-trash')).replace(/class="btn (t|r)"/g, 'class="btn $1" style="font-size:15px"') + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin:2px 0 8px;font-size:14px"><span class="lk"><i class="fa-solid fa-filter"></i> Tìm kiếm ' + ten + '</span>' +
        (loc ? '<span class="hs-p">Đang hiển thị ' + hien + '/' + ds.length + ' · <span class="lk">Xóa lọc</span></span>' : '<span class="hs-p">' + ds.length + ' ' + ten + '</span>') + '</div>' +
      (hien ? oTich('Chọn tất cả', false).replace('class="ck"', 'class="ck chon-het" data-loai="' + loai + '"') : '') +
      '<div class="ds-dong">' + (ds.length ? ds.map(function (r, i) { return khopLoc(r, loc, loai) ? theDong(r, i, loai) : ''; }).join('') : trongKq('Chưa có dữ liệu.', xe ? 'fa-car-side' : 'fa-ship')) + '</div>' +
      (xe && dk.canCM ? khoiTep(dk.f4.tlCM || [], 'Tài liệu chứng minh quyền sở hữu phương tiện', { bb: 1, ghi: 'Chỉ nhận 01 tệp định dạng .pdf. Dung lượng tệp tin tối đa 20MB.' }).replace('class="khoi-tep"', 'class="khoi-tep k-cm"') : '') +
      nhom('', [dong({ ic: 'fa-file-excel', mau: '#047857', chu: 'Tải file mẫu ' + ten, phu: xe ? 'Mau_Import_SoKhung.xlsx' : 'Mau_Import_PhuongTien.xlsx' }),
        dong({ ic: 'fa-file-import', mau: '#2563EB', chu: 'Gửi tệp tin danh sách ' + ten, phu: 'Tệp Excel (.xls, .xlsx)' })]) + '<div style="height:10px"></div>';
  }
  function manBuoc4(tt) {
    var dk = DK(tt), f = dk.f4 || {}, t = dk.tich;
    function k(key, html) { return oTich(tenLTS(key), !!t[key]).replace('class="ck"', 'class="ck ck-ts" data-ts="' + key + '" style="align-items:flex-start;line-height:21px;margin:10px 0 6px"') + '<div class="k-ts" data-ts="' + key + '" style="padding-left:6px">' + html + '</div>'; }
    var qts = truong('Tên quyền tài sản được dùng để bảo đảm', f.qTen || '', { bb: 1, cao: 1, ph: 'Kê khai tên quyền cụ thể hoặc các, tất cả quyền tài sản.' }) +
      '<div class="fl-n">Căn cứ phát sinh quyền<span class="sao-bb">*</span></div><div class="grp g-can">' + chon('Quyền tài sản phát sinh từ hợp đồng', '', f.qCan === 0) + chon('Quyền tài sản phát sinh từ căn cứ khác', '', f.qCan === 1) + '</div><div style="height:12px"></div>' +
      '<div class="k-qhd">' + truong('Tên hợp đồng', f.qHdTen || '', { bb: 1, ph: 'Nhập tên hợp đồng' }) + truong('Số hợp đồng', f.qHdSo || '', { ph: 'Nhập số hợp đồng' }) +
        truong('Thời điểm có hiệu lực', f.qHdNgay || '', { bb: 1, ngay: 1 }) +
        truong('Các bên tham gia xác lập hợp đồng', f.qHdBen || '', { bb: 1, cao: 1, ph: 'Nhập các bên tham gia xác lập hợp đồng' }) + '</div>' +
      '<div class="k-qck">' + truong('Tên căn cứ', f.qCkTen || '', { bb: 1, ph: 'Nhập tên căn cứ' }) + truong('Tên chủ thể ban hành căn cứ', f.qCkChu || '', { bb: 1, ph: 'Nhập tên chủ thể ban hành căn cứ' }) +
        truong('Số căn cứ', f.qCkSo || '', { ph: 'Nhập số căn cứ' }) +
        truong('Thời điểm có hiệu lực hoặc thời điểm ký', f.qCkNgay || '', { bb: 1, ngay: 1 }) + '</div>';
    var hh = oTich('Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh', f.hhLc).replace('class="ck"', 'class="ck ck-hh" data-h="lc"') +
      '<div class="k-hh" data-h="lc">' + truong('Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', f.hhTen || '', { bb: 1, cao: 1, ph: 'Kê khai tên hàng hóa.' }) + '</div>' +
      oTich('Kho hàng', f.hhKho).replace('class="ck"', 'class="ck ck-hh" data-h="kho"') +
      '<div class="k-hh" data-h="kho">' + truong('Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', f.hhDc || '', { bb: 1, cao: 1, ph: 'Nhập địa chỉ, số hiệu hoặc dấu hiệu của vị trí kho hàng' }) + '</div>';
    var ck = truong('Mô tả chứng khoán', f.ckMt || '', { bb: 1, cao: 1, ph: 'Nhập mô tả chứng khoán' }) +
      '<div class="fl-n">Thời điểm đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 10px">' + truong('Giờ', f.ckGio || '', { bb: 1, so: 1, ph: 'hh' }) + truong('Phút', f.ckPhut || '', { bb: 1, so: 1, ph: 'mm' }) + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:0 10px">' + truong('Ngày', f.ckNgay || '', { bb: 1, so: 1, ph: 'dd' }) + truong('Tháng', f.ckThang || '', { bb: 1, so: 1, ph: 'mm' }) + truong('Năm', f.ckNam || '', { bb: 1, so: 1, ph: 'yyyy' }) + '</div>' +
      '<div class="k-ck1">' + khoiTep(f.ckTl1 || [], CK_TL1, { bb: 1 }) + '</div><div class="k-ck2">' + khoiTep(f.ckTl2 || [], CK_TL2, { bb: 1 }) + '</div>' +
      '<div class="hint">Dung lượng mỗi tệp tin tối đa 20MB.</div><div style="height:12px"></div>';
    var moTa = function (key, v) { return '<div class="mt-' + key + '">' + truong('', v || '', { cao: 1, ph: 'Nhập mô tả tài sản' }) + '</div>'; };
    return khung({ nav: dk.tb ? nav({ tieuDe: dk.tb, lui: '' }) : navBuoc(dk),
      body: (dk.tb ? '' : tienDo(3, dk)) +
        '<div class="fl-n lb-lts">Loại tài sản<span class="sao-bb">*</span></div>' +
        k('xe', khoiDong(dk, 'xe')) + k('pt', khoiDong(dk, 'pt')) + k('qts', qts) +
        k('cay', moTa('cay', f.cayMt)) +
        k('hh', hh) + k('ck', ck) +
        k('ds', moTa('ds', f.dsMt)),
      duoi: dk.tb ? btn('Lưu', 'f') : duoiBuoc(dk, 1) });
  }
  function docB4(scr) {
    var f = {}, tich = {};
    [].forEach.call(scr.querySelectorAll('.ck-ts'), function (c) { if (ckOn(c)) tich[c.dataset.ts] = 1; });
    function v(sel) { var o = scr.querySelector(sel + ' textarea, ' + sel + ' input'); return o ? o.value.trim() : ''; }
    f.qTen = gtA(scr, 'Tên quyền tài sản được dùng để bảo đảm'); f.qCan = rdChon(scr.querySelector('.g-can'));
    f.qHdTen = gtA(scr, 'Tên hợp đồng'); f.qHdSo = gtA(scr, 'Số hợp đồng'); f.qHdNgay = gtA(scr, 'Thời điểm có hiệu lực'); f.qHdBen = gtA(scr, 'Các bên tham gia xác lập hợp đồng');
    f.qCkTen = gtA(scr, 'Tên căn cứ'); f.qCkChu = gtA(scr, 'Tên chủ thể ban hành căn cứ'); f.qCkSo = gtA(scr, 'Số căn cứ'); f.qCkNgay = gtA(scr, 'Thời điểm có hiệu lực hoặc thời điểm ký');
    f.cayMt = v('.mt-cay'); f.dsMt = v('.mt-ds');
    f.hhLc = ckOn(scr.querySelector('.ck-hh[data-h="lc"]')); f.hhKho = ckOn(scr.querySelector('.ck-hh[data-h="kho"]'));
    f.hhTen = gtA(scr, 'Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa'); f.hhDc = gtA(scr, 'Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng');
    f.ckMt = gtA(scr, 'Mô tả chứng khoán'); f.ckGio = gtA(scr, 'Giờ'); f.ckPhut = gtA(scr, 'Phút'); f.ckNgay = gtA(scr, 'Ngày'); f.ckThang = gtA(scr, 'Tháng'); f.ckNam = gtA(scr, 'Năm');
    f.ckTl1 = docTep(scr.querySelector('.k-ck1 .khoi-tep')); f.ckTl2 = docTep(scr.querySelector('.k-ck2 .khoi-tep')); f.tlCM = docTep(scr.querySelector('.k-cm'));
    return { f: f, tich: tich };
  }
  function luuB4(scr) {
    if (!scr.querySelector('.ck-ts')) return;
    var dk = DK(MB.tt), d = docB4(scr);
    dk.f4 = d.f; dk.tich = d.tich;
  }
  function sauB4(scr) {
    var dk = DK(MB.tt);
    function hien() {
      [].forEach.call(scr.querySelectorAll('.ck-ts'), function (c) { scr.querySelector('.k-ts[data-ts="' + c.dataset.ts + '"]').style.display = ckOn(c) ? '' : 'none'; });
      var can = rdChon(scr.querySelector('.g-can'));
      scr.querySelector('.k-qhd').style.display = can === 0 ? '' : 'none';
      scr.querySelector('.k-qck').style.display = can === 1 ? '' : 'none';
      [].forEach.call(scr.querySelectorAll('.ck-hh'), function (c) { scr.querySelector('.k-hh[data-h="' + c.dataset.h + '"]').style.display = ckOn(c) ? '' : 'none'; });
    }
    [].forEach.call(scr.querySelectorAll('.ck-ts'), function (c) {
      c.addEventListener('mb-doi', function (e) {
        var key = c.dataset.ts;
        if (e.detail && key === 'xe' && !dk.xe.length) { luuB4(scr); dk.xe.push(dongXe()); MB.ve(); return; }
        if (e.detail && key === 'pt' && !dk.pt.length) { luuB4(scr); dk.pt.push(dongPt()); MB.ve(); return; }
        if (!e.detail && (key === 'cay' || key === 'ds')) { var o = scr.querySelector('.mt-' + key + ' textarea'); if (o) o.value = ''; }
      });
    });
    [].forEach.call(scr.querySelectorAll('.chon-het'), function (c) {
      var ds = scr.querySelectorAll('.the-dong[data-loai="' + c.dataset.loai + '"] .chon-dong');
      function dat(o, on) { o.querySelector('i').className = on ? 'fa-solid fa-square-check' : 'fa-regular fa-square'; }
      c.addEventListener('mb-doi', function (e) { [].forEach.call(ds, function (o) { dat(o, e.detail); }); });
      [].forEach.call(ds, function (o) { o.addEventListener('mb-doi', function () { dat(c, [].every.call(ds, ckOn)); }); });
    });
    ['.k-ck1 .khoi-tep', '.k-ck2 .khoi-tep', '.k-cm'].forEach(function (s) { chiPdf(scr.querySelector(s)); });
    hien();
    scr.querySelector('.body').addEventListener('mb-doi', function () { var e = scr.querySelector('.lb-lts + .er'); if (e) e.remove(); hien(); luuB4(scr); tuLuu(dk, 'II.04-07'); });
    scr.querySelector('.body').addEventListener('input', function () { luuB4(scr); });
  }
  function themDong(loai) { var scr = MB.scr(), dk = DK(MB.tt); luuB4(scr); dk[loai].push(loai === 'xe' ? dongXe() : dongPt()); dk['loc' + loai] = null; tuLuu(dk); MB.tt.dkDong = { loai: loai, i: dk[loai].length - 1, moi: 1 }; MB.xoaGt('II.04-08'); MB.di('II.04-08'); }
  function xoaDong(loai) {
    var scr = MB.scr(), dk = DK(MB.tt), chon = [];
    [].forEach.call(scr.querySelectorAll('.the-dong[data-loai="' + loai + '"]'), function (c) { if (ckOn(c.querySelector('.chon-dong'))) chon.push(+c.dataset.i); });
    var ten = loai === 'xe' ? 'số khung' : 'phương tiện';
    if (!chon.length) { MB.hoi('Lỗi xóa ' + ten, 'Vui lòng tích chọn ít nhất một ' + ten + ' để thực hiện thao tác xóa.', [['Đóng', 'dam']]); return; }
    luuB4(scr); dk[loai] = dk[loai].filter(function (r, i) { return chon.indexOf(i) < 0; }); tuLuu(dk); MB.ve();
    MB.bao('Đã xóa ' + chon.length + ' ' + ten + '.');
  }
  function moLoc(loai) {
    var dk = DK(MB.tt), loc = dk['loc' + loai] || {}, xe = loai === 'xe';
    MB.bang({ tieuDe: xe ? 'Tìm kiếm số khung' : 'Tìm kiếm phương tiện',
      noiDung: xe ? truong('Tên phương tiện', loc.ten || 'Tất cả', { ds: ['Tất cả'].concat(TEN_PT), nguon: 'Danh mục Tên phương tiện' }) + truong('Số khung', loc.sk || '', { ph: 'Nhập số khung...' }) + truong('Số máy', loc.sm || '', { ph: 'Nhập số máy...' }) + truong('Biển số', loc.bs || '', { ph: 'Nhập biển số...' })
        : truong('Tên phương tiện', loc.ten || '', { ph: 'Nhập tên phương tiện...' }) + truong('Tên chủ phương tiện', loc.chu || '', { ph: 'Nhập tên chủ phương tiện...' }) + truong('Số đăng ký', loc.sdk || '', { ph: 'Nhập số đăng ký...' }),
      duoi: btn('Xóa lọc', 't') + btn('Tìm kiếm', 'f'),
      bam: [['.btn', 'Xóa lọc', function () { MB.dong(); luuB4(MB.scr()); dk['loc' + loai] = null; MB.ve(); }],
        ['.btn', 'Tìm kiếm', function (el) {
          var g = el.closest('.lop'), l = xe ? { ten: gtO(g, 'Tên phương tiện'), sk: gtO(g, 'Số khung'), sm: gtO(g, 'Số máy'), bs: gtO(g, 'Biển số') } : { ten: gtO(g, 'Tên phương tiện'), chu: gtO(g, 'Tên chủ phương tiện'), sdk: gtO(g, 'Số đăng ký') };
          var co = Object.keys(l).some(function (k) { return l[k] && l[k] !== 'Tất cả'; });
          MB.dong(); luuB4(MB.scr()); dk['loc' + loai] = co ? l : null; MB.ve();
        }]] });
  }
  function moNhapExcel(loai) {
    var xe = loai === 'xe', tep = null;
    var d = MB.bang({ tieuDe: xe ? 'Nhập danh sách số khung' : 'Nhập danh sách phương tiện',
      noiDung: '<div class="hint" style="margin:0 0 10px">Chỉ nhận tệp Excel (.xls, .xlsx) theo file mẫu ' + (xe ? 'Mau_Import_SoKhung.xlsx' : 'Mau_Import_PhuongTien.xlsx') + '.</div>' +
        '<div class="grp tep-x" style="display:none"></div>' + btn('Chọn tệp tin', 't', 'fa-folder-open') + '<div class="kq-x" style="margin-top:12px"></div>',
      duoi: btn('Hủy', 't') + btn('Gửi tệp tin', 'f').replace('class="btn f"', 'class="btn f khoa"'),
      bam: [['.btn', 'Hủy', MB.dong],
        ['.btn', 'Chọn tệp tin', function (el) {
          tep = xe ? ['Danh_sach_so_khung_12_2026.xlsx', '18 KB'] : ['Danh_sach_phuong_tien_12_2026.xlsx', '16 KB'];
          var g = el.closest('.lop').querySelector('.tep-x'); g.style.display = ''; g.innerHTML = dong({ ic: 'fa-file-excel', mau: '#047857', chu: tep[0], phu: tep[1], chev: false });
          el.closest('.lop').querySelector('.btn.khoa').classList.remove('khoa');
        }],
        ['.btn', 'Gửi tệp tin', function (el) {
          var g = el.closest('.lop'), kq = g.querySelector('.kq-x');
          if (!tep) return;
          var dk = DK(MB.tt); luuB4(MB.scr());
          var moiDs = xe ? [{ ten: 'Ô tô', nh: 'Toyota Vios, màu trắng', sk: 'RLHJF1840LY123456', sm: '2NRX428713', bs: '30K-482.16', giay: false, dt: false, cq: '' },
            { ten: 'Mô tô', nh: 'Honda Vision, màu đỏ', sk: 'RLHJF5810PY204517', sm: 'JF58E-2045171', bs: '29H1-563.08', giay: false, dt: false, cq: '' }]
            : [{ ten: 'Tàu cá vỏ thép, Hải Đăng 01', chu: 'CÔNG TY TNHH THỦY SẢN BIỂN ĐÔNG', sdk: 'ĐNa-90512-TS, Chi cục Thủy sản Thành phố Đà Nẵng', cap: 'VR-SB', giay: false, dt: false, cq: '' },
              { ten: 'Sà lan tự hành, Minh Phát 08', chu: 'CÔNG TY CỔ PHẦN VẬN TẢI THỦY MINH PHÁT', sdk: 'HP-3268, Chi cục Đăng kiểm số 3', cap: 'VR-SI', giay: false, dt: false, cq: '' }];
          moiDs = moiDs.filter(function (m) { return !dk[loai].some(function (r) { return xe ? r.sk === m.sk : r.sdk === m.sdk; }); });
          dk[loai] = dk[loai].filter(function (r) { return xe ? r.sk || r.nh : r.ten || r.chu; }).concat(moiDs); dk['loc' + loai] = null; tuLuu(dk);
          var loi = xe ? ['Dòng 6: Số khung chứa ký tự không hợp lệ.', 'Dòng 7: Nhãn hiệu, màu sơn không được để trống.'] : ['Dòng 6: Tên/Họ tên chủ sở hữu không được để trống.'];
          kq.innerHTML = '<div class="fl-n">Kết quả nhập: ' + moiDs.length + ' dòng hợp lệ, ' + loi.length + ' dòng lỗi bị loại</div>' + loi.map(function (x) { return erH(x); }).join('');
          g.querySelector('.sh-f').innerHTML = btn('Đóng', 'f');
          var dong2 = g.querySelector('.sh-f .btn'); dong2.dataset.tt = '1'; dong2.addEventListener('click', function (e) { e.stopPropagation(); MB.dong(); MB.ve(); });
          MB.bao('Đã nhập ' + moiDs.length + ' dòng hợp lệ; ' + loi.length + ' dòng lỗi bị loại.');
        }]] });
    return d;
  }
  function kiemDong(dk, loai) {
    var loi = [], sk = {};
    dk[loai].forEach(function (r, i) {
      var l = [], n = 'Dòng ' + (i + 1) + ': ';
      if (loai === 'xe') {
        if (!r.nh) l.push(n + 'Nhãn hiệu, màu sơn không được để trống.');
        if (!r.sk) l.push(n + 'Số khung không được để trống.');
        else if (!/^[A-Za-z0-9-]+$/.test(r.sk)) l.push(n + 'Số khung chứa ký tự không hợp lệ.');
        else if (sk[r.sk.toUpperCase()]) l.push(n + 'Số khung bị trùng lặp.');
        if (r.sk) sk[r.sk.toUpperCase()] = 1;
        if (r.bs && /\(\s*[TV]\s*\)/i.test(r.bs)) l.push('Biển số "' + esc(r.bs) + '" không được chứa "(T)" hoặc "(V)". Vui lòng nhập Biển số theo Giấy chứng nhận, bỏ phần "(T)" hoặc "(V)".');
      } else {
        if (!r.ten) l.push(n + 'Tên phương tiện không được để trống.');
        if (!r.chu) l.push(n + 'Tên/Họ tên chủ sở hữu không được để trống.');
      }
      if ((r.giay || r.dt) && !r.cq) l.push(n + 'Vui lòng nhập Tên và địa chỉ cơ quan tiếp nhận thông báo.');
      if (!r.giay && !r.dt && r.cq) l.push(n + 'Vui lòng chọn yêu cầu thông báo bằng bản giấy hoặc bản điện tử.');
      if (l.length) loi.push([i, l]);
    });
    return loi;
  }
  /* xong: hàm gọi khi hợp lệ, dùng cho phiếu do phần khác gửi sang */
  function tiepB4(xong) {
    var scr = MB.scr(), dk = DK(MB.tt);
    luuB4(scr); boLoi(scr);
    var f = dk.f4, t = dk.tich, dau = null;
    if (!Object.keys(t).length) { cuonToi(loiSau(scr.querySelector('.lb-lts'), 'Vui lòng tích chọn ít nhất một Loại tài sản.')); return; }
    if (t.ck) {
      if (!f.ckTl1.length) dau = loiSau(scr.querySelector('.k-ck1 .fl-n'), 'Vui lòng đính kèm Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm.');
      if (!f.ckTl2.length) dau = dau || loiSau(scr.querySelector('.k-ck2 .fl-n'), 'Vui lòng đính kèm Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung.');
    }
    var ok = MB.kiem(scr);
    ['cay', 'ds'].forEach(function (k) { if (t[k] && !f[k + 'Mt']) { var ip = scr.querySelector('.mt-' + k + ' .ip'); ip.classList.add('err'); dau = dau || loiSau(ip, 'Đây là trường bắt buộc'); } });
    if (t.qts && f.qCan < 0) dau = dau || loiSau(scr.querySelector('.g-can'), 'Vui lòng chọn căn cứ phát sinh quyền: từ hợp đồng hoặc từ căn cứ khác.');
    if (t.qts && f.qCan === 0 && soNgay(f.qHdNgay) > soNgay(HOM_NAY)) dau = loiO(scr, 'Thời điểm có hiệu lực', 'Thời điểm có hiệu lực không được lớn hơn ngày hiện tại') || dau;
    if (t.qts && f.qCan === 1 && soNgay(f.qCkNgay) > soNgay(HOM_NAY)) dau = loiO(scr, 'Thời điểm có hiệu lực hoặc thời điểm ký', 'Thời điểm có hiệu lực hoặc thời điểm ký không được lớn hơn ngày hiện tại') || dau;
    if (t.hh && !f.hhLc && !f.hhKho) dau = dau || loiSau(scr.querySelector('.ck-hh[data-h="kho"]'), 'Vui lòng chọn ít nhất một: Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh hoặc Kho hàng.');
    ['xe', 'pt'].forEach(function (loai) {
      if (!t[loai]) return;
      if (!dk[loai].length) { dau = dau || loiSau(scr.querySelector('.k-ts[data-ts="' + loai + '"] .ds-dong'), 'Đây là trường bắt buộc'); return; }
      kiemDong(dk, loai).forEach(function (x) {
        var c = scr.querySelector('.the-dong[data-loai="' + loai + '"][data-i="' + x[0] + '"]') || scr.querySelector('.k-ts[data-ts="' + loai + '"] .ds-dong');
        x[1].forEach(function (l) { c.insertAdjacentHTML('beforeend', erH(l)); }); dau = dau || c;
      });
    });
    if (!ok || dau) { if (dau) cuonToi(dau); return; }
    /* Các trường hợp cảnh báo khi Tiếp tục (dữ liệu mẫu nêu ở thuyết minh) */
    function hopDo(chu) { return '<div style="text-align:center"><i class="fa-solid fa-circle-xmark" style="color:#DC2626;font-size:34px;margin-bottom:8px"></i><br>' + chu + '</div>'; }
    var moTa = [t.cay ? f.cayMt : '', t.ds ? f.dsMt : ''].join(' ');
    if (NGOAI_TQ.test(moTa)) { MB.hoi('Thông báo', hopDo('Tài sản không thuộc thẩm quyền đăng ký của Bộ Tư pháp'), [['Đóng', 'dam']]); return; }
    var keBien = (t.xe && dk.xe.some(function (r) { return KE_BIEN_SK.indexOf(r.sk) >= 0; })) || dk.bb.some(function (b) { return KE_BIEN_SO.indexOf(b.so) >= 0; });
    if (keBien) { MB.hoi('CẢNH BÁO KÊ BIÊN', hopDo('Tài sản hoặc Chủ thể đang nằm trong danh sách thi hành án'), [['Đóng', 'dam']]); return; }
    var maCK = t.ck && VSDC.filter(function (m) { return new RegExp('\\b' + m + '\\b').test(f.ckMt); })[0];
    if (maCK) { MB.hoi('Thông báo', hopDo('Mã chứng khoán ' + maCK + ' đã được lưu ký tập trung'), [['Đóng', 'dam']]); return; }
    var kcc = t.xe && dk.xe.filter(function (r) { return KHONG_CHINH_CHU.indexOf(r.sk) >= 0; })[0];
    if (kcc && !(f.tlCM && f.tlCM.length)) {
      MB.hoi('CẢNH BÁO', '<div style="text-align:center"><i class="fa-solid fa-triangle-exclamation" style="color:#D97706;font-size:34px;margin-bottom:8px"></i><br>Phương tiện có số khung ' + esc(kcc.sk) + ' không thuộc sở hữu của Bên bảo đảm theo dữ liệu đăng ký phương tiện. Vui lòng tải lên tài liệu chứng minh.</div>',
        [['Đóng', 'dam', function () { dk.canCM = 1; MB.ve(); MB.sau(function () { cuonToi(MB.$('.k-cm')); }, 300); }]]);
      return;
    }
    if (dk.tb) { if (typeof xong === 'function') xong(dk); return; }
    if (dk.capNhat) { MB.tt.dk = null; MB.tt.hoSoNhap = null; MB.di('II.10-01'); MB.bao('Cập nhật thông tin hồ sơ thành công.'); return; }
    tuLuu(dk, 'II.04-09'); MB.xoaGt('II.04-09'); MB.di('II.04-09');
  }

  /* ========== II.04-08 Kê khai một dòng Số khung, Phương tiện ========== */
  function dongDangSua(tt) {
    var x = tt.dkDong || { loai: 'xe', i: 0 }, dk = DK(tt);
    if (!dk[x.loai][x.i]) { dk[x.loai][x.i] = x.loai === 'xe' ? dongXe() : dongPt(); }
    return { loai: x.loai, i: x.i, moi: x.moi, r: dk[x.loai][x.i] };
  }
  function manDong(tt) {
    var x = dongDangSua(tt), r = x.r, xe = x.loai === 'xe';
    var body = (xe ? truong('Tên phương tiện', r.ten || TEN_PT[0], { bb: 1, ds: TEN_PT, nguon: 'Danh mục Tên phương tiện' }) +
        truong('Nhãn hiệu, màu sơn', r.nh, { bb: 1, ph: 'Nhập nhãn hiệu và màu sơn phương tiện' }) +
        truong('Số khung', r.sk, { bb: 1, quet: 1, ph: 'Nhập số khung' }) +
        truong('Số máy', r.sm, { ph: 'Nhập số máy phương tiện' }) +
        truong('Biển số', r.bs, { ph: 'Nhập biển số theo Giấy chứng nhận' })
      : truong('Tên phương tiện, nhãn hiệu', r.ten, { bb: 1, ph: 'Nhập tên phương tiện, nhãn hiệu' }) +
        truong('Tên/Họ tên chủ phương tiện/Chủ sở hữu', r.chu, { bb: 1, ph: 'Nhập tên/họ tên chủ phương tiện/chủ sở hữu' }) +
        truong('Số đăng ký, cơ quan cấp giấy chứng nhận', r.sdk, { ph: 'Nhập số đăng ký và cơ quan cấp giấy chứng nhận' }) +
        truong('Cấp phương tiện', r.cap, { ph: 'Nhập cấp phương tiện' })) +
      muc('Yêu cầu thông báo thế chấp phương tiện', 'fa-envelope-open-text') +
      oTich('Thông báo bản giấy', r.giay).replace('class="ck"', 'class="ck ck-giay"') + oTich('Thông báo bản điện tử', r.dt).replace('class="ck"', 'class="ck ck-dt"') +
      '<div style="height:8px"></div>' + truong('Tên và địa chỉ cơ quan tiếp nhận thông báo', r.cq, { cao: 1, ph: 'Nhập tên và địa chỉ cơ quan tiếp nhận thông báo' });
    return khung({ nav: nav({ tieuDe: (xe ? 'Số khung' : 'Phương tiện') + ' dòng ' + (x.i + 1), lui: '' }), body: body, duoi: btn('Xóa dòng', 'r', 'fa-trash') + btn('Lưu', 'f') });
  }
  /* Tích Thông báo bản giấy hoặc bản điện tử thì Tên và địa chỉ cơ quan tiếp nhận thông báo có dấu * */
  function sauDong(scr) {
    var n = [].filter.call(scr.querySelectorAll('.fl-n'), function (e) { return e.textContent.indexOf('Tên và địa chỉ cơ quan tiếp nhận thông báo') === 0; })[0];
    function hien() {
      var can = ckOn(scr.querySelector('.ck-giay')) || ckOn(scr.querySelector('.ck-dt')), s = n.querySelector('.sao-bb');
      if (can && !s) n.insertAdjacentHTML('beforeend', '<span class="sao-bb">*</span>');
      if (!can && s) s.remove();
    }
    if (!n) return;
    scr.addEventListener('mb-doi', hien); hien();
  }
  function luuDong() {
    var scr = MB.scr(), dk = DK(MB.tt), x = dongDangSua(MB.tt), xe = x.loai === 'xe', dau = null;
    boLoi(scr);
    var r = xe ? { ten: gtO(scr, 'Tên phương tiện'), nh: gtO(scr, 'Nhãn hiệu, màu sơn'), sk: gtO(scr, 'Số khung'), sm: gtO(scr, 'Số máy'), bs: gtO(scr, 'Biển số') }
      : { ten: gtO(scr, 'Tên phương tiện, nhãn hiệu'), chu: gtO(scr, 'Tên/Họ tên chủ phương tiện/Chủ sở hữu'), sdk: gtO(scr, 'Số đăng ký, cơ quan cấp giấy chứng nhận'), cap: gtO(scr, 'Cấp phương tiện') };
    r.giay = ckOn(scr.querySelector('.ck-giay')); r.dt = ckOn(scr.querySelector('.ck-dt')); r.cq = gtO(scr, 'Tên và địa chỉ cơ quan tiếp nhận thông báo');
    var ok = MB.kiem(scr);
    if (xe) {
      if (r.sk && !/^[A-Za-z0-9-]+$/.test(r.sk)) dau = loiO(scr, 'Số khung', 'Số khung chứa ký tự không hợp lệ.');
      else if (r.sk && dk.xe.some(function (o, i) { return i !== x.i && o.sk && o.sk.toUpperCase() === r.sk.toUpperCase(); })) dau = loiO(scr, 'Số khung', 'Số khung bị trùng lặp.');
      if (r.sm && !/^[A-Za-z0-9-]+$/.test(r.sm)) dau = dau || loiO(scr, 'Số máy', 'Số máy chứa ký tự không hợp lệ.');
      if (r.bs && /\(\s*[TV]\s*\)/i.test(r.bs)) dau = dau || loiO(scr, 'Biển số', 'Biển số "' + esc(r.bs) + '" không được chứa "(T)" hoặc "(V)". Vui lòng nhập Biển số theo Giấy chứng nhận, bỏ phần "(T)" hoặc "(V)".');
    } else if (r.sdk && dk.pt.some(function (o, i) { return i !== x.i && o.sdk === r.sdk; })) dau = loiO(scr, 'Số đăng ký, cơ quan cấp giấy chứng nhận', 'Số đăng ký bị trùng lặp.');
    if ((r.giay || r.dt) && !r.cq) dau = dau || loiO(scr, 'Tên và địa chỉ cơ quan tiếp nhận thông báo', 'Vui lòng nhập Tên và địa chỉ cơ quan tiếp nhận thông báo.');
    if (!r.giay && !r.dt && r.cq) dau = dau || loiO(scr, 'Tên và địa chỉ cơ quan tiếp nhận thông báo', 'Vui lòng chọn yêu cầu thông báo bằng bản giấy hoặc bản điện tử.');
    if (!ok || dau) { if (dau) cuonToi(dau); return; }
    if (!MB.kiemDai(xe ? [['Nhãn hiệu, màu sơn', 255], ['Số khung', 50], ['Số máy', 50], ['Biển số', 50]]
      : [['Tên phương tiện, nhãn hiệu', 255], ['Tên/Họ tên chủ phương tiện/Chủ sở hữu', 255], ['Số đăng ký, cơ quan cấp giấy chứng nhận', 50], ['Cấp phương tiện', 50]], scr)) return;
    dk[x.loai][x.i] = r; MB.tt.dkDong = null; tuLuu(dk);
    MB.lui(); MB.bao('Đã lưu thông tin ' + (xe ? 'số khung' : 'phương tiện') + ' dòng ' + (x.i + 1) + '.');
  }

  /* ========== II.04-09 Bước 5: Xem lại và gửi hồ sơ ========== */
  function nhomXem(tieu, ds, sua) { return '<div class="gh">' + tieu + (sua ? '<span class="sua" data-di="' + sua + '" style="color:var(--tint)">Sửa</span>' : '') + '</div><div class="grp">' + ds.join('') + '</div>'; }
  function xemTS(dk) {
    var f = dk.f4 || {}, t = dk.tich, h = '';
    LTS.forEach(function (l) {
      var k = l[0]; if (!t[k]) return;
      var dsk = [];
      if (k === 'xe') dk.xe.forEach(function (r, i) {
        dsk.push(kv('Số khung dòng ' + (i + 1), '<b>' + gach(r.sk) + '</b>'), kv('Tên phương tiện', gach(r.ten)), kv('Nhãn hiệu, màu sơn', gach(r.nh)), kv('Số máy', gach(r.sm)), kv('Biển số', gach(r.bs)),
          kv('Thông báo bản giấy', r.giay ? 'Có' : '---'), kv('Thông báo bản điện tử', r.dt ? 'Có' : '---'), kv('Tên và địa chỉ cơ quan tiếp nhận thông báo', gach(r.cq)));
      });
      if (k === 'xe' && f.tlCM && f.tlCM.length) dsk.push(dongTep(f.tlCM[0], false));
      if (k === 'pt') dk.pt.forEach(function (r, i) {
        dsk.push(kv('Phương tiện dòng ' + (i + 1), '<b>' + gach(r.ten) + '</b>'), kv('Tên/Họ tên chủ phương tiện/Chủ sở hữu', gach(r.chu)), kv('Số đăng ký, cơ quan cấp giấy chứng nhận', gach(r.sdk)), kv('Cấp phương tiện', gach(r.cap)),
          kv('Thông báo bản giấy', r.giay ? 'Có' : '---'), kv('Thông báo bản điện tử', r.dt ? 'Có' : '---'), kv('Tên và địa chỉ cơ quan tiếp nhận thông báo', gach(r.cq)));
      });
      if (k === 'qts') {
        dsk.push(kv('Tên quyền tài sản được dùng để bảo đảm', gach(f.qTen)), kv('Căn cứ phát sinh quyền', f.qCan === 1 ? 'Quyền tài sản phát sinh từ căn cứ khác' : 'Quyền tài sản phát sinh từ hợp đồng'));
        if (f.qCan === 1) dsk.push(kv('Tên căn cứ', gach(f.qCkTen)), kv('Tên chủ thể ban hành căn cứ', gach(f.qCkChu)), kv('Số căn cứ', gach(f.qCkSo)), kv('Thời điểm có hiệu lực hoặc thời điểm ký', gach(f.qCkNgay)));
        else dsk.push(kv('Tên hợp đồng', gach(f.qHdTen)), kv('Số hợp đồng', gach(f.qHdSo)), kv('Thời điểm có hiệu lực', gach(f.qHdNgay)), kv('Các bên tham gia xác lập hợp đồng', gach(f.qHdBen)));
      }
      if (k === 'cay') dsk.push(kv('Mô tả', gach(f.cayMt)));
      if (k === 'ds') dsk.push(kv('Mô tả', gach(f.dsMt)));
      if (k === 'hh') {
        dsk.push(kv('Hàng hóa luân chuyển / Kho hàng', [f.hhLc ? 'Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh' : '', f.hhKho ? 'Kho hàng' : ''].filter(function (x) { return x; }).join('; ')));
        if (f.hhLc) dsk.push(kv('Tên hàng hóa, giá trị hàng hóa hoặc loại hàng hóa', gach(f.hhTen)));
        if (f.hhKho) dsk.push(kv('Địa chỉ hoặc số hiệu kho hoặc dấu hiệu khác của vị trí kho hàng', gach(f.hhDc)));
      }
      if (k === 'ck') {
        dsk.push(kv('Mô tả chứng khoán', gach(f.ckMt)), kv('Giờ, phút', gach(f.ckGio) + ' giờ ' + gach(f.ckPhut) + ' phút'), kv('Ngày, tháng, năm', gach(f.ckNgay) + '/' + gach(f.ckThang) + '/' + gach(f.ckNam)));
        (f.ckTl1 || []).concat(f.ckTl2 || []).forEach(function (tp) { dsk.push(dongTep(tp, false)); });
      }
      h += '<div class="hs-p" style="font-weight:600;color:var(--label);margin:12px 4px 6px">' + l[1] + '</div><div class="grp">' + dsk.join('') + '</div>';
    });
    if (!h) h = '<div class="grp">' + kv('Loại tài sản', 'Chưa chọn loại tài sản nào') + '</div>';
    return h;
  }
  function manXemLai(tt) {
    tt.dkCho = null;
    var dk = DK(tt), f = F1(dk), hd = hinh(dk) === 1, mien = !!f.mien;
    var i1 = [kv('Người yêu cầu đăng ký', gach(f.nyc))];
    if (f.nyc === NYC[3] && f.th >= 0) i1.push(kv('Trường hợp', TH[f.th]));
    if (f.nyc === NYC[3] && f.th === 2) i1.push(kv(NHAN_MA_TK, gach(f.maTK)));
    i1.push(kv('Họ và tên', NGUOI.ten), kv('Địa chỉ', NGUOI.dc));
    if (f.tl && f.tl.length && canTepB1(f)) i1.push(dongTep(f.tl[0], false));
    var i2 = [kv('Cơ quan tiếp nhận', gach(f.cq || CQ[0])), kv('Loại hình giao dịch', hd ? 'Hợp đồng' : 'Biện pháp bảo đảm'), kv(hd ? 'Loại hợp đồng' : 'Loại biện pháp', khoa(dk)),
      kv('Số hợp đồng', gach(f.shd)), kv('Ngày có hiệu lực của hợp đồng', gach(f.ngay))];
    if (f.gt) i2.push(kv('Giá trị khoản vay hoặc nghĩa vụ (VNĐ)', tien(f.gt)));
    if (f.qm) i2.push(kv('Quy mô', esc(f.qm)));
    if (f.nu) i2.push(kv('Chủ doanh nghiệp là nữ giới?', 'Có'));
    if (mien) i2.push(kv('Trường hợp được miễn nghĩa vụ nộp phí', 'Có'));
    if (mien && f.tlMien && f.tlMien.length) i2.push(dongTep(f.tlMien[0], false));
    var bb = dk.bb.length ? dk.bb.map(function (b, i) { return nhomXem(i ? '' : tenBB(dk), [kv('Loại chủ thể', b.lct), kv('Số giấy tờ chứng minh tư cách pháp lý', b.so || '-'), kv('Ngày tháng năm sinh', b.ns || '-'), kv('Họ tên/Tên tổ chức', esc(b.ten)), kv('Địa chỉ', esc(diaChi(b)))], i ? '' : 'II.04-04'); }).join('')
      : nhomXem(tenBB(dk), [kv('Danh sách', 'Chưa có dữ liệu.')], 'II.04-04');
    var nb = dk.nb.length ? dk.nb.map(function (b, i) { return nhomXem(i ? '' : tenNB(dk), [kv('Tên tổ chức/cá nhân', esc(b.ten)), kv('Địa chỉ', esc(diaChi(b)))], i ? '' : 'II.04-06'); }).join('')
      : nhomXem(tenNB(dk), [kv('Danh sách', 'Chưa có dữ liệu.')], 'II.04-06');
    return khung({ nav: nav({ tieuDe: 'Xem lại hồ sơ', lui: '' }),
      body: tienDo(4, dk) +
        nhomXem('Thông tin người đăng ký', i1, 'II.04-03') + nhomXem('Thông tin chung', i2, 'II.04-03') +
        nhomXem('Đăng ký lần đầu', [kv('Thời điểm đăng ký', HOM_NAY + ' ' + gioGiay())]) + bb + nb +
        '<div class="gh">' + tenTS(dk) + '<span class="sua" data-di="II.04-07" style="color:var(--tint)">Sửa</span></div>' + xemTS(dk) +
        '<div class="gh">Lệ phí</div><div class="tien"><div style="font-size:14px;opacity:.85">Lệ phí đăng ký lần đầu</div><div class="tien-s">' + (mien ? '0 VNĐ (Miễn lệ phí)' : tien(PHI)) + '</div></div>' +
        '<div style="height:12px"></div>' + oTich(CAM_DOAN, false).replace('class="ck"', 'class="ck ck-cam" style="align-items:flex-start;line-height:21px"'),
      duoi: btn('Quay lại', 't') + btn('Xác nhận và thanh toán', 'f') });
  }
  function guiHoSo() {
    var scr = MB.scr(), dk = DK(MB.tt), f = F1(dk), hd = hinh(dk) === 1, mien = !!f.mien;
    boLoi(scr);
    if (!ckOn(scr.querySelector('.ck-cam'))) { cuonToi(loiSau(scr.querySelector('.ck-cam'), 'Vui lòng tích xác nhận cam đoan trước khi gửi hồ sơ.')); return; }
    dk.ma = dk.ma || MA; dk.daGui = 1;
    MB.tt.hoSo = { ma: dk.ma, loai: 'Đăng ký lần đầu', tt: 'Chờ thanh toán', soDK: '', ngay: HOM_NAY + ' ' + gio() };
    MB.tt.thanhToan = { loai: 'Đăng ký biện pháp bảo đảm', ma: dk.ma, phi: mien ? 0 : PHI, sau: 'II.10-02', moi: 1, mien: mien ? 1 : 0,
      chiTiet: [['Loại hình giao dịch', (hd ? 'Hợp đồng' : 'Biện pháp bảo đảm') + (mien ? ' (Trường hợp được miễn nghĩa vụ nộp phí)' : '')], [hd ? 'Loại hợp đồng' : 'Loại biện pháp', khoa(dk)]],
      noiDung: 'Thanh toan le phi dang ky moi ho so ' + dk.ma, soDK: SO_DK, pin: PIN };
    MB.di('TT-01');
  }

  /* Thao tác của khối Tài sản bảo đảm, dùng cho II.04-07 và II.09-07 */
  var BAM_TS = [
    ['.the-dong', '?', function (el) { luuB4(MB.scr()); MB.tt.dkDong = { loai: el.dataset.loai, i: +el.dataset.i }; MB.xoaGt('II.04-08'); MB.di('II.04-08'); }, 'Thẻ số khung, phương tiện', 'II.04-08 Kê khai một dòng'],
    ['.btn', 'Thêm số khung', function () { themDong('xe'); }, '«Thêm số khung»', 'thêm dòng trống, mở II.04-08'],
    ['.btn', 'Xóa số khung', function () { xoaDong('xe'); }, '«Xóa số khung»', 'xóa dòng đã tích hoặc hộp «Lỗi xóa số khung»'],
    ['.btn', 'Thêm phương tiện', function () { themDong('pt'); }, '«Thêm phương tiện»', 'thêm dòng trống, mở II.04-08'],
    ['.btn', 'Xóa phương tiện', function () { xoaDong('pt'); }, '«Xóa phương tiện»', 'xóa dòng đã tích hoặc hộp «Lỗi xóa phương tiện»'],
    ['.lk', '~Tìm kiếm số khung', function () { moLoc('xe'); }, '«Tìm kiếm số khung»', 'bảng tiêu chí tìm kiếm nhanh'],
    ['.lk', '~Tìm kiếm phương tiện', function () { moLoc('pt'); }, '«Tìm kiếm phương tiện»', 'bảng tiêu chí tìm kiếm nhanh'],
    ['.lk', '?Xóa lọc', function (el) { var loai = el.closest('.k-ts').dataset.ts; luuB4(MB.scr()); DK(MB.tt)['loc' + loai] = null; MB.ve(); }, '«Xóa lọc»', 'hiện lại đủ danh sách'],
    ['.row', 'Tải file mẫu số khung', function () { MB.bao('Đã lưu «Mau_Import_SoKhung.xlsx» vào thư mục Tải về.'); }, '«Tải file mẫu số khung»', 'tải Mau_Import_SoKhung.xlsx'],
    ['.row', 'Gửi tệp tin danh sách số khung', function () { luuB4(MB.scr()); moNhapExcel('xe'); }, '«Gửi tệp tin danh sách số khung»', 'bảng nhập từ tệp Excel'],
    ['.row', 'Tải file mẫu phương tiện', function () { MB.bao('Đã lưu «Mau_Import_PhuongTien.xlsx» vào thư mục Tải về.'); }, '«Tải file mẫu phương tiện»', 'tải Mau_Import_PhuongTien.xlsx'],
    ['.row', 'Gửi tệp tin danh sách phương tiện', function () { luuB4(MB.scr()); moNhapExcel('pt'); }, '«Gửi tệp tin danh sách phương tiện»', 'bảng nhập từ tệp Excel']
  ];
  /* Dùng chung cho phần II.09 (tài sản chưa đăng ký nhập theo cấu trúc Đăng ký mới). moi(tieuDe): phiếu trống có tiêu đề màn riêng */
  MB.phieuDK = { moi: function (tieuDe) { var dk = moi(); dk.tb = tieuDe; return dk; }, theBen: theBen, diaChi: diaChi, ve: manBuoc4, sau: sauB4, bam: BAM_TS, luu: tiepB4 };

  MB.phan({
    ma: 'II.04', ten: 'Đăng ký biện pháp bảo đảm',
    uc: [['UC312', 'Đăng ký mới BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)'],
      ['UC316', 'Đăng ký mới BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt'],
      ['UC320', 'Đăng ký mới BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản'],
      ['UC324', 'Đăng ký mới BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...)'],
      ['UC328', 'Đăng ký mới BPBĐ bằng Cây hằng năm, công trình tạm'],
      ['UC332', 'Đăng ký mới BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ'],
      ['UC336', 'Đăng ký mới BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung'],
      ['UC340', 'Đăng ký mới BPBĐ bằng các loại Hợp đồng']],
    nguon: ['SRS Đăng ký mới biện pháp bảo đảm trên Website Khách hàng (MH01 Nhập liệu, MH02 Xem trước, Popup Tra cứu thông tin chủ thể, Popup Import Bảng thông tin Số khung, Popup Import Bảng thông tin Phương tiện)',
      'SRS Thanh toán trực tuyến (tham chiếu)', 'SRS Tiếp nhận hồ sơ giấy (biểu phí)', 'Website khách hàng: dang_ky_bpbd_main.html, dang_ky_bpbd_thanh_toan.html', 'Mẫu số 01 kèm Nghị định số 99/2022/NĐ-CP (câu cam đoan)'],
    ghi: ['Luồng: «Đăng ký biện pháp bảo đảm mới» mở thẳng phiếu như Website (MH01), không có màn chọn loại tài sản trước. 4 bước kê khai tách từ MH01 (II.04-03, 04, 06, 07; kê khai chủ thể II.04-05, một dòng số khung hoặc phương tiện II.04-08), Xem lại theo MH02 (II.04-09), rồi Thanh toán trực tuyến (TT-01).',
      'Cả 8 UC dùng chung một phiếu: Loại tài sản chọn ở phần Tài sản bảo đảm (II.04-07) theo [DM_07], mặc định chưa tích loại nào; một hồ sơ chọn một hoặc nhiều loại, tích loại nào thì hiện khối nhập của loại đó. Các loại hợp đồng (UC340) chọn ở Loại hình giao dịch «Hợp đồng» của phần Thông tin chung.',
      'Phiếu đi tuần tự (quy tắc 5a): mỗi màn một phần, thanh bước ở đầu (Thông tin chung, Bên bảo đảm, Bên nhận bảo đảm, Tài sản, Xem lại); đáy có «Quay lại» (về phần trước) và «Tiếp tục» (kiểm trường bắt buộc rồi sang phần sau). «Lưu nháp» đặt trên thanh tiêu đề. Ở «Xem lại», «Sửa» mở đúng phần, «Tiếp tục» đi tiếp theo thứ tự. Không có màn danh sách các phần.',
      'Đầu ra cho phần khác: MB.tt.hoSo = { ma, loai: «Đăng ký lần đầu», tt: «Chờ thanh toán», soDK: «», ngay }; MB.tt.thanhToan = { loai: «Đăng ký biện pháp bảo đảm», ma, phi: 80000 hoặc 0, sau: «II.10-02», moi: 1, mien, chiTiet, noiDung, soDK, pin } (soDK, pin chỉ hiện sau khi thanh toán thành công).',
      'Nhận từ II.10 (Cập nhật hồ sơ Lưu nháp): MB.tt.hoSoNhap = { ma, loai, ngay } mở II.04-03 ở chế độ cập nhật (nạp hồ sơ mẫu đã lưu, tiêu đề màn là «Cập nhật hồ sơ nháp»); các bước có «Hủy», bước Tài sản có «Cập nhật» thay «Lưu nháp», «Tiếp tục» theo chức năng 7, 8 MH01.',
      'Cần BA xác nhận: Lệ phí 80.000 VNĐ lấy từ biểu phí trong SRS Tiếp nhận hồ sơ giấy (Website Quản trị) và trang Website; SRS Đăng ký mới chỉ ghi lấy theo Danh mục cấu hình Biểu phí.',
      'Cần BA xác nhận: Tên Trung tâm theo [DM_08] trong SRS là «Trung tâm đăng ký giao dịch, tài sản tại TP …»; trang Website ghi «Trung tâm đăng ký, giao dịch tài sản tại TP …». Bản dựng thử dùng câu chữ SRS.',
      'Cần BA xác nhận: SRS MH02 không có ô cam đoan; bản mobile bổ sung ô tích theo câu của Mẫu số 01 kèm Nghị định số 99/2022/NĐ-CP, chưa tích thì báo «Vui lòng tích xác nhận cam đoan trước khi gửi hồ sơ.».',
      'Cần BA xác nhận: SRS chỉ ghi «CẢNH BÁO: Phương tiện không thuộc sở hữu...» (TH5); câu đầy đủ trên màn do bản dựng thử đề xuất.'],
    man: [
      { ma: 'II.04-01', ten: 'Đăng ký', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Gốc tab «Đăng ký»: lối vào mọi dịch vụ đăng ký và cung cấp thông tin, mỗi dịch vụ một thẻ màu. Đăng ký mới mở thẳng phiếu (II.04-03 Bước 1); các thẻ khác mở màn bắt đầu của phần II.05, II.06, II.09, II.07, II.08.',
          'Thẻ vàng «Tiếp tục hồ sơ đang kê khai» chỉ hiện khi hồ sơ đã tự động lưu nháp và chưa gửi; bấm để mở lại đúng bước đang kê khai (bổ sung cho mobile).',
          '«Biểu phí đăng ký» mở bảng lệ phí theo SRS Tiếp nhận hồ sơ giấy (bổ sung cho mobile). «Hồ sơ đã thực hiện» mở tab Hồ sơ (II.10-01).'],
        ve: manDangKy,
        bam: [
          ['.card.vien', 'Đăng ký biện pháp bảo đảm mới', batDauMoi, 'Thẻ «Đăng ký biện pháp bảo đảm mới»', 'II.04-03 Bước 1 của phiếu đăng ký mới'],
          ['.card.vien', 'Đăng ký thay đổi', 'II.05-01'],
          ['.card.vien', 'Xóa đăng ký', 'II.06-01'],
          ['.card.vien', 'Thông báo xử lý tài sản bảo đảm', 'II.09-01'],
          ['.card.vien', 'Yêu cầu cung cấp thông tin', 'II.07-01'],
          ['.card.vien', 'Yêu cầu cung cấp bản sao', 'II.08-01'],
          ['.canh', '?', function () { MB.di(MB.tt.dk.buoc || 'II.04-03'); }, 'Thẻ «Tiếp tục hồ sơ đang kê khai»', 'bước đang kê khai của hồ sơ lưu nháp'],
          ['.row', 'Hồ sơ đã thực hiện', 'II.10-01'],
          ['.row', 'Biểu phí đăng ký', moBieuPhi, '«Biểu phí đăng ký»', 'bảng lệ phí']
        ] },

      { ma: 'II.04-03', ten: 'Bước 1: Thông tin người đăng ký và thông tin chung', cha: 'II.04-01', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Màn đầu của phiếu: «Đăng ký biện pháp bảo đảm mới» (II.04-01, Trang chủ) mở thẳng màn này như Website MH01, không chọn loại tài sản trước. Loại tài sản chọn ở phần Tài sản bảo đảm (II.04-07). «Quay lại» ở phần này rời phiếu về màn đã mở phiếu, hồ sơ được tự động lưu nháp.',
          'Căn cứ: SRS Đăng ký mới, MH01 khối I và II. Người yêu cầu đăng ký theo [DM_03] (4 giá trị), mặc định chưa chọn. Trường hợp (radio 3 lựa chọn) chỉ hiện khi chọn «Chi nhánh của pháp nhân, người đại diện».',
          'Tài liệu chứng minh hiện theo SRS: Quản tài viên; Chi nhánh với trường hợp 1, 2 (tên tài liệu đổi theo trường hợp); Bên bảo đảm với Cầm cố, Đặt cọc, Ký cược, Ký quỹ. Chỉ nhận 01 tệp .pdf, tối đa 20MB ([MSG-ERR-FILE-001], [MSG-ERR-FILE-002]); tệp mới ghi đè tệp cũ; ảnh chụp tài liệu được chuyển thành PDF (bổ sung cho mobile).',
          'Loại hình giao dịch dùng nút phân đoạn (Website: hộp chọn); đổi Loại hình, Loại biện pháp, Loại hợp đồng thì tên bước trên thanh tiến trình và tiêu đề các bước sau đổi theo SRS mục III, IV, V.',
          'Ngày có hiệu lực lớn hơn ngày hiện tại: [MSG-ERR-VAL-008]. Bỏ trống ô bắt buộc: [MSG-ERR-VAL-001] dưới ô. Tích miễn phí mà chưa đính kèm: câu riêng của SRS.',
          '«Hướng dẫn kê khai ngày có hiệu lực», «Giải thích» (Chủ doanh nghiệp là nữ giới) mở bảng chữ theo Danh mục Gợi ý giải thích (Website: rê chuột).',
          '«Lưu nháp»: [chức năng 5 MH01], báo câu thành công của SRS. Hệ thống tự động lưu nháp khi sang bước hoặc đổi danh sách (bổ sung cho mobile), không hiện dòng trạng thái tự lưu trên màn.',
          'Khối Họ và tên, Địa chỉ người đăng ký lấy theo tài khoản đăng nhập, chỉ đọc.'],
        ve: manBuoc1, sau: sauB1,
        bam: [
          ['.lk', '~Hướng dẫn kê khai ngày có hiệu lực', function () { MB.bang({ tieuDe: 'Ngày có hiệu lực của hợp đồng', noiDung: '<div style="font-size:15px;line-height:22px">' + HD_NGAY + '</div>' }); }, '«Hướng dẫn kê khai ngày có hiệu lực»', 'bảng hướng dẫn'],
          ['.lk', '~Giải thích', function () { MB.bang({ tieuDe: 'Chủ doanh nghiệp là nữ giới', noiDung: '<div style="font-size:15px;line-height:22px">' + HD_NU + '</div>' }); }, '«Giải thích»', 'bảng giải thích']
        ].concat(bamDuoi('II.04-03', luuB1, tiepB1)) },

      { ma: 'II.04-04', ten: 'Bước 2: Bên bảo đảm', cha: 'II.04-03', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Căn cứ: SRS Đăng ký mới, MH01 khối III. Tiêu đề động theo Loại biện pháp, Loại hợp đồng (Bên thế chấp, Bên mua, Bên cầm cố, …, Bên nhận ký gửi).',
          'Bảng danh sách hiện dạng thẻ: Loại chủ thể, Số giấy tờ, Ngày sinh, Họ tên/Tên tổ chức, Địa chỉ; «Sửa», «Xóa» trên từng thẻ. Chủ thể đã khớp Cơ sở dữ liệu Quốc gia về dân cư bị khóa Sửa ([BR-DK-031]). Danh sách rỗng: «Chưa có dữ liệu.».',
          'Khác Website: biểu mẫu nhập chủ thể ở màn riêng II.04-05 thay vì nằm trên cùng form. Có nhiều chủ thể thì thêm lần lượt từng người bằng nút «Thêm …».',
          '«Tiếp tục» khi chưa có chủ thể: báo «Vui lòng khai báo ít nhất một chủ thể [tiêu đề mục III].» theo TH1 chức năng 6 MH01.'],
        ve: manBen('bb'), bam: bamBen('bb', 'II.04-04', 'II.04-06') },

      { ma: 'II.04-05', ten: 'Kê khai chủ thể (Bên bảo đảm, Bên nhận bảo đảm)', cha: 'II.04-04', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Căn cứ: SRS Đăng ký mới, MH01 khối III, IV và Popup Tra cứu thông tin chủ thể. Dùng chung cho Bên bảo đảm (MB.tt.dkBen.loai = bb) và Bên nhận bảo đảm (nb); MB.tt.dkBen.i ≥ 0 là sửa.',
          'Bên bảo đảm: Loại chủ thể theo [DM_06], mặc định «Công dân Việt Nam»; ô hiện theo loại chủ thể đúng SRS. Họ và tên, Tên tổ chức tự chuyển chữ in hoa. Quốc gia khác Việt Nam: Tỉnh/Thành phố là ô nhập, ẩn Phường/Xã ([BR-VAL-015]).',
          '«Tìm kiếm thông tin chủ thể»: bảng có Loại chủ thể, mặc định theo Loại chủ thể ở phiếu và chọn lại được ngay trên bảng; ô tìm kiếm đổi theo loại đúng SRS (Số định danh cá nhân / CMND / CMQD; Mã số thuế; Số hộ chiếu; Tên; Số thẻ cư trú). Ô trống báo «Vui lòng nhập thông tin tìm kiếm.»; không có kết quả: [MSG-INF-SYS-001]; bấm «Chọn» thì điền vào phiếu, kể cả Loại chủ thể. Chữ gợi ý của ô số định danh rút gọn còn «Nhập 12 chữ số» vì câu của SRS dài hơn ô.',
          'Dữ liệu giả lập khi tra cứu: nhập giá trị bất kỳ đều có kết quả; giá trị kết thúc bằng 0000 thì không tìm thấy. Mẫu có sẵn: 001192031234, 001088004567, 0108765432, M12345678, 9001234567, «AN PHÚ», TCT-0012345.',
          '«Quét mã QR trên thẻ căn cước» (bổ sung cho mobile): chỉ hiện với Công dân Việt Nam; đọc mã QR căn cước rồi điền vào phiếu.',
          'Thêm vào danh sách: [MSG-ERR-VAL-004], [MSG-ERR-VAL-005], trùng số giấy tờ [MSG-ERR-VAL-009]. Đối chiếu dân cư khi Loại chủ thể là Công dân Việt Nam hoặc Tổ chức có đăng ký kinh doanh trong nước: khớp thì lưu và khóa «Sửa»; không khớp hoặc không tồn tại thì hiện hộp xác nhận, «Đồng ý» vẫn lưu (không có nhãn «Đã đối chiếu», còn «Sửa»), «Không đồng ý» ở lại phiếu. Quy định riêng của ứng dụng di động (người dùng chốt 23/12/2026); Website giữ nguyên [BR-DK-031], [MSG-ERR-DK-009]: Công dân Việt Nam không khớp thì không cho lưu. Dữ liệu nhập bất kỳ đúng định dạng đều đi tiếp được theo cách này. Mẫu khớp: NGUYỄN THỊ LAN 001192031234; TRẦN VĂN HÙNG 001088004567; CÔNG TY CỔ PHẦN THƯƠNG MẠI HẢI LONG 0108765432.',
          'Bên nhận bảo đảm: nút «Thêm người đăng ký là [tiêu đề mục IV]» sao chép thông tin tài khoản đăng nhập rồi ẩn (chức năng 4 MH01).',
          'Khác Website: thêm xong quay về danh sách và báo kết quả, thay cho làm trống biểu mẫu tại chỗ.'],
        ve: manChuThe, sau: sauChuThe,
        bam: [
          ['.bb .btn', '?Thêm vào danh sách', luuChuThe, '«Thêm vào danh sách»', 'kiểm tra, đối chiếu, về danh sách'],
          ['.bb .btn', '?Cập nhật', luuChuThe, '«Cập nhật» (đang sửa)', 'kiểm tra, lưu, về danh sách'],
          ['.bb .btn', '?Hủy', 'lui', '«Hủy» (đang sửa)'],
          ['.row', '?Tìm kiếm thông tin chủ thể', moTraCuu, '«Tìm kiếm thông tin chủ thể»', 'bảng Tra cứu thông tin chủ thể'],
          ['.row', '?Quét mã QR trên thẻ căn cước', quetCanCuoc, '«Quét mã QR trên thẻ căn cước»', 'camera quét mã, tự điền'],
          ['.btn-de', '?~Thêm người đăng ký là', themNguoiDK, '«Thêm người đăng ký là …»', 'điền thông tin tài khoản đăng nhập']
        ] },

      { ma: 'II.04-06', ten: 'Bước 3: Bên nhận bảo đảm', cha: 'II.04-04', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Căn cứ: SRS Đăng ký mới, MH01 khối IV. Tiêu đề động (Bên nhận thế chấp, Bên bán, …, Bên ký gửi). Thẻ gồm Tên tổ chức/cá nhân, Địa chỉ; «Sửa», «Xóa» trên từng thẻ.',
          '«Tiếp tục» khi chưa có chủ thể: «Vui lòng khai báo ít nhất một chủ thể [tiêu đề mục IV].».'],
        ve: manBen('nb'), bam: bamBen('nb', 'II.04-06', 'II.04-07') },

      { ma: 'II.04-07', ten: 'Bước 4: Tài sản bảo đảm', cha: 'II.04-06', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Căn cứ: SRS Đăng ký mới, MH01 khối V và chức năng 9, 10. Tiêu đề động: «Tài sản bảo đảm» hoặc theo Loại hợp đồng. Loại tài sản theo [DM_07] (7 loại), mặc định chưa tích loại nào như Website; một hồ sơ chọn một hoặc nhiều loại; tích thì hiện khối nhập ngay bên dưới, bỏ tích thì ẩn, riêng ô Mô tả của Cây hằng năm và Các động sản khác bị xóa nội dung.',
          'Số khung (UC312), Phương tiện (UC316): bảng chuyển thành thẻ, mỗi thẻ một dòng; tích ô đầu thẻ để chọn, «Xóa …» khi chưa chọn hiện hộp «Lỗi xóa …». Bấm thẻ mở II.04-08. Tích loại thì có sẵn 01 dòng trống. «Chọn tất cả» tích hoặc bỏ tích mọi dòng đang hiện. Tìm kiếm nhanh mở bảng có từng ô tiêu chí riêng, «Tìm kiếm», «Xóa lọc» như SRS.',
          'Tải file mẫu, Gửi tệp tin danh sách: theo Popup Import; dòng lỗi bị loại kèm danh sách «Dòng [X]: …», dòng hợp lệ thêm vào danh sách, báo kết quả nhập.',
          'Quyền tài sản (UC320): Căn cứ phát sinh quyền là radio, hiện nhóm ô theo căn cứ. Hàng hóa luân chuyển, Kho hàng (UC332): chọn một hoặc cả hai. Chứng khoán (UC336): Mô tả, Giờ, Phút, Ngày, Tháng, Năm, 02 tệp PDF bắt buộc với câu lỗi riêng. Cây hằng năm (UC328), Các động sản khác (UC324): ô Mô tả không nhãn.',
          '«Tiếp tục»: TH1 bắt buộc (dòng số khung, phương tiện báo dưới thẻ theo câu «Dòng [X]: …» của SRS; Biển số chứa (T)/(V); cơ quan tiếp nhận thông báo). TH2 đến TH5 dùng dữ liệu mẫu: Mô tả có «tàu bay, tàu biển, quyền sử dụng đất, nhà ở, công trình xây dựng» (TH2); số khung RLHJF1840LY000888 hoặc Bên bảo đảm 001088004567 (TH3 kê biên); Mô tả chứng khoán có mã HPG, VNM, MWG (TH4); số khung RLHJF1840LY777777 (TH5, sau cảnh báo hiện ô tải Tài liệu chứng minh).',
          'Chế độ cập nhật hồ sơ Lưu nháp: «Cập nhật» lưu, báo «Cập nhật thông tin hồ sơ thành công.» rồi về II.10-01.',
          'Trên điện thoại không hiển thị câu hướng dẫn kê khai dưới từng ô của khối tài sản (tên trường và chữ gợi ý trong ô đã đủ nghĩa); nội dung hướng dẫn xem tại SRS.'],
        ve: function (tt) { tt.dkCho = null; return manBuoc4(tt); }, sau: sauB4,
        bam: BAM_TS.concat(bamDuoi('II.04-07', luuB4, tiepB4)) },

      { ma: 'II.04-08', ten: 'Kê khai một dòng số khung, phương tiện', cha: 'II.04-07', uc: 'UC312, UC316',
        ghi: ['Căn cứ: SRS Đăng ký mới, MH01 Bảng thông tin Số khung, Bảng thông tin Phương tiện. Khác Website: mỗi dòng của lưới nhập trên một màn riêng.',
          'Số khung: Tên phương tiện theo [DM_41], mặc định «Mô tô»; Số khung chỉ a-z, A-Z, 0-9, dấu -, không trùng trên danh sách; Biển số không chứa (T)/(V); nút máy ảnh quét số khung (bổ sung cho mobile).',
          'Phương tiện: Tên phương tiện, nhãn hiệu; Tên/Họ tên chủ phương tiện/Chủ sở hữu; Số đăng ký, cơ quan cấp giấy chứng nhận (không trùng); Cấp phương tiện.',
          'Thông báo bản giấy, bản điện tử và Tên, địa chỉ cơ quan tiếp nhận thông báo: kiểm 2 câu lỗi của SRS. «Xóa dòng» là nút [X] cột Xóa của SRS.'],
        ve: manDong, sau: sauDong,
        bam: [
          ['.bb .btn', 'Lưu', luuDong, '«Lưu»', 'kiểm tra rồi về II.04-07'],
          ['.bb .btn', 'Xóa dòng', function () { var x = dongDangSua(MB.tt), dk = DK(MB.tt); dk[x.loai].splice(x.i, 1); MB.tt.dkDong = null; tuLuu(dk); MB.lui(); MB.bao('Đã xóa dòng ' + (x.i + 1) + '.'); }, '«Xóa dòng»', 'xóa dòng, về II.04-07']
        ] },

      { ma: 'II.04-09', ten: 'Bước 5: Xem lại và gửi hồ sơ', cha: 'II.04-07', uc: 'UC312, UC316, UC320, UC324, UC328, UC332, UC336, UC340',
        ghi: ['Căn cứ: SRS Đăng ký mới, MH02 Xem trước: I Thông tin người đăng ký, II Thông tin chung (« VNĐ», «Có»), III Đăng ký lần đầu (Thời điểm đăng ký dd/mm/yyyy hh:mm:ss), IV, V danh sách chỉ đọc, VI tài sản theo từng loại; ô trống hiện «---». Bấm dòng tệp để xem.',
          '«Sửa» ở đầu từng mục mở lại bước tương ứng (bổ sung cho mobile). Ô cam đoan bổ sung theo Mẫu số 01 (xem Cần BA xác nhận ở thuyết minh phần).',
          '«Xác nhận và thanh toán»: Nguồn tiếp nhận «Trực tuyến». TH2 (không miễn phí): lưu hồ sơ «Chờ thanh toán», nội dung thanh toán «Thanh toan le phi dang ky moi ho so [Mã hồ sơ]», sang TT-01. TH1 (miễn phí): sang TT-01 với «0 VNĐ (Miễn lệ phí)», bấm Thanh toán không qua cổng, hiện «GỬI HỒ SƠ THÀNH CÔNG».',
          '«Quay lại»: về bước Tài sản bảo đảm, giữ nguyên dữ liệu.'],
        ve: manXemLai,
        bam: [
          ['.sua', '?Sửa', function (el) { MB.di(el.dataset.di, -1); }, '«Sửa» ở đầu mục', 'bước kê khai tương ứng'],
          ['.bb .btn', 'Quay lại', function () { MB.di('II.04-07', -1); }, '«Quay lại»', 'II.04-07 phần Tài sản bảo đảm'],
          ['.bb .btn', 'Xác nhận và thanh toán', guiHoSo, '«Xác nhận và thanh toán»', 'TT-01 Thanh toán trực tuyến']
        ] }
    ]
  });
})();
