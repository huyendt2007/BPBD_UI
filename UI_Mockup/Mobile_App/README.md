# Bản dựng thử ứng dụng Mobile phân hệ Biện pháp bảo đảm

Thư mục này chứa giao diện dựng thử (prototype) của **2 ứng dụng Mobile** tách riêng theo người dùng (chốt ngày 21/12/2026):

| Ứng dụng | Người dùng | Trang xem |
|---|---|---|
| Ứng dụng Khách hàng | Cá nhân, tổ chức có tài khoản Website khách hàng | [App_Khach_hang/index.html](App_Khach_hang/index.html) |
| Ứng dụng Cán bộ | Đăng ký viên, Cán bộ nghiệp vụ, Cán bộ có thẩm quyền ký, Cán bộ BTNN | [App_Can_bo/index.html](App_Can_bo/index.html) |

Phạm vi lấy theo mục «II. Ứng dụng Mobile» của danh sách UC v4. Các phần UC v4 đề xuất bỏ (II.12, II.25) vẫn được dựng theo yêu cầu ngày 22/12/2026. Một bộ thiết kế dùng cho cả iOS và Android; nút iOS hoặc Android trên trang chỉ đổi cách hiển thị.

## Bắt đầu nhanh cho BA

1. Lấy bản mới nhất từ git (nhánh chung của nhóm), rồi làm trên nhánh của mình.
2. Mở `UI_Mockup/Mobile_App/index.html`, chọn ứng dụng, chọn phần ở danh sách bên trái (hoặc thêm `?phan=II.04` vào đường dẫn). Trang phần ghi sẵn tệp cần sửa, UC, căn cứ và các điểm cần xác nhận.
3. Đọc SRS của chức năng, sau đó mục 3 «Quy tắc bắt buộc» và mục 4 «Hàm dùng chung» của tài liệu này. Quy tắc áp dụng cho mọi phần, mọi BA.
4. Sửa đúng một tệp `phan/<mã phần>_<tên>.js` của phần mình. Tải lại trang là thấy ngay, không phải sửa số phiên bản trong `index.html`.
5. Bấm «Bấm thử» đi hết luồng, rồi bấm «Kiểm tra» trên đầu trang ở cả iOS và Android. Hết lỗi mới đưa lên git, chỉ gồm tệp của phần mình.
6. Thiếu căn cứ trong SRS thì không tự thêm: ghi «Cần BA xác nhận: …» vào `ghi` của màn và vào [Can_BA_xac_nhan.md](Can_BA_xac_nhan.md).

**Có quy định mới áp dụng cho mọi phần** (khách hàng hoặc BA phụ trách chốt) thì ghi vào mục 3 của tài liệu này và đưa lên git để các BA khác cùng dùng.

## 1. Cách tổ chức để nhiều BA sửa cùng lúc

```
Mobile_App/
  index.html                 Trang chọn ứng dụng
  README.md                  Tài liệu này
  Can_BA_xac_nhan.md         Các điểm chưa đủ căn cứ, chờ BA hoặc khách hàng quyết định
  dung_chung/                Khung dùng chung (người phụ trách khung sửa)
    mobile.css               Khung điện thoại, thành phần, chế độ bấm thử
    phong_cach.css           Màu điểm nhấn, lớp phủ hệ thống, trang xem theo phần
    thanh_phan.js            Hàm vẽ thành phần: khung, trường nhập, danh sách, thẻ, nhãn...
    trinh_dien.js            Bộ chạy: đăng ký phần, trang xem, chế độ bấm thử, lớp phủ hệ thống
    anh/                     Ảnh dùng chung (logo Cục, logo VNeID); ảnh mới đặt ở đây, không dẫn ảnh từ trang ngoài
  App_Khach_hang/
    index.html               Nạp khung và từng tệp phần (mỗi phần một dòng script)
    phan/II.01_Xac_thuc.js   Mỗi phần một tệp
    phan/...
  App_Can_bo/
    index.html
    phan/...
```

- **Mỗi BA chỉ sửa tệp `phan/<mã phần>_<tên>.js` của phần mình.** Hai BA không sửa cùng một tệp, nên sửa song song không đè nhau.
- Thư mục `dung_chung/` do một người phụ trách khung sửa. Cần thêm thành phần mới thì báo người phụ trách, không tự sửa.
- `index.html` của ứng dụng chỉ sửa khi thêm phần mới: thêm một dòng `<script>nap('phan/....js');</script>` và mã phần vào `thuTu`. Số phiên bản tệp tự đổi, không sửa tay.
- Xem một phần: mở trang ứng dụng kèm `?phan=II.04`. Xem cả ứng dụng: bỏ tham số. Mở thẳng một màn ở chế độ bấm thử: `?demo=II.04-03`.

Thư mục này đặt trong `UI_Mockup` nên dùng tệp dùng chung, khác quy tắc «trang tự chứa» của các trang Website quản trị do `/tao-ui` sinh. Lý do: nhiều BA cần sửa song song từng phần.

## 2. Viết một phần

Xem phần mẫu [App_Khach_hang/phan/II.01_Xac_thuc.js](App_Khach_hang/phan/II.01_Xac_thuc.js). Khung một tệp phần:

```js
(function () {
  MB.phan({
    ma: 'II.04', ten: 'Đăng ký biện pháp bảo đảm',
    uc: [['UC312', 'Đăng ký mới BPBĐ bằng tài sản là phương tiện giao thông ...'], ...],   // đúng tên trong UC v4
    nguon: ['SRS Đăng ký mới BPBĐ (Dang_ky_moi_BPBD.md, MH01 đến MH05)', 'Website khách hàng: dang_ky_bpbd_main.html'],
    ghi: ['Ghi chú chung của phần, điểm cần BA xác nhận'],
    man: [
      { ma: 'II.04-03', ten: 'Bước 1: Thông tin người đăng ký và thông tin chung', uc: 'UC312, UC316',
        ghi: ['Căn cứ: SRS ... MH01', 'Quy tắc, trường hợp (TH), thông điệp MSG quan trọng'],
        ve: function (tt) { return khung({ nav: nav({ tieuDe: '...', lui: 'Đăng ký' }), body: '...', duoi: btn('Tiếp tục', 'f') }); },
        bam: [
          ['.row', 'Biểu phí đăng ký', function () { MB.bang({ tieuDe: 'Biểu phí đăng ký', noiDung: '...' }); }, '«Biểu phí đăng ký»', 'bảng lệ phí'],
          ['.btn', 'Tiếp tục', 'II.04-04']
        ],
        sau: function (scr, tt) { /* việc làm thêm sau khi vẽ, ví dụ ẩn hiện khối theo ô tích */ },
        cha: 'II.04-01'   // màn quay về khi bấm nút quay lại mà không còn màn trước
      }
    ]
  });
})();
```

- `ma` của màn: `<mã phần>-<số 2 chữ số>`, không trùng. Màn chỉ dùng làm trạng thái phụ, không hiện trên trang xem: thêm `an: true`.
- `bam`: mỗi dòng `[vùng chọn CSS, chữ trên phần tử, đích, nhãn, ghi đích]`.
  - Chữ: `null` mọi phần tử; `'~abc'` có chứa abc; `'*'` mọi phần tử còn lại; thêm `?` ở đầu (`'?~abc'`) khi phần tử chỉ có ở một số trạng thái.
  - Đích: mã màn (`'II.04-03'`), `'lui'` (quay lại) hoặc hàm `function (el, i) {...}`.
- Màn bổ sung riêng cho mobile (không có trên Website): thêm `them: true` và ghi lý do trong `ghi`.
- Phần UC v4 đề xuất bỏ nhưng vẫn dựng: thêm `boTruoc: true` ở phần.

## 3. Quy tắc bắt buộc

1. **Mọi chỗ trông bấm được phải mở màn thật hoặc lớp phủ thật.** Không dùng thông báo nhỏ để thay màn, ví dụ «Mở form Thêm...», «Bản dựng thử chưa có màn...». `MB.bao(...)` chỉ dùng cho kết quả thao tác: «Đã lưu thông tin.», «Đã gửi yêu cầu.».
2. **Trường thông tin theo SRS:** đúng tên trường, đúng bắt buộc (`bb: 1`), đúng mặc định. Danh sách chọn (`ds`) chỉ dùng giá trị ghi trong SRS hoặc danh mục; ghi nguồn bằng `nguon` (chỉ là ghi chú trong mã, không hiện trên màn hình). Không tự thêm giá trị. SRS chỉ tham chiếu danh mục mà không liệt kê giá trị thì để giá trị mẫu hợp lý và ghi tên danh mục trong `ghi` của màn.
2b. **Văn phong trên màn chuẩn mực, không dùng ngôn ngữ nói.** Không dùng «vài», «gõ», «nhé», «xong rồi», «chào mừng bạn!»… Viết theo câu chữ của SRS và văn bản hành chính: «Vui lòng bổ sung thông tin…», «Tạo tài khoản thành công.», «Hệ thống đã gửi…».
2a. **Không hiện mã quy tắc, mã thông báo, mã danh mục trên màn hình điện thoại** ([BR-...], [MSG-...], [DM_...], UCxxx, MHxx). Trên màn hình chỉ hiện nội dung: ví dụ thay «theo [BR-VAL-006]» bằng «Dài từ 8 đến 20 ký tự, có ít nhất 1 chữ hoa...». Thông báo lỗi, thành công hiện đúng câu chữ của thông báo trong SRS, không kèm mã. Mã chỉ ghi trong `ghi` (thuyết minh dưới ảnh) để BA, Dev đối chiếu. Nội dung quy tắc, thông báo tra ở `Tai_lieu_SRS/Tai lieu tong hop/04_Danh_muc_va_Phu_luc.md`.
3. Nút lưu, gửi, tiếp tục gọi `MB.kiem()` trước; thiếu trường bắt buộc thì báo [MSG-ERR-VAL-001] dưới ô (bộ chạy tự làm).
4. Nhãn trạng thái dùng `tag('<đúng tên trạng thái trong SRS>')`; màu tự chọn theo nghĩa.
5. **Mobile gọn, có điểm nhấn, tiện cho người dùng:** form dài chia khối bằng `muc()` hoặc chia bước bằng `buoc()`; danh sách dùng thẻ `hs()` hoặc `theViec()` có vạch màu trạng thái; màn chi tiết mở đầu bằng `theTT()`; số liệu dùng `oSo()`, `cotNgang()`. Không nhồi bảng nhiều cột như Website.
5a. **Form nhiều phần đi tuần tự** (người dùng chốt 22/12/2026): phiếu đăng ký, yêu cầu, hồ sơ có nhiều phần thì mỗi màn một phần, thanh bước `buoc()` ở đầu; thanh nút đáy có «Quay lại» (về phần trước) và «Tiếp tục» (kiểm trường bắt buộc rồi sang phần sau); phần cuối là «Xem lại» rồi nộp. Không làm màn danh sách các phần để người dùng bấm vào từng phần lẻ. Ở màn «Xem lại», nút sửa của một phần mở đúng phần đó, bấm «Tiếp tục» thì đi tiếp theo thứ tự.
5b. **Thanh toán** (người dùng chốt 22/12/2026): màn của ứng dụng chỉ có khối lệ phí (số tiền, mã hồ sơ, loại hình giao dịch) và nút «Hủy và quay lại», «Thanh toán»; bấm thì chuyển sang trang Cổng thanh toán (dùng màn `TT-01`). Không có khối «Phương thức thanh toán» (ngân hàng, ví, mã QR) trên màn của ứng dụng; việc chọn phương thức do Cổng thanh toán hiển thị.
5c. **Ô mật khẩu** mặc định ẩn ký tự, biểu tượng mắt gạch chéo (`fa-eye-slash`); bấm để hiện thì chuyển thành mắt mở. `truong(..., { mk: 1 })` đã làm sẵn.
5d. **Tiêu đề khối không đánh số La Mã** (người dùng chốt 22/12/2026): viết «Căn cứ và nội dung đề xuất», không viết «II. Căn cứ và nội dung đề xuất», dù Website và SRS đánh số khối. Thuyết minh `ghi` vẫn được dẫn «khối II của MH02» để đối chiếu SRS.
5e. **Đăng nhập không có Mã xác nhận** (ảnh mã, captcha) như Website (người dùng chốt 22/12/2026).
5f. **Không đưa ghi chú giải thích lên màn hình** (người dùng chốt 23/12/2026):
    - Không ghi nguồn dữ liệu: «Nguồn: Danh mục …», «Lấy theo thông tin tài khoản đăng nhập.».
    - Không ghi việc hệ thống tự làm: «Hệ thống tự chuyển sang chữ in hoa.», «Đã tự động lưu nháp lúc …», «Tự động tính theo …».
    - Không ghi hướng dẫn thao tác: «Chạm biểu tượng máy ảnh để quét…», «Chọn một dòng để xem chi tiết.».
    - Không đặt dòng chú thích nhỏ dưới ô nhập khi tên trường hoặc chữ gợi ý trong ô đã nêu yêu cầu, nhất là ở khối tài sản bảo đảm. Ý cần thiết thì đưa vào chữ gợi ý, ví dụ «Nhập số hợp đồng hoặc «Không số»».
    - Chỉ giữ: lý do ô bị khóa, quy tắc đặt mật khẩu, dạng mã không nêu được ở chữ gợi ý, định dạng và dung lượng tệp, cảnh báo và hệ quả do SRS quy định, trạng thái dữ liệu.
    - Nội dung bỏ khỏi màn hình ghi ở `ghi` để BA, Dev đối chiếu SRS.
5g. **Khoảng cách và chữ trong ô:** nội dung đầu tiên cách thanh tiêu đề, cách mép bảng trượt ít nhất 6px; không để nhãn, chữ gợi ý, giá trị bị cắt. Chữ gợi ý dài thì viết gọn lại, giữ nguyên tên trường.
5h. **Biểu tượng và chữ của nút, liên kết nằm trên một dòng, căn giữa theo chiều dọc.** Dùng `btn()` hoặc lớp `.lk`, không tự ghép biểu tượng với chữ.
5i. **Thao tác xóa luôn màu đỏ** ở cả hai ứng dụng: nút «Xóa …» nền đỏ nhạt, chữ và biểu tượng đỏ (`btn()` tự đặt kiểu `r`), liên kết và mục menu «Xóa …» chữ đỏ. «Xóa bộ lọc», «Xóa lọc», «Hủy bỏ» giữ màu thường. Nút «Xóa đăng ký» là tên nghiệp vụ nên theo màu của nút chính.
5k. **Tên bước, tên khối đổi theo Loại biện pháp hoặc Loại hợp đồng đã chọn**, ví dụ chọn Thế chấp thì là «Bên thế chấp», «Bên nhận thế chấp». Khi chưa chọn thì dùng tên chung «Bên bảo đảm», «Bên nhận bảo đảm».
5l. **Tra cứu thông tin chủ thể** dùng `MB.traChuThe()`: có ô Loại chủ thể, mặc định theo loại đang chọn trên phiếu và được chọn lại; các ô bên dưới ẩn hiện theo loại như SRS.
5m. **Thông tin không khớp cơ sở dữ liệu** thì cảnh báo và hỏi xác nhận; đồng ý thì vẫn lưu, không chặn. Đây là quy định riêng của ứng dụng di động (người dùng chốt 23/12/2026); SRS và Website giữ nguyên, vẫn chặn lưu với Công dân Việt Nam.
5n. **Dữ liệu giả lập phải đi tiếp được:** nhập giá trị bất kỳ đúng định dạng thì được sang bước sau. Trường hợp lỗi chỉ xảy ra với giá trị quy định sẵn (số kết thúc bằng `0000` và các mẫu ghi trong `ghi`).
5o. **Không tự thêm thông tin ngoài SRS:** trường, giá trị, câu thông báo, điều kiện không có trong SRS, danh mục hoặc Website thì không dựng. SRS và Website khác nhau thì theo SRS; quy tắc riêng của mobile ở mục này thì theo mục này. Mỗi điểm lệch hoặc thiếu ghi ở `ghi` và `Can_BA_xac_nhan.md`.
5p. **Kiểm tra dữ liệu nhập dùng hàm chung** (`MB.kiem`, `MB.baoLoi`, `MB.kiemDai`, `MB.laEmail`, `MB.laSdt`, `MB.laMk`): lỗi hiện ngay dưới ô, câu chữ lấy đúng thông điệp trong SRS.
5q. **Lệ phí lấy theo Loại giao dịch đang thực hiện** từ bảng `BIEU_PHI` (theo Cấu hình biểu phí của Website Quản trị), không lấy số tiền ghi trên trang Website. Tên Trung tâm lấy từ `TRUNG_TAM`.
5r. **Nút xác nhận mang tên của chính thao tác**: «Phê duyệt», «Từ chối», không viết «Xác nhận duyệt», «Xác nhận từ chối».
5s. **Nút thao tác của cả màn luôn cố định cuối màn hình** (người dùng chốt 24/12/2026):
   - Các nút «Lưu», «Gửi…», «Tiếp tục», «Quay lại», «Hủy», «Phê duyệt», «Từ chối», «Thanh toán», «Tìm kiếm»… đặt ở `duoi` của `khung()`, `sheet()`, `MB.bang()`; không đặt trong nội dung cuộn. Nội dung dài tới đâu thanh nút vẫn đứng yên.
   - Nút chính nằm bên phải, nút phụ bên trái. Có nút thứ ba thì cho nằm trọn một hàng dưới: `btn(chu, 't hang', icon)`.
   - Được đặt trong nội dung: nút gắn với một ô hoặc một khối («Chọn tệp», «Chụp ảnh», «Tra cứu», «Liên thông», «Mở khóa chỉnh sửa», «Cấp mã…», «Thay ảnh»), nút trong thẻ hồ sơ, nút của màn Đăng nhập, nút «Thử lại» của màn mất kết nối và nội dung trang của Cổng thanh toán.
   - «Lưu nháp» giữ ở góc phải thanh tiêu đề khi thanh cuối màn đã có «Quay lại» và «Tiếp tục».
5t. **Cỡ chữ, cỡ nút, vùng chạm, độ tương phản** (người dùng chốt 24/12/2026) theo hướng dẫn của Apple, Google và chuẩn WCAG 2.2 mức AA. Các hàm ở mục 4 đã đặt sẵn; BA dùng hàm, không tự ghi cỡ chữ, chiều cao riêng ở phần của mình.

   | Thành phần | iOS | Android |
   |---|---|---|
   | Tiêu đề lớn (màn gốc của tab) | 34, đậm | 28 |
   | Tiêu đề màn | 17, đậm vừa | 22 (tên dài: 18) |
   | Chữ nhập trong ô, chữ nút cuối màn | 17 | 16 (nút: 15) |
   | Tiêu đề khối, tên trường, nội dung dòng | 15 | 15 (tên trường: 14) |
   | Chữ phụ, câu báo lỗi | 13 | 13 |
   | Nhãn trạng thái | 12 | 12 |
   | Nhãn thanh tab | 11 | 12 |
   | Nút cuối màn | cao 50 | cao 48 (nút nổi: 56) |
   | Thanh tab | cao 62, nổi, cách mép 16 | cao 64, cộng vùng vuốt của hệ thống |
   | Ô nhập | cao từ 44 | cao từ 52 |
   | Vùng chạm | 44 × 44 | 48 × 48 |

   - Chữ trên màn không nhỏ hơn 11. Phông chữ Inter (hai Website dùng Arial), đậm 400, 500, 600, 700. Đơn vị là pt trên iOS, sp (chữ) và dp (kích thước) trên Android.
   - Chữ, biểu tượng nhỏ («Lưu nháp», «Sửa», biểu tượng mắt…) giữ hình nhỏ, vùng chạm được nới ra chung quanh; bản dựng thử tự nới bằng `mbVungCham()`, Dev đặt vùng chạm bằng thuộc tính của nền tảng. Hai chỗ bấm sát nhau không đủ chỗ nới thì mỗi chỗ không dưới 28 × 28.
   - Danh sách ô đánh dấu xếp dọc: mỗi dòng cách nhau đủ 44 (iOS), 48 (Android).
   - Độ tương phản của chữ so với nền từ 4,5:1; chữ từ 24 trở lên hoặc chữ đậm từ 19 trở lên từ 3:1. Chữ đỏ dùng `var(--red)`, chữ cam dùng `var(--orange)`; không dùng `#DC2626`, `#D97706` cho chữ.
   - Ứng dụng thật theo cỡ chữ người dùng đặt trong máy; phóng chữ tới 200% không cắt chữ, không chồng nhau.
5u. **Phong cách hiện hành của iOS và Android** (người dùng chốt 24/12/2026). Khung dùng chung đã làm sẵn, BA chỉ khai `tab` và `duoi` ở `khung()`:
   - **iOS:** thanh tab nổi trên nội dung, nền kính mờ; cuộn xuống thì thu còn tab đang mở, cuộn lên hoặc bấm vào thì mở lại. Nền kính chỉ dùng cho thanh tab, không dùng cho thẻ, form, bảng trượt.
   - **Android:** thanh điều hướng cao 64 thay cho 80; tab đang mở có nền bo tròn quanh biểu tượng.
   - **Màn vừa có nút của cả màn vừa có thanh tab:** nút thành nút nổi ở góc phải, phía trên thanh tab, vẫn cố định khi cuộn. Khi cuộn xuống, Android thu nút còn biểu tượng, iOS hạ nút xuống ngang hàng thanh tab. Nút này phải có biểu tượng: `btn(chu, 'f', icon)`. Mỗi màn chỉ một nút nổi.
   - **Đang tải:** `dangTai()` hiện khung chờ có hình dạng giống nội dung, không dùng vòng xoay giữa màn trống. **Mất kết nối:** `matKetNoi()` hiện câu của [MSG-ERR-SYS-002] và nút «Thử lại». Hai trạng thái áp dụng cho mọi màn đọc dữ liệu từ hệ thống, màn mẫu ở phần HT; không dựng lại ở từng phần.
   - **Chờ ngắn dưới 5 giây** (chuyển sang Cổng thanh toán, kết xuất tệp): `dangCho(co)`, iOS là vòng xoay, Android là hình đổi dạng. Tải cả màn thì dùng khung chờ `dangTai()`.
   - **Kéo xuống để làm mới:** màn danh sách (có từ 2 thẻ `hs()`, `theViec()`, không có ô nhập, không có thanh bước) tự có. Màn khác muốn bật thì khai `lamMoi: 1`, muốn tắt thì khai `lamMoi: 0` ở màn.
   - **Tiêu đề nhóm** viết hoa chữ đầu, không viết hoa toàn bộ: «Dịch vụ», không viết «DỊCH VỤ».
   - **Bảng hành động** `MB.hanhDong()`: iOS mở ngay cạnh nút vừa bấm, chạm ra ngoài để đóng, không có dòng «Hủy»; Android trượt từ đáy lên. Mỗi dòng khai kèm biểu tượng.
   - **Bảng trượt trên iOS:** bảng thấp (danh sách chọn, lịch, bộ lọc ngắn) cách mép màn 8, góc bo 38; bảng mở gần hết màn (`top` từ 120 trở lại) thì sát mép.
   - **Nút phân đoạn trên Android** là nhóm nút liền nhau, nút đang chọn bo tròn và tô màu. Vẫn dùng `seg()`.
   - Máy bật «Giảm độ trong suốt» thì thanh tab dùng nền đặc; máy bật «Giảm chuyển động» thì bỏ hiệu ứng thu gọn, khung chờ đứng yên.
6. Được thêm chức năng hay có trên điện thoại nếu giúp người dùng thuận tiện (quét mã QR căn cước, chụp ảnh giấy tờ, thông báo đẩy, đăng nhập nhanh...), đánh dấu `them: true`.
7. Dữ liệu mẫu như thật và thống nhất trong phần (tên người, mã hồ sơ, số đăng ký); ngày quanh 22/12/2026. Không dùng chữ «test», «AUTOTEST».
8. `ghi` của mỗi màn viết ngắn: căn cứ (màn MH nào của SRS), quy tắc chính, các trường hợp (TH) và thông điệp (MSG) quan trọng, điểm khác Website.
9. Không có lỗi trong bảng «Cần BA bổ sung» của chế độ bấm thử; chạy `MB.kiemTatCa()` trong cửa sổ Console phải không còn lỗi của phần mình, gồm cả ghi chú không được hiện, chữ bị cắt, nội dung sát thanh tiêu đề và nút thao tác chưa nằm ở cuối màn hình.

## 4. Hàm dùng chung

**Vẽ (thanh_phan.js):**

| Hàm | Dùng để |
|---|---|
| `khung({ nav, dau, body, duoi, tab, phu })` | Khung một màn: dải màu đầu trang, thân, thanh nút đáy, thanh tab (`tab: 0..4` là tab đang chọn) |
| `nav({ tieuDe, lui, lon, phai, phu })` | Thanh tiêu đề. `lon: 1` cho màn gốc của tab; `phai` nút bên phải (`ni('fa-plus')`, `nutLoc()`, `nutChiaSe()`); `phu` dòng phụ |
| `truong(nhan, giaTri, { bb, ph, ds, nguon, ngay, mk, so, quet, tim, chiDoc, cao, goiY })` | Trường nhập. `ds` danh sách chọn, `ngay` chọn ngày, `mk` mật khẩu, `quet` quét mã, `cao` nhiều dòng; `chiDoc` ô bị khóa: nền xám nhạt ở cả hai nền tảng, Android có thêm viền mảnh; `nguon` chỉ là ghi chú trong mã; `goiY` chỉ dùng theo quy tắc 5f |
| `muc(chu, icon)`, `ghiNho(chu)`, `oTich(chu, on)`, `gat(on)` | Tiêu đề khối, ô ghi chú, ô đánh dấu, công tắc |
| `TRUNG_TAM`, `BIEU_PHI`, `mucPhi(loai, soLuong)` | Tên ba Trung tâm Đăng ký và mức phí theo Cấu hình biểu phí, dùng cho mọi phần. Không gõ lại tên Trung tâm, số tiền lệ phí ở từng phần; đổi mức phí chỉ sửa ở `BIEU_PHI` |
| `oThoiDiem({ gio, phut, ngay, thang, nam })` | Năm ô Giờ, Phút, Ngày, Tháng, Năm của khối Chứng khoán; kiểm bằng `MB.kiemThoiDiem(vung, 20261222)` |
| `oDiaBan({ qg, tinh, xa, dm, bb, anXa })` | Bộ ô Quốc gia, Tỉnh/Thành phố, Phường/Xã; gọi `MB.noiDiaBan(scr, nhanQg, dm)` ở `sau` để ba ô nối nhau |
| `seg([...], i)`, `chips([...], i)`, `tim(chu)` | Nút phân đoạn, nút lọc nhanh, ô tìm (tự lọc thẻ, dòng trên màn, có biểu tượng xóa từ khóa). Thẻ, dòng có `data-tim` thì tìm theo nội dung đó; ô có `data-rieng` thì phần tự lọc |
| `nhom(dau, [dong(...)], cuoi)`, `dong({ ic, mau, chu, phu, gt, so, chev })`, `kv(ten, giaTri)` | Nhóm dòng kiểu iOS, một dòng, dòng tên và giá trị |
| `hs({ ma, loai, ben, tg, tt, nut })`, `theViec({ ma, tieu, phu, tt })`, `theTienDo({ ten, han, pt, tt })` | Thẻ hồ sơ, thẻ việc, thẻ tiến độ có vạch màu trạng thái |
| `theTT({ tt, ma, phu, ic })`, `canh({ ic, tieu, phu })` | Thẻ trạng thái đầu màn chi tiết, thẻ nhắc việc màu vàng |
| `khoiTep(ds, nhan, { bb, ghi, chiXem })`, `dongTep([ten, dungLuong], xoa)` | Khối tài liệu đính kèm (tự có Chọn tệp, Chụp ảnh, xem, xóa) |
| `oSo([[nhan, so, mau]])`, `cotNgang(tieuDe, [[nhan, so]])`, `kyBaoCao(i, ky)` | Ô số, biểu đồ cột ngang, chọn kỳ báo cáo |
| `buoc([...], i)`, `luoi([[icon, chu, mau]])`, `tag(chu)`, `btn(chu, 'f'|'t'|'r', icon)` | Thanh bước, lưới chức năng, nhãn trạng thái, nút |
| `icSinhTrac()`, `tenSinhTrac()`, `nutSinhTrac()` | Đăng nhập nhanh: biểu tượng (`fa-faceid` trên iOS, `fa-fingerprint` trên Android), tên nút và nút «Đăng nhập bằng Face ID» hoặc «Đăng nhập bằng vân tay». Biểu tượng Face ID dùng lớp `fa-faceid` (Font Awesome không có), không dùng `fa-face-smile` |
| `sheet({ tieuDe, noiDung, duoi })`, `hopXacNhan(tieuDe, loi, nut)`, `phuLen(nen, lop)` | Vẽ sẵn bảng trượt, hộp xác nhận đè lên một màn (dùng cho màn tĩnh) |

**Thao tác (trinh_dien.js):**

| Hàm | Dùng để |
|---|---|
| `MB.di(ma)`, `MB.lui()`, `MB.nhay(ma)`, `MB.ve()` | Sang màn, quay lại, nhảy thẳng, vẽ lại màn đang mở |
| `MB.tt` | Trạng thái trong lúc bấm thử (giữ qua các màn, xóa khi «Làm lại») |
| `MB.kiem()`, `MB.giaTri(nhan)` | Kiểm trường bắt buộc; đọc giá trị ô theo nhãn |
| `MB.baoLoi(nhan, chu, vung)` | Báo lỗi dưới ô có nhãn `nhan`, đưa con trỏ vào ô |
| `MB.kiemDai([[nhan, soKyTu], ...], vung)` | Kiểm độ dài tối đa của nhiều ô |
| `MB.laEmail(s)`, `MB.laSdt(s)`, `MB.laMk(s)` | Đúng định dạng email, số điện thoại, mật khẩu theo quy tắc chung của SRS |
| `MB.xoaGt(ma)` | Xóa giá trị đã nhập của một màn (bỏ trống là màn đang mở); gọi trước `MB.ve()` khi mã tự đổi dữ liệu |
| `MB.boDau(s)` | Bỏ dấu, chuyển chữ thường để so khớp khi tìm kiếm |
| `MB.traChuThe({ ds, lct, tim, chon })` | Bảng «Tra cứu thông tin chủ thể» (quy tắc 5l) |
| `MB.bao(chu)` | Thông báo kết quả ngắn (chỉ cho kết quả) |
| `MB.hoi(tieuDe, loi, [[chu, 'dam'|'do', ham]])` | Hộp xác nhận |
| `MB.bang({ tieuDe, noiDung, duoi, bam, sau })` | Bảng trượt tự dựng (ví dụ bộ lọc, phân công) |
| `dangCho(co)` | Chỉ báo chờ ngắn dưới 5 giây, đặt trong nội dung màn hoặc bảng thông báo; `co` là cỡ, mặc định 34 |
| `MB.hanhDong(tieuDe, [[chu, icon, ham, 'do']])` | Bảng hành động (menu ⋯). iOS tự mở cạnh nút vừa bấm, Android trượt từ đáy (quy tắc 5u) |
| `MB.chonTep(cb)`, `MB.chupAnh(cb)`, `MB.xemTep(ten, { tieuDe, ky, trang })`, `MB.chiaSe(ten)` | Chọn tệp, chụp ảnh, xem tệp toàn màn (số trang, thu nhỏ, phóng to, vừa khít, xoay), chia sẻ, tải về, in |
| `MB.phatMedia([ten, dungLuong, thoiLuong])` | Phát video, âm thanh (.mp3) hướng dẫn: phát, tạm dừng, tua, tắt tiếng, toàn màn hình |
| `MB.quet(cb, { tieuDe, ghi, giaTri })`, `MB.goi(so, ten)`, `MB.sinhTrac(cb)` | Quét mã bằng camera, gọi điện, xác thực Face ID hoặc vân tay |
| `MB.veMan(ma, tt)`, `MB.dangXuat()` | Vẽ một màn khác làm nền; đăng xuất |
| `MB.thayThan(ma, dangTai(so))`, `MB.thayThan(ma, matKetNoi())` | Vẽ một màn ở trạng thái đang tải (`so`: số thẻ khung chờ) hoặc mất kết nối |

Danh sách chọn, lịch, công tắc, ô đánh dấu, nút phân đoạn, ô tìm, khối tệp tự có thao tác; khi đổi giá trị chúng phát sự kiện `mb-doi` để `sau` bắt và ẩn hiện khối.

**Phiếu kê khai dùng lại (App_Khach_hang/phan/II.04_Dang_ky_BPBD.js):** `MB.phieuDK` cho các phần có danh sách Bên bảo đảm, Bên nhận bảo đảm giống phiếu Đăng ký mới (hiện II.09 đang dùng). Gồm `moi(tieuDe)` tạo phiếu, `theBen(b, i, 'bb'|'nb')` thẻ một bên, `diaChi(b)`, `ve`, `sau`, `bam` của form kê khai, `luu(xong)`. Đặt `MB.tt.dkCho = <phiếu>` và `MB.tt.dkBen = { loai, i }` rồi mở `II.04-05`. BA sửa II.04 cần thử lại II.09.

## 5. Màn đích dùng chung giữa các phần

Các phần nối với nhau qua các mã màn sau. Không đổi mã các màn này.

**Ứng dụng Khách hàng** (thanh tab: Trang chủ `II.03-01`, Đăng ký `II.04-01`, Hồ sơ `II.10-01`, Tra cứu `II.11-01`, Cá nhân `II.02-01`):

| Mã | Màn | Phần |
|---|---|---|
| II.01-01, II.01-08, II.01-09, II.01-10 | Đăng nhập; Đổi mật khẩu; Đăng nhập nhanh; Xác nhận đăng xuất | II.01 |
| II.02-01 | Cá nhân (gốc tab) | II.02 |
| II.03-01, II.03-02, II.03-03 | Trang chủ; Thông tin liên kết; Thông báo | II.03 |
| II.04-01 | Đăng ký (gốc tab: mọi dịch vụ); «Đăng ký biện pháp bảo đảm mới» mở thẳng phiếu II.04-03 | II.04 |
| II.05-01, II.06-01 | Bắt đầu Đăng ký thay đổi; Bắt đầu Xóa đăng ký | II.05, II.06 |
| II.07-01, II.08-01, II.09-01 | Bắt đầu Yêu cầu cung cấp thông tin; Yêu cầu cấp bản sao; Thông báo xử lý tài sản | II.07 đến II.09 |
| TT-01 | Thanh toán trực tuyến | TT |
| II.10-01, II.10-02, II.10-06, II.10-07 | Hồ sơ của tôi (gốc tab); Chi tiết hồ sơ; Chi tiết yêu cầu cung cấp thông tin; Chi tiết yêu cầu cung cấp bản sao | II.10 |
| II.11-01 | Tra cứu (gốc tab, dùng được cả khi chưa đăng nhập) | II.11 |
| II.20-01, II.22-01, II.23-01 | Yêu cầu hỗ trợ; Hỏi đáp; Văn bản QPPL | II.20, II.22, II.23 |
| II.20-07, II.20-08 | Hỗ trợ khách hàng (đã đăng nhập); Hỗ trợ khách vãng lai (`MB.tt.khach = 1`) | II.20 |
| HT-01, HT-02 | Đang tải dữ liệu; Mất kết nối | HT |

Trạng thái chung trong `MB.tt`:
- `MB.tt.hoSo = { ma, loai, tt, soDK, ngay }`: hồ sơ đang xem, đặt trước khi sang `II.10-02`.
- `MB.tt.hoSoGoc = { ma, soDK, loai, ts }`: hồ sơ gốc, đặt trước khi sang `II.05-01`, `II.06-01` hoặc thay đổi, xóa thông báo xử lý tài sản.
- `MB.tt.thanhToan = { loai, ma, phi, sau, moi, mien, chiTiet, soDK, pin }`: đặt trước khi sang `TT-01`; `sau` là màn mở khi bấm «Xem hồ sơ» sau thanh toán; `moi: 1` hồ sơ vừa gửi (có «Thanh toán sau»); `mien: 1` miễn nộp phí; `chiTiet: [[nhãn, giá trị]]` thông tin chi tiết khoản phí; `soDK`, `pin` chỉ hiện sau khi thanh toán thành công.
- `MB.tt.loc10 = { seg, tt }`: danh sách và trạng thái mở sẵn của `II.10-01` (`seg` 0 Phiếu đăng ký, 1 Bản sao, 2 Cung cấp thông tin).
- `MB.kho.cauHoi` (II.22), `MB.kho.vanBan` (II.23): danh sách câu hỏi thường gặp, văn bản để phần khác đọc.
- `MB.tt.sauDangNhap = '<mã màn>'`: màn cần mở ngay sau khi đăng nhập xong (ví dụ khách đang tra cứu bấm chức năng cần đăng nhập); không đặt thì vào Trang chủ.
- `MB.tt.khach = 1`: người dùng chưa đăng nhập (mở «Tra cứu thông tin» từ màn đăng nhập). Màn `II.11-01` khi đó không có thanh tab, nút quay lại về Đăng nhập.

**Ứng dụng Cán bộ** (thanh tab: Trang chủ `TC-01`, Hỗ trợ KH `II.21-01`, Nghiệp vụ `TC-04`, Báo cáo `II.24-01`, Cá nhân `TC-03`):

| Mã | Màn | Phần |
|---|---|---|
| II.01-01, II.01-0x | Đăng nhập cán bộ; Đổi mật khẩu; Xác nhận đăng xuất | II.01 |
| TC-01, TC-02, TC-03, TC-04 | Trang chủ; Thông báo; Cá nhân; Nghiệp vụ (lối vào II.12 đến II.19) | TC |
| II.21-01 | Yêu cầu hỗ trợ của khách hàng (gốc tab) | II.21 |
| II.12-01 đến II.19-01 | Lối vào từng nhóm nghiệp vụ | II.12 đến II.19 |
| II.24-01 | Báo cáo (gốc tab: chọn Biện pháp bảo đảm hoặc Bồi thường nhà nước) | II.24 |
| II.25-01 | Danh sách báo cáo quản lý Bồi thường nhà nước | II.25 |
| HT-01, HT-02 | Đang tải dữ liệu; Mất kết nối | HT |

Các điểm «Cần BA xác nhận» ghi trong `ghi` của phần, màn được gom vào tệp [Can_BA_xac_nhan.md](Can_BA_xac_nhan.md). Trả lời xong thì sửa tệp phần và xóa ghi chú tương ứng.

## 6. Kiểm tra

- Nút «Kiểm tra» trên đầu trang: kiểm mọi màn của phần đang mở (hoặc cả ứng dụng), liệt kê từng màn cần sửa bằng lời; bấm mã màn để mở. Chạy ở cả iOS và Android, kết quả phải là «Không có lỗi».
- Mở trang ứng dụng, bấm «Bấm thử» ở một màn, đi hết các luồng của phần. Bảng bên phải ghi «Cần BA bổ sung» khi còn chỗ chưa gắn thao tác, màn đích chưa có, hoặc trên màn còn hiện mã [BR-...], [MSG-...], [DM_...], UCxxx, MHxx.
- Cửa sổ Console: `MB.kiemTatCa()` (cả ứng dụng) hoặc `MB.kiemTatCa('II.07')` (một phần) trả danh sách lỗi như nút «Kiểm tra» (khóa `chua`, `khongKhop`, `dichSai`, `tran`, `loiVe`, `maTrenMan`, `ghiCam` ghi chú không được hiện, `catChu` chữ bị cắt, `satDau` nội dung sát thanh tiêu đề, `nutNgoai` nút thao tác của cả màn chưa nằm ở thanh nút cuối màn, `khoiAn` lỗi tràn hoặc cắt chữ ở các khối chỉ hiện theo lựa chọn). Thân màn chủ ý phủ kín thì đặt `data-sat="1"`.
