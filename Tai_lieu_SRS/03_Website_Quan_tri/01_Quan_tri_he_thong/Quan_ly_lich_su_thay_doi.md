#### 4.3.1.30. Quản lý lịch sử thay đổi

<a id="lstd-muc-dich" name="lstd-muc-dich"></a>
##### 4.3.1.30.1. Mục đích

Cho phép người dùng tra cứu vết kiểm toán của các thao tác người dùng thực hiện trên dữ liệu của hệ thống: ai thực hiện, lúc nào, từ địa chỉ IP nào, hành động gì, trên đối tượng nào và giá trị dữ liệu trước, sau khi thay đổi.

- Màn hình phục vụ:
  + Tra cứu lịch sử thay đổi theo mã truy vết, người thực hiện, địa chỉ IP, tên đối tượng, hành động, loại đối tượng và khoảng thời gian.
  + Xem chi tiết một bản ghi, gồm nội dung thay đổi theo từng trường dữ liệu.
  + Tra cứu các bản ghi có cùng mã truy vết khi mở từ màn hình nhật ký khác.
- Màn hình chỉ hiển thị dữ liệu (Read-only), không có thao tác thêm mới, sửa, xóa lịch sử thay đổi.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý lịch sử thay đổi - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-lich-su-thay-doi).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).

<a id="lstd-quy-tac-chung" name="lstd-quy-tac-chung"></a>
*c. Quy tắc chung*

1. Nguồn dữ liệu:
   - Hệ thống tự ghi 01 bản ghi lịch sử thay đổi mỗi lần người dùng thực hiện 01 hành động trên 01 đối tượng dữ liệu, kể cả hành động không thành công.
   - Mỗi bản ghi gồm thời điểm, người thực hiện, địa chỉ IP, hành động, loại đối tượng, tên đối tượng, mã đối tượng, mã truy vết, trạng thái, mã lỗi và nội dung thay đổi.
   - Người dùng không thêm mới, sửa hoặc xóa được lịch sử thay đổi trên màn hình.
2. <a id="lstd-hanh-dong" name="lstd-hanh-dong"></a>Hành động: gồm 08 giá trị `Thêm mới`, `Cập nhật`, `Xóa`, `Xem`, `Chuyển trạng thái`, `Ký số`, `Kết xuất`, `Đăng nhập`.
3. <a id="lstd-doi-tuong" name="lstd-doi-tuong"></a>Đối tượng:
   - Mỗi bản ghi gắn 01 loại đối tượng. Loại đối tượng có mã kỹ thuật dạng `[phân hệ].[tên đối tượng]`, ví dụ `admin.role`, `btnn.claim`.
   - Loại đối tượng đã được khai báo tên hiển thị thì Hệ thống hiển thị tên kèm mã, ví dụ `Vai trò` kèm `admin.role`; chưa khai báo tên hiển thị thì Hệ thống chỉ hiển thị mã.
   - `Tên đối tượng` là tên của bản ghi dữ liệu bị tác động tại thời điểm ghi, ví dụ tên vai trò kèm mã vai trò. `Mã đối tượng` là mã định danh của bản ghi đó trên hệ thống.
4. Trạng thái: gồm `Thành công` và `Thất bại`. Bản ghi `Thất bại` có `Mã lỗi` do hệ thống ghi nhận.
5. Nội dung thay đổi:
   - Hệ thống ghi giá trị trước và giá trị sau của các trường dữ liệu bị hành động tác động.
   - Trường đã được khai báo tên hiển thị thì Hệ thống hiển thị tên kèm mã trường; chưa khai báo thì chỉ hiển thị mã trường.
   - Giá trị hiển thị đúng giá trị lưu trên hệ thống.
   - Hành động không làm thay đổi dữ liệu (`Xem`, `Kết xuất`, `Đăng nhập`) không có nội dung thay đổi.
6. Mã truy vết: theo [Mã truy vết - Quy tắc chung - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_loi.md#nkl-ma-truy-vet). Màn hình mở từ liên kết `Xem lịch sử thay đổi cùng mã truy vết` của màn hình nhật ký khác thì ô `Mã truy vết` điền sẵn mã truy vết được truyền sang.
7. Phạm vi dữ liệu (đề xuất): danh sách hiển thị lịch sử thay đổi của toàn hệ thống, không giới hạn theo đơn vị của người dùng.
8. Menu: `Quản trị hệ thống` > `Nhật ký và sao lưu` > `Quản lý lịch sử thay đổi`.
9. Lưới và phân trang: theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach) và [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang).

---

<a id="lstd-mh01" name="lstd-mh01"></a>
##### 4.3.1.30.2. MH01 - Màn hình Danh sách lịch sử thay đổi

###### 4.3.1.30.2.1. Màn hình

![MH01 - Màn hình Danh sách lịch sử thay đổi](images/LSTD_MH01_Danh_sach.png)

###### 4.3.1.30.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý lịch sử thay đổi` | Control UI: Page Header.<br>- Hiển thị đúng tên mục Menu. |
| Dòng mô tả màn hình | String(255) | - | `Vết kiểm toán mọi thao tác ghi trên hệ thống - chỉ đọc` | Control UI: Label.<br>- Chữ nhỏ, màu xám, ngay dưới tiêu đề màn hình. |
| **I. Khối Lọc, tìm kiếm thông tin** | - | - | - | Control UI: Section.<br>- Các ô lọc xếp lưới 04 cột.<br>- Mỗi ô lọc một tiêu chí; các tiêu chí có dữ liệu kết hợp theo điều kiện AND.<br>- Ô nhập chữ tìm gần đúng, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Thu gọn / Mở rộng | - | - | `Thu gọn` | Control UI: Button.<br>- Đặt ở góc trên bên phải khối lọc.<br>- Khối đang mở: nhãn `Thu gọn`, icon mũi tên lên.<br>- Khối đang thu gọn: khối chỉ còn dòng `Bộ lọc tìm kiếm` có icon phễu ở bên trái và nút `Mở rộng`, icon mũi tên xuống, ở bên phải. |
| Mã truy vết | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã truy vết`.<br>- Tìm gần đúng theo `Mã truy vết` của bản ghi.<br>- Mở màn hình kèm mã truy vết (từ cột `Mã truy vết` hoặc từ màn hình nhật ký khác): ô điền sẵn mã đó. |
| Người thực hiện | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đăng nhập`.<br>- Tìm gần đúng theo tên đăng nhập của người thực hiện. |
| Địa chỉ IP | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập địa chỉ IP`.<br>- Tìm gần đúng theo `Địa chỉ IP` của bản ghi. |
| Tên đối tượng | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đối tượng`.<br>- Tìm gần đúng theo `Tên đối tượng` của bản ghi. |
| Hành động | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và 08 hành động theo [Hành động - Quy tắc chung - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](#lstd-hanh-dong), theo đúng thứ tự tại quy tắc.<br>- Lọc chính xác. |
| Đối tượng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các loại đối tượng của hệ thống, theo [Đối tượng - Quy tắc chung - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](#lstd-doi-tuong).<br>- Mỗi giá trị hiển thị `[Tên hiển thị] ([Mã kỹ thuật])`; loại đối tượng chưa có tên hiển thị thì chỉ hiển thị mã kỹ thuật.<br>- Lọc chính xác theo loại đối tượng. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc bản ghi có `Thời điểm` từ 00:00 của ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc bản ghi có `Thời điểm` đến hết ngày này. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Danh sách lịch sử thay đổi** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề lưới; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Tải trang 1 khi mở màn hình.<br>- Sắp xếp theo `Thời điểm` giảm dần.<br>- Bảng rộng hơn khung thì cuộn ngang; cột `Thao tác` luôn cố định ở bên phải.<br>- Rê chuột lên một dòng: con trỏ chuột đổi thành bàn tay.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm thực hiện hành động, định dạng `dd/mm/yyyy HH:mm`. |
| Người thực hiện | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là họ và tên của người thực hiện.<br>- Dòng dưới, chữ nhỏ màu xám, là tên đăng nhập của người thực hiện.<br>- Tài khoản chưa khai báo họ và tên: chỉ hiển thị tên đăng nhập. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Không có địa chỉ IP: hiển thị `—`. |
| Hành động | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Căn giữa ô. |
| Đối tượng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên hiển thị của loại đối tượng.<br>- Dòng dưới, chữ nhỏ màu xám, là mã kỹ thuật của loại đối tượng.<br>- Loại đối tượng chưa có tên hiển thị: chỉ hiển thị mã kỹ thuật. |
| Mã đối tượng | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Font monospace, trên 01 dòng.<br>- Ngay sau mã có nút `Sao chép`, icon sao chép, Tooltip `Sao chép`. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Font monospace, rộng tối đa 130px; mã dài hơn bị cắt bằng dấu `…`, rê chuột hiển thị Tooltip mã đầy đủ. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Nhãn căn giữa ô.<br>- `Thành công`: nền xanh lá nhạt, chữ xanh lá.<br>- `Thất bại`: nền đỏ nhạt, chữ đỏ. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định bên phải lưới, rộng cố định, nút trên 01 dòng.<br>- Gồm 01 nút `Xem`: icon mắt, Tooltip `Xem`, luôn hiển thị. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang.<br>- Dòng `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`.<br>- Các nút Trang đầu, Trang trước, số trang, Trang sau, Trang cuối. |

###### 4.3.1.30.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng Click mục menu `Quản lý lịch sử thay đổi`: Hệ thống mở màn hình, bộ lọc ở giá trị mặc định, tải trang 1 của danh sách.<br>- Người dùng Click liên kết `Xem lịch sử thay đổi cùng mã truy vết` tại [MH02 - Popup Chi tiết lỗi - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_loi.md#nkl-mh02) hoặc [MH02 - Popup Chi tiết thao tác quản lý tài khoản - Quản lý nhật ký quản lý tài khoản - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_quan_ly_tai_khoan.md#nkqltk-mh02), hoặc liên kết mở màn hình lịch sử thay đổi cùng mã truy vết tại [MH02 - Popup Chi tiết lời gọi API - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_he_thong.md#nkht-mh02): Hệ thống mở màn hình, ô `Mã truy vết` điền sẵn mã được truyền sang, các ô lọc khác ở giá trị mặc định, tải trang 1 của danh sách đã lọc. |
| 2 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại một ô nhập chữ của khối lọc. Hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
| | | | **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm. |
| | | | **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`; không tìm kiếm. |
| | | | **TH Hợp lệ**: Hệ thống hiển thị các bản ghi thỏa mãn đồng thời các tiêu chí lọc, đưa về trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, xóa thông báo lỗi dưới các ô, rồi tải lại danh sách từ trang 1. |
| 4 | Thu gọn / Mở rộng | Button | - Click `Thu gọn`: Hệ thống thu gọn khối lọc.<br>- Click `Mở rộng`: Hệ thống mở lại khối lọc.<br>- Hệ thống giữ nguyên các giá trị lọc đã nhập. |
| 5 | Lọc theo mã truy vết | Link | - Người dùng Click giá trị tại cột `Mã truy vết`.<br>- Hệ thống điền mã truy vết đầy đủ vào ô `Mã truy vết` của khối lọc, giữ các tiêu chí lọc khác, rồi tìm kiếm như chức năng `Tìm kiếm`. |
| 6 | Sao chép mã đối tượng | Icon button | - Người dùng Click nút `Sao chép` tại cột `Mã đối tượng`.<br>- Hệ thống chép mã đối tượng vào bộ nhớ tạm.<br>- Icon của nút đổi thành dấu tích màu xanh lá, Tooltip `Đã sao chép`, trong 02 giây. |
| 7 | Xem | Icon button / Row click | - Người dùng Click nút `Xem` hoặc Click một dòng, trừ nút `Sao chép`, cột `Mã truy vết` và cột `Thao tác`.<br>- Hệ thống mở [MH02 - Popup Chi tiết lịch sử thay đổi - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](#lstd-mh02) của bản ghi. |
| 8 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Đổi số dòng hiển thị thì Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |

---

<a id="lstd-mh02" name="lstd-mh02"></a>
##### 4.3.1.30.3. MH02 - Popup Chi tiết lịch sử thay đổi

###### 4.3.1.30.3.1. Màn hình

![MH02 - Popup Chi tiết lịch sử thay đổi](images/LSTD_MH02_Chi_tiet.png)

###### 4.3.1.30.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Chi tiết lịch sử thay đổi` | Control UI: Heading text.<br>- Mở khi người dùng Click nút `Xem` hoặc Click một dòng tại [MH01 - Màn hình Danh sách lịch sử thay đổi - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](#lstd-mh01).<br>- Popup rộng tối đa 1480px, cách mép trên khung nhìn 24px; phần thân cuộn được.<br>- Icon đóng ở góc phải tiêu đề. |
| **1. Khối thông tin bản ghi** | - | - | - | Control UI: Section.<br>- Bảng cặp Nhãn - Giá trị có viền.<br>- Mỗi dòng 03 cặp Nhãn - Giá trị; trường ghi «cả dòng» chiếm hết dòng.<br>- Ô nhãn nền xám nhạt, chữ xám.<br>- Giá trị trống: `—`. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Người thực hiện | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị như cột `Người thực hiện` tại MH01. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label. |
| Hành động | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Đối tượng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị như cột `Đối tượng` tại MH01. |
| Tên đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Tên của bản ghi dữ liệu bị tác động; không có thì `—`. |
| Mã đối tượng | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Cả dòng, font monospace. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Font monospace, hiển thị mã đầy đủ. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu như cột `Trạng thái` tại MH01. |
| Mã lỗi | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Mã lỗi khi bản ghi `Thất bại`; bản ghi `Thành công` hiển thị `—`. |
| **2. Khối Nội dung thay đổi** | List(Object) | - | - | Control UI: Data grid (Read-only).<br>- Tiêu đề khối `Nội dung thay đổi`, chữ đậm, đặt dưới khối thông tin bản ghi.<br>- Mỗi trường dữ liệu có trong giá trị trước hoặc giá trị sau là 01 dòng.<br>- Bảng không phân trang.<br>- Bản ghi không có nội dung thay đổi: thay cho bảng, hiển thị `—`. |
| Trường dữ liệu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên hiển thị của trường, ví dụ `Trạng thái`.<br>- Dòng dưới, chữ nhỏ màu xám, là mã trường, ví dụ `status`.<br>- Trường chưa có tên hiển thị: chỉ hiển thị mã trường. |
| Giá trị trước | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị lưu của trường trước khi thực hiện hành động; không có giá trị thì `—`. |
| Giá trị sau | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị lưu của trường sau khi thực hiện hành động; không có giá trị thì `—`. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup, căn phải. |

###### 4.3.1.30.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button / Icon | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề, Click vùng nền ngoài popup hoặc nhấn phím Esc. Hệ thống đóng popup, giữ nguyên bộ lọc và trang của MH01. |
