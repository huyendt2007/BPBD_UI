/* Phần II.23 Văn bản quy phạm pháp luật - Ứng dụng Khách hàng.
   Căn cứ: SRS Hỗ trợ khách hàng (Ho_tro_khach_hang.md: UC536 Văn bản quy phạm pháp luật MH01, MH02); SRS quản trị Quản lý tư liệu văn bản quy phạm pháp luật (Tình trạng hiệu lực).
   Số hiệu, ngày ban hành, ngày có hiệu lực, người ký lấy theo văn bản trong kho tài liệu dự án (kg/sources/van-ban), trừ Luật số 35/2009/QH12 (xem ghi chú). */
(function () {
  var LV = ['Biện pháp bảo đảm', 'Bồi thường nhà nước'];
  var MAU = { 'Còn hiệu lực': 'ok', 'Bị sửa đổi bổ sung': 'warn', 'Hết hiệu lực': 'err' };
  var VB = [
    { id: 'nd18', lv: 0, so: '18/2026/NĐ-CP', loai: 'Nghị định', cq: 'Chính phủ', ngay: '14/01/2026', hl: '15/01/2026', tt: 'Còn hiệu lực', ky: 'Hồ Quốc Dũng', cd: 'Phó Thủ tướng',
      ty: 'Sửa đổi, bổ sung một số nghị định để cắt giảm, đơn giản hóa thủ tục hành chính, điều kiện kinh doanh thuộc phạm vi quản lý của Bộ Tư pháp', tep: ['ND_18_2026_ND-CP.pdf', '2,1 MB'], media: [] },
    { id: 'nd99', lv: 0, so: '99/2022/NĐ-CP', loai: 'Nghị định', cq: 'Chính phủ', ngay: '30/11/2022', hl: '15/01/2023', tt: 'Bị sửa đổi bổ sung', ky: 'Phạm Bình Minh', cd: 'Phó Thủ tướng',
      ty: 'Về đăng ký biện pháp bảo đảm', tep: ['ND_99_2022_ND-CP.pdf', '1,2 MB'], media: [['Huong_dan_dang_ky_truc_tuyen.mp4', '32,0 MB', '05:10']] },
    { id: 'tt08', lv: 1, so: '08/2019/TT-BTP', loai: 'Thông tư', cq: 'Bộ Tư pháp', ngay: '10/12/2019', hl: '25/01/2020', tt: 'Còn hiệu lực', ky: 'Lê Thành Long', cd: 'Bộ trưởng',
      ty: 'Quy định biện pháp thực hiện chức năng quản lý nhà nước về công tác bồi thường nhà nước', tep: ['TT_08_2019_TT-BTP.pdf', '1,6 MB'], media: [] },
    { id: 'tt04', lv: 1, so: '04/2018/TT-BTP', loai: 'Thông tư', cq: 'Bộ Tư pháp', ngay: '17/05/2018', hl: '01/07/2018', tt: 'Còn hiệu lực', ky: 'Nguyễn Khánh Ngọc', cd: 'Thứ trưởng',
      ty: 'Ban hành một số biểu mẫu trong công tác bồi thường nhà nước', tep: ['TT_04_2018_TT-BTP.pdf', '2,4 MB'], media: [] },
    { id: 'nd68', lv: 1, so: '68/2018/NĐ-CP', loai: 'Nghị định', cq: 'Chính phủ', ngay: '15/05/2018', hl: '01/07/2018', tt: 'Còn hiệu lực', ky: 'Nguyễn Xuân Phúc', cd: 'Thủ tướng',
      ty: 'Quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước', tep: ['ND_68_2018_ND-CP.pdf', '1,3 MB'], media: [] },
    { id: 'l10', lv: 1, so: '10/2017/QH14', loai: 'Luật', cq: 'Quốc hội', ngay: '20/06/2017', hl: '01/07/2018', tt: 'Bị sửa đổi bổ sung', ky: 'Nguyễn Thị Kim Ngân', cd: 'Chủ tịch Quốc hội',
      ty: 'Luật Trách nhiệm bồi thường của Nhà nước', tep: ['Luat_10_2017_QH14.pdf', '980 KB'], media: [] },
    { id: 'l35', lv: 1, so: '35/2009/QH12', loai: 'Luật', cq: 'Quốc hội', ngay: '18/06/2009', hl: '01/01/2010', tt: 'Hết hiệu lực', ky: 'Nguyễn Phú Trọng', cd: 'Chủ tịch Quốc hội',
      ty: 'Luật Trách nhiệm bồi thường của Nhà nước', tep: ['Luat_35_2009_QH12.pdf', '760 KB'], media: [] }
  ];

  /* ---------- Tiện ích cục bộ ---------- */
  function gop(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in (b || {})) r[k] = b[k]; return r; }
  function nhan(t) { return '<span class="tg tg-' + (MAU[t] || 'info') + '">' + t + '</span>'; }
  function kvx(n, g) { return kv(n, '<span style="overflow-wrap:anywhere">' + g + '</span>'); }
  function cuon(html) { return '<div style="height:100%;overflow-y:auto;padding-bottom:8px">' + html + '</div>'; }
  function soNgay(s) { var m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1]) : 0; }
  function chua(a, q) { return !q || String(a).toLowerCase().indexOf(String(q).toLowerCase()) >= 0; }
  function boLoc(tt) { return gop({ so: '', ngay: '', ty: '', cq: 'Tất cả' }, tt.locVB); }
  function soLoc(l) { return (l.so ? 1 : 0) + (l.ngay ? 1 : 0) + (l.ty ? 1 : 0) + (l.cq !== 'Tất cả' ? 1 : 0); }
  function dsVB(tt) {
    var lv = tt.lvVB || 0, l = boLoc(tt);
    return VB.filter(function (v) { return v.lv === lv && chua(v.so, l.so) && (!l.ngay || v.ngay === l.ngay) && chua(v.ty, l.ty) && (l.cq === 'Tất cả' || v.cq === l.cq); })
      .sort(function (a, b) { return soNgay(b.ngay) - soNgay(a.ngay); });
  }
  function layVB(tt) { return VB.filter(function (v) { return v.id === (tt.vbChon || 'nd99'); })[0]; }
  function theVB(v) {
    return '<div class="card vien v-' + (MAU[v.tt] || 'info') + '" data-id="' + v.id + '"><div class="hs-1"><span class="hs-m">' + v.so + '</span>' + nhan(v.tt) + '</div>' +
      '<div class="hs-l" style="font-weight:600;margin-top:2px">' + v.loai + ' ' + esc(v.ty) + '</div>' +
      '<div class="hs-p">' + v.cq + ' · Ngày văn bản ' + v.ngay + '</div><div class="hs-p">Ngày có hiệu lực ' + v.hl + '</div></div>';
  }
  /* Tệp văn bản mở bằng khung xem tệp dùng chung; số trang là dữ liệu mẫu */
  function moTep(v) { MB.xemTep(v.tep[0], { tieuDe: v.loai + ' số ' + v.so + ' ' + v.ty, ky: false, trang: 3 }); }
  MB.kho = MB.kho || {}; MB.kho.vanBan = VB; /* màn Hỗ trợ khách vãng lai II.20-08 đọc danh sách này */

  MB.phan({
    ma: 'II.23', ten: 'Văn bản quy phạm pháp luật',
    uc: [['UC517', 'Tra cứu văn bản QPPL trong lĩnh vực BTNN'], ['UC518', 'Xem văn bản QPPL trong lĩnh vực BTNN']],
    nguon: ['SRS Hỗ trợ khách hàng: Văn bản quy phạm pháp luật (UC536 MH01, MH02)', 'SRS quản trị Quản lý tư liệu văn bản quy phạm pháp luật', 'Văn bản trong kho tài liệu dự án: Luật 10/2017/QH14, Nghị định 68/2018/NĐ-CP, 99/2022/NĐ-CP, 18/2026/NĐ-CP, Thông tư 04/2018/TT-BTP, 08/2019/TT-BTP'],
    ghi: ['Tra cứu và xem văn bản quy phạm pháp luật do cơ quan quản lý công bố. Tình trạng hiệu lực chỉ dùng: Còn hiệu lực, Hết hiệu lực, Bị sửa đổi bổ sung.',
      'Cần BA xác nhận: UC517, UC518 trong danh sách UC chỉ ghi lĩnh vực Bồi thường nhà nước; SRS Website có hai tab Biện pháp bảo đảm (mặc định) và Bồi thường nhà nước nên bản dựng giữ cả hai tab.',
      'Cần BA xác nhận: tệp danh mục dùng chung có thêm giá trị Tình trạng hiệu lực «Chưa có hiệu lực». Văn bản đã ban hành nhưng chưa có hiệu lực (ví dụ Luật số 15/2026/QH16, có hiệu lực từ 01/3/2027) hiển thị tình trạng nào; bản dựng chưa đưa văn bản này vào dữ liệu mẫu.',
      'Dữ liệu mẫu: ngày ban hành, ngày có hiệu lực, người ký của Luật số 35/2009/QH12 chưa đối chiếu được với toàn văn (văn bản không có trong kho tài liệu dự án).'],
    man: [
      { ma: 'II.23-01', ten: 'Văn bản quy phạm pháp luật', uc: 'UC517', cha: 'II.02-01',
        ghi: ['Theo SRS UC536 MH01: tab Biện pháp bảo đảm (mặc định) và Bồi thường nhà nước. Ô tìm lọc ngay danh sách đang hiện.',
          'Nút bộ lọc mở đủ tiêu chí của Website: Số văn bản, Ngày văn bản, Trích yếu, Cơ quan ban hành (Tất cả và các cơ quan có văn bản trong tab). «Xóa bộ lọc» đưa về mặc định.',
          'Mỗi thẻ: Số văn bản, Tình trạng hiệu lực (nhãn màu, bổ sung trên mobile để nhận biết nhanh), loại văn bản và Trích yếu, Cơ quan ban hành, Ngày văn bản, Ngày có hiệu lực. Sắp xếp theo ngày ban hành mới nhất.',
          'Bấm thẻ mở chi tiết II.23-02 (thay nút «Xem» của Website). Không có kết quả: [MSG-INF-SYS-001].'],
        ve: function (tt) {
          var lv = tt.lvVB || 0, ds = dsVB(tt), n = soLoc(boLoc(tt));
          return khung({ nav: nav({ tieuDe: 'Văn bản pháp luật', lui: '', phai: nutLoc() }),
            dau: seg(LV, lv) + tim('Tìm theo số hiệu, trích yếu'),
            body: '<div class="gf" style="padding:10px 2px 8px">' + ds.length + ' văn bản' + (n ? ' · Đang lọc ' + n + ' điều kiện' : '') + '</div>' +
              (ds.length ? ds.map(theVB).join('') : trongKq('Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.', 'fa-scale-balanced')) });
        },
        bam: [
          ['.card.vien', '?', function (el) { MB.tt.vbChon = el.dataset.id; MB.di('II.23-02'); }, 'Một thẻ văn bản', 'II.23-02 Chi tiết văn bản'],
          ['.nv-r .ni', null, function () {
            var l = boLoc(MB.tt), lv = MB.tt.lvVB || 0, cq = ['Tất cả'];
            VB.forEach(function (v) { if (v.lv === lv && cq.indexOf(v.cq) < 0) cq.push(v.cq); });
            MB.bang({ tieuDe: 'Bộ lọc', top: '200px',
              noiDung: cuon(truong('Số văn bản', esc(l.so), { ph: 'Nhập số văn bản' }) + truong('Ngày văn bản', l.ngay, { ngay: 1 }) +
                truong('Trích yếu', esc(l.ty), { ph: 'Nhập trích yếu' }) + truong('Cơ quan ban hành', l.cq, { ds: cq })),
              duoi: btn('Xóa bộ lọc', 't') + btn('Tìm kiếm', 'f'),
              bam: [['.btn', 'Xóa bộ lọc', function () { MB.tt.locVB = {}; MB.dong(); MB.ve(); }],
                ['.btn', 'Tìm kiếm', function () {
                  MB.tt.locVB = { so: MB.giaTri('Số văn bản'), ngay: MB.giaTri('Ngày văn bản'), ty: MB.giaTri('Trích yếu'), cq: MB.giaTri('Cơ quan ban hành') || 'Tất cả' };
                  MB.dong(); MB.ve();
                }]] });
          }, 'Nút bộ lọc', 'bảng Bộ lọc']
        ],
        sau: function (scr) { scr.querySelector('.seg').addEventListener('mb-doi', function (e) { MB.tt.lvVB = e.detail; MB.tt.locVB = {}; MB.ve(); }); } },

      { ma: 'II.23-02', ten: 'Chi tiết văn bản', uc: 'UC518', cha: 'II.23-01',
        ghi: ['Theo SRS UC536 MH02, phần thuộc tính văn bản: Số hiệu văn bản, Loại văn bản, Cơ quan ban hành, Ngày ban hành, Ngày có hiệu lực, Trạng thái hiệu lực (nhãn màu), Lĩnh vực nghiệp vụ, Người ký, Chức danh, Trích yếu.',
          'Tài liệu đính kèm: bấm dòng hoặc «Xem toàn văn» để xem tệp PDF toàn màn; «Tải về» lưu tệp vào máy. Thanh công cụ PDF của Website (thu nhỏ, phóng to, xoay, tải xuống, in) trên điện thoại thay bằng thao tác hai ngón và nút chia sẻ của màn xem tệp (Lưu về máy, In).',
          'Media hướng dẫn: phát ngay trên ứng dụng; không có thì ghi «Không kèm video/media hướng dẫn».',
          'Nút chia sẻ ở góc phải (bổ sung cho mobile): sao chép liên kết hoặc gửi liên kết văn bản qua ứng dụng khác.'],
        ve: function (tt) {
          var v = layVB(tt);
          return khung({ nav: nav({ tieuDe: 'Chi tiết văn bản', lui: '', phai: nutChiaSe() }),
            body: '<div class="card" style="margin-top:12px"><div class="hs-1"><span class="hs-m">' + v.loai + ' số ' + v.so + '</span>' + nhan(v.tt) + '</div>' +
              '<div class="hs-l" style="font-weight:600;margin-top:6px">' + esc(v.ty) + '</div></div>' +
              nhom('Thuộc tính văn bản', [kvx('Số hiệu văn bản', v.so), kvx('Loại văn bản', v.loai), kvx('Cơ quan ban hành', v.cq), kvx('Ngày ban hành', v.ngay), kvx('Ngày có hiệu lực', v.hl),
                kvx('Trạng thái hiệu lực', nhan(v.tt)), kvx('Lĩnh vực nghiệp vụ', LV[v.lv]), kvx('Người ký', v.ky), kvx('Chức danh', v.cd)]) +
              '<div class="gh">Trích yếu</div><div class="card" style="font-size:15px;line-height:21px">' + esc(v.ty) + '</div>' +
              '<div class="gh">Tài liệu đính kèm</div><div class="grp">' + dongTep(v.tep, false) + '</div>' +
              '<div class="gh">Media hướng dẫn</div>' + (v.media.length ? '<div class="grp">' + v.media.map(function (m) {
                return dong({ ic: 'fa-circle-play', mau: '#B91C1C', chu: m[0], phu: (/\.mp3$/i.test(m[0]) ? 'Âm thanh' : 'Video') + ' · ' + m[2] + ' · ' + m[1], cls: 'media' });
              }).join('') + '</div>' : '<div class="hs-p" style="padding:0 16px">Không kèm video/media hướng dẫn</div>'),
            duoi: btn('Tải về', 't', 'fa-download') + btn('Xem toàn văn', 'f', 'fa-file-pdf') });
        },
        bam: [
          ['.tep-r', null, function () { moTep(layVB(MB.tt)); }, 'Dòng tệp đính kèm', 'xem tệp toàn màn'],
          ['.bb .btn', 'Xem toàn văn', function () { moTep(layVB(MB.tt)); }, '«Xem toàn văn»', 'xem tệp toàn màn'],
          ['.bb .btn', 'Tải về', function () { MB.bao('Đã lưu «' + layVB(MB.tt).tep[0] + '» vào thư mục Tải về.'); }, '«Tải về»', 'lưu tệp vào máy'],
          ['.row.media', '?', function (el, i) { MB.phatMedia(layVB(MB.tt).media[i]); }, 'Một tệp media', 'phát ngay trên ứng dụng'],
          ['.nv-r .ni', null, function () {
            var v = layVB(MB.tt);
            MB.hanhDong(v.loai + ' số ' + v.so, [['Sao chép liên kết', 'fa-link', function () { MB.bao('Đã sao chép liên kết văn bản.'); }],
              ['Gửi qua ứng dụng khác', 'fa-share-nodes', function () { MB.bao('Đã gửi liên kết văn bản.'); }]]);
          }, 'Nút chia sẻ', 'sao chép, gửi liên kết văn bản']
        ] }
    ]
  });
})();
