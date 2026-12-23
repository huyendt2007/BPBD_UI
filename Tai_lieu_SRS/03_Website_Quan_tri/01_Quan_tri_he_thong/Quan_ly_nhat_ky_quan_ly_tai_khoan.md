#### 4.3.1.29. Quản lý nhật ký quản lý tài khoản

<a id="nkqltk-muc-dich" name="nkqltk-muc-dich"></a>
##### 4.3.1.29.1. Mục đích

Cho phép người dùng tra cứu các thao tác tạo, cập nhật, khóa, mở khóa, đóng, xóa, đặt lại mật khẩu và thay đổi nhóm người dùng đã thực hiện trên tài khoản cán bộ và tài khoản khách hàng, để kiểm soát việc quản lý tài khoản trên hệ thống.

- Màn hình phục vụ:
  + Tra cứu nhật ký theo tài khoản tác động, người thực hiện, loại thao tác, loại tài khoản và khoảng thời gian.
  + Xem chi tiết một thao tác, gồm nội dung thay đổi theo từng trường dữ liệu.
  + Mở lịch sử thay đổi có cùng mã truy vết.
  + Kết xuất danh sách ra Excel.
- Màn hình chỉ hiển thị dữ liệu (Read-only), không có thao tác thêm mới, sửa, xóa nhật ký.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý nhật ký quản lý tài khoản - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-nhat-ky-tai-khoan).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).

<a id="nkqltk-quy-tac-chung" name="nkqltk-quy-tac-chung"></a>
*c. Quy tắc chung*

1. Nguồn dữ liệu:
   - Hệ thống tự ghi 01 bản ghi nhật ký mỗi lần thực hiện 01 thao tác quản lý tài khoản trên tài khoản cán bộ hoặc tài khoản khách hàng, kể cả thao tác không thành công.
   - Mỗi bản ghi gồm thời điểm, loại thao tác, loại tài khoản, tài khoản tác động, người thực hiện, địa chỉ IP, mã đối tượng, mã truy vết, kết quả, mã lỗi và nội dung thay đổi.
   - Người dùng không thêm mới, sửa hoặc xóa được nhật ký trên màn hình.
2. <a id="nkqltk-loai-thao-tac" name="nkqltk-loai-thao-tac"></a>Loại thao tác: gồm 10 loại, mỗi loại hiển thị bằng nhãn màu riêng:
   - `Tạo tài khoản`: nhãn xanh lá.
   - `Cập nhật`: nhãn xanh dương.
   - `Xóa tài khoản`: nhãn đỏ.
   - `Khóa tài khoản`: nhãn cam.
   - `Mở khóa tài khoản`: nhãn xanh ngọc.
   - `Đóng tài khoản`: nhãn đỏ.
   - `Đặt lại mật khẩu`: nhãn tím.
   - `Yêu cầu đổi mật khẩu`: nhãn tím.
   - `Thêm vào nhóm người dùng`: nhãn xanh lam đậm.
   - `Gỡ khỏi nhóm người dùng`: nhãn xanh lam đậm.
3. Kết quả: gồm `Thành công` và `Thất bại`. Thao tác `Thất bại` có `Mã lỗi` do hệ thống ghi nhận.
4. Người thực hiện: thao tác do hệ thống tự thực hiện, không có người thực hiện, thì Hệ thống hiển thị `Hệ thống` thay cho người thực hiện.
5. Nội dung thay đổi:
   - Hệ thống ghi giá trị trước và giá trị sau của các trường dữ liệu bị thao tác tác động.
   - Hệ thống không ghi giá trị mật khẩu vào nhật ký.
6. Mã truy vết: các bản ghi nhật ký, lời gọi API và thao tác ghi dữ liệu phát sinh trong cùng 01 yêu cầu có cùng mã truy vết, theo [Mã truy vết - Quy tắc chung - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_loi.md#nkl-ma-truy-vet).
7. Phạm vi dữ liệu (đề xuất): danh sách hiển thị nhật ký của toàn hệ thống, không giới hạn theo đơn vị của người dùng.
8. Menu: `Quản trị hệ thống` > `Nhật ký và sao lưu` > `Quản lý nhật ký quản lý tài khoản`.
9. Thông báo: Hệ thống hiển thị thông báo tại dải thông báo đầu màn hình, không dùng Toast.
10. Lưới và phân trang: theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach) và [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang).

---

<a id="nkqltk-mh01" name="nkqltk-mh01"></a>
##### 4.3.1.29.2. MH01 - Màn hình Danh sách nhật ký quản lý tài khoản

###### 4.3.1.29.2.1. Màn hình

![MH01 - Màn hình Danh sách nhật ký quản lý tài khoản](images/NKQLTK_MH01_Danh_sach.png)

###### 4.3.1.29.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý nhật ký quản lý tài khoản` | Control UI: Page Header.<br>- Hiển thị đúng tên mục Menu. |
| Dòng mô tả màn hình | String(255) | - | `Thao tác tạo, sửa, khóa, mở khóa, đặt lại mật khẩu, xóa tài khoản cán bộ và khách hàng - chỉ đọc` | Control UI: Label.<br>- Chữ nhỏ, màu xám, ngay dưới tiêu đề màn hình. |
| Dải thông báo | String(500) | - | Ẩn | Control UI: Alert.<br>- Đặt đầu màn hình, trên khối lọc.<br>- Hiển thị kết quả `Kết xuất Excel`.<br>- Có nút đóng ở bên phải dải. |
| **I. Khối Lọc, tìm kiếm thông tin** | - | - | - | Control UI: Section.<br>- Các ô lọc xếp lưới 04 cột.<br>- Mỗi ô lọc một tiêu chí; các tiêu chí có dữ liệu kết hợp theo điều kiện AND.<br>- Ô nhập chữ tìm gần đúng, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Thu gọn / Mở rộng | - | - | `Thu gọn` | Control UI: Button.<br>- Đặt ở góc trên bên phải khối lọc.<br>- Khối đang mở: nhãn `Thu gọn`, icon mũi tên lên.<br>- Khối đang thu gọn: khối chỉ còn dòng `Bộ lọc tìm kiếm` có icon phễu ở bên trái và nút `Mở rộng`, icon mũi tên xuống, ở bên phải. |
| Tài khoản tác động | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Tên đăng nhập, họ tên hoặc tên tổ chức`.<br>- Tìm gần đúng theo tên đăng nhập, họ và tên hoặc tên tổ chức của tài khoản bị thao tác. |
| Người thực hiện | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Tên đăng nhập người thao tác`.<br>- Tìm gần đúng theo tên đăng nhập của người thực hiện. |
| Loại thao tác | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và 10 loại thao tác theo [Loại thao tác - Quy tắc chung - Quản lý nhật ký quản lý tài khoản - Quản trị hệ thống (Website Quản trị)](#nkqltk-loai-thao-tac), theo đúng thứ tự tại quy tắc.<br>- Lọc chính xác. |
| Loại tài khoản | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `Cán bộ`<br>+ `Khách hàng`<br>- Lọc chính xác. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc bản ghi có `Thời điểm` từ 00:00 của ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc bản ghi có `Thời điểm` đến hết ngày này. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Danh sách nhật ký quản lý tài khoản** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề lưới; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Tải trang 1 khi mở màn hình.<br>- Sắp xếp theo `Thời điểm` giảm dần.<br>- Bảng rộng hơn khung thì cuộn ngang; cột `Thao tác` luôn cố định ở bên phải.<br>- Rê chuột lên một dòng: con trỏ chuột đổi thành bàn tay.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| Kết xuất Excel | - | - | - | Control UI: Button.<br>- Icon tệp Excel màu xanh lá.<br>- Đặt trên lưới, căn phải.<br>- Chỉ hiển thị khi người dùng được phân quyền `Kết xuất Excel nhật ký quản lý tài khoản`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm thực hiện thao tác, định dạng `dd/mm/yyyy HH:mm`. |
| Loại thao tác | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Nhãn căn giữa ô, màu theo [Loại thao tác - Quy tắc chung - Quản lý nhật ký quản lý tài khoản - Quản trị hệ thống (Website Quản trị)](#nkqltk-loai-thao-tac). |
| Loại tài khoản | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- `Cán bộ` hoặc `Khách hàng`. |
| Tài khoản tác động | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên đăng nhập của tài khoản bị thao tác.<br>- Nội dung dài xuống dòng tại bất kỳ ký tự nào. |
| Người thực hiện | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là họ và tên của người thực hiện.<br>- Dòng dưới, chữ nhỏ màu xám, là tên đăng nhập của người thực hiện.<br>- Tài khoản chưa khai báo họ và tên: chỉ hiển thị tên đăng nhập.<br>- Không có người thực hiện: hiển thị `Hệ thống` màu xám. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Không có địa chỉ IP: hiển thị `—`. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Font monospace, rộng tối đa 130px; mã dài hơn bị cắt bằng dấu `…`, rê chuột hiển thị Tooltip mã đầy đủ. |
| Kết quả | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Nhãn căn giữa ô.<br>- `Thành công`: nền xanh lá nhạt, chữ xanh lá.<br>- `Thất bại`: nền đỏ nhạt, chữ đỏ. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định bên phải lưới, rộng cố định, nút trên 01 dòng.<br>- Gồm 01 nút `Xem`: icon mắt, Tooltip `Xem`, luôn hiển thị. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang.<br>- Dòng `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`.<br>- Các nút Trang đầu, Trang trước, số trang, Trang sau, Trang cuối. |

###### 4.3.1.29.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng Click mục menu `Quản lý nhật ký quản lý tài khoản`.<br>- Hệ thống mở màn hình, bộ lọc ở giá trị mặc định, tải trang 1 của danh sách. |
| 2 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại ô `Tài khoản tác động`, `Người thực hiện`. Hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
| | | | **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm. |
| | | | **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`; không tìm kiếm. |
| | | | **TH Hợp lệ**: Hệ thống hiển thị các bản ghi thỏa mãn đồng thời các tiêu chí lọc, đưa về trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, xóa thông báo lỗi dưới các ô, ẩn dải thông báo, rồi tải lại danh sách từ trang 1. |
| 4 | Thu gọn / Mở rộng | Button | - Click `Thu gọn`: Hệ thống thu gọn khối lọc.<br>- Click `Mở rộng`: Hệ thống mở lại khối lọc.<br>- Hệ thống giữ nguyên các giá trị lọc đã nhập. |
| 5 | Xem | Icon button / Row click | - Người dùng Click nút `Xem` hoặc Click một dòng, trừ cột `Thao tác`.<br>- Hệ thống mở [MH02 - Popup Chi tiết thao tác quản lý tài khoản - Quản lý nhật ký quản lý tài khoản - Quản trị hệ thống (Website Quản trị)](#nkqltk-mh02) của bản ghi. |
| 6 | Kết xuất Excel | Button | Người dùng Click `Kết xuất Excel`. Hệ thống xử lý theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel) và theo các trường hợp bên dưới: |
| | | | **TH1 - Không có dữ liệu trả về**: danh sách theo bộ lọc hiện tại không có bản ghi. Hệ thống hiển thị [MSG-WRN-SYS-001] tại dải thông báo; không kết xuất. |
| | | | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Tải tệp `.xlsx` gồm toàn bộ bản ghi theo bộ lọc và sắp xếp hiện tại, không giới hạn theo trang.<br>- Các cột như lưới, trừ cột `Thao tác`; cột `Người thực hiện` ghi `[Họ và tên] ([Tên đăng nhập])`, không có người thực hiện thì ghi `Hệ thống`; cột `Mã truy vết` ghi mã đầy đủ.<br>- Tên tệp: `yyyyMMdd_Nhat_ky_quan_ly_tai_khoan.xlsx`.<br>- Tiêu đề trong tệp: `NHẬT KÝ QUẢN LÝ TÀI KHOẢN`.<br>- Hiển thị [MSG-SUC-SYS-005] tại dải thông báo. |
| 7 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Đổi số dòng hiển thị thì Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |

---

<a id="nkqltk-mh02" name="nkqltk-mh02"></a>
##### 4.3.1.29.3. MH02 - Popup Chi tiết thao tác quản lý tài khoản

###### 4.3.1.29.3.1. Màn hình

![MH02 - Popup Chi tiết thao tác quản lý tài khoản](images/NKQLTK_MH02_Chi_tiet.png)

###### 4.3.1.29.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Chi tiết thao tác quản lý tài khoản` | Control UI: Heading text.<br>- Mở khi người dùng Click nút `Xem` hoặc Click một dòng tại [MH01 - Màn hình Danh sách nhật ký quản lý tài khoản - Quản lý nhật ký quản lý tài khoản - Quản trị hệ thống (Website Quản trị)](#nkqltk-mh01).<br>- Popup rộng tối đa 1280px, cách mép trên khung nhìn 24px; phần thân cuộn được.<br>- Icon đóng ở góc phải tiêu đề. |
| **1. Khối thông tin thao tác** | - | - | - | Control UI: Section.<br>- Bảng cặp Nhãn - Giá trị có viền.<br>- Mỗi dòng 03 cặp Nhãn - Giá trị; trường ghi «cả dòng» chiếm hết dòng.<br>- Ô nhãn nền xám nhạt, chữ xám.<br>- Giá trị trống: `—`. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Loại thao tác | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Tên loại thao tác, không tô màu. |
| Loại tài khoản | Enum(String(20)) | - | Theo bản ghi | Control UI: Label. |
| Tài khoản tác động | String(255) | - | Theo bản ghi | Control UI: Label. |
| Người thực hiện | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị như cột `Người thực hiện` tại MH01. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label. |
| Mã đối tượng | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng, font monospace.<br>- Mã định danh của tài khoản bị thao tác trên hệ thống. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng, font monospace, hiển thị mã đầy đủ.<br>- Ngay sau mã có nút `Sao chép`, icon sao chép, Tooltip `Sao chép`; tiếp theo là liên kết `Xem lịch sử thay đổi cùng mã truy vết`. |
| Kết quả | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu như cột `Kết quả` tại MH01. |
| Mã lỗi | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Mã lỗi khi thao tác `Thất bại`; thao tác `Thành công` hiển thị `—`. |
| **2. Khối Nội dung thay đổi** | List(Object) | - | - | Control UI: Data grid (Read-only).<br>- Tiêu đề khối `Nội dung thay đổi`, chữ đậm, đặt dưới khối thông tin thao tác.<br>- Mỗi trường dữ liệu có trong giá trị trước hoặc giá trị sau là 01 dòng.<br>- Bảng không phân trang.<br>- Thao tác không có nội dung thay đổi: thay cho bảng, hiển thị `—`. |
| Trường dữ liệu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên hiển thị của trường, ví dụ `Số điện thoại`.<br>- Dòng dưới, chữ nhỏ màu xám, là mã trường, ví dụ `phone`.<br>- Trường chưa có tên hiển thị: chỉ hiển thị mã trường. |
| Giá trị trước | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường trước khi thực hiện thao tác; không có giá trị thì `—`. |
| Giá trị sau | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường sau khi thực hiện thao tác; không có giá trị thì `—`. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup, căn phải. |

###### 4.3.1.29.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Sao chép | Icon button | - Hệ thống chép mã truy vết vào bộ nhớ tạm.<br>- Hệ thống hiển thị `Đã sao chép` cạnh nút trong 02 giây. |
| 2 | Xem lịch sử thay đổi cùng mã truy vết | Link | Hệ thống mở [MH01 - Màn hình Danh sách lịch sử thay đổi - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](Quan_ly_lich_su_thay_doi.md#lstd-mh01) trong vùng nội dung, ô `Mã truy vết` điền sẵn mã truy vết của bản ghi, danh sách lọc theo mã đó. |
| 3 | Đóng | Button / Icon | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề, Click vùng nền ngoài popup hoặc nhấn phím Esc. Hệ thống đóng popup, giữ nguyên bộ lọc và trang của MH01. |
