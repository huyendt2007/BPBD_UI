### 4.3.2.17. Nhập liệu hồ sơ giấy Phiếu đăng ký

#### 4.3.2.17.1. Mục đích

\- Cho phép Cán bộ giải quyết hồ sơ nhập dữ liệu nghiệp vụ Phiếu đăng ký từ hồ sơ giấy đã được tiếp nhận và đã hoàn tất thu phí/miễn phí tại quầy, xem trước dữ liệu và gửi duyệt hồ sơ.

\- Chức năng gồm 04 màn hình: Danh sách hồ sơ chờ nhập liệu, Xem chi tiết hồ sơ chờ nhập liệu, Nhập liệu hồ sơ giấy Phiếu đăng ký và Xem trước hồ sơ giấy Phiếu đăng ký.

\- Danh sách hồ sơ chờ nhập liệu tại chức năng này chỉ hiển thị hồ sơ giấy có Loại đăng ký thuộc nhóm Phiếu đăng ký. Danh sách này hiển thị tại Tab "Hồ sơ chờ nhập liệu" của menu con "Phiếu đăng ký", cùng hồ sơ giấy ở trạng thái "Bị trả lại", theo [MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh01). Hồ sơ giấy của các loại hồ sơ khác hiển thị tại menu con tương ứng của menu "Kiểm tra và xử lý hồ sơ".

\- Chức năng này áp dụng cho các Loại đăng ký thuộc nhóm Phiếu đăng ký:

\+ "Đăng ký lần đầu".

\+ "Đăng ký thay đổi".

\+ "Xóa đăng ký".

\+ "Thông báo xử lý tài sản bảo đảm lần đầu".

\+ "Thay đổi thông báo xử lý tài sản bảo đảm".

\+ "Xóa đăng ký thông báo xử lý tài sản bảo đảm".

*a. Phân quyền*

\- NSD có vai trò Cán bộ giải quyết hồ sơ: Được phép mở hồ sơ giấy chờ nhập liệu, xem thông tin tiếp nhận/thu phí, tra cứu hồ sơ tham chiếu, nhập/cập nhật dữ liệu Phiếu đăng ký, xem trước, gửi duyệt hồ sơ và hủy thao tác nhập liệu.

\- NSD có vai trò Cán bộ tiếp nhận: Không được nhập dữ liệu nghiệp vụ Phiếu đăng ký; chỉ được xem thông tin tiếp nhận nếu được phân quyền.

\- NSD có vai trò Cán bộ kế toán: Không được nhập dữ liệu nghiệp vụ Phiếu đăng ký; chỉ được xem thông tin thu phí nếu được phân quyền.

*b. Điều kiện thực hiện*

\- NSD đã đăng nhập Website quản trị và có quyền nhập liệu hồ sơ giấy Phiếu đăng ký.

\- Hồ sơ có Nguồn tiếp nhận là "Cán bộ nhập liệu" và Loại đăng ký thuộc nhóm Phiếu đăng ký.

\- Hồ sơ đang ở trạng thái "Chờ giải quyết", hoặc trạng thái "Bị trả lại" khi Cán bộ bấm Cập nhật tại Tab Hồ sơ chờ nhập liệu của menu con "Phiếu đăng ký".

\- Hồ sơ có Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí" theo [BR-UCPS-001] và [BR-UCPS-006].


<a id="432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu"></a>
#### 4.3.2.17.2. MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu

##### 4.3.2.17.2.1. Màn hình

![Danh sách hồ sơ chờ nhập liệu](images/MH01_Danh_sach_ho_so_cho_nhap_lieu.png)

##### 4.3.2.17.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Mã hồ sơ | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Mã hồ sơ giấy, không phân biệt hoa thường, tự động trim space. |
| Số đơn giấy | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Số đơn giấy ghi nhận tại bước tiếp nhận. |
| Người yêu cầu | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Người nộp hồ sơ | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Loại đăng ký | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đăng ký lần đầu<br>+ Đăng ký thay đổi<br>+ Xóa đăng ký<br>+ Thông báo xử lý tài sản bảo đảm lần đầu<br>+ Thay đổi thông báo xử lý tài sản bảo đảm<br>+ Xóa đăng ký thông báo xử lý tài sản bảo đảm |
| Trạng thái lệ phí | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đã thu<br>+ Miễn phí |
| Cán bộ tiếp nhận | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Họ và tên Cán bộ tiếp nhận. |
| Từ ngày tiếp nhận | Date | Không | Ngày 01 của tháng hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Tuân thủ [BR-VAL-007]. |
| Đến ngày tiếp nhận | Date | Không | Ngày hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Tuân thủ [BR-VAL-007]. |
| Tìm kiếm | - | Không | - | - Control UI: Button .<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Xóa bộ lọc | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **II. Bảng danh sách hồ sơ chờ nhập liệu** | - | Có | 20 bản ghi/trang | - Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Chỉ hiển thị hồ sơ giấy có Loại đăng ký thuộc nhóm Phiếu đăng ký, trạng thái "Chờ giải quyết" hoặc "Bị trả lại" và Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí" theo [BR-UCPS-001].<br>- Chỉ hiển thị hồ sơ trong phạm vi đơn vị của Cán bộ đăng nhập.<br>- Sắp xếp mặc định theo Ngày tiếp nhận giảm dần.<br>- Phân trang 20 bản ghi/trang.<br>- Trạng thái không có dữ liệu: hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Có | Theo trang | Số thứ tự dòng trên trang kết quả. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Chỉ đọc. |
| Số đơn giấy | String(50) | Có | Theo hồ sơ tiếp nhận | Chỉ đọc. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ tiếp nhận | Tên cá nhân/tổ chức yêu cầu đăng ký. |
| Người nộp hồ sơ | String(255) | Không | Theo hồ sơ tiếp nhận | Người trực tiếp nộp hồ sơ giấy. |
| Loại đăng ký | Enum(String(50)) | Có | Theo hồ sơ tiếp nhận | Xác định khối nhập liệu nghiệp vụ được mở khi Cán bộ chọn "Tạo hồ sơ". |
| Ngày tiếp nhận | Datetime | Có | Theo hồ sơ tiếp nhận | Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái lệ phí | Enum(String(50)) | Có | Theo thông tin thu phí | Hiển thị dạng nhãn trạng thái (Badge), gồm:<br>- "Đã thu"<br>- "Miễn phí" |
|  Số tiền đã thu | Decimal(18,0) | Có | Theo thông tin thu phí | Hiển thị số tiền đã thu; trường hợp miễn phí hiển thị "Miễn phí". |
| Trạng thái hồ sơ | Enum(String(50)) | Có | Theo hồ sơ | Hiển thị dạng nhãn trạng thái (Badge), gồm:<br>- "Chờ giải quyết"<br>- "Bị trả lại" |
| Cán bộ tiếp nhận | String(255) | Có | Theo hồ sơ tiếp nhận | Họ và tên Cán bộ đã tiếp nhận hồ sơ giấy. |
| Thao tác | - | - | - | - Control UI: Nút trên dòng dữ liệu, mỗi dòng hiển thị 02 nút theo trạng thái hồ sơ.<br>- Gồm:<br>+ Tạo hồ sơ: chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết".<br>+ Cập nhật: chỉ hiển thị với hồ sơ ở trạng thái "Bị trả lại".<br>+ Từ chối: hiển thị với hồ sơ ở trạng thái "Chờ giải quyết" hoặc "Bị trả lại". |

##### 4.3.2.17.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Nút | TH1 (Khoảng ngày không hợp lệ): "Từ ngày tiếp nhận" lớn hơn "Đến ngày tiếp nhận". Vi phạm [BR-VAL-007], hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm. |
|  |  |  | TH2 (Không có dữ liệu trả về): Hệ thống hiển thị:<br>+ Bảng kết quả: 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
|  |  |  | TH Hợp lệ: Hệ thống tìm kiếm hồ sơ chờ nhập liệu theo điều kiện lọc và phạm vi quyền dữ liệu của Cán bộ, hiển thị kết quả lên bảng danh sách. |
| 2 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ nhập liệu. |
| 3 | Click dòng dữ liệu | Row Click | TH1 (Hồ sơ ở trạng thái "Chờ giải quyết"): Hệ thống mở [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu](#432173-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu). |
|  |  |  | TH2 (Hồ sơ ở trạng thái "Bị trả lại"): Hệ thống mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43233-mh02---man-hinh-xem-chi-tiet-phieu-dang-ky) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; thanh nút gồm Cập nhật, Đóng. |
| 4 | Tạo hồ sơ | Nút | Chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết". Hệ thống xác định Loại đăng ký của dòng hồ sơ và mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký](#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky) với khối nhập liệu nghiệp vụ tương ứng. |
| 5 | Cập nhật | Nút | Chỉ hiển thị với hồ sơ ở trạng thái "Bị trả lại". Hệ thống thực hiện:<br>+ Mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký](#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky).<br>+ Điền sẵn toàn bộ dữ liệu của hồ sơ theo bản ghi đã chọn trên danh sách lên màn Nhập liệu để người dùng cập nhật lại thông tin.<br>+ Tải sẵn dữ liệu tra cứu đã lưu ở lần xử lý trước, người dùng không phải click "Tra cứu" lại; nếu người dùng sửa dữ liệu tra cứu thì click "Tra cứu" để lấy kết quả mới.<br>+ Với Loại đăng ký cần hồ sơ tham chiếu (Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm và các loại thay đổi, xóa thông báo): tự động điền Số tham chiếu và tải sẵn dữ liệu hồ sơ tham chiếu vào biểu mẫu.<br>+ Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối Thông tin tiếp nhận và thu phí: khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, mặc định mở rộng; liệt kê các lần hồ sơ bị trả lại theo Thời điểm trả lại giảm dần, mỗi lần gồm Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm) và Thời điểm trình ký lại (chỉ hiển thị khi hồ sơ đã được trình ký lại sau lần trả lại đó).<br>+ Sau khi cập nhật, người dùng trình ký lại theo chức năng tại màn Nhập liệu. |
| 6 | Từ chối | Nút | Áp dụng cho hồ sơ ở trạng thái "Chờ giải quyết" hoặc "Bị trả lại". Hiển thị trên dòng dữ liệu tại cột Thao tác, theo quyền của Cán bộ giải quyết. |
|  |  |  | TH1 (Hồ sơ không còn đủ điều kiện xử lý): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc "Bị trả lại". Vi phạm [BR-DK-026], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở popup từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống mở [MH05 - Popup Từ chối hồ sơ](#432176-mh05---popup-tu-choi-ho-so). Các trường hợp kiểm tra khi Cán bộ nhập và xác nhận từ chối mô tả tại MH05. |

<a id="432173-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu"></a>
#### 4.3.2.17.3. MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu

##### 4.3.2.17.3.1. Màn hình

![Xem chi tiết hồ sơ chờ nhập liệu](images/MH02_Xem_chi_tiet_ho_so_cho_nhap_lieu.png)

##### 4.3.2.17.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo cấu trúc "Chi tiết hồ sơ chờ nhập liệu: `Mã hồ sơ`". |
| **Khối Thông tin tiếp nhận** | - | - | - | |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số đơn giấy | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Nguồn tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Hình thức tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Thời điểm tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Đơn vị tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Cán bộ tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| **Khối Thông tin người yêu cầu** | - | - | - | |
| Loại khách hàng | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Mã tài khoản trực tuyến | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Loại khách hàng` = "Có tài khoản trực tuyến". |
| Họ tên/Tên tổ chức | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số điện thoại | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Email | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Quốc gia | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Tỉnh/thành phố | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Phường/Xã | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Quốc gia là Việt Nam theo [BR-VAL-015]. |
| Địa chỉ chi tiết | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Ghi chú tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| **Khối Thông tin người nộp hồ sơ** | - | - | - | |
| Họ tên | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Giấy tờ định danh | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số điện thoại | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Email | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Quan hệ với người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Phương thức nhận kết quả | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Địa chỉ nhận kết quả | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Phương thức nhận kết quả` = "Qua dịch vụ bưu chính". |
| Email nhận kết quả | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Phương thức nhận kết quả` = "Cách thức điện tử". |
| **Khối Thông tin loại đăng ký và lệ phí** | - | - | - | |
| Loại đăng ký | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Xác định khối nhập liệu nghiệp vụ được mở khi Cán bộ chọn "Tạo hồ sơ". |
| Mã khoản phải thu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số tiền phải thu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. Chỉ hiển thị số tiền kèm đơn vị VNĐ, không hiển thị mã biểu phí và tên khoản phí. |
| Số tiền đã thu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Hình thức thu phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số biên lai/chứng từ | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Thời điểm thu phí/xác nhận miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Cán bộ thu phí/xác nhận miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Đối tượng miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi hồ sơ có ghi nhận đối tượng miễn phí. |
| Lý do miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Trạng thái lệ phí` = "Miễn phí". |
| Trạng thái lệ phí | - | - | - | Control UI: Badge trạng thái, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Trạng thái hồ sơ | - | - | - | Control UI: Badge trạng thái, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| **Khối Tài liệu đính kèm** | List(Object) | - | - | Control UI: Data grid (Read-only).<br>- Gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`; lấy theo dữ liệu bản ghi.<br>- Không có nút `Tải file`, icon `Xóa` và nút `Thêm tài liệu`.<br>- Hồ sơ không có tài liệu đính kèm: ẩn toàn bộ khối. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text (Read-only).<br>- Cột hẹp, căn giữa. |
| Tên tài liệu, văn bản | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Text (Read-only). |
| File đính kèm | File | - | Lấy theo dữ liệu bản ghi | Control UI: Text (Read-only).<br>- Hiển thị biểu tượng loại tệp, tên tệp, dung lượng.<br>- Dòng tài liệu chưa có tệp đính kèm hiển thị `--`. |
| Thao tác | Action | - | - | Control UI: Icon button có tooltip.<br>- Cột hẹp, căn giữa.<br>- `Xem file`, `Tải file`; dòng tài liệu chưa có tệp đính kèm hiển thị `--`.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **Khối Lịch sử trạng thái** | - | - | - | Control UI: Danh sách dòng lịch sử, chỉ đọc. |
| Thời điểm | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Trạng thái | - | - | - | Control UI: Badge trạng thái, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Nội dung xử lý | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| **Thanh nút** | - | Có | - | - Control UI: Nhóm nút ở cuối màn hình, căn phải.<br>- Gồm các nút: "Quay lại", "Từ chối", "Tạo hồ sơ".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.17.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Icon button | Hệ thống mở nội dung tệp tin đính kèm của dòng tài liệu trong một tab mới của trình duyệt. |
| 2 | Tải file | Icon button | Hệ thống tải tệp tin đính kèm của dòng tài liệu về máy người dùng, giữ nguyên tên tệp và định dạng gốc đã đính kèm. |
| 3 | Tạo hồ sơ | Nút | TH1 (Hồ sơ không còn đủ điều kiện nhập liệu): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc `Trạng thái lệ phí` không còn là "Đã thu"/"Miễn phí". Vi phạm [BR-DK-026], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở màn hình nhập liệu. |
|  |  |  | TH Hợp lệ: Hệ thống xác định `Loại đăng ký` của hồ sơ và mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký](#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky) với khối nhập liệu nghiệp vụ tương ứng. |
| 4 | Từ chối | Nút | TH1 (Hồ sơ không còn đủ điều kiện xử lý): Hồ sơ không còn ở trạng thái "Chờ giải quyết". Vi phạm [BR-DK-026], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở popup từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống mở [MH05 - Popup Từ chối hồ sơ](#432176-mh05---popup-tu-choi-ho-so). Các trường hợp kiểm tra khi Cán bộ nhập và xác nhận từ chối mô tả tại MH05. |
|  |  |  | Sau khi hồ sơ chuyển sang trạng thái "Bị từ chối", hệ thống ẩn toàn bộ nút thao tác nghiệp vụ trên màn hình chi tiết (bao gồm "Tạo hồ sơ" và "Từ chối"), chỉ còn nút "Quay lại" để xem thông tin và quay về danh sách. Hồ sơ không còn hiển thị trong danh sách hồ sơ chờ nhập liệu. |
| 5 | Quay lại | Nút | Hệ thống đóng màn hình chi tiết và quay về [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu), giữ nguyên điều kiện tìm kiếm trước đó. |

<a id="432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky"></a>
#### 4.3.2.17.4. MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký

##### 4.3.2.17.4.1. Màn hình

![Nhập liệu hồ sơ giấy Phiếu đăng ký](images/MH03_Nhap_lieu_ho_so_giay_Phieu_dang_ky.png)

##### 4.3.2.17.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Thông tin tiếp nhận và thu phí** | | | | |
| Khối Thông tin tiếp nhận và thu phí | Text(1000) | Có | Thu gọn | - Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Mặc định thu gọn, cho phép mở rộng.<br>- Toàn bộ dữ liệu chỉ đọc. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>- Mã hồ sơ giấy do hệ thống sinh khi tiếp nhận. |
| Số đơn giấy | String(50) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc. |
| Thời điểm tiếp nhận | Datetime | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Cán bộ tiếp nhận | String(255) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc. |
| Loại đăng ký | Enum(String(50)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>- Lấy theo thông tin hồ sơ. |
| Số biên lai/chứng từ | String(50) | Không | Theo hồ sơ tiếp nhận| - Control UI: Label.<br>- Chỉ đọc. |
| Loại tài khoản | Decimal(18,0) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc. |
| Tài liệu tiếp nhận | List(Object) | Không | Theo hồ sơ tiếp nhận | - Control UI: Khối thu gọn/mở rộng (Accordion), chứa Data grid (Read-only).<br>- Mặc định thu gọn.<br>- Bảng gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm` (biểu tượng loại tệp, tên tệp, dung lượng), `Thao tác`.<br>- Cột `Thao tác`: icon `Xem file` (mở tệp tại một tab riêng), `Tải file` (tải xuống theo quyền).<br>- Chỉ đọc. |
| **II. Tra cứu hồ sơ tham chiếu** | | | | |
| *Khối Tra cứu hồ sơ tham chiếu* | - | Không | Ẩn | - Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Khi hiển thị, mặc định mở rộng, cho phép Cán bộ thu gọn/mở rộng bằng cách nhấp vào tiêu đề khối.<br>- Chỉ hiển thị khi Loại đăng ký là:<br>- "Đăng ký thay đổi"<br>- "Xóa đăng ký"<br>- "Thông báo xử lý tài sản bảo đảm lần đầu"<br>- "Thay đổi thông báo xử lý tài sản bảo đảm"<br>- "Xóa đăng ký thông báo xử lý tài sản bảo đảm" <br> - Bao gồm thông tin: <br>+ `Số đăng ký lần đầu` <br>+ Nút `Tra cứu`<br>+ Dòng hướng dẫn nhập liệu |
| Số đăng ký lần đầu | String(50) | Có | Trống | - Control UI: Textbox. <br> - Hệ thống Tự động trim space theo [BR-VAL-001]. |
| Tra cứu | - | Có | - | - Control UI: Button |
| Thông báo lỗi tra cứu | Text(500) | Không | Ẩn | - Control UI: Label thông báo lỗi dạng Inline.<br>- Chỉ hiển thị khi tra cứu không hợp lệ, vị trí ngay dưới dòng hướng dẫn của Khối II.<br>- Nội dung thông báo theo từng trường hợp tại bảng Chức năng trên màn hình. |
| **III. Chi tiết Nhập liệu hồ sơ** | | | | |
| Khối Chi tiết hồ sơ Phiếu đăng ký | -| Có | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Hiển thị màn hình nhập liệu nghiệp vụ tương ứng theo từng Loại đăng ký. Giữ nguyên cấu trúc trường dữ liệu, điều kiện hiển thị, điều kiện bắt buộc, bảng con, popup và quy tắc kiểm tra của màn hình nguồn. <br> - Tại các màn hình nhập liệu thì Hệ thống tự động điền sẵn ` Cơ quan tiếp nhận` dựa trên Thông tin Hồ sơ tiếp nhận đã nhập. Tự động ghi nhận thông tin Người yêu cầu đăng ký theo thông tin Hồ sơ tiếp nhận đã nhập liệu.|
| Thêm Người đăng ký làm Bên bảo đảm | - | Không | Theo màn hình nguồn | - Control UI: Nút có tên động.<br>- Hiển thị tại Bảng Bên bảo đảm của màn hình nhập liệu Loại đăng ký "Đăng ký lần đầu" và "Đăng ký thay đổi".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Thêm Người đăng ký làm Bên nhận bảo đảm | - | Không | Theo màn hình nguồn | - Control UI: Nút có tên động.<br>- Hiển thị tại Bảng Bên nhận bảo đảm của màn hình nhập liệu Loại đăng ký "Đăng ký lần đầu" và "Đăng ký thay đổi".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **Nếu Loại đăng ký là "Đăng ký lần đầu"** | | | | |
| Màn hình nhập liệu Đăng ký lần đầu | - | Có | Hiển thị | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Hiển thị ngay khi mở màn hình, không phụ thuộc kết quả tra cứu.<br>- Hiển thị các trường thông tin giống [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd)|
| **Nếu Loại đăng ký là "Đăng ký thay đổi"** | | | | |
| Màn hình nhập liệu Đăng ký thay đổi | - | Không | Ẩn | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Chỉ hiển thị sau khi Cán bộ bấm "Tra cứu" tại Khối II và hệ thống trả về hồ sơ tham chiếu hợp lệ.<br>- Hiển thị giống [Màn hình Nhập thông tin đăng ký thay đổi - Đăng ký thay đổi Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md#4123-uc0025mh02---man-hinh-nhap-thong-tin-dang-ky-thay-doi).<br>- Hệ thống tự động điền sẵn các giá trị trên màn hình theo thông tin tương ứng của Hồ sơ tra cứu được. |
| **Nếu Loại đăng ký là "Xóa đăng ký"** | | | | |
| Màn hình nhập liệu Xóa đăng ký | - | Không | Ẩn | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Chỉ hiển thị sau khi Cán bộ bấm "Tra cứu" tại Khối II và hệ thống trả về hồ sơ tham chiếu hợp lệ.<br>- Hiển thị giống [Màn hình Nhập thông tin xóa đăng ký - Xóa đăng ký Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Xoa_dang_ky_BPBD.md#4133-uc026mh02---man-hinh-nhap-thong-tin-xoa-dang-ky).<br>- Dữ liệu hồ sơ gốc/đăng ký thay đổi gần nhất được tự động điền vào form.<br>- Phạm vi tài sản xóa đăng ký và hiển thị tài sản "Đã hủy" theo [BR-DK-040].<br>- Không hiển thị trường "Tải lên tài liệu chứng minh căn cứ xóa đăng ký (pdf)" của màn hình nguồn; tài liệu của hồ sơ giấy xem tại Khối I. Thông tin tiếp nhận và thu phí. |
| **Nếu Loại đăng ký là "Thông báo xử lý tài sản bảo đảm lần đầu"** | | | | |
| Màn hình nhập liệu Thông báo xử lý tài sản bảo đảm lần đầu | - | Không | Ẩn | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Chỉ hiển thị sau khi Cán bộ bấm "Tra cứu" tại Khối II và hệ thống trả về hồ sơ tham chiếu hợp lệ.<br>- Hiển thị giống [Màn hình Nhập thông tin đăng ký thông báo xử lý lần đầu - Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md#41531-mh02---man-hinh-nhap-thong-tin-dang-ky-thong-bao-xu-ly-lan-dau).<br>- Dữ liệu hồ sơ gốc được tự động điền vào form.<br>- Danh sách tài sản bảo đảm được tự động điền để Cán bộ tích chọn tài sản xử lý. |
| **Nếu Loại đăng ký là "Thay đổi thông báo xử lý tài sản bảo đảm"** | | | | |
| Màn hình nhập liệu Thay đổi thông báo xử lý tài sản bảo đảm | - | Không | Ẩn | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Chỉ hiển thị sau khi Cán bộ bấm "Tra cứu" tại Khối II và hệ thống trả về hồ sơ tham chiếu hợp lệ.<br>- Hiển thị giống [Màn hình Nhập thông tin thay đổi thông báo xử lý - Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md#41541-mh02---man-hinh-nhap-thong-tin-thay-doi-thong-bao-xu-ly).<br>- Dữ liệu thông báo có hiệu lực gần nhất được tự động điền vào form. |
| **Nếu Loại đăng ký là "Xóa đăng ký thông báo xử lý tài sản bảo đảm"** | | | | |
| Màn hình nhập liệu Xóa đăng ký thông báo xử lý tài sản bảo đảm | - | Không | Ẩn | - Control UI: Khối nhúng màn hình nhập liệu nghiệp vụ.<br>- Chỉ hiển thị sau khi Cán bộ bấm "Tra cứu" tại Khối II và hệ thống trả về hồ sơ tham chiếu hợp lệ.<br>- Hiển thị giống [Màn hình Nhập thông tin xóa thông báo xử lý - Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md#41551-mh02---man-hinh-nhap-thong-tin-xoa-thong-bao-xu-ly).<br>- Dữ liệu thông báo đang có hiệu lực được tự động điền vào form.|
| **IV. Thanh tác vụ** | - | Có | - | - Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị khi Cán bộ cuộn trang.<br>- Gồm các nút: "Hủy bỏ", "Tiếp tục".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
##### 4.3.2.17.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tra cứu | Nút | Chỉ hiển thị tại Khối II khi Loại đăng ký cần hồ sơ tham chiếu theo [BR-DK-036]. |
|  |  |  | TH1 (Bỏ trống trường bắt buộc): Vi phạm [BR-VAL-001]. Hệ thống tô viền đỏ ô trống và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập tương ứng. Không thực hiện tra cứu. |
|  |  |  | TH2 (Không tìm thấy hồ sơ theo số đăng ký đã nhập): Vi phạm [BR-DK-036], hiển thị [MSG-ERR-DK-014] dạng Inline tại Khối II. Không hiển thị Khối III. |
|  |  |  | TH3 (Hồ sơ tham chiếu chưa ở trạng thái "Hoàn thành"): Vi phạm [BR-DK-020], hiển thị [MSG-ERR-DK-002] dạng Inline tại Khối II. Không hiển thị Khối III. |
|  |  |  | TH4 (Hồ sơ tham chiếu bị ngăn chặn/tạm dừng giao dịch): Vi phạm [BR-DK-021], hiển thị [MSG-ERR-DK-003] dạng Inline tại Khối II. Không hiển thị Khối III. |
|  |  |  | TH5 (Tồn tại hồ sơ liên quan đang xử lý): Vi phạm [BR-DK-022], hiển thị [MSG-ERR-DK-004] dạng Inline tại Khối II. Không hiển thị Khối III. |
|  |  |  | TH6 (Loại đăng ký là "Thông báo xử lý tài sản bảo đảm lần đầu", "Thay đổi thông báo xử lý tài sản bảo đảm" hoặc "Xóa đăng ký thông báo xử lý tài sản bảo đảm"): Hệ thống kiểm tra theo yêu cầu tại [BR-DK-023].<br>- Vi phạm: Hiển thị [MSG-ERR-DK-006], [MSG-ERR-DK-007], [MSG-ERR-DK-018], [MSG-ERR-DK-019] hoặc [MSG-ERR-DK-028] theo tình huống, dạng Inline tại Khối II.<br>- Không hiển thị Khối III.<br>- Các trường hợp chưa Hoàn thành, bị ngăn chặn, có hồ sơ liên quan đang xử lý thực hiện theo TH3, TH4, TH5. |
|  |  |  | TH6a (Loại đăng ký là "Xóa đăng ký"): Hệ thống kiểm tra theo yêu cầu tại [BR-DK-040].<br>- Vi phạm: Hiển thị [MSG-ERR-DK-020], [MSG-ERR-DK-018] hoặc [MSG-ERR-DK-019] theo tình huống, dạng Inline tại Khối II.<br>- Không hiển thị Khối III.<br>- Các trường hợp chưa Hoàn thành, bị ngăn chặn, có hồ sơ liên quan đang xử lý thực hiện theo TH3, TH4, TH5. |
|  |  |  | TH6b (Loại đăng ký là "Đăng ký thay đổi"): Hệ thống kiểm tra theo yêu cầu tại [BR-DK-041].<br>- Vi phạm: Hiển thị [MSG-ERR-DK-021], [MSG-ERR-DK-018] hoặc [MSG-ERR-DK-019] theo tình huống, dạng Inline tại Khối II.<br>- Không hiển thị Khối III.<br>- Các trường hợp chưa Hoàn thành, bị ngăn chặn, có hồ sơ liên quan đang xử lý thực hiện theo TH3, TH4, TH5.<br>- Hồ sơ đang có Thông báo xử lý tài sản bảo đảm còn hiệu lực không bị chặn.<br>- Tài sản "Đang xử lý tài sản" bị khóa tại Khối III (không được Rút bớt, không được Sửa thông tin) theo quy định tại [Màn hình Nhập thông tin đăng ký thay đổi - Đăng ký thay đổi Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md#4123-uc0025mh02---man-hinh-nhap-thong-tin-dang-ky-thay-doi). |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>+ Hiển thị Khối III - Chi tiết Nhập liệu hồ sơ tương ứng với Loại đăng ký của hồ sơ.<br>+ Tự động điền dữ liệu hồ sơ gốc/thông báo gốc vào Khối III.<br>+ Đưa con trỏ vào trường nhập liệu đầu tiên cần Cán bộ bổ sung. |
|  |  |  | TH7 (Cán bộ sửa lại "Số đăng ký lần đầu" sau khi đã tra cứu thành công): Hệ thống thực hiện tra cứu theo các TH đã nêu ở trên. |
| 2 | Thêm Người đăng ký làm Bên bảo đảm | Nút | - Hiển thị tại Bảng Bên bảo đảm của màn hình nhập liệu Loại đăng ký "Đăng ký lần đầu" và "Đăng ký thay đổi".<br>- Nhãn tên động và quy tắc ẩn/hiện áp dụng đúng theo quy định đã nêu tại [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd) và [Màn hình Nhập thông tin đăng ký thay đổi - Đăng ký thay đổi Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md#4123-uc0025mh02---man-hinh-nhap-thong-tin-dang-ky-thay-doi): nút chỉ hiển thị ở lần nhập liệu đầu tiên, sau khi Cán bộ click 01 lần thì ẩn nút.<br>- Xử lý khi click nút: Hệ thống tự động điền dữ liệu của Người yêu cầu đăng ký theo thông tin Hồ sơ tiếp nhận đã nhập vào các trường Tên, Quốc gia [DM_09], Tỉnh/Thành phố (Danh mục địa bàn), Phường/Xã (Danh mục địa bàn) (chỉ khi Quốc gia là Việt Nam theo [BR-VAL-015]), Địa chỉ chi tiết; cho phép Cán bộ chỉnh sửa lại dòng vừa thêm theo đúng hồ sơ giấy. |
| 3 | Thêm Người đăng ký làm Bên nhận bảo đảm | Nút | - Hiển thị tại Bảng Bên nhận bảo đảm của màn hình nhập liệu Loại đăng ký "Đăng ký lần đầu" và "Đăng ký thay đổi".<br>- Nhãn tên động và quy tắc ẩn/hiện áp dụng đúng theo quy định đã nêu tại [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd) và [Màn hình Nhập thông tin đăng ký thay đổi - Đăng ký thay đổi Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md#4123-uc0025mh02---man-hinh-nhap-thong-tin-dang-ky-thay-doi): nút chỉ hiển thị ở lần nhập liệu đầu tiên, sau khi Cán bộ click 01 lần thì ẩn nút.<br>- Xử lý khi click nút: Hệ thống tự động điền dữ liệu của Người yêu cầu đăng ký theo thông tin Hồ sơ tiếp nhận đã nhập vào các trường Tên, Quốc gia [DM_09], Tỉnh/Thành phố (Danh mục địa bàn), Phường/Xã (Danh mục địa bàn) (chỉ khi Quốc gia là Việt Nam theo [BR-VAL-015]), Địa chỉ chi tiết; cho phép Cán bộ chỉnh sửa lại dòng vừa thêm theo đúng hồ sơ giấy. |
| 4 | Tiếp tục | Nút | TH1 (Dữ liệu chưa hợp lệ): Hệ thống kiểm tra theo quy tắc của màn hình nhập liệu Website khách hàng tương ứng với Loại đăng ký; nếu vi phạm, hiển thị lỗi tại trường/khối tương ứng theo Business Rule và MessageList đã tham chiếu trong tài liệu nguồn. Không mở màn hình Xem trước. |
|  |  |  | TH2 (Loại đăng ký cần hồ sơ tham chiếu nhưng chưa tra cứu thành công hoặc dữ liệu tham chiếu đã hết hiệu lực khi kiểm tra lại): Vi phạm [BR-DK-036], hiển thị [MSG-ERR-DK-014], [MSG-ERR-DK-002], [MSG-ERR-DK-003] hoặc [MSG-ERR-DK-004] theo tình huống; riêng Loại đăng ký "Xóa đăng ký" kiểm tra thêm theo [BR-DK-040]; "Đăng ký thay đổi" kiểm tra thêm theo [BR-DK-041]; Thông báo xử lý tài sản kiểm tra lại theo [BR-DK-023]. Không mở màn hình Xem trước. |
|  |  |  | TH3 (Phát hiện tài sản trùng lặp): Chỉ áp dụng khi Loại đăng ký là "Đăng ký lần đầu" hoặc "Đăng ký thay đổi". Hệ thống đối chiếu tài sản bảo đảm đang nhập theo [BR-DK-037]; nếu có tài sản trùng với Phiếu đăng ký khác trên hệ thống, hệ thống hiển thị [MSG-CFM-DK-017] theo [BR-DK-029] kèm danh sách Số đăng ký trùng. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": đóng popup, giữ nguyên màn hình nhập liệu để Cán bộ kiểm tra lại. Cảnh báo không chặn việc nhập liệu. |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>+ Ghi nhận thông tin Người yêu cầu đăng ký của hồ sơ theo đúng thông tin Người yêu cầu đã nhập tại Hồ sơ tiếp nhận, không lấy theo tài khoản Cán bộ đang thao tác.<br>+ Mở [MH04 - Màn hình Xem trước hồ sơ giấy Phiếu đăng ký](#432175-mh04---man-hinh-xem-truoc-ho-so-giay-phieu-dang-ky).<br>+ Giữ nguyên trạng thái hồ sơ là "Chờ giải quyết". |
| 5 | Hủy bỏ | Nút | TH1 (Cán bộ chưa nhập hoặc chưa thay đổi dữ liệu nào): Hệ thống đóng màn hình nhập liệu và quay về màn hình nguồn đã mở hồ sơ, không hiển thị thông báo xác nhận. |
|  |  |  | TH Hợp lệ: Cán bộ đã nhập hoặc thay đổi dữ liệu nhưng chưa được lưu. Hệ thống thực hiện:<br>+ Hiển thị popup xác nhận [MSG-CFM-UCPS-001] - *"Dữ liệu đang nhập chưa được lưu. Bạn có chắc chắn muốn hủy bỏ?"* gồm 02 nút "Hủy bỏ" và "Đồng ý".<br>+ Chọn "Đồng ý": Hệ thống hủy toàn bộ dữ liệu đang nhập, đóng màn hình nhập liệu, quay về màn hình nguồn đã mở hồ sơ và giữ nguyên trạng thái hồ sơ.<br>+ Chọn "Hủy bỏ": Hệ thống đóng popup, ở lại màn hình nhập liệu và giữ nguyên toàn bộ dữ liệu đang nhập. |

<a id="432175-mh04---man-hinh-xem-truoc-ho-so-giay-phieu-dang-ky"></a>
#### 4.3.2.17.5. MH04 - Màn hình Xem trước hồ sơ giấy Phiếu đăng ký

##### 4.3.2.17.5.1. Màn hình

![Xem trước hồ sơ giấy Phiếu đăng ký](images/MH04_Xem_truoc_ho_so_giay_Phieu_dang_ky.png)

##### 4.3.2.17.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Khối Xem trước chi tiết Phiếu đăng ký | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị lại dữ liệu Cán bộ đã nhập ở bước trước dưới dạng chỉ đọc.<br>- Hiển thị đúng màn hình xem trước Website khách hàng tương ứng với Loại đăng ký của hồ sơ.<br>- Không cho phép sửa/xóa dữ liệu trên màn hình này. |
| **Nếu Loại đăng ký là "Đăng ký lần đầu"** | | | | |
| Màn hình xem trước Đăng ký lần đầu | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị giống [Màn hình Xem trước (Review) - Đăng ký mới Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4113-uc024mh02---man-hinh-xem-truoc-review). |
| **Nếu Loại đăng ký là "Đăng ký thay đổi"** | | | | |
| Màn hình xem trước Đăng ký thay đổi | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị giống [Màn hình Xem trước (Review) - Đăng ký thay đổi Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md#4124-uc0025mh03---man-hinh-xem-truoc-review). |
| **Nếu Loại đăng ký là "Xóa đăng ký"** | | | | |
| Màn hình xem trước Xóa đăng ký | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị giống [Màn hình Xem trước (Review) - Xóa đăng ký Biện pháp bảo đảm, Hợp đồng - Website khách hàng](../../01_Website_Khach_hang/Xoa_dang_ky_BPBD.md#4134-uc026mh03---man-hinh-xem-truoc-review). |
| **Nếu Loại đăng ký là "Thông báo xử lý tài sản bảo đảm lần đầu"** | | | | |
| Màn hình xem trước Thông báo xử lý tài sản bảo đảm lần đầu | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị giống [Màn hình Xem trước (Review) đăng ký lần đầu - Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md#41532-mh03---man-hinh-xem-truoc-review-dang-ky-lan-dau). |
| **Nếu Loại đăng ký là "Thay đổi thông báo xử lý tài sản bảo đảm"** | | | | |
| Màn hình xem trước Thay đổi thông báo xử lý tài sản bảo đảm | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị giống [Màn hình Xem trước (Review) thay đổi thông báo xử lý - Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md#41542-mh03---man-hinh-xem-truoc-review-thay-doi-thong-bao-xu-ly). |
| **Nếu Loại đăng ký là "Xóa đăng ký thông báo xử lý tài sản bảo đảm"** | | | | |
| Màn hình xem trước Xóa đăng ký thông báo xử lý tài sản bảo đảm | Label | Không | Theo Loại đăng ký | - Control UI: Khối nhúng màn hình xem trước, chỉ đọc.<br>- Hiển thị giống [Màn hình Xem trước (Review) xóa thông báo xử lý - Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md#41552-mh03---man-hinh-xem-truoc-review-xoa-thong-bao-xu-ly). |
| **Thanh tác vụ** | - | Có | - | - Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị khi Cán bộ cuộn trang.<br>- Gồm các nút: "Quay lại", "Gửi duyệt".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.17.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | Quay về [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký](#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky) và giữ nguyên toàn bộ dữ liệu Cán bộ đã nhập. |
| 2 | Gửi duyệt | Nút | TH1 (Hồ sơ tham chiếu không còn đủ điều kiện): Áp dụng với Loại đăng ký cần hồ sơ tham chiếu. Hệ thống kiểm tra lại hồ sơ tham chiếu theo [BR-DK-036] (và [BR-DK-040] nếu là "Xóa đăng ký", [BR-DK-041] nếu là "Đăng ký thay đổi") tại thời điểm Gửi duyệt; vi phạm thì hiển thị thông báo lỗi tương ứng dạng Toast, không gửi duyệt, giữ nguyên màn hình Xem trước.<br>TH Hợp lệ: Hệ thống thực hiện:<br>- Lưu dữ liệu nghiệp vụ và khóa phiên bản dữ liệu đã duyệt.<br>- Ghi nhận các thông tin:<br>+ `Nguồn tiếp nhận` là "Trực tiếp".<br>+ `Cán bộ xử lý` là Họ và tên Cán bộ nhập liệu đang thực hiện thao tác.<br>+ `Mã khách hàng`:<br>* Nếu `Loại khách hàng` là "Có tài khoản trực tuyến": ghi nhận Mã khách hàng là Mã tài khoản trực tuyến của Người yêu cầu đăng ký.<br>* Nếu `Loại khách hàng` là "Khách hàng vãng lai": ghi nhận Mã khách hàng là "Vãng lai".<br>+ Ghi nhận `Thời điểm đăng ký`:<br>* Hồ sơ ở trạng thái "Chờ giải quyết" (nhập liệu lần đầu): là ngày giờ hiện tại của hệ thống tại thời điểm Gửi duyệt thành công, lưu đầy đủ theo định dạng dd/mm/yyyy hh:mm:ss.<br>* Hồ sơ ở trạng thái "Bị trả lại" (Cán bộ cập nhật và gửi duyệt lại): giữ nguyên Thời điểm đăng ký là thời điểm Gửi duyệt lần đầu, không ghi nhận lại.<br>- Cấp `Số đăng ký` và `Mã PIN` cho hồ sơ:<br>+ Hồ sơ ở trạng thái "Chờ giải quyết" (nhập liệu lần đầu): Thực hiện cấp `Số đăng ký` cho hồ sơ. Cấp `Mã PIN` cho hồ sơ (chỉ áp dụng khi Loại đăng ký là "Đăng ký lần đầu" hoặc "Thông báo xử lý tài sản bảo đảm lần đầu" cho tài sản chưa đăng ký biện pháp bảo đảm; các Loại đăng ký còn lại không cấp Mã PIN).<br>+ Mã PIN đã cấp được in tại mục 1.3 `Mã Pin` của Văn bản chứng nhận (Mẫu số 05d) khi đóng dấu, ban hành, để trả cho người yêu cầu cùng kết quả giấy.<br>+ Hồ sơ ở trạng thái "Bị trả lại" (Cán bộ cập nhật và gửi duyệt lại): Giữ nguyên `Số đăng ký` và `Mã PIN` đã cấp cho hồ sơ, không cấp số mới.<br>- Gửi email Mã hồ sơ, Số đăng ký và Mã PIN (khi hồ sơ được cấp Mã PIN) tới `Email` của người yêu cầu theo [Email Thông báo tiếp nhận hồ sơ giấy, cấp Số đăng ký và Mã PIN](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#email-tiep-nhan-ho-so-giay). Chỉ gửi khi nhập liệu lần đầu (hồ sơ ở trạng thái "Chờ giải quyết"); hồ sơ "Bị trả lại" gửi duyệt lại không gửi lại email. Gửi email không thành công thì không chặn gửi duyệt, hệ thống ghi nhận vào Lịch sử xử lý.<br>- Chuyển hồ sơ sang trạng thái "Chờ duyệt", đóng màn hình xem trước, quay về [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu) và hiển thị thông báo thành công [MSG-SUC-DK-KT-007] dạng Toast. |

<a id="432176-mh05---popup-tu-choi-ho-so"></a>
#### 4.3.2.17.6. MH05 - Popup Từ chối hồ sơ

##### 4.3.2.17.6.1. Màn hình

![Popup Từ chối hồ sơ](images/MH05_Popup_Tu_choi_ho_so.png)

![Popup Xác nhận từ chối](images/MH05_Popup_Tu_choi_ho_so_Xac_nhan.png)

##### 4.3.2.17.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | Label | Không | "Từ chối hồ sơ" | - Control UI: Tiêu đề popup, kèm nút "X" ở góc phải để đóng popup.<br>- Popup mở từ thao tác "Từ chối" tại [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu) hoặc nút "Từ chối" tại [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu](#432173-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu). |
| Lý do từ chối | Text(2000) | Có | Trống | - Control UI: Textarea.<br>- Placeholder: "Nhập lý do từ chối...".<br>- Bắt buộc nhập theo [BR-DK-025]. |
| File căn cứ | Table | Không | 01 dòng trống | - Control UI: Bảng Tài liệu đính kèm chuẩn, tiêu đề khối "File căn cứ" có icon kẹp giấy.<br>- Bảng gồm 04 cột: STT, Tên tài liệu, văn bản, File đính kèm, Thao tác; dưới bảng có nút "Thêm tài liệu".<br>- `Tên tài liệu, văn bản`: Textbox, Text(500); để trống khi tải tệp thì hệ thống tự điền theo tên tệp (bỏ phần mở rộng).<br>- `File đính kèm`: nút "Tải file"; đã tải thì hiển thị icon loại tệp, tên tệp và dung lượng.<br>- `Thao tác`: icon Xem file, Xóa.<br>- Cho phép đính kèm tối đa 01 file định dạng `.pdf`, dung lượng tối đa 20MB theo [BR-FILE-010]. |
| Thanh nút | - | Có | - | - Control UI: Nhóm nút ở cuối popup, căn phải.<br>- Gồm các nút: "Hủy", "Xác nhận". |

##### 4.3.2.17.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tải file | Nút | TH1 (File căn cứ không hợp lệ): File không đúng định dạng `.pdf` hoặc vượt quá 20MB. Vi phạm [BR-FILE-010], hiển thị [MSG-ERR-FILE-001] (sai định dạng) hoặc [MSG-ERR-FILE-002] (vượt quá 20MB) dạng Inline dưới ô File đính kèm. Không ghi nhận tệp. |
|  |  |  | TH Hợp lệ: Hệ thống ghi nhận tệp, hiển thị icon loại tệp, tên tệp và dung lượng; nếu `Tên tài liệu, văn bản` đang trống thì tự điền theo tên tệp (bỏ phần mở rộng). |
| 2 | Xem file | Icon button | Hệ thống mở nội dung tệp File căn cứ của dòng trong một tab mới của trình duyệt. Dòng chưa có tệp thì icon bị mờ, không thao tác được. |
| 3 | Xóa | Icon button | Hệ thống xóa dòng ngay, không hỏi xác nhận. Xóa dòng cuối cùng thì bảng còn lại 01 dòng trống. |
| 4 | Thêm tài liệu | Nút | TH1 (Đã đủ 01 dòng): Hệ thống hiển thị "Chỉ được đính kèm 01 tệp File căn cứ." dạng Inline dưới bảng, không thêm dòng.<br>TH Hợp lệ: Hệ thống thêm 01 dòng trống cuối bảng. |
| 5 | Hủy | Nút | Hệ thống đóng popup, không lưu dữ liệu đã nhập, giữ nguyên trạng thái hồ sơ. |
| 6 | X (Đóng) | Icon button | Thực hiện như nút "Hủy". |
| 7 | Xác nhận | Nút | TH1 (Bỏ trống Lý do từ chối): Vi phạm [BR-DK-025]. Hệ thống tô viền đỏ ô trống và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập. Không thực hiện từ chối. |
|  |  |  | TH2 (Dòng File căn cứ nhập thiếu): Dòng có Tên tài liệu, văn bản nhưng chưa có tệp (hoặc ngược lại). Hệ thống tô viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô đó. Không thực hiện từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống hiển thị thông báo xác nhận [MSG-CFM-DK-015] dạng Popup gồm 02 nút "Hủy bỏ" và "Đồng ý". |
| 8 | Đồng ý (Popup xác nhận) | Nút | TH1 (Hồ sơ không còn đủ điều kiện xử lý): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc "Bị trả lại". Vi phạm [BR-DK-026], hiển thị [MSG-ERR-DK-005] dạng Toast. Không thực hiện từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>- Lưu Lý do từ chối và File căn cứ, ghi nhận Cán bộ từ chối và thời điểm từ chối.<br>- Chuyển hồ sơ sang trạng thái "Bị từ chối", đóng popup và hiển thị [MSG-SUC-DK-KT-003] dạng Toast.<br>- Hồ sơ không còn hiển thị trong danh sách hồ sơ chờ nhập liệu.<br>- Nếu mở popup từ [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu): làm mới danh sách, hồ sơ vừa từ chối không còn trong danh sách.<br>- Nếu mở popup từ [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu](#432173-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu): cập nhật trạng thái hồ sơ thành "Bị từ chối", ẩn nút "Tạo hồ sơ" và "Từ chối", chỉ còn nút "Quay lại". |
| 9 | Hủy bỏ (Popup xác nhận) | Nút | Hệ thống đóng thông báo xác nhận, quay lại popup Từ chối hồ sơ và giữ nguyên Lý do từ chối, File căn cứ đã nhập. |
