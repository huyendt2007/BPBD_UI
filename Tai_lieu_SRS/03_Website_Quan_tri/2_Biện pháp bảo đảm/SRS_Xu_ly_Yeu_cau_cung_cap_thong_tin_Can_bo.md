### 4.3.2.2. Xử lý yêu cầu cung cấp thông tin

#### 4.3.2.2.1. Mục đích

\- Cho phép Cán bộ TTĐK thực hiện tra cứu, xử lý hoặc từ chối hồ sơ Yêu cầu cung cấp thông tin trực tuyến ở trạng thái **"Chờ duyệt"**.

\- Hồ sơ giấy Yêu cầu cung cấp thông tin được mô tả tại [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md).

*a. Phân quyền*

\- Cán bộ TTĐK được phân quyền xử lý hồ sơ Yêu cầu cung cấp thông tin.

\- Cán bộ chỉ được xử lý hồ sơ thuộc Trung tâm đăng ký giao dịch, tài sản/đơn vị được phân công.

\- Cán bộ chỉ được xử lý hoặc từ chối hồ sơ đang ở trạng thái "Chờ duyệt".

*b. Điều kiện thực hiện*

\- Cán bộ đã đăng nhập thành công vào Website Quản trị.

\- Hồ sơ Yêu cầu cung cấp thông tin Online đã thanh toán thành công/miễn phí và đang ở trạng thái "Chờ duyệt".

\- Hệ thống có cấu hình mẫu PDF kết quả cung cấp thông tin theo `docs/Bieu mau/GCN_Mau Giay chung nhan CCTT.pdf` đang hiệu lực.

*c. Nguyên tắc dữ liệu tra cứu*

\- Hệ thống tự động xác định tiêu chí Khách hàng đã lựa chọn: "Số đăng ký", "Bên bảo đảm" hoặc "Số khung", tự động điền dữ liệu Khách hàng đã gửi vào khối tra cứu và tự động thực hiện kiểm tra khi Cán bộ mở màn hình xử lý.

\- Toàn bộ dữ liệu tra cứu ở trạng thái chỉ đọc. Cán bộ không được thay đổi tiêu chí, loại chủ thể, số giấy tờ, họ tên, tên tổ chức, số đăng ký, số khung hoặc thêm/bớt điều kiện tra cứu.

<a id="43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet"></a>
#### 4.3.2.2.2. MH01 - Màn hình Danh sách hồ sơ chờ duyệt

##### 4.3.2.2.2.1. Màn hình

![Màn hình Danh sách hồ sơ chờ duyệt](images/UC_CCTT_CB_MH01_Danh_sach_yeu_cau_cung_cap_thong_tin_cho_xu_ly.png)

##### 4.3.2.2.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ CCTT...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Cán bộ xử lý | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Chọn Cán bộ xử lý hồ sơ hoặc chọn "Tất cả".<br>- Danh sách lấy theo cán bộ thuộc phạm vi Trung tâm đăng ký của người dùng đăng nhập. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **II. Bảng danh sách hồ sơ chờ duyệt** | | | | |
| Bảng danh sách hồ sơ | Text(1000) | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Thanh phân trang gồm: combobox "Số dòng hiển thị" (5, 10, 20, 50; mặc định 20), dòng số lượng *"Hiển thị [Từ]-[Đến] trong tổng số [N] bản ghi"* và các nút điều hướng trang (\|<<, <, số trang, >, >>\|).<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Chờ duyệt", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Địa chỉ | Text(500) | Không | Theo hồ sơ | Control UI: Label.<br>- Địa chỉ của Người yêu cầu theo thông tin Khách hàng đã gửi trong hồ sơ. |
| Tiêu chí yêu cầu | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi |
| Dữ liệu đã nhập | Text(1000) | Có | Theo hồ sơ | Control UI: Label.<br>- Tóm tắt dữ liệu Khách hàng đã gửi theo tiêu chí yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị nguồn tiếp nhận của hồ sơ. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nhóm nút thao tác trên dòng.<br>Gồm:<br>+ Duyệt<br>+ Trình ký<br>+ Từ chối |

##### 4.3.2.2.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo bộ lọc, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 2 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 3 | Click dòng dữ liệu | Row Click | Mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh17) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu; nút trên màn hình theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ chờ duyệt". |
| 4 | Duyệt | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được duyệt hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không thực hiện duyệt.<br><br>TH2 (Chưa có kết quả tra cứu): Hồ sơ chưa có kết quả tra cứu đã lưu và Hệ thống tra cứu lại không thành công. Hệ thống hiển thị [MSG-ERR-CCTT-005] dạng Toast. Không thực hiện duyệt.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký", giữ nguyên kết quả tra cứu đã lưu.<br>+ Ghi nhận Cán bộ duyệt (là Cán bộ xử lý nếu hồ sơ chưa có Cán bộ xử lý), thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-CCTT-005] và tải lại danh sách. |
| 5 | Trình ký | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo kết quả cung cấp thông tin theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin](#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). |
| 6 | Từ chối | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được từ chối hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup từ chối.<br><br>TH Hợp lệ: Mở [MH05 - Popup Từ chối yêu cầu cung cấp thông tin](#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |

<a id="43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin"></a>
#### 4.3.2.2.3. MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin

##### 4.3.2.2.3.1. Màn hình

![Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin](images/UC_CCTT_CB_MH02_Xu_ly_ho_so_yeu_cau_cung_cap_thong_tin.png)

##### 4.3.2.2.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Thông tin chung** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion), đặt phía trên Khối II. Khối tra cứu.<br>- Mặc định hiển thị dạng thu gọn: chỉ hiển thị dòng tiêu đề khối kèm Mã hồ sơ và Trạng thái; Cán bộ bấm vào tiêu đề khối để mở rộng xem đầy đủ thông tin.<br>- Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Mã khách hàng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Địa chỉ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Hiển thị đầy đủ theo thứ tự: Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia (Quốc gia khác Việt Nam không có Phường/Xã, theo [BR-VAL-015]). |
| Thời điểm đăng ký | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| **II. Khối tra cứu** | | | | Toàn bộ dữ liệu chỉ đọc, hệ thống tự động điền theo thông tin hồ sơ khi mở màn hình, không cho phép sửa. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Segmented control (nhóm 03 nút chọn liền nhau trên một hàng), chỉ đọc.<br>- Lấy theo thông tin hồ sơ: segment tương ứng với tiêu chí của hồ sơ được tô nổi bật (active), các segment còn lại ở trạng thái mờ (Disabled), không cho phép chuyển.<br>Gồm:<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Số đăng ký | String(50) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí yêu cầu cung cấp thông tin là "Số đăng ký".<br>- Lấy theo thông tin hồ sơ. |
| Loại chủ thể | String(50) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm".<br>- Lấy theo thông tin hồ sơ. |
| Số CMND/Căn cước công dân/Chứng minh quân đội | String(12) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Công dân Việt Nam".<br>- Lấy theo thông tin hồ sơ. |
| Mã số thuế/Số đăng ký kinh doanh | String(14) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức có đăng ký kinh doanh trong nước".<br>- Lấy theo thông tin hồ sơ. |
| Họ và tên | String(255) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài" hoặc "Người không quốc tịch cư trú tại Việt Nam".<br>- Lấy theo thông tin hồ sơ. |
| Số Hộ chiếu | String(50) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài".<br>- Lấy theo thông tin hồ sơ. |
| Mã số thuế/Số giấy phép đầu tư | String(50) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức nước ngoài".<br>- Lấy theo thông tin hồ sơ. |
| Tên tổ chức | String(255) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức khác".<br>- Lấy theo thông tin hồ sơ. |
| Số thẻ cư trú | String(50) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người không quốc tịch cư trú tại Việt Nam".<br>- Lấy theo thông tin hồ sơ. |
| Số khung | String(50) | Tùy điều kiện | Theo hồ sơ | Control UI: Textbox, chỉ đọc (Disabled).<br>- Chỉ hiển thị khi Tiêu chí yêu cầu cung cấp thông tin là "Số khung".<br>- Lấy theo thông tin hồ sơ. |
| **III. Kết quả tra cứu** | | | | Hiển thị ngay sau khi hệ thống hoàn tất kiểm tra theo tiêu chí tra cứu. |
| Thời điểm tra cứu | Datetime | Có | Theo lần tra cứu | Control UI: Label, chỉ đọc.<br>- Thời điểm hệ thống thực hiện kiểm tra.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm:ss. |
| Tiêu chí tra cứu thực tế | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label, chỉ đọc.<br>- Tiêu chí hệ thống đã dùng để kiểm tra. |
| Dữ liệu đầu vào tra cứu | Text(1000) | Có | Theo hồ sơ | Control UI: Label, chỉ đọc.<br>- Dữ liệu hệ thống đã dùng để kiểm tra. |
| Thông báo không có dữ liệu | Text(1000) | Tùy điều kiện | [MSG-WRN-CCTT-001] | Control UI: Khung cảnh báo Inline (Alert warning).<br>- Chỉ hiển thị khi không tìm thấy Hồ sơ biện pháp bảo đảm phù hợp với tiêu chí tra cứu.<br>- Nội dung theo [MSG-WRN-CCTT-001], không hiển thị Toast. |
| Tổng số hồ sơ phù hợp | Integer(10) | Tùy điều kiện | Theo kết quả tra cứu | Control UI: Label, chỉ đọc, hiển thị phía trên Danh sách hồ sơ đăng ký giao dịch bảo đảm/hợp đồng tìm thấy.<br>- Chỉ hiển thị khi tìm thấy Hồ sơ biện pháp bảo đảm phù hợp.<br>- Giá trị bằng tổng số lượng hồ sơ đăng ký tìm thấy phù hợp với tiêu chí tra cứu trong kết quả (gồm Hồ sơ đăng ký lần đầu và các hồ sơ liên quan như Đăng ký thay đổi, Thông báo xử lý tài sản bảo đảm...).<br>- Định dạng hiển thị: "Tổng số hồ sơ phù hợp: [N]" (ví dụ: "Tổng số hồ sơ phù hợp: 3"). |
| Danh sách hồ sơ đăng ký giao dịch bảo đảm/hợp đồng tìm thấy | Text(10000) | Tùy điều kiện | Theo kết quả tra cứu | Control UI: Khối hiển thị danh sách hồ sơ, chỉ đọc (không hiển thị dạng bảng tóm tắt).<br>- Chỉ hiển thị khi tìm thấy Hồ sơ biện pháp bảo đảm phù hợp với tiêu chí tra cứu trong Cơ sở dữ liệu.<br>- Hiển thị lần lượt toàn bộ hồ sơ phù hợp, mỗi hồ sơ là một khối riêng.<br>- Dòng tiêu đề của mỗi khối gồm, theo thứ tự từ trái sang phải:<br>+ Số thứ tự hồ sơ: "Hồ sơ [n]", đánh số liên tục 1, 2, 3... theo thứ tự hiển thị trong danh sách.<br>+ Tiêu đề hồ sơ: "Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]".<br>+ Nhãn Trường hợp đăng ký của hồ sơ, viết hoa (ví dụ: ĐĂNG KÝ LẦN ĐẦU, ĐĂNG KÝ THAY ĐỔI, THÔNG BÁO XỬ LÝ TÀI SẢN BẢO ĐẢM LẦN ĐẦU), để Cán bộ nhận biết ngay từng hồ sơ là loại gì.<br>- Ví dụ: "Hồ sơ 1 - Đăng ký giao dịch bảo đảm / Hợp đồng - 1505170802 - ĐĂNG KÝ LẦN ĐẦU"; "Hồ sơ 2 - Đăng ký giao dịch bảo đảm / Hợp đồng - 1509124410 - ĐĂNG KÝ THAY ĐỔI".<br>- Thứ tự hiển thị: theo Thời điểm đăng ký tăng dần, bắt đầu từ Hồ sơ đăng ký lần đầu, tiếp đến các hồ sơ có liên quan tới Hồ sơ đăng ký lần đầu đó (Đăng ký thay đổi, Thông báo xử lý tài sản bảo đảm...).<br>- Thông tin chi tiết của từng hồ sơ hiển thị giống [Cấu trúc chi tiết danh sách hồ sơ đăng ký giao dịch bảo đảm / hợp đồng - Tra cứu theo mã số CSDL (Website Khách hàng)](../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md#cau-truc-chi-tiet-danh-sach-ho-so-dang-ky-giao-dich-bao-dam-hop-dong)|

##### 4.3.2.2.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn/Mở rộng Thông tin chung | Click tiêu đề khối | TH1 (Khối đang thu gọn): Hệ thống mở rộng Khối I. Thông tin chung, hiển thị đầy đủ các trường thông tin.<br><br>TH2 (Khối đang mở rộng): Hệ thống thu gọn Khối I. Thông tin chung về dạng mặc định. |
| 2 | Tự động tra cứu | Sự kiện mở màn hình | Khi mở màn hình, hệ thống tự động điền tiêu chí và dữ liệu tra cứu theo thông tin hồ sơ, sau đó thực hiện kiểm tra trên toàn hệ thống các Hồ sơ biện pháp bảo đảm theo tiêu chí tra cứu và trả về kết quả:<br>- **Phạm vi kiểm tra**: Tập Hồ sơ biện pháp bảo đảm đang có hiệu lực, chưa có yêu cầu Xóa đăng ký được phê duyệt Hoàn thành.<br>- **Kết quả trả về**: Với mỗi Hồ sơ biện pháp bảo đảm thỏa mãn tiêu chí, hệ thống trả về toàn bộ hồ sơ bắt đầu từ Hồ sơ đăng ký lần đầu đến tất cả các hồ sơ có liên quan tới Hồ sơ đăng ký lần đầu đó (Đăng ký thay đổi, Thông báo xử lý tài sản bảo đảm...), sắp xếp theo Thời điểm đăng ký tăng dần.<br><br>TH1 (Không có dữ liệu): Không tìm thấy Hồ sơ biện pháp bảo đảm phù hợp. Hệ thống thực hiện:<br>- Hiển thị Khối III với [MSG-WRN-CCTT-001] dạng Inline.<br>- Ghi nhận kết quả không có dữ liệu vào hồ sơ.<br>- Hiển thị nút "Duyệt chờ ký" và "Trình ký" trên thanh tác vụ. Hồ sơ không bị chuyển sang "Bị từ chối" và không phát sinh thêm nghĩa vụ thanh toán.<br><br>TH2 (Có dữ liệu): Hệ thống thực hiện:<br>- Hiển thị Khối III - Kết quả tra cứu với danh sách hồ sơ tìm thấy.<br>- Ghi nhận Cán bộ thực hiện, thời điểm tra cứu, tiêu chí tra cứu, dữ liệu đầu vào và kết quả tra cứu vào hồ sơ; ghi lịch sử xử lý và Audit log.<br>- Hiển thị nút "Duyệt chờ ký" và "Trình ký" trên thanh tác vụ. |
| 3 | Duyệt chờ ký | Nút | Nút ẩn hoàn toàn khi chưa có kết quả tra cứu; chỉ hiển thị khi đã có kết quả tra cứu (có dữ liệu hoặc không có dữ liệu).<br>TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được xử lý hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không thực hiện.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>- Lưu kết quả tra cứu vào hồ sơ.<br>- Ghi nhận Cán bộ xử lý và thời điểm xử lý (dd/mm/yyyy hh:mm:ss).<br>- Chuyển hồ sơ sang trạng thái "Duyệt chờ ký".<br>- Ghi lịch sử xử lý và Audit log.<br>- Đóng màn hình xử lý, quay về [MH01 - Danh sách hồ sơ chờ duyệt](#43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet) và hiển thị [MSG-SUC-CCTT-005] dạng Toast. |
| 4 | Trình ký | Nút | Nút ẩn hoàn toàn khi chưa có kết quả tra cứu; chỉ hiển thị khi đã có kết quả tra cứu (có dữ liệu hoặc không có dữ liệu).<br>Hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo kết quả cung cấp thông tin theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin](#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). |
| 5 | Hủy bỏ | Nút | Đóng màn hình xử lý, không thay đổi trạng thái hồ sơ, quay về [MH01 - Danh sách hồ sơ chờ duyệt](#43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet) và giữ nguyên bộ lọc trước đó. |

<a id="43224-mh03---man-hinh-xem-chi-tiet-ho-so-yeu-cau-cung-cap-thong-tin-cho-xu-ly"></a>
#### 4.3.2.2.4. MH03 - Màn hình Xem chi tiết hồ sơ yêu cầu cung cấp thông tin chờ xử lý

##### 4.3.2.2.4.1. Màn hình

![Màn hình Xem chi tiết hồ sơ yêu cầu cung cấp thông tin chờ xử lý](images/CCTT_CB_MH03_Xem_chi_tiet_ho_so_cho_xu_ly.png)

##### 4.3.2.2.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị: **"Xem chi tiết hồ sơ yêu cầu cung cấp thông tin: [Mã hồ sơ]"**, kèm nhãn trạng thái (Badge) của hồ sơ bên cạnh tiêu đề. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Thời điểm đăng ký | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Mã khách hàng | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Nguồn tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Tiêu chí yêu cầu cung cấp thông tin | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí yêu cầu cung cấp thông tin là "Số đăng ký". |
| Loại chủ thể | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm". |
| Số CMND/Căn cước công dân/Chứng minh quân đội | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Công dân Việt Nam". |
| Mã số thuế/Số đăng ký kinh doanh | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức có đăng ký kinh doanh trong nước". |
| Họ và tên | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài" hoặc "Người không quốc tịch cư trú tại Việt Nam". |
| Số Hộ chiếu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài". |
| Tên tổ chức | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức khác". |
| Số thẻ cư trú | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người không quốc tịch cư trú tại Việt Nam". |
| Số khung | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí yêu cầu cung cấp thông tin là "Số khung". |

##### 4.3.2.2.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xử lý hồ sơ | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở màn hình xử lý.<br><br>TH Hợp lệ: Mở [MH02 - Xử lý hồ sơ yêu cầu cung cấp thông tin](#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin). |
| 2 | Từ chối | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup từ chối.<br><br>TH Hợp lệ: Mở [MH05 - Popup Từ chối yêu cầu cung cấp thông tin](#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |
| 3 | Đóng | Nút | Đóng màn hình xem chi tiết, quay về [MH01 - Danh sách hồ sơ chờ duyệt](#43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet) và giữ nguyên bộ lọc trước đó. |

<a id="43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin"></a>
#### 4.3.2.2.5. MH04 - Popup Trình ký kết quả cung cấp thông tin

##### 4.3.2.2.5.1. Màn hình

![Popup Trình ký kết quả cung cấp thông tin](images/UC_CCTT_CB_MH04_Trinh_ky_ket_qua_cung_cap_thong_tin.png)

##### 4.3.2.2.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label, chỉ đọc.<br>\- Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Số lượng kết quả tra cứu | Integer(10) | Có | Theo kết quả | Control UI: Label, chỉ đọc.<br>\- Tổng số hồ sơ tìm thấy được sử dụng để sinh PDF. |
| File PDF kết quả cung cấp thông tin | File | Có | Theo kết xuất | Control UI: Khung xem trước tệp PDF (PDF Viewer nhúng), chỉ đọc.<br>\- Nhãn hiển thị: "File PDF kết quả cung cấp thông tin (dự thảo)".<br>\- Hiển thị file PDF dự thảo được hệ thống sinh khi Cán bộ bấm "Trình ký", theo mẫu `GCN_Mau Giay chung nhan CCTT.pdf` và quy tắc tại [4.3.2.2.7](#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>\- Kèm liên kết `Xem file` (mở tab mới) và `Tải tệp`.<br>\- Nếu có dữ liệu, file bao gồm phần chi tiết hồ sơ kết quả tra cứu.<br>\- Nếu không có dữ liệu, file hiển thị thông báo không có kết quả theo mẫu. |
| Thiết lập các cấp trình ký | List(Object) | Có | - Trình lần đầu: 01 cấp chưa chọn người ký<br>- Trình lại: theo lần trình trước | Control UI: Bước 2 `Thiết lập các cấp trình ký` của popup, mở khi bấm `Tiếp tục` tại Bước 1.<br>- Bước 1 hiển thị dòng hướng dẫn `Bấm Tiếp tục để thiết lập các cấp trình ký (Lãnh đạo từng cấp, Ký nháy, Ký số, vị trí chữ ký) tại Bước 2.`<br>- Bước 2 có tiêu đề `Trình ký kết quả cung cấp thông tin: [Mã hồ sơ]`, thanh bước gồm `Nhập thông tin` (đã xong) và `Thiết lập các cấp trình ký`.<br>- Bên trái: khung xem văn bản trình ký (chỉ xem), dòng tên tệp `KetQuaCCTT_[Mã hồ sơ].pdf · [Số trang] trang`.<br>- Bên phải: khối Thiết lập vị trí và kích thước chữ ký với dòng hướng dẫn `Kéo thẻ chữ ký vào vị trí và dùng góc dưới phải để kéo to/nhỏ khung chữ ký.`; mỗi cấp là một thẻ `Cấp [n]` (cấp cuối gắn nhãn `Cấp cuối`, `Ký số`) gồm:<br>+ `Lãnh đạo` (bắt buộc, Combobox, mặc định `-- Chọn Lãnh đạo --`; danh sách hiển thị `Họ tên - Chức vụ - Đơn vị` của Lãnh đạo có quyền ký).<br>+ Checkbox `Ký nháy`.<br>+ Checkbox `Ký số`: ở cấp cuối luôn được chọn và khóa, kèm ghi chú `Lãnh đạo cấp này ký số văn bản khi Ký duyệt`.<br>+ Nút `Đặt chữ ký`: sinh ô ký của cấp đó trên văn bản; kéo ô để đặt vị trí, kéo góc dưới phải để đổi kích thước.<br>- Nút `Thêm cấp`: thêm một cấp ký mới.<br>- `Nội dung trình`: Textarea, không bắt buộc, placeholder `Nhập nội dung trình Lãnh đạo...`.<br>- Thanh nút Bước 2: `Quay lại`, `Trình Lãnh đạo`.<br>- Quy tắc kiểm tra thiết lập các cấp ký theo [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky). |

##### 4.3.2.2.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Nút | Đóng popup, không lưu file PDF dự thảo vừa sinh vào hồ sơ, giữ nguyên trạng thái hồ sơ và quay lại [MH02 - Xử lý hồ sơ yêu cầu cung cấp thông tin](#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin). |
| 2 | Tiếp tục | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được trình ký hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002], không cho phép trình ký. |
|  |  |  | TH2 (Chưa có kết quả tra cứu hoặc không có file PDF hợp lệ): Quy định chỉ được trình ký khi đã có kết quả tra cứu và file PDF dự thảo. Hệ thống hiển thị [MSG-ERR-CCTT-005], không cho phép trình ký. |
|  |  |  | TH Hợp lệ: Hệ thống mở Bước 2 `Thiết lập các cấp trình ký`, giữ nguyên dữ liệu Bước 1 (Quay lại thì trở về Bước 1). |
| 3 | Quay lại | Nút (Bước 2) | Đóng Bước 2, quay về Bước 1 của popup, giữ nguyên dữ liệu đã thiết lập. |
| 4 | Đặt chữ ký | Nút (Bước 2) | Hệ thống sinh ô ký của cấp tương ứng trên khung xem văn bản trình ký; Cán bộ kéo ô để đặt vị trí, kéo góc dưới phải để đổi kích thước. |
| 5 | Thêm cấp | Nút (Bước 2) | Hệ thống thêm một thẻ cấp ký mới vào khối Thiết lập vị trí và kích thước chữ ký; cấp mới thêm trở thành cấp cuối. |
| 6 | Trình Lãnh đạo | Nút (Bước 2) | TH1, TH2: Hệ thống kiểm tra thiết lập các cấp trình ký theo quy tắc của chức năng `Trình Lãnh đạo` tại [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky). |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>\- Lưu kết quả tra cứu được sử dụng để trình ký.<br>\- Khóa kết quả tra cứu và khóa phiên bản file PDF dự thảo được trình ký; người trình và người ký không được chỉnh sửa kết quả tra cứu hoặc thay thế file PDF đã trình ký.<br>\- Ghi nhận Cán bộ trình ký, thời điểm trình ký; tạo phiếu trình gồm các cấp ký, người ký từng cấp, `Ký nháy`, `Ký số`, vị trí ô ký, `Nội dung trình`; ghi Lịch sử trình ký `Trình ký đến [Họ tên người ký ở Cấp 1]`.<br>\- Chuyển hồ sơ sang trạng thái "Chờ ký" và chuyển đến người ký ở Cấp 1.<br>\- Ghi lịch sử xử lý của hồ sơ và Audit log hệ thống, gồm người thao tác, thời điểm, hành động "Trình ký", mã hồ sơ, phiên bản PDF trình ký và người ký các cấp.<br>\- Đóng popup và [MH02 - Xử lý hồ sơ yêu cầu cung cấp thông tin](#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin), quay về [MH01 - Danh sách hồ sơ chờ duyệt](#43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet) và hiển thị [MSG-SUC-CCTT-003]. |

<a id="43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin"></a>
#### 4.3.2.2.6. MH05 - Popup Từ chối yêu cầu cung cấp thông tin

##### 4.3.2.2.6.1. Màn hình

![Popup Từ chối yêu cầu cung cấp thông tin](images/CCTT_CB_MH05_Popup_tu_choi.png)

##### 4.3.2.2.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc. Hiển thị: **"Từ chối yêu cầu cung cấp thông tin: [Mã hồ sơ]"**. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Hiển thị theo dữ liệu bản ghi. |
| Lý do từ chối | Text(2000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập lý do từ chối...".<br>- Bắt buộc nhập; hệ thống tự động loại bỏ dấu cách thừa đầu/cuối trước khi kiểm tra. |

##### 4.3.2.2.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Nút | Đóng popup, giữ nguyên trạng thái hồ sơ và quay lại màn hình đã mở popup. |
| 2 | Xác nhận từ chối | Nút | TH1 (Bỏ trống Lý do từ chối): Quy định Lý do từ chối là bắt buộc. Hệ thống tô viền đỏ ô Lý do từ chối, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập và focus vào ô lỗi. Không thực hiện từ chối.<br><br>TH2 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được từ chối hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không thực hiện từ chối.<br><br>TH Hợp lệ: Hệ thống thực hiện ngay, không hiển thị thêm bước xác nhận:<br>- Lưu người từ chối, thời điểm từ chối, lý do từ chối và ghi lịch sử xử lý.<br>- Chuyển hồ sơ sang trạng thái "Bị từ chối".<br>- Tạo yêu cầu hoàn tiền cho hồ sơ theo [Quy tắc tạo yêu cầu hoàn tiền khi từ chối hồ sơ Online](../01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md#6-quy-tac-tao-yeu-cau-hoan-tien-khi-tu-choi-ho-so-online).<br>- Đóng popup (và đóng [MH03 - Xem chi tiết hồ sơ yêu cầu cung cấp thông tin chờ xử lý](#43224-mh03---man-hinh-xem-chi-tiet-ho-so-yeu-cau-cung-cap-thong-tin-cho-xu-ly) nếu popup được mở từ màn này), quay về [MH01 - Danh sách hồ sơ chờ duyệt](#43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet), loại hồ sơ khỏi danh sách chờ duyệt và hiển thị [MSG-SUC-CCTT-004] dạng Toast. |

<a id="43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin"></a>
#### 4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin

##### 4.3.2.2.7.1. Nguyên tắc sinh file PDF kết quả cung cấp thông tin

\- Hệ thống sinh file PDF kết quả cung cấp thông tin khi đã có kết quả tra cứu và Cán bộ bấm "Trình ký".

\- Hệ thống sinh file PDF cho cả 2 trường hợp:

\+ Tìm thấy ít nhất một Hồ sơ biện pháp bảo đảm phù hợp với tiêu chí tra cứu.

\+ Không tìm thấy Hồ sơ biện pháp bảo đảm phù hợp với tiêu chí tra cứu.

\- File PDF chỉ được sinh khi Cán bộ bấm "Trình ký" và là file dự thảo hiển thị tại Popup Trình ký để Cán bộ kiểm tra trước khi xác nhận trình ký.

\- File PDF phải tuân thủ bố cục, tiêu đề, nội dung thông báo và thứ tự thông tin theo mẫu `docs/Bieu mau/GCN_Mau Giay chung nhan CCTT.pdf`.

\- File PDF kết quả cung cấp thông tin bao gồm:

\+ Lá mặt/trang ký theo Mẫu số 10d.

\+ Phần kết quả cung cấp thông tin có xác nhận của cơ quan đăng ký.

\+ Phần chi tiết hồ sơ/phụ lục chi tiết chỉ hiển thị khi có dữ liệu đăng ký còn hiệu lực được tìm thấy.

\- File PDF dự thảo được gắn vào hồ sơ và là đúng file Cán bộ trình Lãnh đạo ký; không tách riêng file kết quả tra cứu và file phụ lục.

\- Khi Cán bộ "Trình ký" thành công, hệ thống khóa đúng phiên bản file PDF dự thảo đã được trình ký; Cán bộ và Lãnh đạo không được chỉnh sửa kết quả tra cứu hoặc thay thế file PDF đã trình ký.

\- Khi người ký ở cấp cuối ký số thành công ở bước "Chờ ký", chữ ký số được gắn lên cùng file PDF đã được duyệt; toàn bộ nội dung văn bản kết quả cung cấp thông tin và phần phụ lục chi tiết nếu có được ký trong cùng một tài liệu.

\- Mỗi lần Cán bộ bấm "Trình ký", hệ thống sinh phiên bản PDF dự thảo mới theo phiên tra cứu gần nhất; phiên bản chỉ được lưu vào hồ sơ khi Cán bộ xác nhận trình ký thành công.

##### 4.3.2.2.7.2. Mapping dữ liệu lá mặt/trang ký Mẫu số 10d

| STT | Thành phần trên lá mặt/trang ký | Nguồn dữ liệu hệ thống | Quy tắc mapping/xử lý |
| :--- | :--- | :--- | :--- |
| 1 | Mẫu số 10d | Cấu hình biểu mẫu | Hiển thị cố định ở góc trên bên phải: "Mẫu số 10d". |
| 2 | Mã hồ sơ TTHC | Hồ sơ Yêu cầu cung cấp thông tin/hệ thống một cửa nếu có tích hợp | Hiển thị mã hồ sơ thủ tục hành chính tương ứng với hồ sơ CCTT. Nếu hồ sơ chưa có mã hồ sơ TTHC từ hệ thống một cửa, hiển thị theo mã hồ sơ CCTT nội bộ hoặc mã định danh hồ sơ được cấu hình dùng cho tra cứu TTHC. |
| 3 | Tên cơ quan đăng ký bên trái | Cấu hình đơn vị xử lý hồ sơ | Hiển thị tên cơ quan cấp trên và tên Trung tâm đăng ký xử lý hồ sơ theo đúng mẫu, ví dụ: "CỤC ĐĂNG KÝ GIAO DỊCH BẢO ĐẢM VÀ BỒI THƯỜNG NHÀ NƯỚC" và "TRUNG TÂM ĐĂNG KÝ GIAO DỊCH, TÀI SẢN TẠI TP. HÀ NỘI". |
| 4 | Quốc hiệu, tiêu ngữ | Cấu hình biểu mẫu | Hiển thị cố định: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM" và "Độc lập - Tự do - Hạnh phúc". |
| 5 | Địa danh, ngày tháng năm lập văn bản | Cấu hình đơn vị xử lý hồ sơ và thời điểm kết xuất PDF | Địa danh lấy theo đơn vị xử lý hồ sơ. Ngày tháng năm lấy theo ngày hệ thống sinh file PDF dự thảo tại thao tác "Trình ký". Định dạng theo mẫu: "[Địa danh], ngày [dd] tháng [mm] năm [yyyy]". |
| 6 | Tên văn bản | Cấu hình biểu mẫu | Hiển thị cố định, in hoa, in đậm: "VĂN BẢN CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM BẰNG ĐỘNG SẢN, CÂY HẰNG NĂM, CÔNG TRÌNH TẠM". |
| 7 | Người yêu cầu cung cấp thông tin | Hồ sơ Yêu cầu cung cấp thông tin do Khách hàng gửi | Hiển thị tên cá nhân/tổ chức yêu cầu cung cấp thông tin. Định dạng: "Người yêu cầu cung cấp thông tin: [Tên người yêu cầu]". |
| 8 | Địa chỉ liên hệ | Hồ sơ Yêu cầu cung cấp thông tin do Khách hàng gửi | Hiển thị địa chỉ của người yêu cầu đã lưu trong hồ sơ. Định dạng: "Địa chỉ liên hệ: [Địa chỉ chi tiết], [Phường/Xã], [Tỉnh/Thành phố], [Quốc gia]" (Quốc gia khác Việt Nam không có Phường/Xã, theo [BR-VAL-015]). |
| 9 | Tên Trung tâm chứng nhận | Đơn vị xử lý hồ sơ | Hiển thị tên Trung tâm đăng ký giao dịch, tài sản xử lý hồ sơ, in hoa, in đậm theo mẫu. |
| 10 | Mục 1 - Dòng dẫn tiêu chí tra cứu | Cấu hình biểu mẫu | Hiển thị cố định: "1. Việc tra cứu thông tin được thực hiện theo tiêu chí sau đây:". |
| 11 | Checkbox "Số giấy tờ xác định tư cách pháp lý của bên bảo đảm" | Tiêu chí và dữ liệu tra cứu đã khóa trong hồ sơ | Hiển thị checkbox. Tích chọn nếu Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và dữ liệu tra cứu là số giấy tờ/số định danh của Bên bảo đảm. Sau nhãn hiển thị giá trị theo đúng dữ liệu đã khóa nếu được tích chọn. |
| 12 | Checkbox "Tên của bên bảo đảm là tổ chức nước ngoài" | Tiêu chí và dữ liệu tra cứu đã khóa trong hồ sơ | Hiển thị checkbox. Tích chọn nếu Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và dữ liệu tra cứu là tên tổ chức nước ngoài. Sau nhãn hiển thị tên tổ chức đã khóa nếu được tích chọn. |
| 13 | Checkbox "Số khung của phương tiện giao thông cơ giới" | Tiêu chí và dữ liệu tra cứu đã khóa trong hồ sơ | Hiển thị checkbox. Tích chọn nếu Tiêu chí yêu cầu cung cấp thông tin là "Số khung". Sau nhãn hiển thị Số khung đã khóa nếu được tích chọn. |
| 14 | Checkbox "Số đăng ký biện pháp bảo đảm" | Tiêu chí và dữ liệu tra cứu đã khóa trong hồ sơ | Hiển thị checkbox. Tích chọn nếu Tiêu chí yêu cầu cung cấp thông tin là "Số đăng ký". Sau nhãn hiển thị Số đăng ký đã khóa nếu được tích chọn. |
| 15 | Nguyên tắc checkbox tiêu chí | Dữ liệu tra cứu đã khóa trong hồ sơ | Trong 4 checkbox tiêu chí tại Mục 1, hệ thống chỉ được tích chọn đúng 1 checkbox tương ứng tiêu chí Khách hàng đã gửi. Các checkbox còn lại không tích chọn và không hiển thị giá trị phía sau. |
| 16 | Mục 2 - Thông tin cung cấp kèm văn bản | Kết quả tra cứu đã lưu trong hồ sơ và đơn vị xử lý | Hiển thị đoạn văn theo mẫu: "2. Thông tin về biện pháp bảo đảm bằng động sản, cây hằng năm, công trình tạm tra cứu tại thời điểm [HH giờ mm phút, ngày dd tháng mm năm yyyy] được [Tên Trung tâm đăng ký] cung cấp kèm theo Văn bản này.". Áp dụng cho cả trường hợp có kết quả và không có kết quả. |
| 17 | QR code | Hệ thống quản lý văn bản/file PDF | QR được sinh khi hệ thống kết xuất file PDF dự thảo. Dữ liệu QR là URL tra cứu/xác thực văn bản điện tử do hệ thống cấu hình, gắn tối thiểu các tham số: mã hồ sơ CCTT, mã file, phiên bản file, mã kiểm tra bảo mật hoặc checksum/hash của file. Với file dự thảo, URL trả về trạng thái "Dự thảo/Chưa ký" hoặc chỉ cho phép kiểm tra metadata theo cấu hình. Sau khi người ký ở cấp cuối ký số thành công, hệ thống cập nhật bản ghi xác thực để khi quét QR trả về trang xác thực văn bản đã ký, gồm: mã hồ sơ, số cung cấp thông tin, cơ quan ký, người ký, thời điểm ký, trạng thái chữ ký, hash file đã ký và đường dẫn xem/tải file PDF đã ký nếu người quét có quyền. |
| 18 | Khối người có thẩm quyền | Người ký ở cấp cuối do Cán bộ chọn tại Bước 2 của Popup Trình ký | Hiển thị tiêu đề "NGƯỜI CÓ THẨM QUYỀN CỦA TRUNG TÂM ĐĂNG KÝ GIAO DỊCH, TÀI SẢN" và dòng hướng dẫn "(Ký, ghi rõ họ và tên, chức danh, đóng dấu)". File dự thảo hiển thị thông tin người ký dự kiến nếu đã chọn Lãnh đạo ký/ký; chưa hiển thị chữ ký số/chữ ký ảnh chính thức. |
| 19 | Vùng chữ ký số, dấu điện tử | Dịch vụ ký số và thông tin chứng thư số của người ký ở cấp cuối | Trên file dự thảo, vùng ký là vùng chờ ký. Sau khi Lãnh đạo ký số, hệ thống gắn chữ ký số/dấu điện tử trên chính vùng ký của lá mặt/trang ký, đồng thời lưu metadata người ký, chứng thư số, thời điểm ký và phiên bản file đã ký. |

##### 4.3.2.2.7.3. Mapping dữ liệu phần kết quả cung cấp thông tin/phụ lục theo mẫu GCN CCTT

| STT | Thành phần trên file PDF | Nguồn dữ liệu hệ thống | Quy tắc mapping/xử lý |
| :--- | :--- | :--- | :--- |
| 1 | Tiêu đề văn bản | Cấu hình biểu mẫu | Hiển thị cố định, in hoa, in đậm: "KẾT QUẢ CUNG CẤP THÔNG TIN CÓ XÁC NHẬN CỦA CƠ QUAN ĐĂNG KÝ". |
| 2 | Câu mô tả nguồn dữ liệu | Cấu hình biểu mẫu | Hiển thị cố định: "Thông tin đã được tìm thấy trong cơ sở dữ liệu của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước thỏa mãn các tiêu chí tra cứu thông tin như sau:". |
| 3 | Số cung cấp thông tin | Hồ sơ Yêu cầu cung cấp thông tin | Hiển thị theo Mã hồ sơ/Số đơn Yêu cầu cung cấp thông tin. Định dạng: "- Số cung cấp thông tin: [Mã hồ sơ/Số đơn]". |
| 4 | Dòng tiêu chí "Số đăng ký" | Dữ liệu tra cứu đã khóa trong hồ sơ | Chỉ hiển thị nếu Tiêu chí yêu cầu cung cấp thông tin là "Số đăng ký". Định dạng: "- Số đăng ký: [Giá trị]". |
| 5 | Dòng loại chủ thể | Dữ liệu tra cứu đã khóa trong hồ sơ | Chỉ hiển thị nếu Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm". Hiển thị trực tiếp giá trị Loại chủ thể thành một dòng riêng theo mẫu, không ghi nhãn "Loại chủ thể". Ví dụ: "- Tổ chức có đăng ký kinh doanh trong nước". |
| 6 | Dòng định danh của Bên bảo đảm | Dữ liệu tra cứu đã khóa trong hồ sơ | Chỉ hiển thị nếu Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm". Hiển thị đúng dòng dữ liệu tương ứng với Loại chủ thể, không hiển thị thông tin "Loại giấy tờ/Loại mã định danh":<br>\- Công dân Việt Nam: "- Số CMND/Căn cước công dân/Chứng minh quân đội: [Giá trị]".<br>\- Tổ chức có đăng ký kinh doanh trong nước: "- Mã số thuế/Số đăng ký kinh doanh: [Giá trị]".<br>\- Người nước ngoài: "- Số Hộ chiếu: [Giá trị]".<br>\- Tổ chức nước ngoài: "- Mã số thuế/Số giấy phép đầu tư: [Giá trị]".<br>\- Tổ chức khác: "- Tên tổ chức: [Giá trị]".<br>\- Người không quốc tịch cư trú tại Việt Nam: "- Số thẻ cư trú: [Giá trị]". |
| 7 | Dòng tiêu chí "Số khung" | Dữ liệu tra cứu đã khóa trong hồ sơ | Chỉ hiển thị nếu Tiêu chí yêu cầu cung cấp thông tin là "Số khung". Định dạng: "- Số khung: [Giá trị]". |
| 8 | Thời điểm tra cứu | Kết quả tra cứu đã lưu trong hồ sơ | Hiển thị thời điểm hệ thống thực hiện kiểm tra, áp dụng cho cả trường hợp có kết quả và không có kết quả. Định dạng theo mẫu: "- Thời điểm tra cứu: dd-mm-yyyy HH:mm". |
| 9 | Đường kẻ phân tách | Cấu hình biểu mẫu | Hiển thị đường kẻ ngang sau nhóm thông tin tiêu chí tra cứu, trước phần kết quả. |
| 10 | Dòng kết quả không có dữ liệu | Kết quả tra cứu đã lưu trong hồ sơ | Chỉ hiển thị khi Trạng thái tra cứu là "Không có kết quả". Nội dung lấy theo [MSG-WRN-CCTT-001]. |
| 11 | Liên kết với lá mặt/trang ký | File PDF kết quả cung cấp thông tin | Phần kết quả cung cấp thông tin/phụ lục nằm sau lá mặt/trang ký trong cùng một file PDF; không tách thành file riêng. |

<a id="432274-mapping-du-lieu-chi-tiet-ho-so-ket-qua-tra-cuu"></a>
##### 4.3.2.2.7.4. Mapping dữ liệu chi tiết hồ sơ kết quả tra cứu

| STT | Thành phần kết quả đính kèm | Nguồn dữ liệu hệ thống | Quy tắc mapping/xử lý |
| :--- | :--- | :--- | :--- |
| 1 | Chi tiết hồ sơ kết quả tra cứu | Kết quả tra cứu đã lưu trong hồ sơ và dữ liệu Review nghiệp vụ tương ứng | Phần chi tiết hồ sơ kết quả tra cứu trong file PDF dự thảo/trình ký/ký số phải hiển thị lần lượt từng hồ sơ theo Thời điểm đăng ký tăng dần (từ Hồ sơ đăng ký lần đầu đến các hồ sơ liên quan), mỗi hồ sơ bắt đầu bằng dòng tiêu đề "Hồ sơ [n]: Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký] ([Trường hợp đăng ký])" (đánh số liên tục 1, 2, 3... theo thứ tự hiển thị) và trình bày theo các khối I - VI của [Cấu trúc chi tiết danh sách hồ sơ đăng ký giao dịch bảo đảm / hợp đồng - Tra cứu theo mã số CSDL (Website Khách hàng)](../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md#cau-truc-chi-tiet-danh-sach-ho-so-dang-ky-giao-dich-bao-dam-hop-dong), giống Khối III. Kết quả tra cứu tại [MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin](#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin). Không mô tả lại các khối/cột chi tiết tại tài liệu này để bảo đảm Website Cán bộ, Lãnh đạo và Website Khách hàng dùng chung một cấu trúc hiển thị. |
| 2 | Phạm vi hồ sơ đưa vào phần kết quả chi tiết | Kết quả tra cứu đã lưu trong hồ sơ | Chỉ đưa vào phần kết quả chi tiết các Hồ sơ biện pháp bảo đảm đang có hiệu lực, chưa có yêu cầu Xóa đăng ký được phê duyệt Hoàn thành; mỗi kết quả gồm toàn bộ hồ sơ từ Hồ sơ đăng ký lần đầu đến các hồ sơ có liên quan tới Hồ sơ đăng ký lần đầu đó, sắp xếp theo Thời điểm đăng ký tăng dần. |
| 3 | Số trang và liên kết với file chính | Trình sinh PDF | Đánh số trang liên tục cho toàn bộ file PDF. Phần kết quả chi tiết nếu có phải nằm trong cùng file PDF được trình ký và ký số. |
