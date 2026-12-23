/* Phần II.22 Câu hỏi thường gặp, hỏi đáp - Ứng dụng Khách hàng.
   Căn cứ: SRS Hỗ trợ khách hàng (Ho_tro_khach_hang.md: UC280, UC513 Câu hỏi thường gặp MH01, MH02), SRS Lịch sử hỏi đáp Chatbot (FR_Lich_Su_Hoi_Dap_Chatbot.md);
   trang Website HomePage_KH.html (Trợ lý AI), chi_tiet_faq.html. Nội dung trả lời mẫu chỉ dẫn Điều đã đối chiếu với văn bản trong kho tài liệu dự án. */
(function () {
  var TONG_DAI = '024.62739690';
  var LV = ['Biện pháp bảo đảm', 'Bồi thường nhà nước'];
  var ND99 = 'Nghị định số 99/2022/NĐ-CP về đăng ký biện pháp bảo đảm', L10 = 'Luật Trách nhiệm bồi thường của Nhà nước số 10/2017/QH14';
  /* Câu hỏi thường gặp mẫu. Lĩnh vực Biện pháp bảo đảm chia theo Nhóm chủ đề của chức năng quản trị câu hỏi thường gặp */
  var FAQ = [
    { id: 1, lv: 0, nhom: 'Nghiệp vụ Đăng ký biện pháp bảo đảm', tieu: 'Thời hạn có hiệu lực của đăng ký biện pháp bảo đảm bằng động sản là bao lâu?',
      hoi: 'Thời hạn có hiệu lực của đăng ký biện pháp bảo đảm bằng động sản được tính từ thời điểm nào và kết thúc khi nào?',
      tl: 'Theo điểm b khoản 1 Điều 6 ' + ND99 + ', thời hạn có hiệu lực của đăng ký được tính từ thời điểm có hiệu lực của đăng ký đến thời điểm xóa đăng ký.',
      tep: [['ND_99_2022_ND-CP.pdf', '1,2 MB']], media: [['Huong_dan_tra_cuu_hieu_luc_dang_ky.mp4', '24,6 MB', '03:45']] },
    { id: 2, lv: 0, nhom: 'Nghiệp vụ Đăng ký biện pháp bảo đảm', tieu: 'Thời gian giải quyết hồ sơ đăng ký là bao lâu?',
      hoi: 'Sau khi nộp hồ sơ đăng ký biện pháp bảo đảm hợp lệ, cơ quan đăng ký giải quyết hồ sơ trong thời hạn bao lâu?',
      tl: 'Theo khoản 1 Điều 16 ' + ND99 + ', cơ quan đăng ký giải quyết hồ sơ đăng ký trong ngày làm việc nhận được hồ sơ hợp lệ. Trường hợp nhận hồ sơ sau 15 giờ cùng ngày thì có thể hoàn thành việc đăng ký trong ngày làm việc tiếp theo.',
      tep: [], media: [] },
    { id: 3, lv: 0, nhom: 'Nghiệp vụ Đăng ký biện pháp bảo đảm', tieu: 'Khi nào người yêu cầu đăng ký nộp hồ sơ xóa đăng ký?',
      hoi: 'Trường hợp nào người yêu cầu đăng ký được nộp hồ sơ xóa đăng ký biện pháp bảo đảm?',
      tl: 'Theo khoản 1 Điều 20 ' + ND99 + ', người yêu cầu đăng ký nộp hồ sơ xóa đăng ký khi thuộc một trong các trường hợp được quy định, trong đó có trường hợp theo thỏa thuận giữa bên bảo đảm và bên nhận bảo đảm và trường hợp toàn bộ nghĩa vụ được bảo đảm bị chấm dứt.',
      tep: [['ND_99_2022_ND-CP.pdf', '1,2 MB']], media: [] },
    { id: 4, lv: 0, nhom: 'Tài khoản và Phân quyền', tieu: 'Tài khoản chính của tổ chức có thể tạo tài khoản cho nhân viên không?',
      hoi: 'Tổ chức có nhiều nhân viên cùng thực hiện đăng ký thì quản lý tài khoản cho từng nhân viên như thế nào?',
      tl: 'Tài khoản chính của tổ chức tạo và quản lý tài khoản trực thuộc cho nhân viên tại mục Cá nhân, Tài khoản trực thuộc. Mỗi tài khoản trực thuộc chỉ được phân quyền trong phạm vi chức năng của tài khoản chính; tài khoản chính có thể khóa, mở khóa hoặc đóng tài khoản trực thuộc.',
      tep: [], media: [] },
    { id: 5, lv: 0, nhom: 'Tài khoản và Phân quyền', tieu: 'Thiết lập đăng nhập nhanh bằng Face ID hoặc vân tay ở đâu?',
      hoi: 'Sau khi đăng nhập bằng tên đăng nhập và mật khẩu, tôi muốn các lần sau đăng nhập bằng Face ID hoặc vân tay thì thiết lập ở đâu?',
      tl: 'Sau khi đăng nhập, Quý khách chọn mục Cá nhân, Đăng nhập nhanh và bật công tắc, rồi xác thực Face ID hoặc vân tay một lần. Ứng dụng không lưu mật khẩu trên thiết bị. Khi đổi mật khẩu hoặc đăng xuất khỏi mọi thiết bị, đăng nhập nhanh tự tắt.',
      tep: [], media: [['Huong_dan_dang_nhap_nhanh.mp4', '8,4 MB', '01:20']] },
    { id: 6, lv: 0, nhom: 'Thanh toán phí và Lệ phí', tieu: 'Đã thanh toán phí nhưng hồ sơ vẫn ở trạng thái Chờ thanh toán thì xử lý như thế nào?',
      hoi: 'Tôi đã thanh toán phí đăng ký, tài khoản ngân hàng đã bị trừ tiền nhưng hồ sơ trên ứng dụng vẫn ở trạng thái Chờ thanh toán.',
      tl: 'Quý khách kiểm tra lại kết quả giao dịch tại ngân hàng hoặc ví điện tử. Nếu tài khoản đã bị trừ tiền mà hồ sơ chưa được cập nhật, Quý khách gửi yêu cầu hỗ trợ kèm biên lai thanh toán để cơ quan kiểm tra và xử lý.',
      tep: [], media: [] },
    { id: 7, lv: 0, nhom: 'Sự cố kỹ thuật và lỗi hệ thống', tieu: 'Không tải được tệp đính kèm lên hồ sơ thì xử lý như thế nào?',
      hoi: 'Khi đính kèm tài liệu vào hồ sơ đăng ký, ứng dụng báo lỗi và không tải được tệp lên.',
      tl: 'Quý khách kiểm tra định dạng và dung lượng tệp theo hướng dẫn ghi dưới khối tài liệu đính kèm của từng màn hình. Nếu tệp đúng quy định mà vẫn không tải được, Quý khách gửi yêu cầu hỗ trợ kèm ảnh chụp thông báo lỗi.',
      tep: [], media: [] },
    { id: 8, lv: 1, tieu: 'Ai có quyền yêu cầu Nhà nước bồi thường?',
      hoi: 'Khi có thiệt hại do người thi hành công vụ gây ra, những người nào có quyền yêu cầu Nhà nước bồi thường?',
      tl: 'Theo Điều 5 ' + L10 + ', những người có quyền yêu cầu Nhà nước bồi thường gồm: người bị thiệt hại; người thừa kế của người bị thiệt hại trong trường hợp người bị thiệt hại chết, tổ chức kế thừa quyền, nghĩa vụ của tổ chức bị thiệt hại đã chấm dứt tồn tại; người đại diện theo pháp luật của người bị thiệt hại thuộc trường hợp phải có người đại diện theo pháp luật theo quy định của Bộ luật Dân sự; cá nhân, pháp nhân được những người nêu trên ủy quyền thực hiện quyền yêu cầu bồi thường.',
      tep: [['Luat_10_2017_QH14.pdf', '980 KB']], media: [] },
    { id: 9, lv: 1, tieu: 'Thời hiệu yêu cầu bồi thường là bao lâu?',
      hoi: 'Người có quyền yêu cầu bồi thường phải gửi yêu cầu trong thời hạn bao lâu kể từ khi nhận được văn bản làm căn cứ yêu cầu bồi thường?',
      tl: 'Theo khoản 1 Điều 6 ' + L10 + ', thời hiệu yêu cầu bồi thường là 03 năm kể từ ngày người có quyền yêu cầu bồi thường nhận được văn bản làm căn cứ yêu cầu bồi thường, trừ trường hợp quy định tại khoản 2 Điều 52 của Luật và trường hợp yêu cầu phục hồi danh dự.',
      tep: [], media: [] },
    { id: 10, lv: 1, tieu: 'Thời hiệu yêu cầu bồi thường trong quá trình giải quyết vụ án hành chính được xác định thế nào?',
      hoi: 'Trường hợp yêu cầu bồi thường trong quá trình giải quyết vụ án hành chính thì thời hiệu yêu cầu bồi thường được xác định như thế nào?',
      tl: 'Theo khoản 2 Điều 6 ' + L10 + ', thời hiệu yêu cầu bồi thường trong quá trình giải quyết vụ án hành chính được xác định theo thời hiệu khởi kiện vụ án hành chính.',
      tep: [], media: [] }
  ];
  /* Câu trả lời mẫu của Trợ lý hỏi đáp */
  var TL = {
    traCuu: { lv: LV[0], tl: 'Để tra cứu thông tin hồ sơ đăng ký, Quý khách chọn mục Tra cứu trên ứng dụng và nhập thông tin cần tra cứu theo hướng dẫn trên màn hình. Kết quả tra cứu gồm trạng thái xử lý và kết quả đăng ký của hồ sơ.', cc: ND99 },
    xoa: { lv: LV[0], tl: 'Theo khoản 1 Điều 20 Nghị định số 99/2022/NĐ-CP, người yêu cầu đăng ký nộp hồ sơ xóa đăng ký khi thuộc một trong các trường hợp được quy định, trong đó có trường hợp theo thỏa thuận giữa bên bảo đảm và bên nhận bảo đảm và trường hợp toàn bộ nghĩa vụ được bảo đảm bị chấm dứt. Trên ứng dụng, Quý khách chọn mục Đăng ký, chức năng Xóa đăng ký để lập hồ sơ.', cc: 'Khoản 1 Điều 20 ' + ND99 },
    thoiGian: { lv: LV[0], tl: 'Cơ quan đăng ký giải quyết hồ sơ đăng ký trong ngày làm việc nhận được hồ sơ hợp lệ. Trường hợp nhận hồ sơ sau 15 giờ cùng ngày thì có thể hoàn thành việc đăng ký trong ngày làm việc tiếp theo.', cc: 'Khoản 1 Điều 16 ' + ND99 },
    quyenBT: { lv: LV[1], tl: 'Những người có quyền yêu cầu Nhà nước bồi thường gồm: người bị thiệt hại; người thừa kế của người bị thiệt hại trong trường hợp người bị thiệt hại chết, tổ chức kế thừa quyền, nghĩa vụ của tổ chức bị thiệt hại đã chấm dứt tồn tại; người đại diện theo pháp luật của người bị thiệt hại trong trường hợp phải có người đại diện theo pháp luật; cá nhân, pháp nhân được những người nêu trên ủy quyền.', cc: 'Điều 5 ' + L10 },
    thoiHieu: { lv: LV[1], tl: 'Thời hiệu yêu cầu bồi thường là 03 năm kể từ ngày người có quyền yêu cầu bồi thường nhận được văn bản làm căn cứ yêu cầu bồi thường, trừ trường hợp quy định tại khoản 2 Điều 52 của Luật và trường hợp yêu cầu phục hồi danh dự.', cc: 'Khoản 1 Điều 6 ' + L10 },
    tuChoi: { lv: 'Không thuộc lĩnh vực hỗ trợ', tc: 1, tl: 'Trợ lý hỏi đáp chỉ hỗ trợ giải đáp các câu hỏi thuộc 02 lĩnh vực: Đăng ký biện pháp bảo đảm và Bồi thường nhà nước. Nội dung câu hỏi nằm ngoài phạm vi hỗ trợ. Quý khách vui lòng liên hệ tổng đài ' + TONG_DAI + ' hoặc gửi yêu cầu hỗ trợ để được hướng dẫn.', cc: 'Không có' }
  };
  var GOI_Y = ['Tôi muốn tra cứu mã hồ sơ đăng ký thế chấp xe ô tô thì làm thế nào?', 'Thủ tục xóa đăng ký biện pháp bảo đảm thực hiện như thế nào?', 'Ai có quyền yêu cầu Nhà nước bồi thường?'];
  /* Lịch sử hỏi đáp mẫu (người dùng đã đăng nhập: lưu trên máy chủ 30 ngày) */
  var LS = [
    { ma: 'QA-1008', tg: '22/12/2026 09:40', hoi: GOI_Y[1], k: 'xoa' },
    { ma: 'QA-1007', tg: '21/12/2026 16:10', hoi: GOI_Y[2], k: 'quyenBT' },
    { ma: 'QA-1006', tg: '20/12/2026 10:05', hoi: GOI_Y[0], k: 'traCuu' },
    { ma: 'QA-1005', tg: '18/12/2026 14:20', hoi: 'Cho hỏi thủ tục sang tên giấy chứng nhận quyền sử dụng đất cần những giấy tờ gì?', k: 'tuChoi' },
    { ma: 'QA-1004', tg: '05/12/2026 08:55', hoi: 'Thời hiệu yêu cầu bồi thường là bao lâu?', k: 'thoiHieu' }
  ];

  /* ---------- Tiện ích cục bộ ---------- */
  function gop(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in (b || {})) r[k] = b[k]; return r; }
  function boDau(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function rutGon(s, n) { return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '...' : s; }
  function kvx(n, g) { return kv(n, '<span style="overflow-wrap:anywhere">' + g + '</span>'); }
  function cuon(html) { return '<div style="height:100%;overflow-y:auto;padding-bottom:8px">' + html + '</div>'; }
  function soNgay(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function soTG(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)/.exec(s || ''); return m ? +(m[3] + m[2] + m[1] + m[4] + m[5]) : 0; }
  function timFl(goc, nhanTruong) {
    return [].filter.call(goc.querySelectorAll('.fl'), function (f) { var n = f.querySelector('.fl-n'); return n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhanTruong; })[0];
  }
  function baoLoi(goc, nhanTruong, chu) {
    var fl = timFl(goc, nhanTruong); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
  }
  /* Chọn câu trả lời mẫu theo từ khóa của câu hỏi */
  function traLoi(q) {
    var s = boDau(q);
    var bt = /boi thuong|thiet hai|thi hanh cong vu|oan sai|to tung|thi hanh an|thoi hieu/.test(s);
    var bp = /dang ky|bien phap bao dam|the chap|cam co|xoa|giai chap|ho so|o to|xe|tai san|tra cuu|dong san/.test(s);
    if (/so do|dat dai|quyen su dung dat|sang ten|ly hon|thue/.test(s) && !bt) return 'tuChoi';
    if (bt) return /thoi hieu|bao lau|thoi han/.test(s) ? 'thoiHieu' : 'quyenBT';
    if (bp) return /xoa|giai chap/.test(s) ? 'xoa' : /tra cuu|ma ho so/.test(s) ? 'traCuu' : 'thoiGian';
    return 'tuChoi';
  }
  /* Khách chưa đăng nhập chỉ có lịch sử trên thiết bị */
  function dsLS(tt) { return (tt.lsMoi || []).concat(tt.khach == 1 ? [] : LS).map(function (x) { var t = TL[x.k]; return gop(x, { lv: t.lv, tl: t.tl, cc: t.cc, tt: t.tc ? 'Từ chối tư vấn' : 'Đã trả lời' }); }); }
  function boLocLS(tt) { return gop({ tuNgay: '22/11/2026', denNgay: '22/12/2026', tt: 'Tất cả', sx: 'Mới nhất' }, tt.locLS); }
  function locLS(tt) {
    var l = boLocLS(tt), tab = tt.tabLS || 0, tu = soNgay(l.tuNgay), den = soNgay(l.denNgay);
    var ds = dsLS(tt).filter(function (x) {
      var n = soNgay(x.tg);
      return (tab === 2 || x.lv === LV[tab]) && (l.tt === 'Tất cả' || x.tt === l.tt) && (!tu || n >= tu) && (!den || n <= den);
    });
    ds.sort(function (a, b) { return l.sx === 'Cũ nhất' ? soTG(a.tg) - soTG(b.tg) : soTG(b.tg) - soTG(a.tg); });
    return ds;
  }
  function bongTL(t) {
    return '<div class="bub ho"><div style="font-size:12px;line-height:16px;font-weight:600;opacity:.8">Lĩnh vực: ' + t.lv + '</div>' +
      '<div style="margin-top:4px">' + esc(t.tl) + '</div>' + (t.tc ? '' : '<div class="bub-m">Căn cứ pháp lý: ' + esc(t.cc) + '</div>') + '</div>';
  }
  /* ---------- Sao chép, chấm điểm, đánh giá câu trả lời (bổ sung theo UC v4, giao dịch của UC402, UC519) ---------- */
  var DG = ['Hài lòng', 'Không hài lòng', 'Ý kiến khác'], MAU_DG = { 'Hài lòng': 'ok', 'Không hài lòng': 'err', 'Ý kiến khác': 'neu' };
  /* Dải thao tác dưới mỗi câu trả lời: i là vị trí của câu trả lời trong MB.tt.chat */
  function thanhTL(m, i) {
    var d = m.diem || 0, sao = [1, 2, 3, 4, 5].map(function (n) {
      return '<i class="fa-' + (n <= d ? 'solid' : 'regular') + ' fa-star tl-sao" data-d="' + n + '" role="button" aria-label="Chấm ' + n + ' trên 5 điểm" style="color:' + (n <= d ? '#D97706' : 'var(--l2)') + ';font-size:16px;padding:6px 2px;cursor:pointer"></i>';
    }).join('');
    return '<div class="tl-tt" data-i="' + i + '" style="align-self:flex-start;display:flex;flex-wrap:wrap;align-items:center;column-gap:12px;margin:-6px 0 0 4px;font-size:13px;line-height:18px;color:var(--l2)">' +
      '<span class="tl-cp" role="button" style="padding:6px 2px;cursor:pointer"><i class="fa-regular fa-copy"></i> Sao chép</span>' +
      '<span style="display:inline-flex;align-items:center" title="Chấm điểm câu trả lời">' + sao + '</span>' +
      (m.dg ? '<span class="tg tg-' + MAU_DG[m.dg.muc] + '">' + m.dg.muc + '</span>'
        : '<span class="tl-dg" role="button" style="padding:6px 2px;cursor:pointer;color:var(--tint)"><i class="fa-regular fa-comment-dots"></i> Đánh giá</span>') + '</div>';
  }
  function chuTL(t) { return 'Lĩnh vực: ' + t.lv + '\n' + t.tl + (t.tc ? '' : '\nCăn cứ pháp lý: ' + t.cc); }
  /* Vẽ lại mà giữ vị trí cuộn của hội thoại */
  function veGiu() { var b = MB.$('.body'); MB.tt.cuon22 = b ? b.scrollTop : null; MB.ve(); }
  function viTriTL(el) { return +el.closest('.tl-tt').dataset.i; }
  function saoChep(el) {
    var m = (MB.tt.chat || [])[viTriTL(el)]; if (!m) return;
    try { if (navigator.clipboard) navigator.clipboard.writeText(chuTL(TL[m.k])).catch(function () {}); } catch (e) { /* trình duyệt không cho ghi bộ nhớ tạm */ }
    MB.bao('Đã sao chép câu trả lời.');
  }
  function chamDiem(el) {
    var m = (MB.tt.chat || [])[viTriTL(el)]; if (!m) return;
    m.diem = +el.dataset.d; veGiu();
    MB.bao('Đã ghi nhận ' + m.diem + '/5 điểm cho câu trả lời.');
  }
  function moDanhGia(el) {
    var i = viTriTL(el);
    MB.bang({ tieuDe: 'Đánh giá câu trả lời', top: '220px',
      noiDung: cuon('<div class="fl-n" style="margin:12px 0 6px">Mức độ hài lòng<span class="sao-bb">*</span></div>' +
        '<div class="grp dg-grp">' + DG.map(function (t) { return chon(t, '', false); }).join('') + '</div>' +
        '<div class="dg-ly" style="display:none;margin-top:12px">' + truong('Ý kiến đóng góp / Lý do không hài lòng', '', { bb: 1, cao: 1, ph: 'Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng...' }) + '</div>'),
      duoi: btn('Gửi đánh giá', 'f'),
      bam: [['.btn', 'Gửi đánh giá', function () { guiDG(MB.$('.lop') || document, i); }]],
      sau: ganDG });
  }
  function ganDG(goc) {
    var ly = goc.querySelector('.dg-ly');
    goc.querySelectorAll('.dg-grp .row').forEach(function (r, i) {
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
  function guiDG(goc, i) {
    var chonI = -1; goc.querySelectorAll('.dg-grp .row').forEach(function (r, j) { if (r.querySelector('.rd.on')) chonI = j; });
    if (chonI < 0) {
      if (!goc.querySelector('.dg-grp + .er')) goc.querySelector('.dg-grp').insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> Vui lòng chọn mức độ hài lòng trước khi gửi.</div>');
      return;
    }
    var ly = '', nhanLy = chonI === 2 ? 'Nội dung ý kiến khác' : 'Ý kiến đóng góp / Lý do không hài lòng';
    if (chonI > 0) {
      var o = goc.querySelector('.dg-ly textarea'); ly = o ? o.value.trim() : '';
      if (!ly) { baoLoi(goc.querySelector('.dg-ly'), nhanLy, chonI === 2 ? 'Vui lòng nhập nội dung ý kiến đóng góp khác.' : 'Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng.'); return; }
      if (ly.length > 500) { baoLoi(goc.querySelector('.dg-ly'), nhanLy, 'Nội dung không được vượt quá 500 ký tự.'); return; }
    }
    var m = (MB.tt.chat || [])[i]; if (m) m.dg = { muc: DG[chonI], ly: ly };
    MB.dong(); veGiu();
    MB.bao('Gửi đánh giá thành công. Trân trọng cảm ơn ý kiến của bạn!');
  }
  function hoiTroLy(q) {
    q = String(q || '').trim(); if (!q) return;
    var k = traLoi(q), so = 1009 + (MB.tt.lsMoi || []).length;
    /* Câu trả lời ghi ngay vào hội thoại, hiện sau khoảng 1 giây (trong lúc chờ hiện dòng «Đang soạn câu trả lời») */
    MB.tt.chat = (MB.tt.chat || []).concat([{ minh: 1, chu: q, tg: gio() }, { k: k, tg: gio(), hien: Date.now() + 900 }]);
    var lvHoi = LV.indexOf(TL[k].lv); if (lvHoi >= 0) MB.tt.tabLS = lvHoi; /* Lịch sử mở sẵn tab lĩnh vực vừa hỏi */
    MB.tt.lsMoi = [{ ma: 'QA-' + so, tg: '22/12/2026 ' + gio(), hoi: q, k: k }].concat(MB.tt.lsMoi || []);
    MB.ve();
  }
  MB.kho = MB.kho || {}; MB.kho.cauHoi = FAQ; /* màn Hỗ trợ khách vãng lai II.20-08 đọc danh sách này */

  MB.phan({
    ma: 'II.22', ten: 'Câu hỏi thường gặp',
    uc: [['UC402', 'Đặt câu hỏi và trả lời về lĩnh vực đăng ký BPBĐ'], ['UC403', 'Tra cứu lịch sử hỏi đáp về lĩnh vực đăng ký BPBĐ'],
      ['UC519', 'Đặt câu hỏi và trả lời về lĩnh vực bồi thường nhà nước'], ['UC520', 'Tra cứu lịch sử hỏi đáp về lĩnh vực bồi thường nhà nước']],
    nguon: ['SRS Hỗ trợ khách hàng: Câu hỏi thường gặp (UC280, UC513 MH01, MH02)', 'SRS Lịch sử hỏi đáp Chatbot (FR_Lich_Su_Hoi_Dap_Chatbot.md)', 'SRS quản trị Quản lý câu hỏi thường gặp (Nhóm chủ đề)', 'Website khách hàng: HomePage_KH.html (Trợ lý AI), chi_tiet_faq.html'],
    ghi: ['Phần gồm tra cứu câu hỏi thường gặp, Trợ lý hỏi đáp (đặt câu hỏi và nhận trả lời tự động) và Lịch sử hỏi đáp, cho cả hai lĩnh vực Biện pháp bảo đảm và Bồi thường nhà nước. Trợ lý hỏi đáp đặt ở phần này vì các UC402, UC519 là «Đặt câu hỏi và trả lời», UC403, UC520 là «Tra cứu lịch sử hỏi đáp».',
      'Website gọi là «Trợ lý AI»; trên ứng dụng đặt tên «Trợ lý hỏi đáp» cho dễ hiểu. Cần BA xác nhận tên hiển thị.',
      'Nội dung trả lời mẫu chỉ dẫn các Điều đã đối chiếu: điểm b khoản 1 Điều 6, khoản 1 Điều 16, khoản 1 Điều 20 Nghị định 99/2022/NĐ-CP; Điều 5, Điều 6 Luật 10/2017/QH14 (các Điều này không bị Luật 15/2026/QH16 sửa). Câu hỏi về tài khoản, thanh toán, sự cố là nội dung hướng dẫn, không dẫn văn bản.',
      'Cần BA xác nhận: Lĩnh vực ghi cho câu hỏi bị từ chối tư vấn (bản dựng ghi «Không thuộc lĩnh vực hỗ trợ», chỉ hiện ở tab Tất cả của Lịch sử).'],
    man: [
      { ma: 'II.22-01', ten: 'Câu hỏi thường gặp', uc: 'UC402, UC519', cha: 'II.02-01',
        ghi: ['Theo SRS Hỗ trợ khách hàng MH01: hai tab lĩnh vực Biện pháp bảo đảm (mặc định) và Bồi thường nhà nước; ô tìm theo tiêu đề câu hỏi lọc ngay danh sách.',
          'Mỗi dòng: Tiêu đề câu hỏi và Nội dung tóm tắt (200 ký tự đầu của nội dung câu hỏi); ô tìm chỉ so khớp với Tiêu đề câu hỏi. Lĩnh vực Biện pháp bảo đảm chia theo Nhóm chủ đề do quản trị khai báo; lĩnh vực Bồi thường nhà nước không có nhóm chủ đề nên hiện một danh sách.',
          'Bấm dòng mở chi tiết II.22-02. Hai nút đầu trang mở Trợ lý hỏi đáp (II.22-03) và Lịch sử hỏi đáp (II.22-04).'],
        ve: function (tt) {
          var lv = tt.lvFAQ || 0, ds = FAQ.filter(function (f) { return f.lv === lv; }), body = '';
          if (lv === 0) {
            var nhomDS = []; ds.forEach(function (f) { if (nhomDS.indexOf(f.nhom) < 0) nhomDS.push(f.nhom); });
            body = nhomDS.map(function (n) { return nhom(n, ds.filter(function (f) { return f.nhom === n; }).map(function (f) { return dong({ chu: f.tieu, phu: esc(rutGon(f.hoi, 200)), cls: 'faq', trai: '' }); })); }).join('');
          } else body = nhom('Câu hỏi về bồi thường nhà nước', ds.map(function (f) { return dong({ chu: f.tieu, phu: esc(rutGon(f.hoi, 200)), cls: 'faq' }); }));
          return khung({ nav: nav({ tieuDe: 'Câu hỏi thường gặp', lui: '' }),
            dau: seg(LV, lv) + tim('Tìm theo tiêu đề câu hỏi'),
            body: '<div style="display:flex;gap:10px;margin:12px 0 2px">' + btn('Trợ lý hỏi đáp', 't', 'fa-comments') + btn('Lịch sử hỏi đáp', 't', 'fa-clock-rotate-left') + '</div>' + body });
        },
        bam: [
          ['.row.faq', null, function (el) { var t = el.querySelector('.r-n').textContent; MB.tt.faq = FAQ.filter(function (f) { return f.tieu === t; })[0].id; MB.di('II.22-02'); }, 'Một câu hỏi', 'II.22-02 Chi tiết câu hỏi'],
          ['.btn', 'Trợ lý hỏi đáp', 'II.22-03', '«Trợ lý hỏi đáp»'],
          ['.btn', 'Lịch sử hỏi đáp', 'II.22-04', '«Lịch sử hỏi đáp»']
        ],
        sau: function (scr) {
          scr.querySelectorAll('.row.faq').forEach(function (r) { r.dataset.tim = r.querySelector('.r-n').textContent; });
          scr.querySelector('.seg').addEventListener('mb-doi', function (e) { MB.tt.lvFAQ = e.detail; MB.ve(); });
        } },

      { ma: 'II.22-02', ten: 'Chi tiết câu hỏi thường gặp', uc: 'UC402, UC519', cha: 'II.22-01',
        ghi: ['Theo SRS Hỗ trợ khách hàng MH02: Tiêu đề câu hỏi, Lĩnh vực nghiệp vụ, Nội dung câu hỏi chi tiết, Nội dung câu trả lời.',
          'Tài liệu đính kèm: bấm dòng để xem tệp; tải về bằng nút chia sẻ của màn xem tệp. Khối ẩn khi không có tệp.',
          'File hướng dẫn media (MP4, MP3) chỉ có ở lĩnh vực Biện pháp bảo đảm, phát ngay trên ứng dụng, không có nút tải. Khối ẩn khi không có.',
          'Dòng cuối trang mở Trợ lý hỏi đáp để hỏi thêm (bổ sung cho mobile).'],
        ve: function (tt) {
          var f = FAQ.filter(function (x) { return x.id === (tt.faq || 1); })[0];
          return khung({ nav: nav({ tieuDe: 'Chi tiết câu hỏi', lui: '' }),
            body: '<div class="card" style="margin-top:12px"><div class="hs-l" style="font-weight:700;font-size:17px;line-height:23px">' + f.tieu + '</div>' +
              '<div style="margin-top:8px">' + tag('Lĩnh vực: ' + LV[f.lv]) + '</div></div>' +
              '<div class="gh">Nội dung câu hỏi chi tiết</div><div class="card" style="font-size:15px;line-height:21px">' + esc(f.hoi) + '</div>' +
              '<div class="gh">Nội dung câu trả lời</div><div class="card" style="font-size:15px;line-height:21px">' + esc(f.tl) + '</div>' +
              (f.tep.length ? '<div class="gh">Tài liệu đính kèm</div><div class="grp">' + f.tep.map(function (t) { return dongTep(t, false); }).join('') + '</div>' : '') +
              (f.lv === 0 && f.media.length ? '<div class="gh">File hướng dẫn media</div><div class="grp">' + f.media.map(function (m) {
                return dong({ ic: 'fa-circle-play', mau: '#B91C1C', chu: m[0], phu: (/\.mp3$/i.test(m[0]) ? 'Âm thanh' : 'Video') + ' · ' + m[2] + ' · ' + m[1], cls: 'media' });
              }).join('') + '</div>' : '') +
              nhom('', [dong({ ic: 'fa-comments', mau: '#2563EB', chu: 'Hỏi thêm Trợ lý hỏi đáp', cls: 'hoi-them' })]) });
        },
        bam: [
          ['.row.media', '?', function (el, i) { var f = FAQ.filter(function (x) { return x.id === (MB.tt.faq || 1); })[0]; MB.phatMedia(f.media[i]); }, 'Một tệp media', 'phát ngay trên ứng dụng'],
          ['.row.hoi-them', null, 'II.22-03', '«Hỏi thêm Trợ lý hỏi đáp»']
        ] },

      { ma: 'II.22-03', ten: 'Trợ lý hỏi đáp', uc: 'UC402, UC519', cha: 'II.22-01',
        ghi: ['Theo Website HomePage_KH.html (Trợ lý AI) và SRS Lịch sử hỏi đáp Chatbot: chỉ hỗ trợ 02 lĩnh vực Đăng ký biện pháp bảo đảm và Bồi thường nhà nước; câu hỏi ngoài phạm vi thì từ chối tư vấn và gợi ý liên hệ tổng đài hoặc gửi yêu cầu hỗ trợ.',
          'Lời chào kèm 3 câu hỏi gợi ý; bấm câu gợi ý hoặc nhập câu hỏi rồi bấm biểu tượng gửi. Mỗi câu trả lời ghi Lĩnh vực và Căn cứ pháp lý. Mỗi lượt hỏi được lưu vào Lịch sử hỏi đáp với mã QA-xxxx, trạng thái Đã trả lời hoặc Từ chối tư vấn.',
          'Biểu tượng đồng hồ ở góc phải mở Lịch sử hỏi đáp (II.22-04); quay lại Trợ lý thì hội thoại đang có được giữ nguyên.',
          'Thử: «Cho hỏi thủ tục sang tên sổ đỏ» để xem trường hợp từ chối tư vấn.',
          'Dải thao tác dưới mỗi câu trả lời (bổ sung theo các giao dịch «Cho phép sao chép thông tin câu trả lời», «Thực hiện chấm điểm câu trả lời», «Thực hiện đánh giá câu trả lời» của UC402, UC519 trong danh sách UC v4; Website và SRS chưa có): «Sao chép» chép Lĩnh vực, nội dung trả lời và Căn cứ pháp lý vào bộ nhớ tạm; năm ngôi sao để chấm điểm 1 đến 5, chấm lại được; «Đánh giá» mở bảng «Đánh giá câu trả lời».',
          'Bảng «Đánh giá câu trả lời» dùng cùng cách của popup Đánh giá câu trả lời trong SRS Quản lý yêu cầu hỗ trợ: Mức độ hài lòng (Hài lòng, Không hài lòng, Ý kiến khác) bắt buộc; chọn Không hài lòng hoặc Ý kiến khác thì bắt buộc nhập lý do, tối đa 500 ký tự. Gửi xong, dải thao tác hiện nhãn kết quả thay cho «Đánh giá».',
          'Cần khách hàng xác nhận: thang chấm điểm (bản dựng dùng 1 đến 5 sao), chấm điểm và đánh giá là hai thao tác riêng hay gộp một, các mức đánh giá, và dữ liệu này có hiện ở Lịch sử hỏi đáp hay không.'],
        ve: function (tt) {
          var chat = tt.chat || [];
          return khung({ nav: nav({ tieuDe: 'Trợ lý hỏi đáp', lui: '', phai: ni('fa-clock-rotate-left') }),
            body: '<div class="chat">' +
              '<div class="bub ho">Trợ lý hỏi đáp hỗ trợ giải đáp các câu hỏi thuộc 02 lĩnh vực: Đăng ký biện pháp bảo đảm và Bồi thường nhà nước. Quý khách vui lòng nhập câu hỏi hoặc chọn một câu hỏi gợi ý dưới đây.</div>' +
              '<div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px">' + GOI_Y.map(function (g) {
                return '<span class="lk gy" style="display:block;max-width:86%;padding:8px 12px;border:1px solid var(--fb);border-radius:16px;font-size:15px;line-height:20px">' + g + '</span>';
              }).join('') + '</div>' +
              chat.map(function (m, i) {
                if (m.minh) return '<div class="bub minh">' + esc(m.chu) + '<div class="bub-m">' + m.tg + '</div></div>';
                return m.hien > Date.now() ? '<div class="bub ho" style="color:var(--l2)"><i class="fa-solid fa-ellipsis fa-fade"></i> Đang soạn câu trả lời</div>' : bongTL(TL[m.k]) + thanhTL(m, i);
              }).join('') +
              '</div>',
            duoi: '<div class="cmp">Nhập câu hỏi hỗ trợ tư vấn...<i class="fa-solid fa-paper-plane" style="color:var(--tint);font-size:18px;cursor:pointer"></i></div>' });
        },
        bam: [
          ['.lk.gy', null, function (el) { hoiTroLy(el.textContent); }, 'Một câu hỏi gợi ý', 'gửi câu hỏi cho Trợ lý'],
          ['.cmp .fa-paper-plane', null, function () { var o = MB.$('.cmp input'); if (o) hoiTroLy(o.value); }, 'Biểu tượng gửi', 'gửi câu hỏi cho Trợ lý'],
          ['.nv-r .ni', null, 'II.22-04', 'Biểu tượng Lịch sử'],
          ['.tl-cp', '?', saoChep, '«Sao chép» dưới câu trả lời', 'sao chép nội dung câu trả lời'],
          ['.tl-sao', '?', chamDiem, 'Một ngôi sao dưới câu trả lời', 'chấm điểm câu trả lời từ 1 đến 5'],
          ['.tl-dg', '?', moDanhGia, '«Đánh giá» dưới câu trả lời', 'bảng Đánh giá câu trả lời']
        ],
        sau: function (scr) {
          var c = scr.querySelector('.cmp'), ic = c.querySelector('.fa-paper-plane'), o = c.querySelector('input');
          if (ic) c.appendChild(ic);
          if (o) o.addEventListener('keydown', function (e) { if (e.key === 'Enter') hoiTroLy(o.value); });
          var b = scr.querySelector('.body');
          if (b && MB.tt.cuon22 != null) { b.scrollTop = MB.tt.cuon22; MB.tt.cuon22 = null; }
          else if (b && (MB.tt.chat || []).length) b.scrollTop = b.scrollHeight;
          var cho = (MB.tt.chat || []).filter(function (m) { return m.hien > Date.now(); })[0];
          if (cho) MB.sau(function () { if (MB.DM.cur === 'II.22-03') MB.ve(); }, cho.hien - Date.now() + 30);
        } },

      { ma: 'II.22-04', ten: 'Lịch sử hỏi đáp', uc: 'UC403, UC520', cha: 'II.22-03',
        ghi: ['Theo SRS Lịch sử hỏi đáp Chatbot: tab Biện pháp bảo đảm (mặc định), Bồi thường nhà nước, Tất cả; vừa hỏi Trợ lý thì mở sẵn tab của lĩnh vực vừa hỏi. Ô tìm theo câu hỏi, nội dung trả lời, căn cứ.',
          'Người dùng chưa đăng nhập: lịch sử lưu tạm trên thiết bị; khi đăng nhập thì hệ thống chuyển lịch sử này vào tài khoản.',
          'Cần BA xác nhận: SRS có lựa chọn sắp xếp «Mức độ liên quan» nhưng chưa nêu cách tính khi không có từ khóa; bản dựng xếp như «Mới nhất».',
          'Nút bộ lọc: Từ ngày, Đến ngày (mặc định 30 ngày gần nhất với người dùng đã đăng nhập), Trạng thái (Đã trả lời, Từ chối tư vấn), Sắp xếp (Mới nhất, Cũ nhất, Mức độ liên quan); «Xóa bộ lọc» đưa về mặc định. Từ ngày lớn hơn Đến ngày: [MSG-ERR-VAL-007].',
          'Nút ba chấm: Kết xuất Excel gồm STT, Mã câu hỏi, Lĩnh vực, Trạng thái, Thời gian hỏi, Người hỏi, Nội dung câu hỏi, Nội dung phản hồi, Căn cứ pháp lý.',
          'Người dùng đã đăng nhập: lịch sử lưu trên máy chủ, mặc định 30 ngày. Bấm thẻ mở chi tiết II.22-05. Không có kết quả: [MSG-INF-SYS-001].'],
        ve: function (tt) {
          var tab = tt.tabLS || 0, ds = locLS(tt), l = boLocLS(tt);
          return khung({ nav: nav({ tieuDe: 'Lịch sử hỏi đáp', lui: '', phai: nutLoc() + nutThem() }),
            dau: seg(LV.concat(['Tất cả']), tab) + tim('Tìm theo câu hỏi, từ khóa, căn cứ'),
            body: '<div class="gf" style="padding:10px 2px 8px">Từ ' + l.tuNgay + ' đến ' + l.denNgay + ' · ' + ds.length + ' câu hỏi · ' + l.sx + '</div>' +
              (ds.length ? ds.map(function (x) { return theViec({ ma: x.ma, tieu: esc(x.hoi), phu: x.lv + ' · ' + x.tg, tt: x.tt }); }).join('') :
                trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-clock-rotate-left')) });
        },
        bam: [
          ['.card.vien', '?', function (el) { MB.tt.lsChon = el.querySelector('.hs-m').textContent; MB.di('II.22-05'); }, 'Một thẻ câu hỏi', 'II.22-05 Chi tiết lịch sử hỏi đáp'],
          ['.nv-r .ni', null, function (el, i) {
            if (i === 1) { MB.hanhDong('Lịch sử hỏi đáp', [['Kết xuất Excel', 'fa-file-excel', function () {
              if (!locLS(MB.tt).length) { MB.hoi('Thông báo', 'Không có dữ liệu để kết xuất Excel.', [['Đóng', 'dam']]); return; }
              MB.bao('Kết xuất thành công. Đang tải xuống tệp Lich_su_hoi_dap_20261222.xlsx.'); }]]); return; }
            var l = boLocLS(MB.tt);
            MB.bang({ tieuDe: 'Bộ lọc', top: '230px',
              noiDung: cuon(truong('Từ ngày', l.tuNgay, { ngay: 1 }) + truong('Đến ngày', l.denNgay, { ngay: 1 }) +
                truong('Trạng thái', l.tt, { ds: ['Tất cả', 'Đã trả lời', 'Từ chối tư vấn'] }) + truong('Sắp xếp', l.sx, { ds: ['Mới nhất', 'Cũ nhất', 'Mức độ liên quan'] })),
              duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
              bam: [['.btn', 'Xóa bộ lọc', function () { MB.tt.locLS = {}; MB.dong(); MB.ve(); }],
                ['.btn', 'Tìm kiếm', function () {
                  var lop = MB.$('.lop'), tu = MB.giaTri('Từ ngày'), den = MB.giaTri('Đến ngày');
                  if (tu && den && soNgay(tu) > soNgay(den)) return baoLoi(lop, 'Đến ngày', 'Từ ngày không được lớn hơn Đến ngày');
                  MB.tt.locLS = { tuNgay: tu, denNgay: den, tt: MB.giaTri('Trạng thái'), sx: MB.giaTri('Sắp xếp') };
                  MB.dong(); MB.ve();
                }]] });
          }, 'Nút bộ lọc, nút ba chấm', 'bảng Bộ lọc; Kết xuất Excel']
        ],
        sau: function (scr) {
          var ds = locLS(MB.tt); scr.querySelectorAll('.card.vien').forEach(function (c, i) { c.dataset.tim = ds[i].hoi + ' ' + ds[i].tl + ' ' + (ds[i].cc || ''); });
          scr.querySelector('.seg').addEventListener('mb-doi', function (e) { MB.tt.tabLS = e.detail; MB.ve(); });
        } },

      { ma: 'II.22-05', ten: 'Chi tiết lịch sử hỏi đáp', uc: 'UC403, UC520', cha: 'II.22-04',
        ghi: ['Một lượt hỏi đáp: Mã câu hỏi, Lĩnh vực, Trạng thái, Thời gian hỏi, Nội dung câu hỏi, Nội dung trả lời, Căn cứ pháp lý.',
          'Nút «Quay lại Trợ lý hỏi đáp» mở Trợ lý với hội thoại đang có (SRS: nút «Quay lại Chat»).'],
        ve: function (tt) {
          var x = dsLS(tt).filter(function (y) { return y.ma === (tt.lsChon || 'QA-1008'); })[0] || dsLS({})[0];
          return khung({ nav: nav({ tieuDe: 'Chi tiết hỏi đáp', lui: '' }),
            body: nhom('Thông tin', [kvx('Mã câu hỏi', x.ma), kvx('Lĩnh vực', x.lv), kvx('Trạng thái', tag(x.tt)), kvx('Thời gian hỏi', x.tg)]) +
              '<div class="gh">Nội dung câu hỏi</div><div class="card" style="font-size:15px;line-height:21px">' + esc(x.hoi) + '</div>' +
              '<div class="gh">Nội dung trả lời</div><div class="card" style="font-size:15px;line-height:21px">' + esc(x.tl) + '</div>' +
              nhom('', [kvx('Căn cứ pháp lý', esc(x.cc))]),
            duoi: btn('Quay lại Trợ lý hỏi đáp', 'f', 'fa-comments') });
        },
        bam: [['.bb .btn', 'Quay lại Trợ lý hỏi đáp', 'II.22-03', '«Quay lại Trợ lý hỏi đáp»']] }
    ]
  });
})();
