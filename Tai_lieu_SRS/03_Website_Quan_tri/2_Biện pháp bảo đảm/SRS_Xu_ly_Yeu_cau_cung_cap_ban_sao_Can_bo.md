### 4.3.2.5. Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận

#### 4.3.2.5.1. Mục đích

\- Cho phép Cán bộ TTĐK xử lý (duyệt chờ ký, trình ký) hoặc từ chối hồ sơ Yêu cầu cung cấp bản sao văn bản chứng nhận trực tuyến ở trạng thái **"Chờ duyệt"**.

\- Hồ sơ giấy Yêu cầu cung cấp bản sao được mô tả tại [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md).

*a. Phân quyền*

\- Cán bộ TTĐK được phân quyền xử lý hồ sơ Yêu cầu cung cấp bản sao, chỉ được xử lý hồ sơ thuộc đơn vị được phân công và đang ở trạng thái "Chờ duyệt".

*b. Điều kiện thực hiện*

\- Cán bộ đã đăng nhập thành công vào Website Quản trị.

\- Hồ sơ Yêu cầu cung cấp bản sao Online đã thanh toán thành công/miễn phí và đang ở trạng thái "Chờ duyệt".

<a id="43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet"></a>
#### 4.3.2.5.2. MH01 - Màn hình Danh sách yêu cầu cung cấp bản sao chờ duyệt

##### 4.3.2.5.2.1. Màn hình

![Màn hình Danh sách yêu cầu cung cấp bản sao chờ duyệt](images/UC_BS_CB_MH01_Danh_sach_yeu_cau_cung_cap_ban_sao_cho_xu_ly.png)

##### 4.3.2.5.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Người yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường theo tên cá nhân/tổ chức yêu cầu. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, tự động trim space theo Số đăng ký của hồ sơ gốc gắn với yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **II. Bảng danh sách hồ sơ chờ duyệt** | | | | |
| Bảng danh sách hồ sơ | Text(1000) | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp bản sao ở trạng thái "Chờ duyệt", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu. |
| Số đăng ký | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Số đăng ký của hồ sơ gốc Khách hàng đã nhập khi gửi yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label. |
| Số lượng bản sao | Integer(10) | Tùy điều kiện | Theo hồ sơ | Control UI: Label.<br>- Chỉ hiển thị giá trị khi Loại cung cấp bản sao là "Bản sao giấy"; nếu là "Bản sao điện tử", hiển thị `"—"`. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nhóm nút thao tác trên dòng.<br>Gồm:<br>+ Duyệt<br>+ Trình ký<br>+ Từ chối |

##### 4.3.2.5.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo các tiêu chí lọc đã nhập, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 2 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 3 | Duyệt | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-DK-005] dạng Toast. Không thực hiện duyệt.<br><br>TH2 (Không tìm thấy hồ sơ gốc): Kết quả tra cứu đã lưu không có hồ sơ gốc theo Số đăng ký. Vi phạm [BR-BS-012], hiển thị [MSG-ERR-BS-010] dạng Toast. Không thực hiện duyệt.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký", giữ nguyên kết quả tra cứu hồ sơ gốc đã lưu.<br>+ Ghi nhận Cán bộ duyệt, thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-BS-001] và tải lại danh sách. |
| 4 | Trình ký | Icon trên dòng | TH1 (Không tìm thấy hồ sơ gốc): Vi phạm [BR-BS-012], hiển thị [MSG-ERR-BS-010] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: khi bấm, hệ thống phân biệt mở popup theo Loại cung cấp bản sao của hồ sơ:<br>+ **Nếu Loại cung cấp bản sao là "Bản sao điện tử"**: Hệ thống tự động trích xuất dữ liệu hồ sơ gốc theo Số đăng ký, tự động sinh file PDF dự thảo Bản sao điện tử văn bản chứng nhận đăng ký biện pháp bảo đảm (có watermark "DỰ THẢO" in chéo) theo đúng [Quy tắc sinh file PDF và Bảng Ánh xạ ra PDF Bản sao điện tử để Lãnh đạo ký sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432186-quy-tac-sinh-file-pdf-va-bang-anh-xa-ra-pdf-ban-sao-dien-tu-de-lanh-dao-ky-sao-dien-tu) và mở [MH03a - Popup Trình ký bản sao điện tử](#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu).<br>+ **Nếu Loại cung cấp bản sao là "Bản sao giấy"**: Hệ thống không sinh file PDF và mở [MH03b - Popup Trình ký bản sao giấy](#432542-mh03b---popup-trinh-ky-ban-sao-giay). |
| 5 | Từ chối | Icon trên dòng | Mở [MH04 - Popup Từ chối yêu cầu cung cấp bản sao](#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao). |
| 6 | Click dòng dữ liệu | Row Click | Mở [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh16) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu; nút trên màn hình theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ chờ duyệt". |

<a id="43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao"></a>
#### 4.3.2.5.3. MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp bản sao

##### 4.3.2.5.3.1. Màn hình

![Màn hình Xử lý hồ sơ yêu cầu cung cấp bản sao](images/UC_BS_CB_MH02_Xu_ly_ho_so_yeu_cau_cung_cap_ban_sao.png)

##### 4.3.2.5.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị `Xử lý hồ sơ yêu cầu cung cấp bản sao: [Mã hồ sơ]`.<br>- Bên phải tiêu đề là nhãn trạng thái (Badge) của hồ sơ. |
| **Thông tin yêu cầu cung cấp bản sao** | | | | Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Loại cung cấp bản sao | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Số lượng bản sao | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi (kèm chữ "bản"), chỉ hiển thị khi Loại cung cấp bản sao là "Bản sao giấy". |
| **Kết quả tra cứu** | - | Có | Theo hồ sơ gốc | Control UI: Khối hiển thị chi tiết hồ sơ gốc, chỉ đọc.<br>- Dữ liệu được hệ thống tra cứu theo Số đăng ký Khách hàng đã nhập và tự động điền khi Cán bộ bấm "Xử lý hồ sơ".<br>- Toàn bộ cấu trúc khối và các trường thông tin chi tiết tham chiếu tại [Cấu trúc chi tiết danh sách hồ sơ đăng ký giao dịch bảo đảm / hợp đồng - Tra cứu hồ sơ theo mã số sử dụng CSDL - Website Khách hàng](../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md#cau-truc-chi-tiet-danh-sach-ho-so-dang-ky-giao-dich-bao-dam-hop-dong). |
| Thanh nút chức năng | - | - | - | Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, căn phải.<br>Gồm theo thứ tự:<br>+ Hủy bỏ<br>+ Duyệt chờ ký<br>+ Trình ký<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.5.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Duyệt chờ ký | Nút | Nút ẩn hoàn toàn khi chưa tra cứu được hồ sơ gốc; chỉ hiển thị khi đã có dữ liệu hồ sơ gốc tại khối Kết quả tra cứu.<br>Hệ thống thực hiện:<br>- Ghi nhận Cán bộ xử lý và thời điểm xử lý (dd/mm/yyyy hh:mm:ss).<br>- Chuyển hồ sơ sang trạng thái "Duyệt chờ ký".<br>- Ghi lịch sử xử lý và Audit log.<br>- Đóng màn hình xử lý, quay về [MH01 - Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet) và hiển thị [MSG-SUC-BS-001] (*"Duyệt yêu cầu cung cấp bản sao thành công."*) dạng Toast. |
| 2 | Trình ký | Nút | Nút ẩn hoàn toàn khi chưa tra cứu được hồ sơ gốc; chỉ hiển thị khi đã có dữ liệu hồ sơ gốc tại khối Kết quả tra cứu.<br>Khi bấm, hệ thống phân biệt mở popup theo Loại cung cấp bản sao của hồ sơ:<br>+ **Nếu Loại cung cấp bản sao là "Bản sao điện tử"**: Hệ thống tự động trích xuất dữ liệu hồ sơ gốc theo Số đăng ký, tự động sinh file PDF dự thảo Bản sao điện tử văn bản chứng nhận đăng ký biện pháp bảo đảm (có watermark "DỰ THẢO" in chéo) theo đúng [Quy tắc sinh file PDF và Bảng Ánh xạ ra PDF Bản sao điện tử để Lãnh đạo ký sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432186-quy-tac-sinh-file-pdf-va-bang-anh-xa-ra-pdf-ban-sao-dien-tu-de-lanh-dao-ky-sao-dien-tu) và mở [MH03a - Popup Trình ký bản sao điện tử](#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu).<br>+ **Nếu Loại cung cấp bản sao là "Bản sao giấy"**: Hệ thống không sinh file PDF và mở [MH03b - Popup Trình ký bản sao giấy](#432542-mh03b---popup-trinh-ky-ban-sao-giay). |
| 3 | Hủy bỏ | Nút | Đóng màn hình xử lý, không thay đổi trạng thái hồ sơ, quay về [MH01 - Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet) và giữ nguyên bộ lọc trước đó. |

#### 4.3.2.5.4. Popup Trình ký yêu cầu cung cấp bản sao

<a id="432541-mh03a---popup-trinh-ky-ban-sao-dien-tu"></a>
##### 4.3.2.5.4.1. MH03a - Popup Trình ký bản sao điện tử

###### 4.3.2.5.4.1.1. Màn hình

![Popup Trình ký bản sao điện tử](images/BS_MH03a_Popup_trinh_ky_ban_sao_dien_tu.png)

###### 4.3.2.5.4.1.2. Mô tả thông tin trên màn hình

- **Quy chuẩn kích thước và bố cục**: Kích thước chiều ngang đạt chuẩn `800px`, `max-height: 90vh`; phần thân popup (Modal Body) đạt chuẩn padding `24px` kết hợp `overflow-y: auto`, tiêu đề (Header) và nút bấm (Footer) cố định (Sticky) theo Quy tắc thiết kế UI.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc. Hiển thị: **"Trình ký yêu cầu cung cấp bản sao điện tử: [Mã hồ sơ]"**. |
| **I. Thông tin trình ký** | - | - | - | |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký hồ sơ gốc | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Thiết lập các cấp trình ký | List(Object) | Có | - Trình lần đầu: 01 cấp chưa chọn người ký<br>- Trình lại: theo lần trình trước | Control UI: Bước 2 `Thiết lập các cấp trình ký` của popup, mở khi bấm `Tiếp tục` tại Bước 1.<br>- Bước 1 hiển thị dòng hướng dẫn `Bấm Tiếp tục để thiết lập các cấp trình ký (Lãnh đạo từng cấp, Ký nháy, Ký số, vị trí chữ ký) tại Bước 2.`<br>- Người trình thiết lập các cấp ký file PDF bản sao điện tử: thêm cấp, chọn Lãnh đạo từng cấp, `Ký nháy`, `Ký số`, đặt ô ký trên văn bản; cấp cuối luôn `Ký số`.<br>- Giống [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky). |
| **II. Khối Dự thảo Bản sao điện tử** | - | Có | Mở rộng | |
| File PDF dự thảo | File | Có | Tự động sinh | Control UI: Khung xem trước tệp PDF (PDF Viewer nhúng).<br>- Hiển thị bản dự thảo Bản sao điện tử văn bản chứng nhận (có watermark "DỰ THẢO") do hệ thống sinh khi Cán bộ bấm "Trình ký".<br>- Cho phép phóng to, thu nhỏ, cuộn các trang để Cán bộ đối soát trước khi trình ký.<br>- Kèm 02 liên kết: `Xem file` và `Tải tệp`. |

###### 4.3.2.5.4.1.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Liên kết | Mở file PDF dự thảo Bản sao điện tử trong một tab mới của trình duyệt ở khổ xem đầy đủ. |
| 2 | Tải tệp | Liên kết | Tải file PDF dự thảo Bản sao điện tử về máy của Cán bộ. |
| 3 | Tiếp tục / Trình Lãnh đạo | Nút | TH Hợp lệ (Bước 1): Hệ thống mở Bước 2 `Thiết lập các cấp trình ký`, giữ nguyên dữ liệu Bước 1 (Quay lại thì trở về Bước 1).<br><br>**Trình Lãnh đạo (Bước 2)**: Hệ thống kiểm tra thiết lập các cấp trình ký giống chức năng `Trình Lãnh đạo` tại [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky) (TH1 - Bỏ trống trường bắt buộc, TH2 - Không đủ điều kiện trình).<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>- Tạo phiếu trình gồm các cấp ký, người ký từng cấp, `Nội dung trình`; ghi Lịch sử trình ký `Trình ký đến [Họ tên người ký ở Cấp 1]`.<br>- Khóa phiên bản file PDF dự thảo Bản sao điện tử vừa sinh; người trình và người ký không được thay thế file đã trình ký.<br>- Ghi nhận Cán bộ trình ký, thời điểm trình ký (dd/mm/yyyy hh:mm:ss).<br>- Chuyển trạng thái hồ sơ sang **"Chờ ký"**, chuyển hồ sơ đến người ký ở Cấp 1.<br>- Ghi lịch sử xử lý và Audit log.<br>- Đóng popup và [MH02 - Xử lý hồ sơ yêu cầu cung cấp bản sao](#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao), quay về [MH01 - Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet) và hiển thị [MSG-SUC-BS-002] dạng Toast. |
| 4 | Hủy | Nút | Đóng popup, không lưu file PDF dự thảo vừa sinh vào hồ sơ, giữ nguyên trạng thái hồ sơ và quay lại [MH02 - Xử lý hồ sơ yêu cầu cung cấp bản sao](#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao). |

<a id="432542-mh03b---popup-trinh-ky-ban-sao-giay"></a>
##### 4.3.2.5.4.2. MH03b - Popup Trình ký bản sao giấy

###### 4.3.2.5.4.2.1. Màn hình

![Popup Trình ký bản sao giấy](images/BS_MH03b_Popup_trinh_ky_ban_sao_giay.png)

###### 4.3.2.5.4.2.2. Mô tả thông tin trên màn hình

- **Quy chuẩn kích thước và bố cục**: Kích thước chiều ngang đạt chuẩn `650px`, `max-height: 90vh`; bố cục dạng lưới 2 cột song song (Grid 50%-50%), padding `24px`, tiêu đề và nút bấm cố định theo Quy tắc thiết kế UI.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc. Hiển thị: **"Trình ký yêu cầu cung cấp bản sao giấy: [Mã hồ sơ]"**. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký hồ sơ gốc | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Số lượng bản sao | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi (kèm chữ "bản"). |
| Thiết lập các cấp trình ký | List(Object) | Có | - Trình lần đầu: 01 cấp chưa chọn người ký<br>- Trình lại: theo lần trình trước | Control UI: Bước 2 `Thiết lập các cấp trình ký` của popup, mở khi bấm `Tiếp tục` tại Bước 1.<br>- Bước 1 hiển thị dòng hướng dẫn `Bấm Tiếp tục để thiết lập các cấp trình ký (Lãnh đạo từng cấp) tại Bước 2.`<br>- Bản sao giấy không có văn bản điện tử: mỗi cấp chỉ chọn Lãnh đạo; không có `Ký nháy`, `Ký số`, ô ký; các cấp Ký duyệt trên hệ thống, không ký số.<br>- Giống [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky). |

###### 4.3.2.5.4.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tiếp tục / Trình Lãnh đạo | Nút | TH Hợp lệ (Bước 1): Hệ thống mở Bước 2 `Thiết lập các cấp trình ký`, giữ nguyên dữ liệu Bước 1 (Quay lại thì trở về Bước 1).<br><br>**Trình Lãnh đạo (Bước 2)**: Hệ thống kiểm tra thiết lập các cấp trình ký giống chức năng `Trình Lãnh đạo` tại [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky) (TH1 - Bỏ trống trường bắt buộc, TH2 - Không đủ điều kiện trình).<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>- Tạo phiếu trình gồm các cấp ký, người ký từng cấp, `Nội dung trình`; ghi Lịch sử trình ký `Trình ký đến [Họ tên người ký ở Cấp 1]`.<br>- Ghi nhận Cán bộ trình ký, thời điểm trình ký (dd/mm/yyyy hh:mm:ss).<br>- Chuyển trạng thái hồ sơ sang **"Chờ ký"**, chuyển hồ sơ đến người ký ở Cấp 1 để Ký duyệt.<br>- Ghi lịch sử xử lý và Audit log.<br>- Đóng popup và [MH02 - Xử lý hồ sơ yêu cầu cung cấp bản sao](#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao), quay về [MH01 - Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet) và hiển thị [MSG-SUC-BS-002] dạng Toast. |
| 2 | Hủy | Nút | Đóng popup, giữ nguyên trạng thái hồ sơ và quay lại [MH02 - Xử lý hồ sơ yêu cầu cung cấp bản sao](#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao). |

<a id="43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao"></a>
#### 4.3.2.5.5. MH04 - Popup Từ chối yêu cầu cung cấp bản sao

##### 4.3.2.5.5.1. Màn hình

![Popup Từ chối yêu cầu cung cấp bản sao](images/UC_BS_CB_MH04_Popup_tu_choi_yeu_cau_cung_cap_ban_sao.png)

##### 4.3.2.5.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc. Hiển thị: **"Từ chối yêu cầu cung cấp bản sao: [Mã hồ sơ]"**. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Lý do từ chối | Text(1000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập lý do từ chối...".<br>- Bắt buộc nhập; hệ thống tự động loại bỏ dấu cách thừa đầu/cuối trước khi kiểm tra. |

##### 4.3.2.5.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Nút | Đóng popup, giữ nguyên trạng thái hồ sơ và quay lại [MH01 - Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet). |
| 2 | Xác nhận từ chối | Nút | TH1 (Bỏ trống Lý do từ chối): Quy định Lý do từ chối là bắt buộc. Hệ thống tô viền đỏ ô Lý do từ chối, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập và focus vào ô lỗi. Không thực hiện từ chối.<br><br>TH2 (Hồ sơ không còn ở trạng thái được phép từ chối): Quy định chỉ được từ chối hồ sơ đang ở trạng thái "Chờ duyệt" (mở popup từ Tab "Hồ sơ chờ duyệt") hoặc "Duyệt chờ ký" (mở popup từ Tab "Hồ sơ duyệt chờ ký"). Hệ thống hiển thị [MSG-ERR-BS-002] dạng Toast. Không thực hiện từ chối.<br><br>TH Hợp lệ: Hệ thống thực hiện ngay, không hiển thị thêm bước xác nhận:<br>- Lưu người từ chối, thời điểm từ chối, lý do từ chối và ghi lịch sử xử lý.<br>- Chuyển hồ sơ sang trạng thái "Bị từ chối".<br>- Tạo yêu cầu hoàn tiền cho hồ sơ theo [Quy tắc tạo yêu cầu hoàn tiền khi từ chối hồ sơ Online](../01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md#6-quy-tac-tao-yeu-cau-hoan-tien-khi-tu-choi-ho-so-online).<br>- Đóng popup, tải lại [MH01 - Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet), loại hồ sơ khỏi danh sách chờ duyệt và hiển thị [MSG-SUC-BS-004] dạng Toast. |

<a id="43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay"></a>
#### 4.3.2.5.6. MH05 - Popup Xác nhận trả kết quả bản sao giấy

##### 4.3.2.5.6.1. Màn hình

![Popup Xác nhận trả kết quả bản sao giấy](images/UC_BS_CB_MH05_Danh_sach_xac_nhan_tra_ket_qua_ban_sao_giay.png)

##### 4.3.2.5.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Điểm mở chức năng** | - | - | - | Control UI: Icon trên dòng và nút trên màn hình Xem chi tiết. |
| Icon Xác nhận trả kết quả (trên dòng) | - | - | - | Control UI: Icon button có tooltip "Xác nhận trả kết quả", đặt tại cột `Thao tác` của bảng danh sách Tab "Hồ sơ đã xử lý".<br>- Khả dụng khi hồ sơ có Loại cung cấp bản sao là "Bản sao giấy" và trạng thái "Đã duyệt - chờ trả kết quả".<br>- Hồ sơ khác (Bản sao điện tử, hoặc trạng thái "Hoàn thành", "Bị từ chối"): hiển thị icon khóa mờ (Disabled) kèm tooltip "Không có thao tác bổ sung".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Nút Xác nhận trả kết quả (màn hình Xem chi tiết) | - | - | - | Control UI: Button, đặt trên thanh nút cố định (Sticky) cuối màn hình Xem chi tiết hồ sơ, bên trái nút `Đóng`.<br>- Chỉ hiển thị khi hồ sơ có Loại cung cấp bản sao là "Bản sao giấy" và trạng thái "Đã duyệt - chờ trả kết quả".<br>- Màn hình Xem chi tiết của hồ sơ này hiển thị dòng thông báo "Trạng thái hồ sơ: Đã duyệt bản sao giấy, chờ cán bộ thực hiện in ấn và trả kết quả cho người yêu cầu." phía trên Thông tin yêu cầu cung cấp bản sao.<br>- Màn hình Xem chi tiết theo [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh16). |
| **II. Popup Xác nhận trả kết quả** | - | - | - | Control UI: Popup xác nhận (Modal), căn giữa màn hình. |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị "Xác nhận trả kết quả", chữ đen đậm.<br>- Bên trái tiêu đề có icon dấu hỏi màu xanh.<br>- Popup không có nút đóng (×). |
| Nội dung xác nhận | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị [MSG-CFM-BS-005]. |
| Hồ sơ | String(50) | - | Theo hồ sơ | Control UI: Label, chỉ đọc.<br>- Hiển thị "Hồ sơ: [Mã hồ sơ]" ngay dưới nội dung xác nhận. |
| Hủy bỏ | - | - | - | Control UI: Button viền xanh.<br>- Đặt bên trái nút `Đồng ý`.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Đồng ý | - | - | - | Control UI: Button chính, nền xanh.<br>- Đặt bên phải nút `Hủy bỏ`.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.5.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xác nhận trả kết quả | Icon trên dòng / Nút | TH1 (Hồ sơ không còn ở trạng thái "Đã duyệt - chờ trả kết quả" hoặc không phải "Bản sao giấy"): Hệ thống hiển thị [MSG-ERR-DK-005] dạng Toast, không mở popup.<br><br>TH Hợp lệ: Hệ thống mở popup Xác nhận trả kết quả. Khi mở từ màn hình Xem chi tiết, hệ thống đóng màn hình Xem chi tiết và hiển thị popup trên Tab "Hồ sơ đã xử lý". |
| 2 | Đồng ý | Nút | Hệ thống thực hiện:<br>- Lưu người xác nhận là Cán bộ đang đăng nhập và thời điểm trả kết quả là thời điểm hiện tại.<br>- Chuyển hồ sơ sang trạng thái "Hoàn thành".<br>- Đóng popup, tải lại danh sách Tab "Hồ sơ đã xử lý": hồ sơ vẫn hiển thị trong danh sách với trạng thái "Hoàn thành", icon `Xác nhận trả kết quả` chuyển sang khóa mờ.<br>- Hiển thị [MSG-SUC-BS-006] dạng Toast. |
| 3 | Hủy bỏ | Nút | Đóng popup, giữ nguyên trạng thái hồ sơ "Đã duyệt - chờ trả kết quả". |

<a id="43257-mh06---man-hinh-xem-chi-tiet-yeu-cau-cung-cap-ban-sao"></a>
#### 4.3.2.5.7. MH06 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao

##### 4.3.2.5.7.1. Màn hình

![Màn hình Xem chi tiết yêu cầu cung cấp bản sao](images/UC_BS_CB_MH06_Xem_chi_tiet_yeu_cau_cung_cap_ban_sao.png)

##### 4.3.2.5.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị `Xem chi tiết yêu cầu cung cấp bản sao: [Mã hồ sơ]`. |
| Mã hồ sơ | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi. |
| Thời điểm đăng ký | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi. |
| Mã khách hàng | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi. |
| Loại cung cấp bản sao | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi. |
| Số lượng bản sao | - | - | - | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi, kèm chữ "bản" (ví dụ `02 bản`).<br>- Loại cung cấp bản sao là "Bản sao điện tử": hiển thị `—`. |
| Trạng thái | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị theo dữ liệu bản ghi. |
| Thanh nút chức năng | - | - | - | Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, căn phải.<br>Gồm theo thứ tự:<br>+ Xử lý hồ sơ: chỉ hiển thị khi hồ sơ ở trạng thái "Chờ duyệt"<br>+ Từ chối: chỉ hiển thị khi hồ sơ ở trạng thái "Chờ duyệt"<br>+ Đóng |

##### 4.3.2.5.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xử lý hồ sơ | Nút | Thực hiện giống chức năng Xử lý hồ sơ tại [MH01 - Màn hình Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet). |
| 2 | Từ chối | Nút | Mở [MH04 - Popup Từ chối yêu cầu cung cấp bản sao](#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao) cho hồ sơ đang xem. |
| 3 | Đóng | Nút | Đóng màn hình Xem chi tiết, quay về [MH01 - Màn hình Danh sách yêu cầu cung cấp bản sao chờ duyệt](#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet) và giữ nguyên bộ lọc trước đó. |
