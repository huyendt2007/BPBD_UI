#### 4.3.1.10. UCPS007 - Quản lý Hàng đợi Email (Email Queue Manager)

<a id="emq-muc-dich" name="emq-muc-dich"></a>
##### 4.3.1.10.1. Mục đích

\- Cho phép theo dõi chi tiết trạng thái gửi email tự động của hệ thống (Email biên nhận thanh toán, Email gửi mã OTP xác thực, Email thông báo tài khoản).  
\- Cung cấp công cụ quản lý hàng đợi gửi lại (SMTP Retries), xem logs chi tiết lỗi kết nối máy chủ mail, cập nhật lại địa chỉ hòm thư nhận khi người dùng nhập sai, và kích hoạt gửi lại thủ công đối với các email bị kẹt trong hàng đợi lỗi vĩnh viễn (Dead Letter Queue - DLQ).  

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý hàng đợi email - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-hang-doi-email).  

*b. Điều kiện thực hiện*

\- Người dùng đăng nhập thành công vào Website quản trị và được phân quyền theo mục a.  

<a id="emq-mh01" name="emq-mh01"></a>
##### 4.3.1.10.2. MH01 - Màn hình Quản lý Hàng đợi Email và xử lý DLQ

###### 4.3.1.10.2.1. Màn hình

![MH01 - Màn hình Quản lý Hàng đợi Email và xử lý DLQ](images/EMQ_MH01_Danh_sach.png)

![MH01 - Cuối danh sách hàng đợi email và thanh phân trang](images/EMQ_MH01_Phan_trang.png)

###### 4.3.1.10.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | `Quản lý hàng đợi email` | Control UI: Page Header.<br>- Giao diện màn hình gồm bộ lọc tìm kiếm và bảng danh sách lịch sử gửi email của hệ thống. |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Các ô lọc xếp trên 01 hàng.<br>- Nút `Thu gọn` ở góc phải khối dùng để ẩn hoặc hiện khối; giá trị đã nhập được giữ nguyên.<br>- Các tiêu chí có dữ liệu kết hợp theo điều kiện AND. |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã hồ sơ`.<br>- Tìm kiếm gần đúng theo Mã hồ sơ, không phân biệt chữ hoa, chữ thường, tự bỏ khoảng trắng đầu và cuối. |
| Email nhận | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập email nhận`.<br>- Tìm kiếm gần đúng theo Địa chỉ email người nhận, không phân biệt chữ hoa, chữ thường, tự bỏ khoảng trắng đầu và cuối. |
| Trạng thái gửi | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Cho phép lọc theo trạng thái gửi thư, gồm:<br>+ `Tất cả`<br>+ `Đang gửi`: Thư đang được đóng gói chuẩn bị gửi.<br>+ `Đã gửi thành công`: Máy chủ SMTP báo nhận thư thành công.<br>+ `Chờ retry`: Gửi lỗi tạm thời, đang nằm trong hàng đợi chờ gửi lại tự động.<br>+ `Lỗi vĩnh viễn/DLQ`: Gửi thất bại sau 5 lần retry hoặc lỗi cú pháp email, được đưa vào hàng đợi chết (DLQ). |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc theo ngày tạo yêu cầu gửi email, từ 00:00 của ngày này.<br>- Không được lớn hơn `Đến ngày`. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc theo ngày tạo yêu cầu gửi email, đến hết ngày này.<br>- Không được nhỏ hơn `Từ ngày`. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Bảng danh sách hàng đợi email** | - | - | 50 bản ghi/trang | Control UI: Data grid.<br>- Hiển thị danh sách lịch sử gửi email.<br>- Phân trang mặc định 50 bản ghi/trang để kiểm soát hiệu năng hệ thống.<br>- Tiêu đề `Danh sách` đặt trên lưới, bên trái; nút `Gửi lại hàng loạt` và `Kết xuất Excel` đặt cùng hàng, căn phải.<br>- Sắp xếp mặc định theo Thời gian tạo giảm dần.<br>- Căn lề theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach).<br>- Bảng rộng hơn màn hình thì cuộn ngang; cột `Thao tác` cố định bên phải.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| Gửi lại hàng loạt | - | - | - | Control UI: Button.<br>- Icon mũi tên vòng.<br>- Chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng. |
| Kết xuất Excel | - | - | - | Control UI: Button.<br>- Icon tệp Excel màu xanh lá.<br>- Disabled khi danh sách không có dữ liệu, kèm Tooltip `Không có dữ liệu để kết xuất Excel`.<br>- Chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng. |
| Cột: Checkbox | Boolean | - | Không tích | Control UI: Checkbox.<br>- Cho phép tích chọn nhiều dòng email lỗi để thực hiện hành động gửi lại hàng loạt.<br>- Email lỗi là email có trạng thái `Chờ retry` hoặc `Lỗi vĩnh viễn/DLQ`; Checkbox của các dòng còn lại bị Disabled.<br>- Checkbox ở tiêu đề cột: tích hoặc bỏ tích mọi email lỗi trên trang hiện tại; Disabled khi trang không có email lỗi. |
| Cột: STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng dữ liệu (tự tăng), liên tục giữa các trang. |
| Cột: Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Mã hồ sơ liên kết (nếu có) phát sinh yêu cầu gửi thư.<br>- Email không gắn hồ sơ: để trống. |
| Cột: Email nhận | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ hòm thư điện tử nhận. |
| Cột: Loại email | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Phân loại nội dung email (Ví dụ: Email gửi mã OTP, Email biên nhận thanh toán, Email cấp mật khẩu tạm thời...). |
| Cột: Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Trạng thái gửi hiện tại, gồm:<br>+ `Đang gửi`: nền xanh dương nhạt.<br>+ `Đã gửi thành công`: nền xanh lá nhạt.<br>+ `Chờ retry`: nền vàng nhạt.<br>+ `Lỗi vĩnh viễn/DLQ`: nền đỏ nhạt. |
| Cột: Số lần gửi lại | String(10) | - | Theo bản ghi | Control UI: Label.<br>- Số lần đã thực hiện retry tự động của hệ thống, dạng `[Số lần đã gửi lại]/[Số lần tối đa]` (Ví dụ: `0/5` đến `5/5`). |
| Cột: Thời gian tạo | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm phát sinh yêu cầu gửi email, định dạng `dd/mm/yyyy HH:mm`. |
| Cột: Thời gian gửi gần nhất | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm máy chủ SMTP thực hiện kết nối gửi gần nhất, định dạng `dd/mm/yyyy HH:mm`.<br>- Email chưa gửi lần nào: hiển thị `—`. |
| Cột: Lỗi SMTP chi tiết | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Ghi nhận chi tiết thông báo lỗi kỹ thuật trả về từ máy chủ mail (Ví dụ: SMTP Timeout, Connection Refused, Invalid Recipient Address...).<br>- Chữ màu đỏ, hiển thị trên 01 dòng; nội dung dài bị cắt bằng dấu `…`, rê chuột hiển thị Tooltip đầy đủ.<br>- Không có lỗi: hiển thị `—`. |
| Cột: Thao tác | - | - | - | Control UI: Icon button.<br>- Chứa các nút hành động nghiệp vụ trực tiếp trên từng dòng, Tooltip là tên nút:<br>+ `Xem`: icon con mắt, luôn hiển thị; mở chi tiết email.<br>+ `Gửi lại`: icon mũi tên vòng; cho phép kích hoạt gửi lại thủ công (chỉ xuất hiện đối với dòng có trạng thái là `Lỗi vĩnh viễn/DLQ`).<br>+ `Cập nhật địa chỉ nhận`: icon bút; cho phép sửa nhanh địa chỉ email nhận.<br>- Nút `Gửi lại`, `Cập nhật địa chỉ nhận` chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Dòng `Hiển thị [từ] - [đến] của [n] bản ghi` bên trái.<br>- Nút chuyển trang và ô số dòng mỗi trang bên phải: `10 / trang`, `20 / trang`, `50 / trang`, `100 / trang`.<br>- Theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.1.10.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | \- Thao tác: Người dùng click nút Tìm kiếm hoặc nhấn phím Enter tại ô `Mã hồ sơ`, `Email nhận`.<br>\- Xử lý: Hệ thống thực hiện tìm kiếm và lọc dữ liệu trên lưới theo các tiêu chí đã nhập ở Bộ lọc tìm kiếm, đưa về trang 1 và bỏ các dòng đã tích chọn.<br>- **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm.<br>- **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`; không tìm kiếm.<br>- **TH Không có dữ liệu trả về**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].<br>+ Thanh phân trang (Pagination): Dòng số lượng hiển thị *"Hiển thị 0 - 0 của 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br>+ Nút `Kết xuất Excel`: Thiết lập ở trạng thái khóa mờ (Disabled) kèm tooltip: *"Không có dữ liệu để kết xuất Excel"*. |
| 2 | Xóa bộ lọc | Button | \- Thao tác: Người dùng click nút Xóa bộ lọc.<br>\- Xử lý: Hệ thống làm sạch toàn bộ dữ liệu đang chọn tại Bộ lọc tìm kiếm, xóa thông báo lỗi dưới các ô và nạp lại danh sách hàng đợi email mặc định từ trang 1. |
| 3 | Phân trang | Pagination | - Chuyển trang, đổi số dòng mỗi trang; đổi số dòng thì đưa về trang 1.<br>- Giữ tiêu chí lọc. |
| 4 | Gửi lại hàng loạt | Button | \- Thao tác: Người dùng click chọn các checkbox ở đầu dòng bản ghi lỗi và nhấn nút Gửi lại hàng loạt. Hệ thống xử lý theo các trường hợp: |
| | | | **TH1 - Chưa chọn bản ghi**: Bắt buộc người dùng phải tích chọn ít nhất 1 dòng email lỗi. Nếu chưa tích chọn, hệ thống hiển thị thông báo lỗi `Vui lòng chọn ít nhất một email lỗi để thực hiện gửi lại.` dạng Toast. |
| | | | **TH Hợp lệ**: Hệ thống đóng gói danh sách email đã chọn, đưa ngược trở lại hàng đợi gửi (Queue) và đổi trạng thái thành `Đang gửi`. Đồng thời hiển thị Toast thông báo: `Đã đưa [X] email vào hàng đợi gửi lại thành công.` và làm mới danh sách. |
| 5 | Kết xuất Excel | Button | \- Thao tác: Người dùng click nút `Kết xuất Excel`.<br>\- Xử lý: Xuất dữ liệu email theo danh sách lọc hiện hành ra tệp tin định dạng `.xlsx`, theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel).<br>- Tệp gồm toàn bộ bản ghi theo bộ lọc và sắp xếp hiện tại, không theo trang; các cột như lưới, trừ cột Checkbox và cột `Thao tác`.<br>- Kết xuất thành công: hiển thị [MSG-SUC-SYS-005] dạng Toast.<br>- Danh sách rỗng: nút bị Disabled theo TH Không có dữ liệu trả về của chức năng `Tìm kiếm`. |
| 6 | Xem | Icon button | Hệ thống mở [MH02 - Popup Chi tiết email - Quản lý Hàng đợi Email - Quản trị hệ thống (Website Quản trị)](#emq-mh02) của dòng email. |
| 7 | Gửi lại (trên lưới) | Icon button | \- Thao tác: Người dùng click nút `Gửi lại` tại cột Thao tác trên một dòng email lỗi. |
| | | | **TH Hợp lệ**: Hệ thống lập tức kích hoạt API gửi lại email đó. Nếu máy chủ SMTP báo nhận thành công, cập nhật trạng thái thành `Đã gửi thành công` và hiển thị Toast: `Gửi lại email thành công!`. Nếu vẫn lỗi, cập nhật tăng số lần gửi lại thêm 1, ghi logs lỗi mới và hiển thị Toast lỗi: `Gửi lại email thất bại. Chi tiết: [Nội dung lỗi SMTP]`. |
| 8 | Cập nhật địa chỉ nhận (trên lưới) | Icon button | \- Thao tác: Người dùng click nút `Cập nhật địa chỉ nhận` tại dòng bản ghi cần chỉnh sửa.<br>\- Xử lý: Hệ thống mở [MH03 - Popup Cập nhật địa chỉ nhận - Quản lý Hàng đợi Email - Quản trị hệ thống (Website Quản trị)](#emq-mh03). |

---

<a id="emq-mh02" name="emq-mh02"></a>
##### 4.3.1.10.3. MH02 - Popup Chi tiết email

###### 4.3.1.10.3.1. Màn hình

![MH02 - Popup Chi tiết email](images/EMQ_MH02_Chi_tiet_email.png)

###### 4.3.1.10.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | String(255) | - | Theo bản ghi | Control UI: Heading text.<br>- Popup mở từ nút `Xem` tại cột Thao tác của [MH01 - Màn hình Quản lý Hàng đợi Email và xử lý DLQ - Quản lý Hàng đợi Email - Quản trị hệ thống (Website Quản trị)](#emq-mh01).<br>- Tiêu đề là tiêu đề (subject) của email.<br>- Popup chỉ xem, không có thanh nút; đóng bằng dấu x ở góc phải tiêu đề. |
| **Thông tin email** | - | - | - | Control UI: Section.<br>- Bảng 02 cột Nhãn - Giá trị, có viền, mỗi thông tin 01 dòng. |
| Người nhận | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ email nhận hiện tại. |
| Loại email | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Như cột Loại email tại MH01. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Email không gắn hồ sơ: hiển thị `—`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu như cột Trạng thái tại MH01. |
| Số lần gửi lại | String(10) | - | Theo bản ghi | Control UI: Label.<br>- Dạng `[Số lần đã gửi lại]/[Số lần tối đa]`. |
| Thời gian gửi gần nhất | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`; chưa gửi lần nào: hiển thị `—`. |
| Lỗi | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Nội dung đầy đủ của Lỗi SMTP chi tiết; không có lỗi: hiển thị `—`. |

###### 4.3.1.10.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Icon button | Người dùng Click dấu x ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng Popup, giữ nguyên MH01. |

---

<a id="emq-mh03" name="emq-mh03"></a>
##### 4.3.1.10.4. MH03 - Popup Cập nhật địa chỉ nhận

###### 4.3.1.10.4.1. Màn hình

![MH03 - Popup Cập nhật địa chỉ nhận](images/EMQ_MH03_Cap_nhat_dia_chi_nhan.png)

###### 4.3.1.10.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | - | - | `Cập nhật địa chỉ nhận` | Control UI: Heading text.<br>- Popup mở từ nút `Cập nhật địa chỉ nhận` tại cột Thao tác của [MH01 - Màn hình Quản lý Hàng đợi Email và xử lý DLQ - Quản lý Hàng đợi Email - Quản trị hệ thống (Website Quản trị)](#emq-mh01). |
| Người nhận | String(255) | Có | Theo bản ghi | Control UI: Input text.<br>- Ô nhập địa chỉ Email mới, điền sẵn địa chỉ email nhận hiện tại của dòng.<br>- Tối đa 255 ký tự; tự bỏ khoảng trắng đầu và cuối khi lưu.<br>- Địa chỉ email mới phải đúng định dạng theo [BR-VAL-002]. |
| Hủy | - | - | - | Control UI: Button.<br>- Icon dấu x. |
| Lưu | - | - | - | Control UI: Button.<br>- Icon đĩa mềm. |

###### 4.3.1.10.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Button | Hệ thống đóng Popup, không lưu thay đổi. Click dấu x ở góc phải tiêu đề hoặc nhấn phím Esc cũng đóng Popup. |
| 2 | Lưu | Button | \- Thao tác: Người dùng nhập địa chỉ email mới và nhấn Lưu. Hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp: |
| | | | **TH1 - Bỏ trống trường bắt buộc**: `Người nhận` để trống. Hệ thống tô viền đỏ ô, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô; không lưu. |
| | | | **TH2 - Dữ liệu sai định dạng**: địa chỉ email không đúng định dạng Regex theo [BR-VAL-002]. Hệ thống tô viền đỏ ô, hiển thị [MSG-ERR-VAL-002] dạng Inline dưới ô; không lưu. |
| | | | **TH Hợp lệ**: Hệ thống cập nhật địa chỉ hòm thư nhận mới vào CSDL, chuyển trạng thái email về `Chờ retry`, reset số lần gửi lại về `0/5` để hệ thống tự động quét gửi lại. Hiển thị Toast thông báo: `Cập nhật địa chỉ nhận thành công.`, đóng Popup và tải lại danh sách. |
