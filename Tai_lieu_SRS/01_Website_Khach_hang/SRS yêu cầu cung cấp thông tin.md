## 4.1. Yêu cầu cung cấp thông tin - Website Khách hàng

### 4.1.1. UC141/UC144/UC195 - Yêu cầu cung cấp thông tin trên Website Khách hàng

#### 4.1.1.1. Mục đích

\- Cho phép Khách hàng lập hồ sơ Yêu cầu cung cấp thông tin về biện pháp bảo đảm theo Mẫu số 09d với ba tiêu chí tra cứu: "Số đăng ký", "Bên bảo đảm", "Số khung".

\- Cho phép Khách hàng theo dõi trạng thái xử lý hồ sơ từ lúc gửi yêu cầu, thanh toán nếu có nghĩa vụ phí, Cán bộ kiểm tra/xử lý, Lãnh đạo ký số và nhận kết quả.

\- Cho phép Khách hàng thực hiện thanh toán thông qua UC158 ngay sau khi gửi hồ sơ hợp lệ nếu hồ sơ thuộc diện phải thu phí; hồ sơ chỉ chuyển sang bước Cán bộ xử lý sau khi thanh toán thành công.

\- Cho phép Khách hàng xem/tải đúng file PDF kết quả cung cấp thông tin đã được Lãnh đạo ký số theo mẫu `docs/Bieu mau/GCN_Mau Giay chung nhan CCTT.pdf` khi hồ sơ ở trạng thái "Hoàn thành", bao gồm cả trường hợp kết quả tra cứu không có dữ liệu còn hiệu lực.

\- Cho phép Khách hàng xem/in biên lai điện tử đối với hồ sơ đã thanh toán trực tuyến thành công qua UC158.

*a. Phân quyền*

\- Khách hàng là cá nhân/tổ chức có tài khoản hợp lệ trên Website Khách hàng.

\- Khách hàng chỉ được xem, thanh toán và nhận kết quả đối với hồ sơ do chính tài khoản của mình tạo hoặc hồ sơ thuộc phạm vi được phân quyền.

*b. Điều kiện thực hiện*

\- Khách hàng đã đăng nhập thành công vào Website Khách hàng.

\- Tài khoản Khách hàng đang ở trạng thái được phép giao dịch.

\- Hệ thống có cấu hình biểu phí cung cấp thông tin còn hiệu lực.

\- Cổng thanh toán UC158 sẵn sàng tiếp nhận giao dịch tại thời điểm Khách hàng thực hiện thanh toán đối với hồ sơ có phát sinh nghĩa vụ phí.

---

#### 4.1.1.2. UC141.MH01 - Màn hình Lập yêu cầu cung cấp thông tin

##### 4.1.1.2.1. Màn hình

![Màn hình Lập yêu cầu cung cấp thông tin](images/UC141_MH01_Lap_yeu_cau_cung_cap_thong_tin.png)

##### 4.1.1.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Dòng hướng dẫn | Text(500) | Không | "Kê khai theo Mẫu số 09d để yêu cầu cung cấp thông tin về biện pháp bảo đảm bằng động sản, cây hằng năm, công trình tạm đã đăng ký." | Control UI: Label.<br>- Hiển thị ngay dưới tiêu đề màn hình "Yêu cầu cung cấp thông tin về biện pháp bảo đảm". |
| **I. Thông tin yêu cầu cung cấp thông tin** | | | | |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Có | "Số đăng ký" | - Control UI: Segmented control (nhóm nút chọn một dạng radio, mỗi lựa chọn có biểu tượng đi kèm).<br>- Chọn một trong các giá trị:<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung<br>- Khi chuyển qua lại giữa các Tab/tiêu chí, hệ thống giữ nguyên toàn bộ dữ liệu người dùng đã nhập ở từng Tab và chỉ ẩn/hiện nhóm trường tương ứng với Tab đang active.<br>- Khi bấm `Gửi yêu cầu`, hệ thống chỉ lấy tiêu chí và dữ liệu của Tab đang active để kiểm tra, tính phí và lưu hồ sơ; dữ liệu ở các Tab đang ẩn không được lưu vào hồ sơ. |
| Số đăng ký | String(50) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc nếu Tiêu chí yêu cầu cung cấp thông tin là "Số đăng ký".<br>- Placeholder: "Nhập số đăng ký của biện pháp bảo đảm đã đăng ký".<br>- Khi Khách hàng mở chức năng từ thao tác Yêu cầu cung cấp thông tin tại màn Quản lý yêu cầu đã đăng ký, hệ thống tự chọn tiêu chí "Số đăng ký", điền sẵn số đăng ký của hồ sơ được chọn và đặt con trỏ vào ô này.<br>- Hệ thống tự động trim space theo [BR-VAL-001]. |
| Loại chủ thể | Enum(String(50)) | Tùy điều kiện | "Công dân Việt Nam" | - Chỉ hiển thị và bắt buộc nếu Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm".<br>- Control UI: Combobox.<br>- Tham chiếu Danh mục Loại bên bảo đảm (Chủ thể) [DM_06], gồm: Công dân Việt Nam; Tổ chức có đăng ký kinh doanh trong nước; Người nước ngoài; Tổ chức nước ngoài; Tổ chức khác; Người không quốc tịch cư trú tại Việt Nam. |
| Số CMND/Căn cước công dân/Chứng minh quân đội | String(12) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là "Công dân Việt Nam".<br>- Placeholder: "Nhập đúng 12 chữ số". Ô nhập giới hạn tối đa 12 ký tự.<br>- Bắt buộc đúng 12 chữ số theo [BR-VAL-004]. |
| Mã số thuế/Số đăng ký kinh doanh | String(14) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là "Tổ chức có đăng ký kinh doanh trong nước".<br>- Placeholder: "Nhập mã số thuế/số đăng ký kinh doanh (10 hoặc 14 chữ số)". Ô nhập giới hạn tối đa 14 ký tự.<br>- Mã số thuế/Mã số doanh nghiệp phải đúng 10 hoặc 14 chữ số theo [BR-VAL-005]. |
| Họ và tên | String(255) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là:<br>+ "Người nước ngoài"<br>+ "Người không quốc tịch cư trú tại Việt Nam"<br>- Placeholder: "Nhập họ và tên".<br>- Hệ thống tự động trim space theo [BR-VAL-001]. |
| Số Hộ chiếu | String(50) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài".<br>- Placeholder: "Nhập số hộ chiếu". |
| Mã số thuế/Số giấy phép đầu tư | String(50) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là "Tổ chức nước ngoài".<br>- Placeholder: "Nhập mã số thuế/số giấy phép đầu tư". |
| Tên tổ chức | String(255) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là "Tổ chức khác".<br>- Placeholder: "Nhập tên tổ chức". |
| Số thẻ cư trú | String(50) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí yêu cầu cung cấp thông tin là "Bên bảo đảm" và Loại chủ thể là "Người không quốc tịch cư trú tại Việt Nam".<br>- Placeholder: "Nhập số thẻ cư trú". |
| Số khung | String(50) | Tùy điều kiện | Trống | - Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc nếu Tiêu chí yêu cầu cung cấp thông tin là "Số khung".<br>- Nhập số khung phương tiện giao thông cơ giới đường bộ cần yêu cầu cung cấp thông tin.<br>- Placeholder: "Nhập số khung phương tiện giao thông cơ giới đường bộ".<br>- Hệ thống tự động trim space theo [BR-VAL-001]. |

##### 4.1.1.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thay đổi tiêu chí | Radio dạng segment | **TH1 - Chuyển Tab có dữ liệu đã nhập**: Hệ thống chuyển sang Tab được chọn, ẩn nhóm trường của Tab cũ, hiển thị nhóm trường của Tab mới và giữ nguyên toàn bộ dữ liệu đã nhập ở từng Tab trong phiên làm việc hiện tại. |
|  |  |  | **TH2 - Gửi yêu cầu sau khi chuyển Tab**: Hệ thống chỉ lấy tiêu chí và dữ liệu của Tab đang active để kiểm tra bắt buộc, kiểm tra định dạng, tính phí và lưu hồ sơ; không lấy/lưu dữ liệu của các Tab đang ẩn. |
| 2 | Thay đổi Loại chủ thể | Dropdown | Khi Khách hàng thay đổi Loại chủ thể trong tiêu chí "Bên bảo đảm", hệ thống hiển thị ngay các trường định danh tương ứng với Loại chủ thể mới và ẩn các trường của loại chủ thể khác; không hiển thị hộp xác nhận. Dữ liệu đã nhập ở các trường bị ẩn được giữ nguyên trong phiên làm việc nhưng không được kiểm tra và không được lưu khi bấm `Gửi yêu cầu`. |
| 3 | Gửi yêu cầu | Nút | TH1 (Bỏ trống trường bắt buộc): Vi phạm quy tắc [BR-VAL-001]. Hệ thống chỉ kiểm tra các trường bắt buộc đang hiển thị của tiêu chí đang chọn (và của Loại chủ thể đang chọn với tiêu chí "Bên bảo đảm"); tô viền đỏ tất cả các ô bắt buộc đang trống, hiển thị dưới từng ô cảnh báo lỗi màu đỏ "Đây là trường bắt buộc" [MSG-ERR-VAL-001], đặt con trỏ và cuộn tới ô trống đầu tiên. Không cho phép gửi yêu cầu. Khi Khách hàng nhập lại dữ liệu vào ô, viền đỏ và cảnh báo của ô đó được xóa. |
|  |  |  | TH2 (Dữ liệu không hợp lệ): Kiểm tra và phát hiện lỗi:<br>+ Số CMND/Căn cước công dân/Chứng minh quân đội không đúng 12 chữ số hoặc chứa ký tự khác ngoài số: Vi phạm quy tắc [BR-VAL-004], hiển thị cảnh báo lỗi [MSG-ERR-VAL-004] màu đỏ dưới ô nhập tương ứng. Không cho phép gửi yêu cầu.<br>+ Mã số thuế/Số đăng ký kinh doanh không đúng 10 hoặc 14 chữ số hoặc chứa ký tự khác ngoài số: Vi phạm quy tắc [BR-VAL-005], hiển thị cảnh báo lỗi [MSG-ERR-VAL-005] màu đỏ dưới ô nhập tương ứng. Không cho phép gửi yêu cầu.<br>+ Các trường dữ liệu vượt quá độ dài tối đa theo Kiểu dữ liệu: Hệ thống hiển thị cảnh báo lỗi [MSG-ERR-UC009-004] "[Tên trường] vượt quá độ dài cho phép" màu đỏ dưới ô nhập tương ứng và không cho phép gửi yêu cầu. |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>+ Lưu hồ sơ Yêu cầu cung cấp thông tin vào CSDL.<br>+ Sinh Mã hồ sơ theo cấu trúc `CCTT-[YYYYMMDD]-[TỰ_TĂNG_6_SỐ]`.<br>+ Ghi nhận Người yêu cầu từ tài khoản đăng nhập, Thời điểm đăng ký, Nguồn tiếp nhận là "Trực tuyến".<br>+ Chỉ lưu tiêu chí và dữ liệu tra cứu của Tab đang active tại thời điểm bấm `Gửi yêu cầu`; không lưu đồng thời dữ liệu của các Tab đang ẩn.<br>+ Xác định nghĩa vụ phí theo biểu phí cung cấp thông tin đang có hiệu lực tại thời điểm phát sinh hồ sơ.<br>+ Nếu hồ sơ thuộc diện phải thu phí, hệ thống tạo hồ sơ ở trạng thái "Chờ thanh toán", hiển thị thông báo "Hồ sơ [Mã hồ sơ] đã được ghi nhận. Đang chuyển sang màn hình thanh toán...", đóng gói tham số `Mã loại thanh toán = THANH_TOAN_CCTT`, `Mã hồ sơ`, `Số tiền phải thu`, `Mã đơn vị thụ hưởng`, `Return URL` và chuyển sang màn hình thanh toán của chức năng [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md) với Loại hình giao dịch "Yêu cầu cung cấp thông tin".<br>+ Nếu hồ sơ thuộc diện miễn phí, hệ thống tạo hồ sơ ở trạng thái "Chờ duyệt" và điều hướng sang **UC141.MH03 - Thông báo gửi hồ sơ thành công**.<br>+ Ghi nhật ký thao tác gửi yêu cầu vào III.6. |
| 4 | Nhập lại | Nút | Xóa trắng toàn bộ các ô nhập dạng văn bản trên form (của mọi tiêu chí và mọi Loại chủ thể) và xóa các cảnh báo lỗi đang hiển thị; giữ nguyên Tiêu chí yêu cầu cung cấp thông tin và Loại chủ thể đang chọn. Không hiển thị hộp xác nhận. |

---

<a id="4113-man-hinh-thanh-toan-le-phi-va-ket-qua-thanh-toan"></a>
#### 4.1.1.3. Màn hình Thanh toán lệ phí và Kết quả thanh toán

- Sau khi người dùng gửi hồ sơ có phát sinh lệ phí, hệ thống chuyển sang Màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Người dùng click `THANH TOÁN` thì hệ thống tạo giao dịch thanh toán và chuyển người dùng sang Cổng thanh toán theo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan). Người dùng chọn phương thức thanh toán trên Cổng thanh toán.
- Sau khi thanh toán, hệ thống tự động chuyển hướng người dùng quay trở lại hệ thống và hiển thị màn hình kết quả theo từng trường hợp dưới đây.

##### 4.1.1.3.1. Màn hình Thanh toán lệ phí

###### 4.1.1.3.1.1. Màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Màn hình (mục 4.1.3.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4131-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Thanh toán lệ phí](images/UC141_Thanh_toan_le_phi.png)

###### 4.1.1.3.1.2. Mô tả thông tin trên màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Mô tả thông tin trên màn hình (mục 4.1.3.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4132-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.1.3.1.3. Chức năng trên màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Chức năng trên màn hình (mục 4.1.3.4)](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.1.3.2. Màn hình Kết quả thanh toán thành công

###### 4.1.1.3.2.1. Màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Màn hình (mục 4.1.5.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4151-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán thành công](images/UC141_Ket_qua_thanh_toan.png)

###### 4.1.1.3.2.2. Mô tả thông tin trên màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Mô tả thông tin trên màn hình (mục 4.1.5.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4152-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.1.3.2.3. Chức năng trên màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Chức năng trên màn hình (mục 4.1.5.3)](SRS_Thanh%20toan%20truc%20tuyen.md#4153-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.1.3.3. Màn hình Kết quả thanh toán - Giao dịch thất bại

###### 4.1.1.3.3.1. Màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Màn hình (mục 4.1.6.1.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41611-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

###### 4.1.1.3.3.2. Mô tả thông tin trên màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Mô tả thông tin trên màn hình (mục 4.1.6.1.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41612-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.1.3.3.3. Chức năng trên màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Chức năng trên màn hình (mục 4.1.6.1.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41613-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.1.3.4. Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn

###### 4.1.1.3.4.1. Màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Màn hình (mục 4.1.6.2.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41621-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

###### 4.1.1.3.4.2. Mô tả thông tin trên màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Mô tả thông tin trên màn hình (mục 4.1.6.2.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41622-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.1.3.4.3. Chức năng trên màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Chức năng trên màn hình (mục 4.1.6.2.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41623-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

---

#### 4.1.1.4. UC141.MH03 - Màn hình Thông báo gửi hồ sơ thành công

##### 4.1.1.4.1. Màn hình

![Màn hình Thông báo gửi hồ sơ thành công](images/UC141_MH03_Gui_ho_so_thanh_cong.png)

##### 4.1.1.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề thông báo | String(255) | Có | "Gửi yêu cầu thành công!" | Control UI: Heading text.<br>- Hiển thị cùng biểu tượng dấu tích xanh phía trên. |
| Dòng mô tả | Text(500) | Có | "Hồ sơ Yêu cầu cung cấp thông tin của bạn đã được ghi nhận vào hệ thống." | Control UI: Label.<br>- Hiển thị dưới Tiêu đề thông báo. |
| Mã hồ sơ | String(50) | Có | Theo hệ thống | Chỉ đọc. Hiển thị mã hồ sơ Yêu cầu cung cấp thông tin vừa được sinh. |
| Thời điểm đăng ký | Datetime | Có | Theo hệ thống | Chỉ đọc. Hiển thị ngày giờ gửi hồ sơ thành công. |
| Trạng thái hồ sơ | Enum(String(50)) | Có | "Chờ duyệt" | Control UI: Badge.<br>- Hiển thị dạng nhãn trạng thái kèm biểu tượng đồng hồ, theo bộ trạng thái nghiệp vụ của hồ sơ cung cấp thông tin trong tài liệu này. |
| Nội dung hướng dẫn | Text(1000) | Có | "Quý khách vui lòng theo dõi trạng thái xử lý hồ sơ tại mục "Quản lý yêu cầu đã đăng ký". Hồ sơ miễn phí được chuyển sang bước cán bộ xử lý; hồ sơ có phí sẽ được chuyển sang thanh toán ngay sau khi gửi yêu cầu." | Chỉ đọc. Hiển thị trong khung ghi chú màu vàng. Màn hình này không mô tả chi tiết hướng dẫn thanh toán; nếu hồ sơ thuộc diện phải thu phí, hệ thống chuyển tiếp luồng thanh toán sang chức năng [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md). |

##### 4.1.1.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tạo yêu cầu mới | Nút | Quay về **UC141.MH01 - Màn hình Lập yêu cầu cung cấp thông tin** ở trạng thái mặc định ban đầu: Tiêu chí yêu cầu cung cấp thông tin là "Số đăng ký", Loại chủ thể là "Công dân Việt Nam", toàn bộ ô nhập để trống và không còn cảnh báo lỗi. |

---

#### 4.1.1.5. Tham chiếu phân hệ thanh toán trực tuyến UC158

Tài liệu CCTT không đặc tả chi tiết quy tắc thanh toán, màn hình thanh toán, callback, kết quả thanh toán hoặc phát hành biên lai.

Khi hồ sơ Yêu cầu cung cấp thông tin phát sinh nghĩa vụ phí, hệ thống chuyển hướng sang phân hệ thanh toán trực tuyến theo tài liệu [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md), đồng thời truyền đủ bộ tham số đóng gói sau:

| Tham số | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Mã loại thanh toán | Enum(String(50)) | Có | `THANH_TOAN_CCTT` | Control UI: Hidden/System parameter.<br>- Xác định loại phí thanh toán là phí Yêu cầu cung cấp thông tin. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Hidden/System parameter.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin được tạo trên hệ thống. |
| Số tiền phải thu | Decimal(18,0) | Có | Theo biểu phí | Control UI: Hidden/System parameter.<br>- Số tiền cần thu theo biểu phí cung cấp thông tin đang có hiệu lực. |
| Mã đơn vị thụ hưởng | String(50) | Có | Theo hồ sơ | Control UI: Hidden/System parameter.<br>- Mã Trung tâm đăng ký/đơn vị thụ hưởng phí của hồ sơ. |
| Return URL | String(500) | Có | Theo hệ thống | Control UI: Hidden/System parameter.<br>- Đường dẫn quay lại Website Khách hàng sau khi UC158 xử lý xong giao dịch. |

---

#### 4.1.1.6. Sơ đồ và mô tả quy trình nghiệp vụ tổng thể

##### 4.1.1.6.1. Sơ đồ quy trình

```mermaid
flowchart TD
    A[Khách hàng lập yêu cầu cung cấp thông tin] --> B{Chọn tiêu chí}
    B --> B1[Số đăng ký]
    B --> B2[Bên bảo đảm]
    B --> B3[Số khung]
    B1 --> C[Nhập dữ liệu theo tiêu chí]
    B2 --> C
    B3 --> C
    C --> D[Kiểm tra dữ liệu đầu vào]
    D -->|Không hợp lệ| C
    D -->|Hợp lệ| E[Gửi yêu cầu]
    E -->|Có phí| K[Hồ sơ trạng thái Chờ thanh toán]
    E -->|Miễn phí| F[Hồ sơ trạng thái Chờ duyệt]
    K --> L[Khách hàng thanh toán qua UC158]
    L -->|Thành công| F
    L -->|Thất bại/Đang xử lý/Hủy/Hết hạn| K
    F --> G[Cán bộ kiểm tra, tra cứu và kết xuất PDF dự thảo]
    G -->|Từ chối| H[Hồ sơ trạng thái Bị từ chối]
    G -->|Trình ký| M[Hồ sơ trạng thái Chờ ký]
    M --> N[Lãnh đạo ký số PDF]
    N -->|Ký thành công| O[Hồ sơ trạng thái Hoàn thành]
    N -->|Ký lỗi| M
    O --> P[Khách hàng xem/tải PDF đã ký và nội dung kết quả cung cấp thông tin]
```

##### 4.1.1.6.2. Mô tả quy trình chi tiết

| Bước | Người thực hiện | Mô tả nghiệp vụ |
| :--- | :--- | :--- |
| 1 | Khách hàng | Truy cập chức năng "Yêu cầu cung cấp thông tin" trên Website Khách hàng. |
| 2 | Khách hàng | Chọn một tiêu chí yêu cầu cung cấp thông tin: "Số đăng ký", "Bên bảo đảm" hoặc "Số khung". Tại một thời điểm, một hồ sơ chỉ được chọn một tiêu chí. |
| 3 | Hệ thống | Hiển thị động các trường nhập liệu tương ứng với tiêu chí được chọn; ẩn các trường không phù hợp và không lưu đồng thời dữ liệu của nhiều tiêu chí trong cùng một hồ sơ. |
| 4 | Khách hàng | Nhập dữ liệu theo tiêu chí và bấm "Gửi yêu cầu". |
| 5 | Hệ thống | Kiểm tra trường bắt buộc theo [BR-VAL-001], kiểm tra định dạng dữ liệu theo từng tiêu chí, sinh mã hồ sơ. Nếu hồ sơ phải thu phí thì lưu ở trạng thái "Chờ thanh toán" và chuyển sang UC158; nếu miễn phí thì lưu ở trạng thái "Chờ duyệt". |
| 6 | Khách hàng | Thực hiện thanh toán thông qua UC158 khi hồ sơ ở trạng thái "Chờ thanh toán". |
| 7 | Hệ thống | Khi thanh toán thành công, hồ sơ chuyển sang trạng thái "Chờ duyệt". Các trạng thái thanh toán không thành công, đang xử lý, bị hủy hoặc hết hạn không làm thay đổi trạng thái hồ sơ, hồ sơ tiếp tục ở trạng thái "Chờ thanh toán". |
| 8 | Cán bộ | Kiểm tra hồ sơ; hệ thống/cán bộ thực hiện tra cứu theo đúng tiêu chí và dữ liệu Khách hàng đã gửi, không cho phép sửa dữ liệu tra cứu. Cán bộ được phép từ chối nếu hồ sơ không đủ điều kiện xử lý. |
| 9 | Cán bộ | Nếu có kết quả còn hiệu lực tại thời điểm tra cứu, Cán bộ kết xuất kết quả, sinh file PDF dự thảo kết quả cung cấp thông tin theo mẫu `GCN_Mau Giay chung nhan CCTT.pdf` và trình Lãnh đạo ký; hồ sơ chuyển sang trạng thái "Chờ ký". |
| 10 | Cán bộ | Nếu tra cứu thành công nhưng không có dữ liệu còn hiệu lực, Cán bộ sinh file PDF dự thảo thông báo không có kết quả với nội dung lấy theo **[MSG-WRN-CCTT-001]** và trình Lãnh đạo ký; hồ sơ chuyển sang trạng thái "Chờ ký". |
| 11 | Lãnh đạo | Thực hiện ký số file PDF đối với hồ sơ ở trạng thái "Chờ ký". Nếu ký thành công, hồ sơ chuyển sang "Hoàn thành"; nếu từ chối, hồ sơ chuyển sang "Bị từ chối" và hệ thống phát sinh yêu cầu hoàn tiền đối với hồ sơ Online đã thanh toán. Hồ sơ gửi từ Website Khách hàng có Nguồn tiếp nhận "Trực tuyến" nên không áp dụng thao tác Trả lại và không có trạng thái "Bị trả lại". |
| 12 | Khách hàng | Khi hồ sơ "Hoàn thành", Khách hàng xem/tải đúng file PDF kết quả cung cấp thông tin đã được Lãnh đạo ký số và xem nội dung Kết quả cung cấp thông tin có xác nhận của cơ quan đăng ký. |

##### 4.1.1.6.3. Luồng trạng thái hồ sơ

| STT | Trạng thái | Điều kiện chuyển vào trạng thái | Thao tác Khách hàng được phép |
| :--- | :--- | :--- | :--- |
| 1 | "Chờ thanh toán" | Khách hàng gửi hồ sơ hợp lệ và hồ sơ thuộc diện phải thu phí. | Xem chi tiết, thực hiện "Thanh toán". |
| 2 | "Chờ duyệt" | Hồ sơ Online đã thanh toán thành công hoặc thuộc diện miễn phí, đang chờ Cán bộ kiểm tra và xử lý. | Xem chi tiết, theo dõi trạng thái. |
| 3 | "Chờ ký" | Cán bộ đã tra cứu, kết xuất file PDF dự thảo và trình Lãnh đạo ký. | Xem chi tiết, theo dõi trạng thái. |
| 5 | "Hoàn thành" | Lãnh đạo ký số file PDF kết quả cung cấp thông tin thành công. | Xem chi tiết, xem/tải đúng file PDF đã được Lãnh đạo ký số, xem Kết quả cung cấp thông tin có xác nhận của cơ quan đăng ký, xem thông tin thanh toán nếu có. |
| 6 | "Bị từ chối" | Cán bộ hoặc Lãnh đạo từ chối hồ sơ theo điều kiện nghiệp vụ. Không dùng trạng thái này cho riêng trường hợp tra cứu không có dữ liệu còn hiệu lực. | Xem chi tiết và lý do từ chối. |

Ghi chú: Không sử dụng trạng thái "Yêu cầu xử lý lại" trong phạm vi nghiệp vụ hiện tại.

Ghi chú danh mục dùng chung tham chiếu trong UC này: [DM_04] Loại hình đăng ký (có giá trị "Yêu cầu cung cấp thông tin"), [DM_06] Loại bên bảo đảm (Chủ thể) (dùng cho tiêu chí "Bên bảo đảm").
