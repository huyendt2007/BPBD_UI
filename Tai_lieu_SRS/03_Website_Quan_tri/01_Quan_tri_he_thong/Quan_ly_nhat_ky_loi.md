#### 4.3.1.28. Quản lý nhật ký lỗi

<a id="nkl-muc-dich" name="nkl-muc-dich"></a>
##### 4.3.1.28.1. Mục đích

Cho phép người dùng tra cứu các lỗi máy chủ phát sinh khi hệ thống hoạt động, xem thông tin chi tiết và stack trace của từng lỗi để truy vết sự cố.

- Màn hình phục vụ:
  + Tra cứu nhật ký lỗi theo mã truy vết, đường dẫn, người dùng, thông điệp lỗi, phân hệ, loại lỗi và khoảng thời gian.
  + Xem chi tiết lỗi, gồm thông tin lỗi và stack trace.
  + Mở nhật ký lời gọi API và lịch sử thay đổi có cùng mã truy vết.
  + Kết xuất danh sách ra Excel.
- Màn hình chỉ hiển thị dữ liệu (Read-only), không có thao tác thêm mới, sửa, xóa nhật ký lỗi.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý nhật ký lỗi - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-nhat-ky-loi).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).

<a id="nkl-quy-tac-chung" name="nkl-quy-tac-chung"></a>
*c. Quy tắc chung*

1. Nguồn dữ liệu:
   - Hệ thống tự ghi 01 bản ghi nhật ký lỗi khi xử lý một yêu cầu hoặc chạy một tiến trình phát sinh lỗi máy chủ (mã HTTP 5xx) hoặc lỗi không được xử lý.
   - Mỗi bản ghi gồm thời điểm, phân hệ, phương thức, đường dẫn, loại lỗi, nguyên nhân gốc, thông điệp lỗi, mã HTTP, người dùng, địa chỉ IP, mã truy vết và stack trace.
   - Người dùng không thêm mới, sửa hoặc xóa được nhật ký lỗi trên màn hình.
2. Che dữ liệu nhạy cảm: Hệ thống che mật khẩu, token và giá trị khóa trong thông điệp lỗi và stack trace ngay khi ghi nhật ký.
3. <a id="nkl-ma-truy-vet" name="nkl-ma-truy-vet"></a>Mã truy vết:
   - Mỗi yêu cầu gửi tới hệ thống có 01 mã truy vết. Lỗi, lời gọi API và các thao tác ghi dữ liệu phát sinh trong cùng yêu cầu có cùng mã truy vết.
   - Người dùng dùng mã truy vết để tra cứu chéo lời gọi API tại [MH01 - Màn hình Danh sách nhật ký hệ thống - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_he_thong.md#nkht-mh01) và thao tác ghi dữ liệu tại [MH01 - Màn hình Danh sách lịch sử thay đổi - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](Quan_ly_lich_su_thay_doi.md#lstd-mh01).
4. Phạm vi dữ liệu (đề xuất): danh sách hiển thị nhật ký lỗi của toàn hệ thống, không giới hạn theo đơn vị của người dùng.
5. Menu: `Quản trị hệ thống` > `Nhật ký và sao lưu` > `Quản lý nhật ký lỗi`.
6. Thông báo: Hệ thống hiển thị thông báo tại dải thông báo đầu màn hình, không dùng Toast.
7. Lưới và phân trang: theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach) và [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang).

---

<a id="nkl-mh01" name="nkl-mh01"></a>
##### 4.3.1.28.2. MH01 - Màn hình Danh sách nhật ký lỗi

###### 4.3.1.28.2.1. Màn hình

![MH01 - Màn hình Danh sách nhật ký lỗi](images/NKL_MH01_Danh_sach.png)

###### 4.3.1.28.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý nhật ký lỗi` | Control UI: Page Header.<br>- Hiển thị đúng tên mục Menu. |
| Dòng mô tả màn hình | String(255) | - | `Lỗi máy chủ phát sinh khi hoạt động (5xx, lỗi không bắt) - chỉ đọc, dùng để truy sự cố` | Control UI: Label.<br>- Chữ nhỏ, màu xám, ngay dưới tiêu đề màn hình. |
| Dải thông báo | String(500) | - | Ẩn | Control UI: Alert.<br>- Đặt đầu màn hình, trên khối lọc.<br>- Hiển thị kết quả `Kết xuất Excel`.<br>- Có nút đóng ở bên phải dải. |
| **I. Khối Lọc, tìm kiếm thông tin** | - | - | - | Control UI: Section.<br>- Các ô lọc xếp lưới 04 cột.<br>- Mỗi ô lọc một tiêu chí; các tiêu chí có dữ liệu kết hợp theo điều kiện AND.<br>- Ô nhập chữ tìm gần đúng, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Thu gọn / Mở rộng | - | - | `Thu gọn` | Control UI: Button.<br>- Đặt ở góc trên bên phải khối lọc.<br>- Khối đang mở: nhãn `Thu gọn`, icon mũi tên lên.<br>- Khối đang thu gọn: khối chỉ còn dòng `Bộ lọc tìm kiếm` có icon phễu ở bên trái và nút `Mở rộng`, icon mũi tên xuống, ở bên phải. |
| Mã truy vết | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã truy vết`.<br>- Tìm gần đúng theo `Mã truy vết` của bản ghi.<br>- Mở màn hình kèm mã truy vết (từ cột `Mã truy vết` hoặc từ màn hình khác): ô điền sẵn mã đó. |
| Đường dẫn | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập đường dẫn, ví dụ /api/admin/accounts`.<br>- Tìm gần đúng theo `Đường dẫn` của bản ghi. |
| Người dùng | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đăng nhập`.<br>- Tìm gần đúng theo tên đăng nhập của người dùng gửi yêu cầu. |
| Thông điệp lỗi | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập nội dung thông điệp lỗi`.<br>- Tìm gần đúng theo `Thông điệp lỗi` của bản ghi. |
| Phân hệ | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `PORTAL`<br>+ `ADMIN`<br>+ `MOBILE`<br>+ `EXTERNAL`<br>+ `BATCH`<br>- Lọc chính xác theo `Phân hệ` của bản ghi. |
| Loại lỗi | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Tên lớp lỗi, ví dụ SQLException`.<br>- Tìm gần đúng theo tên đầy đủ của lớp lỗi. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc bản ghi có `Thời điểm` từ 00:00 của ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc bản ghi có `Thời điểm` đến hết ngày này. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Danh sách nhật ký lỗi** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề lưới; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Tải trang 1 khi mở màn hình.<br>- Sắp xếp theo `Thời điểm` giảm dần.<br>- Bảng rộng hơn khung thì cuộn ngang; cột `Thao tác` luôn cố định ở bên phải.<br>- Rê chuột lên một dòng: con trỏ chuột đổi thành bàn tay.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| Kết xuất Excel | - | - | - | Control UI: Button.<br>- Icon tệp Excel màu xanh lá.<br>- Đặt trên lưới, căn phải.<br>- Chỉ hiển thị khi người dùng được phân quyền `Kết xuất Excel nhật ký lỗi`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm phát sinh lỗi, định dạng `dd/mm/yyyy HH:mm`. |
| Phân hệ | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị của ô lọc `Phân hệ`, trừ `Tất cả`. |
| Phương thức | String(10) | - | Theo bản ghi | Control UI: Label.<br>- Phương thức HTTP của yêu cầu, ví dụ `GET`, `POST`, `PUT`, `DELETE`.<br>- Lỗi phát sinh trong tiến trình, không có phương thức: hiển thị `—`. |
| Đường dẫn | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Đường dẫn của yêu cầu; lỗi phát sinh trong tiến trình thì là tên tiến trình.<br>- Đường dẫn dài xuống dòng tại bất kỳ ký tự nào. |
| Loại lỗi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên ngắn của lớp lỗi, ví dụ `NullPointerException`.<br>- Dòng dưới, chữ nhỏ màu xám, là tên đầy đủ của lớp lỗi, ví dụ `java.lang.NullPointerException`. |
| Thông điệp lỗi | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị tối đa 03 dòng; nội dung dài hơn bị cắt bằng dấu `…`, rê chuột hiển thị Tooltip nội dung đầy đủ.<br>- Không có thông điệp: hiển thị `—` màu xám. |
| Mã HTTP | Integer(3) | - | Theo bản ghi | Control UI: Badge.<br>- Nhãn căn giữa ô.<br>- Mã từ 500 trở lên: nền đỏ nhạt, chữ đỏ.<br>- Mã nhỏ hơn 500: nền cam nhạt, chữ cam.<br>- Không có mã HTTP: hiển thị `—`. |
| Người dùng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên đăng nhập của người dùng gửi yêu cầu.<br>- Yêu cầu chưa đăng nhập: hiển thị `anonymousUser`.<br>- Lỗi phát sinh trong tiến trình, không có người dùng: hiển thị `—`. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Font monospace, rộng tối đa 130px; mã dài hơn bị cắt bằng dấu `…`, rê chuột hiển thị Tooltip mã đầy đủ. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định bên phải lưới, rộng cố định, nút trên 01 dòng.<br>- Gồm 01 nút `Xem`: icon mắt, Tooltip `Xem`, luôn hiển thị. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang.<br>- Dòng `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`.<br>- Các nút Trang đầu, Trang trước, số trang, Trang sau, Trang cuối. |

###### 4.3.1.28.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng Click mục menu `Quản lý nhật ký lỗi`.<br>- Hệ thống mở màn hình, bộ lọc ở giá trị mặc định, tải trang 1 của danh sách. |
| 2 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại một ô nhập chữ của khối lọc. Hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
| | | | **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm. |
| | | | **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`; không tìm kiếm. |
| | | | **TH Hợp lệ**: Hệ thống hiển thị các bản ghi thỏa mãn đồng thời các tiêu chí lọc, đưa về trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, xóa thông báo lỗi dưới các ô, ẩn dải thông báo, rồi tải lại danh sách từ trang 1. |
| 4 | Thu gọn / Mở rộng | Button | - Click `Thu gọn`: Hệ thống thu gọn khối lọc.<br>- Click `Mở rộng`: Hệ thống mở lại khối lọc.<br>- Hệ thống giữ nguyên các giá trị lọc đã nhập. |
| 5 | Lọc theo mã truy vết | Link | - Người dùng Click giá trị tại cột `Mã truy vết`.<br>- Hệ thống điền mã truy vết đầy đủ vào ô `Mã truy vết` của khối lọc, giữ các tiêu chí lọc khác, rồi tìm kiếm như chức năng `Tìm kiếm`. |
| 6 | Xem | Icon button / Row click | - Người dùng Click nút `Xem` hoặc Click một dòng, trừ cột `Mã truy vết` và cột `Thao tác`.<br>- Hệ thống mở [MH02 - Popup Chi tiết lỗi - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](#nkl-mh02) của bản ghi, tab `Thông tin lỗi` được chọn. |
| 7 | Kết xuất Excel | Button | Người dùng Click `Kết xuất Excel`. Hệ thống xử lý theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel) và theo các trường hợp bên dưới: |
| | | | **TH1 - Không có dữ liệu trả về**: danh sách theo bộ lọc hiện tại không có bản ghi. Hệ thống hiển thị [MSG-WRN-SYS-001] tại dải thông báo; không kết xuất. |
| | | | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Tải tệp `.xlsx` gồm toàn bộ bản ghi theo bộ lọc và sắp xếp hiện tại, không giới hạn theo trang.<br>- Các cột như lưới, trừ cột `Thao tác`; cột `Loại lỗi` ghi tên đầy đủ của lớp lỗi; cột `Mã truy vết` ghi mã đầy đủ.<br>- Tên tệp: `yyyyMMdd_Nhat_ky_loi.xlsx`.<br>- Tiêu đề trong tệp: `NHẬT KÝ LỖI`.<br>- Hiển thị [MSG-SUC-SYS-005] tại dải thông báo. |
| 8 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Đổi số dòng hiển thị thì Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |

---

<a id="nkl-mh02" name="nkl-mh02"></a>
##### 4.3.1.28.3. MH02 - Popup Chi tiết lỗi

###### 4.3.1.28.3.1. Màn hình

![MH02 - Popup Chi tiết lỗi, tab Thông tin lỗi](images/NKL_MH02_Chi_tiet_loi.png)

![MH02 - Popup Chi tiết lỗi, tab Stack trace](images/NKL_MH02_Stack_trace.png)

###### 4.3.1.28.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Chi tiết lỗi` | Control UI: Heading text.<br>- Mở khi người dùng Click nút `Xem` hoặc Click một dòng tại [MH01 - Màn hình Danh sách nhật ký lỗi - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](#nkl-mh01).<br>- Popup rộng tối đa 1280px, cách mép trên khung nhìn 24px; phần thân cuộn được.<br>- Icon đóng ở góc phải tiêu đề. |
| Thanh tab | - | - | `Thông tin lỗi` | Control UI: Tab.<br>- Gồm 02 tab theo thứ tự `Thông tin lỗi`, `Stack trace`.<br>- Tab đang chọn có chữ và gạch chân màu xanh dương. |
| **1. Tab Thông tin lỗi** | - | - | - | Control UI: Section.<br>- Bảng cặp Nhãn - Giá trị có viền.<br>- Mỗi dòng 03 cặp Nhãn - Giá trị; trường ghi «cả dòng» chiếm hết dòng.<br>- Ô nhãn nền xám nhạt, chữ xám.<br>- Giá trị trống: `—`. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Phân hệ | Enum(String(20)) | - | Theo bản ghi | Control UI: Label. |
| Mã HTTP | Integer(3) | - | Theo bản ghi | Control UI: Badge.<br>- Màu như cột `Mã HTTP` tại MH01. |
| Phương thức | String(10) | - | Theo bản ghi | Control UI: Label. |
| Người dùng | String(255) | - | Theo bản ghi | Control UI: Label. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ IP của máy gửi yêu cầu. |
| Đường dẫn | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng, font monospace, hiển thị mã đầy đủ.<br>- Ngay sau mã có nút `Sao chép`, icon sao chép, Tooltip `Sao chép`. |
| Loại lỗi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng, tên đầy đủ của lớp lỗi. |
| Nguyên nhân gốc | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng.<br>- Tên đầy đủ của lớp lỗi gốc gây ra lỗi; không có thì hiển thị `—`. |
| Thông điệp lỗi | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng.<br>- Khối chữ nền xám nhạt, font monospace, giữ nguyên xuống dòng, cao tối đa 160px, cuộn dọc khi dài hơn. |
| Xem lời gọi API cùng mã truy vết | - | - | - | Control UI: Link.<br>- Đặt dưới bảng, bên trái. |
| Xem lịch sử thay đổi cùng mã truy vết | - | - | - | Control UI: Link.<br>- Đặt cạnh liên kết `Xem lời gọi API cùng mã truy vết`. |
| Ghi chú che dữ liệu | String(255) | - | `Thông điệp và stack trace đã được che mật khẩu, token và giá trị khóa từ lúc ghi.` | Control UI: Alert.<br>- Loại thông tin, nền xanh nhạt, icon chữ i.<br>- Đặt cuối tab `Thông tin lỗi`. |
| **2. Tab Stack trace** | - | - | - | Control UI: Label.<br>- Khối chữ nền xám nhạt, font monospace cỡ 12px, giữ nguyên xuống dòng và thụt lề, cao tối đa 560px, cuộn dọc khi dài hơn.<br>- Lỗi không có stack trace: khối hiển thị icon thư mục rỗng và dòng `Lỗi này không ghi được stack trace` căn giữa. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup, căn phải. |

###### 4.3.1.28.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển tab | Tab | Người dùng Click tên tab. Hệ thống hiển thị nội dung của tab được chọn. |
| 2 | Sao chép | Icon button | - Hệ thống chép mã truy vết vào bộ nhớ tạm.<br>- Hệ thống hiển thị `Đã sao chép` cạnh nút trong 02 giây. |
| 3 | Xem lời gọi API cùng mã truy vết | Link | Hệ thống mở [MH01 - Màn hình Danh sách nhật ký hệ thống - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_he_thong.md#nkht-mh01) trong vùng nội dung, ô `Mã truy vết` điền sẵn mã truy vết của lỗi, danh sách lọc theo mã đó. |
| 4 | Xem lịch sử thay đổi cùng mã truy vết | Link | Hệ thống mở [MH01 - Màn hình Danh sách lịch sử thay đổi - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](Quan_ly_lich_su_thay_doi.md#lstd-mh01) trong vùng nội dung, ô `Mã truy vết` điền sẵn mã truy vết của lỗi, danh sách lọc theo mã đó. |
| 5 | Đóng | Button / Icon | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề, Click vùng nền ngoài popup hoặc nhấn phím Esc. Hệ thống đóng popup, giữ nguyên bộ lọc và trang của MH01. |
