/* Phần II.08 Yêu cầu cung cấp bản sao - Ứng dụng Khách hàng.
   Căn cứ: SRS Yêu cầu cung cấp bản sao văn bản chứng nhận (SRS_YC_cung_cap_ban_sao_van_ban_chung_nhan.md: MH01 Lập yêu cầu, MH02 Thông báo gửi yêu cầu thành công)
   và SRS Yêu cầu cung cấp bản sao kèm thông báo (SRS_YC_cung_cap_ban_sao_kem_thong_bao.md: MH01 Nhập số đăng ký, MH02 Xem trước thông tin hồ sơ);
   trang Website lap_yeu_cau_sao_luc_main.html, lap_yeu_cau_sao_luc_thanh_toan.html, lap_yeu_cau_cung_cap_ban_sao_kem_thong_bao_main.html, ..._thanh_toan.html, copy_pdf_signed.html.
   Thanh toán dùng phần TT (màn TT-01); theo dõi hồ sơ dùng phần II.10. */
(function () {
  var CQ = ['Trung tâm Đăng ký giao dịch, tài sản tại Hà Nội', 'Trung tâm Đăng ký giao dịch, tài sản tại Đà Nẵng', 'Trung tâm Đăng ký giao dịch, tài sản tại Thành phố Hồ Chí Minh'];
  var LOAI_BS = ['Bản sao giấy', 'Bản sao điện tử'];
  var DON_GIA = 30000;
  var NGUOI = { ten: 'Nguyễn Thị Lan', dc: 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam' };
  var MA_VBCN = 'BS-20261222-000149', MA_KTB = 'BS-20261222-000152', NGAY_MOI = '22/12/2026 09:52';
  function xe(ten, nh, sk, sm, bs) { return [['Loại tài sản', 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)'], ['Tên phương tiện', ten], ['Nhãn hiệu, màu sơn', nh], ['Số khung', sk], ['Số máy', sm || '---'], ['Biển số', bs || '---']]; }
  /* Hồ sơ gốc mẫu đã hoàn thành (cùng bộ dữ liệu với phần Thông báo xử lý tài sản) */
  var HS = {
    '1505156435': { cq: 0, tieu: 'ĐĂNG KÝ LẦN ĐẦU', loaiGD: 'Thế chấp', soHD: 'HĐTC-2026-0815/FPT-HN', ngayHD: '10/12/2026', tg: '11/12/2026 08:15:22', hl: '11/12/2026 16:40:10',
      bbd: [['Nguyễn Thị Lan', 'Số định danh cá nhân 001192031234', 'Số 12 phố Tràng Thi, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam']],
      bnbd: [['Ngân hàng TMCP FPT - Chi nhánh Hà Nội', 'Số 10 phố Phạm Văn Bạch, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam']],
      ts: [xe('Ô tô', 'Toyota Vios, màu trắng', 'RLHJF1840LY123456', '2NRX428713', '30K-482.16')] },
    '1505156436': { cq: 0, tieu: 'ĐĂNG KÝ LẦN ĐẦU', loaiGD: 'Thế chấp', soHD: 'HĐTC-2026-0544/FPT-HN', ngayHD: '27/11/2026', tg: '28/11/2026 09:12:08', hl: '28/11/2026 15:30:44',
      bbd: [['Công ty TNHH Thương mại Minh Phát', 'Mã số thuế 0109284756', 'Số 88 đường Láng, Phường Đống Đa, Thành phố Hà Nội, Việt Nam']],
      bnbd: [['Ngân hàng TMCP FPT - Chi nhánh Hà Nội', 'Số 10 phố Phạm Văn Bạch, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam']],
      ts: [[['Loại tài sản', 'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)'], ['Mô tả', 'Dây chuyền đóng gói tự động công suất 1.200 sản phẩm/giờ, đặt tại nhà xưởng số 3, Khu công nghiệp Quang Minh, Thành phố Hà Nội']]] },
    '1505156447': { cq: 0, tieu: 'ĐĂNG KÝ LẦN ĐẦU', loaiGD: 'Thế chấp', soHD: 'HĐTC-BIDV-2026/0457', ngayHD: '12/05/2026', tg: '14/05/2026 08:15:20', hl: '14/05/2026 10:02:45',
      bbd: [['Công ty TNHH Vận tải Hoàng Hà', 'Mã số thuế 0108765432', 'Số 45 đường Nguyễn Văn Cừ, Phường Bồ Đề, Thành phố Hà Nội, Việt Nam']],
      bnbd: [['Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Hoàn Kiếm', 'Mã số thuế 0100150619-013', 'Số 35 Hàng Vôi, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam']],
      ts: [xe('Ô tô', 'Hyundai Mighty EX8, màu trắng', 'RLHJF1840MY208415', 'D4GA-LY12345', '29H-456.78'),
        xe('Ô tô', 'Toyota Vios 1.5G, màu bạc', 'RL4BT9F38N5012345', '2NR-H123456', '29A-789.12'),
        [['Loại tài sản', 'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản'], ['Tên quyền', 'Quyền đòi nợ phát sinh từ hợp đồng vận chuyển'], ['Căn cứ phát sinh quyền', 'Hợp đồng vận chuyển số 18/2026/HĐVC']]] },
    '1505156438': { cq: 0, tieu: 'ĐĂNG KÝ LẦN ĐẦU', loaiGD: 'Thế chấp', soHD: 'HĐTC-0218/2026/BIDV-HK', ngayHD: '28/02/2026', tg: '03/03/2026 14:20:11', hl: '03/03/2026 15:05:40',
      bbd: [['Công ty Cổ phần Thương mại Hải Long', 'Mã số thuế 0105987421', 'Số 18 phố Lò Đúc, Phường Hai Bà Trưng, Thành phố Hà Nội, Việt Nam']],
      bnbd: [['Ngân hàng TMCP Đầu tư và Phát triển Việt Nam - Chi nhánh Hoàn Kiếm', 'Mã số thuế 0100150619-013', 'Số 35 Hàng Vôi, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam']],
      ts: [xe('Ô tô', 'Isuzu QKR 230, màu trắng', 'RLJQKR77FN0004512', '', '29H-215.46'),
        xe('Ô tô', 'Hino XZU720, màu xanh', 'RLHXZU72GM0011873', '', '29H-318.07'),
        xe('Ô tô', 'Ford Ranger XLS, màu đen', 'MNCBXXMAWBNY12345', '', '30K-662.19')] }
  };
  var DANG_XU_LY = '1505156440';

  function tien(so) { return so ? String(so).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' VNĐ' : 'Miễn phí'; }
  function timO(nhan) {
    var r = null;
    MB.$$('.fl').forEach(function (fl) { var n = fl.querySelector('.fl-n'); if (!r && n && n.firstChild && n.firstChild.textContent.replace('*', '').trim() === nhan) r = fl; });
    return r;
  }
  function datChu(ip, chu) { var s = ip.querySelector(':scope > span'); if (s) { s.className = ''; s.textContent = chu; } }
  function baoLoiO(nhan, chu) {
    var fl = timO(nhan); if (!fl) return;
    var ip = fl.querySelector('.ip'), cu = fl.querySelector('.er'); if (cu) cu.remove();
    ip.classList.add('err'); ip.insertAdjacentHTML('afterend', '<div class="er"><i class="fa-solid fa-circle-exclamation"></i> ' + chu + '</div>');
    ip.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  /* Khung lỗi màu đỏ đầu form (lỗi nghiệp vụ theo SRS hiển thị phía trên form) */
  function khungLoi() { return '<div class="k-loi" style="display:none;gap:8px;background:var(--red2);color:var(--red);border-radius:10px;padding:10px 12px;font-size:14px;line-height:19px;margin:4px 0 10px"><i class="fa-solid fa-circle-exclamation" style="margin-top:2px"></i><span></span></div>'; }
  function datLoi(chu) {
    var k = MB.$('.k-loi'); if (!k) return;
    if (!chu) { k.style.display = 'none'; return; }
    k.querySelector('span').textContent = chu; k.style.display = 'flex'; k.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function hopVang(chu) { return '<div style="background:rgba(245,158,11,.16);color:var(--label);border-radius:12px;padding:10px 12px;font-size:14px;line-height:20px;margin:10px 0"><i class="fa-solid fa-circle-info" style="color:#D97706;margin-right:6px"></i>' + chu + '</div>'; }
  /* Khối các bên theo «Cấu trúc chi tiết danh sách hồ sơ»: bên bảo đảm có Loại chủ thể, Số giấy tờ, Tên, Địa chỉ; bên nhận bảo đảm có Tên, Địa chỉ */
  function theBen(dau, ds, nhan) {
    return ds.map(function (b, i) {
      return nhom(dau + (ds.length > 1 ? ' ' + (i + 1) : ''), (nhan ? [] : [kv('Loại chủ thể', /^Mã số thuế/.test(b[1]) ? 'Tổ chức có đăng ký kinh doanh trong nước' : 'Công dân Việt Nam'), kv('Số giấy tờ chứng minh tư cách pháp lý', b[1].replace(/^(Mã số thuế|Số định danh cá nhân) /, ''))]).concat([kv('Tên', b[0]), kv('Địa chỉ', b[b.length - 1])]));
    }).join('');
  }
  function phiVbcn(loai, sl) { return loai === LOAI_BS[1] ? DON_GIA : DON_GIA * (sl || 1); }
  /* Số đăng ký giả lập bất kỳ dùng nội dung của hồ sơ mẫu; số kết thúc bằng 0000 coi như không tồn tại */
  function timHs(so) { if (/0000$/.test(so)) return null; return HS[so] || (HS[so] = HS['1505156435']); }
  function soGoc(tt) { return (tt.hoSoGoc && tt.hoSoGoc.soDK) || ''; }
  /* Khối tài liệu kèm theo (bổ sung theo UC v4): nhập ở form, chỉ xem ở màn Xem lại */
  var GHI_TEP = 'Không bắt buộc. Đính kèm tài liệu liên quan đến yêu cầu cung cấp bản sao (nếu có).';
  function tepTren() { return [].map.call(MB.$$('.kt-ds .tep-r'), function (r) { return [r.querySelector('.r-n').textContent, (r.querySelector('.r-p') || {}).textContent || '']; }); }
  function khoiTepNhap(ds) { return muc('Tài liệu kèm theo', 'fa-paperclip') + khoiTep(ds || [], 'Tài liệu kèm theo', { anNhan: 1, ghi: GHI_TEP }); }
  function xemTep(ds) {
    return '<div class="gh">Tài liệu kèm theo</div>' + (ds && ds.length ? khoiTep(ds, '', { chiXem: 1, anNhan: 1 }) : '<div class="grp">' + kv('Tài liệu kèm theo', 'Không đính kèm') + '</div>');
  }

  /* ---------- Bản sao văn bản chứng nhận: lập yêu cầu ---------- */
  function manVbcn(tt) {
    return khung({ nav: nav({ tieuDe: 'Bản sao văn bản chứng nhận', lui: '' }),
      body: khungLoi() +
        muc('Thông tin yêu cầu cấp bản sao', 'fa-copy') +
        truong('Số đăng ký hồ sơ gốc', soGoc(tt), { bb: 1, icon: 'fa-qrcode', ph: 'Nhập số đăng ký' }) +
        truong('Loại cung cấp bản sao', LOAI_BS[0], { bb: 1, ds: LOAI_BS }) +
        '<div class="k-sl">' + truong('Số lượng bản sao cần cấp', '1', { bb: 1, so: 1, ph: 'Ví dụ: 1, 2, 3...' }) + '</div>' +
        truong('Cơ quan tiếp nhận', CQ[0], { bb: 1, ds: CQ, nguon: 'Danh mục Trung tâm giao dịch bảo đảm' }) +
        '<div class="note k-phi"><i class="fa-solid fa-coins"></i><span></span></div>' +
        khoiTepNhap(),
      duoi: btn('Hủy', 't') + btn('Gửi yêu cầu', 'f') });
  }
  function capNhatPhi() {
    var loai = MB.giaTri('Loại cung cấp bản sao'), sl = parseInt(MB.giaTri('Số lượng bản sao cần cấp'), 10), p = MB.$('.k-phi span');
    if (!p) return;
    p.textContent = loai === LOAI_BS[1] ? 'Lệ phí tạm tính: ' + tien(DON_GIA) + ' cho một bản sao điện tử.'
      : 'Lệ phí tạm tính: ' + tien(DON_GIA * (sl > 0 && sl <= 100 ? sl : 1)) + ' (' + tien(DON_GIA) + ' cho mỗi bản sao giấy).';
  }
  function guiVbcn() {
    datLoi('');
    if (!MB.kiem()) return;
    var so = MB.giaTri('Số đăng ký hồ sơ gốc'), loai = MB.giaTri('Loại cung cấp bản sao'), cq = MB.giaTri('Cơ quan tiếp nhận'), sl = 0;
    if (loai === LOAI_BS[0]) {
      var t = MB.giaTri('Số lượng bản sao cần cấp');
      if (!/^\d+$/.test(t) || +t <= 0) { baoLoiO('Số lượng bản sao cần cấp', 'Số lượng bản sao phải là số nguyên dương lớn hơn 0'); return; }
      if (+t > 100) { baoLoiO('Số lượng bản sao cần cấp', 'Số lượng bản sao yêu cầu tối đa 100 bản trong một giao dịch.'); return; }
      sl = +t;
    }
    if (so === DANG_XU_LY) { datLoi('Số đăng ký này đang trong quá trình xử lý hoặc chưa được duyệt chính thức. Không thể yêu cầu cấp bản sao.'); return; }
    var h = timHs(so);
    if (!h) { datLoi('Số đăng ký không tồn tại trên hệ thống. Vui lòng kiểm tra lại.'); return; }
    var tep = tepTren();
    function tiep() { MB.tt.bsVbcn = { so: so, loai: loai, sl: sl, cq: CQ[h.cq], phi: phiVbcn(loai, sl), tep: tep }; MB.di('II.08-03'); }
    if (cq !== CQ[h.cq]) {
      MB.hoi('Xác nhận', 'Số đăng ký ' + so + ' thuộc thẩm quyền xử lý của ' + CQ[h.cq] + '. Bạn có muốn chuyển sang đúng Cơ quan tiếp nhận này để tiếp tục gửi yêu cầu không?',
        [['Hủy bỏ'], ['Đồng ý', 'dam', function () { datChu(timO('Cơ quan tiếp nhận').querySelector('.ip'), CQ[h.cq]); tiep(); }]]);
      return;
    }
    tiep();
  }

  /* ---------- Bản sao kèm thông báo: xem trước ---------- */
  function manXemTruoc(tt) {
    var so = (tt.bsKtb && tt.bsKtb.so) || '1505156435', h = HS[so] || HS['1505156435'];
    return khung({ nav: nav({ tieuDe: 'Xem lại thông tin', lui: '' }),
      body: buoc(['Số đăng ký', 'Xem lại', 'Thanh toán'], 1) +
        nhom('Thông tin người đăng ký', [kv('Họ và tên người đăng ký', NGUOI.ten), kv('Địa chỉ liên hệ', NGUOI.dc)]) +
        '<div class="gh">Hồ sơ gốc<span class="sua" style="color:var(--tint)">Sửa</span></div>' +
        '<div class="card vien-x" style="border-left:4px solid var(--tint)"><div class="hs-p" style="font-weight:600;letter-spacing:.3px">' + h.tieu + '</div>' +
        '<div class="hs-l" style="font-weight:600">Đăng ký giao dịch bảo đảm / Hợp đồng - ' + so + '</div></div>' +
        nhom('', [kv('Loại hình giao dịch', 'Biện pháp bảo đảm'), kv('Loại biện pháp', h.loaiGD), kv('Trường hợp đăng ký', '<b>' + h.tieu + '</b>'), kv('Trạng thái', tag('Hoàn thành')), kv('Số hợp đồng', h.soHD), kv('Ngày có hiệu lực của hợp đồng', h.ngayHD)]) +
        nhom('Thông tin đăng ký', [kv('Số đăng ký', so), kv('Thời điểm đăng ký', h.tg), kv('Thời điểm có hiệu lực', h.hl)]) +
        theBen('Bên thế chấp', h.bbd) + theBen('Bên nhận thế chấp', h.bnbd, 1) +
        h.ts.map(function (t, i) { return nhom('Tài sản thế chấp' + (h.ts.length > 1 ? ' ' + (i + 1) : ''), t.map(function (c) { return kv(c[0], c[1]); })); }).join('') +
        xemTep(tt.bsKtb ? tt.bsKtb.tep : [['Giay_de_nghi_cap_ban_sao.pdf', '312 KB']]) +
        '<div class="gh">Lệ phí</div><div class="tien"><div class="hs-p">Lệ phí cung cấp bản sao kèm thông báo</div><div class="tien-s">' + tien(DON_GIA) + '</div></div>',
      duoi: btn('Quay lại', 't') + btn('Gửi đăng ký', 'f') });
  }

  MB.phan({
    ma: 'II.08', ten: 'Yêu cầu cung cấp bản sao',
    uc: [['UC348', 'Lập yêu cầu cung cấp bản sao văn bản chứng nhận đăng ký giao dịch bảo đảm'], ['UC349', 'Lập yêu cầu cung cấp bản sao kèm thông báo về việc đăng ký thế chấp']],
    nguon: ['SRS Yêu cầu cung cấp bản sao văn bản chứng nhận trên Website Khách hàng (MH01, MH02)', 'SRS Yêu cầu cung cấp bản sao kèm thông báo trên Website Khách hàng (MH01, MH02)', 'SRS Thanh toán trực tuyến (tham chiếu)',
      'Website khách hàng: lap_yeu_cau_sao_luc_main.html, lap_yeu_cau_sao_luc_thanh_toan.html, lap_yeu_cau_cung_cap_ban_sao_kem_thong_bao_main.html, lap_yeu_cau_cung_cap_ban_sao_kem_thong_bao_thanh_toan.html, copy_pdf_signed.html'],
    ghi: ['II.08-01 cho chọn một trong hai loại yêu cầu. Bản sao văn bản chứng nhận: II.08-02, II.08-03, rồi Thanh toán trực tuyến (TT-01). Bản sao kèm thông báo: II.08-04, II.08-05, rồi chuyển thẳng sang Thanh toán trực tuyến.',
      'Mở từ chi tiết hồ sơ (phần II.10) với hồ sơ gốc đã chọn (MB.tt.hoSoGoc): ô Số đăng ký hồ sơ gốc được điền sẵn.',
      'Số đăng ký mẫu (thống nhất với II.03, II.05, II.10): 1505156435 (hồ sơ dùng chung DK-2026-00871), 1505156436, 1505156438, 1505156447 đã hoàn thành, thuộc Trung tâm tại Hà Nội; 1505156440 đang xử lý. Dữ liệu giả lập: số bất kỳ khác vẫn đi tiếp (dùng nội dung của hồ sơ mẫu 1505156435); số kết thúc bằng 0000 báo không tồn tại.',
      'Cần BA xác nhận: SRS Bản sao văn bản chứng nhận ghi câu lỗi Số lượng không hợp lệ «Số lượng bản sao phải là số nguyên dương lớn hơn 0», trong khi danh mục thông điệp [MSG-ERR-VAL-012] là «Giá trị [Tên trường] bắt buộc phải lớn hơn 0.». Bản dựng thử dùng câu trong SRS.',
      'Cần BA xác nhận: đơn giá 30.000 VNĐ một bản lấy theo trang Website, SRS chỉ ghi tính theo biểu phí.'],
    man: [
      { ma: 'II.08-01', ten: 'Chọn loại yêu cầu cung cấp bản sao', uc: 'UC348, UC349', cha: 'II.04-01',
        ghi: ['Màn chọn loại yêu cầu của mobile, thay cho hai mục menu riêng trên Website Khách hàng.',
          '«Bản sao văn bản chứng nhận» mở II.08-02 (UC348). «Bản sao kèm thông báo về việc đăng ký thế chấp» mở II.08-04 (UC349).'],
        ve: function (tt) {
          var g = tt.hoSoGoc;
          return khung({ nav: nav({ tieuDe: 'Yêu cầu cung cấp bản sao', lui: '' }),
            body: (g ? nhom('Hồ sơ gốc đã chọn', [kv('Số đăng ký', g.soDK || ''), kv('Loại hồ sơ', g.loai || '')]) : '') +
              nhom('Chọn loại yêu cầu', [
                dong({ ic: 'fa-copy', mau: '#1E3A8A', chu: 'Bản sao văn bản chứng nhận', phu: 'Cấp bản sao giấy hoặc bản sao điện tử của văn bản chứng nhận đăng ký biện pháp bảo đảm', cls: 'c-vbcn' }),
                dong({ ic: 'fa-file-circle-check', mau: '#0E7490', chu: 'Bản sao kèm thông báo về việc đăng ký thế chấp', phu: 'Cung cấp bản sao hồ sơ đăng ký kèm thông báo về việc đăng ký thế chấp', cls: 'c-ktb' })
              ], 'Yêu cầu chỉ áp dụng với hồ sơ đăng ký đã hoàn thành.') });
        },
        bam: [['.c-vbcn', null, 'II.08-02', 'Bản sao văn bản chứng nhận'], ['.c-ktb', null, 'II.08-04', 'Bản sao kèm thông báo']] },

      { ma: 'II.08-02', ten: 'Lập yêu cầu cấp bản sao văn bản chứng nhận', uc: 'UC348', cha: 'II.08-01',
        ghi: ['Căn cứ: SRS Bản sao văn bản chứng nhận, MH01. Loại cung cấp bản sao: «Bản sao giấy» (mặc định) hoặc «Bản sao điện tử». Chọn «Bản sao điện tử» thì ẩn và xóa ô Số lượng; chọn lại «Bản sao giấy» thì hiện ô với giá trị «1».',
          'Cơ quan tiếp nhận theo danh mục Trung tâm giao dịch bảo đảm [DM_08], mặc định theo thiết lập của tài khoản.',
          'Bỏ trống ô bắt buộc: [MSG-ERR-VAL-001] dưới ô. Số lượng không phải số nguyên dương: câu lỗi theo SRS dưới ô. Số lượng lớn hơn 100: [MSG-ERR-BS-012] dưới ô.',
          'Lỗi nghiệp vụ hiện ở khung đỏ đầu form: số đăng ký không tồn tại [MSG-ERR-BS-010]; hồ sơ đang xử lý hoặc chưa duyệt [MSG-ERR-BS-011]; lỗi kết nối cơ sở dữ liệu theo SRS.',
          'Số đăng ký thuộc thẩm quyền Cơ quan tiếp nhận khác: hộp xác nhận [MSG-CFM-DK-012]; «Đồng ý» đổi Cơ quan tiếp nhận rồi gửi tiếp, «Hủy bỏ» giữ nguyên form. Thử: chọn Trung tâm tại Đà Nẵng với số 1505156447.',
          '«Hủy»: quay lại màn trước, không hỏi xác nhận. Hợp lệ: lưu hồ sơ, sinh Mã hồ sơ dạng BS-[YYYYMMDD]-[6 số], tính phí bằng đơn giá nhân số lượng (bản sao giấy) hoặc đơn giá (bản sao điện tử), sang II.08-03.',
          'Bổ sung cho mobile: quét mã QR trên văn bản chứng nhận để điền Số đăng ký; dòng lệ phí tạm tính cập nhật theo loại bản sao và số lượng.',
          'Khối «Tài liệu kèm theo» cuối form (không bắt buộc; Chọn tệp, Chụp ảnh, xóa tệp): bổ sung theo giao dịch «Đính kèm các tài liệu liên quan» của UC348 trong danh sách UC v4. Website và SRS chưa có khối này. Cần khách hàng xác nhận loại tài liệu, định dạng, dung lượng và số tệp tối đa. Màn II.08-03 ghi số tệp đã đính kèm.'],
        ve: manVbcn,
        bam: [['.btn', 'Gửi yêu cầu', guiVbcn, '«Gửi yêu cầu»', 'kiểm tra rồi sang II.08-03'], ['.btn', 'Hủy', 'lui', '«Hủy»']],
        sau: function (scr) {
          var loai = timO('Loại cung cấp bản sao').querySelector('.ip'), kSl = scr.querySelector('.k-sl'), qr = timO('Số đăng ký hồ sơ gốc').querySelector('.ip');
          qr.dataset.quet = '1505156435';
          function doi() {
            var dt = MB.giaTri('Loại cung cấp bản sao') === LOAI_BS[1], o = kSl.querySelector('input');
            kSl.style.display = dt ? 'none' : '';
            if (o) { if (dt) o.value = ''; else if (!o.value) o.value = '1'; }
            capNhatPhi();
          }
          loai.addEventListener('mb-doi', doi);
          kSl.addEventListener('input', capNhatPhi);
          doi();
        } },

      { ma: 'II.08-03', ten: 'Gửi yêu cầu cấp bản sao thành công', uc: 'UC348', cha: 'II.08-02',
        ghi: ['Căn cứ: SRS Bản sao văn bản chứng nhận, MH02. Hiện Mã hồ sơ, Trạng thái, Thời điểm đăng ký (dd/mm/yyyy hh:mm), Số tiền phải thanh toán (số tiền hoặc «Miễn phí»).',
          'Nút «Thanh toán» chỉ hiện khi hồ sơ ở trạng thái «Chờ thanh toán»; mở Thanh toán trực tuyến (TT-01) với Loại hình giao dịch «Cấp bản sao văn bản chứng nhận». «Về danh sách yêu cầu» mở tab Hồ sơ (II.10-01).',
          'Khác Website: câu hướng dẫn gọi mục «Hồ sơ» của ứng dụng thay cho «danh sách yêu cầu đã đăng ký».'],
        ve: function (tt) {
          var b = tt.bsVbcn || { so: '1505156435', loai: LOAI_BS[0], sl: 2, phi: DON_GIA * 2 }, coPhi = b.phi > 0;
          return khung({ nav: nav({ tieuDe: 'Gửi yêu cầu' }),
            body: '<div class="tron ok"><i class="fa-solid fa-check"></i></div><div class="c-t">Gửi yêu cầu cung cấp bản sao thành công</div>' +
              '<div class="c-p">Hồ sơ yêu cầu cung cấp bản sao đã được ghi nhận. Quý khách có thể theo dõi tại mục Hồ sơ của ứng dụng.</div>' +
              nhom('', [kv('Mã hồ sơ', '<b>' + MA_VBCN + '</b>'), kv('Trạng thái hồ sơ', tag(coPhi ? 'Chờ thanh toán' : 'Chờ duyệt')), kv('Thời điểm đăng ký', NGAY_MOI),
                kv('Số đăng ký hồ sơ gốc', b.so), kv('Loại cung cấp bản sao', b.loai + (b.sl ? ' · ' + b.sl + ' bản' : '')),
                kv('Tài liệu kèm theo', b.tep && b.tep.length ? b.tep.length + ' tệp' : 'Không đính kèm'), kv('Số tiền phải thanh toán', '<b>' + tien(b.phi) + '</b>')]) +
              (coPhi ? hopVang('Hồ sơ chỉ được chuyển cho cán bộ xử lý sau khi thanh toán thành công.') : ''),
            duoi: btn('Về danh sách yêu cầu', 't') + (coPhi ? btn('Thanh toán', 'f') : '') });
        },
        bam: [
          ['.btn', '?Thanh toán', function () {
            var b = MB.tt.bsVbcn || { so: '1505156435', phi: DON_GIA * 2 };
            MB.tt.thanhToan = { loai: 'Cấp bản sao văn bản chứng nhận', ma: MA_VBCN, phi: b.phi, sau: 'II.10-07', soDKThamChieu: b.so, chiTiet: b.sl ? [['Số lượng bản sao', b.sl + ' bản']] : [] };
            MB.tt.hoSo = { ma: MA_VBCN, loai: 'Cấp bản sao văn bản chứng nhận', tt: 'Chờ thanh toán', soDK: b.so, ngay: NGAY_MOI };
            MB.di('TT-01');
          }, '«Thanh toán»', 'TT-01 Thanh toán trực tuyến'],
          ['.btn', 'Về danh sách yêu cầu', 'II.10-01', '«Về danh sách yêu cầu»']
        ] },

      { ma: 'II.08-04', ten: 'Nhập số đăng ký yêu cầu bản sao kèm thông báo', uc: 'UC349', cha: 'II.08-01',
        ghi: ['Căn cứ: SRS Bản sao kèm thông báo, MH01. Một ô Số đăng ký hồ sơ gốc (bắt buộc), nút «Hủy» và «Tiếp tục».',
          'Bỏ trống: [MSG-ERR-VAL-001] dưới ô. Khung đỏ đầu form: số đăng ký không tồn tại [MSG-ERR-BS-010]; hồ sơ đang xử lý hoặc chưa duyệt (câu riêng của SRS cho bản sao kèm thông báo thế chấp); lỗi kết nối cơ sở dữ liệu.',
          'Hợp lệ: sang II.08-05 Xem lại (SRS: MH02 Xem trước thông tin hồ sơ). Nút «Hủy» của SRS hiển thị là «Quay lại» theo quy tắc form tuần tự của mobile (cùng thao tác: quay lại màn trước, không hỏi xác nhận). Bổ sung cho mobile: quét mã QR trên văn bản chứng nhận để điền số đăng ký.',
          'Khối «Tài liệu kèm theo» dưới ô số đăng ký (không bắt buộc): bổ sung theo giao dịch «Đính kèm các tài liệu liên quan» của UC349 trong danh sách UC v4. Website và SRS chưa có khối này; cần khách hàng xác nhận. Tệp đã chọn được giữ khi quay lại từ II.08-05.'],
        ve: function (tt) {
          return khung({ nav: nav({ tieuDe: 'Bản sao kèm thông báo', lui: '' }),
            body: buoc(['Số đăng ký', 'Xem lại', 'Thanh toán'], 0) + khungLoi() +
              muc('Hồ sơ gốc', 'fa-file-circle-check') +
              truong('Số đăng ký hồ sơ gốc', (tt.bsKtb && tt.bsKtb.so) || soGoc(tt), { bb: 1, icon: 'fa-qrcode', ph: 'Nhập số đăng ký' }) +
              khoiTepNhap(tt.bsKtb && tt.bsKtb.tep),
            duoi: btn('Quay lại', 't') + btn('Tiếp tục', 'f') });
        },
        bam: [
          ['.btn', 'Tiếp tục', function () {
            datLoi('');
            if (!MB.kiem()) return;
            var so = MB.giaTri('Số đăng ký hồ sơ gốc');
            if (so === DANG_XU_LY) { datLoi('Số đăng ký này đang trong quá trình xử lý hoặc chưa được duyệt chính thức. Không thể yêu cầu cung cấp bản sao kèm thông báo thế chấp.'); return; }
            if (!timHs(so)) { datLoi('Số đăng ký không tồn tại trên hệ thống. Vui lòng kiểm tra lại.'); return; }
            MB.tt.bsKtb = { so: so, tep: tepTren() }; MB.di('II.08-05');
          }, '«Tiếp tục»', 'kiểm tra rồi sang II.08-05'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»']
        ],
        sau: function () { timO('Số đăng ký hồ sơ gốc').querySelector('.ip').dataset.quet = '1505156435'; } },

      { ma: 'II.08-05', ten: 'Xem lại thông tin hồ sơ gốc', uc: 'UC349', cha: 'II.08-04',
        ghi: ['Căn cứ: SRS Bản sao kèm thông báo, MH02. Khối Thông tin người đăng ký lấy theo tài khoản. Khối Hồ sơ gốc: tiêu đề theo loại hồ sơ («ĐĂNG KÝ LẦN ĐẦU», «ĐĂNG KÝ THAY ĐỔI», «XÓA ĐĂNG KÝ»...), dòng «Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]», thông tin hợp đồng, danh sách bên bảo đảm, bên nhận bảo đảm và tài sản.',
          '«Quay lại» hoặc «Sửa» ở tiêu đề Hồ sơ gốc: về II.08-04, giữ số đăng ký đã nhập. «Gửi đăng ký»: lưu hồ sơ trạng thái «Chờ thanh toán», Mã hồ sơ dạng BS-[YYYYMMDD]-[6 số], phí theo biểu phí, chuyển thẳng sang Thanh toán trực tuyến (TT-01) với Loại hình giao dịch «Cung cấp bản sao kèm thông báo thế chấp».',
          'Khác Website: thông tin hồ sơ gốc trình bày dạng nhóm dòng; khối lệ phí hiện trước khi gửi (bổ sung cho mobile).',
          'Khối «Tài liệu kèm theo» hiện các tệp đã đính kèm ở II.08-04 (chỉ xem); không đính kèm thì ghi «Không đính kèm». Bổ sung theo UC v4, cần khách hàng xác nhận.'],
        ve: manXemTruoc,
        bam: [
          ['.btn', 'Gửi đăng ký', function () {
            var so = (MB.tt.bsKtb && MB.tt.bsKtb.so) || '1505156435';
            MB.tt.thanhToan = { loai: 'Cung cấp bản sao kèm thông báo thế chấp', ma: MA_KTB, phi: DON_GIA, sau: 'II.10-07', soDKThamChieu: so };
            MB.tt.hoSo = { ma: MA_KTB, loai: 'Cung cấp bản sao kèm thông báo thế chấp', tt: 'Chờ thanh toán', soDK: so, ngay: NGAY_MOI };
            MB.di('TT-01');
            MB.bao('Hồ sơ ' + MA_KTB + ' đã được ghi nhận. Đang chuyển sang màn hình thanh toán...');
          }, '«Gửi đăng ký»', 'TT-01 Thanh toán trực tuyến'],
          ['.btn', 'Quay lại', 'lui', '«Quay lại»'],
          ['.sua', null, 'II.08-04', '«Sửa» phần Hồ sơ gốc']
        ] }
    ]
  });
})();
