/* Phần II.20 Quản lý yêu cầu hỗ trợ - Ứng dụng Khách hàng.
   Căn cứ: SRS Quản lý yêu cầu hỗ trợ của Website khách hàng (Quan_ly_yeu_cau_ho_tro.md: UC267.MH01 Theo dõi, UC266.MH01 Tạo, UC266.MH02 Kết quả,
   UC267.MH02 Xem chi tiết, UC267.MH03 Cập nhật, popup Đánh giá câu trả lời); SRS Hỗ trợ khách hàng (Ho_tro_khach_hang.md: UC_HTKH.MH01 đến MH03, Thông tin liên hệ);
   trang Website HomePage_KH.html. Đọc MB.kho.cauHoi (II.22) và MB.kho.vanBan (II.23) cho màn Hỗ trợ khách vãng lai. */
(function () {
  /* Màu nhãn theo SRS: Yêu cầu làm rõ màu tím (bộ màu chung chưa có màu tím nên khai báo cục bộ) */
  if (!document.getElementById('css-ii20')) {
    var st = document.createElement('style'); st.id = 'css-ii20';
    st.textContent = '.tg-tim{background:#EDE9FE;color:#5B21B6}body.toi .tg-tim{background:#3B2470;color:#DDD6FE}.v-tim{--vc:#7C3AED}' +
      '.the-tt.t-tim{background:linear-gradient(140deg,#8B5CF6 0%,#5B21B6 100%);box-shadow:0 8px 20px rgba(91,33,182,.22)}';
    document.head.appendChild(st);
  }
  var CO_QUAN = ['Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', 'Trung tâm đăng ký giao dịch, tài sản tại TP Hà Nội',
    'Trung tâm đăng ký giao dịch, tài sản tại TP Hồ Chí Minh', 'Trung tâm đăng ký giao dịch, tài sản tại TP Đà Nẵng'];
  var MUC_DO = ['Thấp', 'Trung bình', 'Cao'];
  var TT_YC = ['Tất cả', 'Chờ tiếp nhận', 'Đang xử lý', 'Yêu cầu làm rõ', 'Hoàn thành', 'Đã hủy'];
  var MAU_TT = { 'Chờ tiếp nhận': 'info', 'Đang xử lý': 'warn', 'Yêu cầu làm rõ': 'tim', 'Hoàn thành': 'ok', 'Đã hủy': 'neu' };
  var MAU_MUC = { 'Thấp': 'ok', 'Trung bình': 'warn', 'Cao': 'err' };
  var MAU_DG = { 'Hài lòng': 'ok', 'Không hài lòng': 'err', 'Ý kiến khác': 'neu' };
  var DG = ['Hài lòng', 'Không hài lòng', 'Ý kiến khác'];
  var GHI_TEP = 'Tối đa 3 tệp, định dạng .pdf, .jpg, .jpeg, .png. Dung lượng tệp tin tối đa 20MB.';
  var PH_TIEU = 'Nhập tiêu đề ngắn gọn', PH_ND = 'Nhập chi tiết nội dung sự việc, câu hỏi hoặc vấn đề cần hỗ trợ giải đáp...';
  var LD = 'Lãnh đạo đơn vị', CB = 'Lê Anh Tuấn (Chuyên viên Nghiệp vụ)', PC = 'Lãnh đạo đã phân công xử lý yêu cầu cho cán bộ: Lê Anh Tuấn (Chuyên viên Nghiệp vụ).';
  /* Yêu cầu hỗ trợ mẫu của người dùng Nguyễn Thị Lan, mới nhất ở trên; yêu cầu HT-20261221-000049 khớp thông báo «có phản hồi mới» ở Trang chủ */
  var YC = [
    { ma: 'HT-20261222-000052', ngay: '22/12/2026 08:30', loai: 'Biện pháp bảo đảm', muc: 'Thấp', tt: 'Chờ tiếp nhận', coQuan: CO_QUAN[1],
      tieu: 'Đề nghị hướng dẫn cập nhật số điện thoại của tài khoản', nd: 'Tôi đã thay đổi số điện thoại liên lạc. Đề nghị cơ quan hướng dẫn cách cập nhật số điện thoại mới cho tài khoản đăng ký trực tuyến.', tep: [], ph: [] },
    { ma: 'HT-20261221-000049', ngay: '21/12/2026 15:20', loai: 'Biện pháp bảo đảm', muc: 'Trung bình', tt: 'Yêu cầu làm rõ', coQuan: CO_QUAN[1],
      tieu: 'Không tải được tệp hợp đồng bảo đảm', nd: 'Khi đính kèm tệp hợp đồng bảo đảm định dạng PDF tại bước Tài liệu kèm theo của hồ sơ đăng ký lần đầu, ứng dụng báo lỗi và không tải được tệp. Đề nghị cơ quan hướng dẫn cách khắc phục.',
      tep: [['Anh_chup_thong_bao_loi.png', '420 KB']],
      ph: [{ cb: LD, nd: PC, tg: '21/12/2026 16:05' },
        { cb: CB, nd: 'Đề nghị Quý khách cung cấp tên tệp, dung lượng tệp và thời điểm xảy ra lỗi để cán bộ kiểm tra, xác định nguyên nhân.', tg: '22/12/2026 09:12' }] },
    { ma: 'HT-20261218-000031', ngay: '18/12/2026 10:40', loai: 'Biện pháp bảo đảm', muc: 'Cao', tt: 'Đang xử lý', coQuan: CO_QUAN[0],
      tieu: 'Lỗi thanh toán trực tuyến qua cổng NAPAS', nd: 'Hồ sơ đăng ký thay đổi đã được thanh toán phí qua cổng NAPAS, tài khoản ngân hàng đã bị trừ tiền nhưng hồ sơ vẫn ở trạng thái Chờ thanh toán.',
      tep: [['Bien_lai_thanh_toan.pdf', '210 KB']], ph: [{ cb: LD, nd: PC, tg: '18/12/2026 14:30' }] },
    { ma: 'HT-20261210-000020', ngay: '10/12/2026 14:10', loai: 'Biện pháp bảo đảm', muc: 'Trung bình', tt: 'Hoàn thành', coQuan: CO_QUAN[1], danhGia: { muc: 'Hài lòng', ly: '' },
      tieu: 'Yêu cầu làm rõ thông tin hồ sơ bị từ chối đăng ký', nd: 'Hồ sơ DK-2026-00865 bị từ chối đăng ký. Đề nghị cơ quan làm rõ nội dung cần sửa để nộp lại hồ sơ.', tep: [],
      ph: [{ cb: LD, nd: PC, tg: '10/12/2026 15:00' },
        { cb: CB, nd: 'Hồ sơ bị từ chối do thông tin bên bảo đảm trên phiếu yêu cầu không khớp với hợp đồng bảo đảm. Quý khách kiểm tra, sửa thông tin bên bảo đảm rồi nộp lại hồ sơ.', tg: '11/12/2026 10:20' }] },
    { ma: 'HT-20261210-000017', ngay: '10/12/2026 09:05', loai: 'Biện pháp bảo đảm', muc: 'Thấp', tt: 'Hoàn thành', coQuan: CO_QUAN[1],
      tieu: 'Hướng dẫn kê khai tài sản bảo đảm là phương tiện giao thông', nd: 'Đề nghị hướng dẫn cách kê khai số khung, số máy khi tài sản bảo đảm là xe ô tô trên phiếu yêu cầu đăng ký.', tep: [],
      ph: [{ cb: LD, nd: PC, tg: '10/12/2026 10:00' },
        { cb: CB, nd: 'Quý khách kê khai số khung, số máy theo giấy chứng nhận đăng ký xe. Tài liệu hướng dẫn chi tiết được gửi kèm phản hồi này.', tg: '11/12/2026 15:45', tep: [['Huong_dan_ke_khai_phuong_tien.pdf', '1,1 MB']] }] },
    { ma: 'HT-20261125-000003', ngay: '25/11/2026 19:40', loai: 'Biện pháp bảo đảm', muc: 'Thấp', tt: 'Đã hủy', coQuan: CO_QUAN[0],
      tieu: 'Đề nghị cấp lại mật khẩu đăng nhập', nd: 'Tôi không đăng nhập được do quên mật khẩu. Đề nghị cơ quan hỗ trợ cấp lại mật khẩu đăng nhập.', tep: [], ph: [] }
  ];

  /* ---------- Tiện ích cục bộ ---------- */
  function gop(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in (b || {})) r[k] = b[k]; return r; }
  function nhan(t, mau) { return '<span class="tg tg-' + mau + '">' + t + '</span>'; }
  function nhanTT(t) { return nhan(t, MAU_TT[t] || 'info'); }
  function nhanMuc(t) { return nhan(t, MAU_MUC[t] || 'info'); }
  function kvx(n, g) { return kv(n, '<span style="overflow-wrap:anywhere">' + g + '</span>'); }
  function rutGon(s, n) { return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '...' : s; }
  function chipsCuon(ds, on) { return chips(ds, on).replace('class="chips"', 'class="chips" style="overflow-x:auto;scrollbar-width:none"'); }
  function cuon(html) { return '<div style="height:100%;overflow-y:auto;padding-bottom:8px">' + html + '</div>'; }
  function soNgay(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function timFl(goc, nhanTruong) {
    return [].filter.call(goc.querySelectorAll('.fl'), function (f) { var n = f.querySelector('.fl-n'); return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhanTruong; })[0];
  }
  function baoLoi(goc, nhanTruong, chu) {
    var fl = timFl(goc, nhanTruong); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    var o = ip.querySelector('input, textarea'); if (o) o.focus();
  }
  function gioiHan(scr, nhanTruong, n) { var fl = timFl(scr, nhanTruong), o = fl && fl.querySelector('input, textarea'); if (o) o.maxLength = n; }
  /* Tối đa 3 tệp: tệp thứ tư bị gỡ và báo dưới khối tệp */
  function gioiHanTep(scr, chu) {
    var k = scr.querySelector('.khoi-tep'), ds = k && k.querySelector('.kt-ds'); if (!ds) return;
    new MutationObserver(function () {
      if (ds.children.length <= 3) return;
      ds.lastElementChild.remove();
      var er = k.querySelector('.er'); if (er) er.remove();
      k.querySelector('.kt-nut').insertAdjacentHTML('beforebegin', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + (chu || 'Hệ thống chỉ hỗ trợ đính kèm tối đa 3 tệp tin.') + '</div>');
    }).observe(ds, { childList: true });
  }
  function tepTren(scr) { return [].map.call(scr.querySelectorAll('.kt-ds .tep-r'), function (r) { return [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || {}).textContent || '']; }); }

  /* ---------- Dữ liệu theo trạng thái bấm thử ---------- */
  function dsYC(tt) { var s = tt.ycSua || {}; return (tt.ycMoi || []).concat(YC).map(function (y) { return gop(y, s[y.ma]); }); }
  function layYC(tt, ma) { var ds = dsYC(tt), m = ma || tt.ycChon || 'HT-20261221-000049'; return ds.filter(function (y) { return y.ma === m; })[0] || ds[0]; }
  function suaYC(ma, gt) { var s = MB.tt.ycSua = MB.tt.ycSua || {}; s[ma] = gop(s[ma], gt); }
  /* Trùng tiêu đề với yêu cầu Chờ tiếp nhận hoặc Đang xử lý tạo trong ngày (boQua: mã của chính yêu cầu đang cập nhật) */
  function trungTieu(tieu, boQua) {
    return dsYC(MB.tt).some(function (y) { return y.ma !== boQua && (y.tt === 'Chờ tiếp nhận' || y.tt === 'Đang xử lý') && y.ngay.indexOf('22/12/2026') === 0 && y.tieu.toLowerCase() === tieu.toLowerCase(); });
  }
  function boLoc(tt) { return gop({ tt: 'Tất cả', muc: 'Tất cả', tuNgay: '22/10/2026', denNgay: '22/12/2026' }, tt.locYC); }
  function locDS(tt) {
    var l = boLoc(tt), tu = soNgay(l.tuNgay), den = soNgay(l.denNgay);
    return dsYC(tt).filter(function (y) { var n = soNgay(y.ngay); return (l.tt === 'Tất cả' || y.tt === l.tt) && (l.muc === 'Tất cả' || y.muc === l.muc) && (!tu || n >= tu) && (!den || n <= den); });
  }
  function soLoc(l) { return (l.tt !== 'Tất cả' ? 1 : 0) + (l.muc !== 'Tất cả' ? 1 : 0) + (l.tuNgay !== '22/10/2026' ? 1 : 0) + (l.denNgay !== '22/12/2026' ? 1 : 0); }

  /* ---------- Thành phần vẽ ---------- */
  function theYC(y) {
    var moi = y.ph.length ? y.ph[y.ph.length - 1] : null;
    var dg = y.tt !== 'Hoàn thành' ? '' : y.danhGia ? '<div class="hs-1" style="margin-top:8px"><span class="hs-p">Đánh giá</span>' + nhan(y.danhGia.muc, MAU_DG[y.danhGia.muc]) + '</div>'
      : '<div class="hs-nut">' + btn('Đánh giá', 't', 'fa-star') + '</div>';
    return '<div class="card vien v-' + (MAU_TT[y.tt] || 'info') + '" data-ma="' + y.ma + '" data-tim="' + esc(y.tieu + ' ' + y.nd) + '"><div class="hs-1"><span class="hs-m">' + y.ma + '</span>' + nhanTT(y.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600;margin-top:4px">' + (y.tep.length ? '<i class="fa-solid fa-paperclip" style="color:var(--l2);margin-right:6px"></i>' : '') + esc(y.tieu) + '</div>' +
      '<div class="hs-p">' + esc(rutGon(y.nd, 100)) + '</div>' +
      (moi ? '<div class="hs-p" style="margin-top:4px"><b>Phản hồi:</b> ' + esc(rutGon(moi.nd, 100)) + '</div>' : '') +
      '<div class="hs-1" style="margin-top:6px"><span class="hs-p">Ngày tạo ' + y.ngay + '</span>' + nhanMuc(y.muc) + '</div>' + dg + '</div>';
  }
  function lichSu(y) {
    return '<div class="chat">' + y.ph.map(function (p, i) {
      return '<div class="bub ho"><div style="font-size:13px;line-height:18px;font-weight:600">Lần phản hồi #' + (i + 1) + ' | Cán bộ: ' + p.cb + '</div>' +
        '<div style="margin-top:4px">' + esc(p.nd) + '</div>' +
        (p.tep || []).map(function (t) { return '<div class="tep"><i class="fa-solid fa-file-pdf" style="color:#DC2626"></i><span>' + t[0] + '</span></div>'; }).join('') +
        '<div class="bub-m">Thời gian: ' + p.tg + '</div></div>';
    }).join('') + '</div>';
  }
  /* Khối chọn mức độ hài lòng và ô lý do (dùng ở màn chi tiết và bảng đánh giá) */
  function khoiDG(chonSan) {
    return '<div class="fl-n" style="margin:12px 0 6px">Mức độ hài lòng<span class="sao-bb">*</span></div>' +
      '<div class="grp dg-grp">' + DG.map(function (t, i) { return chon(t, '', i === chonSan); }).join('') + '</div>' +
      '<div class="dg-ly" style="display:none;margin-top:12px">' + truong('Ý kiến đóng góp / Lý do không hài lòng', '', { bb: 1, cao: 1, ph: 'Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng...' }) + '</div>';
  }
  function ganDG(goc) {
    var rows = goc.querySelectorAll('.dg-grp .row'), ly = goc.querySelector('.dg-ly');
    rows.forEach(function (r, i) {
      r.addEventListener('mb-doi', function () {
        var er = goc.querySelector('.dg-grp + .er'); if (er) er.remove();
        ly.style.display = i ? '' : 'none';
        var n = ly.querySelector('.fl-n'), o = ly.querySelector('textarea');
        n.firstChild.textContent = i === 2 ? 'Nội dung ý kiến khác' : 'Ý kiến đóng góp / Lý do không hài lòng';
        if (o) o.placeholder = i === 2 ? 'Vui lòng nhập nội dung ý kiến đóng góp khác...' : 'Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng...';
        var e2 = ly.querySelector('.er'); if (e2) { e2.remove(); ly.querySelector('.ip').classList.remove('err'); }
      });
    });
  }
  function guiDG(goc, ma, laPhu) {
    var chonI = -1; goc.querySelectorAll('.dg-grp .row').forEach(function (r, i) { if (r.querySelector('.rd.on')) chonI = i; });
    if (chonI < 0) {
      if (!goc.querySelector('.dg-grp + .er')) goc.querySelector('.dg-grp').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Vui lòng chọn mức độ hài lòng trước khi gửi.</div>');
      return;
    }
    var ly = '';
    if (chonI > 0) {
      var o = goc.querySelector('.dg-ly textarea'); ly = o ? o.value.trim() : '';
      if (!ly) { baoLoi(goc.querySelector('.dg-ly'), chonI === 2 ? 'Nội dung ý kiến khác' : 'Ý kiến đóng góp / Lý do không hài lòng', chonI === 2 ? 'Vui lòng nhập nội dung ý kiến đóng góp khác.' : 'Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng.'); return; }
      if (ly.length > 500) { baoLoi(goc.querySelector('.dg-ly'), chonI === 2 ? 'Nội dung ý kiến khác' : 'Ý kiến đóng góp / Lý do không hài lòng', 'Nội dung không được vượt quá 500 ký tự.'); return; }
    }
    suaYC(ma, { danhGia: { muc: DG[chonI], ly: ly } });
    MB.xoaGt();
    if (laPhu) MB.lui(); else MB.ve();
    MB.bao('Gửi đánh giá thành công. Trân trọng cảm ơn ý kiến của bạn!');
  }
  /* In danh sách (bổ sung theo UC v4, giao dịch «In danh sách yêu cầu hỗ trợ» của UC395): xem trước bản in rồi gửi lệnh in */
  function inDS() {
    var l = boLoc(MB.tt), ds = locDS(MB.tt);
    if (!ds.length) { MB.hoi('Thông báo', 'Không có dữ liệu để in.', [['Đóng', 'dam']]); return; }
    MB.bang({ tieuDe: 'Xem trước bản in', top: '96px',
      noiDung: cuon('<div style="text-align:center;font-weight:700;font-size:16px;line-height:22px;margin:6px 0 2px">DANH SÁCH YÊU CẦU HỖ TRỢ</div>' +
        '<div class="hs-p" style="text-align:center;margin-bottom:10px">Từ ' + l.tuNgay + ' đến ' + l.denNgay + ' · ' + ds.length + ' yêu cầu</div>' +
        '<div class="grp">' + ds.map(function (y, i) {
          return '<div class="row"><div class="r-c"><div class="r-n" style="font-size:15px;line-height:20px">' + (i + 1) + '. ' + y.ma + '</div>' +
            '<div class="r-p">' + esc(y.tieu) + '<br>Ngày tạo ' + y.ngay + ' · Mức độ ưu tiên ' + y.muc + ' · ' + y.tt + '</div></div></div>';
        }).join('') + '</div>' +
        ''),
      duoi: btn('In', 'f', 'fa-print'),
      bam: [['.btn', 'In', function () { MB.dong(); MB.bao('Đã gửi lệnh in tới máy in đang kết nối.'); }]] });
  }
  function veDS(tt) {
    var l = boLoc(tt), ds = locDS(tt), n = soLoc(l);
    return khung({ nav: nav({ tieuDe: 'Yêu cầu hỗ trợ', lui: '', phai: nutLoc() + nutThem() }),
      dau: tim('Tìm theo tiêu đề hoặc nội dung') + chipsCuon(TT_YC, Math.max(0, TT_YC.indexOf(l.tt))),
      body: '<div class="gf" style="padding:10px 2px 8px">Từ ' + l.tuNgay + ' đến ' + l.denNgay + ' · ' + ds.length + ' yêu cầu' + (n ? ' · Đang lọc ' + n + ' điều kiện' : '') + '</div>' +
        (ds.length ? ds.map(theYC).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-inbox')),
      duoi: btn('Tạo yêu cầu hỗ trợ', 'f', 'fa-plus') });
  }

  /* ---------- Thông tin liên hệ (dữ liệu tĩnh theo SRS Hỗ trợ khách hàng, mục Thông tin liên hệ) ---------- */
  var LIEN_HE = [
    ['Đường dây nóng tiếp nhận phản ánh, kiến nghị', '', [['Điện thoại', ['024.62739690']]]],
    ['Kỹ thuật và tài khoản', 'Liên hệ cấp mới, cấp lại mã CSDL, tài khoản và hỗ trợ kỹ thuật', [['Đơn vị', 'Phòng Quản lý đăng ký trực tuyến và thông tin dữ liệu về biện pháp bảo đảm'], ['Điện thoại', ['024.62739677']], ['Email', 'tt_csdl@moj.gov.vn']]],
    ['Thanh toán phí CSDL', '', [['Đơn vị', 'Văn phòng Cục (Bộ phận Tài chính, kế toán)'], ['Điện thoại', ['024.62739678']], ['Email', 'dangky@moj.gov.vn']]],
    ['Giải đáp pháp luật về biện pháp bảo đảm', '', [['Đơn vị', 'Phòng Quản lý nghiệp vụ'], ['Điện thoại', ['024.62739676']]]]
  ], TRUNG_TAM = [
    ['Trung tâm tại Hà Nội', '', [['Địa chỉ', 'Ngõ 25 Nguyễn Cơ Thạch, P. Mỹ Đình 2, Q. Nam Từ Liêm, Hà Nội'], ['Điện thoại đăng ký', ['024.37227501', '024.37227428']], ['Kế toán', ['024.37227500']], ['Văn thư', ['024.37227427']],
      ['Email', 'trungtamdangky1@moj.gov.vn<br>dangkytt1@gmail.com']]],
    ['Trung tâm tại TP. Hồ Chí Minh', '', [['Địa chỉ', 'Số 30 Trần Cao Vân, P.6, Q.3, TP.HCM'], ['Điện thoại đăng ký', ['028.22433557', '028.22433558']], ['Kế toán', ['028.22433556', '028.22455201']], ['Văn thư', ['028.22102461']], ['Fax', '02839291866'],
      ['Email', 'trungtamdangky2@moj.gov.vn<br>trungtamhcm@gmail.com']]],
    ['Trung tâm tại Đà Nẵng', '', [['Địa chỉ', 'Số 109 Hoàng Sỹ Khải, P. An Hải Bắc, Q. Sơn Trà, Đà Nẵng'], ['Điện thoại đăng ký', ['0236.3933111', '0236.3933555']], ['Kế toán', ['0236.3938355']], ['Giám đốc', ['0236.3505638']], ['Phó giám đốc', ['0236.3700486']],
      ['Email', 'trungtamdangkydanang@gmail.com<br>trungtamdangky3@moj.gov.vn']]]
  ];
  function lienHe() {
    function khoi(k) {
      return '<div class="gh">' + k[0] + '</div><div class="grp">' + (k[1] ? '<div class="row"><div class="r-c"><div class="r-p">' + k[1] + '</div></div></div>' : '') + k[2].map(function (d) {
        /* Email, địa chỉ dài: đặt cả dòng để không ngắt giữa chừng */
        if (d[0] === 'Email' || d[0] === 'Địa chỉ') return dong({ chu: d[1], phu: d[0], chev: false }).replace('class="r-n"', 'class="r-n" style="font-size:15px;line-height:20px"');
        return kvx(d[0], typeof d[1] === 'string' ? d[1] : d[1].map(function (s) { return '<span class="lk so-dt" data-ten="' + k[0] + '">' + s + '</span>'; }).join('<br>'));
      }).join('') + '</div>';
    }
    return muc('Liên hệ nhanh', 'fa-phone') + LIEN_HE.map(khoi).join('') + muc('Trung tâm đăng ký giao dịch, tài sản', 'fa-building') + TRUNG_TAM.map(khoi).join('');
  }
  var BAM_GOI = ['.so-dt', null, function (el) { MB.goi(el.textContent.trim(), el.dataset.ten); }, 'Một số điện thoại', 'gọi điện'];

  MB.phan({
    ma: 'II.20', ten: 'Quản lý yêu cầu hỗ trợ',
    uc: [['UC394', 'Tạo yêu cầu hỗ trợ về đăng ký BPBĐ'], ['UC395', 'Theo dõi yêu cầu hỗ trợ về đăng ký BPBĐ'], ['UC396', 'Cập nhật yêu cầu hỗ trợ về đăng ký BPBĐ'],
      ['UC397', 'Đánh giá mức độ hài lòng về đăng ký BPBĐ']],
    nguon: ['SRS Quản lý yêu cầu hỗ trợ (UC267.MH01, UC266.MH01, UC266.MH02, UC267.MH02, UC267.MH03, popup Đánh giá câu trả lời)', 'SRS Hỗ trợ khách hàng (UC_HTKH.MH01 đến MH03, Thông tin liên hệ)', 'Website khách hàng: HomePage_KH.html'],
    ghi: ['Mở từ tab Cá nhân (mục Yêu cầu hỗ trợ), Trang chủ và thông báo «Có phản hồi mới cho yêu cầu hỗ trợ».',
      'Màu nhãn trạng thái theo SRS: Chờ tiếp nhận xanh lam, Đang xử lý cam, Yêu cầu làm rõ tím, Hoàn thành xanh lục, Đã hủy xám. Mức độ ưu tiên: Thấp xanh lá, Trung bình vàng, Cao đỏ.',
      'Cần BA xác nhận: SRS dùng «Khác» ở popup Đánh giá của danh sách và «Ý kiến khác» ở màn chi tiết; bản dựng dùng thống nhất «Ý kiến khác».',
      'Cần BA xác nhận: cách hệ thống xác định Loại yêu cầu hỗ trợ (Biện pháp bảo đảm hoặc Bồi thường nhà nước) khi tạo trên ứng dụng; bản dựng ghi Biện pháp bảo đảm.',
      'Cần BA xác nhận: tên ba Trung tâm trong danh sách Cơ quan tiếp nhận theo SRS này khác tên trong danh mục Trung tâm giao dịch bảo đảm.'],
    man: [
      { ma: 'II.20-01', ten: 'Yêu cầu hỗ trợ', uc: 'UC395', cha: 'II.02-01',
        ghi: ['Theo SRS UC267.MH01 Theo dõi yêu cầu hỗ trợ. Ô tìm lọc ngay theo tiêu đề hoặc nội dung. Dải chọn nhanh theo Trạng thái.',
          'Nút bộ lọc mở đủ tiêu chí: Trạng thái, Mức độ ưu tiên, Từ ngày (mặc định ngày hiện tại trừ 2 tháng), Đến ngày (mặc định ngày hiện tại). Từ ngày lớn hơn Đến ngày: [MSG-ERR-VAL-007]. «Xóa bộ lọc» đưa về mặc định.',
          'Mỗi thẻ: mã yêu cầu, trạng thái, tiêu đề (biểu tượng kẹp giấy khi có tệp), 100 ký tự đầu của nội dung và của phản hồi mới nhất, ngày tạo, mức độ ưu tiên; yêu cầu Hoàn thành chưa đánh giá có nút «Đánh giá» (II.20-06), đã đánh giá thì hiện nhãn kết quả.',
          'Bấm thẻ mở chi tiết II.20-04. Thao tác Cập nhật (khi Yêu cầu làm rõ) và Hủy yêu cầu (khi Chờ tiếp nhận) đặt ở màn chi tiết thay cho cột Thao tác của Website.',
          'Nút ba chấm: Kết xuất Excel, thông báo theo SRS. Không có kết quả: [MSG-INF-SYS-001]. Danh sách trên điện thoại cuộn liên tục, không chia trang.',
          'Nút ba chấm, «In danh sách» (bổ sung theo giao dịch «In danh sách yêu cầu hỗ trợ» của UC395 trong danh sách UC v4; Website và SRS chưa có): bảng «Xem trước bản in» gồm các yêu cầu đang hiển thị (Mã yêu cầu, Tiêu đề, Ngày tạo, Mức độ ưu tiên, Trạng thái), nút «In» gửi lệnh in qua máy in đang kết nối với điện thoại. Danh sách rỗng: hộp thông báo «Không có dữ liệu để in.». Cần khách hàng xác nhận nội dung bản in.'],
        ve: veDS,
        bam: [
          ['.card.vien', '?', function (el) { MB.tt.ycChon = el.dataset.ma; MB.di('II.20-04'); }, 'Một thẻ yêu cầu', 'II.20-04 Chi tiết yêu cầu hỗ trợ'],
          ['.hs-nut .btn', '?Đánh giá', function (el) { MB.tt.ycDG = el.closest('.card').dataset.ma; MB.di('II.20-06'); }, '«Đánh giá» trên thẻ', 'II.20-06 Đánh giá câu trả lời'],
          ['.bb .btn', 'Tạo yêu cầu hỗ trợ', function () { MB.xoaGt('II.20-02'); MB.di('II.20-02'); }, '«Tạo yêu cầu hỗ trợ»', 'II.20-02 Tạo yêu cầu hỗ trợ'],
          ['.nv-r .ni', null, function (el, i) {
            if (i === 1) {
              MB.hanhDong('Danh sách yêu cầu hỗ trợ', [['Kết xuất Excel', 'fa-file-excel', function () {
                if (!locDS(MB.tt).length) { MB.hoi('Thông báo', 'Không có dữ liệu để kết xuất Excel.', [['Đóng', 'dam']]); return; }
                MB.bao('Kết xuất thành công. Đang tải xuống tệp Danh_sach_Yeu_cau_Ho_tro_20261222.xlsx.'); }],
                ['In danh sách', 'fa-print', inDS]]);
              return;
            }
            var l = boLoc(MB.tt);
            MB.bang({ tieuDe: 'Bộ lọc', top: '230px',
              noiDung: cuon(truong('Trạng thái', l.tt, { ds: TT_YC }) + truong('Mức độ ưu tiên', l.muc, { ds: ['Tất cả'].concat(MUC_DO) }) +
                truong('Từ ngày', l.tuNgay, { ngay: 1 }) + truong('Đến ngày', l.denNgay, { ngay: 1 })),
              duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
              bam: [['.btn', 'Xóa bộ lọc', function () { MB.tt.locYC = {}; MB.dong(); MB.ve(); }],
                ['.btn', 'Tìm kiếm', function () {
                  var lop = MB.$('.lop'), tu = MB.giaTri('Từ ngày'), den = MB.giaTri('Đến ngày');
                  if (tu && den && soNgay(tu) > soNgay(den)) return baoLoi(lop, 'Đến ngày', 'Từ ngày không được lớn hơn Đến ngày');
                  MB.tt.locYC = { tt: MB.giaTri('Trạng thái'), muc: MB.giaTri('Mức độ ưu tiên'), tuNgay: tu, denNgay: den };
                  MB.dong(); MB.ve();
                }]] });
          }, 'Nút bộ lọc, nút ba chấm', 'bảng Bộ lọc; Kết xuất Excel, In danh sách']
        ],
        sau: function (scr) { scr.querySelector('.chips').addEventListener('mb-doi', function (e) { MB.tt.locYC = gop(MB.tt.locYC, { tt: TT_YC[e.detail] }); MB.ve(); }); } },

      { ma: 'II.20-02', ten: 'Tạo yêu cầu hỗ trợ', uc: 'UC394', cha: 'II.20-01',
        ghi: ['Theo SRS UC266.MH01. Người yêu cầu và Email lấy từ tài khoản đang đăng nhập, chỉ đọc.',
          'Mức độ ưu tiên bắt buộc, mặc định Thấp. Cơ quan tiếp nhận bắt buộc, mặc định trống, gồm Cục và 3 Trung tâm. Tiêu đề bắt buộc, tối đa 200 ký tự. Nội dung bắt buộc, tối đa 2000 ký tự.',
          'File đính kèm: tối đa 3 tệp, mỗi tệp không quá 20MB, định dạng .pdf, .jpg, .jpeg, .png; chọn từ máy hoặc chụp ảnh trực tiếp. Sai định dạng hoặc quá dung lượng thì báo ngay khi chọn tệp; chọn tệp thứ tư thì báo «Hệ thống chỉ hỗ trợ đính kèm tối đa 3 tệp tin.» dưới khối tệp.',
          '«Gửi yêu cầu»: TH1 bỏ trống [MSG-ERR-VAL-001] dưới ô; TH4 trùng tiêu đề với yêu cầu Chờ tiếp nhận hoặc Đang xử lý trong ngày thì báo dưới ô Tiêu đề (thử với tiêu đề của yêu cầu HT-20261222-000052). Hợp lệ: lưu ở trạng thái Chờ tiếp nhận, sinh mã HT-[YYYYMMDD]-[6 số], gửi email xác nhận, sang màn kết quả II.20-03.',
          '«Hủy»: quay lại danh sách, không lưu.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Tạo yêu cầu hỗ trợ', lui: '' }),
            body: muc('Người yêu cầu', 'fa-user') + truong('Người yêu cầu', 'Nguyễn Thị Lan', { chiDoc: 1 }) + truong('Email', 'lan.nguyen@example.com', { chiDoc: 1 }) +
              muc('Nội dung cần hỗ trợ', 'fa-pen-to-square') +
              truong('Mức độ ưu tiên', 'Thấp', { bb: 1, ds: MUC_DO }) +
              truong('Cơ quan tiếp nhận', '', { bb: 1, ds: CO_QUAN, ph: 'Chọn cơ quan tiếp nhận' }) +
              truong('Tiêu đề', '', { bb: 1, ph: PH_TIEU }) +
              truong('Nội dung', '', { bb: 1, cao: 1, ph: PH_ND }) +
              khoiTep([], 'File đính kèm', { ghi: GHI_TEP }),
            duoi: btn('Hủy', 't') + btn('Gửi yêu cầu', 'f') });
        },
        bam: [['.bb .btn', 'Hủy', 'lui', '«Hủy»'],
          ['.bb .btn', 'Gửi yêu cầu', function () {
            if (!MB.kiem()) return;
            var scr = MB.scr(), tieu = MB.giaTri('Tiêu đề');
            if (trungTieu(tieu)) return baoLoi(scr, 'Tiêu đề', 'Yêu cầu hỗ trợ với tiêu đề này đang được tiếp nhận xử lý. Vui lòng không gửi yêu cầu trùng lặp.');
            var so = 53 + (MB.tt.ycMoi || []).length, ma = 'HT-20261222-0000' + so;
            MB.tt.ycMoi = [{ ma: ma, ngay: '22/12/2026 ' + gio(), loai: 'Biện pháp bảo đảm', muc: MB.giaTri('Mức độ ưu tiên'), tt: 'Chờ tiếp nhận', coQuan: MB.giaTri('Cơ quan tiếp nhận'),
              tieu: tieu, nd: MB.giaTri('Nội dung'), tep: tepTren(scr), ph: [] }].concat(MB.tt.ycMoi || []);
            MB.tt.ycKQ = ma; MB.xoaGt(); MB.di('II.20-03');
          }, '«Gửi yêu cầu»', 'kiểm tra rồi sang II.20-03 Kết quả']],
        sau: function (scr) { gioiHan(scr, 'Tiêu đề', 200); gioiHan(scr, 'Nội dung', 2000); gioiHanTep(scr); } },

      { ma: 'II.20-03', ten: 'Kết quả tiếp nhận yêu cầu hỗ trợ', uc: 'UC394', cha: 'II.20-01',
        ghi: ['Theo SRS UC266.MH02: câu thông báo và Mã số yêu cầu hỗ trợ vừa sinh.', '«Trở lại trang chủ»: về Trang chủ (II.03-01). «Theo dõi yêu cầu»: về danh sách II.20-01.'],
        ve: function (tt) {
          return khung({ nav: nav({ tieuDe: 'Kết quả' }),
            body: '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t">Tiếp nhận yêu cầu hỗ trợ thành công</div>' +
              '<div class="c-p">Yêu cầu hỗ trợ của bạn đã được gửi thành công đến cơ quan quản lý. Hệ thống đã gửi email xác nhận kèm thông tin chi tiết. Trân trọng!</div>' +
              '<div class="tien"><div class="r-p">MÃ SỐ YÊU CẦU HỖ TRỢ:</div><div class="tien-s" style="font-size:24px">' + (tt.ycKQ || 'HT-20261222-000053') + '</div></div>',
            duoi: btn('Trở lại trang chủ', 't') + btn('Theo dõi yêu cầu', 'f') });
        },
        bam: [['.btn', 'Trở lại trang chủ', 'II.03-01', '«Trở lại trang chủ»'], ['.btn', 'Theo dõi yêu cầu', 'II.20-01', '«Theo dõi yêu cầu»']] },

      { ma: 'II.20-04', ten: 'Chi tiết yêu cầu hỗ trợ', uc: 'UC395, UC396, UC397', cha: 'II.20-01',
        ghi: ['Theo SRS UC267.MH02. Thẻ đầu trang ghi trạng thái và mã yêu cầu. Khối Thông tin yêu cầu: Mã yêu cầu, Ngày tạo, Loại yêu cầu hỗ trợ, Mức độ ưu tiên, Trạng thái, Tiêu đề, Nội dung, File đính kèm (không có thì ghi «Không có tệp tin đính kèm»).',
          'Lịch sử phản hồi từ cán bộ chỉ hiện khi trạng thái khác Chờ tiếp nhận, dạng hội thoại theo thời gian tăng dần: «Lần phản hồi #n | Cán bộ: Họ tên (Chức danh)»; phản hồi phân công ghi «Cán bộ: Lãnh đạo đơn vị»; bấm tệp của cán bộ để xem.',
          'Nút theo trạng thái: Chờ tiếp nhận có «Hủy yêu cầu» (hộp xác nhận theo SRS, kết quả «Đã hủy yêu cầu hỗ trợ.»); Yêu cầu làm rõ có «Cập nhật thông tin» (II.20-05); Hoàn thành chưa đánh giá có khối Đánh giá câu trả lời và nút «Gửi đánh giá».',
          'Đánh giá: Mức độ hài lòng bắt buộc (Hài lòng, Không hài lòng, Ý kiến khác), mặc định chưa chọn; chưa chọn thì báo «Vui lòng chọn mức độ hài lòng trước khi gửi.»; chọn Không hài lòng hoặc Ý kiến khác thì hiện ô lý do bắt buộc, tối đa 500 ký tự, nhãn và chữ gợi ý đổi theo lựa chọn. Đã đánh giá thì chỉ hiện «Kết quả đánh giá».',
          'Website hiện khối đánh giá ngay trên trang; trên mobile giữ nguyên cách này. Ví dụ: bấm thẻ HT-20261210-000017 ở danh sách để thử đánh giá.'],
        ve: function (tt) {
          var y = layYC(tt), mau = MAU_TT[y.tt] || 'info';
          var ic = { 'Chờ tiếp nhận': 'fa-inbox', 'Đang xử lý': 'fa-spinner', 'Yêu cầu làm rõ': 'fa-circle-question', 'Hoàn thành': 'fa-circle-check', 'Đã hủy': 'fa-ban' }[y.tt];
          var dgHtml = '';
          if (y.tt === 'Hoàn thành') {
            dgHtml = y.danhGia
              ? nhom('Đánh giá câu trả lời', [kvx('Kết quả đánh giá', nhan(y.danhGia.muc, MAU_DG[y.danhGia.muc]))].concat(y.danhGia.ly ? [kvx(y.danhGia.muc === 'Ý kiến khác' ? 'Nội dung khác' : 'Lý do không hài lòng', esc(y.danhGia.ly))] : []))
              : '<div class="gh">Đánh giá câu trả lời</div>' + khoiDG(-1);
          }
          var duoi = y.tt === 'Chờ tiếp nhận' ? btn('Hủy yêu cầu', 'r', 'fa-trash') : y.tt === 'Yêu cầu làm rõ' ? btn('Cập nhật thông tin', 'f', 'fa-pen-to-square') :
            y.tt === 'Hoàn thành' && !y.danhGia ? btn('Gửi đánh giá', 'f', 'fa-paper-plane') : '';
          return khung({ nav: nav({ tieuDe: 'Chi tiết yêu cầu', lui: '' }),
            body: theTT({ tt: y.tt, ma: y.ma, phu: 'Gửi ' + y.ngay + ' · ' + esc(y.coQuan), ic: ic }).replace(/the-tt t-\w+/, 'the-tt t-' + mau) +
              nhom('Thông tin yêu cầu hỗ trợ', [kvx('Mã yêu cầu hỗ trợ', y.ma), kvx('Ngày tạo', y.ngay), kvx('Loại yêu cầu hỗ trợ', y.loai), kvx('Mức độ ưu tiên', nhanMuc(y.muc)), kvx('Trạng thái', nhanTT(y.tt))]) +
              '<div class="gh">Nội dung yêu cầu</div><div class="card"><div class="hs-l" style="font-weight:600">' + esc(y.tieu) + '</div>' +
              '<div style="font-size:15px;line-height:21px;margin-top:6px">' + esc(y.nd) + '</div></div>' +
              '<div class="gh">File đính kèm</div>' + (y.tep.length ? '<div class="grp">' + y.tep.map(function (t) { return dongTep(t, false); }).join('') + '</div>' : '<div class="hs-p" style="padding:0 16px">Không có tệp tin đính kèm</div>') +
              (y.tt !== 'Chờ tiếp nhận' && y.ph.length ? '<div class="gh">Lịch sử phản hồi từ cán bộ</div>' + lichSu(y) : '') +
              dgHtml,
            duoi: duoi });
        },
        bam: [
          ['.bub .tep', '?', function (el) { MB.xemTep(el.textContent.trim(), { ky: false }); }, 'Tệp của cán bộ', 'xem tệp'],
          ['.bb .btn', '?Hủy yêu cầu', function () {
            var y = layYC(MB.tt);
            MB.hoi('Xác nhận', 'Bạn có chắc chắn muốn hủy yêu cầu hỗ trợ này?', [['Hủy bỏ'], ['Đồng ý', 'do', function () { suaYC(y.ma, { tt: 'Đã hủy' }); MB.ve(); MB.bao('Đã hủy yêu cầu hỗ trợ.'); }]]);
          }, '«Hủy yêu cầu»', 'hộp xác nhận'],
          ['.bb .btn', '?Cập nhật thông tin', function () { MB.xoaGt('II.20-05'); MB.di('II.20-05'); }, '«Cập nhật thông tin»', 'II.20-05 Cập nhật yêu cầu hỗ trợ'],
          ['.bb .btn', '?Gửi đánh giá', function () { guiDG(MB.scr(), layYC(MB.tt).ma, false); }, '«Gửi đánh giá»', 'ghi nhận đánh giá']
        ],
        sau: function (scr) { if (scr.querySelector('.dg-grp')) ganDG(scr); } },

      { ma: 'II.20-05', ten: 'Cập nhật yêu cầu hỗ trợ', uc: 'UC396', cha: 'II.20-04',
        ghi: ['Theo SRS UC267.MH03, chỉ mở được khi yêu cầu ở trạng thái Yêu cầu làm rõ. Đầu màn là Lịch sử phản hồi từ cán bộ để khách hàng biết nội dung cần làm rõ.',
          'Mức độ ưu tiên, Tiêu đề (tối đa 200 ký tự), Nội dung (tối đa 2000 ký tự) bắt buộc, lấy từ yêu cầu gốc. File đính kèm giữ tệp cũ, cho thêm hoặc xóa, tổng tối đa 3 tệp, mỗi tệp không quá 20MB, định dạng .pdf, .jpg, .jpeg, .png.',
          '«Cập nhật»: TH1 bỏ trống [MSG-ERR-VAL-001]; TH2, TH3 lỗi tệp báo ngay khi chọn tệp. Hợp lệ: lưu, chuyển trạng thái về Chờ tiếp nhận, báo «Cập nhật yêu cầu hỗ trợ thành công!», quay lại danh sách.',
          'TH4 trùng tiêu đề với yêu cầu khác đang Chờ tiếp nhận hoặc Đang xử lý trong ngày: báo dưới ô Tiêu đề như khi tạo mới.',
          '«Quay lại»: không lưu thay đổi, quay lại danh sách.'],
        ve: function (tt) {
          var y = layYC(tt);
          return khung({ nav: nav({ tieuDe: 'Cập nhật yêu cầu', lui: '' }),
            body: '<div class="gh">Lịch sử phản hồi từ cán bộ</div>' + lichSu(y) +
              muc('Thông tin cập nhật', 'fa-pen-to-square') +
              truong('Mức độ ưu tiên', y.muc, { bb: 1, ds: MUC_DO }) +
              truong('Tiêu đề', esc(y.tieu), { bb: 1, ph: PH_TIEU }) +
              truong('Nội dung', esc(y.nd), { bb: 1, cao: 1, ph: PH_ND }) +
              khoiTep(y.tep, 'File đính kèm', { ghi: GHI_TEP }),
            duoi: btn('Quay lại', 't') + btn('Cập nhật', 'f') });
        },
        bam: [['.bb .btn', 'Quay lại', function () { MB.xoaGt(); MB.di('II.20-01', 0); }, '«Quay lại»', 'II.20-01, không lưu thay đổi'],
          ['.bb .btn', 'Cập nhật', function () {
            if (!MB.kiem()) return;
            var y = layYC(MB.tt);
            if (trungTieu(MB.giaTri('Tiêu đề'), y.ma)) return baoLoi(MB.scr(), 'Tiêu đề', 'Yêu cầu hỗ trợ với tiêu đề này đang được tiếp nhận xử lý. Vui lòng không gửi yêu cầu trùng lặp.');
            suaYC(y.ma, { muc: MB.giaTri('Mức độ ưu tiên'), tieu: MB.giaTri('Tiêu đề'), nd: MB.giaTri('Nội dung'), tep: tepTren(MB.scr()), tt: 'Chờ tiếp nhận' });
            MB.xoaGt(); MB.di('II.20-01', 0); MB.bao('Cập nhật yêu cầu hỗ trợ thành công!');
          }, '«Cập nhật»', 'lưu, quay lại danh sách II.20-01'],
          ['.bub .tep', '?', function (el) { MB.xemTep(el.textContent.trim(), { ky: false }); }, 'Tệp của cán bộ', 'xem tệp']],
        sau: function (scr) { gioiHan(scr, 'Tiêu đề', 200); gioiHan(scr, 'Nội dung', 2000); gioiHanTep(scr); } },

      { ma: 'II.20-06', ten: 'Đánh giá câu trả lời', uc: 'UC397', cha: 'II.20-01',
        ghi: ['Theo SRS UC267.MH01 chức năng Đánh giá: bảng Đánh giá câu trả lời trượt lên trên danh sách khi bấm «Đánh giá» ở thẻ yêu cầu Hoàn thành chưa đánh giá.',
          'Mức độ hài lòng bắt buộc, chọn sẵn Hài lòng. Chọn Không hài lòng: ô «Ý kiến đóng góp / Lý do không hài lòng» bắt buộc. Chọn Ý kiến khác: ô «Nội dung ý kiến khác» bắt buộc. Tối đa 500 ký tự.',
          'Bỏ trống lý do: «Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng.» hoặc «Vui lòng nhập nội dung ý kiến đóng góp khác.» dưới ô.',
          'Gửi thành công: «Gửi đánh giá thành công. Trân trọng cảm ơn ý kiến của bạn!»; thẻ yêu cầu hiện nhãn kết quả đánh giá thay cho nút.'],
        ve: function (tt) {
          var y = layYC(tt, tt.ycDG || 'HT-20261210-000017');
          return phuLen(veDS(tt), sheet({ tieuDe: 'Đánh giá câu trả lời', top: 250,
            noiDung: cuon('<div class="hs-p" style="margin-top:4px">' + y.ma + '</div><div class="hs-l" style="font-weight:600">' + esc(y.tieu) + '</div>' + khoiDG(0)),
            duoi: btn('Hủy bỏ', 't') + btn('Gửi đánh giá', 'f') }));
        },
        bam: [['.sheet .btn', 'Hủy bỏ', 'lui', '«Hủy bỏ»'], ['.sh-l', '?', 'lui', '«Hủy bỏ» ở đầu bảng'], ['.sh-h .fa-xmark', '?', 'lui', 'Nút đóng ở đầu bảng'],
          ['.sheet .btn', 'Gửi đánh giá', function () { guiDG(MB.$('.sheet'), layYC(MB.tt, MB.tt.ycDG || 'HT-20261210-000017').ma, true); }, '«Gửi đánh giá»', 'ghi nhận, quay lại danh sách']],
        sau: function (scr) { ganDG(scr.querySelector('.sheet')); } },

      { ma: 'II.20-07', ten: 'Hỗ trợ khách hàng', uc: 'UC394', cha: 'II.02-01',
        ghi: ['Căn cứ: SRS Hỗ trợ khách hàng, Khung giao diện tổng thể (UC_HTKH.MH01) và Thông tin liên hệ. Mở từ tab Cá nhân và từ «Nhóm hỗ trợ của chúng tôi» của màn Giới thiệu hệ thống (II.03-06) khi đã đăng nhập.',
          'Hai thẻ chuyển nội dung của Website là hai dòng mở màn: «Văn bản quy phạm pháp luật» (II.23-01) và «Câu hỏi thường gặp» (II.22-01).',
          'Khối Thông tin liên hệ là dữ liệu tĩnh theo SRS: Liên hệ nhanh và ba Trung tâm đăng ký giao dịch, tài sản. Bấm số điện thoại để gọi (bổ sung cho mobile); số Fax và email chỉ hiển thị.',
          'Cần BA xác nhận: địa chỉ ba Trung tâm trong SRS còn ghi quận, phường cũ.'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Hỗ trợ khách hàng', lui: '' }),
            body: nhom('', [dong({ ic: 'fa-scale-balanced', mau: '#1E3A8A', chu: 'Văn bản quy phạm pháp luật' }), dong({ ic: 'fa-circle-question', mau: '#2563EB', chu: 'Câu hỏi thường gặp' })]) + lienHe() });
        },
        bam: [['.row', 'Văn bản quy phạm pháp luật', 'II.23-01'], ['.row', 'Câu hỏi thường gặp', 'II.22-01'], BAM_GOI] },

      { ma: 'II.20-08', ten: 'Hỗ trợ khách vãng lai', uc: 'UC394', cha: 'II.03-06',
        ghi: ['Căn cứ: SRS Hỗ trợ khách hàng, Chế độ Khách vãng lai (UC_HTKH.MH02). Không yêu cầu đăng nhập; mở từ «Nhóm hỗ trợ của chúng tôi» của màn Giới thiệu hệ thống khi chưa đăng nhập.',
          'Hai tab «Câu hỏi thường gặp» (mặc định) và «Văn bản QPPL». Ô tìm nhanh lọc ngay khi nhập, không phân biệt chữ hoa, chữ thường và dấu: tab Câu hỏi tìm theo Tiêu đề, Nội dung tóm tắt, Nội dung câu hỏi; tab Văn bản tìm theo Số văn bản, Trích yếu, Cơ quan ban hành. Hiện tối đa 6 kết quả đầu, không có cách xem thêm. Đổi tab giữ từ khóa.',
          'Không có kết quả: «Chưa tìm thấy câu hỏi thường gặp phù hợp.» hoặc «Chưa tìm thấy văn bản phù hợp.».',
          '«Tạo yêu cầu hỗ trợ» mở II.20-09. Khối Thông tin liên hệ hiện ở cả hai chế độ.'],
        ve: function (tt) {
          var tab = tt.tabKVL || 0, ds = tab ? (MB.kho || {}).vanBan || [] : (MB.kho || {}).cauHoi || [], LVK = ['Biện pháp bảo đảm', 'Bồi thường nhà nước'];
          return khung({ nav: nav({ tieuDe: 'Hỗ trợ khách hàng', lui: '' }),
            dau: seg(['Câu hỏi thường gặp', 'Văn bản QPPL'], tab) + tim('Nhập từ khóa tra cứu').replace('class="search"', 'class="search" data-rieng="1"'),
            body: '<div class="kvl" style="padding-top:10px">' + ds.map(function (d) {
              return tab
                ? '<div class="card" data-id="' + d.id + '" data-tim="' + esc(d.so + ' ' + d.ty + ' ' + d.cq) + '"><div class="hs-m">' + esc(d.so) + '</div><div class="hs-p">' + esc(d.cq) + ' - Hiệu lực: ' + d.hl + '</div>' +
                  '<div class="hs-l" style="margin-top:4px">' + esc(d.ty) + '</div><div class="hs-nut">' + btn('Xem văn bản', 't', 'fa-file-lines') + '</div></div>'
                : '<div class="card" data-id="' + d.id + '" data-tim="' + esc(d.tieu + ' ' + d.hoi) + '"><div class="hs-l" style="font-weight:600">' + esc(d.tieu) + '</div><div class="hs-p">' + LVK[d.lv] + '</div>' +
                  '<div class="hs-l" style="margin-top:4px">' + esc(rutGon(d.hoi, 200)) + '</div><div class="hs-nut">' + btn('Xem câu trả lời', 't', 'fa-comment-dots') + '</div></div>';
            }).join('') + '<div class="kvl-r hs-p" style="display:none;text-align:center;padding:18px 0">' + (tab ? 'Chưa tìm thấy văn bản phù hợp.' : 'Chưa tìm thấy câu hỏi thường gặp phù hợp.') + '</div></div>' + lienHe(),
            duoi: btn('Tạo yêu cầu hỗ trợ', 'f', 'fa-paper-plane') });
        },
        bam: [
          ['.hs-nut .btn', '?Xem câu trả lời', function (el) { MB.tt.faq = +el.closest('.card').dataset.id; MB.di('II.22-02'); }, '«Xem câu trả lời»', 'II.22-02 Chi tiết câu hỏi thường gặp'],
          ['.hs-nut .btn', '?Xem văn bản', function (el) { MB.tt.vbChon = el.closest('.card').dataset.id; MB.di('II.23-02'); }, '«Xem văn bản»', 'II.23-02 Chi tiết văn bản'],
          ['.bb .btn', 'Tạo yêu cầu hỗ trợ', function () { MB.xoaGt('II.20-09'); MB.di('II.20-09'); }, '«Tạo yêu cầu hỗ trợ»', 'II.20-09 Tạo yêu cầu hỗ trợ (khách vãng lai)'], BAM_GOI
        ],
        sau: function (scr) {
          var o = scr.querySelector('.search input');
          function loc() {
            var q = MB.boDau(o.value.trim()), n = 0; MB.tt.tuKVL = o.value;
            scr.querySelectorAll('.kvl .card').forEach(function (c) { var hien = MB.boDau(c.dataset.tim).indexOf(q) >= 0 && n < 6; if (hien) n++; c.style.display = hien ? '' : 'none'; });
            scr.querySelector('.kvl-r').style.display = n ? 'none' : '';
          }
          if (MB.tt.tuKVL) { o.value = MB.tt.tuKVL; scr.querySelector('.tim-x').style.display = ''; }
          o.addEventListener('input', loc); loc();
          scr.querySelector('.seg').addEventListener('mb-doi', function (e) { MB.tt.tabKVL = e.detail; MB.ve(); });
        } },

      { ma: 'II.20-09', ten: 'Tạo yêu cầu hỗ trợ (khách vãng lai)', uc: 'UC394', cha: 'II.20-08',
        ghi: ['Căn cứ: SRS Hỗ trợ khách hàng, Popup Tạo yêu cầu hỗ trợ (UC_HTKH.MH03). Người yêu cầu, Email, Tiêu đề (tối đa 200 ký tự), Nội dung (tối đa 2000 ký tự) bắt buộc, mặc định trống. Mức độ ưu tiên mặc định Thấp. Cơ quan tiếp nhận chọn sẵn Cục.',
          'File đính kèm: tối đa 3 tệp («Chỉ được đính kèm tối đa 3 tệp tin.»), định dạng .pdf, .jpg, .jpeg, .png, mỗi tệp không quá 20MB («Tệp đính kèm phải là PDF/JPG/JPEG/PNG và không vượt quá 20MB/tệp.»); kiểm tra ngay khi chọn tệp.',
          'TH1 bỏ trống: [MSG-ERR-VAL-001] dưới từng ô. TH2 sai định dạng email: [MSG-ERR-VAL-002]. Hợp lệ: sinh mã HT-[YYYY]-[4 số ngẫu nhiên], báo «Gửi yêu cầu hỗ trợ thành công! Mã yêu cầu: [Mã yêu cầu]», đóng form và xóa nội dung đã nhập.',
          '«Hủy»: đóng form và xóa nội dung đã nhập.',
          'Cần BA xác nhận: dạng mã HT-[YYYY]-[4 số] khác dạng HT-[YYYYMMDD]-[6 số] của yêu cầu do người dùng đã đăng nhập tạo; hai câu thông báo lỗi tệp cũng khác [MSG-ERR-FILE-003], [MSG-ERR-FILE-005].'],
        ve: function () {
          return khung({ nav: nav({ tieuDe: 'Tạo yêu cầu hỗ trợ', lui: '' }),
            body: muc('Người yêu cầu', 'fa-user') + truong('Người yêu cầu', '', { bb: 1, ph: 'Nhập họ và tên...' }) + truong('Email', '', { bb: 1, ph: 'email@domain.com' }) +
              muc('Nội dung cần hỗ trợ', 'fa-pen-to-square') +
              truong('Mức độ ưu tiên', 'Thấp', { bb: 1, ds: MUC_DO }) +
              truong('Cơ quan tiếp nhận', CO_QUAN[0], { bb: 1, ds: CO_QUAN }) +
              truong('Tiêu đề', '', { bb: 1, ph: 'Nhập tiêu đề tóm tắt ngắn gọn...' }) +
              truong('Nội dung', '', { bb: 1, cao: 1, ph: 'Nhập chi tiết nội dung sự việc hoặc câu hỏi cần giải đáp...' }) +
              khoiTep([], 'File đính kèm', { ghi: GHI_TEP }),
            duoi: btn('Hủy', 't') + btn('Gửi yêu cầu', 'f') });
        },
        bam: [['.bb .btn', 'Hủy', function () { MB.xoaGt(); MB.lui(); }, '«Hủy»', 'đóng form, xóa nội dung đã nhập'],
          ['.bb .btn', 'Gửi yêu cầu', function () {
            if (!MB.kiem()) return;
            if (!MB.laEmail(MB.giaTri('Email'))) return baoLoi(MB.scr(), 'Email', 'Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)');
            var ma = 'HT-2026-' + Math.floor(1000 + Math.random() * 9000);
            MB.xoaGt(); MB.lui(); MB.bao('Gửi yêu cầu hỗ trợ thành công! Mã yêu cầu: ' + ma);
          }, '«Gửi yêu cầu»', 'kiểm tra, gửi rồi về II.20-08']],
        sau: function (scr) { gioiHan(scr, 'Người yêu cầu', 200); gioiHan(scr, 'Email', 200); gioiHan(scr, 'Tiêu đề', 200); gioiHan(scr, 'Nội dung', 2000); gioiHanTep(scr, 'Chỉ được đính kèm tối đa 3 tệp tin.'); } }
    ]
  });
})();
