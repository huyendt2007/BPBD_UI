#### 4.3.1.27. Quản lý nhật ký đăng nhập

<a id="nkdn-muc-dich" name="nkdn-muc-dich"></a>
##### 4.3.1.27.1. Mục đích

Cho phép người dùng tra cứu các sự kiện đăng nhập, đăng xuất và đăng nhập không thành công của tài khoản để theo dõi truy cập và phát hiện đăng nhập bất thường. Màn hình chỉ để xem, không có thao tác thêm mới, sửa, xóa nhật ký.

\- Màn hình phục vụ:
  + Tra cứu sự kiện theo mã phiên, tên đăng nhập, địa chỉ IP, loại sự kiện, kết quả và khoảng ngày.
  + Kết xuất danh sách ra Excel.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý nhật ký đăng nhập - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-nhat-ky-dang-nhap).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).

<a id="nkdn-quy-tac-chung" name="nkdn-quy-tac-chung"></a>
*c. Quy tắc chung*

| STT | Quy tắc | Mô tả |
| :--- | :--- | :--- |
| 1 | <a id="nkdn-nguon-du-lieu" name="nkdn-nguon-du-lieu"></a>Nguồn dữ liệu | - Hệ thống xác thực tập trung (Keycloak) ghi nhận sự kiện đăng nhập, đăng xuất của tài khoản.<br>- Tiến trình tự động của hệ thống định kỳ lấy các sự kiện mới từ hệ thống xác thực về nhật ký đăng nhập; sự kiện chỉ hiển thị trên màn hình sau lần đồng bộ kế tiếp.<br>- Người dùng không thêm, sửa, xóa bản ghi nhật ký. |
| 2 | <a id="nkdn-su-kien" name="nkdn-su-kien"></a>Sự kiện và kết quả | - `LOGIN`: đăng nhập; kết quả `Thành công` hoặc `Thất bại`.<br>- `LOGOUT`: đăng xuất; kết quả `Thành công`.<br>- Màu nhãn `LOGIN`: nền xanh dương nhạt; `LOGOUT`: nền xám nhạt.<br>- Màu nhãn `Thành công`: nền xanh lá nhạt; `Thất bại`: nền đỏ nhạt. |
| 3 | <a id="nkdn-ly-do-hong" name="nkdn-ly-do-hong"></a>Lý do hỏng | - Hệ thống hiển thị nguyên mã lý do do hệ thống xác thực trả về khi đăng nhập không thành công, gồm:<br>+ `invalid_user_credentials`: sai mật khẩu.<br>+ `user_not_found`: tên đăng nhập không tồn tại.<br>+ `expired_code`: trang đăng nhập đã hết thời gian hiệu lực, người dùng phải mở lại trang đăng nhập.<br>- Mã khác do hệ thống xác thực trả về cũng hiển thị nguyên mã. |
| 4 | <a id="nkdn-ma-phien" name="nkdn-ma-phien"></a>Mã phiên | - Mã phiên đăng nhập do hệ thống xác thực cấp khi đăng nhập thành công.<br>- Sự kiện `LOGOUT` mang mã phiên của lần đăng nhập tương ứng.<br>- Đăng nhập `Thất bại` không có mã phiên. |
| 5 | Ứng dụng | Mã ứng dụng nơi người dùng đăng nhập, do hệ thống xác thực ghi nhận; `bpbd-admin` là Website Quản trị. |
| 6 | Giá trị trống | Trường không có giá trị hiển thị `—`. |
| 7 | Phạm vi dữ liệu (đề xuất) | Danh sách hiển thị sự kiện của mọi tài khoản, không giới hạn theo đơn vị của người dùng. |
| 8 | Menu | `Quản trị hệ thống` > `Nhật ký và sao lưu` > `Quản lý nhật ký đăng nhập`. |
| 9 | Lưới | Theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach). |

---

<a id="nkdn-mh01" name="nkdn-mh01"></a>
##### 4.3.1.27.2. MH01 - Màn hình Danh sách nhật ký đăng nhập

###### 4.3.1.27.2.1. Màn hình

![MH01 - Màn hình Danh sách nhật ký đăng nhập](images/NKDN_MH01_Danh_sach.png)

![MH01 - Danh sách nhật ký đăng nhập lọc theo Kết quả Thất bại](images/NKDN_MH01_Dang_nhap_that_bai.png)

###### 4.3.1.27.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý nhật ký đăng nhập` | Control UI: Page Header.<br>- Mở từ menu theo quy tắc 8 tại [Quy tắc chung - Quản lý nhật ký đăng nhập - Quản trị hệ thống (Website Quản trị)](#nkdn-quy-tac-chung).<br>- Dòng chữ nhỏ dưới tiêu đề: `Sự kiện đăng nhập, đăng xuất và đăng nhập hỏng, đồng bộ từ Keycloak`. |
| **I. Khối Lọc, tìm kiếm thông tin** | - | - | Mở rộng | Control UI: Accordion.<br>- Nút `Thu gọn` ở góc phải trên của khối.<br>- Khi thu gọn, khối chỉ còn dòng `Bộ lọc tìm kiếm` và nút `Mở rộng`; giá trị lọc đã nhập được giữ nguyên.<br>- Các ô lọc xếp lưới 04 cột.<br>- Các tiêu chí có giá trị kết hợp theo điều kiện AND. |
| Mã phiên | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã phiên`.<br>- Tìm gần đúng theo `Mã phiên`, không phân biệt chữ hoa, chữ thường, tự bỏ khoảng trắng đầu và cuối. |
| Tên đăng nhập | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đăng nhập`.<br>- Tìm gần đúng theo `Tên đăng nhập`, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Địa chỉ IP | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập địa chỉ IP`.<br>- Tìm gần đúng theo `Địa chỉ IP`, tự bỏ khoảng trắng đầu và cuối. |
| Sự kiện | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `LOGIN`<br>+ `LOGOUT`<br>- Lọc chính xác theo `Sự kiện`. |
| Kết quả | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `Thành công`<br>+ `Thất bại`<br>- Lọc chính xác theo `Kết quả`. |
| Từ ngày | Date | Không | Ngày hiện tại trừ 07 ngày | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Có nút xóa giá trị trong ô; ô trống thì không giới hạn ngày bắt đầu.<br>- Lọc sự kiện có `Thời điểm` từ 00:00 của ngày này. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Có nút xóa giá trị trong ô; ô trống thì không giới hạn ngày kết thúc.<br>- Lọc sự kiện có `Thời điểm` đến hết ngày này. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Danh sách sự kiện đăng nhập** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Không có tiêu đề lưới; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Sắp xếp theo `Thời điểm` giảm dần; người dùng không sắp xếp theo tiêu đề cột.<br>- Lưới không có cột `Thao tác`, không mở màn hình chi tiết.<br>- Lưới rộng hơn khung thì cuộn ngang.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| Kết xuất Excel | - | - | - | Control UI: Button.<br>- Đặt trên lưới, căn phải.<br>- Icon tệp Excel màu xanh lá.<br>- Chỉ hiển thị khi người dùng được phân quyền `Kết xuất Excel Nhật ký đăng nhập`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm hệ thống xác thực ghi nhận sự kiện, định dạng `dd/mm/yyyy HH:mm`. |
| Sự kiện | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Theo [Sự kiện và kết quả - Quy tắc chung - Quản lý nhật ký đăng nhập - Quản trị hệ thống (Website Quản trị)](#nkdn-su-kien). |
| Kết quả | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Theo [Sự kiện và kết quả - Quy tắc chung - Quản lý nhật ký đăng nhập - Quản trị hệ thống (Website Quản trị)](#nkdn-su-kien). |
| Tên đăng nhập | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên đăng nhập người dùng đã nhập hoặc tên đăng nhập của phiên.<br>- Hệ thống xác thực không ghi nhận tên đăng nhập: hiển thị `—`. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ IP của máy thực hiện sự kiện. |
| Ứng dụng | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Mã ứng dụng nơi người dùng đăng nhập, đăng xuất. |
| Lý do hỏng | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Kết quả `Thất bại`: mã lý do theo [Lý do hỏng - Quy tắc chung - Quản lý nhật ký đăng nhập - Quản trị hệ thống (Website Quản trị)](#nkdn-ly-do-hong).<br>- Kết quả `Thành công`: hiển thị `—`. |
| Mã phiên | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Font chữ đơn cách (monospace).<br>- Theo [Mã phiên - Quy tắc chung - Quản lý nhật ký đăng nhập - Quản trị hệ thống (Website Quản trị)](#nkdn-ma-phien).<br>- Không có mã phiên: hiển thị `—`. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang.<br>- Dòng `Hiển thị [từ] - [đến] của [n] bản ghi` và các nút chuyển trang.<br>- Theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.1.27.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng Click menu `Quản lý nhật ký đăng nhập`.<br>- Hệ thống mở MH01, các ô lọc ở giá trị mặc định, tải trang 1 với sự kiện từ ngày hiện tại trừ 07 ngày tới hết ngày hiện tại. |
| 2 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại ô `Mã phiên`, `Tên đăng nhập`, `Địa chỉ IP`. Hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm. |
|  |  |  | **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`; không tìm kiếm. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị sự kiện thỏa mãn đồng thời các tiêu chí lọc, đưa về trang 1, giữ số dòng hiển thị. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, gồm `Từ ngày` là ngày hiện tại trừ 07 ngày và `Đến ngày` là ngày hiện tại, xóa thông báo lỗi dưới các ô, rồi tải lại danh sách từ trang 1. |
| 4 | Thu gọn / Mở rộng | Button | - Người dùng Click `Thu gọn`: Hệ thống ẩn các ô lọc và nút, hiển thị dòng `Bộ lọc tìm kiếm` và nút `Mở rộng`.<br>- Người dùng Click `Mở rộng`: Hệ thống hiển thị lại khối lọc với giá trị đã nhập. |
| 5 | Kết xuất Excel | Button | Theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel) về định dạng tệp, font chữ, căn lề, dòng tiêu đề, dòng thông tin, footer và ghi nhật ký. Hệ thống xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Không có dữ liệu trả về**: danh sách theo bộ lọc đang áp dụng không có bản ghi. Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast; không kết xuất. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Tải tệp `.xlsx` gồm toàn bộ bản ghi theo bộ lọc đang áp dụng và sắp xếp hiện tại, không theo trang.<br>- Các cột như lưới, theo thứ tự trên lưới.<br>- Tên tệp: `yyyyMMdd_Nhat_ky_dang_nhap.xlsx`.<br>- Tiêu đề trong tệp: `NHẬT KÝ ĐĂNG NHẬP`.<br>- Dòng thông tin: `Thời gian kết xuất: Từ ngày [Từ ngày] đến ngày [Đến ngày]`; ô ngày nào trống thì bỏ phần của ô đó; cả 02 ô ngày trống thì ghi `Thời điểm xuất: dd/mm/yyyy HH:mm`. |
| 6 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Khi đổi số dòng hiển thị, Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |
