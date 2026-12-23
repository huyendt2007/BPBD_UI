#### 4.3.1.26. Quản lý nhật ký hệ thống

<a id="nkht-muc-dich" name="nkht-muc-dich"></a>
##### 4.3.1.26.1. Mục đích

Cho phép người dùng tra cứu nhật ký các lời gọi API tới hệ thống để truy vết sự cố và theo dõi thời gian xử lý. Màn hình chỉ để xem, không có thao tác thêm mới, sửa, xóa nhật ký.

\- Màn hình phục vụ:
  + Tra cứu lời gọi API theo mã truy vết, đường dẫn, người gọi, phương thức, phân hệ, kết quả, thời gian xử lý và khoảng ngày.
  + Xem chi tiết 01 lời gọi API, gồm thông tin chung, header và nội dung của yêu cầu, phản hồi.
  + Xem các bản ghi lịch sử thay đổi dữ liệu và các lời gọi ra hệ thống bên ngoài phát sinh trong cùng lời gọi API.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý nhật ký hệ thống - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-nhat-ky-he-thong).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).

<a id="nkht-quy-tac-chung" name="nkht-quy-tac-chung"></a>
*c. Quy tắc chung*

| STT | Quy tắc | Mô tả |
| :--- | :--- | :--- |
| 1 | <a id="nkht-nguon-du-lieu" name="nkht-nguon-du-lieu"></a>Nguồn dữ liệu | - Hệ thống tự ghi 01 bản ghi nhật ký cho mỗi lời gọi API tới máy chủ của hệ thống.<br>- Người dùng không thêm, sửa, xóa bản ghi nhật ký. |
| 2 | <a id="nkht-phan-he" name="nkht-phan-he"></a>Phân hệ | Nơi gửi lời gọi API, gồm:<br>+ `PORTAL`: Website Khách hàng.<br>+ `ADMIN`: Website Quản trị.<br>+ `MOBILE`: ứng dụng di động.<br>+ `EXTERNAL`: hệ thống bên ngoài kết nối vào hệ thống.<br>+ `BATCH`: tiến trình tự động của hệ thống. |
| 3 | <a id="nkht-luot-hong" name="nkht-luot-hong"></a>Lượt hỏng và màu Mã trả về | - Lượt hỏng là lời gọi có `Mã trả về` từ 400 trở lên.<br>- Nhãn `Mã trả về` từ 200 tới 399 màu xanh lá.<br>- Nhãn `Mã trả về` từ 400 tới 499 màu cam.<br>- Nhãn `Mã trả về` từ 500 trở lên màu đỏ. |
| 4 | <a id="nkht-thoi-gian" name="nkht-thoi-gian"></a>Thời gian xử lý | - `Thời gian` là khoảng thời gian từ lúc máy chủ nhận lời gọi tới lúc trả phản hồi, đơn vị ms (mili giây).<br>- Dưới 300 ms: chữ màu thường.<br>- Từ 300 ms tới dưới 1000 ms: chữ màu cam.<br>- Từ 1000 ms trở lên: chữ màu đỏ, in đậm. |
| 5 | <a id="nkht-ma-truy-vet" name="nkht-ma-truy-vet"></a>Mã truy vết | - Theo [Mã truy vết - Quy tắc chung - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhat_ky_loi.md#nkl-ma-truy-vet).<br>- Mỗi lời gọi API có 01 `Mã truy vết` duy nhất, gồm 32 ký tự từ `0` tới `9` và từ `a` tới `f`.<br>- Hệ thống trả `Mã truy vết` cho bên gọi trong header `X-Request-Id` của phản hồi.<br>- Bản ghi lịch sử thay đổi dữ liệu và lời gọi ra hệ thống bên ngoài phát sinh trong lời gọi API mang cùng `Mã truy vết` với lời gọi đó. |
| 6 | <a id="nkht-che-du-lieu" name="nkht-che-du-lieu"></a>Che dữ liệu nhạy cảm | - Hệ thống không lưu giá trị gốc của header `authorization`, header `cookie` và trường mật khẩu trong nội dung yêu cầu.<br>- Các giá trị này hiển thị `***`. |
| 7 | Giá trị trống | Trường không có giá trị hiển thị `—`. |
| 8 | Phạm vi dữ liệu (đề xuất) | Danh sách hiển thị lời gọi API của toàn hệ thống, không giới hạn theo đơn vị của người dùng. |
| 9 | Menu | `Quản trị hệ thống` > `Nhật ký và sao lưu` > `Quản lý nhật ký hệ thống`. |
| 10 | Lưới | Theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach). |

---

<a id="nkht-mh01" name="nkht-mh01"></a>
##### 4.3.1.26.2. MH01 - Màn hình Danh sách nhật ký hệ thống

###### 4.3.1.26.2.1. Màn hình

![MH01 - Màn hình Danh sách nhật ký hệ thống](images/NKHT_MH01_Danh_sach.png)

###### 4.3.1.26.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý nhật ký hệ thống` | Control UI: Page Header.<br>- Mở từ menu theo quy tắc 9 tại [Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-quy-tac-chung).<br>- Dòng chữ nhỏ dưới tiêu đề: `Lời gọi API đến hệ thống - chỉ đọc, dùng để truy sự cố và soi độ trễ`. |
| **I. Khối Lọc, tìm kiếm thông tin** | - | - | Mở rộng | Control UI: Accordion.<br>- Nút `Thu gọn` ở góc phải trên của khối.<br>- Khi thu gọn, khối chỉ còn dòng `Bộ lọc tìm kiếm` và nút `Mở rộng`; giá trị lọc đã nhập được giữ nguyên.<br>- Các ô lọc xếp lưới 05 cột.<br>- Các tiêu chí có giá trị kết hợp theo điều kiện AND. |
| Mã truy vết | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã truy vết`.<br>- Tìm gần đúng theo `Mã truy vết`, không phân biệt chữ hoa, chữ thường, tự bỏ khoảng trắng đầu và cuối. |
| Đường dẫn | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập đường dẫn API`.<br>- Tìm gần đúng theo đường dẫn API kèm tham số, không phân biệt chữ hoa, chữ thường, tự bỏ khoảng trắng đầu và cuối. |
| Người gọi | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đăng nhập người gọi`.<br>- Tìm gần đúng theo `Người gọi`, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Phương thức | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `GET`<br>+ `POST`<br>+ `PUT`<br>+ `PATCH`<br>+ `DELETE`<br>- Lọc chính xác theo `Phương thức`. |
| Phân hệ | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và 05 phân hệ theo [Phân hệ - Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-phan-he).<br>- Lọc chính xác theo `Phân hệ`. |
| Kết quả | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `Chỉ lượt hỏng`: chỉ hiển thị lượt hỏng theo [Lượt hỏng và màu Mã trả về - Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-luot-hong). |
| Chậm hơn (ms) | Integer(10) | Không | Trống | Control UI: Input number.<br>- Placeholder: `1000`.<br>- Chỉ nhận số nguyên từ 0 trở lên.<br>- Lọc lời gọi có `Thời gian` lớn hơn giá trị nhập. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc lời gọi có `Thời điểm` từ 00:00 của ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc lời gọi có `Thời điểm` đến hết ngày này. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Danh sách lời gọi API** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Không có tiêu đề lưới; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Sắp xếp theo `Thời điểm` giảm dần; người dùng không sắp xếp theo tiêu đề cột.<br>- Lưới rộng hơn khung thì cuộn ngang; cột `Thao tác` cố định bên phải.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm máy chủ nhận lời gọi, định dạng `dd/mm/yyyy HH:mm`. |
| Phương thức | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- Phương thức HTTP của lời gọi. |
| Đường dẫn | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị 02 dòng.<br>- Dòng 1: `Tên API / chức năng` của lời gọi.<br>- Dòng 2, chữ nhỏ màu xám: đường dẫn API, kèm tham số sau dấu `?` khi lời gọi có tham số. |
| Người gọi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên đăng nhập của tài khoản gọi API, hoặc tên tài khoản kỹ thuật của hệ thống bên ngoài, tiến trình tự động.<br>- Lời gọi không xác định được tài khoản gọi: hiển thị `—`. |
| Mã trả về | Integer(10) | - | Theo bản ghi | Control UI: Badge.<br>- Mã trạng thái HTTP của phản hồi.<br>- Màu theo [Lượt hỏng và màu Mã trả về - Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-luot-hong). |
| Thời gian | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `[n] ms`, căn phải.<br>- Màu chữ theo [Thời gian xử lý - Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-thoi-gian). |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ IP của máy gửi lời gọi. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Hiển thị trên 01 dòng; mã dài hơn độ rộng cột thì cắt bằng dấu `…`.<br>- Rê chuột hiển thị Tooltip đủ mã. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định bên phải lưới.<br>- Gồm nút `Xem`: icon con mắt, Tooltip `Xem`, luôn hiển thị. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang.<br>- Dòng `Hiển thị [từ] - [đến] của [n] bản ghi` và các nút chuyển trang.<br>- Theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.1.26.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng Click menu `Quản lý nhật ký hệ thống`.<br>- Hệ thống mở MH01, các ô lọc ở giá trị mặc định, tải trang 1. |
| 2 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại ô `Mã truy vết`, `Đường dẫn`, `Người gọi`, `Chậm hơn (ms)`. Hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm. |
|  |  |  | **TH2 - Dữ liệu sai định dạng**: `Chậm hơn (ms)` không phải số nguyên từ 0 trở lên. Hệ thống tô viền đỏ ô, hiển thị `Chỉ nhập số nguyên từ 0 trở lên` dạng Inline dưới ô; không tìm kiếm. |
|  |  |  | **TH3 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`; không tìm kiếm. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị lời gọi API thỏa mãn đồng thời các tiêu chí lọc, đưa về trang 1, giữ số dòng hiển thị. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, xóa thông báo lỗi dưới các ô, rồi tải lại danh sách từ trang 1. |
| 4 | Thu gọn / Mở rộng | Button | - Người dùng Click `Thu gọn`: Hệ thống ẩn các ô lọc và nút, hiển thị dòng `Bộ lọc tìm kiếm` và nút `Mở rộng`.<br>- Người dùng Click `Mở rộng`: Hệ thống hiển thị lại khối lọc với giá trị đã nhập. |
| 5 | Lọc theo mã truy vết | Link | - Người dùng Click `Mã truy vết` trên 01 dòng của lưới.<br>- Hệ thống điền mã vào ô `Mã truy vết`, giữ các tiêu chí lọc khác, rồi tìm kiếm như chức năng `Tìm kiếm`. |
| 6 | Xem | Icon button | Hệ thống mở [MH02 - Popup Chi tiết lời gọi API - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-mh02) của lời gọi, chọn sẵn tab `Thông tin lời gọi`. |
| 7 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Khi đổi số dòng hiển thị, Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |

---

<a id="nkht-mh02" name="nkht-mh02"></a>
##### 4.3.1.26.3. MH02 - Popup Chi tiết lời gọi API

###### 4.3.1.26.3.1. Màn hình

![MH02 - Popup Chi tiết lời gọi API, tab Thông tin lời gọi](images/NKHT_MH02_Thong_tin_loi_goi.png)

![MH02 - Popup Chi tiết lời gọi API, tab Lịch sử thay đổi](images/NKHT_MH02_Lich_su_thay_doi.png)

![MH02 - Popup Chi tiết lời gọi API, tab Gọi ra ngoài](images/NKHT_MH02_Goi_ra_ngoai.png)

###### 4.3.1.26.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Chi tiết lời gọi API` | Control UI: Heading text.<br>- Popup mở khi người dùng Click `Xem` tại [MH01 - Màn hình Danh sách nhật ký hệ thống - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-mh01).<br>- Nút `×` ở góc phải tiêu đề.<br>- Nội dung dài hơn khung thì cuộn trong popup. |
| Thanh tab | - | - | `Thông tin lời gọi` | Control UI: Tab.<br>- Gồm 03 tab: `Thông tin lời gọi`, `Lịch sử thay đổi`, `Gọi ra ngoài`.<br>- Tab `Lịch sử thay đổi` và tab `Gọi ra ngoài` có nhãn tròn màu đỏ ghi số bản ghi ở góc trên bên phải tên tab, chỉ hiển thị khi số bản ghi lớn hơn 0. |
| **1. Tab Thông tin lời gọi** | - | - | - | Control UI: Section.<br>- Bảng Nhãn - Giá trị, mỗi hàng 03 cặp; trường từ `Tên API / chức năng` trở xuống mỗi trường chiếm 01 hàng. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Mã trả về | Integer(10) | - | Theo bản ghi | Control UI: Badge.<br>- Như cột `Mã trả về` tại MH01. |
| Người gọi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Người gọi` tại MH01. |
| Phân hệ | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- Theo [Phân hệ - Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-phan-he). |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label. |
| Phương thức | Enum(String(20)) | - | Theo bản ghi | Control UI: Label. |
| Thời gian | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `[n] ms`. |
| Kích thước phản hồi | Integer(19) | - | Theo bản ghi | Control UI: Label.<br>- Kích thước nội dung phản hồi, định dạng `[n] byte`, dấu chấm ngăn cách hàng nghìn.<br>- Hệ thống không ghi nhận kích thước: hiển thị `—`. |
| Mã lỗi | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Lời gọi là lượt hỏng: mã lỗi nghiệp vụ trong nội dung phản hồi (trường `messageCode`).<br>- Lời gọi khác: hiển thị `—`. |
| Tên API / chức năng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên chức năng của API được gọi. |
| Đường dẫn | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Đường dẫn API, không gồm tham số. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị đủ mã. |
| Tham số | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Chuỗi tham số sau dấu `?` của đường dẫn. |
| Trình duyệt | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Chuỗi nhận diện trình duyệt hoặc ứng dụng gửi lời gọi, lấy từ header `user-agent`. |
| <a id="nkht-noi-dung" name="nkht-noi-dung"></a>Thanh tab nội dung | - | - | `Request Body` | Control UI: Tab.<br>- Đặt dưới bảng Nhãn - Giá trị.<br>- Gồm 04 tab: `Request Header`, `Request Body`, `Response Header`, `Response Body`.<br>- Nội dung hiển thị trong khung nền xám nhạt, font chữ đơn cách (monospace), cuộn khi dài.<br>- Header: mỗi header 01 dòng `[tên header]: [giá trị]`.<br>- Nội dung dạng JSON: hiển thị xuống dòng, thụt lề theo cấp.<br>- Giá trị nhạy cảm che theo [Che dữ liệu nhạy cảm - Quy tắc chung - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-che-du-lieu).<br>- Phần đang chọn không có nội dung: hiển thị biểu tượng hộp rỗng và `Lượt gọi này không có dữ liệu ở phần trên`. |
| **2. Tab Lịch sử thay đổi** | List(Object) | - | 10 dòng/trang | Control UI: Data grid.<br>- Gồm các bản ghi lịch sử thay đổi dữ liệu có cùng `Mã truy vết` với lời gọi API.<br>- Dưới lưới có dòng `Hiển thị [từ] - [đến] của [n] bản ghi` và các nút chuyển trang.<br>- Không có bản ghi: hiển thị biểu tượng hộp rỗng và `Lời gọi này không sinh vết thay đổi nào`; ẩn liên kết `Mở màn đầy đủ (đã lọc theo mã truy vết)`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Hành động | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Theo [Hành động - Quy tắc chung - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](Quan_ly_lich_su_thay_doi.md#lstd-hanh-dong). |
| Đối tượng | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Mã kỹ thuật của loại đối tượng dữ liệu bị tác động, theo [Đối tượng - Quy tắc chung - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](Quan_ly_lich_su_thay_doi.md#lstd-doi-tuong). |
| Tên đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Tên của bản ghi dữ liệu bị tác động tại thời điểm ghi. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Gồm:<br>+ `Thành công`: nền xanh lá nhạt.<br>+ `Thất bại`: nền đỏ nhạt. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm nút `Xem`: icon con mắt, Tooltip `Xem`, luôn hiển thị. |
| Mở màn đầy đủ (đã lọc theo mã truy vết) | - | - | - | Control UI: Link.<br>- Đặt dưới lưới, căn trái.<br>- Chỉ hiển thị khi người dùng được phân quyền menu `Quản lý lịch sử thay đổi`. |
| **3. Tab Gọi ra ngoài** | List(Object) | - | 10 dòng/trang | Control UI: Data grid.<br>- Gồm các lời gọi từ hệ thống ra hệ thống bên ngoài có cùng `Mã truy vết` với lời gọi API.<br>- Dưới lưới có dòng `Hiển thị [từ] - [đến] của [n] bản ghi` và các nút chuyển trang.<br>- Không có bản ghi: hiển thị biểu tượng hộp rỗng và `Lời gọi này không gọi ra hệ thống ngoài nào`; ẩn liên kết `Mở màn đầy đủ (đã lọc theo mã truy vết)`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Hệ thống | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Mã hệ thống bên ngoài được gọi. |
| Tác vụ | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Tên tác vụ gọi tới hệ thống bên ngoài. |
| Đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Đối tượng của lời gọi ra ngoài, gồm tệp lưu trữ, mã bản tin hoặc khoảng thời gian đồng bộ. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Như cột `Trạng thái` của tab `Lịch sử thay đổi`. |
| Thời gian | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `[n] ms`, căn phải. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm nút `Xem`: icon con mắt, Tooltip `Xem`, luôn hiển thị. |
| Mở màn đầy đủ (đã lọc theo mã truy vết) | - | - | - | Control UI: Link.<br>- Đặt dưới lưới, căn trái.<br>- Chỉ hiển thị khi người dùng được phân quyền menu `Nhật ký tích hợp hệ thống`. |
| Đóng | - | - | - | Control UI: Button.<br>- Đặt ở chân popup, căn phải. |

###### 4.3.1.26.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển tab | Tab | Hệ thống hiển thị nội dung của tab được chọn, giữ popup đang mở. |
| 2 | Chuyển tab nội dung | Tab | Hệ thống hiển thị `Request Header`, `Request Body`, `Response Header` hoặc `Response Body` của lời gọi theo tab được chọn. |
| 3 | Xem lịch sử thay đổi | Icon button | Người dùng Click `Xem` trên 01 dòng của tab `Lịch sử thay đổi`. Hệ thống mở [MH03 - Popup Chi tiết lịch sử thay đổi - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-mh03) chồng lên MH02. |
| 4 | Xem lời gọi ra ngoài | Icon button | Người dùng Click `Xem` trên 01 dòng của tab `Gọi ra ngoài`. Hệ thống mở [MH04 - Popup Chi tiết lời gọi ra ngoài - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-mh04) chồng lên MH02. |
| 5 | Mở màn đầy đủ lịch sử thay đổi | Link | - Người dùng Click `Mở màn đầy đủ (đã lọc theo mã truy vết)` tại tab `Lịch sử thay đổi`.<br>- Hệ thống đóng MH02 và mở màn hình `Quản lý lịch sử thay đổi` tại vùng nội dung, theo [MH01 - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](Quan_ly_lich_su_thay_doi.md#lstd-mh01).<br>- Ô `Mã truy vết` của màn hình được điền sẵn `Mã truy vết` của lời gọi, danh sách lọc theo mã này. |
| 6 | Mở màn đầy đủ lời gọi ra ngoài | Link | - Người dùng Click `Mở màn đầy đủ (đã lọc theo mã truy vết)` tại tab `Gọi ra ngoài`.<br>- Hệ thống đóng MH02 và mở màn hình `Nhật ký tích hợp hệ thống` tại vùng nội dung.<br>- Ô tìm kiếm của màn hình được điền sẵn `Mã truy vết` của lời gọi, danh sách lọc theo mã này. |
| 7 | Phân trang | Pagination | Người dùng chuyển trang của lưới trong tab `Lịch sử thay đổi` hoặc `Gọi ra ngoài`. Hệ thống hiển thị trang được chọn, 10 dòng/trang. |
| 8 | Đóng | Button / Icon | Người dùng Click `Đóng`, icon `×`, Click vùng nền ngoài popup hoặc nhấn phím Esc. Hệ thống đóng popup, giữ MH01 với bộ lọc, trang và số dòng hiển thị đang có. |

---

<a id="nkht-mh03" name="nkht-mh03"></a>
##### 4.3.1.26.4. MH03 - Popup Chi tiết lịch sử thay đổi

###### 4.3.1.26.4.1. Màn hình

![MH03 - Popup Chi tiết lịch sử thay đổi](images/NKHT_MH03_Chi_tiet_lich_su_thay_doi.png)

###### 4.3.1.26.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Chi tiết lịch sử thay đổi` | Control UI: Heading text.<br>- Popup mở khi người dùng Click `Xem` trên 01 dòng của tab `Lịch sử thay đổi` tại [MH02 - Popup Chi tiết lời gọi API - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-mh02), chồng lên MH02.<br>- Nút `×` ở góc phải tiêu đề. |
| **1. Khối thông tin chung** | - | - | - | Control UI: Section.<br>- Bảng Nhãn - Giá trị, mỗi hàng 03 cặp; `Mã đối tượng` chiếm 01 hàng. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Người thực hiện | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên đăng nhập của tài khoản thực hiện thay đổi. |
| Địa chỉ IP | String(50) | - | Theo bản ghi | Control UI: Label. |
| Hành động | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Hành động` của tab `Lịch sử thay đổi` tại MH02. |
| Đối tượng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị 02 dòng.<br>- Dòng 1: tên hiển thị của loại đối tượng dữ liệu; loại đối tượng chưa khai báo tên hiển thị thì bỏ dòng này.<br>- Dòng 2, chữ nhỏ màu xám: mã kỹ thuật của loại đối tượng dữ liệu. |
| Tên đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Tên của bản ghi dữ liệu bị tác động tại thời điểm ghi. |
| Mã đối tượng | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Mã định danh của bản ghi dữ liệu bị tác động. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label.<br>- `Mã truy vết` của lời gọi API phát sinh thay đổi. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Như cột `Trạng thái` của tab `Lịch sử thay đổi` tại MH02. |
| Mã lỗi | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Trạng thái `Thất bại`: mã lỗi nghiệp vụ hệ thống trả về.<br>- Trạng thái `Thành công`: hiển thị `—`. |
| **2. Nội dung thay đổi** | List(Object) | - | - | Control UI: Data grid.<br>- Mỗi dòng là 01 trường dữ liệu bị thay đổi.<br>- Bảng không phân trang.<br>- Bản ghi không có nội dung thay đổi: thay cho bảng, hiển thị `—`. |
| Trường dữ liệu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên hiển thị của trường kèm mã trường; trường chưa khai báo tên hiển thị thì chỉ hiển thị mã trường. |
| Giá trị trước | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị lưu của trường trước khi thực hiện hành động; không có giá trị thì `—`. |
| Giá trị sau | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị lưu của trường sau khi thực hiện hành động; không có giá trị thì `—`. |
| Đóng | - | - | - | Control UI: Button.<br>- Đặt ở chân popup, căn phải. |

###### 4.3.1.26.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button / Icon | Người dùng Click `Đóng`, icon `×`, Click vùng nền ngoài popup hoặc nhấn phím Esc. Hệ thống đóng MH03, giữ MH02 ở tab `Lịch sử thay đổi`. |

---

<a id="nkht-mh04" name="nkht-mh04"></a>
##### 4.3.1.26.5. MH04 - Popup Chi tiết lời gọi ra ngoài

###### 4.3.1.26.5.1. Màn hình

![MH04 - Popup Chi tiết lời gọi ra ngoài](images/NKHT_MH04_Chi_tiet_loi_goi_ra_ngoai.png)

###### 4.3.1.26.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Chi tiết lời gọi ra ngoài` | Control UI: Heading text.<br>- Popup mở khi người dùng Click `Xem` trên 01 dòng của tab `Gọi ra ngoài` tại [MH02 - Popup Chi tiết lời gọi API - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-mh02), chồng lên MH02.<br>- Nút `×` ở góc phải tiêu đề. |
| **1. Khối thông tin chung** | - | - | - | Control UI: Section.<br>- Bảng Nhãn - Giá trị, mỗi hàng 03 cặp; `Đối tượng`, `Đường dẫn gọi`, `Thông báo lỗi` mỗi trường chiếm 01 hàng. |
| Thời điểm gọi | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Hệ thống | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Hệ thống` của tab `Gọi ra ngoài` tại MH02. |
| Tác vụ | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Tác vụ` của tab `Gọi ra ngoài` tại MH02. |
| Thời gian | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `[n] ms`. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Như cột `Trạng thái` của tab `Gọi ra ngoài` tại MH02. |
| Mã HTTP | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Mã trạng thái HTTP hệ thống bên ngoài trả về.<br>- Lời gọi không qua HTTP hoặc không có phản hồi: hiển thị `—`. |
| Đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Đối tượng` của tab `Gọi ra ngoài` tại MH02. |
| Đường dẫn gọi | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ đầy đủ của API bên ngoài được gọi. |
| Phương thức | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- Phương thức HTTP của lời gọi ra ngoài. |
| Người gọi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `Người gọi` của lời gọi API phát sinh lời gọi ra ngoài. |
| Mã truy vết | String(50) | - | Theo bản ghi | Control UI: Label. |
| Thông báo lỗi | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Trạng thái `Thất bại`: thông báo lỗi của lời gọi ra ngoài.<br>- Trạng thái `Thành công`: hiển thị `—`. |
| Thanh tab nội dung | - | - | `Request Body` | Control UI: Tab.<br>- Như [Thanh tab nội dung - MH02 - Popup Chi tiết lời gọi API - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](#nkht-noi-dung), hiển thị nội dung của lời gọi ra ngoài. |
| Đóng | - | - | - | Control UI: Button.<br>- Đặt ở chân popup, căn phải. |

###### 4.3.1.26.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển tab nội dung | Tab | Hệ thống hiển thị `Request Header`, `Request Body`, `Response Header` hoặc `Response Body` của lời gọi ra ngoài theo tab được chọn. |
| 2 | Đóng | Button / Icon | Người dùng Click `Đóng`, icon `×`, Click vùng nền ngoài popup hoặc nhấn phím Esc. Hệ thống đóng MH04, giữ MH02 ở tab `Gọi ra ngoài`. |
