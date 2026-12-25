/* Trạng thái hệ thống: đang tải, mất kết nối. Hai trạng thái dùng chung cho mọi màn đọc dữ liệu từ hệ thống; màn mẫu là II.21-01 Yêu cầu hỗ trợ.
   Phần này do người phụ trách khung sửa. BA phần khác dùng lại bằng MB.thayThan('<mã màn>', dangTai()) hoặc matKetNoi(). */
(function () {
  var GOC = 'II.21-01';
  /* Nút trên thanh tiêu đề giữ thao tác như màn gốc */
  var BAM = MB.man[GOC].m.bam.filter(function (b) { return /^\.nv-r/.test(b[0]); });
  MB.phan({
    ma: 'HT', ten: 'Trạng thái hệ thống', them: 1, uc: [],
    nguon: ['Danh mục thông điệp [MSG-ERR-SYS-002]'],
    man: [
      { ma: 'HT-01', ten: 'Đang tải dữ liệu', them: 1,
        ghi: ['Áp dụng cho mọi màn đọc dữ liệu từ hệ thống, màn mẫu là Yêu cầu hỗ trợ (II.21-01).', 'Khung chờ có hình dạng giống nội dung sắp hiện, thanh tiêu đề và thanh tab vẫn dùng được.'],
        ve: function () { return MB.thayThan(GOC, dangTai()); }, bam: BAM,
        sau: function (scr, tt) { if (tt.thuLai) { tt.thuLai = 0; MB.sau(function () { MB.di(GOC, 0); }, 1200); } } },
      { ma: 'HT-02', ten: 'Mất kết nối', them: 1,
        ghi: ['Căn cứ: thông điệp [MSG-ERR-SYS-002]. Hiện khi không tải được dữ liệu của màn.', 'Nút «Thử lại» bổ sung cho mobile: tải lại màn đang mở.'],
        ve: function () { return MB.thayThan(GOC, matKetNoi()); },
        bam: BAM.concat([['.mat-mang .btn', 'Thử lại', function () { MB.tt.thuLai = 1; MB.di('HT-01', 0); }, '«Thử lại»', 'HT-01 Đang tải dữ liệu, sau đó về Yêu cầu hỗ trợ']]) }
    ]
  });
})();
