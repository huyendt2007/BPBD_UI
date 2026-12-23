<a id="nkth-tong-quan" name="nkth-tong-quan"></a>
#### 4.3.1.24. Nhật ký tích hợp hệ thống

<a id="nkth-muc-dich" name="nkth-muc-dich"></a>
##### 4.3.1.24.1. Mục đích

Chức năng Nhật ký tích hợp hệ thống cho phép người dùng được phân quyền tra cứu vết mọi lời gọi từ hệ thống sang các hệ thống ngoài, gồm hệ thống xác thực tập trung, kho lưu trữ tệp, máy chủ thư, cổng thanh toán và các hệ thống liên thông. Tài liệu mô tả chức năng theo hiện trạng màn hình trên môi trường Dev, đọc ngày 07/12/2026.

- Tra cứu lời gọi theo mã truy vết, thao tác, đối tượng, hệ thống, trạng thái và khoảng ngày.
- Xem chi tiết một lời gọi: đường dẫn, phương thức, mã HTTP, thông báo lỗi, header và thân của yêu cầu, phản hồi.
- Tra các lời gọi của cùng một lượt xử lý theo mã truy vết, kể cả lượt chạy tiến trình tại [MH01 - Màn hình Danh sách lượt chạy tiến trình - Lịch sử chạy tiến trình - Quản trị hệ thống (Website Quản trị)](Lich_su_chay_tien_trinh.md#lstt-mh01).
- Chức năng chỉ để xem, không có thao tác thêm mới, sửa, xóa hoặc gọi lại.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Nhật ký tích hợp hệ thống - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-nhat-ky-tich-hop).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

<a id="nkth-quy-tac-chung" name="nkth-quy-tac-chung"></a>
*c. Quy tắc chung*

1. **Menu.** Chức năng mở từ menu `Quản trị hệ thống` > `Tích hợp và đồng bộ` > `Nhật ký tích hợp hệ thống`.
2. **Nguồn dữ liệu.** Mỗi lời gọi từ hệ thống sang một hệ thống ngoài là 01 dòng nhật ký, do Hệ thống tự ghi khi gọi. Dòng nhật ký ghi thời điểm gọi, hệ thống được gọi, thao tác, đối tượng của lời gọi, kết quả, thời gian xử lý, người gọi, mã truy vết, đường dẫn, phương thức, mã HTTP, thông báo lỗi, header và thân của yêu cầu và phản hồi.
3. <a id="nkth-he-thong" name="nkth-he-thong"></a>**Hệ thống được gọi.** Gồm các giá trị:
   - `KEYCLOAK`: hệ thống xác thực tập trung.
   - `MINIO`: kho lưu trữ tệp.
   - `SMTP`: máy chủ gửi thư.
   - `PAYMENT`: cổng thanh toán.
   - `QTTT`.
   - `GOTENBERG`: dịch vụ chuyển đổi văn bản sang PDF.
   - `GQTTHC`: Hệ thống giải quyết thủ tục hành chính Bộ Tư pháp.
   - `TTDLQG`: Trung tâm dữ liệu quốc gia.
   - `ZOOM`: dịch vụ họp trực tuyến.
4. **Người gọi.** `Người gọi` là tên đăng nhập của tài khoản thực hiện thao tác gây ra lời gọi. Lời gọi do tiến trình nền chạy theo lịch ghi `scheduler`; lời gọi do Hệ thống tự xử lý ghi `system`.
5. <a id="nkth-ma-truy-vet" name="nkth-ma-truy-vet"></a>**Mã truy vết.** Các lời gọi phát sinh trong cùng một lượt xử lý dùng chung 01 `Mã truy vết`. Mã truy vết của lượt chạy tiến trình hiển thị tại [MH01 - Màn hình Danh sách lượt chạy tiến trình - Lịch sử chạy tiến trình - Quản trị hệ thống (Website Quản trị)](Lich_su_chay_tien_trinh.md#lstt-mh01); mã truy vết của lượt xử lý hồ sơ tiếp nhận qua API hiển thị tại [MH08 - Popup Chi tiết hồ sơ tiếp nhận qua API - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](Ket_noi_chia_se_du_lieu.md#kncs-mh08). Lời gọi không gắn với lượt xử lý nào thì không có mã truy vết.
6. **Trạng thái.** `Thành công` (nhãn xanh lá) khi hệ thống ngoài trả kết quả thành công; `Thất bại` (nhãn đỏ) khi hệ thống ngoài trả lỗi hoặc lời gọi không hoàn thành.
7. **Thời gian lưu.** Hệ thống dọn dòng nhật ký quá thời gian lưu theo tham số `soNgayGiu` của tiến trình `JOB_DON_NHAT_KY`, cấu hình tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh05).
8. **Định dạng.** Thời điểm hiển thị dạng `dd/mm/yyyy HH:mm`; thời gian xử lý hiển thị dạng `[n] ms`.
9. **Lưới danh sách.** Theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach).
   - Mặc định 20 dòng/trang. Ô `Số dòng hiển thị` cho chọn 10, 20, 50 hoặc 100 dòng/trang. Thanh phân trang hiển thị `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`.
   - Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001].
   - Cột `Thao tác` cố định bên phải khi bảng cuộn ngang.

---

<a id="nkth-mh01" name="nkth-mh01"></a>
##### 4.3.1.24.2. MH01 - Màn hình Danh sách lời gọi hệ thống ngoài

###### 4.3.1.24.2.1. Màn hình

![MH01 - Màn hình Danh sách lời gọi hệ thống ngoài](images/NKTH_MH01_Danh_sach.png)

###### 4.3.1.24.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Nhật ký tích hợp hệ thống` | Control UI: Page Header.<br>- Dòng mô tả dưới tiêu đề: `Vết mọi lời gọi sang Keycloak, MinIO, SMTP và cổng thanh toán`. |
| **I. Khối điều kiện tìm kiếm** | Section | - | Mở rộng | Control UI: Accordion.<br>- Mặc định mở rộng; góc phải khối có nút `Thu gọn`. Khi thu gọn, khối chỉ còn nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải; giá trị đã nhập được giữ nguyên.<br>- Các điều kiện có giá trị được kết hợp với nhau (điều kiện AND). |
| Mã truy vết | String(64) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã truy vết`.<br>- Tìm gần đúng, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Thao tác | String(100) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập thao tác`.<br>- Tìm gần đúng theo cột `Thao tác`, không phân biệt chữ hoa và chữ thường. |
| Đối tượng | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập đối tượng`.<br>- Tìm gần đúng theo cột `Đối tượng`, không phân biệt chữ hoa và chữ thường. |
| Hệ thống | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm các giá trị theo quy tắc 3 tại [Quy tắc chung - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](#nkth-he-thong). |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Thành công`<br>+ `Thất bại` |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc lời gọi có `Thời điểm gọi` từ ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc lời gọi có `Thời điểm gọi` đến hết ngày này. |
| Xóa bộ lọc | Button | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | Button | - | - | Control UI: Button.<br>- Đặt bên phải nút `Xóa bộ lọc`. |
| **II. Danh sách** | Section | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách`; không có nút thêm mới, kết xuất.<br>- Tải dữ liệu khi mở màn hình.<br>- Sắp xếp mặc định theo `Thời điểm gọi` giảm dần.<br>- Phân trang, dòng không có dữ liệu và cột `Thao tác` theo quy tắc 9 tại [Quy tắc chung - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](#nkth-quy-tac-chung). |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Thời điểm gọi | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Hệ thống | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Thao tác | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Tên thao tác kỹ thuật của lời gọi, ví dụ `getAdminEvents`, `put`, `send`, `convert`, `sendProgress`. |
| Đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Đối tượng của lời gọi, ví dụ đường dẫn tệp, địa chỉ email nhận, mã kết quả gửi liên thông, khoảng thời gian lấy sự kiện.<br>- Dài thì cắt bằng dấu `…`, rê chuột hiển thị đủ nội dung. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Theo quy tắc 6 tại [Quy tắc chung - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](#nkth-quy-tac-chung). |
| Thời gian | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải, dạng `[n] ms`. |
| Người gọi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Theo quy tắc 4 tại [Quy tắc chung - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](#nkth-quy-tac-chung). |
| Mã truy vết | String(64) | - | Theo bản ghi | Control UI: Link.<br>- Font monospace; dài thì cắt bằng dấu `…`, rê chuột hiển thị đủ mã.<br>- Lời gọi không có mã truy vết: hiển thị `—`, không phải liên kết. |
| Thao tác | Action | - | - | Control UI: Icon button.<br>- Gồm `Xem`; rê chuột hiển thị tooltip `Xem`. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination. |

###### 4.3.1.24.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Hệ thống kiểm tra điều kiện ngày rồi tìm lời gọi thỏa mãn đồng thời mọi điều kiện đã nhập:<br>- **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng `dd/mm/yyyy`. Hệ thống viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô. Không tìm kiếm.<br>- **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô. Không tìm kiếm.<br>- **TH3 - Không có dữ liệu trả về**: Lưới hiển thị 01 dòng [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Lưới hiển thị các lời gọi tìm được, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định (ô chữ và ô ngày trống, ô chọn `Tất cả`), xóa lỗi tại ô và tải lại danh sách. |
| 4 | Tra theo mã truy vết | Link | Người dùng click `Mã truy vết` của một dòng. Hệ thống điền mã vào ô `Mã truy vết` của khối điều kiện tìm kiếm, giữ các điều kiện khác và tìm kiếm như chức năng `Tìm kiếm`. Lưới chỉ còn các lời gọi cùng mã truy vết. |
| 5 | Xem | Icon button | Hệ thống mở [MH02 - Popup Chi tiết lời gọi ra ngoài - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](#nkth-mh02) của lời gọi trên dòng. |
| 6 | Phân trang | Pagination | Hệ thống chuyển trang hoặc đổi số dòng hiển thị (về trang 1), giữ điều kiện tìm kiếm. |

---

<a id="nkth-mh02" name="nkth-mh02"></a>
##### 4.3.1.24.3. MH02 - Popup Chi tiết lời gọi ra ngoài

###### 4.3.1.24.3.1. Màn hình

![MH02 - Popup Chi tiết lời gọi ra ngoài](images/NKTH_MH02_Chi_tiet.png)

###### 4.3.1.24.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | Section | - | - | Control UI: Popup.<br>- Mở khi người dùng click icon `Xem` tại [MH01 - Màn hình Danh sách lời gọi hệ thống ngoài](#nkth-mh01).<br>- Tiêu đề `Chi tiết lời gọi ra ngoài`, góc phải có nút đóng `×`.<br>- Đầu thân popup là bảng Nhãn - Giá trị, mỗi dòng 03 cặp, nhãn nền xám nhạt; bên dưới là thanh tab dữ liệu kỹ thuật.<br>- Giá trị trống hiển thị `—`.<br>- Chân popup có nút `Đóng`. |
| Thời điểm gọi | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Hệ thống | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Thao tác | String(100) | - | Theo bản ghi | Control UI: Label. |
| Thời gian | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Dạng `[n] ms`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Như cột `Trạng thái` tại MH01. |
| Mã HTTP | Integer(3) | - | Theo bản ghi | Control UI: Label.<br>- Mã trạng thái HTTP hệ thống ngoài trả về.<br>- Lời gọi không qua HTTP hoặc không có phản hồi: hiển thị `—`. |
| Đối tượng | String(500) | - | Theo bản ghi | Control UI: Label, chiếm cả dòng. |
| Đường dẫn gọi | String(2000) | - | Theo bản ghi | Control UI: Label, chiếm cả dòng.<br>- Font monospace, hiển thị đủ đường dẫn kèm tham số.<br>- Cuối đường dẫn có icon `Sao chép`. |
| Phương thức | String(10) | - | Theo bản ghi | Control UI: Label.<br>- Ví dụ `GET`, `POST`, `PUT`. |
| Người gọi | String(255) | - | Theo bản ghi | Control UI: Label. |
| Mã truy vết | String(64) | - | Theo bản ghi | Control UI: Label.<br>- Font monospace. |
| Thông báo lỗi | Text(2000) | - | Theo bản ghi | Control UI: Label, chiếm cả dòng.<br>- Font monospace, chữ đỏ, ví dụ `HTTP 404 HOSO_NOT_FOUND`.<br>- Lời gọi `Thành công`: hiển thị `—`. |
| **Thanh tab dữ liệu kỹ thuật** | Tab | - | `Request Body` | Control UI: Tab.<br>- Gồm:<br>+ `Request Header`<br>+ `Request Body`<br>+ `Response Header`<br>+ `Response Body`<br>- Nội dung tab là khối chữ font monospace, giữ xuống dòng, cuộn dọc khi dài; dữ liệu JSON hiển thị thụt lề.<br>- Tab không có dữ liệu: hiển thị biểu tượng thư mục rỗng và câu `Lượt gọi này không có dữ liệu ở phần trên`. |
| Đóng | Button | - | - | Control UI: Button. |

###### 4.3.1.24.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn tab | Tab | Hệ thống hiển thị nội dung của tab được chọn. Mỗi lần mở popup, tab mặc định là `Request Body`. |
| 2 | Sao chép | Icon button | Hệ thống chép `Đường dẫn gọi` vào bộ nhớ tạm; icon đổi thành dấu tích, tooltip `Đã sao chép` trong 02 giây. |
| 3 | Đóng | Button | Người dùng click `Đóng`, `×` hoặc nhấn phím Esc. Hệ thống đóng popup và quay lại [MH01 - Màn hình Danh sách lời gọi hệ thống ngoài](#nkth-mh01), giữ điều kiện tìm kiếm và trang. |
