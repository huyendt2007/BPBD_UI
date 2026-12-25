/* Hàm vẽ thành phần dùng chung cho 2 ứng dụng Mobile BPBĐ (Khách hàng, Cán bộ).
   Tệp này do người phụ trách khung sửa. BA của từng phần chỉ gọi các hàm ở đây, không sửa tệp này. */
'use strict';
var thamSo = new URLSearchParams(location.search);
var NEN = thamSo.get('nen') || localStorage.getItem('mb-nen') || 'ios';
var CHE = thamSo.get('che') || localStorage.getItem('mb-che') || 'sang';
var VE_APP = '';   /* 'kh' hoặc 'cb': đặt bởi taoApp() để đầu trang lấy đúng màu của ứng dụng */
var TAB = [];      /* thanh tab của ứng dụng: khai trong index.html của ứng dụng */
function AND() { return NEN === 'and'; }
/* Đăng nhập nhanh: Face ID (iOS), vân tay (Android) */
function icSinhTrac() { return AND() ? 'fa-fingerprint' : 'fa-faceid'; }
function tenSinhTrac() { return AND() ? 'Đăng nhập bằng vân tay' : 'Đăng nhập bằng Face ID'; }
function nutSinhTrac() { return btn(tenSinhTrac(), 't', icSinhTrac()); }

/* ---------- Khung màn hình ---------- */
function sb() {
  return '<div class="sb"><span>9:41</span>' + (AND() ? '<span class="cam"></span>' : '<span class="island"></span>') +
    '<span class="sb-i"><i class="fa-solid fa-signal"></i><i class="fa-solid fa-wifi"></i><i class="fa-solid fa-battery-full"></i></span></div>';
}
function ni(icon, so) { return '<span class="ni"><i class="fa-solid ' + icon + '"></i>' + (so ? '<b class="bdg">' + so + '</b>' : '') + '</span>'; }
/* Thanh điều hướng. o: { tieuDe, lui (chữ nút quay lại, iOS), lon (màn chính của tab), phai (nút bên phải), phu (dòng phụ dưới tiêu đề lớn) } */
function nav(o) {
  o = o || {};
  var phai = o.phai || '', phu = o.phu ? '<div class="lt-p">' + o.phu + '</div>' : '';
  if (AND()) {
    var b = o.lui !== undefined ? '<span class="nv-b"><i class="fa-solid fa-arrow-left"></i></span>' : '';
    /* Tiêu đề dài: chữ nhỏ hơn và được xuống 2 dòng, không cắt chữ */
    var dai = !o.lon && (o.tieuDe || '').replace(/<[^>]+>/g, '').length > (phai ? 16 : 24);
    return '<div class="nav">' + b + '<span class="nv-t' + (o.lon ? ' lon' : '') + (dai ? ' dai' : '') + '">' + (o.tieuDe || '') + '</span><span class="nv-r">' + phai + '</span></div>' + (o.lon ? phu : '');
  }
  if (o.lon) { return '<div class="nav nav-lon"><span class="nv-r">' + phai + '</span></div><div class="lt">' + o.tieuDe + '</div>' + phu; }
  var chu = (o.tieuDe || '').length + (o.lui || '').length > 24 ? '' : (o.lui || '');
  var l = o.lui !== undefined ? '<span class="nv-l"><i class="fa-solid fa-chevron-left"></i>' + (chu ? '<span>' + chu + '</span>' : '') + '</span>' : '<span class="nv-l"></span>';
  return '<div class="nav nav-ios">' + l + '<span class="nv-t">' + (o.tieuDe || '') + '</span><span class="nv-r">' + phai + '</span></div>';
}
function tabbar(ds, on, so) {
  so = so || {};
  return '<div class="tb">' + ds.map(function (t, i) {
    return '<div class="ti' + (i === on ? ' on' : '') + '"><span class="ti-i"><i class="fa-solid ' + t[0] + '"></i>' + (so[i] ? '<b class="bdg">' + so[i] + '</b>' : '') + '</span><span>' + t[1] + '</span></div>';
  }).join('') + '</div>';
}
/* tab: số thứ tự tab đang chọn, hoặc [số thứ tự, { vị trí tab: số trên huy hiệu }] */
function veTab(t) { return '<div class="tb-mo"></div>' + veTb(t); }
function veTb(t) {
  if (typeof t === 'number') return tabbar(TAB, t);
  if (Array.isArray(t) && typeof t[0] === 'number') return tabbar(TAB, t[0], t[1]);
  return tabbar(t[0], t[1], t[2]);
}
function songDau(cao) { return '<svg class="dau-song" viewBox="0 0 390 ' + cao + '" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ' + (cao * .55) + ' C 110 ' + (cao * 1.2) + ', 250 0, 390 ' + (cao * .45) + ' L390 ' + cao + ' L0 ' + cao + ' Z"/></svg>'; }
/* Khung một màn. o: { nav, dau (thêm vào dải màu đầu trang, ví dụ ô tìm, thẻ tài khoản), body, duoi (thanh nút đáy), tab, phu (lớp phủ: bảng trượt, hộp xác nhận) } */
function khung(o) {
  var co = !!o.nav, lon = co && /nav-lon|nv-t lon/.test(o.nav);
  var dau = co ? '<div class="dau' + (VE_APP === 'cb' ? ' cb' : '') + (lon ? ' lon' : '') + '"><div class="dau-td">' + trongDong(110, 1.4) + '</div>' +
    sb() + o.nav + (o.dau || '') + (lon ? songDau(22) : '') + '</div>' : sb();
  /* Màn vừa có nút cuối màn vừa có thanh tab: nút thành nút nổi, không xếp hai thanh chồng nhau (README, quy tắc 5u) */
  var tab = o.tab !== undefined, noi = tab && !!o.duoi;
  return dau + '<div class="body' + (tab ? ' co-tab' : '') + (noi ? ' co-noi' : '') + '">' + o.body + '</div>' +
    (o.duoi ? '<div class="bb' + (noi ? ' noi' : '') + '">' + (noi ? o.duoi.replace(/(<\/i>)([^<]+)(<\/span>)/g, '$1<span class="nn-c">$2</span>$3') : o.duoi) + '</div>' : '') +
    (o.tab !== undefined ? veTab(o.tab) : '') +
    (!o.duoi && o.tab === undefined ? '<div class="safe"></div>' : '') + (o.phu || '') + '<div class="hi"></div>';
}
/* Đặt lớp phủ lên một màn đã vẽ (bảng trượt, hộp xác nhận) */
function phuLen(nen, lop) { return nen.replace('<div class="hi"></div>', '') + lop + '<div class="hi"></div>'; }

/* ---------- Nút, trường nhập ---------- */
/* Nút xóa dữ liệu («Xóa …») luôn là nút đỏ, không cần khai kiểu; «Xóa lọc», «Xóa bộ lọc» là nút phụ thường */
var NUT_XOA = /^(Xác nhận xóa|Xóa(?! (?:bộ )?lọc| đăng ký))/;
function btn(chu, kieu, icon) { if (NUT_XOA.test(chu)) kieu = 'r'; return '<span class="btn ' + (kieu || 'f') + '">' + (icon ? '<i class="fa-solid ' + icon + '"></i>' : '') + chu + '</span>'; }
function escA(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
/* Trường nhập. o:
   bb      bắt buộc (dấu * đỏ; nút lưu gọi MB.kiem() sẽ báo [MSG-ERR-VAL-001] dưới ô)
   ph      chữ gợi ý (placeholder)
   ds      danh sách giá trị chọn, ví dụ ['Cá nhân', 'Tổ chức'] → bấm mở bảng chọn. Chỉ dùng giá trị có trong SRS hoặc danh mục.
   nguon   ghi chú cho BA, Dev: danh sách lấy ở danh mục nào, ví dụ 'Danh mục Loại tài sản [DM_05]'. Không hiện trên màn điện thoại.
   ngay    ô chọn ngày (bấm mở lịch)
   mk      ô mật khẩu (có nút mắt)
   so      bàn phím số
   quet    có nút camera quét mã (QR căn cước, số khung)
   tim     có nút kính lúp ở cuối ô; gắn việc bằng bam: ['.ip-ic.fa-magnifying-glass', null, ...]
   chiDoc  chỉ đọc, nền xám
   cao     ô nhiều dòng
   err     câu lỗi hiện sẵn; goiY câu ghi chú dưới ô; icon biểu tượng tùy chọn */
function truong(nhan, gt, o) {
  o = o || {};
  var icon = o.icon || (o.ds ? 'fa-chevron-down' : o.ngay ? 'fa-calendar' : o.mk ? 'fa-eye-slash' : o.quet ? 'fa-camera' : o.tim ? 'fa-magnifying-glass' : '');
  var data = (o.ds ? ' data-ds="' + escA(JSON.stringify(o.ds)) + '"' : '') +
    (o.ngay ? ' data-ngay="1"' : '') + (o.so ? ' data-so="1"' : '') + (o.mk ? ' data-mk="1"' : '') + (o.chiDoc ? ' data-chi-doc="1"' : '') + (gt && o.ph ? ' data-ph="' + escA(o.ph) + '"' : '');
  var noi = gt ? '<span>' + gt + '</span>' : '<span class="ph">' + (o.ph || (o.ds ? 'Chọn' : o.ngay ? 'dd/mm/yyyy' : '')) + '</span>';
  return '<div class="fl">' + (nhan ? '<div class="fl-n">' + nhan + (o.bb ? '<span class="sao-bb">*</span>' : '') + '</div>' : '') +
    '<div class="ip' + (o.err ? ' err' : '') + (o.cao ? ' cao' : '') + (o.chiDoc ? ' chi-doc' : '') + '"' + data + '>' + noi + (icon ? '<i class="fa-solid ' + icon + ' ip-ic"></i>' : '') + '</div>' +
    (o.err ? '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + o.err + '</div>' : '') +
    (o.goiY ? '<div class="hint">' + o.goiY + '</div>' : '') + '</div>';
}
/* Hai ô Tỉnh/Thành phố, Phường/Xã phụ thuộc Quốc gia: Việt Nam thì chọn theo danh mục, quốc gia khác thì nhập tự do.
   o = { qg, tinh, xa, dm: { tỉnh: [xã] }, bb, anXa: 1 khi quốc gia khác Việt Nam không có Phường/Xã }. Nối bằng MB.noiDiaBan ở «sau» của màn. */
function oDiaBan(o) {
  var vn = !o.qg || o.qg === 'Việt Nam', an = ' style="display:none"';
  return '<div class="dc-vn"' + (vn ? '' : an) + '>' + truong('Tỉnh/Thành phố', vn ? o.tinh || '' : '', { bb: o.bb, ds: Object.keys(o.dm), ph: 'Chọn Tỉnh/Thành phố' }) +
    truong('Phường/Xã', vn ? o.xa || '' : '', { bb: o.bb, ds: o.dm[o.tinh] || [], ph: vn && o.tinh ? 'Chọn Phường/Xã' : 'Vui lòng chọn Tỉnh/Thành phố trước' }) + '</div>' +
    '<div class="dc-nn"' + (vn ? an : '') + '>' + truong('Tỉnh/Thành phố', vn ? '' : o.tinh || '', { bb: o.bb, ph: 'Nhập Tỉnh/Thành phố' }) +
    (o.anXa ? '' : truong('Phường/Xã', vn ? '' : o.xa || '', { bb: o.bb, ph: 'Nhập Phường/Xã' })) + '</div>';
}
/* Tên 03 Trung tâm Đăng ký dùng cho mọi phần của hai ứng dụng: không gõ lại tên ở từng phần */
var TRUNG_TAM = ['Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội', 'Trung tâm Đăng ký giao dịch, tài sản tại thành phố Đà Nẵng', 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh'];
/* Mức phí (đồng) theo Cấu hình biểu phí của Website Quản trị; tên khóa là Loại giao dịch của ứng dụng. Đổi mức phí chỉ sửa ở đây.
   Cấu hình biểu phí chưa có mức của «Bản sao kèm thông báo»: đang dùng mức của trang Website Khách hàng. */
var BIEU_PHI = {
  'Đăng ký lần đầu': 80000, 'Đăng ký thay đổi': 60000, 'Xóa đăng ký': 20000,
  'Thông báo xử lý tài sản bảo đảm lần đầu': 30000, 'Thay đổi thông báo xử lý tài sản bảo đảm': 30000, 'Xóa đăng ký thông báo xử lý tài sản bảo đảm': 20000,
  'Yêu cầu cung cấp thông tin': 15000, 'Bản sao giấy': 25000, 'Bản sao điện tử': 50000, 'Bản sao kèm thông báo': 30000,
  'Mã số sử dụng cơ sở dữ liệu thường xuyên': 300000, 'Mã số sử dụng cơ sở dữ liệu một lần': 10000
};
/* Lệ phí của một Loại giao dịch. Bản sao giấy nhân với số lượng, các loại khác tính một lần */
function mucPhi(loai, soLuong) { return (BIEU_PHI[loai] || 0) * (loai === 'Bản sao giấy' ? soLuong || 1 : 1); }
/* Năm ô Giờ, Phút, Ngày, Tháng, Năm của khối Chứng khoán; g = { gio, phut, ngay, thang, nam }. Kiểm bằng MB.kiemThoiDiem() */
function oThoiDiem(g) {
  g = g || {};
  function o(n, k, ph) { return truong(n, g[k] || '', { bb: 1, so: 1, ph: ph }); }
  return '<div class="g-td"><div class="td-h" style="display:grid;grid-template-columns:1fr 1fr;gap:0 10px">' + o('Giờ', 'gio', 'hh') + o('Phút', 'phut', 'mm') + '</div>' +
    '<div class="td-h" style="display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:0 10px">' + o('Ngày', 'ngay', 'dd') + o('Tháng', 'thang', 'mm') + o('Năm', 'nam', 'yyyy') + '</div></div>';
}
/* Tiêu đề một khối trong form dài */
function muc(chu, ic) { return '<div class="muc">' + (ic ? '<i class="fa-solid ' + ic + '"></i>' : '') + chu + '</div>'; }
/* Ô ghi chú xám nhỏ */
function ghiNho(chu) { return '<div class="ghi-nho">' + chu + '</div>'; }
/* Ô đánh dấu: on = đang tích */
function oTich(chu, on) { return '<div class="ck"><i class="fa-' + (on ? 'solid fa-square-check' : 'regular fa-square') + '"></i>' + chu + '</div>'; }
/* Kết quả rỗng */
function trongKq(chu, ic) { return '<div class="trong-kq"><i class="fa-solid ' + (ic || 'fa-inbox') + '"></i>' + chu + '</div>'; }
function seg(ds, on) { return '<div class="seg">' + ds.map(function (s, i) { return '<span class="' + (i === on ? 'on' : '') + '">' + (i === on ? '<i class="fa-solid fa-check sg-ck"></i>' : '') + s + '</span>'; }).join('') + '</div>'; }
function chips(ds, on) { return '<div class="chips">' + ds.map(function (s, i) { return '<span class="' + (i === on ? 'on' : '') + '">' + s + '</span>'; }).join('') + '</div>'; }
function tim(ph) { return '<div class="search"><i class="fa-solid fa-magnifying-glass"></i>' + ph + '</div>'; }

/* ---------- Nhãn trạng thái: màu theo nghĩa ---------- */
function mauTag(t) {
  if (/Hoàn thành|Đang hoạt động|Đã nhập|Đã chi trả/.test(t)) return 'ok';
  if (/từ chối|Từ chối|Sai lệch|Bị khóa|Bị đóng|trả lại|Cao/.test(t)) return 'err';
  if (/Chờ thanh toán|làm rõ|Đến hạn|Còn thiếu|Chờ thực hiện|Trung bình/.test(t)) return 'warn';
  if (/nháp|Nháp|Đã hủy|Thấp|Chưa nhập/.test(t)) return 'neu';
  return 'info';
}
function tag(t) { return '<span class="tg tg-' + mauTag(t) + '">' + t + '</span>'; }

/* ---------- Danh sách ---------- */
function dong(o) {
  var ic = o.ic ? '<span class="r-ic" style="--m:' + (o.mau || '#1E3A8A') + '"><i class="fa-solid ' + o.ic + '"></i></span>' : '';
  return '<div class="row' + (o.ic ? ' co-ic' : '') + (o.cls ? ' ' + o.cls : '') + '">' + ic + (o.trai || '') +
    '<div class="r-c"><div class="r-n">' + o.chu + '</div>' + (o.phu ? '<div class="r-p">' + o.phu + '</div>' : '') + '</div>' +
    (o.gt ? '<span class="r-g">' + o.gt + '</span>' : '') + (o.so ? '<b class="r-b' + (o.soDo ? ' do' : '') + '">' + o.so + '</b>' : '') +
    (o.chev === false ? '' : '<i class="fa-solid fa-chevron-right chev"></i>') + '</div>';
}
function kv(n, g) { return '<div class="row kv"><span class="kv-n">' + n + '</span><span class="kv-g">' + g + '</span></div>'; }
function nhom(dau, ds, cuoi) { return (dau ? '<div class="gh">' + dau + '</div>' : '<div style="height:12px"></div>') + '<div class="grp">' + ds.join('') + '</div>' + (cuoi ? '<div class="gf">' + cuoi + '</div>' : ''); }
function chon(chu, phu, on, ic, mau) {
  var dau = AND() ? (on ? 'fa-circle-dot' : 'fa-circle') : (on ? 'fa-circle-check' : 'fa-circle');
  return dong({ ic: ic, mau: mau, chu: chu, phu: phu, chev: false, gt: '<i class="fa-' + (on ? 'solid' : 'regular') + ' ' + dau + ' rd' + (on ? ' on' : '') + '"></i>' });
}
/* Lưới ô chức năng: ds = [[icon, chữ, màu]] */
function luoi(ds) { return '<div class="luoi">' + ds.map(function (d) { return '<div class="o"><i class="fa-solid ' + d[0] + '" style="--m:' + d[2] + '"></i>' + d[1] + '</div>'; }).join('') + '</div>'; }
function buoc(ds, on) {
  return '<div class="stp">' + ds.map(function (s, i) {
    var c = i < on ? 'xong' : (i === on ? 'on' : '');
    return '<div class="st ' + c + '"><span class="st-o">' + (i < on ? '<i class="fa-solid fa-check"></i>' : (i + 1)) + '</span><span class="st-n">' + s + '</span></div>';
  }).join('<span class="st-l"></span>') + '</div>';
}
/* Thẻ hồ sơ: r = { ma, loai, ben, tg, tt (trạng thái), nut } ; vạch màu bên trái theo trạng thái */
function hs(r) {
  return '<div class="card vien v-' + mauTag(r.tt) + '"><div class="hs-1"><span class="hs-m">' + r.ma + '</span>' + tag(r.tt) + '</div><div class="hs-l">' + r.loai + '</div>' +
    (r.ben ? '<div class="hs-p">' + r.ben + '</div>' : '') + '<div class="hs-p">' + r.tg + '</div>' + (r.nut ? '<div class="hs-nut">' + btn(r.nut, 'f') + '</div>' : '') + '</div>';
}
/* Thẻ một việc: o = { tieu, phu, tt, ma } */
function theViec(o) {
  return '<div class="card vien v-' + mauTag(o.tt) + '"><div class="hs-1"><span class="hs-m">' + (o.ma || '') + '</span>' + tag(o.tt) + '</div>' +
    '<div class="hs-l" style="font-weight:600">' + o.tieu + '</div>' + (o.phu ? '<div class="hs-p">' + o.phu + '</div>' : '') + '</div>';
}
/* Thẻ tiến độ: o = { ten, han, pt (phần trăm), tt } */
function theTienDo(o) {
  return '<div class="card vien v-' + mauTag(o.tt) + '"><div class="hs-l" style="font-weight:600">' + o.ten + '</div><div class="pg p-' + mauTag(o.tt) + '"><i style="width:' + o.pt + '%"></i></div>' +
    '<div class="hs-1"><span class="hs-p">' + o.pt + '% · Hạn ' + o.han + '</span>' + tag(o.tt) + '</div></div>';
}
/* Thẻ nhắc việc màu vàng: o = { ic, tieu, phu } */
function canh(o) {
  return '<div class="canh"><span class="ci"><i class="fa-solid ' + o.ic + '"></i></span><div class="cn"><b>' + o.tieu + '</b><span>' + (o.phu || '') + '</span></div><i class="fa-solid fa-chevron-right"></i></div>';
}
/* Thẻ trạng thái nổi đầu màn chi tiết: o = { tt, ma, phu, ic } ; màu theo trạng thái */
function theTT(o) {
  return '<div class="the-tt t-' + mauTag(o.tt) + '"><div class="dau-td">' + trongDong(80, 1.2) + '</div><div class="tt-1"><i class="fa-solid ' + (o.ic || 'fa-circle-info') + '"></i>' + o.tt + '</div>' +
    '<div class="tt-m">' + o.ma + '</div>' + (o.phu ? '<div class="tt-p">' + o.phu + '</div>' : '') + '</div>';
}
/* Một dòng tệp đính kèm: t = [tên tệp, dung lượng, tên tài liệu]; xoa = có nút thùng rác;
   coTen = dòng chỉ xem hiện Tên tài liệu, văn bản, tên tệp và dung lượng nằm dòng dưới */
function tenTep(t) { return t[2] === undefined ? t[0].replace(/\.[a-z0-9]+$/i, '') : t[2]; }
function dongTep(t, xoa, coTen) {
  var pdf = /\.pdf$/i.test(t[0]), ten = xoa === false && coTen;
  return dong({ ic: pdf ? 'fa-file-pdf' : /\.(docx?|xlsx?)$/i.test(t[0]) ? 'fa-file-lines' : 'fa-file-image', mau: pdf ? '#DC2626' : '#0E7490', chu: ten ? tenTep(t) : t[0], phu: ten ? t[0] + (t[1] ? ' · ' + t[1] : '') : t[1], chev: false, cls: 'tep-r',
    gt: xoa === false ? '<i class="fa-solid fa-eye" style="color:var(--tint)"></i>' : '<i class="fa-solid fa-trash" style="color:var(--red)"></i>' })
    .replace('<div class="row', '<div data-tep="' + escA(t[0]) + '" data-dl="' + escA(t[1] || '') + '"' + (t[2] === undefined ? '' : ' data-ten="' + escA(t[2]) + '"') + ' class="row');
}
/* Các dòng của một khối tài liệu; coTen và xóa được thì dưới mỗi tệp có ô «Tên tài liệu, văn bản», điền sẵn theo tên tệp */
function cacDongTep(ds, xoa, coTen) {
  return ds.map(function (t) {
    return coTen && xoa !== false ? '<div class="tep-o">' + dongTep(t, true) + truong('Tên tài liệu, văn bản', tenTep(t), { bb: 1, ph: 'Nhập tên tài liệu, văn bản' }) + '</div>' : dongTep(t, xoa, coTen);
  }).join('');
}
/* Khối tài liệu đính kèm: ds = [[tên tệp, dung lượng]]. Bộ chạy tự gắn: Chọn tệp, Chụp ảnh (thêm dòng), bấm dòng (xem tệp), thùng rác (xóa).
   o = { bb (bắt buộc ít nhất 1 tệp), ghi (câu quy định định dạng, dung lượng theo SRS), chiXem (không thêm, xóa),
         anNhan (không vẽ nhãn khối, dùng khi ngay trên đã có tiêu đề khối muc/mucSua cùng tên; không dùng chung với bb),
         mot (chỉ nhận 01 tệp, tệp mới thay tệp cũ), coTen (mỗi tệp có ô «Tên tài liệu, văn bản» khi SRS có cột này) }
   Mọi khối đều nhận ảnh chụp: câu «ghi» phải có .jpg, .jpeg, .png cùng các định dạng của SRS. */
function khoiTep(ds, nhan, o) {
  o = o || {};
  return '<div class="khoi-tep"' + (o.bb ? ' data-bb="1"' : '') + (o.mot ? ' data-mot="1"' : '') + (o.coTen ? ' data-co-ten="1"' : '') + '>' + (o.anNhan && !o.bb ? '' : '<div class="fl-n" style="margin-top:4px"><i class="fa-solid fa-paperclip"></i> ' + (nhan || 'Tài liệu đính kèm') + (o.bb ? '<span class="sao-bb">*</span>' : '') + '</div>') +
    '<div class="grp kt-ds"' + (ds.length ? '' : ' style="display:none"') + '>' + cacDongTep(ds, !o.chiXem, o.coTen) + '</div>' +
    (o.ghi ? '<div class="hint">' + o.ghi + '</div>' : '') +
    (o.chiXem ? '' : '<div class="kt-nut" style="display:flex;gap:10px;margin-top:10px">' + btn('Chọn tệp', 't', 'fa-folder-open') + btn('Chụp ảnh', 't', 'fa-camera') + '</div>') + '</div>';
}
/* Ô số liệu: ds = [[nhãn, số, màu]] */
function oSo(ds) { return '<div class="tiles">' + ds.map(function (d) { return '<div class="tile" style="--m:' + (d[2] || 'var(--tint)') + '">' + d[0] + '<b>' + d[1] + '</b></div>'; }).join('') + '</div>'; }
/* Biểu đồ cột ngang bắt đầu từ 0, ghi số trên cột: ds = [[nhãn, số]] */
function cotNgang(tieuDe, ds, ghi) {
  var max = Math.max.apply(null, ds.map(function (d) { return d[1]; })) || 1;
  return '<div class="card"><div class="c-t2">' + tieuDe + '</div>' + ds.map(function (b) {
    return '<div class="bar-r"><span>' + b[0] + '</span><span class="bar" style="width:' + (b[1] / max * 100) + '%"></span><span class="so">' + b[1] + '</span></div>';
  }).join('') + (ghi ? '<div class="r-p">' + ghi + '</div>' : '') + '</div>';
}
function kyBaoCao(on, ky) { return seg(['Tháng', 'Quý', 'Năm'], on) + '<div class="ky"><i class="fa-solid fa-chevron-left"></i><b>' + ky + '</b><i class="fa-solid fa-chevron-right"></i></div>'; }

/* ---------- Lớp phủ ---------- */
/* Bảng trượt mở gần hết màn (mép trên từ 120 trở lại) thì sát mép; bảng thấp hơn thì cách mép trên iOS (README, quy tắc 5u) */
function lopBang(top) { return 'sheet' + (top && parseInt(top, 10) <= 120 ? ' day' : ''); }
function sheet(o) {
  var dau = AND()
    ? '<div class="sh-grab"></div><div class="sh-h"><i class="fa-solid fa-xmark"></i><span>' + o.tieuDe + '</span></div>'
    : '<div class="sh-grab"></div><div class="sh-h"><span class="sh-l">Hủy bỏ</span><span class="sh-t">' + o.tieuDe + '</span><span></span></div>';
  return '<div class="dim"></div><div class="' + lopBang(o.top || 64) + '" style="top:' + (o.top || 64) + 'px">' + dau + '<div class="sh-b">' + o.noiDung + '</div>' + (o.duoi ? '<div class="sh-f">' + o.duoi + '</div>' : '') + '</div>';
}
function hopXacNhan(tieuDe, loi, nut) {
  return '<div class="dim"></div><div class="al"><div class="al-t">' + tieuDe + '</div><div class="al-m">' + loi + '</div><div class="al-f">' +
    nut.map(function (n) { return '<span class="' + (n[1] || '') + '">' + n[0] + '</span>'; }).join('') + '</div></div>';
}

/* ---------- Nút theo nền tảng ---------- */
function nutLoc() { return AND() ? ni('fa-filter') : ni('fa-sliders'); }
function nutChiaSe() { return AND() ? ni('fa-share-nodes') : ni('fa-arrow-up-from-bracket'); }
function nutThem() { return ni('fa-ellipsis' + (AND() ? '-vertical' : '')); }

/* ---------- Dải màu thương hiệu, đăng nhập, trang chủ ---------- */
/* Họa tiết mặt trống đồng vẽ đơn giản: vòng đồng tâm, ngôi sao 14 cánh, vòng chấm và vòng vạch */
function trongDong(r, net) {
  var d = 2 * r, s = '<svg viewBox="0 0 ' + d + ' ' + d + '" width="' + d + '" height="' + d + '" fill="none" stroke="currentColor" stroke-width="' + net + '" aria-hidden="true">', i, a, rr, pts = [];
  [0.99, 0.92, 0.8, 0.66, 0.5, 0.34].forEach(function (k) { s += '<circle cx="' + r + '" cy="' + r + '" r="' + (r * k).toFixed(1) + '"/>'; });
  for (i = 0; i < 28; i++) { a = Math.PI * i / 14 - Math.PI / 2; rr = i % 2 ? r * 0.09 : r * 0.3; pts.push((r + rr * Math.cos(a)).toFixed(1) + ',' + (r + rr * Math.sin(a)).toFixed(1)); }
  s += '<polygon points="' + pts.join(' ') + '" fill="currentColor" stroke="none"/>';
  s += '<circle cx="' + r + '" cy="' + r + '" r="' + (r * 0.86).toFixed(1) + '" stroke-width="' + (r * 0.07).toFixed(1) + '" stroke-dasharray="2 7"/>';
  s += '<circle cx="' + r + '" cy="' + r + '" r="' + (r * 0.58).toFixed(1) + '" stroke-width="' + (r * 0.1).toFixed(1) + '" stroke-dasharray="1.5 5"/>';
  s += '<circle cx="' + r + '" cy="' + r + '" r="' + (r * 0.42).toFixed(1) + '" stroke-width="' + (r * 0.05).toFixed(1) + '" stroke-dasharray="6 4"/>';
  return s + '</svg>';
}
function heroNen(cb, cao) {
  return '<div class="dn-hero' + (cb ? ' cb' : '') + '"' + (cao ? ' style="height:' + cao + 'px"' : '') + '><div class="dn-tia"></div><div class="dn-td">' + trongDong(130, 1.6) + '</div>' +
    '<svg class="dn-song" viewBox="0 0 390 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 95 74, 205 6, 390 26 L390 64 L0 64 Z"/></svg></div>';
}
function heroNenBg(cb) { return heroNen(cb, 236).replace('class="dn-hero', 'class="dn-hero bg'); }
/* Ảnh logo tải lỗi thì thử lại 3 lần rồi mới thay bằng biểu tượng dự phòng */
function anhLoi(img, kieu) {
  var n = +(img.dataset.thu || 0);
  if (n < 3) { img.dataset.thu = n + 1; var s = img.src.split('?')[0]; setTimeout(function () { img.src = s + '?thu=' + (n + 1); }, 700 * (n + 1)); return; }
  img.outerHTML = kieu === 'bca' ? '<span class="vn-ic"><i class="fa-solid fa-shield-halved"></i></span>' : '<i class="fa-solid fa-building-columns"></i>';
}
var GOC_DC = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
var LOGO_CUC = GOC_DC + 'anh/logo_cuc_dang_ky.png';
/* Ảnh để trong anh/, không tải từ trang ngoài: trang ngoài không phản hồi thì mất logo */
var LOGO_BCA = GOC_DC + 'anh/logo_vneid.png';
function manDangNhap(cb) {
  var anh = '<img src="' + LOGO_CUC + '" alt="Logo Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước" onerror="anhLoi(this, \'cuc\')">';
  var mk = '<div class="fl"><div class="fl-n dn-mk"><span>Mật khẩu<span class="sao-bb">*</span></span><span class="lk">Quên mật khẩu?</span></div>' +
    '<div class="ip"><span class="ph">Nhập mật khẩu</span><i class="fa-solid fa-eye-slash ip-ic"></i></div></div>';
  var vneid = '<div class="hoac">Hoặc</div><div class="vneid"><img src="' + LOGO_BCA + '" alt="" onerror="anhLoi(this, \'bca\')">' +
    '<span>Đăng nhập bằng tài khoản định danh điện tử cấp bởi Bộ Công an</span><i class="fa-solid fa-chevron-right"></i></div>';
  return '<div class="dn-nen"><div class="dn-wm">' + trongDong(200, 1.4) + '</div></div>' + heroNen(cb) +
    '<div class="dn-sb">' + sb() + '</div>' +
    '<div class="body dn-body"><div class="dn-huy">' + anh + '</div>' +
    '<div class="dn-ten1">BỘ TƯ PHÁP</div><div class="dn-ten2">' + (cb ? 'ỨNG DỤNG CÁN BỘ' : 'ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM') + '</div>' +
    '<div class="dn-ten3">' + (cb ? 'Hệ thống đăng ký biện pháp bảo đảm' : 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước') + '</div>' +
    truong('Tên đăng nhập', '', { ph: 'Nhập tên đăng nhập', bb: 1 }) + mk +
    (cb ? '' : '<div class="dn-r"><span class="ck"><i class="fa-solid fa-square-check"></i>Ghi nhớ đăng nhập</span></div>') +
    btn('Đăng nhập', 'f') + nutSinhTrac() + (cb ? '' : vneid) +
    '<div class="dn-ho">' + (cb ? 'Dành cho cán bộ Trung tâm đăng ký, cơ quan quản lý' : 'Hỗ trợ <b>024.62739690</b> · <span class="lk">Tra cứu thông tin</span>') + '</div></div>' +
    '<div class="hi"></div>';
}
/* Ô số lớn trên trang chủ */
function cx(lop, so, chu) { return '<div class="cx ' + lop + '"><b>' + so + '</b><span class="r-n">' + chu + '</span></div>'; }
/* Trang chủ: o = { cb, ten, phu, chuong, tieuDe, so: [cx(...)], hai (2 cột), duoi, tab } */
function trangChu(o) {
  return heroNenBg(o.cb) + '<div class="dn-sb">' + sb() + '</div>' +
    '<div class="body tc-body co-tab"><div class="tc-dau"><div><div class="tc-chao">Xin chào,</div><div class="tc-ten">' + o.ten + '</div><div class="tc-phu">' + o.phu + '</div></div>' + ni('fa-bell', o.chuong) + '</div>' +
    '<div class="tc-the"><div class="tc-the-t">' + o.tieuDe + '<span class="r-p">Hôm nay</span></div><div class="tc-cx' + (o.hai ? ' hai' : '') + '">' + o.so.join('') + '</div></div>' +
    o.duoi + '</div>' + veTab(o.tab) + '<div class="hi"></div>';
}
/* Thẻ tài khoản trong dải màu đầu trang (màn Cá nhân) */
function dauTaiKhoan(chuTat, ten, phu) {
  return '<div class="dau-acc"><span class="av">' + chuTat + '</span><div><b>' + ten + '</b><div class="r-p">' + phu + '</div></div></div>';
}
/* Chỉ báo chờ ngắn (dưới 5 giây): iOS là vòng xoay của hệ thống, Android là hình đổi dạng. co: cỡ */
function dangCho(co) { return AND() ? '<span class="cho-m3" role="status" aria-label="Đang xử lý" style="--co:' + Math.round((co || 34) * 1.3) + 'px"></span>' : '<i class="fa-solid fa-spinner fa-spin" role="status" aria-label="Đang xử lý" style="font-size:' + (co || 34) + 'px;color:var(--tint)"></i>'; }
/* Màn đang tải: khung chờ thay cho danh sách thẻ. so: số thẻ */
function dangTai(so) {
  function kx(r, c, le) { return '<div class="kx" style="width:' + r + ';height:' + c + 'px;margin-bottom:' + (le || 0) + 'px"></div>'; }
  var h = ''; for (var i = 0; i < (so || 4); i++) h += '<div class="kx-the"><div class="kx-h">' + kx('42%', 16) + kx('22%', 18) + '</div>' + kx('64%', 14, 10) + kx('86%', 12, 8) + kx('74%', 12) + '</div>';
  return '<div role="status" aria-label="Đang tải">' + kx('46%', 14, 14) + h + '</div>';
}
/* Màn mất kết nối: câu thông báo lấy đúng [MSG-ERR-SYS-002] */
function matKetNoi() {
  return '<div class="mat-mang"><span class="mm-i"><i class="fa-solid fa-plug-circle-xmark"></i></span><p>Kết nối tới hệ thống bị gián đoạn. Vui lòng thử lại sau.</p>' + btn('Thử lại', 'f', 'fa-rotate-right') + '</div>';
}
/* Công tắc bật, tắt (bộ chạy tự đổi trạng thái, phát sự kiện mb-doi) */
function gat(on) { return '<span class="gat' + (on ? ' on' : '') + '" role="switch" aria-checked="' + (on ? 'true' : 'false') + '"></span>'; }
